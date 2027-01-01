import { NextResponse } from "next/server";

export const dynamic = "force-static";

const OIDC_METADATA = {
  issuer: "https://kohinoor.group",
  authorization_endpoint: "https://kohinoor.group/api/oauth/authorize",
  token_endpoint: "https://kohinoor.group/api/oauth/token",
  jwks_uri: "https://kohinoor.group/.well-known/jwks.json",
  scopes_supported: ["openid", "profile", "kohinoor:read", "kohinoor:enquiry"],
  response_types_supported: ["code"],
  grant_types_supported: ["authorization_code", "client_credentials"],
  subject_types_supported: ["public"],
  id_token_signing_alg_values_supported: ["RS256"],
  token_endpoint_auth_methods_supported: ["client_secret_post", "client_secret_basic"],
  code_challenge_methods_supported: ["S256"],
  service_documentation: "https://kohinoor.group/llms-full.txt",
  agent_auth: {
    public_read: true,
    auth_required: false,
    auth_md: "https://kohinoor.group/auth.md",
    protected_resource: "https://kohinoor.group/.well-known/oauth-protected-resource",
    supported_flows: ["public_read", "client_credentials", "authorization_code"],
  },
};

export function GET() {
  return NextResponse.json(OIDC_METADATA, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
