import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PUNE_CORRIDORS } from "@/data/puneCorridors";
import { ArrowRight, MapPin, TrendingUp, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Pune Real Estate Micro-Markets & Corridors | Kohinoor Group Projects",
  description:
    "Explore all 20 Pune & PCMC real estate corridors where Kohinoor Group builds: Punawale, Wakad, Hinjewadi, New Baner, Balewadi, Kharadi, Viman Nagar-Dhanori, Yerwada, Mundhwa, Kothrud, Talegaon, Bavdhan, Tathawade-Ravet, Sus-Maan, Ghorpadi, Bibwewadi-Kondhwa, Model Colony & Pimpri-Chinchwad.",
  alternates: { canonical: "https://kohinoor.group/pune" },
  openGraph: {
    type: "website",
    url: "https://kohinoor.group/pune",
    title: "Pune Real Estate Micro-Markets & Corridors | Kohinoor Group Projects",
    description:
      "Price benchmarks, rental yields, Metro Line 3 & Expressway catalysts across all 20 Pune & PCMC real estate micro-markets.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pune Real Estate Micro-Markets & Corridors | Kohinoor Group Projects",
    description:
      "Price benchmarks, rental yields, Metro Line 3 & Expressway catalysts across all 20 Pune & PCMC real estate micro-markets.",
  },
};

export default function PuneCorridorsIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://kohinoor.group/" },
          { "@type": "ListItem", position: 2, name: "Pune Micro-Markets", item: "https://kohinoor.group/pune" },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "Pune Real Estate Micro-Markets & Corridors",
        url: "https://kohinoor.group/pune",
        numberOfItems: PUNE_CORRIDORS.length,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: PUNE_CORRIDORS.map((c, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: c.name,
            url: `https://kohinoor.group/pune/${c.slug}.html`,
          })),
        },
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#18181B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar variant="microsite" projectName="Pune Micro-Markets" />

      <main id="main-content" className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <header className="space-y-4 max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-xs text-[#18181B]/60 flex items-center gap-2">
              <Link href="/" className="hover:text-[#C8232C]">Home</Link>
              <span>/</span>
              <span className="text-[#18181B] font-medium">Pune Micro-Markets</span>
            </nav>
            <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
              Pune &amp; PCMC Real Estate Intelligence
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#18181B] leading-tight">
              Kohinoor Group Across Pune&apos;s Key Corridors
            </h1>
            <p className="text-base text-[#18181B]/75 leading-relaxed">
              Analyze price benchmarks, rental yields, Metro Line 3 &amp; Expressway catalysts,
              and MahaRERA-verified Kohinoor developments across all {PUNE_CORRIDORS.length} Pune &amp; PCMC micro-markets.
            </p>
          </header>

          <section aria-label="Pune Micro-Market Corridors" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PUNE_CORRIDORS.map((c) => (
              <article key={c.slug} className="h-full">
                <Link
                  href={`/pune/${c.slug}.html`}
                  className="group h-full bg-white rounded-3xl p-6 border border-black/8 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between gap-5"
                >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F4F1EA] text-[#C8232C] font-semibold">
                      <MapPin className="w-3 h-3" />
                      {c.region}
                    </span>
                    <span className="text-[#18181B]/55 font-mono">
                      {c.projectSlugs.length} Projects
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl text-[#18181B] group-hover:text-[#C8232C] transition-colors">
                    {c.name}
                  </h2>
                  <p className="text-xs text-[#18181B]/70 leading-relaxed line-clamp-3">
                    {c.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/8 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[#18181B]/75">
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-[#C8232C]" />
                      {c.priceBand}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[#18181B]/65">
                      <TrendingUp className="w-3.5 h-3.5 text-[#C8232C]" />
                      Yield: {c.rentalYield}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#C8232C]">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
              </article>
            ))}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
