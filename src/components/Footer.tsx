import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PROJECTS } from "@/data/projects";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { PUNE_KEYWORD_DIRECTORY } from "@/data/puneKeywords";
import { Phone, ArrowUpRight, BookOpen, MessageCircle } from "lucide-react";

export default function Footer() {
  const residential = PROJECTS.filter((p) => p.category === "Residential");
  const commercial = PROJECTS.filter((p) => p.category === "Commercial");

  return (
    <footer id="contact" className="bg-[#18181B] text-[#F4F1EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-center">
              <Image
                src="/brand/kohinoor-logo.webp"
                alt="Kohinoor Group Pune — Sada Sukhi Raho Official Logo"
                width={150}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/65 leading-relaxed">
              Four decades of architectural integrity across Pune &amp; PCMC—54+
              delivered landmarks, 13M+ sq. ft. built, and 20,000+ happy
              families.
            </p>
            <address className="not-italic space-y-2.5 text-xs text-white/75 pt-2">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E03E46] shrink-0" />
                <a href="tel:+917744009295" className="hover:text-[#E03E46] transition-colors">
                  Direct Concierge Desk
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href="https://wa.me/917744009295?text=Hi%2C%20I%20am%20interested%20in%20Kohinoor%20Group%20Pune%20projects."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors"
                >
                  WhatsApp Concierge
                </a>
              </div>
            </address>
          </div>

          {/* Residential Directory */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#E03E46] font-semibold">
              Residential Portfolio ({residential.length} Pages)
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
              {residential.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}.html`}
                    className="group flex items-center justify-between text-white/80 hover:text-[#E03E46] transition-colors py-0.5"
                  >
                    <span className="truncate pr-2">{p.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-40 group-hover:opacity-100 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Commercial Directory & Market Guides */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#E03E46] font-semibold">
                Commercial Landmarks ({commercial.length})
              </h4>
              <ul className="space-y-3 text-xs">
                {commercial.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/projects/${p.slug}.html`}
                      className="group flex flex-col text-white/80 hover:text-[#E03E46] transition-colors"
                    >
                      <span className="font-medium flex items-center gap-1">
                        {p.name}
                        <ArrowUpRight className="w-3 h-3 opacity-40 group-hover:opacity-100" />
                      </span>
                      <span className="text-[11px] font-mono text-white/40">
                        /projects/{p.slug}.html
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs uppercase tracking-[0.2em] text-[#E03E46] font-semibold flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Market Guides ({INSIGHT_ARTICLES.length})</span>
                </h4>
                <Link
                  href="/insights"
                  className="text-[11px] font-semibold text-[#E03E46] hover:underline shrink-0"
                >
                  View All
                </Link>
              </div>
              <ul className="space-y-2 text-xs">
                {INSIGHT_ARTICLES.slice(0, 6).map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/insights/${a.slug}.html`}
                      className="text-white/75 hover:text-[#E03E46] transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{a.category}: {a.corridorFocus}</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0 opacity-50" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Corridor Navigation Directory */}
        <section aria-label="Explore by Pune Corridor" className="py-10 border-b border-white/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#E03E46] font-semibold">
              Explore by Pune Corridor
            </h4>
            <span className="text-[11px] text-white/50">
              Residential &amp; Commercial Projects Across Pune &amp; PCMC
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            {PUNE_KEYWORD_DIRECTORY.map((cluster) => (
              <div key={cluster.category} className="space-y-2.5">
                <div className="font-semibold text-white/90">
                  {cluster.category}
                </div>
                <ul className="space-y-1.5 text-white/65">
                  {cluster.links.map((item) => (
                    <li key={item.href + item.label}>
                      <Link
                        href={item.href}
                        className="hover:text-[#E03E46] transition-colors block"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="pt-8 space-y-6 text-xs text-white/45">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-2">
              <p>© 2027 Kohinoor Group Pune Digital Portfolio (kohinoor.group). All rights reserved.</p>
              <nav aria-label="Feeds and Crawler Sitemaps" className="flex flex-wrap items-center gap-4 text-[11px] text-white/60">
                <Link href="/compare" className="hover:text-[#E03E46] transition-colors">
                  Compare Projects
                </Link>
                <Link href="/pune" className="hover:text-[#E03E46] transition-colors">
                  Pune Corridors
                </Link>
                <Link href="/insights" className="hover:text-[#E03E46] transition-colors">
                  Pune Insights
                </Link>
                <a href="/sitemap.xml" className="hover:text-[#E03E46] transition-colors">
                  XML Sitemap
                </a>
                <a href="/feed.xml" className="hover:text-[#E03E46] transition-colors">
                  RSS 2.0 Feed
                </a>
                <a href="/feed.json" className="hover:text-[#E03E46] transition-colors">
                  JSON Feed
                </a>
                <a href="/google-products.xml" className="hover:text-[#E03E46] transition-colors">
                  Google Products Feed
                </a>
                <a href="/llms.txt" className="hover:text-[#E03E46] transition-colors">
                  AI Directory (llms.txt)
                </a>
                <a href="/llms-full.txt" className="hover:text-[#E03E46] transition-colors">
                  AI Full Context
                </a>
              </nav>
            </div>
          </div>

          <div className="pt-5 border-t border-white/10 text-[11px] leading-relaxed text-white/50 space-y-2">
            <p>
              <strong className="text-white/75">MahaRERA &amp; Content Disclaimer:</strong> All active residential and commercial developments showcased on kohinoor.group are registered under the Maharashtra Real Estate Regulatory Authority (MahaRERA —{" "}
              <a
                href="https://maharera.maharashtra.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#E03E46]"
              >
                maharera.maharashtra.gov.in
              </a>
              ). Architectural visuals, 3D renders, master layouts, amenities, and specifications are artistic impressions for informational reference and are subject to sanctioned plans and the Agreement for Sale.
            </p>
            <p>
              <strong className="text-white/75">Pricing &amp; Area Notice:</strong> Starting prices indicated with an asterisk (*) are base agreement values and exclude statutory charges such as GST, Stamp Duty, Registration, Maintenance, and Floor-Rise/PLC unless explicitly stated. Carpet areas are cited per MahaRERA norms (1 sq. m. = 10.764 sq. ft.). This digital portfolio is an informational marketing &amp; lead-facilitation portal; visitors are advised to verify official project documents prior to booking.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
