"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Project, LegacyProject } from "@/data/projects";
import { ArrowUpRight, MapPin, Search, X } from "lucide-react";

interface Props {
  projects: Project[];
  deliveredLegacy: LegacyProject[];
}

const CURATED_COLLECTIONS = [
  { id: "all", label: "All Projects", query: "" },
  { id: "2-bhk", label: "2 BHK IT Corridor", query: "2 bhk" },
  { id: "3-bhk", label: "3 BHK Family Homes", query: "3 bhk" },
  { id: "luxury", label: "4 BHK & Sky Duplex", query: "duplex" },
  { id: "ready", label: "Ready / Zero GST", query: "ready" },
  { id: "commercial", label: "Commercial & Retail", query: "commercial" },
];

export default function ProjectsDirectoryClient({
  projects,
  deliveredLegacy,
}: Props) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlQuery = searchParams.get("q") ?? "";
  const [inputValue, setInputValue] = useState(urlQuery);

  const activeQuery = (inputValue || urlQuery).trim().toLowerCase();

  const queryTokens = useMemo(
    () =>
      activeQuery
        .replace(/(\d)(bhk)/gi, "$1 $2")
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter((t) => t.length >= 2 || /^\d$/.test(t)),
    [activeQuery]
  );

  const filteredProjects = useMemo(() => {
    if (queryTokens.length === 0) return projects;
    return projects.filter((p) => {
      const haystack = [
        p.name,
        p.location,
        p.zone,
        p.tagline,
        p.configurationsSummary,
        p.floorPlans.map((fp) => `${fp.label} ${fp.type}`).join(" "),
        p.tags.join(" "),
        p.category,
        p.status,
        p.startingPrice,
        p.reraNumber,
        p.slug,
      ]
        .join(" ")
        .toLowerCase();
      return queryTokens.every((tok) => haystack.includes(tok));
    });
  }, [projects, queryTokens]);

  const filteredLegacy = useMemo(() => {
    if (queryTokens.length === 0) return deliveredLegacy;
    return deliveredLegacy.filter((item) => {
      const text = `${item.name} ${item.location} ${item.category}`.toLowerCase();
      return queryTokens.every((tok) => text.includes(tok));
    });
  }, [deliveredLegacy, queryTokens]);

  const residential = filteredProjects.filter(
    (p) => p.category === "Residential"
  );
  const commercial = filteredProjects.filter(
    (p) => p.category === "Commercial"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = inputValue.trim();
    router.replace(q ? `/projects?q=${encodeURIComponent(q)}` : "/projects", {
      scroll: false,
    });
  };

  const handleClear = () => {
    setInputValue("");
    router.replace("/projects", { scroll: false });
  };

  return (
    <div className="space-y-12">
      {/* Search Bar (wired to WebSite SearchAction /projects?q=...) */}
      <div className="space-y-3">
        <form
          onSubmit={handleSubmit}
          role="search"
          aria-label="Search Kohinoor Group Pune Projects"
          className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center bg-white p-3 rounded-2xl border border-black/10 shadow-xs"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#18181B]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              name="q"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search by project, Pune location (Wakad, Hinjewadi, Kharadi, Baner), 2/3/4 BHK, or RERA..."
              aria-label="Search projects"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#F4F1EA]/60 border border-black/8 text-sm text-[#18181B] placeholder:text-[#18181B]/45 focus:outline-none focus:border-[#C8232C]"
            />
            {inputValue && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#18181B]/50 hover:text-[#C8232C]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            Search Portfolio
          </button>
        </form>

        {/* Curated Collection Quick Pills */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Curated Collections">
          {CURATED_COLLECTIONS.map((col) => {
            const isActive = activeQuery === col.query;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => {
                  setInputValue(col.query);
                  router.replace(
                    col.query ? `/projects?q=${encodeURIComponent(col.query)}` : "/projects",
                    { scroll: false }
                  );
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#C8232C] text-white border-[#C8232C]"
                    : "bg-white text-[#18181B]/75 border-black/10 hover:border-[#C8232C]/50 hover:text-[#C8232C]"
                }`}
              >
                {col.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeQuery && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#18181B]/75 bg-white/80 px-4 py-3 rounded-xl border border-black/8">
          <span>
            Showing <strong>{filteredProjects.length}</strong> active &amp;{" "}
            <strong>{filteredLegacy.length}</strong> delivered landmarks for{" "}
            <strong className="text-[#C8232C]">&ldquo;{inputValue || urlQuery}&rdquo;</strong>
          </span>
          <button
            type="button"
            onClick={handleClear}
            className="text-xs font-semibold text-[#C8232C] hover:underline"
          >
            Reset filter
          </button>
        </div>
      )}

      {filteredProjects.length === 0 && filteredLegacy.length === 0 && (
        <div className="rounded-3xl bg-white p-10 text-center border border-black/8 space-y-3">
          <p className="font-serif text-2xl text-[#18181B]">
            No projects matched &ldquo;{inputValue || urlQuery}&rdquo;
          </p>
          <p className="text-sm text-[#18181B]/65">
            Try searching for Wakad, Punawale, Hinjewadi, Baner, Kharadi,
            Dhanori, Bavdhan, Talegaon, Pimpri, 2 BHK, 3 BHK, or 4 BHK.
          </p>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C8232C] text-white text-xs font-semibold uppercase tracking-wider"
          >
            Show All {projects.length} Projects
          </button>
        </div>
      )}

      {[
        {
          title: `Residential Townships & Luxury Homes (${residential.length})`,
          items: residential,
        },
        {
          title: `Grade-A Commercial & High-Street Retail (${commercial.length})`,
          items: commercial,
        },
      ]
        .filter((g) => g.items.length > 0)
        .map((group) => (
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
                      alt={`${p.name} in ${p.location}, ${p.zone}, Pune — ${p.configurationsSummary}`}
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

      {filteredLegacy.length > 0 && (
        <section className="space-y-6 pt-4">
          <div className="border-b border-black/10 pb-3">
            <h2 className="font-serif text-3xl text-[#18181B]">
              Delivered &amp; Legacy Pune Portfolio ({filteredLegacy.length}
              {!activeQuery ? "+" : ""} Landmarks)
            </h2>
            <p className="text-sm text-[#18181B]/65 mt-1">
              Completed residential, commercial, and redevelopment landmarks
              across Pune &amp; PCMC.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredLegacy.map((item) => (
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
      )}
    </div>
  );
}
