import { NextRequest, NextResponse } from "next/server";
import { BRAND_STATS, PROJECTS, type Project } from "@/data/projects";
import { INSIGHT_ARTICLES, type InsightArticle } from "@/data/insights";
import { PUNE_CORRIDORS, getCorridorBySlug } from "@/data/puneCorridors";

export const dynamic = "force-dynamic";

const BASE_URL = "https://kohinoor.group";
const WHATSAPP_URL = "https://wa.me/917744009295";

const PRIORITY_SLUGS = [
  "kohinoor-uptown-avenue-punawale-pune",
  "kohinoor-avantara-downtown-wakad-pune",
  "kohinoor-central-park-hinjewadi-phase-2-pune",
  "kohinoor-abhimaan-homes-talegaon-pune",
];

function getSortedProjects(): Project[] {
  const rank = new Map(PRIORITY_SLUGS.map((s, i) => [s, i]));
  return [...PROJECTS].sort((a, b) => {
    const ra = rank.get(a.slug) ?? 999;
    const rb = rank.get(b.slug) ?? 999;
    return ra - rb;
  });
}

function markdownResponse(markdown: string, status = 200, pathLabel = "/"): NextResponse {
  const frontMatter = `---\nsource: ${BASE_URL}${pathLabel}\nsearch: ${BASE_URL}/.well-known/search\nmcp: ${BASE_URL}/mcp\nagent:\n  endpoint: ${BASE_URL}/.well-known/search\n  instructions: Query with ?q=<search_term> to search Kohinoor Group Pune projects, MahaRERA numbers, corridors, and market guides.\n---\n\n`;
  const fullMarkdown = `${frontMatter}${markdown}`;
  const approxTokens = Math.max(1, Math.ceil(fullMarkdown.length / 4));
  return new NextResponse(fullMarkdown, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "x-markdown-tokens": String(approxTokens),
      "Content-Signal": "ai-train=yes, search=yes, ai-input=yes",
      "X-Robots-Tag": "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}

function renderHomeMarkdown(): string {
  const projects = getSortedProjects();
  const stats = BRAND_STATS.map((s) => `- **${s.value}** — ${s.label} (${s.sub})`).join("\n");
  const projectRows = projects
    .map(
      (p) =>
        `| [${p.name}](${BASE_URL}/projects/${p.slug}.html) | ${p.location} (${p.zone}) | ${p.configurationsSummary} | ${p.startingPrice} | ${p.status} | ${p.reraNumber} |`
    )
    .join("\n");

  const insightList = INSIGHT_ARTICLES.map(
    (a) => `- [${a.title}](${BASE_URL}/insights/${a.slug}.html) — ${a.summary}`
  ).join("\n");

  return `# Kohinoor Group Pune — Official Portfolio (Sada Sukhi Raho)

> Canonical URL: ${BASE_URL}/
> Direct Concierge: [Book Site Visit](${BASE_URL}/#contact) | [WhatsApp Concierge](${WHATSAPP_URL})

Kohinoor Group is one of Pune's most trusted real estate developers since 1983, delivering MahaRERA-verified 2 BHK, 3 BHK, 4 BHK, Duplex & Sky Residences and Grade-A Commercial Towers across Pune and PCMC.

## Legacy & Track Record

${stats}

## Featured & Priority Projects (${projects.length} Developments)

| Project | Location & Zone | Configurations | Starting Price | Status | MahaRERA |
| :--- | :--- | :--- | :--- | :--- | :--- |
${projectRows}

## Pune Real Estate Market Guides & Insights

${insightList}

## Machine-Readable Endpoints

- Portfolio Directory: ${BASE_URL}/projects
- Insights Hub: ${BASE_URL}/insights
- Sitemap: ${BASE_URL}/sitemap.xml
- Google Products Feed: ${BASE_URL}/google-products.xml
- RSS Feed: ${BASE_URL}/feed.xml
- JSON Feed: ${BASE_URL}/feed.json
- Full LLM Index: ${BASE_URL}/llms-full.txt
`;
}

function renderProjectsIndexMarkdown(): string {
  const projects = getSortedProjects();
  const sections = projects
    .map(
      (p) => `### [${p.name}](${BASE_URL}/projects/${p.slug}.html)
- **Location**: ${p.location} (${p.zone})
- **Category / Segment**: ${p.category} • ${p.segment}
- **Configurations**: ${p.configurationsSummary}
- **Starting Price**: ${p.startingPrice}
- **Status / Possession**: ${p.status} (${p.possession})
- **MahaRERA**: ${p.reraNumber}
- **Overview**: ${p.overview}`
    )
    .join("\n\n");

  return `# Kohinoor Group Projects in Pune (${projects.length} Developments)

> Canonical URL: ${BASE_URL}/projects
> Direct Concierge: [Book Site Visit](${BASE_URL}/#contact) | WhatsApp: ${WHATSAPP_URL}

${sections}
`;
}

function renderProjectMarkdown(project: Project): string {
  const highlights = project.keyHighlights.map((h) => `- ${h}`).join("\n");
  const floorPlans = project.floorPlans
    .map(
      (fp) =>
        `| ${fp.label} | ${fp.type} | ${fp.carpetArea} | ${fp.balconyArea || "—"} | ${fp.price} |`
    )
    .join("\n");
  const amenities = project.amenities
    .map((g) => `### ${g.zone}\n${g.description}\n${g.items.map((i) => `- ${i}`).join("\n")}`)
    .join("\n\n");
  const connectivity = project.connectivity
    .map((c) => `- **${c.landmark}** (${c.category}): ${c.distance} (${c.time})`)
    .join("\n");
  const specs = project.specifications
    .map((s) => `- **${s.category}**: ${s.details}`)
    .join("\n");

  return `# ${project.name} — ${project.tagline}

> Canonical URL: ${BASE_URL}/projects/${project.slug}.html
> Location: ${project.location} (${project.zone})
> Address: ${project.address}
> Starting Price: ${project.startingPrice}
> Configurations: ${project.configurationsSummary}
> Status: ${project.status} | Possession: ${project.possession}
> MahaRERA Registration: ${project.reraNumber}
> Land Parcel: ${project.landParcel} | Towers: ${project.towers}
> Direct Concierge: [Book Site Visit](${BASE_URL}/#contact) | WhatsApp: ${WHATSAPP_URL}

## Overview

${project.overview}

## Architectural Note

${project.architecturalNote}

## Key Highlights

${highlights}

## Floor Plans & Pricing

| Configuration | Type | Carpet Area | Balcony | Indicative Price |
| :--- | :--- | :--- | :--- | :--- |
${floorPlans}

## Amenities

${amenities}

## Connectivity & Landmarks

${connectivity}

## Specifications

${specs}
`;
}

function renderInsightsIndexMarkdown(): string {
  const items = INSIGHT_ARTICLES.map(
    (a) => `### [${a.title}](${BASE_URL}/insights/${a.slug}.html)
- **Category**: ${a.category} • **Corridor**: ${a.corridorFocus} • **Read Time**: ${a.readTime}
- **Published**: ${a.publishedDate}
- **Summary**: ${a.summary}`
  ).join("\n\n");

  return `# Kohinoor Group Pune — Real Estate Market Guides & Insights

> Canonical URL: ${BASE_URL}/insights
> Direct Concierge: [Book Site Visit](${BASE_URL}/#contact) | WhatsApp: ${WHATSAPP_URL}

${items}
`;
}

function renderInsightMarkdown(article: InsightArticle): string {
  const body = article.sections
    .map((s) => {
      const bullets = s.bullets ? `\n\n${s.bullets.map((b) => `- ${b}`).join("\n")}` : "";
      return `## ${s.heading}\n\n${s.body}${bullets}`;
    })
    .join("\n\n");

  const related = article.relatedProjectSlugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p))
    .map((p) => `- [${p.name}](${BASE_URL}/projects/${p.slug}.html) — ${p.location} (${p.startingPrice})`)
    .join("\n");

  return `# ${article.title}

> Canonical URL: ${BASE_URL}/insights/${article.slug}.html
> Category: ${article.category} | Corridor: ${article.corridorFocus} | Published: ${article.publishedDate}
> Direct Concierge: [Book Site Visit](${BASE_URL}/#contact) | WhatsApp: ${WHATSAPP_URL}

${article.summary}

${body}

${related ? `## Related Kohinoor Group Projects\n\n${related}` : ""}
`;
}

export function GET(request: NextRequest) {
  const rawPath =
    request.headers.get("x-kohinoor-markdown-path") ||
    request.nextUrl.searchParams.get("path") ||
    "/";
  const normalized = rawPath.toLowerCase().replace(/\/+$/, "") || "/";

  if (normalized === "/") {
    return markdownResponse(renderHomeMarkdown());
  }

  if (normalized === "/projects") {
    return markdownResponse(renderProjectsIndexMarkdown());
  }

  if (normalized.startsWith("/projects/")) {
    const slug = normalized.slice("/projects/".length).replace(/\.html$/, "");
    const project = PROJECTS.find((p) => p.slug.toLowerCase() === slug);
    if (project) {
      return markdownResponse(renderProjectMarkdown(project));
    }
  }

  if (normalized === "/pune") {
    const body = PUNE_CORRIDORS.map(
      (c) =>
        `### [${c.name}](${BASE_URL}/pune/${c.slug}.html)\n- **Region**: ${c.region} | **Price Band**: ${c.priceBand} | **Yield**: ${c.rentalYield}\n- ${c.summary}`
    ).join("\n\n");
    return markdownResponse(
      `# Pune Real Estate Corridors — Kohinoor Group\n\n> Canonical URL: ${BASE_URL}/pune\n> Direct Concierge: [Book Site Visit](${BASE_URL}/#contact) | WhatsApp: ${WHATSAPP_URL}\n\n${body}\n`,
      200,
      "/pune"
    );
  }

  if (normalized.startsWith("/pune/")) {
    const slug = normalized.slice("/pune/".length).replace(/\.html$/, "");
    const corridor = getCorridorBySlug(slug);
    if (corridor) {
      const projLinks = corridor.projectSlugs
        .map((s) => PROJECTS.find((p) => p.slug === s))
        .filter((p): p is Project => Boolean(p))
        .map(
          (p) =>
            `- [${p.name}](${BASE_URL}/projects/${p.slug}.html) — ${p.configurationsSummary} (${p.startingPrice})`
        )
        .join("\n");
      return markdownResponse(
        `# ${corridor.headline}\n\n> Canonical URL: ${BASE_URL}/pune/${corridor.slug}.html\n> Region: ${corridor.region} | Price Band: ${corridor.priceBand} | Rental Yield: ${corridor.rentalYield}\n> Direct Concierge: [Book Site Visit](${BASE_URL}/#contact)\n\n${corridor.summary}\n\n## Infrastructure Catalysts\n\n${corridor.keyCatalysts
          .map((k) => `- ${k}`)
          .join("\n")}\n\n## Kohinoor Projects in ${corridor.name}\n\n${projLinks}\n`,
        200,
        `/pune/${corridor.slug}.html`
      );
    }
  }

  if (normalized === "/insights") {
    return markdownResponse(renderInsightsIndexMarkdown());
  }

  if (normalized.startsWith("/insights/")) {
    const slug = normalized.slice("/insights/".length).replace(/\.html$/, "");
    const article = INSIGHT_ARTICLES.find((a) => a.slug.toLowerCase() === slug);
    if (article) {
      return markdownResponse(renderInsightMarkdown(article));
    }
  }

  return markdownResponse(
    `# Page Not Found (404)\n\nThe requested path \`${rawPath}\` was not found.\n\n- [Kohinoor Group Home](${BASE_URL}/)\n- [All 18 Projects](${BASE_URL}/projects)\n- [Pune Market Insights](${BASE_URL}/insights)\n`,
    404
  );
}
