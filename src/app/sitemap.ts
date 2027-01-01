import type { MetadataRoute } from "next";
import { getAllEnrichedProjects } from "@/data/projects";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { PUNE_CORRIDORS } from "@/data/puneCorridors";

const BASE_URL = "https://kohinoor.group";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getAllEnrichedProjects();
  const projectBySlug = new Map(projects.map((p) => [p.slug, p]));
  const now = new Date("2027-01-01T12:30:00Z");

  const PRIORITY_FLAGSHIPS = new Set([
    "kohinoor-uptown-avenue-punawale-pune",
    "kohinoor-avantara-downtown-wakad-pune",
    "kohinoor-central-park-hinjewadi-phase-2-pune",
    "kohinoor-abhimaan-homes-talegaon-pune",
  ]);

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => {
    const isPriority = PRIORITY_FLAGSHIPS.has(project.slug);
    return {
      url: `${BASE_URL}/projects/${project.slug}.html`,
      lastModified: now,
      changeFrequency: isPriority ? "daily" : "weekly",
      priority: isPriority ? 0.98 : project.status === "New Launch" ? 0.95 : 0.9,
      images: [project.heroImage, ...project.galleryImages]
        .filter(Boolean)
        .slice(0, isPriority ? 10 : 6)
        .map((img) => (img.startsWith("http") ? img : `${BASE_URL}${img}`)),
    };
  });

  const insightEntries: MetadataRoute.Sitemap = INSIGHT_ARTICLES.map((a) => ({
    url: `${BASE_URL}/insights/${a.slug}.html`,
    lastModified: a.publishedDate ? new Date(a.publishedDate) : now,
    changeFrequency: "monthly",
    priority: 0.85,
    images: a.heroImage
      ? [a.heroImage.startsWith("http") ? a.heroImage : `${BASE_URL}${a.heroImage}`]
      : undefined,
  }));

  const corridorEntries: MetadataRoute.Sitemap = PUNE_CORRIDORS.map((c) => {
    const corridorImages = c.projectSlugs
      .map((slug) => projectBySlug.get(slug)?.heroImage)
      .filter((img): img is string => Boolean(img))
      .slice(0, 3)
      .map((img) => (img.startsWith("http") ? img : `${BASE_URL}${img}`));

    return {
      url: `${BASE_URL}/pune/${c.slug}.html`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.88,
      ...(corridorImages.length > 0 ? { images: corridorImages } : {}),
    };
  });

  return [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    {
      url: `${BASE_URL}/compare`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.88,
    },
    {
      url: `${BASE_URL}/pune`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/insights`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.88,
    },
    ...projectEntries,
    ...corridorEntries,
    ...insightEntries,
  ];
}
