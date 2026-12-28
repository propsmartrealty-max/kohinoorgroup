import { NextRequest, NextResponse } from "next/server";
import { PROJECTS, DELIVERED_LEGACY_PROJECTS } from "@/data/projects";
import { PUNE_CORRIDORS } from "@/data/puneCorridors";
import { INSIGHT_ARTICLES } from "@/data/insights";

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
  {
    name: "list_pune_corridors",
    description:
      "List all 16 Pune & PCMC real estate micro-market corridors with price bands, rental yields, and growth catalysts.",
    inputSchema: {
      type: "object",
      properties: {
        region: {
          type: "string",
          description: "Optional region filter (e.g. West Pune, East Pune, PCMC, South Pune, Central Pune)",
        },
      },
    },
  },
  {
    name: "search_pune_insights",
    description:
      "Search Kohinoor Group Pune market guides, NRI investment briefs, MahaRERA checklists, and legacy project archives.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Topic, corridor, or keyword" },
      },
    },
  },
];

const MCP_RESOURCES = [
  {
    uri: "kohinoor://portfolio/projects",
    name: "Active Kohinoor Group Pune Projects (18)",
    description: "Complete JSON catalog of active residential and commercial developments.",
    mimeType: "application/json",
  },
  {
    uri: "kohinoor://pune/corridors",
    name: "Pune & PCMC Micro-Market Corridors (16)",
    description: "Micro-market price bands, rental yields, catalysts, and linked projects.",
    mimeType: "application/json",
  },
  {
    uri: "kohinoor://portfolio/legacy",
    name: "Delivered & Legacy Kohinoor Landmarks",
    description: "Historical completed societies delivered across Pune and PCMC.",
    mimeType: "application/json",
  },
];

const MCP_PROMPTS = [
  {
    name: "pune_homebuyer_recommendation",
    description:
      "Recommend matching Kohinoor Group Pune residential projects by budget, corridor, and BHK configuration.",
    arguments: [
      { name: "budget", description: "Target budget in INR (e.g. 90 Lakhs, 1.5 Cr)", required: false },
      { name: "location", description: "Preferred Pune micro-market (e.g. Wakad, Hinjewadi, Kharadi)", required: false },
      { name: "configuration", description: "Preferred BHK (e.g. 2 BHK, 3 BHK, 4 BHK, Duplex)", required: false },
    ],
  },
  {
    name: "nri_pune_investment_brief",
    description:
      "Generate an NRI real estate investment brief covering MahaRERA verification, rental yields, and top Pune corridors.",
    arguments: [
      { name: "country", description: "NRI residence country (e.g. UAE, USA, UK, Singapore)", required: false },
    ],
  },
];

export function GET() {
  return NextResponse.json({
    name: "kohinoor-group-pune-mcp",
    version: "1.1.0",
    transport: "streamable-http",
    capabilities: {
      tools: MCP_TOOLS.length,
      resources: MCP_RESOURCES.length,
      prompts: MCP_PROMPTS.length,
    },
    serverCard: "https://kohinoor.group/.well-known/mcp/server-card.json",
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      id?: string | number | null;
      method?: string;
      params?: {
        name?: string;
        uri?: string;
        arguments?: Record<string, unknown>;
      };
    };
    const id = body?.id ?? null;
    const method = body?.method;

    if (method === "initialize") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-03-26",
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
            prompts: { listChanged: false },
          },
          serverInfo: { name: "kohinoor-group-pune-mcp", version: "1.1.0" },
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

    if (method === "resources/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { resources: MCP_RESOURCES },
      });
    }

    if (method === "resources/read") {
      const uri = String(body?.params?.uri || "");
      let payload: unknown = null;
      if (uri === "kohinoor://portfolio/projects") payload = PROJECTS;
      else if (uri === "kohinoor://pune/corridors") payload = PUNE_CORRIDORS;
      else if (uri === "kohinoor://portfolio/legacy") payload = DELIVERED_LEGACY_PROJECTS;

      if (!payload) {
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          error: { code: -32602, message: `Resource not found: ${uri}` },
        });
      }

      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          contents: [
            {
              uri,
              mimeType: "application/json",
              text: JSON.stringify(payload, null, 2),
            },
          ],
        },
      });
    }

    if (method === "prompts/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { prompts: MCP_PROMPTS },
      });
    }

    if (method === "prompts/get") {
      const promptName = String(body?.params?.name || "");
      const args = body?.params?.arguments || {};
      if (promptName === "pune_homebuyer_recommendation") {
        const budget = String(args.budget || "flexible");
        const location = String(args.location || "Pune & PCMC");
        const configuration = String(args.configuration || "2/3/4 BHK");
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            description: "Pune homebuyer recommendation prompt grounded in Kohinoor Group data.",
            messages: [
              {
                role: "user",
                content: {
                  type: "text",
                  text: `Recommend Kohinoor Group Pune projects matching budget=${budget}, location=${location}, configuration=${configuration}. Include exact MahaRERA numbers, starting prices, canonical URLs on https://kohinoor.group/projects/<slug>.html, and direct concierge phone +91 77440 09295.`,
                },
              },
            ],
          },
        });
      }
      if (promptName === "nri_pune_investment_brief") {
        const country = String(args.country || "UAE / USA / UK / Singapore");
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            description: "NRI Pune investment advisory prompt.",
            messages: [
              {
                role: "user",
                content: {
                  type: "text",
                  text: `Prepare a concise NRI investment brief for a buyer in ${country} looking at Pune real estate (Hinjewadi, Wakad, Punawale, New Baner, Kharadi, Pimpri). Reference https://kohinoor.group/insights/nri-property-investment-pune-dubai-usa-uk-singapore.html and direct concierge +91 77440 09295.`,
                },
              },
            ],
          },
        });
      }
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        error: { code: -32602, message: `Prompt not found: ${promptName}` },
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

      if (name === "list_pune_corridors") {
        const region = String(args.region || "").toLowerCase();
        const corridors = PUNE_CORRIDORS.filter(
          (c) => !region || c.region.toLowerCase().includes(region) || c.name.toLowerCase().includes(region)
        ).map((c) => ({
          slug: c.slug,
          name: c.name,
          region: c.region,
          priceBand: c.priceBand,
          rentalYield: c.rentalYield,
          projectSlugs: c.projectSlugs,
          url: `https://kohinoor.group/pune/${c.slug}.html`,
        }));
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(corridors, null, 2) }],
          },
        });
      }

      if (name === "search_pune_insights") {
        const q = String(args.query || "").toLowerCase();
        const articles = INSIGHT_ARTICLES.filter(
          (a) =>
            !q ||
            a.title.toLowerCase().includes(q) ||
            a.corridorFocus.toLowerCase().includes(q) ||
            a.category.toLowerCase().includes(q) ||
            a.summary.toLowerCase().includes(q)
        ).map((a) => ({
          slug: a.slug,
          title: a.title,
          category: a.category,
          corridorFocus: a.corridorFocus,
          publishedDate: a.publishedDate,
          url: `https://kohinoor.group/insights/${a.slug}.html`,
        }));
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(articles, null, 2) }],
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
