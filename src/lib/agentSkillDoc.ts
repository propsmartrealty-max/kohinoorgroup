import crypto from "node:crypto";

export const SKILL_NAME = "kohinoor-pune-concierge";

export const SKILL_MD_CONTENT = `---
name: kohinoor-pune-concierge
description: Search MahaRERA-verified Kohinoor Group Pune residential & commercial projects, fetch Markdown specs, and submit private site-visit enquiries.
---

# Kohinoor Group Pune Concierge Skill

Use this skill to discover and query all 18 Kohinoor Group projects across Pune & PCMC (\`https://kohinoor.group\`).

## Capabilities

1. **Markdown Content Negotiation**: Send \`Accept: text/markdown\` to any page (\`/\`, \`/projects\`, \`/projects/<slug>.html\`, \`/insights/<slug>.html\`) for clean, token-optimized Markdown.
2. **A2A Endpoint**: \`POST https://kohinoor.group/api/a2a\` (JSON-RPC 2.0 or \`{"query": "..."}\`) for Gemini-calibrated Pune real estate recommendations.
3. **MCP Endpoint**: \`POST https://kohinoor.group/mcp\` (Streamable HTTP JSON-RPC 2.0) for structured project search and enquiry submission.
4. **Enquiry Submission**: \`POST https://kohinoor.group/api/enquiry\` with \`name\`, \`phone\`, \`project\`, and optional \`email\` / \`visitDate\`.
5. **Direct Concierge**: \`+91 77440 09295\` | WhatsApp \`https://wa.me/917744009295\`.
`;

export const SKILL_MD_DIGEST = `sha256:${crypto
  .createHash("sha256")
  .update(SKILL_MD_CONTENT, "utf8")
  .digest("hex")}`;
