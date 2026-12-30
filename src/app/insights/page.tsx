import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { INSIGHT_ARTICLES } from "@/data/insights";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowUpRight, BookOpen, MapPin, Clock } from "lucide-react";

const BASE_URL = "https://kohinoor.group";

export const metadata: Metadata = {
  title:
    "Pune Real Estate Insights, Corridor Guides & NRI Advisory | Kohinoor Group",
  description:
    "In-depth Pune real estate guides covering Hinjewadi, Wakad, Baner, Kharadi, Viman Nagar, Lohegaon, Dhanori, Pimpri PCMC, MahaRERA verification, and NRI investment.",
  alternates: {
    canonical: `${BASE_URL}/insights`,
  },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/insights`,
    title:
      "Pune Real Estate Insights, Corridor Guides & NRI Advisory | Kohinoor Group",
    description:
      "Research-backed Pune real estate guides covering Hinjewadi, Wakad, Baner, Kharadi, Viman Nagar, Dhanori, Pimpri PCMC, MahaRERA & NRI investment.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Pune Real Estate Insights, Corridor Guides & NRI Advisory | Kohinoor Group",
    description:
      "Research-backed Pune real estate guides covering Hinjewadi, Wakad, Baner, Kharadi, Viman Nagar, Dhanori, Pimpri PCMC, MahaRERA & NRI investment.",
  },
};

export default function InsightsIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Kohinoor Group Pune",
            item: `${BASE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Pune Real Estate Insights",
            item: `${BASE_URL}/insights`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "Kohinoor Group Pune Market Insights & Guides",
        url: `${BASE_URL}/insights`,
        hasPart: INSIGHT_ARTICLES.map((a) => ({
          "@type": "Article",
          headline: a.title,
          url: `${BASE_URL}/insights/${a.slug}.html`,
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

      <main id="main-content" className="flex-1 pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs text-[#18181B]/60"
        >
          <Link href="/" className="hover:text-[#C8232C] font-medium">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#18181B] font-semibold" aria-current="page">
            Pune Real Estate Insights
          </span>
        </nav>

        <header className="max-w-3xl space-y-4 mb-12">
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Pune Real Estate Knowledge Hub</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#18181B] leading-[1.06]">
            Pune Market Guides, Corridors &amp; NRI Advisory
          </h1>
          <p className="text-base text-[#18181B]/70 leading-relaxed">
            Research-backed guides across Hinjewadi, Wakad, New Baner, Kharadi,
            Viman Nagar–Lohegaon, Pimpri PCMC, and global NRI investment channels.
          </p>
        </header>

        <section
          aria-label="Published Market Guides"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {INSIGHT_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="group rounded-2xl bg-white border border-black/8 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C8232C]/40 transition-all flex flex-col"
            >
              <Link
                href={`/insights/${article.slug}.html`}
                className="relative h-52 bg-[#18181B] block overflow-hidden"
              >
                <Image
                  src={article.heroImage}
                  alt={`${article.title} — ${article.corridorFocus}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-lg bg-[#C8232C] text-white text-[10px] font-bold uppercase tracking-wider">
                  {article.category}
                </span>
                <div className="absolute bottom-3.5 left-4 right-4 text-white text-[11px] flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#E03E46]" />
                    {article.corridorFocus}
                  </span>
                  <span className="flex items-center gap-1 text-white/80">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>
              </Link>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <h2 className="font-serif text-2xl text-[#18181B] leading-snug group-hover:text-[#C8232C] transition-colors">
                    <Link href={`/insights/${article.slug}.html`}>
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#18181B]/70 line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <Link
                  href={`/insights/${article.slug}.html`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C8232C] hover:underline"
                >
                  <span>Read Full Guide</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
