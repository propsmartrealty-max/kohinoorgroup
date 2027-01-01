import { NextResponse } from "next/server";

export const dynamic = "force-static";

const PAP_MANIFEST = {
  protocol: "pap",
  protocol_version: "1.0",
  version: "1.0",
  name: "Kohinoor Group Pune Concierge",
  organization: {
    name: "Kohinoor Group Pune",
    domain: "kohinoor.group",
  },
  agent: {
    url: "https://kohinoor.group/.well-known/agent-card.json",
    protocol: "a2a",
  },
  apis: [
    {
      name: "Kohinoor Group Pune API",
      url: "https://kohinoor.group/api/openapi.json",
    },
  ],
  endpoint: "https://kohinoor.group/api/a2a",
  capabilities: ["search", "recommend", "enquire"],
  authentication: "https://kohinoor.group/auth.md",
};

export function GET() {
  return NextResponse.json(PAP_MANIFEST, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
