import { NextRequest, NextResponse } from "next/server";
import { PROJECTS } from "@/data/projects";
import { PUNE_CORRIDORS } from "@/data/puneCorridors";
import {
  checkAiRateLimit,
  getCachedAiResponse,
  isFreeTierMode,
  isProviderOnCooldown,
  markProviderCooldown,
  setCachedAiResponse,
} from "@/lib/aiGuard";
import { formatGroundedAnswer, searchBingRss, type WebCitation } from "@/lib/freeWebSearch";

export const dynamic = "force-dynamic";

const PORTFOLIO_BRIEF = PROJECTS.map(
  (p) =>
    `${p.name} | ${p.location} (${p.zone}) | ${p.configurationsSummary} | ${p.startingPrice} | ${p.status} | RERA: ${p.reraNumber} | https://kohinoor.group/projects/${p.slug}.html`
).join("\n");

const CORRIDOR_BRIEF = PUNE_CORRIDORS.map(
  (c) =>
    `${c.name} (${c.region}) | ${c.priceBand} | Yield: ${c.rentalYield} | https://kohinoor.group/pune/${c.slug}.html`
).join("\n");

function buildSystemPrompt(userQuery: string): string {
  return `You are the official Kohinoor Group Pune AI Concierge & Real Estate Advisor (https://kohinoor.group).
Answer concisely using ONLY the verified portfolio and Pune micro-markets below. Include exact project URLs, configurations, starting prices, and MahaRERA numbers. Never invent prices or expose any email address. Mention Direct Concierge +91 77440 09295 for site visits.

Verified Portfolio (18 Projects):
${PORTFOLIO_BRIEF}

Pune & PCMC Corridors (${PUNE_CORRIDORS.length}):
${CORRIDOR_BRIEF}

User/Agent Query: ${userQuery}`;
}

async function queryGemini(
  prompt: string,
  apiKey: string,
  useWebSearch = false
): Promise<{ text: string; citations: { title: string; url: string }[] } | null> {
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
            ...(useWebSearch ? { tools: [{ google_search: {} }] } : {}),
            generationConfig: { temperature: 0.3, maxOutputTokens: 512 },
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
        const citations = (candidate?.groundingMetadata?.groundingChunks || [])
          .filter((c) => c?.web?.uri)
          .map((c) => ({
            title: c.web?.title || c.web?.uri || "",
            url: c.web?.uri || "",
          }));
        return { text, citations };
      }
    } catch {
      // Try next fallback model
    }
  }
  return null;
}

async function queryOpenAI(prompt: string, apiKey: string): Promise<string | null> {
  try {
    const res = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      signal: AbortSignal.timeout(15_000),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        input: prompt,
      }),
    });
    if (!res.ok) {
      if (res.status === 429) {
        markProviderCooldown("openai");
      }
      return null;
    }
    const data = (await res.json()) as {
      output_text?: string;
      output?: { type?: string; content?: { type?: string; text?: string }[] }[];
    };
    if (data.output_text) return data.output_text;
    const text = data.output
      ?.find((o) => o.type === "message")
      ?.content?.find((c) => c.type === "output_text")?.text;
    return text || null;
  } catch {
    return null;
  }
}

