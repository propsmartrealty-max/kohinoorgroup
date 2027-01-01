import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { INSIGHT_ARTICLES, getInsightBySlug } from "@/data/insights";
import { getProjectBySlug } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, MapPin } from "lucide-react";

const BASE_URL = "https://kohinoor.group";

interface InsightPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INSIGHT_ARTICLES.map((a) => ({
    slug: `${a.slug}.html`,
  }));
}

export async function generateMetadata({
  params,
}: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "Article Not Found | Kohinoor Group Pune" };

  const canonical = `${BASE_URL}/insights/${article.slug}.html`;
  return {
    title: article.metaTitle,
    description: article.metaDescription,
    keywords: article.keywords,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.metaTitle,
      description: article.metaDescription,
      images: [{ url: article.heroImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.metaTitle,
      description: article.metaDescription,
      images: [article.heroImage],
    },
  };
}

export default async function InsightArticlePage({ params }: InsightPageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  if (slug.toLowerCase() !== `${article.slug}.html`) {
    permanentRedirect(`/insights/${article.slug}.html`);
  }

  const canonical = `${BASE_URL}/insights/${article.slug}.html`;
  const relatedProjects = article.relatedProjectSlugs
    .map((s) => getProjectBySlug(s))
    .filter(Boolean);

  const faqs = [
    {
      q: `What is covered in "${article.title}"?`,
      a: `${article.summary} Corridor focus: ${article.corridorFocus}.`,
    },
    {
      q: `Which Kohinoor Group Pune projects are recommended for ${article.corridorFocus}?`,
      a:
        relatedProjects.length > 0
          ? `Key MahaRERA-verified developments include ${relatedProjects
              .map((p) => p && `${p.name} (${p.configurationsSummary}, starting ${p.startingPrice})`)
              .filter(Boolean)
              .join("; ")}.`
          : `Explore all 18 Kohinoor Group Pune projects at ${BASE_URL}/projects.`,
    },
  ];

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
            name: "Pune Real Estate Insights",
            item: `${BASE_URL}/insights`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: canonical,
          },
        ],
      },
      {
        "@type": "Article",
        headline: article.title,
        description: article.metaDescription,
        image: article.heroImage.startsWith("http")
          ? article.heroImage
          : `${BASE_URL}${article.heroImage}`,
        datePublished: article.publishedDate,
        dateModified: article.publishedDate,
        author: {
          "@type": "Organization",
          "@id": `${BASE_URL}/#organization`,
          name: "Kohinoor Group Pune",
          url: `${BASE_URL}/`,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${BASE_URL}/#organization`,
          name: "Kohinoor Group Pune",
          logo: {
            "@type": "ImageObject",
            url: `${BASE_URL}/brand/kohinoor-logo.webp`,
          },
        },
        mainEntityOfPage: canonical,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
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

      <main id="main-content" className="flex-1 pt-28 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#18181B]/60"
        >
          <Link href="/" className="hover:text-[#C8232C] font-medium">
            Home
          </Link>
          <span>/</span>
          <Link href="/insights" className="hover:text-[#C8232C]">
            Pune Insights
          </Link>
          <span>/</span>
          <span className="text-[#18181B] font-semibold" aria-current="page">
            {article.category}
          </span>
        </nav>

        <article className="space-y-10">
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="px-3 py-1 rounded-full bg-[#C8232C] text-white font-semibold uppercase tracking-wider text-[10px]">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[#18181B]/65">
                <MapPin className="w-3.5 h-3.5 text-[#C8232C]" />
                {article.corridorFocus}
              </span>
              <span className="inline-flex items-center gap-1 text-[#18181B]/65">
                <Clock className="w-3.5 h-3.5 text-[#C8232C]" />
                {article.readTime}
              </span>
              <time
                dateTime={article.publishedDate}
                className="inline-flex items-center text-[#18181B]/55"
              >
                Updated {article.publishedDate}
              </time>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl text-[#18181B] leading-[1.08]">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-[#18181B]/75 leading-relaxed">
              {article.summary}
            </p>

            <figure className="relative h-72 sm:h-96 rounded-3xl overflow-hidden bg-[#18181B] border border-black/10 shadow-lg">
              <Image
                src={article.heroImage}
                alt={`${article.title} — ${article.corridorFocus}`}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                priority
                className="object-cover"
              />
              <figcaption className="sr-only">
                {article.title} — {article.corridorFocus}
              </figcaption>
            </figure>
          </header>

          <div className="space-y-8 bg-white rounded-3xl p-7 sm:p-10 border border-black/8 shadow-xs">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#18181B]">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-base text-[#18181B]/80 leading-relaxed">
                  {sec.body}
                </p>
                {sec.bullets && (
                  <ul className="space-y-2 pt-2">
                    {sec.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-[#18181B]/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C8232C] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Keyword Topic Tags */}
            <div className="pt-6 border-t border-black/8 space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-[#18181B]/50 font-semibold block">
                Topics Covered
              </span>
              <div className="flex flex-wrap gap-2">
                {article.keywords.slice(0, 5).map((kw) => (
                  <span
                    key={kw}
                    className="px-3 py-1 rounded-full bg-[#F4F1EA] border border-black/8 text-xs text-[#18181B]/80"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* HTML5 Native FAQ Section */}
            <div className="pt-6 border-t border-black/8 space-y-3">
              <h2 className="font-serif text-2xl text-[#18181B]">
                Key Takeaways &amp; FAQs
              </h2>
              {faqs.map((f) => (
                <details
                  key={f.q}
                  open
                  className="rounded-2xl bg-[#F4F1EA]/70 border border-black/8 p-4"
                >
                  <summary className="text-sm font-semibold text-[#18181B] cursor-pointer">
                    {f.q}
                  </summary>
                  <p className="text-sm text-[#18181B]/75 mt-2 leading-relaxed">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Related Kohinoor Projects */}
          {relatedProjects.length > 0 && (
            <section className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-3xl text-[#18181B]">
                  Recommended Kohinoor Projects
                </h2>
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8232C] hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Guides</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedProjects.map(
                  (proj) =>
                    proj && (
                      <Link
                        key={proj.slug}
                        href={`/projects/${proj.slug}.html`}
                        className="group p-5 rounded-2xl bg-white border border-black/8 hover:border-[#C8232C] transition-all flex items-center justify-between gap-4"
                      >
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-[#C8232C] font-semibold">
                            {proj.zone} • {proj.status}
                          </span>
                          <h3 className="font-serif text-xl text-[#18181B] group-hover:text-[#C8232C]">
                            {proj.name}
                          </h3>
                          <p className="text-xs text-[#18181B]/65">
                            {proj.configurationsSummary} • {proj.startingPrice}
                          </p>
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-[#C8232C] shrink-0" />
                      </Link>
                    )
                )}
              </div>
            </section>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
}
