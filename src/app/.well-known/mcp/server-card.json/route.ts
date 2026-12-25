import { NextResponse } from "next/server";

export const dynamic = "force-static";

const SERVER_CARD = {
  serverInfo: {
    name: "kohinoor-group-pune-mcp",
    version: "1.0.0",
    title: "Kohinoor Group Pune Portfolio & Concierge MCP Server",
  },
  endpoint: "https://kohinoor.group/mcp",
  transport: {
    type: "streamable-http",
    endpoint: "https://kohinoor.group/mcp",
  },
  capabilities: {
    tools: { listChanged: false },
    resources: { subscribe: false, listChanged: false },
    prompts: { listChanged: false },
  },
  tools: [
    {
      name: "search_kohinoor_projects",
      description:
        "Search Kohinoor Group Pune residential and commercial projects by zone, BHK configuration, or keyword.",
    },
    {
      name: "get_kohinoor_project",
      description:
        "Retrieve full details, floor plans, pricing, and MahaRERA registration for a specific Kohinoor project slug.",
    },
  ],
  resources: [
    {
      uri: "https://kohinoor.group/llms-full.txt",
      name: "Kohinoor Group Pune Complete Portfolio Index",
      mimeType: "text/plain",
    },
  ],
  prompts: [
    {
      name: "recommend_pune_property",
      description:
        "Recommend matching Kohinoor Group Pune projects based on budget, corridor, and BHK requirement.",
    },
  ],
};

export function GET() {
  return NextResponse.json(SERVER_CARD, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
