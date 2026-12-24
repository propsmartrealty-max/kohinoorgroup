import type { MetadataRoute } from "next";
import { getAllEnrichedProjects } from "@/data/projects";

const BASE_URL = "https://iamkohinoor.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getAllEnrichedProjects();
  const now = new Date("2026-12-17");

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}.html`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: project.status === "New Launch" ? 0.95 : 0.9,
  }));

  return [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...projectEntries,
  ];
}
