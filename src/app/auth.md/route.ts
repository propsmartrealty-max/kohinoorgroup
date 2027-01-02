import { NextResponse } from "next/server";

export const dynamic = "force-static";

const AUTH_MD = `---
agent_auth:
  public_read: true
  auth_required: false
  oauth_discovery: https://kohinoor.group/.well-known/openid-configuration
  protected_resource: https://kohinoor.group/.well-known/oauth-protected-resource
  enquiry_endpoint: https://kohinoor.group/api/enquiry
---

# Auth.md — Kohinoor Group Pune Agent Authentication & Access Guide

- **Public Read Access**: All project pages (\`/projects/*.html\`), Pune market guides (\`/insights/*.html\`), Markdown endpoints (\`Accept: text/markdown\`), \`/llms.txt\`, \`/llms-full.txt\`, \`/sitemap.xml\`, and \`/.well-known/*\` discovery manifests are publicly accessible without authentication.
- **OAuth 2.0 / OIDC Discovery**: https://kohinoor.group/.well-known/openid-configuration and https://kohinoor.group/.well-known/oauth-authorization-server
- **Protected Resource Metadata**: https://kohinoor.group/.well-known/oauth-protected-resource
- **Enquiry & Concierge Submission**: POST https://kohinoor.group/api/enquiry requires no user token (rate-limited by IP with honeypot validation) and routes leads directly to the Kohinoor Group Pune Direct Concierge Desk.

## agent_auth

\`\`\`json
{
  "agent_auth": {
    "public_read": true,
    "auth_required": false,
    "oauth_discovery": "https://kohinoor.group/.well-known/openid-configuration",
    "protected_resource": "https://kohinoor.group/.well-known/oauth-protected-resource",
    "enquiry_endpoint": "https://kohinoor.group/api/enquiry"
  }
}
\`\`\``;

export function GET() {
  return new NextResponse(AUTH_MD, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
