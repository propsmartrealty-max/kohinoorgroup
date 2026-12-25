import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CompareClient from "@/components/CompareClient";

export const metadata: Metadata = {
  title: "Compare Kohinoor Group Projects in Pune | Price, Carpet Area & RERA",
  description:
    "Compare any 3 Kohinoor Group Pune projects side-by-side by starting price, 2/3/4 BHK configurations, possession timeline, MahaRERA registration & IT park commute.",
  alternates: { canonical: "https://kohinoor.group/compare" },
};

export default function ComparePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#18181B]">
      <Navbar variant="microsite" projectName="Compare Projects" />

      <main id="main-content" className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-3 max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-xs text-[#18181B]/60 flex items-center gap-2">
              <Link href="/" className="hover:text-[#C8232C]">Home</Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-[#C8232C]">Projects</Link>
              <span>/</span>
              <span className="text-[#18181B] font-medium">Compare</span>
            </nav>
            <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#C8232C] font-semibold">
              Side-by-Side Portfolio Matrix
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#18181B]">
              Compare Kohinoor Group Pune Projects
            </h1>
            <p className="text-base text-[#18181B]/75">
              Select up to 3 Kohinoor developments to compare starting price, configurations,
              possession status, MahaRERA registration, and commute landmarks.
            </p>
          </div>

          <CompareClient />
        </div>
      </main>

      <Footer />
    </div>
  );
}
