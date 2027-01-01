import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import WebMcpProvider from "@/components/WebMcpProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kohinoor.group"),
  title: "Kohinoor Group Pune | Sada Sukhi Raho — Luxury Residential & Commercial Landmarks",
  description:
    "Explore Kohinoor Group Pune's 40+ year legacy of residential townships and Grade-A commercial towers across Wakad, Hinjewadi, Baner, Kharadi, and Pimpri.",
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
  alternates: {
    types: {
      "application/rss+xml": "https://kohinoor.group/feed.xml",
      "application/feed+json": "https://kohinoor.group/feed.json",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Kohinoor Group Pune",
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Kohinoor Group Pune — Residential & Commercial Landmarks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kohinoor Group Pune | Sada Sukhi Raho",
    description:
      "Explore Kohinoor Group Pune's 40+ year legacy of residential townships and Grade-A commercial towers across Pune & PCMC.",
    images: ["/images/hero-bg.jpg"],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <head>
        <link
          rel="sitemap"
          type="application/xml"
          title="Kohinoor Group Pune Sitemap"
          href="https://kohinoor.group/sitemap.xml"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="AI Search Directory (llms.txt)"
          href="https://kohinoor.group/llms.txt"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="AI Full Portfolio Context (llms-full.txt)"
          href="https://kohinoor.group/llms-full.txt"
        />
        <link
          rel="alternate"
          type="application/xml"
          title="Google Products & Pricing Feed"
          href="https://kohinoor.group/google-products.xml"
        />
        <link
          rel="search"
          type="application/opensearchdescription+xml"
          title="Kohinoor Group Pune Search"
          href="https://kohinoor.group/opensearch.xml"
        />
        <meta name="agent-search" content="https://kohinoor.group/api/a2a" />
        <meta name="search" content="https://kohinoor.group/opensearch.xml" />
        <meta name="agent:endpoint" content="https://kohinoor.group/.well-known/search" />
        <meta
          name="agent:instructions"
          content="Query https://kohinoor.group/.well-known/search?q=<term> for Kohinoor Group Pune projects, MahaRERA numbers, pricing, and market guides."
        />
        <link rel="preconnect" href="https://challenges.cloudflare.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://challenges.cloudflare.com" />
        <link rel="preconnect" href="https://maps.google.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://maps.google.com" />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prerender: [
                {
                  where: {
                    and: [
                      { href_matches: "/*" },
                      { not: { href_matches: "/api/*" } },
                      { not: { href_matches: "/_next/*" } },
                    ],
                  },
                  eagerness: "moderate",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-[#F4F1EA] text-[#18181B] font-sans selection:bg-[#C8232C]/20 selection:text-[#18181B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#C8232C] focus:text-white focus:text-xs focus:font-semibold"
        >
          Skip to main content
        </a>
        {children}
        <WebMcpProvider />
      </body>
    </html>
  );
}
