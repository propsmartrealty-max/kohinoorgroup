#!/usr/bin/env node
/**
 * Free & Paid ChatGPT / AI Web Search Integration Script
 *
 * 1. Uses OpenAI Responses API (`web_search`) when OPENAI_API_KEY has quota.
 * 2. Automatically falls back at $0 cost to Gemini Free Tier with Google Search
 *    Grounding (`google_search`) when OPENAI_API_KEY is absent or returns 429 quota.
 *
 * Usage:
 *   node scripts/openai-web-search.mjs --query "2 BHK flats in Punawale Pune Kohinoor Uptown Avenue price"
 *   node scripts/openai-web-search.mjs --query "Kohinoor Group Pune projects" --free --json
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function loadEnvLocal() {
  const envPath = path.join(ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function getArg(flag, fallback = null) {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && idx + 1 < process.argv.length) {
    return process.argv[idx + 1];
  }
  return fallback;
}

function printHelp() {
  console.log(`Usage: node scripts/openai-web-search.mjs [options]

Options:
  --query <text>      Search prompt (default: Kohinoor Group Pune market query)
  --model <id>        OpenAI model (default: gpt-4o-mini or $OPENAI_MODEL)
  --domains <list>    Comma-separated allowed domains for web_search filter
  --country <code>    ISO country code for localized results (default: IN)
  --city <name>       City for localized results (default: Pune)
  --free              Skip paid OpenAI API and use free Gemini Google Search grounding
  --json              Print structured JSON output instead of formatted text
  --out <path>        Write output to a file
  --help              Show this help message`);
}

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  printHelp();
  process.exit(0);
}

loadEnvLocal();

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!OPENAI_API_KEY && !GEMINI_API_KEY) {
  console.error("Missing OPENAI_API_KEY and GEMINI_API_KEY in environment or .env.local.");
  process.exit(1);
}

const query =
  getArg("--query") ||
  "Latest Kohinoor Group residential and commercial projects in Pune, MahaRERA status, and 2/3/4 BHK price trends across Hinjewadi, Wakad, Punawale, Baner, and Kharadi.";
const model = getArg("--model") || process.env.OPENAI_MODEL || "gpt-4o-mini";
const domainsRaw = getArg("--domains");
const country = getArg("--country") || "IN";
const city = getArg("--city") || "Pune";
const forceFree = process.argv.includes("--free");
const asJson = process.argv.includes("--json");
const outPath = getArg("--out");

async function searchWithOpenAI() {
  const webSearchTool = {
    type: "web_search",
    user_location: {
      type: "approximate",
      country,
      city,
      region: "Maharashtra",
    },
  };

  if (domainsRaw) {
    const allowedDomains = domainsRaw
      .split(",")
      .map((d) => d.trim())
      .filter(Boolean);
    if (allowedDomains.length > 0) {
      webSearchTool.filters = { allowed_domains: allowedDomains };
    }
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    signal: AbortSignal.timeout(30_000),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      tools: [webSearchTool],
      include: ["web_search_call.action.sources"],
      input: query,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    const err = new Error(`OpenAI API error (${response.status}): ${errText.slice(0, 500)}`);
    err.status = response.status;
    throw err;
  }

  const data = await response.json();
  const textChunks = [];
  const citations = [];
  const sources = [];

  for (const item of data.output || []) {
    if (item.type === "web_search_call" && item.action?.sources) {
      for (const src of item.action.sources) {
        if (src?.url) sources.push(src.url);
      }
    }
    if (item.type === "message" && Array.isArray(item.content)) {
      for (const part of item.content) {
        if (part.type === "output_text" && typeof part.text === "string") {
          textChunks.push(part.text);
          if (Array.isArray(part.annotations)) {
            for (const ann of part.annotations) {
              if (ann.type === "url_citation" && ann.url) {
                citations.push({ title: ann.title || ann.url, url: ann.url });
              }
            }
          }
        }
      }
    }
  }

  return {
    provider: "openai-web-search",
    query,
    model,
    answer: data.output_text || textChunks.join("\n\n").trim(),
    citations: Array.from(new Map(citations.map((c) => [c.url, c])).values()),
    sources: Array.from(new Set(sources)),
    usage: data.usage || null,
  };
}

async function searchWithFreeGeminiGoogleGrounding() {
  const models = ["gemini-3.1-flash-lite", "gemini-3-flash-preview", "gemini-flash-latest"];
  const domainHint = domainsRaw ? ` Prioritize sources from: ${domainsRaw}.` : "";
  const fullPrompt = `${query} (Focus on ${city}, ${country}.${domainHint})`;

  for (const geminiModel of models) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent`,
      {
        method: "POST",
        signal: AbortSignal.timeout(30_000),
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: fullPrompt }] }],
          tools: [{ google_search: {} }],
          generationConfig: { temperature: 0.2 },
        }),
      }
    );

    if (!res.ok) continue;
    const data = await res.json();
    const candidate = data?.candidates?.[0];
    const text = (candidate?.content?.parts || [])
      .map((p) => p.text || "")
      .join("\n")
      .trim();
    const chunks = candidate?.groundingMetadata?.groundingChunks || [];
    const citations = chunks
      .filter((c) => c?.web?.uri)
      .map((c) => ({ title: c.web.title || c.web.uri, url: c.web.uri }));

    return {
      provider: "gemini-free-google-search",
      query,
      model: geminiModel,
      answer: text,
      citations: Array.from(new Map(citations.map((c) => [c.url, c])).values()),
      sources: citations.map((c) => c.url),
      usage: data.usageMetadata || null,
    };
  }

  return null;
}

async function searchWithKeylessFreeInfra() {
  const results = [];
  try {
    const bingUrl = `https://www.bing.com/search?q=${encodeURIComponent(query)}&format=rss`;
    const res = await fetch(bingUrl, {
      signal: AbortSignal.timeout(15_000),
      headers: {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
      },
    });
    if (res.ok) {
      const xml = await res.text();
      const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)];
      for (const item of items.slice(0, 6)) {
        const block = item[1];
        const title = (block.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "")
          .replace(/<!\[CDATA\[|\]\]>/g, "")
          .trim();
        const url = (block.match(/<link>([\s\S]*?)<\/link>/i)?.[1] || "").trim();
        const snippet = (block.match(/<description>([\s\S]*?)<\/description>/i)?.[1] || "")
          .replace(/<!\[CDATA\[|\]\]>/g, "")
          .replace(/<[^>]+>/g, "")
          .trim();
        if (url.startsWith("http")) {
          results.push({ title, url, snippet });
        }
      }
    }
  } catch {
    // Continue to portfolio endpoint
  }

  let conciergeAnswer = "";
  let apiCitations = [];
  try {
    const chatRes = await fetch("https://kohinoor.group/api/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(10_000),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "kohinoor-pune-concierge",
        web_search: true,
        messages: [{ role: "user", content: query }],
      }),
    });
    if (chatRes.ok) {
      const chatData = await chatRes.json();
      conciergeAnswer = chatData?.choices?.[0]?.message?.content || "";
      if (Array.isArray(chatData?.citations)) {
        apiCitations = chatData.citations;
      }
    }
  } catch {
    // Optional
  }

  const mergedCitations = Array.from(
    new Map(
      [...results.map((r) => ({ title: r.title, url: r.url })), ...apiCitations].map((c) => [
        c.url,
        c,
      ])
    ).values()
  );

  const answerParts = [];
  if (conciergeAnswer) {
    answerParts.push(conciergeAnswer);
  }
  if (results.length > 0) {
    answerParts.push(
      "Live Web Results:\n" +
        results
          .map((r, idx) => `${idx + 1}. ${r.title}${r.snippet ? ` — ${r.snippet}` : ""} (${r.url})`)
          .join("\n")
    );
  }

  return {
    provider: "free-web-and-kohinoor-rag",
    query,
    model: "kohinoor-pune-concierge + bing-web",
    answer: answerParts.join("\n\n").trim(),
    citations: mergedCitations,
    sources: mergedCitations.map((c) => c.url),
    usage: null,
  };
}

async function main() {
  let payload = null;

  if (!forceFree && OPENAI_API_KEY) {
    try {
      payload = await searchWithOpenAI();
    } catch (err) {
      if (!asJson) {
        console.error(`OpenAI unavailable (${err.status || "error"}); falling back to free web search...`);
      }
    }
  }

  if (!payload && GEMINI_API_KEY) {
    try {
      payload = await searchWithFreeGeminiGoogleGrounding();
    } catch {
      // Fall through to keyless web + portfolio RAG
    }
  }

  if (!payload) {
    payload = await searchWithKeylessFreeInfra();
  }

  const formatted = asJson
    ? JSON.stringify(payload, null, 2)
    : [
        `Provider: ${payload.provider}`,
        `Query: ${payload.query}`,
        `Model: ${payload.model}`,
        "",
        payload.answer || "(No text output returned)",
        "",
        ...(payload.citations.length > 0
          ? [
              "Citations:",
              ...payload.citations.map((c, i) => `${i + 1}. ${c.title} — ${c.url}`),
            ]
          : []),
      ].join("\n");

  if (outPath) {
    fs.writeFileSync(path.resolve(ROOT, outPath), formatted + "\n", "utf8");
    console.log(`Saved search output to ${outPath}`);
  } else {
    console.log(formatted);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
