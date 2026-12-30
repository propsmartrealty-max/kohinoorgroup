import { PROJECTS, type Project } from "@/data/projects";
import { PUNE_CORRIDORS, type PuneCorridor } from "@/data/puneCorridors";
import { INSIGHT_ARTICLES, type InsightArticle } from "@/data/insights";

export interface WebCitation {
  title: string;
  url: string;
  snippet?: string;
}

const STOP_WORDS = new Set([
  "in",
  "at",
  "of",
  "the",
  "and",
  "or",
  "for",
  "to",
  "a",
  "an",
  "is",
  "are",
  "with",
  "near",
  "best",
  "top",
  "price",
  "cost",
  "flats",
  "apartments",
  "homes",
  "pune",
  "kohinoor",
  "group",
]);

function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/(\d)(bhk)/gi, "$1 $2")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => (t.length >= 2 || /^\d$/.test(t)) && !STOP_WORDS.has(t));
}

function scoreText(text: string, tokens: string[]): number {
  if (tokens.length === 0) return 0;
  const lower = text.toLowerCase();
  let score = 0;
  for (const tok of tokens) {
    if (lower.includes(tok)) score += 1;
  }
  return score;
}

export function searchPortfolioEntities(query: string): {
  projects: Project[];
  corridors: PuneCorridor[];
  insights: InsightArticle[];
} {
  const tokens = tokenize(query);

  const scoredProjects = PROJECTS.map((p) => ({
    item: p,
    score:
      scoreText(`${p.name} ${p.location} ${p.zone}`, tokens) * 3 +
      scoreText(`${p.configurationsSummary} ${p.tagline} ${p.tags.join(" ")}`, tokens),
  }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  const scoredCorridors = PUNE_CORRIDORS.map((c) => ({
    item: c,
    score:
      scoreText(`${c.name} ${c.region}`, tokens) * 2 +
      scoreText(`${c.headline} ${c.summary}`, tokens),
  }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  const scoredInsights = INSIGHT_ARTICLES.map((a) => ({
    item: a,
    score:
      scoreText(`${a.title} ${a.corridorFocus}`, tokens) * 2 +
      scoreText(`${a.summary} ${a.keywords.join(" ")}`, tokens),
  }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  return {
    projects: (scoredProjects.length > 0 ? scoredProjects : PROJECTS).slice(0, 5),
    corridors: scoredCorridors.slice(0, 3),
    insights: scoredInsights.slice(0, 3),
  };
}

export async function searchBingRss(query: string, limit = 6): Promise<WebCitation[]> {
  try {
    const url = `https://www.bing.com/search?q=${encodeURIComponent(query)}&format=rss`;
    const res = await fetch(url, {
      signal: AbortSignal.timeout(8_000),
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml",
      },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)];
    const results: WebCitation[] = [];

    for (const item of items.slice(0, limit)) {
      const block = item[1];
      const title = (block.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "")
        .replace(/<!\[CDATA\[|\]\]>/g, "")
        .trim();
      const link = (block.match(/<link>([\s\S]*?)<\/link>/i)?.[1] || "").trim();
      const snippet = (block.match(/<description>([\s\S]*?)<\/description>/i)?.[1] || "")
        .replace(/<!\[CDATA\[|\]\]>/g, "")
        .replace(/<[^>]+>/g, "")
        .trim();
      if (link.startsWith("http")) {
        results.push({ title: title || link, url: link, snippet });
      }
    }
    return results;
  } catch {
    return [];
  }
}

export function formatGroundedAnswer(
  query: string,
  webCitations: WebCitation[] = []
): { answer: string; citations: WebCitation[] } {
  const { projects, corridors, insights } = searchPortfolioEntities(query);

  const lines: string[] = [
    `Kohinoor Group Pune Verified Matches (${projects.length}):`,
    ...projects.map(
      (p) =>
        `- ${p.name} (${p.location}, ${p.zone}): ${p.configurationsSummary}, starting ${p.startingPrice} | ${p.status} | MahaRERA: ${p.reraNumber} | https://kohinoor.group/projects/${p.slug}.html`
    ),
  ];

  if (corridors.length > 0) {
    lines.push(
      "",
      "Relevant Pune Micro-Markets:",
      ...corridors.map(
        (c) =>
          `- ${c.name}: ${c.priceBand} (Yield ${c.rentalYield}) | https://kohinoor.group/pune/${c.slug}.html`
      )
    );
  }

  if (insights.length > 0) {
    lines.push(
      "",
      "Buyer Guides:",
      ...insights.map(
        (a) => `- ${a.title} | https://kohinoor.group/insights/${a.slug}.html`
      )
    );
  }

  if (webCitations.length > 0) {
    lines.push(
      "",
      "Live Web References:",
      ...webCitations.map(
        (c, i) => `${i + 1}. ${c.title}${c.snippet ? ` — ${c.snippet}` : ""} (${c.url})`
      )
    );
  }

  lines.push("", "Direct Concierge & Site Visits: +91 77440 09295 (https://kohinoor.group).");

  const internalCitations: WebCitation[] = [
    ...projects.map((p) => ({
      title: `${p.name} — ${p.location}`,
      url: `https://kohinoor.group/projects/${p.slug}.html`,
    })),
    ...corridors.map((c) => ({
      title: c.name,
      url: `https://kohinoor.group/pune/${c.slug}.html`,
    })),
  ];

  const mergedCitations = Array.from(
    new Map([...webCitations, ...internalCitations].map((c) => [c.url, c])).values()
  );

  return { answer: lines.join("\n"), citations: mergedCitations };
}
