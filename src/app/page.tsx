import type { Metadata } from "next";
import MasterHomeClient from "@/components/MasterHomeClient";
import { getAllEnrichedProjects } from "@/data/projects";
import { MASTER_SEO_KEYWORDS } from "@/data/puneKeywords";

export const metadata: Metadata = {
  title:
    "Kohinoor Group Pune | 18 MahaRERA Projects (₹32 L*–₹4.50 Cr*) | Floor Plans",
  description:
    "Official Kohinoor Group Pune portfolio: Uptown Avenue Punawale (₹78 L*), Avantara Wakad (₹98 L*), Central Park Hinjewadi (₹89 L*), Satori New Baner & Abhimaan Homes (₹32 L*). View Floor Plans & RERA.",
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
        "@type": "WebPage",
        "@id": "https://kohinoor.group/#webpage",
        url: "https://kohinoor.group/",
        name: "Kohinoor Group Pune | Sada Sukhi Raho — Luxury Residential & Commercial Landmarks",
        isPartOf: { "@id": "https://kohinoor.group/#website" },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "main p"],
        },
      },
      {
        "@type": "SiteNavigationElement",
        name: [
          "All Pune Projects",
          "Pune Corridors",
          "Compare Projects",
          "Pune Real Estate Insights",
        ],
        url: [
          "https://kohinoor.group/projects",
          "https://kohinoor.group/pune",
          "https://kohinoor.group/compare",
          "https://kohinoor.group/insights",
        ],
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
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Which are the top priority Kohinoor Group projects in Pune?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Top priority residential launches include Kohinoor Uptown Avenue in Punawale (₹78 L*), Kohinoor Avantara in Downtown Wakad (₹98 L*), Kohinoor Central Park in Hinjewadi Phase 2 (₹89 L*), Kohinoor Abhimaan Homes in Talegaon (₹32 L*), and Satori by Kohinoor in New Baner (₹2.15 Cr*).",
            },
          },
          {
            "@type": "Question",
            name: "Are Kohinoor Group Pune projects MahaRERA registered?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Every active residential and commercial development by Kohinoor Group Pune is MahaRERA registered with published carpet areas, possession timelines, and verification QR codes on each project page.",
            },
          },
          {
            "@type": "Question",
            name: "What configurations are available across Kohinoor Group Pune?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kohinoor Group offers 1 BHK, 2 BHK, 3 BHK, 4 BHK, 4.5 BHK, and Sky Duplex residences as well as Grade-A commercial offices and retail across West Pune, East Pune, and PCMC.",
            },
          },
          {
            "@type": "Question",
            name: "Can NRIs from UAE, USA, UK, and Singapore buy Kohinoor Group Pune homes?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Kohinoor Group supports NRI and OCI buyers through FEMA-compliant NRE/NRO channels, virtual tours, Specific Power of Attorney assistance, and dedicated advisory.",
            },
          },
        ],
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
