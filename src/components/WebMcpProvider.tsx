"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PROJECTS } from "@/data/projects";

interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown>;
}

interface ModelContext {
  registerTool: (tool: WebMcpTool, options?: { signal?: AbortSignal }) => void;
}

export default function WebMcpProvider() {
  const router = useRouter();

  useEffect(() => {
    if (typeof navigator === "undefined" || !("modelContext" in navigator)) {
      return;
    }
    const modelContext = (navigator as Navigator & { modelContext?: ModelContext })
      .modelContext;
    if (!modelContext || typeof modelContext.registerTool !== "function") {
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;

    modelContext.registerTool(
      {
        name: "search_kohinoor_projects",
        description:
          "Search Kohinoor Group Pune projects by location, zone, or BHK configuration.",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Keyword such as Punawale, Wakad, Hinjewadi, Baner, 2 BHK, or 3 BHK",
            },
          },
        },
        execute: async (args) => {
          const q = String(args?.query || "").toLowerCase();
          return PROJECTS.filter(
            (p) =>
              !q ||
              p.name.toLowerCase().includes(q) ||
              p.location.toLowerCase().includes(q) ||
              p.zone.toLowerCase().includes(q) ||
              p.configurationsSummary.toLowerCase().includes(q)
          ).map((p) => ({
            slug: p.slug,
            name: p.name,
            location: p.location,
            startingPrice: p.startingPrice,
            configurations: p.configurationsSummary,
            reraNumber: p.reraNumber,
            url: `/projects/${p.slug}.html`,
          }));
        },
      },
      { signal }
    );

    modelContext.registerTool(
      {
        name: "navigate_to_project",
        description: "Navigate the browser to a Kohinoor Group Pune project page.",
        inputSchema: {
          type: "object",
          required: ["slug"],
          properties: {
            slug: { type: "string", description: "Project slug" },
          },
        },
        execute: async (args) => {
          const clean = String(args?.slug || "").replace(/\.html$/i, "");
          router.push(`/projects/${clean}.html`);
          return { navigatedTo: `/projects/${clean}.html` };
        },
      },
      { signal }
    );

    modelContext.registerTool(
      {
        name: "submit_kohinoor_enquiry",
        description: "Submit a verified project enquiry or site visit request.",
        inputSchema: {
          type: "object",
          required: ["name", "phone", "project"],
          properties: {
            name: { type: "string" },
            phone: { type: "string" },
            project: { type: "string" },
            visitDate: { type: "string" },
          },
        },
        execute: async (args) => {
          const res = await fetch("/api/enquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(args),
          });
          return res.json();
        },
      },
      { signal }
    );

    return () => {
      controller.abort();
    };
  }, [router]);

  return null;
}