export function GET() {
  return NextResponse.json(
    {
      agent: "Kohinoor Group Pune Concierge & SEO Agent",
      protocol: "A2A / JSON-RPC 2.0",
      geminiEnabled: Boolean(process.env.GEMINI_API_KEY) && !isFreeTierMode(),
      openaiEnabled: Boolean(process.env.OPENAI_API_KEY) && !isFreeTierMode(),
      freeTierMode: isFreeTierMode(),
      providers: {
        freeTier: true,
        gemini: Boolean(process.env.GEMINI_API_KEY) && !isFreeTierMode() && !isProviderOnCooldown("gemini"),
        openai: Boolean(process.env.OPENAI_API_KEY) && !isFreeTierMode() && !isProviderOnCooldown("openai"),
      },
      projectCount: PROJECTS.length,
      corridorCount: PUNE_CORRIDORS.length,
      card: "https://kohinoor.group/.well-known/agent-card.json",
    },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  try {
    const rate = checkAiRateLimit(request, "a2a", 20, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please retry shortly." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = (await request.json()) as {
      id?: string | number | null;
      query?: string;
      provider?: "gemini" | "openai";
      webSearch?: boolean;
      jsonrpc?: string;
      params?: { message?: { parts?: { text?: string }[] } };
    };
    const id = body?.id ?? null;
    const query =
      typeof body?.query === "string"
        ? body.query.slice(0, 500)
        : typeof body?.params?.message?.parts?.[0]?.text === "string"
        ? body.params.message.parts[0].text.slice(0, 500)
        : "Summarize top Kohinoor Group projects in Pune.";

    const cacheKey = `a2a:${body?.provider || "auto"}:${Boolean(body?.webSearch)}:${query.toLowerCase()}`;
    const cached = getCachedAiResponse<{
      answer: string;
      citations: { title: string; url: string }[];
      poweredBy: "gemini-edge" | "openai-edge" | "portfolio-index";
    }>(cacheKey);

    const prompt = buildSystemPrompt(query);
    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    let aiAnswer: string | null = cached?.answer ?? null;
    let citations: { title: string; url: string }[] = cached?.citations ?? [];
    let poweredBy: "gemini-edge" | "openai-edge" | "free-bing-web-and-portfolio-rag" | "portfolio-index" =
      cached?.poweredBy ?? "portfolio-index";

    if (!cached) {
      const freeOnly = isFreeTierMode();

      if (!freeOnly && body?.provider === "openai" && openaiKey && !isProviderOnCooldown("openai")) {
        aiAnswer = await queryOpenAI(prompt, openaiKey);
        if (aiAnswer) poweredBy = "openai-edge";
      }

      if (!freeOnly && !aiAnswer && geminiKey && !isProviderOnCooldown("gemini")) {
        const gem = await queryGemini(prompt, geminiKey, Boolean(body?.webSearch));
        if (gem) {
          aiAnswer = gem.text;
          citations = gem.citations;
          poweredBy = "gemini-edge";
        }
      }

      if (!freeOnly && !aiAnswer && openaiKey && !isProviderOnCooldown("openai")) {
        aiAnswer = await queryOpenAI(prompt, openaiKey);
        if (aiAnswer) poweredBy = "openai-edge";
      }

      if (!aiAnswer) {
        const webCitations: WebCitation[] = body?.webSearch !== false ? await searchBingRss(query, 5) : [];
        const grounded = formatGroundedAnswer(query, webCitations);
        aiAnswer = grounded.answer;
        citations = grounded.citations;
        poweredBy = webCitations.length > 0 ? "free-bing-web-and-portfolio-rag" : "portfolio-index";
      }
    }

    const fallbackMatches = PROJECTS.slice(0, 4).map((p) => ({
      name: p.name,
      location: p.location,
      configurations: p.configurationsSummary,
      startingPrice: p.startingPrice,
      reraNumber: p.reraNumber,
      url: `https://kohinoor.group/projects/${p.slug}.html`,
    }));

    const answer =
      aiAnswer ||
      `Top Kohinoor Group Pune projects: ${fallbackMatches
        .map((m) => `${m.name} (${m.location}, ${m.configurations}, ${m.startingPrice})`)
        .join("; ")}. Call +91 77440 09295 for brochure & site visits.`;

    if (!cached) {
      setCachedAiResponse(cacheKey, { answer, citations, poweredBy });
    }

    if (body?.jsonrpc === "2.0") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          status: { state: "completed" },
          artifacts: [
            {
              parts: [{ type: "text", text: answer }],
            },
          ],
          citations,
          poweredBy,
        },
      });
    }

    return NextResponse.json({
      ok: true,
      poweredBy,
      answer,
      citations,
      featuredProjects: fallbackMatches,
      conciergePhone: "+91 77440 09295",
    });
  } catch {
    return NextResponse.json({ error: "Invalid A2A request payload" }, { status: 400 });
  }
}
