import type { MetadataRoute } from "next";
import { getAllEnrichedProjects } from "@/data/projects";
import { INSIGHT_ARTICLES } from "@/data/insights";

const BASE_URL = "https://kohinoor.group";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getAllEnrichedProjects();
  const now = new Date("2026-12-24T19:30:00Z");

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}.html`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: project.status === "New Launch" ? 0.95 : 0.9,
  }));

  const insightEntries: MetadataRoute.Sitemap = INSIGHT_ARTICLES.map((a) => ({
    url: `${BASE_URL}/insights/${a.slug}.html`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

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
      url: `${BASE_URL}/insights`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.88,
    },
    ...projectEntries,
    ...insightEntries,
  ];
}
