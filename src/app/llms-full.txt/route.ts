import { NextResponse } from "next/server";
import { getAllEnrichedProjects, DELIVERED_LEGACY_PROJECTS } from "@/data/projects";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { MASTER_SEO_KEYWORDS } from "@/data/puneKeywords";

const BASE_URL = "https://kohinoor.group";

export async function GET() {
  const projects = getAllEnrichedProjects();

  const header = `# Kohinoor Group Pune — Full AI Fetcher Knowledge Base
> Established 1983 by Mr. Krishnakumar Goyal | 54+ Projects Delivered | 13M+ Sq. Ft. Built | 20,000+ Happy Families | Philosophy: Sada Sukhi Raho
> Canonical Portal: ${BASE_URL}/
> Sitemap: ${BASE_URL}/sitemap.xml
> RSS 2.0 Feed: ${BASE_URL}/feed.xml
> JSON Feed 1.1: ${BASE_URL}/feed.json
> Contact: +91 77440 09295 | WhatsApp: https://wa.me/917744009295 | propsmartrealty@gmail.com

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

  const body = `${header}# ALL ${projects.length} ACTIVE KOHINOOR GROUP PUNE PROJECTS\n\n${projectSections}\n# DELIVERED & LEGACY PUNE PORTFOLIO\n\n${legacySection}\n\n# PUNE MARKET & NRI GUIDES\n\n${insightSections}\n# PUNE REAL ESTATE & KOHINOOR TOPIC COVERAGE\n\n${MASTER_SEO_KEYWORDS.map((k) => `- ${k}`).join("\n")}\n`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
