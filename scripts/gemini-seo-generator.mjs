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

loadEnvLocal();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error("Missing GEMINI_API_KEY in environment or .env.local");
  process.exit(1);
}

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const topicArgIndex = args.indexOf("--topic");
const customTopic = topicArgIndex !== -1 ? args[topicArgIndex + 1] : null;

const insightsPath = path.join(ROOT, "src/data/insights.ts");
const insightsSource = fs.readFileSync(insightsPath, "utf8");
const existingSlugs = new Set(
  [...insightsSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1])
);

const DEFAULT_TOPICS = [
  {
    topic:
      "Punawale & Wakad Expressway Corridor 2026–2027 Buyer Guide: Kohinoor Uptown Avenue vs Avantara",
    corridorFocus: "Punawale, Wakad & Ravet, West Pune",
    heroImage: "/images/og/uptown-avenue/6852272db3112_1.webp",
    relatedProjectSlugs: [
      "kohinoor-uptown-avenue-punawale-pune",
      "kohinoor-avantara-downtown-wakad-pune",
      "kohinoor-central-park-hinjewadi-phase-2-pune",
      "kohinoor-courtyard-one-wakad-pune",
    ],
  },
  {
    topic:
      "Talegaon & Northwest Pune First-Home & Rental Yield Guide: Kohinoor Abhimaan Homes",
    corridorFocus: "Talegaon Dabhade & Mumbai-Pune Expressway",
    heroImage: "/images/og/abhimaan-homes/6852272db3112_1.webp",
    relatedProjectSlugs: [
      "kohinoor-abhimaan-homes-talegaon-pune",
      "kohinoor-uptown-avenue-punawale-pune",
      "kohinoor-central-park-hinjewadi-phase-2-pune",
    ],
  },
  {
    topic:
      "Hinjewadi Phase 2 & IT Park 2 & 3 BHK Investment Analysis 2026: Metro Line 3 & Rental ROI",
    corridorFocus: "Hinjewadi Phase 2 & Wakad, Pune",
    heroImage: "/images/og/central-park/6852272db3112_1.webp",
    relatedProjectSlugs: [
      "kohinoor-central-park-hinjewadi-phase-2-pune",
      "kohinoor-famville-hinjewadi-phase-2-pune",
      "kohinoor-royale-towers-hinjewadi-pune",
    ],
  },
];

const selected = customTopic
  ? {
      topic: customTopic,
      corridorFocus: "Pune & PCMC Real Estate Corridors",
      heroImage: "/images/hero-skyline.jpg",
      relatedProjectSlugs: [
        "kohinoor-uptown-avenue-punawale-pune",
        "kohinoor-avantara-downtown-wakad-pune",
        "kohinoor-central-park-hinjewadi-phase-2-pune",
        "kohinoor-abhimaan-homes-talegaon-pune",
      ],
    }
  : DEFAULT_TOPICS[0];

const today = new Date().toISOString().slice(0, 10);

