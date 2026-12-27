import { NextRequest, NextResponse } from "next/server";
import { PROJECTS } from "@/data/projects";

export const dynamic = "force-dynamic";

const PORTFOLIO_BRIEF = PROJECTS.map(
  (p) =>
    `${p.name} | ${p.location} (${p.zone}) | ${p.configurationsSummary} | ${p.startingPrice} | ${p.status} | RERA: ${p.reraNumber} | https://kohinoor.group/projects/${p.slug}.html`
).join("\n");

async function queryGemini(userQuery: string, apiKey: string): Promise<string | null> {
  const models = ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite"];
  const prompt = `You are the official Kohinoor Group Pune AI Concierge & Real Estate Advisor (https://kohinoor.group).
Answer concisely using ONLY the verified portfolio below. Include exact project URLs, configurations, starting prices, and MahaRERA numbers. Never invent prices or expose any email address. Mention Direct Concierge +91 77440 09295 for site visits.

Verified Portfolio:
${PORTFOLIO_BRIEF}

User/Agent Query: ${userQuery}`;

  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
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

export function GET() {
  return NextResponse.json(
    {
      agent: "Kohinoor Group Pune Concierge & SEO Agent",
      protocol: "A2A / JSON-RPC 2.0",
      geminiEnabled: Boolean(process.env.GEMINI_API_KEY),
      projectCount: PROJECTS.length,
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

    const apiKey = process.env.GEMINI_API_KEY;
    const geminiAnswer = apiKey ? await queryGemini(query, apiKey) : null;

    const fallbackMatches = PROJECTS.slice(0, 4).map((p) => ({
      name: p.name,
      location: p.location,
      configurations: p.configurationsSummary,
      startingPrice: p.startingPrice,
      reraNumber: p.reraNumber,
      url: `https://kohinoor.group/projects/${p.slug}.html`,
    }));

    const answer =
      geminiAnswer ||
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
          poweredBy: geminiAnswer ? "gemini-edge" : "portfolio-index",
        },
      });
    }

    return NextResponse.json({
      ok: true,
      poweredBy: geminiAnswer ? "gemini-edge" : "portfolio-index",
      answer,
      featuredProjects: fallbackMatches,
      conciergePhone: "+91 77440 09295",
    });
  } catch {
    return NextResponse.json({ error: "Invalid A2A request payload" }, { status: 400 });
  }
}
