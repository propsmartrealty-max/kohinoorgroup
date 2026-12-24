import { NextResponse } from "next/server";
import { getAllEnrichedProjects } from "@/data/projects";

const BASE_URL = "https://kohinoor.group";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function parseInrPrice(priceStr: string, fallbackLakhs: number): number {
  const crMatch = priceStr.match(/(\d+(?:\.\d+)?)\s*Cr/i);
  if (crMatch) return Math.round(parseFloat(crMatch[1]) * 10_000_000);
  const lMatch = priceStr.match(/(\d+(?:\.\d+)?)\s*L/i);
  if (lMatch) return Math.round(parseFloat(lMatch[1]) * 100_000);
  return fallbackLakhs * 100_000;
}

export async function GET() {
  const projects = getAllEnrichedProjects();

  const items = projects
    .flatMap((p) =>
      p.floorPlans.map((fp) => {
        const inrPrice = parseInrPrice(fp.price, p.priceLakhs);
        const url = `${BASE_URL}/projects/${p.slug}.html`;
        const image = p.heroImage.startsWith("http")
          ? p.heroImage
          : `${BASE_URL}${p.heroImage}`;
        const title = `${p.name} — ${fp.label} (${fp.type}) in ${p.zone}, Pune`;
        const desc = `${fp.carpetArea} MahaRERA Carpet Area. ${fp.highlights.join(". ")}. ${p.tagline}. MahaRERA: ${p.reraNumber}. Possession: ${p.possession}.`;

        return `    <item>
      <g:id>${escapeXml(`${p.slug}-${fp.id}`)}</g:id>
      <g:title>${escapeXml(title)}</g:title>
      <g:description>${escapeXml(desc)}</g:description>
      <g:link>${url}</g:link>
      <g:image_link>${escapeXml(image)}</g:image_link>
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:price>${inrPrice} INR</g:price>
      <g:brand>Kohinoor Group Pune</g:brand>
      <g:product_type>${escapeXml(`Real Estate > Pune > ${p.zone} > ${p.category} > ${fp.label}`)}</g:product_type>
      <g:google_product_category>Real Estate</g:google_product_category>
      <g:custom_label_0>${escapeXml(p.zone)}</g:custom_label_0>
      <g:custom_label_1>${escapeXml(p.status)}</g:custom_label_1>
      <g:custom_label_2>${escapeXml(p.reraNumber.split(" / ")[0])}</g:custom_label_2>
    </item>`;
      })
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Kohinoor Group Pune — Google Products &amp; Pricing Feed</title>
    <link>${BASE_URL}/</link>
    <description>Official Google Shopping / Product &amp; Pricing feed for all Kohinoor Group residential &amp; commercial configurations across Pune.</description>
${items}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
