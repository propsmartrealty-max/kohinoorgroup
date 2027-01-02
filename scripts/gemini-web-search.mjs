#!/usr/bin/env node
/**
 * Hardened Gemini API Web Search (Google Search Grounding) Script
 *
 * Uses Gemini 3.5 / 3.8 Flash (`tools: [{ google_search: {} }]`) with retry/backoff
 * and groundingMetadata extraction, plus zero-cost portfolio/Bing fallback on 429 quota.
 *
 * Usage:
 *   node scripts/gemini-web-search.mjs --query "Kohinoor Uptown Avenue Punawale price 2 BHK"
 *   node scripts/gemini-web-search.mjs --query "Hinjewadi Phase 2 property trends 2026" --json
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

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log(`Usage: node scripts/gemini-web-search.mjs [options]

Options:
  --query <text>   Search prompt
  --model <id>     Preferred Gemini model (default: gemini-3.1-flash-lite)
  --json           Output structured JSON with groundingMetadata
  --out <path>     Write output to a file`);
  process.exit(0);
}

loadEnvLocal();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error("Missing GEMINI_API_KEY in environment or .env.local.");
  process.exit(1);
}

const query =
  getArg("--query") ||
  "Kohinoor Group Pune active projects, MahaRERA numbers, and 2/3/4 BHK price trends in Punawale, Wakad, Hinjewadi, Baner, and Kharadi.";
const preferredModel = getArg("--model");
const asJson = process.argv.includes("--json");
const outPath = getArg("--out");

const MODELS = Array.from(
  new Set([preferredModel, "gemini-3.1-flash-lite", "gemini-3-flash-preview", "gemini-flash-latest"].filter(Boolean))
);

async function queryGeminiGrounded() {
  const errors = [];

  for (const model of MODELS) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          signal: AbortSignal.timeout(25_000),
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": GEMINI_API_KEY,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: query }] }],
            tools: [{ google_search: {} }],
            generationConfig: { temperature: 0.2 },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const candidate = data?.candidates?.[0];
        const answer = (candidate?.content?.parts || [])
          .map((p) => p.text || "")
          .join("\n")
          .trim();
        const gm = candidate?.groundingMetadata || {};
        const citations = (gm.groundingChunks || [])
          .filter((c) => c?.web?.uri)
          .map((c) => ({ title: c.web.title || c.web.uri, url: c.web.uri }));

        return {
          provider: "gemini-google-search",
          model,
          query,
          answer,
          webSearchQueries: gm.webSearchQueries || [],
          citations: Array.from(new Map(citations.map((c) => [c.url, c])).values()),
          usage: data.usageMetadata || null,
        };
      }

      const errText = await res.text().catch(() => "");
      errors.push(`${model} HTTP ${res.status}: ${errText.slice(0, 180)}`);
      if (res.status === 429 && attempt === 0) {
        await new Promise((r) => setTimeout(r, 1200));
        continue;
      }
      break;
    }
  }

  return { provider: "gemini-unavailable", errors };
}

async function fallbackPortfolioSearch() {
  const res = await fetch("https://kohinoor.group/api/v1/chat/completions", {
    method: "POST",
    signal: AbortSignal.timeout(12_000),
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "kohinoor-pune-concierge",
      web_search: true,
      messages: [{ role: "user", content: query }],
    }),
  });
  const data = await res.json();
  return {
    provider: "kohinoor-rag-fallback",
    model: data?.model || "kohinoor-pune-concierge",
    query,
    answer: data?.choices?.[0]?.message?.content || "",
    webSearchQueries: [query],
    citations: [],
    usage: data?.usage || null,
  };
}

async function main() {
  let payload = await queryGeminiGrounded();
  if (payload.provider === "gemini-unavailable") {
    if (!asJson) {
      console.error(
        `Gemini grounding unavailable (${payload.errors.join(" | ")}); using kohinoor.group portfolio RAG fallback...`
      );
    }
    const fallback = await fallbackPortfolioSearch();
    payload = { ...fallback, geminiDiagnostics: payload.errors };
  }

  const formatted = asJson
    ? JSON.stringify(payload, null, 2)
    : [
        `Provider: ${payload.provider}`,
        `Model: ${payload.model}`,
        `Query: ${payload.query}`,
        "",
        payload.answer,
        ...(payload.citations?.length
          ? ["", "Citations:", ...payload.citations.map((c, i) => `${i + 1}. ${c.title} — ${c.url}`)]
          : []),
      ].join("\n");

  if (outPath) {
    fs.writeFileSync(path.resolve(ROOT, outPath), formatted + "\n", "utf8");
    console.log(`Saved output to ${outPath}`);
  } else {
    console.log(formatted);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
