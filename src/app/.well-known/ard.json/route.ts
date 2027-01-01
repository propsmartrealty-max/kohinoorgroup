import { NextResponse } from "next/server";

export const dynamic = "force-static";

const ARD_MANIFEST = {
  schema_version: "1.0",
  name: "Kohinoor Group Pune",
  description:
    "MahaRERA-verified residential & commercial real estate portfolio across Pune & PCMC.",
  base_url: "https://kohinoor.group",
  entries: [
    {
      identifier: "kohinoor-a2a",
      name: "Kohinoor Pune A2A Concierge",
      type: "a2a",
      url: "https://kohinoor.group/.well-known/agent-card.json",
      description: "Agent-to-Agent discovery card and JSON-RPC endpoint for Pune project search and site-visit booking.",
    },
    {
      identifier: "kohinoor-mcp",
      name: "Kohinoor Pune MCP Server",
      type: "mcp",
      url: "https://kohinoor.group/.well-known/mcp/server-card.json",
      description: "Model Context Protocol Streamable HTTP server exposing project search, MahaRERA lookup, and enquiry tools.",
    },
    {
      identifier: "kohinoor-api-catalog",
      name: "Kohinoor API Catalog",
      type: "api-catalog",
      url: "https://kohinoor.group/.well-known/api-catalog",
      description: "RFC 9727 linkset catalog for OpenAPI specs, service documentation, and health status.",
    },
    {
      identifier: "kohinoor-agent-skills",
      name: "Kohinoor Agent Skills Index",
      type: "agent-skills",
      url: "https://kohinoor.group/.well-known/agent-skills/index.json",
      description: "Agent Skills Discovery v0.2.0 manifest with verified SKILL.md artifacts.",
    },
    {
      identifier: "kohinoor-acp",
      name: "Kohinoor ACP Manifest",
      type: "acp",
      url: "https://kohinoor.group/.well-known/acp.json",
      description: "Agentic Commerce Protocol discovery document for brochure, cost-sheet, and site-visit booking.",
    },
    {
      identifier: "kohinoor-search",
      name: "Kohinoor OpenSearch",
      type: "search",
      url: "https://kohinoor.group/opensearch.xml",
      description: "OpenSearch description for querying Kohinoor Group Pune projects and market guides.",
    },
  ],
  capabilities: {
    markdown_negotiation: true,
    search: "https://kohinoor.group/opensearch.xml",
    a2a: "https://kohinoor.group/.well-known/agent-card.json",
    mcp: "https://kohinoor.group/.well-known/mcp/server-card.json",
    api_catalog: "https://kohinoor.group/.well-known/api-catalog",
    skills: "https://kohinoor.group/.well-known/agent-skills/index.json",
    acp: "https://kohinoor.group/.well-known/acp.json",
  },
};

export function GET() {
  return NextResponse.json(ARD_MANIFEST, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
