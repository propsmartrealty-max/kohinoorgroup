import { NextResponse } from "next/server";
import { getAllEnrichedProjects } from "@/data/projects";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { PUNE_CORRIDORS } from "@/data/puneCorridors";

const BASE_URL = "https://kohinoor.group";

export async function GET() {
  const projects = getAllEnrichedProjects();

  const projectItems = projects.map((p) => ({
    id: `${BASE_URL}/projects/${p.slug}.html`,
    url: `${BASE_URL}/projects/${p.slug}.html`,
    title: `${p.name} — ${p.zone}, Pune`,
    summary: `${p.tagline}. ${p.configurationsSummary} starting at ${p.startingPrice}. MahaRERA: ${p.reraNumber}.`,
    content_text: `${p.overview} Address: ${p.address}. Land Parcel: ${p.landParcel}. Scale: ${p.towers}. Possession: ${p.possession}. Highlights: ${p.keyHighlights.join("; ")}.`,
    image: p.heroImage.startsWith("http") ? p.heroImage : `${BASE_URL}${p.heroImage}`,
    date_published: "2027-01-01T12:30:00Z",
    tags: [p.category, p.zone, p.status, ...p.tags],
  }));

  const insightItems = INSIGHT_ARTICLES.map((a) => ({
    id: `${BASE_URL}/insights/${a.slug}.html`,
    url: `${BASE_URL}/insights/${a.slug}.html`,
    title: a.title,
    summary: a.summary,
    content_text: a.sections.map((s) => `${s.heading}: ${s.body}`).join("\n\n"),
    image: a.heroImage.startsWith("http") ? a.heroImage : `${BASE_URL}${a.heroImage}`,
    date_published: `${a.publishedDate}T00:00:00Z`,
    tags: [a.category, a.corridorFocus, ...a.keywords],
  }));

  const corridorItems = PUNE_CORRIDORS.map((c) => ({
    id: `${BASE_URL}/pune/${c.slug}.html`,
    url: `${BASE_URL}/pune/${c.slug}.html`,
    title: c.headline,
    summary: `${c.summary} Price Band: ${c.priceBand}. Rental Yield: ${c.rentalYield}.`,
    content_text: `${c.summary}\n\nKey Catalysts: ${c.keyCatalysts.join("; ")}`,
    date_published: "2027-01-01T12:30:00Z",
    tags: [c.region, c.name, ...c.employmentHubs.slice(0, 4)],
  }));

  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: "Kohinoor Group Pune — Official Projects, Corridors & Market Feed",
    home_page_url: `${BASE_URL}/`,
    feed_url: `${BASE_URL}/feed.json`,
    description:
      `Synced JSON Feed of all ${projects.length} Kohinoor Group Pune landmarks, ${PUNE_CORRIDORS.length} Pune micro-market corridors, and ${INSIGHT_ARTICLES.length} real estate guides.`,
    language: "en-IN",
    authors: [
      {
        name: "Kohinoor Group Pune",
        url: `${BASE_URL}/`,
      },
    ],
    items: [...projectItems, ...corridorItems, ...insightItems],
  };

  return NextResponse.json(feed, {
    status: 200,
    headers: {
      "Content-Type": "application/feed+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
