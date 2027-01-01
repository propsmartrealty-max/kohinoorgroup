import { NextResponse } from "next/server";

export const dynamic = "force-static";

const PAP_MANIFEST = {
  protocol: "pap",
  protocol_version: "1.0",
  version: "1.0",
  name: "Kohinoor Group Pune Concierge",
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
