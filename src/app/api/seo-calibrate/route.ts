import { NextRequest, NextResponse } from "next/server";
import { getAllEnrichedProjects, getProjectBySlug } from "@/data/projects";
import { PUNE_CORRIDORS, getCorridorBySlug } from "@/data/puneCorridors";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { formatGroundedAnswer, searchBingRss } from "@/lib/freeWebSearch";
import {
  checkAiRateLimit,
  getCachedAiResponse,
  isFreeTierMode,
  isProviderOnCooldown,
  markProviderCooldown,
  setCachedAiResponse,
} from "@/lib/aiGuard";

export const dynamic = "force-dynamic";

const PRIORITY_FLAGSHIPS = [
  "kohinoor-uptown-avenue-punawale-pune",
  "kohinoor-avantara-downtown-wakad-pune",
  "kohinoor-central-park-hinjewadi-phase-2-pune",
  "kohinoor-abhimaan-homes-talegaon-pune",
];

async function runGeminiCalibration(prompt: string, apiKey: string) {
  const models = ["gemini-3.1-flash-lite", "gemini-3-flash-preview", "gemini-flash-latest"];
  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          signal: AbortSignal.timeout(15_000),
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            tools: [{ google_search: {} }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 512 },
          }),
        }
      );
      if (!res.ok) {
        if (res.status === 429 || res.status === 404) {
          markProviderCooldown("gemini");
        }
        continue;
      }
      const data = (await res.json()) as {
        candidates?: {
          content?: { parts?: { text?: string }[] };
          groundingMetadata?: {
            webSearchQueries?: string[];
            groundingChunks?: { web?: { uri?: string; title?: string } }[];
          };
        }[];
      };
      const candidate = data?.candidates?.[0];
      const text = (candidate?.content?.parts || [])
        .map((p) => p.text || "")
        .join("\n")
        .trim();
      if (text) {
        return {
          model,
          text,
          webSearchQueries: candidate?.groundingMetadata?.webSearchQueries || [],
          citations: (candidate?.groundingMetadata?.groundingChunks || [])
            .filter((c) => c?.web?.uri)
            .map((c) => ({ title: c.web?.title || c.web?.uri || "", url: c.web?.uri || "" })),
        };
      }
    } catch {
      // Try next model
    }
  }
  return null;
}

export function GET() {
  const projects = getAllEnrichedProjects();
  const priorityStatus = PRIORITY_FLAGSHIPS.map((slug) => {
    const p = projects.find((item) => item.slug === slug);
    return {
      slug,
      present: Boolean(p),
      url: `https://kohinoor.group/projects/${slug}.html`,
      reraNumber: p?.reraNumber || null,
    };
  });

  return NextResponse.json({
    ok: true,
    domain: "https://kohinoor.group",
    calibration: {
      activeProjects: projects.length,
      puneCorridors: PUNE_CORRIDORS.length,
      insightGuides: INSIGHT_ARTICLES.length,
      sitemapUrls: 5 + projects.length + PUNE_CORRIDORS.length + INSIGHT_ARTICLES.length,
      priorityFlagships: priorityStatus,
      sitemaps: [
        "https://kohinoor.group/sitemap.xml",
        "https://kohinoor.group/google-products.xml",
        "https://kohinoor.group/feed.xml",
      ],
      freeTierMode: isFreeTierMode(),
      geminiGroundingModels: ["gemini-3.1-flash-lite", "gemini-3-flash-preview", "gemini-flash-latest"],
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY) && !isFreeTierMode(),
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const rate = checkAiRateLimit(request, "seo_calibrate", 15, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please retry shortly." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = (await request.json()) as {
      projectSlug?: string;
      corridorSlug?: string;
      query?: string;
    };

    const project = body?.projectSlug ? getProjectBySlug(body.projectSlug) : undefined;
    const corridor = body?.corridorSlug ? getCorridorBySlug(body.corridorSlug) : undefined;

    const targetQuery =
      body?.query ||
      (project
        ? `${project.name} ${project.location} ${project.configurationsSummary} Pune MahaRERA ${project.reraNumber}`
        : corridor
        ? `${corridor.name} Pune real estate Kohinoor Group projects ${corridor.priceBand}`
        : "Kohinoor Group Pune projects Punawale Wakad Hinjewadi Baner Kharadi");

    const cacheKey = `seo:${targetQuery.toLowerCase()}`;
    const cached = getCachedAiResponse<Record<string, unknown>>(cacheKey);
    if (cached) {
      return NextResponse.json({ ...cached, cached: true });
    }

    const prompt = `Perform a Google Search SEO calibration check for https://kohinoor.group targeting: "${targetQuery}".
Provide 3 concise, high-impact, spam-compliant Google Helpful Content & Schema recommendations grounded in Pune real estate search intent. Never invent prices or expose any email address.`;

    const geminiKey = process.env.GEMINI_API_KEY;
    const shouldTryGemini = Boolean(geminiKey) && !isFreeTierMode() && !isProviderOnCooldown("gemini");
    const geminiResult = shouldTryGemini && geminiKey ? await runGeminiCalibration(prompt, geminiKey) : null;

    if (geminiResult) {
      const payload = {
        ok: true,
        poweredBy: geminiResult.model,
        query: targetQuery,
        recommendations: geminiResult.text,
        webSearchQueries: geminiResult.webSearchQueries,
        citations: geminiResult.citations,
      };
      setCachedAiResponse(cacheKey, payload);
      return NextResponse.json(payload);
    }

    const webCitations = await searchBingRss(targetQuery, 5);
    const grounded = formatGroundedAnswer(targetQuery, webCitations);

    const payload = {
      ok: true,
      poweredBy: webCitations.length > 0 ? "free-bing-web-and-portfolio-rag" : "kohinoor-portfolio-rag",
      query: targetQuery,
      recommendations: grounded.answer,
      citations: grounded.citations,
    };
    setCachedAiResponse(cacheKey, payload);
    return NextResponse.json(payload);
  } catch {
    return NextResponse.json({ error: "Invalid calibration payload" }, { status: 400 });
  }
}
