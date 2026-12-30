import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PUNE_CORRIDORS, getCorridorBySlug } from "@/data/puneCorridors";
import { getAllEnrichedProjects } from "@/data/projects";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { MapPin, TrendingUp, Building2, CheckCircle2, ArrowRight, Phone, MessageCircle } from "lucide-react";

const BASE_URL = "https://kohinoor.group";

export function generateStaticParams() {
  return PUNE_CORRIDORS.map((c) => ({ slug: `${c.slug}.html` }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const corridor = getCorridorBySlug(slug);
  if (!corridor) return { title: "Corridor Not Found | Kohinoor Group Pune" };
  const canonicalUrl = `${BASE_URL}/pune/${corridor.slug}.html`;
  return {
    title: corridor.metaTitle,
    description: corridor.metaDescription,
    keywords: [
      `${corridor.name} real estate`,
      `Kohinoor Group ${corridor.name}`,
      `2 BHK 3 BHK flats in ${corridor.name}`,
      `${corridor.region} Pune property`,
      `MahaRERA projects ${corridor.name}`,
    ],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: corridor.metaTitle,
      description: corridor.metaDescription,
      url: canonicalUrl,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: corridor.metaTitle,
      description: corridor.metaDescription,
    },
  };
}

export default async function PuneCorridorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const corridor = getCorridorBySlug(slug);
  if (!corridor) notFound();

  if (slug.toLowerCase() !== `${corridor.slug}.html`) {
    permanentRedirect(`/pune/${corridor.slug}.html`);
  }

  const allProjects = getAllEnrichedProjects();
  const projects = corridor.projectSlugs
    .map((s) => allProjects.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const guides = corridor.insightSlugs
    .map((s) => INSIGHT_ARTICLES.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const canonicalUrl = `${BASE_URL}/pune/${corridor.slug}.html`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Pune Micro-Markets", item: `${BASE_URL}/pune` },
      { "@type": "ListItem", position: 3, name: corridor.name, item: canonicalUrl },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: corridor.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const corridorSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: corridor.metaTitle,
    description: corridor.metaDescription,
    url: canonicalUrl,
    about: {
      "@type": "Place",
      name: `${corridor.name}, Pune`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
    mainEntity: {
      "@type": "ItemList",
      name: `Kohinoor Group Projects in ${corridor.name}`,
      numberOfItems: projects.length,
      itemListElement: projects.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
        url: `${BASE_URL}/projects/${p.slug}.html`,
      })),
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#18181B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(corridorSchema) }}
      />

      <Navbar variant="microsite" projectName={corridor.name} />

      <main id="main-content" className="flex-1 pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <header className="space-y-4">
            <nav aria-label="Breadcrumb" className="text-xs text-[#18181B]/60 flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-[#C8232C]">Home</Link>
              <span>/</span>
              <Link href="/pune" className="hover:text-[#C8232C]">Pune Micro-Markets</Link>
              <span>/</span>
              <span className="text-[#18181B] font-medium">{corridor.name}</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#C8232C] font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              {corridor.region} • {corridor.name}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#18181B] leading-tight">
              {corridor.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#18181B]/75 max-w-3xl leading-relaxed">
              {corridor.summary}
            </p>
          </header>

          {/* Market Fundamentals */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white rounded-2xl p-6 border border-black/8 space-y-1.5">
              <span className="text-[11px] uppercase tracking-wider text-[#18181B]/55 font-semibold flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#C8232C]" />
                Indicative Price Band
              </span>
              <p className="font-serif text-2xl text-[#18181B]">{corridor.priceBand}</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-black/8 space-y-1.5">
              <span className="text-[11px] uppercase tracking-wider text-[#18181B]/55 font-semibold flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#C8232C]" />
                Annual Rental Yield
              </span>
              <p className="font-serif text-2xl text-[#18181B]">{corridor.rentalYield}</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-black/8 space-y-1.5">
              <span className="text-[11px] uppercase tracking-wider text-[#18181B]/55 font-semibold">
                Key Employment Drivers
              </span>
              <p className="text-sm text-[#18181B]/80 font-medium">
                {corridor.employmentHubs.join(" • ")}
              </p>
            </div>
          </section>

          {/* Catalysts & Buyer Profile */}
          <section className="bg-white rounded-3xl p-7 sm:p-9 border border-black/8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#18181B]">
                Infrastructure &amp; Appreciation Catalysts
              </h2>
              <ul className="space-y-2.5 text-sm text-[#18181B]/80">
                {corridor.keyCatalysts.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C8232C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#18181B]">
                Ideal Homebuyer &amp; Investor Profile
              </h2>
              <p className="text-sm text-[#18181B]/80 leading-relaxed">
                {corridor.buyerProfile}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="tel:+917744009295"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Concierge Desk</span>
                </a>
                <a
                  href={`https://wa.me/917744009295?text=${encodeURIComponent(
                    `Hi, I want details on Kohinoor projects in ${corridor.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </section>

          {/* Kohinoor Projects in this Corridor */}
          <section className="space-y-6">
            <h2 className="font-serif text-3xl text-[#18181B]">
              Kohinoor Group Projects in {corridor.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}.html`}
                  className="group bg-white rounded-3xl overflow-hidden border border-black/8 shadow-xs hover:shadow-xl transition-all flex flex-col"
                >
                  <div className="relative h-48 bg-[#18181B]">
                    <Image
                      src={p.heroImage}
                      alt={`${p.name} in ${p.location}, ${p.zone}, Pune — ${p.configurationsSummary}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#C8232C] text-white text-[10px] font-bold uppercase tracking-wider">
                      {p.status}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <h3 className="font-serif text-xl text-[#18181B] group-hover:text-[#C8232C] transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-xs text-[#18181B]/65">
                        {p.location} • {p.configurationsSummary}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-black/8 flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#18181B]">
                        From {p.startingPrice}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#C8232C]">
                        View Project <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Related Guides */}
          {guides.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif text-2xl text-[#18181B]">
                In-Depth Research &amp; Buyer Guides
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {guides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/insights/${g.slug}.html`}
                    className="bg-white rounded-2xl p-5 border border-black/8 hover:border-[#C8232C]/40 transition-colors space-y-2"
                  >
                    <span className="text-[10px] uppercase tracking-wider text-[#C8232C] font-semibold">
                      {g.category}
                    </span>
                    <h3 className="font-serif text-lg text-[#18181B] leading-snug">
                      {g.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* FAQs */}
          <section className="bg-white rounded-3xl p-7 sm:p-9 border border-black/8 space-y-4">
            <h2 className="font-serif text-2xl text-[#18181B]">
              {corridor.name} Real Estate FAQs
            </h2>
            <div className="space-y-3">
              {corridor.faqs.map((f) => (
                <details
                  key={f.q}
                  className="rounded-2xl bg-[#F4F1EA] border border-black/8 p-4"
                >
                  <summary className="font-semibold text-sm text-[#18181B] cursor-pointer">
                    {f.q}
                  </summary>
                  <p className="mt-2 text-sm text-[#18181B]/75 leading-relaxed">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Neighboring Corridors Cross-Link Graph */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-2xl text-[#18181B]">
                Neighboring Pune &amp; PCMC Corridors
              </h2>
              <Link
                href="/pune"
                className="text-xs font-semibold text-[#C8232C] hover:underline"
              >
                All {PUNE_CORRIDORS.length} Corridors
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PUNE_CORRIDORS.filter((c) => c.slug !== corridor.slug)
                .sort((a, b) =>
                  a.region === corridor.region && b.region !== corridor.region
                    ? -1
                    : a.region !== corridor.region && b.region === corridor.region
                    ? 1
                    : 0
                )
                .slice(0, 4)
                .map((other) => (
                  <Link
                    key={other.slug}
                    href={`/pune/${other.slug}.html`}
                    className="bg-white rounded-2xl p-4 border border-black/8 hover:border-[#C8232C]/40 transition-colors flex flex-col justify-between gap-2"
                  >
                    <span className="text-[10px] uppercase tracking-wider text-[#C8232C] font-semibold">
                      {other.region}
                    </span>
                    <span className="font-serif text-base text-[#18181B] leading-snug">
                      {other.name}
                    </span>
                    <span className="text-xs text-[#18181B]/65">
                      {other.priceBand}
                    </span>
                  </Link>
                ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
