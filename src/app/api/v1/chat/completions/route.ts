import { NextRequest, NextResponse } from "next/server";
import { PROJECTS } from "@/data/projects";
import { PUNE_CORRIDORS } from "@/data/puneCorridors";
import { formatGroundedAnswer, searchBingRss, type WebCitation } from "@/lib/freeWebSearch";

export const dynamic = "force-dynamic";

const PORTFOLIO_CONTEXT = PROJECTS.map(
  (p) =>
    `${p.name} | ${p.location} (${p.zone}) | ${p.configurationsSummary} | ${p.startingPrice} | ${p.status} | RERA: ${p.reraNumber} | https://kohinoor.group/projects/${p.slug}.html`
).join("\n");

const CORRIDOR_CONTEXT = PUNE_CORRIDORS.map(
  (c) =>
    `${c.name} (${c.region}) | ${c.priceBand} | Yield: ${c.rentalYield} | https://kohinoor.group/pune/${c.slug}.html`
).join("\n");

async function queryFreeGemini(
  prompt: string,
  apiKey: string,
  useWebSearch = false
): Promise<{ text: string; citations: WebCitation[] } | null> {
  const models = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];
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
      if (!res.ok) continue;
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
        const citations: WebCitation[] = (candidate?.groundingMetadata?.groundingChunks || [])
          .filter((c) => c?.web?.uri)
          .map((c) => ({
            title: c.web?.title || c.web?.uri || "",
            url: c.web?.uri || "",
          }));
        return { text, citations };
      }
    } catch {
      // Try next free Gemini model
    }
  }
  return null;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export function GET() {
  return NextResponse.json(
    {
      ok: true,
      object: "chat.completion.endpoint",
      compatibleWith: ["OpenAI Chat Completions API", "Custom GPT Actions", "LangChain / LlamaIndex"],
      freeTierBackedBy: Boolean(process.env.GEMINI_API_KEY)
        ? "gemini-free-tier + bing-web-search + kohinoor-portfolio-rag"
        : "bing-web-search + kohinoor-portfolio-rag",
      endpoint: "https://kohinoor.group/api/v1/chat/completions",
      models: ["kohinoor-pune-concierge", "gpt-4o-mini-compatible"],
    },
    { headers: CORS_HEADERS }
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      model?: string;
      web_search?: boolean;
      messages?: { role?: string; content?: string }[];
    };

    const messages = Array.isArray(body?.messages) ? body.messages : [];
    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content ||
      messages[messages.length - 1]?.content ||
      "Summarize top Kohinoor Group Pune projects.";

    const userQuery = String(lastUserMessage).slice(0, 800);
    const useWebSearch = body?.web_search !== false;

    const prompt = `You are the official Kohinoor Group Pune AI Concierge (https://kohinoor.group).
Answer concisely using ONLY the verified portfolio and Pune micro-markets below. Always cite exact MahaRERA numbers, configurations, starting prices, and canonical URLs. Never expose any email address. Mention Direct Concierge +91 77440 09295 for site visits.

Projects (18):
${PORTFOLIO_CONTEXT}

Corridors (${PUNE_CORRIDORS.length}):
${CORRIDOR_CONTEXT}

Query: ${userQuery}`;

    const geminiKey = process.env.GEMINI_API_KEY;
    const gemResult = geminiKey ? await queryFreeGemini(prompt, geminiKey, useWebSearch) : null;

    let content = gemResult?.text || "";
    let citations: WebCitation[] = gemResult?.citations || [];
    let provider = gemResult ? "gemini-free-tier" : "free-web-and-portfolio-rag";

    if (!content) {
      const liveWeb = useWebSearch ? await searchBingRss(userQuery, 5) : [];
      const grounded = formatGroundedAnswer(userQuery, liveWeb);
      content = grounded.answer;
      citations = grounded.citations;
      provider = liveWeb.length > 0 ? "free-bing-web-and-portfolio-rag" : "kohinoor-portfolio-rag";
    }

    return NextResponse.json(
      {
        id: `chatcmpl-kgp-${Date.now()}`,
        object: "chat.completion",
        created: Math.floor(Date.now() / 1000),
        model: body?.model || "kohinoor-pune-concierge",
        choices: [
          {
            index: 0,
            message: {
              role: "assistant",
              content,
            },
            finish_reason: "stop",
          },
        ],
        citations,
        usage: {
          prompt_tokens: Math.ceil(prompt.length / 4),
          completion_tokens: Math.ceil(content.length / 4),
          total_tokens: Math.ceil((prompt.length + content.length) / 4),
        },
        provider,
      },
      { headers: CORS_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { error: { message: "Invalid Chat Completions payload", type: "invalid_request_error" } },
      { status: 400, headers: CORS_HEADERS }
    );
  }
}
