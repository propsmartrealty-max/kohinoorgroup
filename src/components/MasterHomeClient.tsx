"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { BRAND_STATS, PROJECTS, getAllEnrichedProjects } from "@/data/projects";
import {
  AI_PERSONAS,
  AIPersonaId,
  segregatePortfolioByRelevance,
} from "@/lib/aiRelevance";
import Navbar from "./Navbar";
import Footer from "./Footer";
import EnquiryModal from "./EnquiryModal";
import {
  ScrollProgressBar,
  EditorialHeadlineReveal,
  ArchitecturalMarquee,
  MagneticTiltCard,
  AnimatedStat,
  ARCHITECTURAL_EASE,
} from "./MotionPrimitives";
import {
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  Sparkles,
  Brain,
  Award,
  Clock,
  Leaf,
  HeartHandshake,
  RotateCcw,
  LayoutGrid,
  Table2,
  GitCompare,
  X,
  Check,
} from "lucide-react";

const QUICK_AI_PROMPTS = [
  "3 BHK in Baner or Wakad",
  "2 BHK under 85L near Hinjewadi",
  "Ready to move zero GST",
  "Commercial office in KP Annexe or Pimpri",
];

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "100% MahaRERA Transparent",
    desc: "Crystal-clear carpet area disclosures, QR-verified registrations, and zero hidden charges.",
  },
  {
    icon: Clock,
    title: "Precision & On-Time Delivery",
    desc: "54+ delivered landmarks across Pune & PCMC built with Aluform monolithic engineering.",
  },
  {
    icon: Leaf,
    title: "IGBC Biophilic Habitats",
    desc: "Solar water heating, STP landscape recycling, EV bays, and 70%+ open green podiums.",
  },
  {
    icon: HeartHandshake,
    title: "Sada Sukhi Raho Care",
    desc: "Dedicated post-possession facility management and resident relations for life.",
  },
];

