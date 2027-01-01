import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import ProjectMicrositeClient from "@/components/ProjectMicrositeClient";

const BASE_URL = "https://kohinoor.group";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: `${project.slug}.html`,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Kohinoor Group Pune",
    };
  }

  const canonicalUrl = `${BASE_URL}/projects/${project.slug}.html`;
  const shortRera = project.reraNumber.split(" / ")[0];
  const title = `${project.name} ${project.zone} | ${project.startingPrice} | Floor Plans & RERA`;
  const description = `${project.name} at ${project.location}: ${project.configurationsSummary} from ${project.startingPrice}. MahaRERA ${shortRera} • Possession ${project.possession}. View Floor Plans, Cost Sheet & Book Visit.`;

  return {
    title,
    description,
    keywords: [
      project.name,
      `${project.name} Pune`,
      `Kohinoor ${project.zone}`,
      project.configurationsSummary,
      `Kohinoor Group ${project.category} Pune`,
      ...project.tags,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title,
      description,
      siteName: "Kohinoor Group Pune",
      images: [
        {
          url: project.heroImage,
          width: 1200,
          height: 630,
          alt: `${project.name} — ${project.location}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [project.heroImage],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  // Canonicalize legacy/non-html URLs to the comprehensive SEO .html slug
  if (slug.toLowerCase() !== `${project.slug}.html`) {
    permanentRedirect(`/projects/${project.slug}.html`);
  }

  const canonicalUrl = `${BASE_URL}/projects/${project.slug}.html`;

  const faqs = [
    {
      q: `What is the MahaRERA registration number of ${project.name}?`,
      a: `${project.name} is registered under MahaRERA with registration number ${project.reraNumber}. Official records can be verified on maharera.mahaonline.gov.in.`,
    },
    {
      q: `What configurations and starting prices are available at ${project.name}?`,
      a: `${project.name} offers ${project.configurationsSummary} starting at ${project.startingPrice}, spread across ${project.landParcel} (${project.towers}).`,
    },
    {
      q: `Where is ${project.name} located and what is the possession timeline?`,
      a: `${project.name} is located at ${project.address} in the ${project.zone} corridor of Pune. The project status is ${project.status} with possession scheduled for ${project.possession}.`,
    },
    {
      q: `What are the key amenities and highlights at ${project.name}?`,
      a: project.keyHighlights.join(". ") + ".",
    },
  ];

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
            name: `${project.category} Projects`,
            item: `${BASE_URL}/#portfolio`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.zone,
            item: `${BASE_URL}/#corridors`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: project.name,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type":
          project.category === "Commercial"
            ? "OfficeBuilding"
            : "ApartmentComplex",
        "@id": `${canonicalUrl}#entity`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
        name: `${project.name} in ${project.zone}, Pune`,
        alternateName:
          project.slug === "kohinoor-central-park-hinjewadi-phase-2-pune"
            ? [project.name, "Kohinoor Central Avenue", "Kohinoor Central Park Hinjewadi"]
            : project.slug === "kohinoor-uptown-avenue-punawale-pune"
            ? [project.name, "Kohinoor Boulevard Towers Uptown Avenue", "Kohinoor Uptown Avenue Punawale"]
            : project.slug === "kohinoor-avantara-downtown-wakad-pune"
            ? [project.name, "Kohinoor Avantara Downtown Wakad", "Kohinoor Avantara Wakad"]
            : project.name,
        subjectOf: [
          {
            "@type": "Article",
            url: `${BASE_URL}/insights/${project.slug}-buyer-guide-location-review.html`,
          },
          {
            "@type": "Article",
            url: `${BASE_URL}/insights/${project.slug}-floor-plans-price-maharera-artifact.html`,
          },
        ],
        description: project.overview,
        url: canonicalUrl,
        brand: {
          "@type": "Organization",
          "@id": `${BASE_URL}/#organization`,
          name: "Kohinoor Group Pune",
        },
        containedInPlace: {
          "@type": "City",
          name: "Pune",
          containedInPlace: {
            "@type": "State",
            name: "Maharashtra",
          },
        },
        areaServed: `${project.zone}, Pune, Maharashtra, India`,
        image: project.galleryImages.map((img) =>
          img.startsWith("http") ? img : `${BASE_URL}${img}`
        ),
        address: {
          "@type": "PostalAddress",
          streetAddress: project.address,
          addressLocality: project.zone,
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        identifier: {
          "@type": "PropertyValue",
          name: "MahaRERA",
          value: project.reraNumber,
        },
        makesOffer: project.floorPlans.map((fp) => ({
          "@type": "Offer",
          name: `${project.name} — ${fp.label} (${fp.type})`,
          description: `${fp.carpetArea} • ${fp.highlights.join(", ")}`,
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "INR",
            description: fp.price,
          },
          availability: "https://schema.org/InStock",
          url: canonicalUrl,
        })),
        amenityFeature: project.amenities.flatMap((g) =>
          g.items.map((item) => ({
            "@type": "LocationFeatureSpecification",
            name: item,
            value: true,
          }))
        ),
      },
      {
        "@type": "Product",
        "@id": `${canonicalUrl}#product`,
        name: `${project.name} — ${project.configurationsSummary} in ${project.zone}, Pune`,
        description: `${project.tagline}. ${project.overview}`,
        image: project.heroImage.startsWith("http")
          ? project.heroImage
          : `${BASE_URL}${project.heroImage}`,
        sku: project.slug,
        mpn: project.reraNumber.split(" / ")[0],
        brand: {
          "@type": "Brand",
          name: "Kohinoor Group Pune",
        },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: project.priceLakhs * 100_000,
          offerCount: project.floorPlans.length,
          availability: "https://schema.org/InStock",
          url: canonicalUrl,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: `${project.name} | ${project.zone}, Pune`,
        description: project.tagline,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "main p"],
        },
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectMicrositeClient project={project} faqs={faqs} />
    </>
  );
}
