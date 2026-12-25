import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllEnrichedProjects, DELIVERED_LEGACY_PROJECTS } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowUpRight, Building2, MapPin } from "lucide-react";

const BASE_URL = "https://kohinoor.group";

export const metadata: Metadata = {
  title: "All 18 Kohinoor Group Projects in Pune | Residential & Commercial Directory",
  description:
    "Browse the complete directory of all 18 Kohinoor Group Pune residential townships and Grade-A commercial towers across Hinjewadi, Wakad, Baner, Kharadi, Dhanori, Bavdhan, Talegaon & Pimpri PCMC.",
  alternates: {
    canonical: `${BASE_URL}/projects`,
  },
};

export default function ProjectsDirectoryPage() {
  const projects = getAllEnrichedProjects();
  const residential = projects.filter((p) => p.category === "Residential");
  const commercial = projects.filter((p) => p.category === "Commercial");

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

        {[
          { title: `Residential Townships & Luxury Homes (${residential.length})`, items: residential },
          { title: `Grade-A Commercial & High-Street Retail (${commercial.length})`, items: commercial },
        ].map((group) => (
          <section key={group.title} className="space-y-6">
            <h2 className="font-serif text-3xl text-[#18181B] border-b border-black/10 pb-3">
              {group.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.items.map((p) => (
                <article
                  key={p.slug}
                  className="group rounded-2xl bg-white border border-black/8 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C8232C]/40 transition-all flex flex-col"
                >
                  <Link
                    href={`/projects/${p.slug}.html`}
                    className="relative h-48 bg-[#18181B] block overflow-hidden"
                  >
                    <Image
                      src={p.heroImage}
                      alt={`${p.name} in ${p.zone}, Pune`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#C8232C] text-white text-[10px] font-bold uppercase tracking-wider">
                      {p.status}
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 text-white flex items-end justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/80 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#E03E46]" />
                          {p.zone}
                        </p>
                        <h3 className="font-serif text-xl font-medium">
                          {p.name}
                        </h3>
                      </div>
                      <span className="text-sm font-bold text-[#F4F1EA]">
                        {p.startingPrice}
                      </span>
                    </div>
                  </Link>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3 text-xs">
                    <p className="text-[#18181B]/75 line-clamp-2">{p.tagline}</p>
                    <div className="flex items-center justify-between pt-2 border-t border-black/8 text-[#18181B]/70">
                      <span>{p.configurationsSummary}</span>
                      <span className="font-mono text-[10px]">
                        {p.reraNumber.split(" / ")[0]}
                      </span>
                    </div>
                    <Link
                      href={`/projects/${p.slug}.html`}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white font-semibold uppercase tracking-wider transition-colors"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        {/* Delivered & Legacy Pune Archive (Scraped from iamkohinoor.com) */}
        <section className="space-y-6 pt-4">
          <div className="border-b border-black/10 pb-3">
            <h2 className="font-serif text-3xl text-[#18181B]">
              Delivered &amp; Legacy Pune Portfolio ({DELIVERED_LEGACY_PROJECTS.length}+ Landmarks)
            </h2>
            <p className="text-sm text-[#18181B]/65 mt-1">
              Completed residential, commercial, and redevelopment landmarks
              across Pune &amp; PCMC sourced from iamkohinoor.com.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DELIVERED_LEGACY_PROJECTS.map((item) => (
              <div
                key={item.name}
                className="p-4 rounded-2xl bg-white border border-black/8 flex flex-col justify-between space-y-2"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#C8232C] font-semibold">
                    {item.category} • Delivered
                  </span>
                  <h3 className="font-serif text-lg text-[#18181B] mt-0.5">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#18181B]/60">{item.location}</p>
                </div>
                <a
                  href={item.ogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-[#C8232C] hover:underline inline-flex items-center gap-1 pt-1"
                >
                  <span>iamkohinoor.com Archive</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
