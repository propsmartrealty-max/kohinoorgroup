import type { Metadata } from "next";
import MasterHomeClient from "@/components/MasterHomeClient";
import { getAllEnrichedProjects } from "@/data/projects";
import { MASTER_SEO_KEYWORDS } from "@/data/puneKeywords";

export const metadata: Metadata = {
  title:
    "Kohinoor Group Pune | Residential & Commercial Projects in Pune (kohinoor.group)",
  description:
    "Explore all 18 Kohinoor Group Pune residential townships and Grade-A commercial towers across Punawale, Wakad, Hinjewadi, Talegaon, New Baner, Kharadi, Viman Nagar–Dhanori, Bavdhan, and Pimpri.",
  keywords: MASTER_SEO_KEYWORDS,
  alternates: {
    canonical: "https://kohinoor.group/",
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
    url: "https://kohinoor.group/",
    title: "Kohinoor Group Pune | Sada Sukhi Raho — 18 Pune Landmarks",
    description:
      "Discover Kohinoor Group's 40+ year legacy in Pune: Satori, Avantara, Central Park, Kaleido, Riverdale, World Towers & more.",
    siteName: "Kohinoor Group Pune",
  },
};

export default function HomePage() {
  const projects = getAllEnrichedProjects();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "RealEstateAgent"],
        "@id": "https://kohinoor.group/#organization",
        name: "Kohinoor Group Pune",
        url: "https://kohinoor.group/",
        logo: "https://kohinoor.group/brand/kohinoor-logo.webp",
        image: "https://kohinoor.group/images/hero-bg.jpg",
        foundingDate: "1983",
        founder: {
          "@type": "Person",
          name: "Krishnakumar Goyal",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Kohinoor Corporate House, Senapati Bapat Road, Shivajinagar",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          postalCode: "411016",
          addressCountry: "IN",
        },
        telephone: "+91-77440-09295",
        sameAs: [
          "https://www.iamkohinoor.com/",
          "https://www.facebook.com/KohinoorGroupPune/",
          "https://www.instagram.com/kohinoorgrouppune/",
          "https://www.linkedin.com/company/kohinoor-group-pune/",
          "https://www.youtube.com/@KohinoorGroupPune",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-77440-09295",
          contactType: "sales",
          areaServed: ["IN", "AE", "US", "GB", "SG"],
          availableLanguage: ["English", "Hindi", "Marathi"],
        },
        areaServed: [
          "Pune",
          "Pimpri-Chinchwad (PCMC)",
          "Hinjewadi",
          "Wakad",
          "Punawale",
          "Baner",
          "Balewadi",
          "Kharadi",
          "Viman Nagar",
          "Dhanori",
          "Lohegaon",
          "Koregaon Park Annexe",
          "Bavdhan",
          "Talegaon",
          "Mumbai",
          "Dubai (UAE)",
          "USA",
          "United Kingdom",
          "Singapore",
        ],
        knowsAbout: MASTER_SEO_KEYWORDS,
      },
      {
        "@type": "WebSite",
        "@id": "https://kohinoor.group/#website",
        url: "https://kohinoor.group/",
        name: "Kohinoor Group Pune",
        publisher: { "@id": "https://kohinoor.group/#organization" },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: "https://kohinoor.group/projects?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        name: "Kohinoor Group Pune Projects Portfolio",
        numberOfItems: projects.length,
        itemListElement: projects.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: p.name,
          url: `https://kohinoor.group/projects/${p.slug}.html`,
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
      <MasterHomeClient />
    </>
  );
}
