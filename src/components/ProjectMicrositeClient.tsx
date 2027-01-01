"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Project, PROJECTS, getOgMedia } from "@/data/projects";
import { PUNE_CORRIDORS } from "@/data/puneCorridors";
import Navbar from "./Navbar";
import Footer from "./Footer";
import EnquiryModal from "./EnquiryModal";
import {
  ScrollProgressBar,
  EditorialHeadlineReveal,
  ARCHITECTURAL_EASE,
} from "./MotionPrimitives";
import {
  MapPin,
  CheckCircle2,
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Maximize2,
  Layers,
  Sparkles,
  Download,
  X,
  QrCode,
  Images,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  MessageCircle,
} from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

interface ProjectMicrositeClientProps {
  project: Project;
  faqs?: FaqItem[];
}

export default function ProjectMicrositeClient({
  project,
  faqs = [],
}: ProjectMicrositeClientProps) {
  const [activePlanIndex, setActivePlanIndex] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activePlan = project.floorPlans[activePlanIndex] || project.floorPlans[0];
  const ogMedia = getOgMedia(project.slug);

  const allLightboxImages = Array.from(
    new Set(
      [
        ogMedia?.masterLayoutImage,
        ogMedia?.reraLayoutImage,
        ...project.galleryImages,
      ].filter(Boolean) as string[]
    )
  );

  const openLightboxUrl = (url: string | null | undefined) => {
    if (!url) return;
    const idx = allLightboxImages.indexOf(url);
    setLightboxIdx(idx >= 0 ? idx : 0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#18181B]">
      <ScrollProgressBar />
      <Navbar
        variant="microsite"
        projectName={project.name}
        onOpenEnquiry={() => setEnquiryOpen(true)}
      />

      {/* SPLIT ARCHITECTURAL HERO */}
      <main id="main-content">
      <section className="pt-28 pb-12 lg:pt-32 lg:pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Google-Standard Semantic Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#18181B]/60"
        >
          <Link href="/" className="hover:text-[#C8232C] transition-colors font-medium">
            Home
          </Link>
          <span>/</span>
          <Link href="/projects" className="hover:text-[#C8232C] transition-colors">
            All Projects
          </Link>
          <span>/</span>
          <Link href="/#corridors" className="hover:text-[#C8232C] transition-colors">
            {project.zone}
          </Link>
          <span>/</span>
          <span className="text-[#18181B] font-semibold" aria-current="page">
            {project.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Project Identity & Key Facts */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#18181B]/70 hover:text-[#C8232C] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All 18 Projects</span>
              </Link>
              <span className="px-3 py-1 rounded-full bg-white border border-black/8 text-[11px] font-mono text-[#C8232C] max-w-full truncate">
                /projects/{project.slug}.html
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {ogMedia?.logo && (
                <div className="bg-white rounded-xl px-3 py-1.5 border border-black/8 shadow-xs">
                  <Image
                    src={ogMedia.logo}
                    alt={`${project.name} in ${project.location}, Pune — Official Project Emblem`}
                    width={120}
                    height={28}
                    className="h-7 w-auto object-contain"
                  />
                </div>
              )}
              <span className="px-3 py-1 rounded-full bg-[#C8232C] text-white text-[10px] font-bold uppercase tracking-widest">
                {project.status}
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-black/10 text-[10px] font-semibold uppercase tracking-wider text-[#18181B]/75">
                {project.segment}
              </span>
            </div>

            <div className="space-y-3">
              <EditorialHeadlineReveal
                text={project.name}
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#18181B] leading-[1.06]"
              />
              <p className="text-lg sm:text-xl text-[#C8232C] font-serif italic">
                {project.tagline}
              </p>
              <div className="inline-flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#C8232C]/25 shadow-xs text-xs sm:text-sm text-[#18181B]">
                <MapPin className="w-4 h-4 text-[#C8232C] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#C8232C] font-bold block">
                    Site Address
                  </span>
                  <span className="font-medium text-[#18181B]">{project.address}</span>
                </div>
              </div>
            </div>

            {/* 4-Cell Key Facts Box */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-white border border-black/8 shadow-xs">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#18181B]/50 block">
                  Starting Price
                </span>
                <span className="font-serif text-2xl font-semibold text-[#C8232C]">
                  {project.startingPrice}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#18181B]/50 block">
                  Configurations
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#18181B]">
                  {project.configurationsSummary}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#18181B]/50 block">
                  Land &amp; Scale
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#18181B]">
                  {project.landParcel} • {project.towers}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#18181B]/50 block">
                  Possession &amp; RERA
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#18181B]">
                  {project.possession} •{" "}
                  <span className="font-mono text-[11px] text-[#C8232C]">
                    {project.reraNumber.split(" / ")[0]}
                  </span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setEnquiryOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer shadow-xs"
              >
                <span>Schedule Private Tour</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setEnquiryOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-black/10 hover:border-[#C8232C] text-[#18181B] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#C8232C]" />
                <span>Brochure &amp; Cost Sheet</span>
              </button>
            </div>
          </motion.div>

          {/* Right: Full-Bleed Architectural Hero Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-6"
          >
            <button
              type="button"
              onClick={() => openLightboxUrl(project.heroImage)}
              aria-label={`Open ${project.name} photo gallery (${allLightboxImages.length} photos)`}
              className="relative w-full text-left h-[360px] sm:h-[480px] rounded-3xl overflow-hidden bg-[#18181B] shadow-2xl border border-black/10 cursor-pointer group block"
            >
              <Image
                src={project.heroImage}
                alt={`${project.name} architectural exterior in ${project.location}, ${project.zone}, Pune`}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                priority
                fetchPriority="high"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md">
                  {project.zone}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/90 text-[#18181B] font-semibold">
                  View {allLightboxImages.length} Photos
                </span>
              </div>
            </button>
          </motion.div>
        </div>
      </section>

      {/* OVERVIEW STORY */}
      <section id="overview" className="scroll-mt-24 py-16 bg-white border-y border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
              Architectural Vision
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#18181B] leading-tight">
              Crafted for {project.zone}
            </h2>
            <p className="text-base text-[#18181B]/80 leading-relaxed">
              {project.overview}
            </p>
            <blockquote className="p-5 rounded-2xl bg-[#F4F1EA] border-l-4 border-[#C8232C] text-sm text-[#18181B]/80 italic">
              &ldquo;{project.architecturalNote}&rdquo;
            </blockquote>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#F4F1EA]/70 border border-black/8 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#C8232C] font-semibold">
              Key Project Highlights
            </h3>
            <ul className="space-y-3">
              {project.keyHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#18181B]/85"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C8232C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* INTERACTIVE FLOOR PLAN STUDIO */}
      <section id="floor-plans" className="scroll-mt-24 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
              Typologies &amp; Carpet Areas
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#18181B] mt-1">
              Floor Plans &amp; Pricing
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.floorPlans.map((plan, idx) => (
              <button
                key={plan.id}
                onClick={() => setActivePlanIndex(idx)}
                className={`relative px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  idx === activePlanIndex
                    ? "text-white"
                    : "bg-white border border-black/10 text-[#18181B]/75 hover:border-[#C8232C]"
                }`}
              >
                {idx === activePlanIndex && (
                  <motion.span
                    layoutId="floor-plan-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#C8232C] shadow-md"
                  />
                )}
                <span className="relative z-10">{plan.label}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activePlan && (
            <motion.div
              key={activePlan.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
            {/* Blueprint Schematic */}
            <div className="lg:col-span-6 rounded-3xl bg-white border border-black/8 p-7 flex flex-col justify-between space-y-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-black/8 pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8232C] font-semibold">
                    Unit Blueprint
                  </span>
                  <h3 className="font-serif text-3xl text-[#18181B]">
                    {activePlan.type}
                  </h3>
                </div>
                <Layers className="w-6 h-6 text-[#C8232C]" />
              </div>

              <div className="rounded-2xl border border-dashed border-[#C8232C]/40 bg-[#F4F1EA]/65 p-5 grid grid-cols-3 gap-3 text-center min-h-[210px]">
                <div className="col-span-2 rounded-xl bg-white border border-black/8 p-4 flex flex-col justify-center">
                  <span className="text-[10px] uppercase tracking-widest text-[#C8232C] font-semibold">
                    Living &amp; Dining Axis
                  </span>
                  <span className="text-xs text-[#18181B]/60 mt-1">
                    Cross-Ventilated Grand Volume
                  </span>
                </div>
                <div className="rounded-xl bg-white border border-black/8 p-4 flex flex-col justify-center">
                  <span className="text-[10px] uppercase tracking-widest text-[#C8232C] font-semibold">
                    Deck
                  </span>
                  <span className="text-xs text-[#18181B]/60 mt-1">
                    {activePlan.balconyArea || "Sit-Out"}
                  </span>
                </div>
                <div className="rounded-xl bg-white border border-black/8 p-3 flex flex-col justify-center">
                  <span className="text-[10px] uppercase tracking-wider font-semibold">
                    Master Suite
                  </span>
                </div>
                <div className="rounded-xl bg-white border border-black/8 p-3 flex flex-col justify-center">
                  <span className="text-[10px] uppercase tracking-wider font-semibold">
                    Kitchen &amp; Dry
                  </span>
                </div>
                <div className="rounded-xl bg-white border border-black/8 p-3 flex flex-col justify-center">
                  <span className="text-[10px] uppercase tracking-wider font-semibold">
                    Vaastu Plan
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-[#18181B]/50">
                *Schematic representation. Full CAD-verified floor plans are
                included in the official brochure.
              </p>
            </div>

            {/* Unit Specs & Cost Sheet CTA */}
            <div className="lg:col-span-6 rounded-3xl bg-[#18181B] text-white p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/8 border border-white/10">
                    <span className="text-[10px] uppercase tracking-wider text-white/55 flex items-center gap-1">
                      <Maximize2 className="w-3 h-3 text-[#E03E46]" />
                      MahaRERA Carpet Area
                    </span>
                    <span className="font-serif text-2xl text-white mt-1 block">
                      {activePlan.carpetArea}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/8 border border-white/10">
                    <span className="text-[10px] uppercase tracking-wider text-white/55 block">
                      Indicative Price
                    </span>
                    <span className="font-serif text-2xl text-[#E03E46] mt-1 block">
                      {activePlan.price}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-[11px] uppercase tracking-[0.18em] text-white/60 font-semibold">
                    Spatial Highlights
                  </h4>
                  <ul className="space-y-2">
                    {activePlan.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-white/85"
                      >
                        <Sparkles className="w-4 h-4 text-[#E03E46] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={() => setEnquiryOpen(true)}
                className="w-full py-3.5 rounded-xl bg-[#C8232C] hover:bg-[#E03E46] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                Request {activePlan.label} Cost Sheet
              </button>
            </div>
          </motion.div>
          )}
        </AnimatePresence>

        {/* Crawl-Friendly Complete Unit Configurations & Carpet Area Table (100% SSR HTML) */}
        <div className="mt-10 rounded-3xl bg-white border border-black/8 overflow-hidden shadow-xs">
          <div className="px-6 py-4 bg-[#F4F1EA]/70 border-b border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-serif text-2xl text-[#18181B]">
              All {project.name} Configurations &amp; MahaRERA Carpet Areas
            </h3>
            <span className="text-xs font-mono text-[#C8232C]">
              MahaRERA: {project.reraNumber}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#18181B] text-white text-[11px] uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-5">Configuration</th>
                  <th className="py-3 px-5">Unit Type</th>
                  <th className="py-3 px-5">MahaRERA Carpet Area</th>
                  <th className="py-3 px-5">Indicative Price</th>
                  <th className="py-3 px-5">Key Highlights</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/8">
                {project.floorPlans.map((fp) => (
                  <tr key={fp.id} className="hover:bg-[#F4F1EA]/40">
                    <td className="py-3.5 px-5 font-semibold text-[#18181B]">
                      {fp.label}
                    </td>
                    <td className="py-3.5 px-5 text-[#18181B]/75">{fp.type}</td>
                    <td className="py-3.5 px-5 font-medium text-[#18181B]">
                      {fp.carpetArea}
                    </td>
                    <td className="py-3.5 px-5 font-semibold text-[#C8232C]">
                      {fp.price}
                    </td>
                    <td className="py-3.5 px-5 text-[#18181B]/70 text-xs">
                      {fp.highlights.join(" • ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* MASTER LAYOUT & GALLERY */}
      <section id="gallery" className="scroll-mt-24 py-16 bg-white border-y border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
                <Images className="w-3.5 h-3.5" />
                Official Architectural Visuals
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#18181B] mt-1">
                Master Layout &amp; Project Gallery
              </h2>
            </div>
            <Link
              href={`/insights/${project.slug}-floor-plans-price-maharera-artifact.html`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8232C] hover:underline"
            >
              <span>Floor Plans &amp; MahaRERA Artifact</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {(ogMedia?.masterLayoutImage || ogMedia?.reraLayoutImage) && (
            <div
              className={`grid gap-5 ${
                ogMedia?.masterLayoutImage && ogMedia?.reraLayoutImage
                  ? "grid-cols-1 lg:grid-cols-2"
                  : "grid-cols-1"
              }`}
            >
              {ogMedia?.masterLayoutImage && (
                <button
                  type="button"
                  onClick={() => openLightboxUrl(ogMedia.masterLayoutImage)}
                  className="group w-full text-left rounded-2xl overflow-hidden border border-black/10 bg-[#F4F1EA] cursor-pointer block"
                >
                  <div className="relative h-64 sm:h-72">
                    <Image
                      src={ogMedia.masterLayoutImage}
                      alt={`${project.name} ${project.location} Master Layout and Podium Plan`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5 bg-white flex items-center justify-between text-xs border-t border-black/8">
                    <span className="font-semibold">Master Layout &amp; Podium View</span>
                    <span className="text-[#C8232C] font-medium">Expand →</span>
                  </div>
                </button>
              )}
              {ogMedia?.reraLayoutImage && (
                <button
                  type="button"
                  onClick={() => openLightboxUrl(ogMedia.reraLayoutImage)}
                  className="group w-full text-left rounded-2xl overflow-hidden border border-black/10 bg-[#F4F1EA] cursor-pointer block"
                >
                  <div className="relative h-64 sm:h-72">
                    <Image
                      src={ogMedia.reraLayoutImage}
                      alt={`${project.name} ${project.location} MahaRERA ${project.reraNumber} Official Plan`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5 bg-white flex items-center justify-between text-xs border-t border-black/8">
                    <span className="font-semibold">Official MahaRERA &amp; Plan Dossier</span>
                    <span className="text-[#C8232C] font-medium">Expand →</span>
                  </div>
                </button>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {project.galleryImages.map((img, idx) => (
              <motion.button
                key={`${img}-${idx}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.3),
                  ease: ARCHITECTURAL_EASE,
                }}
                whileHover={{ y: -4 }}
                onClick={() => openLightboxUrl(img)}
                className="group relative h-44 sm:h-52 rounded-2xl overflow-hidden bg-[#F4F1EA] border border-black/8 cursor-pointer shadow-xs hover:shadow-lg transition-shadow"
              >
                <Image
                  src={img}
                  alt={`${project.name} ${project.location} architecture and lifestyle view ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section id="amenities" className="scroll-mt-24 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-8">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
            Lifestyle &amp; Wellness
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#18181B] mt-1">
            Curated Amenity Zones
          </h2>
        </div>

        <div
          className={`grid gap-5 ${
            project.amenities.length === 1
              ? "grid-cols-1"
              : project.amenities.length === 2
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {project.amenities.map((group) => (
            <div
              key={group.zone}
              className="p-6 rounded-2xl bg-white border border-black/8 space-y-4 shadow-xs"
            >
              <div>
                <h3 className="font-serif text-2xl text-[#18181B]">
                  {group.zone}
                </h3>
                <p className="text-xs text-[#18181B]/60 mt-1">
                  {group.description}
                </p>
              </div>
              <ul className="space-y-2 pt-2 border-t border-black/8">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#18181B]/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C8232C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CONNECTIVITY, SPECIFICATIONS & RERA QR */}
      <section id="connectivity" className="scroll-mt-24 py-16 bg-white border-t border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
                Connectivity
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#18181B] mt-1">
                Key Landmarks Nearby
              </h2>
              <p className="text-xs text-[#18181B]/65 mt-1 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#C8232C]" />
                <span>{project.address}</span>
              </p>
            </div>

            {/* Embedded Google Map for Local SEO & Directions */}
            <div className="rounded-2xl overflow-hidden border border-black/10 bg-[#F4F1EA] shadow-xs">
              <iframe
                title={`Google Map of ${project.name} in ${project.zone}, Pune`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  `${project.name}, ${project.location}`
                )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-56 border-0"
              />
              <div className="px-4 py-3 bg-white border-t border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C8232C] shrink-0 mt-0.5" />
                  <span className="font-semibold text-[#18181B]">
                    Site Address: <span className="font-medium text-[#18181B]/80">{project.address}</span>
                  </span>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${project.name}, ${project.address}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#C8232C] hover:underline shrink-0"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="space-y-2.5">
              {project.connectivity.map((c) => (
                <div
                  key={c.landmark}
                  className="p-4 rounded-xl bg-[#F4F1EA]/70 border border-black/8 flex items-center justify-between"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#C8232C] font-semibold">
                      {c.category}
                    </span>
                    <h3 className="text-sm font-semibold text-[#18181B]">
                      {c.landmark}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-[#18181B] block">
                      {c.time}
                    </span>
                    <span className="text-[11px] text-[#18181B]/55">
                      {c.distance}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="specifications" className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
                Specifications &amp; RERA
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#18181B] mt-1">
                Engineering &amp; Compliance
              </h2>
            </div>

            <div className="rounded-2xl border border-black/8 divide-y divide-black/8 bg-[#F4F1EA]/50 overflow-hidden">
              {project.specifications.map((spec) => (
                <div key={spec.category} className="p-4 space-y-1">
                  <h3 className="text-[11px] uppercase tracking-wider text-[#C8232C] font-semibold">
                    {spec.category}
                  </h3>
                  <p className="text-sm text-[#18181B]/85">{spec.details}</p>
                </div>
              ))}
            </div>

            {ogMedia?.qrCode && (
              <div className="p-5 rounded-2xl bg-[#F4F1EA] border border-black/10 flex items-center gap-5">
                <div className="w-20 h-20 rounded-xl bg-white p-1.5 border border-black/10 shrink-0 relative overflow-hidden">
                  <Image
                    src={ogMedia.qrCode}
                    alt={`${project.name} MahaRERA ${project.reraNumber.split(" / ")[0]} Verification QR Code`}
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#C8232C] font-semibold">
                    <QrCode className="w-3.5 h-3.5" />
                    Official MahaRERA Verification
                  </span>
                  <p className="text-sm font-semibold font-mono text-[#18181B]">
                    {project.reraNumber}
                  </p>
                  <p className="text-xs text-[#18181B]/65">
                    Scan QR code on maharera.mahaonline.gov.in for official records.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ SECTION (MATCHES FAQPAGE JSON-LD) */}
      {faqs.length > 0 && (
        <section id="faqs" className="scroll-mt-24 py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              Project Information
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#18181B] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-black/8 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#18181B]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C8232C] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {/* Always rendered in SSR HTML so Googlebot & AI fetchers index every answer */}
                  <div
                    className={`px-6 text-sm text-[#18181B]/75 leading-relaxed border-t border-black/5 transition-all duration-300 ${
                      isOpen ? "pb-5 pt-3 max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden py-0 border-t-0"
                    }`}
                  >
                    {item.a}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* PROGRAMMATIC INTERNAL LINK GRAPH: DEDICATED GUIDES, CORRIDORS & PEERS */}
      <section
        aria-label="Research Guides, Corridors and Related Projects"
        className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-black/8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-white p-6 border border-black/8 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8232C] font-semibold">
              Project Intelligence
            </span>
            <h2 className="font-serif text-2xl text-[#18181B]">
              {project.name} Guides
            </h2>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href={`/insights/${project.slug}-buyer-guide-location-review.html`}
                  className="flex items-center justify-between gap-2 text-[#18181B]/80 hover:text-[#C8232C] font-medium transition-colors"
                >
                  <span>Location Review, Connectivity &amp; Amenities</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </li>
              <li>
                <Link
                  href={`/insights/${project.slug}-floor-plans-price-maharera-artifact.html`}
                  className="flex items-center justify-between gap-2 text-[#18181B]/80 hover:text-[#C8232C] font-medium transition-colors"
                >
                  <span>Floor Plans, Carpet Area &amp; MahaRERA Cost Sheet</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </li>
              <li>
                <Link
                  href={`/insights/${project.slug}-faqs-possession-connectivity-blog.html`}
                  className="flex items-center justify-between gap-2 text-[#18181B]/80 hover:text-[#C8232C] font-medium transition-colors"
                >
                  <span>FAQs, Possession Timeline &amp; Connectivity Blog</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </li>
              <li>
                <Link
                  href="/compare"
                  className="flex items-center justify-between gap-2 text-[#18181B]/80 hover:text-[#C8232C] font-medium transition-colors"
                >
                  <span>Compare {project.name} Side-by-Side</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-6 border border-black/8 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8232C] font-semibold">
              Micro-Market Hubs
            </span>
            <h2 className="font-serif text-2xl text-[#18181B]">
              Pune Corridors
            </h2>
            <ul className="space-y-2.5 text-xs">
              {PUNE_CORRIDORS.filter((c) => c.projectSlugs.includes(project.slug))
                .slice(0, 3)
                .map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/pune/${c.slug}.html`}
                      className="flex items-center justify-between gap-2 text-[#18181B]/80 hover:text-[#C8232C] font-medium transition-colors"
                    >
                      <span>{c.name} ({c.priceBand})</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-6 border border-black/8 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8232C] font-semibold">
              Similar Developments
            </span>
            <h2 className="font-serif text-2xl text-[#18181B]">
              Explore {project.zone} &amp; Beyond
            </h2>
            <ul className="space-y-2.5 text-xs">
              {PROJECTS.filter((p) => p.slug !== project.slug && p.zone === project.zone)
                .concat(PROJECTS.filter((p) => p.slug !== project.slug && p.zone !== project.zone))
                .slice(0, 3)
                .map((peer) => (
                  <li key={peer.slug}>
                    <Link
                      href={`/projects/${peer.slug}.html`}
                      className="flex items-center justify-between gap-2 text-[#18181B]/80 hover:text-[#C8232C] font-medium transition-colors"
                    >
                      <span>{peer.name} — {peer.startingPrice}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      {/* DEDICATED PROJECT CONCIERGE BANNER */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="rounded-3xl bg-[#18181B] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#E03E46] font-semibold">
              Dedicated Project Sales Desk
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl">
              Book Your Private Tour of {project.name}
            </h2>
            <p className="text-sm text-white/70">
              Receive complete MahaRERA floor plans, cost sheets, and guided
              site visits at {project.location}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => setEnquiryOpen(true)}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#C8232C] hover:bg-[#E03E46] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              <span>Request Cost Sheet &amp; Visit</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/917744009295?text=${encodeURIComponent(
                `Hi, I am interested in ${project.name} (${project.zone}, Pune). Please share floor plans & cost sheet.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </section>
      </main>

      <Footer />

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultProject={project.name}
      />

      {/* INTERACTIVE LIGHTBOX WITH NEXT / PREV */}
      <AnimatePresence>
        {lightboxIdx !== null && allLightboxImages[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {allLightboxImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx(
                      (lightboxIdx - 1 + allLightboxImages.length) %
                        allLightboxImages.length
                    );
                  }}
                  className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white cursor-pointer"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % allLightboxImages.length);
                  }}
                  className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white cursor-pointer"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <motion.div
              key={lightboxIdx}
              initial={{ opacity: 0.3, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.3, scale: 0.96 }}
              transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl h-[75vh] rounded-2xl overflow-hidden"
            >
              <Image
                src={allLightboxImages[lightboxIdx]}
                alt={`${project.name} ${project.location} full resolution view ${lightboxIdx + 1}`}
                fill
                className="object-contain"
              />
            </motion.div>

            <div className="absolute bottom-5 text-xs text-white/75 font-mono">
              {lightboxIdx + 1} / {allLightboxImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
