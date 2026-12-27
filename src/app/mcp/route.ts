import { NextRequest, NextResponse } from "next/server";
import { PROJECTS } from "@/data/projects";

export const dynamic = "force-dynamic";

const MCP_TOOLS = [
  {
    name: "search_kohinoor_projects",
    description:
      "Search Kohinoor Group Pune residential & commercial projects by zone, location, or BHK.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Zone, location, or project keyword" },
      },
    },
  },
  {
    name: "get_kohinoor_project",
    description: "Get full MahaRERA, pricing, and configuration details for a project slug.",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: { type: "string", description: "Canonical project slug" },
      },
    },
  },
];

export function GET() {
  return NextResponse.json({
    name: "kohinoor-group-pune-mcp",
    version: "1.0.0",
    transport: "streamable-http",
    serverCard: "https://kohinoor.group/.well-known/mcp/server-card.json",
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      id?: string | number | null;
      method?: string;
      params?: { name?: string; arguments?: Record<string, unknown> };
    };
    const id = body?.id ?? null;
    const method = body?.method;

    if (method === "initialize") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-03-26",
          capabilities: { tools: { listChanged: false }, resources: {}, prompts: {} },
          serverInfo: { name: "kohinoor-group-pune-mcp", version: "1.0.0" },
        },
      });
    }

    if (method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { tools: MCP_TOOLS },
      });
    }

    if (method === "tools/call") {
      const name = body?.params?.name;
      const args = body?.params?.arguments || {};

      if (name === "search_kohinoor_projects") {
        const q = String(args.query || "").toLowerCase();
        const matches = PROJECTS.filter(
          (p) =>
            !q ||
            p.name.toLowerCase().includes(q) ||
            p.location.toLowerCase().includes(q) ||
            p.zone.toLowerCase().includes(q) ||
            p.configurationsSummary.toLowerCase().includes(q)
        ).map((p) => ({
          slug: p.slug,
          name: p.name,
          location: p.location,
          zone: p.zone,
          configurations: p.configurationsSummary,
          startingPrice: p.startingPrice,
          reraNumber: p.reraNumber,
          url: `https://kohinoor.group/projects/${p.slug}.html`,
        }));
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(matches, null, 2) }],
          },
        });
      }

      if (name === "get_kohinoor_project") {
        const slug = String(args.slug || "").replace(/\.html$/i, "").toLowerCase();
        const project = PROJECTS.find((p) => p.slug.toLowerCase() === slug);
        if (!project) {
          return NextResponse.json({
            jsonrpc: "2.0",
            id,
            result: {
              isError: true,
              content: [{ type: "text", text: `Project not found: ${slug}` }],
            },
          });
        }
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(project, null, 2) }],
          },
        });
      }
    }

    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${String(method)}` },
    });
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400 }
    );
  }
}
