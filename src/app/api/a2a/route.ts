import { NextRequest, NextResponse } from "next/server";
import { PROJECTS } from "@/data/projects";
import { PUNE_CORRIDORS } from "@/data/puneCorridors";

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

async function queryGemini(prompt: string, apiKey: string): Promise<string | null> {
  const models = ["gemini-2.5-flash", "gemini-2.5-flash-lite"];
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
            generationConfig: { temperature: 0.3, maxOutputTokens: 512 },
          }),
        }
      );
      if (!res.ok) continue;
      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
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
    if (!res.ok) return null;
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
      geminiEnabled: Boolean(process.env.GEMINI_API_KEY),
      openaiEnabled: Boolean(process.env.OPENAI_API_KEY),
      providers: {
        gemini: Boolean(process.env.GEMINI_API_KEY),
        openai: Boolean(process.env.OPENAI_API_KEY),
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
    const body = (await request.json()) as {
      id?: string | number | null;
      query?: string;
      provider?: "gemini" | "openai";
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

    const prompt = buildSystemPrompt(query);
    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    let aiAnswer: string | null = null;
    let poweredBy: "gemini-edge" | "openai-edge" | "portfolio-index" = "portfolio-index";

    if (body?.provider === "openai" && openaiKey) {
      aiAnswer = await queryOpenAI(prompt, openaiKey);
      if (aiAnswer) poweredBy = "openai-edge";
    }

    if (!aiAnswer && geminiKey) {
      aiAnswer = await queryGemini(prompt, geminiKey);
      if (aiAnswer) poweredBy = "gemini-edge";
    }

    if (!aiAnswer && openaiKey) {
      aiAnswer = await queryOpenAI(prompt, openaiKey);
      if (aiAnswer) poweredBy = "openai-edge";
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
          poweredBy,
        },
      });
    }

    return NextResponse.json({
      ok: true,
      poweredBy,
      answer,
      featuredProjects: fallbackMatches,
      conciergePhone: "+91 77440 09295",
    });
  } catch {
    return NextResponse.json({ error: "Invalid A2A request payload" }, { status: 400 });
  }
}