export default function MasterHomeClient() {
  const [activePersona, setActivePersona] = useState<AIPersonaId>("all");
  const [aiQuery, setAiQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedProjectForEnquiry, setSelectedProjectForEnquiry] = useState<
    string | undefined
  >(undefined);

  const { scrollY } = useScroll();
  const watermarkY = useTransform(scrollY, [0, 700], [0, 90]);
  const watermarkRotate = useTransform(scrollY, [0, 700], [0, 12]);

  const enrichedAll = useMemo(() => getAllEnrichedProjects(), []);
  const spotlights = useMemo(
    () =>
      ["uptown-avenue", "avantara", "central-park", "abhimaan-homes"]
        .map((key) => enrichedAll.find((p) => p.ogKey === key || p.slug === key))
        .filter(Boolean) as typeof enrichedAll,
    [enrichedAll]
  );

  const activeSpotlight = spotlights[spotlightIdx] || enrichedAll[0];

  const segregatedGroups = useMemo(
    () => segregatePortfolioByRelevance(activePersona, aiQuery),
    [activePersona, aiQuery]
  );

  const isAIFiltered = activePersona !== "all" || aiQuery.trim().length > 0;

  const openEnquiry = (projectName?: string) => {
    setSelectedProjectForEnquiry(projectName);
    setEnquiryOpen(true);
  };

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return [...prev.slice(1), slug];
      return [...prev, slug];
    });
  };

  const comparedProjects = useMemo(
    () =>
      compareSlugs
        .map((s) => enrichedAll.find((p) => p.slug === s))
        .filter(Boolean) as typeof enrichedAll,
    [compareSlugs, enrichedAll]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#18181B]">
      <ScrollProgressBar />
      <Navbar variant="master" onOpenEnquiry={openEnquiry} />

      <main id="main-content">
      {/* SUNLIT SPLIT-SCREEN EDITORIAL HERO */}
      <section className="relative overflow-hidden pt-28 pb-14 lg:pt-32 lg:pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.img
          src="/brand/theme-element.svg"
          alt=""
          aria-hidden="true"
          style={{ y: watermarkY, rotate: watermarkRotate }}
          className="pointer-events-none select-none absolute -right-24 top-12 w-[420px] opacity-[0.06]"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline + AI Command Dock */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/8 shadow-xs text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C8232C]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Est. 1983 • {PROJECTS.length} Pune Landmarks</span>
            </div>

            <EditorialHeadlineReveal
              text="Architecture of Sada Sukhi Raho, Matched to You."
              accentWord="Sada"
              className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] font-medium text-[#18181B] leading-[1.03] tracking-tight"
            />

            <p className="text-base sm:text-lg text-[#18181B]/70 leading-relaxed max-w-2xl">
              Explore Kohinoor Group&apos;s complete {PROJECTS.length}-project
              Pune portfolio. Use the AI Relevance Engine below to segregate
              residences and commercial towers by your exact goal, budget, and
              corridor.
            </p>

            {/* AI Command Input */}
            <div className="space-y-3">
              <div className="p-2 rounded-2xl bg-white border border-black/10 shadow-lg shadow-black/5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="flex items-center gap-3 px-3.5 py-2 flex-1">
                  <Brain className="w-5 h-5 text-[#C8232C] shrink-0" />
                  <input
                    type="text"
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    placeholder="Ask AI: '3 BHK in Baner', 'ready under 1 Cr', 'KP Annexe office'..."
                    className="w-full bg-transparent text-sm text-[#18181B] placeholder:text-[#18181B]/40 focus:outline-none"
                  />
                </div>
                {isAIFiltered && (
                  <button
                    onClick={() => {
                      setActivePersona("all");
                      setAiQuery("");
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F4F1EA] hover:bg-black/10 text-xs font-medium text-[#18181B] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
                <a
                  href="#portfolio"
                  className="px-6 py-3 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-xs font-semibold uppercase tracking-[0.14em] text-center transition-colors whitespace-nowrap shadow-xs"
                >
                  Segregate Now
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="text-[#18181B]/55 font-medium">
                  Try AI Intent:
                </span>
                {QUICK_AI_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => {
                      setAiQuery(prompt);
                      document
                        .getElementById("portfolio")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-3 py-1 rounded-full bg-white hover:bg-[#18181B] hover:text-white border border-black/10 text-[#18181B]/75 transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Compact Legacy Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-4 border-t border-black/10">
              {BRAND_STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-serif text-3xl text-[#C8232C] font-semibold">
                    <AnimatedStat value={s.value} />
                  </div>
                  <div className="text-xs font-semibold text-[#18181B]">
                    {s.label}
                  </div>
                  <div className="text-[11px] text-[#18181B]/55">{s.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Flagship Spotlight Bento */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-5"
          >
            {activeSpotlight && (
              <div className="rounded-3xl bg-white border border-black/8 shadow-xl overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSpotlight.slug}
                    initial={{ opacity: 0.25, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                  >
                    <Link
                      href={`/projects/${activeSpotlight.slug}.html`}
                      className="relative h-72 sm:h-80 block bg-[#18181B] group overflow-hidden"
                    >
                      <Image
                        src={activeSpotlight.heroImage}
                        alt={`${activeSpotlight.name} in ${activeSpotlight.location}, Pune — ${activeSpotlight.configurationsSummary}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority
                        fetchPriority="high"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-white/95 text-[#18181B] text-[10px] font-bold uppercase tracking-widest">
                          Flagship Spotlight
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#C8232C] text-white text-[10px] font-semibold uppercase tracking-wider">
                          {activeSpotlight.status}
                        </span>
                      </div>
                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <p className="text-[11px] uppercase tracking-widest text-white/80 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#E03E46]" />
                          {activeSpotlight.zone}
                        </p>
                        <h2 className="font-serif text-3xl font-medium mt-0.5">
                          {activeSpotlight.name}
                        </h2>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/20 text-xs">
                          <span>{activeSpotlight.configurationsSummary}</span>
                          <span className="font-semibold text-[#F4F1EA]">
                            {activeSpotlight.startingPrice}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </AnimatePresence>

                {/* Spotlight Switcher Tabs */}
                <div className="p-3 bg-white grid grid-cols-4 gap-1.5">
                  {spotlights.map((sp, idx) => (
                    <button
                      key={sp.slug}
                      onClick={() => setSpotlightIdx(idx)}
                      className={`relative py-2 px-2 rounded-xl text-[11px] font-semibold truncate transition-colors cursor-pointer ${
                        idx === spotlightIdx
                          ? "text-white"
                          : "bg-[#F4F1EA] text-[#18181B]/70 hover:bg-black/10"
                      }`}
                    >
                      {idx === spotlightIdx && (
                        <motion.span
                          layoutId="spotlight-active-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-[#C8232C] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">
                        {sp.name
                          .replace("Kohinoor ", "")
                          .replace(" by Kohinoor", "")
                          .replace(" — Pimpri", "")}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ARCHITECTURAL MARQUEE TICKER */}
      <ArchitecturalMarquee
        items={[
          "Sada Sukhi Raho • Est. 1983",
          "54+ Landmarks Delivered",
          "13M+ Sq. Ft. Built",
          "20,000+ Happy Families",
          "New Baner & Balewadi",
          "Downtown Wakad",
          "Hinjewadi Phase 1 & 2",
          "New Kharadi & Dhanori",
          "Pimpri PCMC & KP Annexe",
        ]}
      />

      {/* AI RELEVANCE PORTFOLIO WORKSPACE */}
      <section
        id="portfolio"
        className="scroll-mt-24 py-14 bg-white border-y border-black/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header + View Mode Switcher */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
                <Brain className="w-3.5 h-3.5" />
                AI Relevance Engine • {PROJECTS.length} Projects
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#18181B]">
                Segregated Portfolio
              </h2>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto bg-[#F4F1EA] p-1 rounded-xl border border-black/8">
              <button
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white text-[#18181B] shadow-xs"
                    : "text-[#18181B]/60 hover:text-[#18181B]"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Editorial Cards</span>
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === "table"
                    ? "bg-white text-[#18181B] shadow-xs"
                    : "text-[#18181B]/60 hover:text-[#18181B]"
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>Matrix Table</span>
              </button>
            </div>
          </div>

          {/* AI Persona Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {AI_PERSONAS.map((persona) => {
              const active = activePersona === persona.id;
              return (
                <button
                  key={persona.id}
                  onClick={() => setActivePersona(persona.id)}
                  className={`relative text-left p-3.5 rounded-2xl border transition-colors cursor-pointer flex flex-col justify-between gap-1.5 overflow-hidden ${
                    active
                      ? "border-[#C8232C] text-white shadow-md"
                      : "bg-[#F4F1EA]/70 border-black/8 text-[#18181B] hover:border-[#C8232C]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="persona-active-bg"
                      transition={{ type: "spring", stiffness: 350, damping: 32 }}
                      className="absolute inset-0 bg-[#C8232C]"
                    />
                  )}
                  <div className="relative z-10 text-xs font-semibold leading-snug">
                    {persona.label}
                  </div>
                  <p
                    className={`relative z-10 text-[11px] leading-tight line-clamp-2 ${
                      active ? "text-white/90" : "text-[#18181B]/60"
                    }`}
                  >
                    {persona.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* SEGREGATED GROUPS */}
          <div className="space-y-14 pt-2">
            {segregatedGroups.map((group) => (
              <div key={group.title} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-black/10">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#18181B]">
                      {group.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#18181B]/60">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#F4F1EA] border border-black/10 text-[11px] font-semibold text-[#C8232C] self-start sm:self-auto">
                    {group.badge}
                  </span>
                </div>

                {viewMode === "grid" ? (
                  <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  >
                    {group.items.map(({ project, score, reasons }, idx) => {
                      const isCompared = compareSlugs.includes(project.slug);
                      return (
                        <motion.div
                          key={project.slug}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.1 }}
                          transition={{
                            duration: 0.45,
                            delay: Math.min(idx * 0.05, 0.25),
                            ease: ARCHITECTURAL_EASE,
                          }}
                        >
                          <MagneticTiltCard className="h-full">
                            <article className="group h-full rounded-2xl bg-[#F4F1EA]/55 border border-black/8 overflow-hidden hover:bg-white hover:shadow-xl hover:border-[#C8232C]/40 transition-all duration-300 flex flex-col">
                          <Link
                            href={`/projects/${project.slug}.html`}
                            className="relative h-52 overflow-hidden bg-[#18181B] block"
                          >
                            <Image
                              src={project.heroImage}
                              alt={`${project.name} in ${project.location}, ${project.zone}, Pune — ${project.configurationsSummary}`}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                              <span className="px-2.5 py-1 rounded-lg bg-white/95 text-[#18181B] text-[10px] font-bold uppercase tracking-wider">
                                {project.status}
                              </span>
                              {isAIFiltered ? (
                                <span className="px-2.5 py-1 rounded-lg bg-[#C8232C] text-white text-[10px] font-bold uppercase tracking-wider">
                                  {score}% AI Match
                                </span>
                              ) : (
                                <span className="px-2.5 py-1 rounded-lg bg-[#18181B]/80 text-white text-[10px] font-medium uppercase tracking-wider">
                                  {project.category}
                                </span>
                              )}
                            </div>

                            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                              <div>
                                <p className="text-[10px] uppercase tracking-wider text-white/80 flex items-center gap-1">
                                  <MapPin className="w-3 h-3 text-[#E03E46]" />
                                  {project.zone}
                                </p>
                                <h4 className="font-serif text-xl sm:text-2xl font-medium leading-tight">
                                  {project.name}
                                </h4>
                              </div>
                              <div className="text-right shrink-0 ml-2">
                                <span className="text-sm font-bold text-[#F4F1EA]">
                                  {project.startingPrice}
                                </span>
                              </div>
                            </div>
                          </Link>

                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div className="space-y-3">
                              <p className="text-xs sm:text-sm text-[#18181B]/75 line-clamp-2">
                                {project.tagline}
                              </p>

                              <div className="flex flex-wrap gap-1.5">
                                {reasons.map((r) => (
                                  <span
                                    key={r}
                                    className="px-2.5 py-0.5 rounded-md bg-white border border-black/8 text-[10px] font-medium text-[#C8232C]"
                                  >
                                    {r}
                                  </span>
                                ))}
                              </div>

                              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-black/8 text-xs">
                                <div>
                                  <span className="text-[10px] uppercase tracking-wider text-[#18181B]/50 block">
                                    Config
                                  </span>
                                  <span className="font-medium text-[#18181B]">
                                    {project.configurationsSummary}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-[10px] uppercase tracking-wider text-[#18181B]/50 block">
                                    Possession
                                  </span>
                                  <span className="font-medium text-[#18181B]">
                                    {project.possession}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 pt-1">
                              <Link
                                href={`/projects/${project.slug}.html`}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                              >
                                <span>Explore</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                              <button
                                onClick={() => toggleCompare(project.slug)}
                                className={`inline-flex items-center gap-1 py-2.5 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                                  isCompared
                                    ? "bg-[#C8232C] border-[#C8232C] text-white"
                                    : "bg-white border-black/10 text-[#18181B]/75 hover:border-[#C8232C]"
                                }`}
                                title="Compare up to 3 projects"
                              >
                                {isCompared ? (
                                  <Check className="w-3.5 h-3.5" />
                                ) : (
                                  <GitCompare className="w-3.5 h-3.5" />
                                )}
                                <span>{isCompared ? "Pinned" : "Compare"}</span>
                              </button>
                            </div>
                          </div>
                        </article>
                          </MagneticTiltCard>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                ) : (
                  /* MATRIX TABLE VIEW */
                  <div className="overflow-x-auto rounded-2xl border border-black/10 bg-[#F4F1EA]/40">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#18181B] text-white uppercase tracking-wider text-[10px] border-b-2 border-[#C8232C]">
                        <tr>
                          <th className="py-3.5 px-4">Project</th>
                          <th className="py-3.5 px-4">Corridor</th>
                          <th className="py-3.5 px-4">Configurations</th>
                          <th className="py-3.5 px-4">Starting Price</th>
                          <th className="py-3.5 px-4">Status</th>
                          <th className="py-3.5 px-4">MahaRERA</th>
                          <th className="py-3.5 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/8 bg-white">
                        {group.items.map(({ project, score }) => (
                          <tr
                            key={project.slug}
                            className="hover:bg-[#F4F1EA]/50 transition-colors"
                          >
                            <td className="py-3.5 px-4 font-semibold text-[#18181B]">
                              <Link
                                href={`/projects/${project.slug}.html`}
                                className="hover:text-[#C8232C]"
                              >
                                {project.name}
                              </Link>
                              {isAIFiltered && (
                                <span className="ml-2 px-2 py-0.5 rounded bg-[#C8232C]/15 text-[#C8232C] text-[10px]">
                                  {score}%
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-[#18181B]/75">
                              {project.zone}
                            </td>
                            <td className="py-3.5 px-4 text-[#18181B]/75">
                              {project.configurationsSummary}
                            </td>
                            <td className="py-3.5 px-4 font-semibold text-[#C8232C]">
                              {project.startingPrice}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="px-2 py-0.5 rounded bg-[#F4F1EA] text-[#18181B] text-[10px] font-medium">
                                {project.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-mono text-[11px] text-[#18181B]/65">
                              {project.reraNumber.split(" / ")[0]}
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <Link
                                href={`/projects/${project.slug}.html`}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C8232C] hover:bg-[#A31921] text-white text-[11px] font-semibold transition-colors"
                              >
                                Open <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURATED PUNE COLLECTIONS */}
      <section aria-label="Curated Kohinoor Pune Collections" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
              Curated Collections
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#18181B] mt-1">
              Browse by Buyer Requirement
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-xs font-semibold text-[#C8232C] hover:underline inline-flex items-center gap-1"
          >
            <span>Open Full Portfolio Filter</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: "Priority Flagship Launches",
              desc: "Uptown Avenue Punawale, Avantara Wakad, Central Park Hinjewadi & Abhimaan Talegaon.",
              href: "/projects",
              tag: "₹32 L* – ₹1.45 Cr*",
            },
            {
              title: "Ready-to-Move & Zero GST",
              desc: "Immediate & nearing-possession homes in Wakad, Talegaon & Kharadi.",
              href: "/projects?q=ready",
              tag: "OC / Zero GST",
            },
            {
              title: "2 BHK IT Corridor Homes",
              desc: "High-rental-yield 2 BHK residences near Hinjewadi, Wakad & EON IT Park.",
              href: "/projects?q=2+bhk",
              tag: "4.2%–5.0% Yield",
            },
            {
              title: "3, 4 & 4.5 BHK Sky Duplexes",
              desc: "Low-density luxury residences in New Baner, Downtown Wakad & Kharadi.",
              href: "/projects?q=duplex",
              tag: "Signature Luxury",
            },
            {
              title: "Grade-A Commercial & Retail",
              desc: "IGBC office floor plates & high-street retail in Baner, KP Annexe & Pimpri.",
              href: "/projects?q=commercial",
              tag: "Corporate Leases",
            },
            {
              title: "Side-by-Side Comparison Matrix",
              desc: "Compare any 3 Kohinoor projects by price, RERA ID, carpet area & commute.",
              href: "/compare",
              tag: "Interactive Tool",
            },
          ].map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group rounded-2xl bg-white p-5 border border-black/8 hover:border-[#C8232C]/40 hover:shadow-lg transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <span className="inline-block text-[10px] uppercase tracking-wider font-semibold text-[#C8232C]">
                  {c.tag}
                </span>
                <h3 className="font-serif text-xl text-[#18181B] group-hover:text-[#C8232C] transition-colors">
                  {c.title}
                </h3>
                <p className="text-xs text-[#18181B]/70 leading-relaxed">
                  {c.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C8232C]">
                <span>Explore Collection</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* PUNE CORRIDORS QUICK JUMP */}
      <section id="corridors" className="scroll-mt-24 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
              Pune Footprint
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#18181B] mt-1">
              Explore by Growth Corridor
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { label: "Baner & Balewadi", query: "Baner" },
            { label: "Wakad & Punawale", query: "Wakad" },
            { label: "Hinjewadi IT Park", query: "Hinjewadi" },
            { label: "Kharadi & Dhanori", query: "Kharadi" },
            { label: "Pimpri & KP Annexe", query: "Pimpri KP Annexe" },
          ].map((c) => (
            <button
              key={c.label}
              onClick={() => {
                setAiQuery(c.query);
                document
                  .getElementById("portfolio")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="p-5 rounded-2xl bg-white border border-black/8 hover:border-[#C8232C] hover:shadow-md text-left transition-all cursor-pointer group"
            >
              <span className="font-serif text-xl text-[#18181B] group-hover:text-[#C8232C] block">
                {c.label}
              </span>
              <span className="text-[11px] text-[#18181B]/55 mt-1 inline-flex items-center gap-1">
                Filter via AI <ArrowUpRight className="w-3 h-3" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* GLOBAL NRI & PUNE MARKET GUIDES */}
      <section aria-label="Global NRI Desk and Pune Market Guides" className="py-16 bg-[#18181B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#E03E46] font-semibold">
              Global NRI Desk • Dubai • Gulf • USA • Europe • Singapore
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl leading-tight">
              Invest in Pune Real Estate from Anywhere in the World
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl">
              Dedicated FEMA &amp; MahaRERA advisory, live video site tours, and
              high-yield residential &amp; commercial portfolios for NRIs in the
              UAE, GCC, United States, UK/Europe, and Singapore, as well as
              Mumbai &amp; Pune homebuyers.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/insights/nri-property-investment-pune-dubai-usa-uk-singapore.html"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Read NRI Investment Guide</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>All Pune Market Guides</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3 text-xs">
            {[
              { region: "Dubai & GCC", detail: "Dedicated UAE/Gulf NRI Desk & Virtual Tours" },
              { region: "USA & Canada", detail: "FEMA-Compliant NRE/NRO Documentation" },
              { region: "UK & Europe", detail: "High-Yield Kharadi & Baner Portfolios" },
              { region: "Singapore & APAC", detail: "Managed Leasing & Sada Sukhi Care" },
            ].map((item) => (
              <div
                key={item.region}
                className="p-4 rounded-2xl bg-white/8 border border-white/12 space-y-1"
              >
                <div className="font-serif text-lg text-[#E03E46]">
                  {item.region}
                </div>
                <p className="text-[11px] text-white/70 leading-snug">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY & LEGACY */}
      <section id="philosophy" className="scroll-mt-24 py-20 bg-white border-t border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
              40+ Years of Pune Trust
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#18181B] leading-tight">
              Sada Sukhi Raho —{" "}
              <span className="italic text-[#C8232C]">Since 1983</span>
            </h2>
            <p className="text-sm sm:text-base text-[#18181B]/70 leading-relaxed">
              Founded by Chairman &amp; Managing Director{" "}
              <strong className="text-[#18181B]">Mr. Krishnakumar Goyal</strong>,
              Kohinoor Group has delivered 54+ residential and commercial
              landmarks across Pune—built on transparency, structural
              precision, and lifelong resident care.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => openEnquiry()}
                className="px-6 py-3.5 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Speak with Our Advisors
              </button>
              <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F4F1EA] text-xs font-medium text-[#18181B]">
                <Award className="w-4 h-4 text-[#C8232C]" />
                <span>20,000+ Happy Families</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-2xl bg-[#F4F1EA]/70 border border-black/8 space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-black/8 flex items-center justify-center text-[#C8232C]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#18181B]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#18181B]/65 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      </main>

      <Footer />

      {/* FLOATING COMPARE BAR */}
      <AnimatePresence>
        {compareSlugs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 bg-[#18181B] text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/15 flex items-center gap-4"
          >
            <div className="text-xs">
              <span className="font-semibold text-[#E03E46]">
                {compareSlugs.length}/3
              </span>{" "}
              Projects Pinned
            </div>
            <button
              onClick={() => setCompareOpen(true)}
              className="px-4 py-1.5 rounded-lg bg-[#C8232C] hover:bg-[#E03E46] text-white text-xs font-semibold cursor-pointer"
            >
              Compare Side-by-Side
            </button>
            <button
              onClick={() => setCompareSlugs([])}
              className="text-white/60 hover:text-white cursor-pointer"
              aria-label="Clear comparison"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SIDE-BY-SIDE COMPARISON MODAL */}
      <AnimatePresence>
        {compareOpen && comparedProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCompareOpen(false)}
            className="fixed inset-0 z-[105] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="compare-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto"
            >
            <div className="flex items-center justify-between border-b border-black/10 pb-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#C8232C] font-semibold">
                  Side-by-Side Matrix
                </span>
                <h3 id="compare-modal-title" className="font-serif text-3xl text-[#18181B]">
                  Compare Selected Projects
                </h3>
              </div>
              <button
                onClick={() => setCompareOpen(false)}
                className="p-2 rounded-full bg-black/5 hover:bg-black/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-black/10">
                    <th className="py-3 pr-4 text-[#18181B]/50 uppercase tracking-wider">
                      Attribute
                    </th>
                    {comparedProjects.map((p) => (
                      <th key={p.slug} className="py-3 px-4 font-serif text-lg text-[#18181B]">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8">
                  <tr>
                    <td className="py-3 pr-4 font-semibold">Corridor</td>
                    {comparedProjects.map((p) => (
                      <td key={p.slug} className="py-3 px-4">{p.zone}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold">Starting Price</td>
                    {comparedProjects.map((p) => (
                      <td key={p.slug} className="py-3 px-4 font-semibold text-[#C8232C]">
                        {p.startingPrice}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold">Configurations</td>
                    {comparedProjects.map((p) => (
                      <td key={p.slug} className="py-3 px-4">{p.configurationsSummary}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold">Land Parcel</td>
                    {comparedProjects.map((p) => (
                      <td key={p.slug} className="py-3 px-4">{p.landParcel}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold">Possession</td>
                    {comparedProjects.map((p) => (
                      <td key={p.slug} className="py-3 px-4">{p.possession}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold">MahaRERA</td>
                    {comparedProjects.map((p) => (
                      <td key={p.slug} className="py-3 px-4 font-mono text-[11px]">
                        {p.reraNumber}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4" />
                    {comparedProjects.map((p) => (
                      <td key={p.slug} className="py-3 px-4">
                        <Link
                          href={`/projects/${p.slug}.html`}
                          className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white font-semibold transition-colors"
                        >
                          View Page <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultProject={selectedProjectForEnquiry}
      />
    </div>
  );
}
