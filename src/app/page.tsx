import type { Metadata } from "next";
import MasterHomeClient from "@/components/MasterHomeClient";
import { getAllEnrichedProjects } from "@/data/projects";

export const metadata: Metadata = {
  title:
    "Kohinoor Group Pune | Residential & Commercial Projects in Pune (iamkohinoor.com)",
  description:
    "Explore all 18 Kohinoor Group Pune residential townships and Grade-A commercial towers across Wakad, Hinjewadi, New Baner, Kharadi, Dhanori, Bavdhan, and Pimpri.",
  alternates: {
    canonical: "https://iamkohinoor.com/",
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
    url: "https://iamkohinoor.com/",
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
        "@type": "Organization",
        "@id": "https://iamkohinoor.com/#organization",
        name: "Kohinoor Group Pune",
        url: "https://iamkohinoor.com/",
        logo: "https://iamkohinoor.com/brand/kohinoor-logo.webp",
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
        telephone: "+91-20-6764-1800",
      },
      {
        "@type": "WebSite",
        "@id": "https://iamkohinoor.com/#website",
        url: "https://iamkohinoor.com/",
        name: "Kohinoor Group Pune",
        publisher: { "@id": "https://iamkohinoor.com/#organization" },
      },
      {
        "@type": "ItemList",
        name: "Kohinoor Group Pune Projects Portfolio",
        numberOfItems: projects.length,
        itemListElement: projects.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: p.name,
          url: `https://iamkohinoor.com/projects/${p.slug}.html`,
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
