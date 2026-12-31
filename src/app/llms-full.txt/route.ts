import { NextResponse } from "next/server";
import { getAllEnrichedProjects, DELIVERED_LEGACY_PROJECTS } from "@/data/projects";
import { PUNE_CORRIDORS } from "@/data/puneCorridors";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { MASTER_SEO_KEYWORDS } from "@/data/puneKeywords";

const BASE_URL = "https://kohinoor.group";

export async function GET() {
  const projects = getAllEnrichedProjects();

  const header = `# Kohinoor Group Pune — Full AI Fetcher Knowledge Base
> Established 1983 by Mr. Krishnakumar Goyal | 54+ Projects Delivered | 13M+ Sq. Ft. Built | 20,000+ Happy Families | Philosophy: Sada Sukhi Raho
> Canonical Portal: ${BASE_URL}/
> Sitemap (${5 + projects.length + PUNE_CORRIDORS.length + INSIGHT_ARTICLES.length} URLs): ${BASE_URL}/sitemap.xml
> Google Products Feed: ${BASE_URL}/google-products.xml
> RSS 2.0 Feed: ${BASE_URL}/feed.xml
> JSON Feed 1.1: ${BASE_URL}/feed.json
> MCP Endpoint: ${BASE_URL}/mcp
> A2A Endpoint: ${BASE_URL}/api/a2a
> OpenAI-Compatible Chat Completions: ${BASE_URL}/api/v1/chat/completions
> Concierge Enquiry API: ${BASE_URL}/api/enquiry

`;

  const projectSections = projects
    .map((p) => {
      const plans = p.floorPlans
        .map((fp) => `  - ${fp.label} (${fp.type}): ${fp.carpetArea} | ${fp.price}`)
        .join("\n");
      const nearby = p.connectivity
        .map((c) => `  - ${c.landmark} (${c.category}): ${c.distance} (${c.time})`)
        .join("\n");
      return `## ${p.name}
- Canonical URL: ${BASE_URL}/projects/${p.slug}.html
- Category & Segment: ${p.category} • ${p.segment} (${p.relevanceTier})
- Pune Corridor: ${p.zone}
- Address: ${p.address}
- Status & Possession: ${p.status} • ${p.possession}
- Starting Price: ${p.startingPrice}
- Configurations: ${p.configurationsSummary}
- Land & Scale: ${p.landParcel} • ${p.towers}
- MahaRERA: ${p.reraNumber}
- Overview: ${p.overview}
- Floor Plans:\n${plans}
- Connectivity:\n${nearby}
`;
    })
    .join("\n");

  const corridorSections = PUNE_CORRIDORS.map(
    (c) => `## Corridor: ${c.name} (${c.region})
- Canonical URL: ${BASE_URL}/pune/${c.slug}.html
- Price Band: ${c.priceBand} | Rental Yield: ${c.rentalYield}
- Summary: ${c.summary}
- Linked Projects: ${c.projectSlugs.map((s) => `${BASE_URL}/projects/${s}.html`).join(", ")}
`
  ).join("\n");

  const insightSections = INSIGHT_ARTICLES.map(
    (a) => `## Guide: ${a.title}
- Canonical URL: ${BASE_URL}/insights/${a.slug}.html
- Category: ${a.category} (${a.corridorFocus})
- Summary: ${a.summary}
`
  ).join("\n");

  const legacySection = DELIVERED_LEGACY_PROJECTS.map(
    (l) => `- ${l.name} (${l.location} • ${l.category} • Delivered): ${l.ogUrl}`
  ).join("\n");

  const body = `${header}# ALL ${projects.length} ACTIVE KOHINOOR GROUP PUNE PROJECTS\n\n${projectSections}\n# ALL ${PUNE_CORRIDORS.length} PUNE & PCMC MICRO-MARKET CORRIDORS\n\n${corridorSections}\n# DELIVERED & LEGACY PUNE PORTFOLIO\n\n${legacySection}\n\n# ALL ${INSIGHT_ARTICLES.length} PUNE MARKET & NRI GUIDES\n\n${insightSections}\n# PUNE REAL ESTATE & KOHINOOR TOPIC COVERAGE\n\n${MASTER_SEO_KEYWORDS.map((k) => `- ${k}`).join("\n")}\n`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
