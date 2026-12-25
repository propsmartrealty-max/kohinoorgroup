import { NextResponse } from "next/server";

export const dynamic = "force-static";

const PROTECTED_RESOURCE_METADATA = {
  resource: "https://kohinoor.group",
  authorization_servers: ["https://kohinoor.group"],
  jwks_uri: "https://kohinoor.group/.well-known/jwks.json",
  scopes_supported: ["openid", "profile", "kohinoor:read", "kohinoor:enquiry"],
  bearer_methods_supported: ["header"],
  resource_documentation: "https://kohinoor.group/llms-full.txt",
};

export function GET() {
  return NextResponse.json(PROTECTED_RESOURCE_METADATA, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
