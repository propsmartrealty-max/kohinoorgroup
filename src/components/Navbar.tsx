"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  PhoneCall,
  ArrowUpRight,
  Compass,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { getAllEnrichedProjects } from "@/data/projects";

interface NavbarProps {
  onOpenEnquiry?: (projectName?: string) => void;
  variant?: "master" | "microsite";
  projectName?: string;
}

export default function Navbar({
  onOpenEnquiry,
  variant = "master",
  projectName,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const allProjects = getAllEnrichedProjects();
  const residential = allProjects.filter((p) => p.category === "Residential");
  const commercial = allProjects.filter((p) => p.category === "Commercial");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setProjectsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div
        ref={menuRef}
        className={`relative max-w-7xl mx-auto rounded-2xl transition-all duration-300 pointer-events-auto px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-black/5 border border-black/8"
            : "bg-white/90 backdrop-blur-md border border-black/6 shadow-sm"
        }`}
      >
        {/* Official Kohinoor Brand Logo */}
        <Link href="/" className="flex items-center shrink-0 py-0.5">
          <Image
            src="/brand/kohinoor-logo-dark.png"
            alt="Kohinoor Group — A Krishnakumar Goyal Enterprise"
            width={150}
            height={40}
            priority
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </Link>

        {/* Center Navigation (Desktop lg+) */}
        {variant === "master" ? (
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs uppercase tracking-[0.12em] text-[#18181B]/80 font-medium whitespace-nowrap"
          >
            <div className="relative">
              <button
                type="button"
                aria-expanded={projectsMenuOpen}
                onClick={() => setProjectsMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1 hover:text-[#C8232C] transition-colors cursor-pointer py-1"
              >
                <span>Projects ({allProjects.length})</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    projectsMenuOpen ? "rotate-180 text-[#C8232C]" : ""
                  }`}
                />
              </button>
            </div>
            <a href="#portfolio" className="hover:text-[#C8232C] transition-colors">
              AI Portfolio
            </a>
            <Link href="/#corridors" className="hover:text-[#C8232C] transition-colors">
              Corridors
            </Link>
            <Link href="/insights" className="hover:text-[#C8232C] transition-colors">
              Insights
            </Link>
            <Link href="/#philosophy" className="hover:text-[#C8232C] transition-colors">
              Legacy
            </Link>
            <a href="#contact" className="hover:text-[#C8232C] transition-colors">
              Contact
            </a>
            <button
              type="button"
              onClick={() => onOpenEnquiry?.(projectName)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer shadow-xs"
            >
              <span>Book Visit</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </nav>
        ) : (
          <nav
            aria-label="Project Section Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-5 text-[11px] xl:text-xs uppercase tracking-[0.1em] text-[#18181B]/80 font-medium whitespace-nowrap"
          >
            <a href="#overview" className="hover:text-[#C8232C] transition-colors">
              Overview
            </a>
            <a href="#floor-plans" className="hover:text-[#C8232C] transition-colors">
              Floor Plans
            </a>
            <a href="#gallery" className="hover:text-[#C8232C] transition-colors">
              Gallery
            </a>
            <a href="#amenities" className="hover:text-[#C8232C] transition-colors">
              Amenities
            </a>
            <a href="#connectivity" className="hover:text-[#C8232C] transition-colors">
              Location
            </a>
            <a href="#faqs" className="hover:text-[#C8232C] transition-colors">
              FAQs
            </a>
            <button
              type="button"
              onClick={() => onOpenEnquiry?.(projectName)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-[11px] xl:text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer shadow-xs"
            >
              <span>Book Visit</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </nav>
        )}

        {/* Right Actions (Desktop lg+) */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0 whitespace-nowrap">
          {variant === "microsite" && (
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-black/10 hover:border-[#C8232C] text-xs font-medium text-[#18181B] hover:text-[#C8232C] transition-colors"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>All Projects</span>
            </Link>
          )}
          <a
            href="tel:+917744009295"
            aria-label="Call Kohinoor Direct Concierge"
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-black/10 hover:border-[#C8232C] text-xs font-medium text-[#18181B]/80 hover:text-[#C8232C] transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#C8232C]" />
            <span>Call Desk</span>
          </a>
          <a
            href={`https://wa.me/917744009295?text=${encodeURIComponent(
              projectName
                ? `Hi, I am interested in ${projectName} by Kohinoor Group Pune. Please share floor plans & pricing.`
                : "Hi, I am interested in Kohinoor Group Pune projects. Please share details."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25D366]/12 hover:bg-[#25D366]/20 text-[#128C7E] text-xs font-semibold transition-colors"
            title="WhatsApp Enquiry"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile & Tablet Actions (< lg) */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenEnquiry?.(projectName)}
            className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-[11px] font-semibold uppercase tracking-wider transition-colors"
          >
            Book Visit
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            className="p-2 rounded-xl text-[#18181B] hover:bg-black/5 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Desktop Projects Mega-Dropdown */}
        {projectsMenuOpen && variant === "master" && (
          <div className="hidden lg:grid grid-cols-12 gap-6 absolute top-full left-0 right-0 mt-2 rounded-2xl bg-white border border-black/10 shadow-2xl p-6 z-50">
            <div className="col-span-8 space-y-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#C8232C] font-semibold">
                Residential Projects ({residential.length})
              </div>
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-2">
                {residential.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}.html`}
                    onClick={() => setProjectsMenuOpen(false)}
                    className="p-2 rounded-xl hover:bg-[#F4F1EA] transition-colors flex flex-col"
                  >
                    <span className="text-xs font-semibold text-[#18181B] truncate">
                      {p.name}
                    </span>
                    <span className="text-[10px] text-[#18181B]/55 truncate">
                      {p.zone} • {p.startingPrice}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="col-span-4 border-l border-black/8 pl-6 space-y-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#C8232C] font-semibold">
                Commercial Landmarks ({commercial.length})
              </div>
              <div className="space-y-2">
                {commercial.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}.html`}
                    onClick={() => setProjectsMenuOpen(false)}
                    className="p-2 rounded-xl hover:bg-[#F4F1EA] transition-colors flex flex-col"
                  >
                    <span className="text-xs font-semibold text-[#18181B] truncate">
                      {p.name}
                    </span>
                    <span className="text-[10px] text-[#18181B]/55 truncate">
                      {p.zone} • {p.startingPrice}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile & Tablet Drawer (< lg) */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto rounded-2xl bg-white border border-black/10 shadow-xl p-5 space-y-4 pointer-events-auto max-h-[80vh] overflow-y-auto">
          {variant === "master" ? (
            <div className="flex flex-col gap-3 text-sm font-medium text-[#18181B]">
              <a href="#portfolio" onClick={() => setMobileOpen(false)}>
                AI Portfolio ({allProjects.length} Projects)
              </a>
              <Link href="/#corridors" onClick={() => setMobileOpen(false)}>
                Pune Corridors
              </Link>
              <Link href="/insights" onClick={() => setMobileOpen(false)}>
                Pune Market Insights
              </Link>
              <Link href="/#philosophy" onClick={() => setMobileOpen(false)}>
                Legacy &amp; Philosophy
              </Link>
              <a href="#contact" onClick={() => setMobileOpen(false)}>
                Contact
              </a>
            </div>
          ) : (
            <div className="flex flex-col gap-3 text-sm font-medium text-[#18181B]">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="text-[#C8232C] font-semibold"
              >
                ← All {allProjects.length} Pune Projects
              </Link>
              <a href="#overview" onClick={() => setMobileOpen(false)}>
                Overview
              </a>
              <a href="#floor-plans" onClick={() => setMobileOpen(false)}>
                Floor Plans &amp; Pricing
              </a>
              <a href="#gallery" onClick={() => setMobileOpen(false)}>
                Master Layout &amp; Gallery
              </a>
              <a href="#amenities" onClick={() => setMobileOpen(false)}>
                Amenities
              </a>
              <a href="#connectivity" onClick={() => setMobileOpen(false)}>
                Location &amp; Connectivity
              </a>
              <a href="#faqs" onClick={() => setMobileOpen(false)}>
                FAQs
              </a>
            </div>
          )}
          <div className="pt-2 border-t border-black/8 flex flex-col gap-2">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="tel:+917744009295"
                aria-label="Call Kohinoor Direct Concierge"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#F4F1EA] text-xs font-semibold text-[#18181B]"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#C8232C]" />
                <span>Call Desk</span>
              </a>
              <a
                href={`https://wa.me/917744009295?text=${encodeURIComponent(
                  projectName
                    ? `Hi, I am interested in ${projectName} by Kohinoor Group Pune. Please share floor plans & pricing.`
                    : "Hi, I am interested in Kohinoor Group Pune projects. Please share details."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#25D366]/15 text-xs font-semibold text-[#128C7E]"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry?.(projectName);
              }}
              className="w-full py-3 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-xs font-semibold uppercase tracking-widest transition-colors"
            >
              Book Private Visit
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
