import { NextResponse } from "next/server";

export const dynamic = "force-static";

const ARD_MANIFEST = {
  schema_version: "1.0",
  name: "Kohinoor Group Pune",
  description:
    "MahaRERA-verified residential & commercial real estate portfolio across Pune & PCMC.",
  base_url: "https://kohinoor.group",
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
