#!/usr/bin/env node
/**
 * ChatGPT (OpenAI Responses API) Web Search Integration Script
 *
 * Uses OpenAI's built-in `web_search` tool via `POST /v1/responses` to gather
 * live Pune real estate & Kohinoor Group market intelligence with citations.
 *
 * Usage:
 *   OPENAI_API_KEY=sk-... node scripts/openai-web-search.mjs --query "2 BHK flats in Punawale Pune Kohinoor Uptown Avenue price"
 *   node scripts/openai-web-search.mjs --query "Kohinoor Group Pune projects" --domains kohinoor.group,iamkohinoor.com --json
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
if (!OPENAI_API_KEY) {
  console.error(
    "Missing OPENAI_API_KEY in environment or .env.local.\nSet it via: export OPENAI_API_KEY=\"sk-...\""
  );
  process.exit(1);
}

const query =
  getArg("--query") ||
  "Latest Kohinoor Group residential and commercial projects in Pune, MahaRERA status, and 2/3/4 BHK price trends across Hinjewadi, Wakad, Punawale, Baner, and Kharadi.";
const model = getArg("--model") || process.env.OPENAI_MODEL || "gpt-4o-mini";
const domainsRaw = getArg("--domains");
const country = getArg("--country") || "IN";
const city = getArg("--city") || "Pune";
const asJson = process.argv.includes("--json");
const outPath = getArg("--out");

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

async function runWebSearch() {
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
    throw new Error(`OpenAI API error (${response.status}): ${errText.slice(0, 500)}`);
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
                citations.push({
                  title: ann.title || ann.url,
                  url: ann.url,
                });
              }
            }
          }
        }
      }
    }
  }

  const uniqueCitations = Array.from(
    new Map(citations.map((c) => [c.url, c])).values()
  );
  const uniqueSources = Array.from(new Set(sources));

  const payload = {
    query,
    model,
    answer: data.output_text || textChunks.join("\n\n").trim(),
    citations: uniqueCitations,
    sources: uniqueSources,
    usage: data.usage || null,
  };

  const formatted = asJson
    ? JSON.stringify(payload, null, 2)
    : [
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

runWebSearch().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
