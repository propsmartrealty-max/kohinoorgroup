import { PROJECTS, type Project, type ProjectZone } from "./projects";
import type { InsightArticle } from "./insights";

const ZONE_MARKET_DRIVERS: Record<ProjectZone, string> = {
  "Wakad & Punawale":
    "Wakad and Punawale form West Pune's highest-velocity residential belt, anchored by immediate access to the Mumbai–Pune Expressway, Hinjewadi IT Park, and planned Metro Line 3 feeder connectivity.",
  Hinjewadi:
    "Hinjewadi Phase 1–3 is Pune's largest IT & enterprise employment hub (Rajiv Gandhi Infotech Park), driving consistent corporate tenant demand and strong 2 & 3 BHK capital appreciation.",
  "Baner & Balewadi":
    "New Baner and Balewadi represent Pune's premier low-density luxury corridor, combining Balewadi High Street lifestyle infrastructure, University Circle connectivity, and Metro Line 3 access.",
  "Kharadi & Dhanori":
    "Kharadi (EON IT Park & WTC) and the Viman Nagar–Dhanori belt anchor East Pune's tech, aviation, and business ecosystem, offering strong rental yields and proximity to Pune International Airport.",
  "Koregaon Park Annexe":
    "Koregaon Park Annexe (Mundhwa–KP corridor) bridges Pune's legacy luxury neighborhood with Kharadi's IT belt, making it a prime address for Grade-A corporate offices and high-street retail.",
  "Bavdhan & Talegaon":
    "Bavdhan–Bhugaon offers serene hill-view residential living minutes from Chandni Chowk and Kothrud, while Talegaon Dabhade delivers accessible, zero-GST ready homes near the MIDC & Expressway corridor.",
  "Pimpri PCMC":
    "Pimpri–Chinchwad (PCMC) along the Old Mumbai–Pune Highway and Purple Line Metro is a powerhouse commercial, industrial, and retail hub with high footfall and institutional tenant demand.",
};

function buildProjectGuide(project: Project): InsightArticle {
  const sameZoneAlts = PROJECTS.filter(
    (other) => other.slug !== project.slug && other.zone === project.zone
  )
    .slice(0, 2)
    .map((o) => o.slug);

  const connectivityBullets = project.connectivity
    .slice(0, 4)
    .map((c) => `${c.landmark} (${c.category}): ${c.distance} • ${c.time}`);

  const floorPlanBullets = project.floorPlans
    .slice(0, 4)
    .map(
      (fp) =>
        `${fp.label} (${fp.type}): ${fp.carpetArea} carpet${
          fp.balconyArea ? ` + ${fp.balconyArea} balcony` : ""
        } — ${fp.price}`
    );

  const amenityBullets = project.amenities
    .slice(0, 3)
    .map((a) => `${a.zone}: ${a.items.slice(0, 3).join(", ")}`);

  const isCommercial = project.category === "Commercial";

  return {
    slug: `${project.slug}-buyer-guide-location-review`,
    title: `${project.name} (${project.location}): Location Review, Floor Plans, Pricing & FAQ`,
    metaTitle: `${project.name} ${project.location} | Price, Floor Plans, RERA & Location Guide`,
    metaDescription: `Complete buyer guide for ${project.name} in ${project.location}, Pune: ${project.configurationsSummary} starting ${project.startingPrice}, MahaRERA ${project.reraNumber}, connectivity & FAQs.`,
    category: isCommercial ? "Commercial Project Guide" : "Project Location & Buyer Guide",
    corridorFocus: `${project.location} • ${project.zone}`,
    readTime: "6 min read",
    publishedDate: "2026-12-25",
    heroImage: project.heroImage,
    summary: `${project.overview} Starting at ${project.startingPrice} (${project.configurationsSummary}) with MahaRERA registration ${project.reraNumber}.`,
    keywords: [
      `${project.name} ${project.location}`,
      `${project.name} price & floor plan`,
      `${project.configurationsSummary} in ${project.location}`,
      `Kohinoor ${project.zone} projects`,
      `MahaRERA ${project.reraNumber}`,
    ],
    sections: [
      {
        heading: `${project.location} Micro-Market & Connectivity Analysis`,
        body: `${ZONE_MARKET_DRIVERS[project.zone]} Situated at ${project.address}, ${project.name} benefits from direct arterial access to Pune's major employment, transit, healthcare, and education hubs.`,
        bullets:
          connectivityBullets.length > 0
            ? connectivityBullets
            : [`Direct access across ${project.location} and ${project.zone}`],
      },
      {
        heading: `${project.name} Configurations, Carpet Areas & Pricing`,
        body: `Designed under Kohinoor Group's Sada Sukhi Raho philosophy, ${project.name} offers ${project.configurationsSummary} starting at ${project.startingPrice}. Every unit publishes transparent RERA carpet areas and practical layout proportions.`,
        bullets:
          floorPlanBullets.length > 0
            ? floorPlanBullets
            : [`${project.configurationsSummary} starting ${project.startingPrice}`],
      },
      {
        heading: "Architecture, Land Parcel & Lifestyle Amenities",
        body: `${project.architecturalNote} Spanning ${project.landParcel} across ${project.towers}, the development integrates curated lifestyle and wellness zones.`,
        bullets:
          amenityBullets.length > 0
            ? amenityBullets
            : project.keyHighlights.slice(0, 3),
      },
      {
        heading: `MahaRERA (${project.reraNumber}), Possession & Site Visit Guide`,
        body: `${project.name} is currently ${project.status} with targeted possession in ${project.possession} (MahaRERA: ${project.reraNumber}). Buyers and NRIs can verify official cost sheets, floor plans, and sample flat availability directly via +91 77440 09295 or the dedicated project page.`,
        bullets: project.keyHighlights.slice(0, 3),
      },
    ],
    relatedProjectSlugs: [project.slug, ...sameZoneAlts],
  };
}

export const PROJECT_DEEP_GUIDES: InsightArticle[] = PROJECTS.map(buildProjectGuide);
