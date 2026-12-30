import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllEnrichedProjects, DELIVERED_LEGACY_PROJECTS } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsDirectoryClient from "@/components/ProjectsDirectoryClient";
import { Building2 } from "lucide-react";

const BASE_URL = "https://kohinoor.group";

export const metadata: Metadata = {
  title: "All 18 Kohinoor Group Projects in Pune | Residential & Commercial Directory",
  description:
    "Browse the complete directory of all 18 Kohinoor Group Pune residential townships and Grade-A commercial towers across Hinjewadi, Wakad, Baner, Kharadi, Dhanori, Bavdhan, Talegaon & Pimpri PCMC.",
  alternates: {
    canonical: `${BASE_URL}/projects`,
  },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/projects`,
    title: "All 18 Kohinoor Group Projects in Pune | Residential & Commercial Directory",
    description:
      "Browse all 18 active Kohinoor Group residential & commercial projects across Pune & PCMC with MahaRERA numbers, floor plans, and pricing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "All 18 Kohinoor Group Projects in Pune | Residential & Commercial Directory",
    description:
      "Browse all 18 active Kohinoor Group residential & commercial projects across Pune & PCMC with MahaRERA numbers, floor plans, and pricing.",
  },
};

export default function ProjectsDirectoryPage() {
  const projects = getAllEnrichedProjects();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "All Pune Projects",
            item: `${BASE_URL}/projects`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "All 18 Kohinoor Group Projects in Pune",
        numberOfItems: projects.length,
        itemListElement: projects.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: p.name,
          url: `${BASE_URL}/projects/${p.slug}.html`,
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#18181B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar variant="master" />

      <main
        id="main-content"
        className="flex-1 pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-14"
      >
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-[#18181B]/60"
        >
          <Link href="/" className="hover:text-[#C8232C] font-medium">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#18181B] font-semibold" aria-current="page">
            All {projects.length} Pune Projects
          </span>
        </nav>

        <header className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
            <Building2 className="w-3.5 h-3.5" />
            <span>Complete Crawl-Ready Project Directory</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#18181B] leading-[1.06]">
            All {projects.length} Kohinoor Group Projects Across Pune
          </h1>
          <p className="text-base text-[#18181B]/70 leading-relaxed">
            Every residential township and commercial tower by Kohinoor Group
            Pune—complete with MahaRERA numbers, configurations, starting
            prices, and direct links to each project&apos;s dedicated HTML5 page.
          </p>
        </header>

        <Suspense fallback={null}>
          <ProjectsDirectoryClient
            projects={projects}
            deliveredLegacy={DELIVERED_LEGACY_PROJECTS}
          />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