const prompt = `You are a senior Pune real estate SEO strategist for Kohinoor Group Pune (https://kohinoor.group).
Generate ONE high-intent, Google-helpful, factual SEO article in strict JSON format matching this TypeScript interface:
{
  "slug": "kebab-case-url-slug-without-html",
  "title": "Human-readable article title (60-85 chars)",
  "metaTitle": "SEO title with Pune keywords & Kohinoor Group (55-70 chars)",
  "metaDescription": "Compelling meta description with Pune micro-markets & configurations (140-160 chars)",
  "category": "Corridor Buyer Guide",
  "corridorFocus": "${selected.corridorFocus}",
  "readTime": "5 min read",
  "publishedDate": "${today}",
  "heroImage": "${selected.heroImage}",
  "summary": "2-sentence executive summary for buyers and AI search engines.",
  "keywords": ["6 to 8 targeted Pune real estate SEO keywords"],
  "sections": [
    {
      "heading": "Section 1 heading",
      "body": "Detailed, factual paragraph (70-110 words) covering connectivity, infrastructure, buyer fit, and MahaRERA transparency.",
      "bullets": ["3 concise, specific bullet points"]
    },
    {
      "heading": "Section 2 heading",
      "body": "Detailed paragraph (70-110 words) comparing configurations, livability, and long-term appreciation.",
      "bullets": ["3 concise, specific bullet points"]
    },
    {
      "heading": "Section 3 heading",
      "body": "Actionable checklist for homebuyers and NRIs scheduling a site visit via +91 77440 09295."
    }
  ],
  "relatedProjectSlugs": ${JSON.stringify(selected.relatedProjectSlugs)}
}

Topic: ${selected.topic}
Verified facts you may reference:
- Kohinoor Group established 1983, 54+ projects delivered, 20,000+ families, Sada Sukhi Raho philosophy.
- Kohinoor Uptown Avenue (Punawale): 2 & 3 BHK, starting ₹78 L*.
- Kohinoor Avantara (Downtown Wakad): 3 & 4 BHK, starting ₹1.38 Cr*.
- Kohinoor Central Park (Hinjewadi Phase 2): 2 & 3 BHK, starting ₹84 L*.
- Kohinoor Abhimaan Homes (Talegaon): 1 & 2 BHK, starting ₹36 L*.
- Official website: https://kohinoor.group | Direct Concierge: +91 77440 09295.
Rules:
- NEVER include any email address or mailto link.
- Slug MUST NOT match any of: ${JSON.stringify([...existingSlugs])}.
- Return ONLY valid JSON (no markdown fences).`;

const candidateModels = [
  process.env.GEMINI_MODEL,
  "gemini-3.1-flash-lite",
  "gemini-3-flash-preview",
  "gemini-flash-latest",
  "gemini-2.5-flash-lite",
].filter(Boolean);

let payload = null;
let lastError = null;

for (const model of candidateModels) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": GEMINI_API_KEY,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: "application/json",
      },
    }),
  });

  const data = await res.json();
  if (res.ok) {
    payload = data;
    console.log(`Generated SEO article using model: ${model}`);
    break;
  }
  lastError = { model, status: res.status, data };
  console.warn(`Model ${model} returned ${res.status}, trying next fallback...`);
}

if (!payload) {
  console.error("All Gemini models failed:", JSON.stringify(lastError));
  process.exit(1);
}

const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
if (!rawText) {
  console.error("Empty Gemini response:", JSON.stringify(payload));
  process.exit(1);
}

const article = JSON.parse(rawText);

// Safety checks: required fields, unique slug, no exposed emails
for (const field of ["slug", "title", "metaTitle", "metaDescription", "summary", "sections"]) {
  if (!article[field]) {
    throw new Error(`Missing required field in Gemini output: ${field}`);
  }
}
if (existingSlugs.has(article.slug)) {
  article.slug = `${article.slug}-${today}`;
}
const serialized = JSON.stringify(article);
if (/@|mailto:/i.test(serialized)) {
  throw new Error("Refusing generated content containing an email address");
}

if (dryRun) {
  console.log(JSON.stringify(article, null, 2));
  process.exit(0);
}

const marker = "\n];\n\nexport const INSIGHT_ARTICLES";
const idx = insightsSource.indexOf(marker);
if (idx === -1) {
  throw new Error("Could not locate INSIGHT_ARTICLES closing marker in src/data/insights.ts");
}

const formattedEntry = `  ${JSON.stringify(article, null, 2).replace(/\n/g, "\n  ")},\n`;
const updated =
  insightsSource.slice(0, idx) + "\n" + formattedEntry.trimEnd() + insightsSource.slice(idx);

fs.writeFileSync(insightsPath, updated, "utf8");
console.log(`Added Gemini SEO article "${article.title}" (/insights/${article.slug}.html)`);
