"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getAllEnrichedProjects } from "@/data/projects";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import PuneEmiCalculator from "@/components/PuneEmiCalculator";

const PRIORITY_DEFAULTS = [
  "kohinoor-uptown-avenue-punawale-pune",
  "kohinoor-avantara-downtown-wakad-pune",
  "kohinoor-central-park-hinjewadi-phase-2-pune",
];

export default function CompareClient() {
  const allProjects = useMemo(() => getAllEnrichedProjects(), []);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(PRIORITY_DEFAULTS);

  const selectedProjects = useMemo(
    () =>
      selectedSlugs
        .map((s) => allProjects.find((p) => p.slug === s))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [allProjects, selectedSlugs]
  );

  const updateSlot = (idx: number, slug: string) => {
    setSelectedSlugs((prev) => prev.map((val, i) => (i === idx ? slug : val)));
  };

  return (
    <div className="space-y-8">
      {/* Project Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white rounded-3xl p-5 sm:p-6 border border-black/8 shadow-xs">
        {[0, 1, 2].map((slot) => (
          <div key={slot} className="space-y-1.5">
            <label
              htmlFor={`compare-slot-${slot}`}
              className="block text-[11px] uppercase tracking-wider text-[#18181B]/60 font-semibold"
            >
              Project {slot + 1}
            </label>
            <select
              id={`compare-slot-${slot}`}
              value={selectedSlugs[slot] || ""}
              onChange={(e) => updateSlot(slot, e.target.value)}
              className="w-full rounded-xl bg-[#F4F1EA] border border-black/10 px-3.5 py-2.5 text-sm text-[#18181B] focus:outline-none focus:border-[#C8232C]"
            >
              {allProjects.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} — {p.location} ({p.startingPrice})
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Comparison Matrix */}
      <div className="overflow-x-auto bg-white rounded-3xl border border-black/8 shadow-sm">
        <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="border-b border-black/10">
              <th className="p-5 w-48 text-xs uppercase tracking-wider text-[#18181B]/55 font-semibold align-top">
                Specification
              </th>
              {selectedProjects.map((p) => (
                <th key={p.slug} className="p-5 align-top">
                  <Link
                    href={`/projects/${p.slug}.html`}
                    className="group block space-y-3"
                  >
                    <div className="relative h-36 rounded-2xl overflow-hidden bg-[#18181B]">
                      <Image
                        src={p.heroImage}
                        alt={`${p.name} in ${p.location}, ${p.zone}, Pune`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#C8232C] font-bold">
                        {p.status}
                      </span>
                      <h2 className="font-serif text-xl text-[#18181B] group-hover:text-[#C8232C] transition-colors">
                        {p.name}
                      </h2>
                    </div>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/8 text-sm">
            <tr>
              <td className="p-4 font-semibold text-[#18181B]/70">Location &amp; Zone</td>
              {selectedProjects.map((p) => (
                <td key={p.slug} className="p-4">
                  <span className="inline-flex items-center gap-1.5 text-[#18181B]">
                    <MapPin className="w-3.5 h-3.5 text-[#C8232C]" />
                    {p.location} ({p.zone})
                  </span>
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-semibold text-[#18181B]/70">Starting Price</td>
              {selectedProjects.map((p) => (
                <td key={p.slug} className="p-4 font-serif text-lg font-semibold text-[#C8232C]">
                  {p.startingPrice}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-semibold text-[#18181B]/70">Configurations</td>
              {selectedProjects.map((p) => (
                <td key={p.slug} className="p-4 text-[#18181B]/85">
                  {p.configurationsSummary}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-semibold text-[#18181B]/70">Possession</td>
              {selectedProjects.map((p) => (
                <td key={p.slug} className="p-4 text-[#18181B]/85">
                  {p.possession}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-semibold text-[#18181B]/70">Land Parcel &amp; Towers</td>
              {selectedProjects.map((p) => (
                <td key={p.slug} className="p-4 text-[#18181B]/85">
                  {p.landParcel} • {p.towers}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-semibold text-[#18181B]/70">MahaRERA ID</td>
              {selectedProjects.map((p) => (
                <td key={p.slug} className="p-4 font-mono text-xs text-[#18181B]/80">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C8232C]" />
                    {p.reraNumber}
                  </span>
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-semibold text-[#18181B]/70 align-top">Top Connectivity</td>
              {selectedProjects.map((p) => (
                <td key={p.slug} className="p-4 align-top">
                  <ul className="space-y-1.5 text-xs text-[#18181B]/75">
                    {p.connectivity.slice(0, 3).map((c) => (
                      <li key={c.landmark} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C8232C] shrink-0 mt-0.5" />
                        <span>
                          {c.landmark} ({c.distance}, {c.time})
                        </span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-semibold text-[#18181B]/70">Details &amp; Plans</td>
              {selectedProjects.map((p) => (
                <td key={p.slug} className="p-4">
                  <Link
                    href={`/projects/${p.slug}.html`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Explore {p.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <PuneEmiCalculator />
    </div>
  );
}
