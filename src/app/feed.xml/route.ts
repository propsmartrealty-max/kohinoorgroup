import { NextResponse } from "next/server";
import { getAllEnrichedProjects } from "@/data/projects";
import { INSIGHT_ARTICLES } from "@/data/insights";

const BASE_URL = "https://iamkohinoor.com";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const projects = getAllEnrichedProjects();
  const buildDate = new Date("2026-12-25T00:00:00Z").toUTCString();

  const projectItems = projects
    .map((p) => {
      const url = `${BASE_URL}/projects/${p.slug}.html`;
      const desc = `${p.tagline}. ${p.configurationsSummary} starting at ${p.startingPrice} in ${p.location}. MahaRERA: ${p.reraNumber}. Possession: ${p.possession}. ${p.overview}`;
      return `    <item>
      <title>${escapeXml(`${p.name} — ${p.zone}, Pune (${p.configurationsSummary})`)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${buildDate}</pubDate>
      <category>${escapeXml(`${p.category} • ${p.zone}`)}</category>
      <description>${escapeXml(desc)}</description>
    </item>`;
    })
    .join("\n");

  const insightItems = INSIGHT_ARTICLES.map((a) => {
    const url = `${BASE_URL}/insights/${a.slug}.html`;
    return `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(a.publishedDate).toUTCString()}</pubDate>
      <category>${escapeXml(a.category)}</category>
      <description>${escapeXml(a.metaDescription)}</description>
    </item>`;
  }).join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Kohinoor Group Pune — All Projects &amp; Market Insights</title>
    <link>${BASE_URL}/</link>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Official RSS feed for all 18 Kohinoor Group Pune residential &amp; commercial projects across Hinjewadi, Wakad, Baner, Kharadi, Dhanori, Bavdhan, Talegaon &amp; Pimpri PCMC.</description>
    <language>en-in</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
${projectItems}
${insightItems}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
