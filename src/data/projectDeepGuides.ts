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
        body: `${project.name} is currently ${project.status} with targeted possession in ${project.possession} (MahaRERA: ${project.reraNumber}). Buyers and NRIs can verify official cost sheets, floor plans, and sample flat availability directly through our Direct Concierge Desk or the dedicated project page.`,
        bullets: project.keyHighlights.slice(0, 3),
      },
    ],
    relatedProjectSlugs: [project.slug, ...sameZoneAlts],
  };
}

function buildProjectFinancialArtifact(project: Project): InsightArticle {
  const sameZoneAlts = PROJECTS.filter(
    (other) => other.slug !== project.slug && other.zone === project.zone
  )
    .slice(0, 2)
    .map((o) => o.slug);

  const unitBreakdown = project.floorPlans.map(
    (fp) =>
      `${fp.label} (${fp.type}): ${fp.carpetArea} RERA carpet${
        fp.balconyArea ? ` + ${fp.balconyArea} balcony` : ""
      } | Indicative ${fp.price} — ${fp.highlights.slice(0, 2).join(", ")}`
  );

  const specBullets = project.specifications
    .slice(0, 5)
    .map((s) => `${s.category}: ${s.details}`);

  const isCommercial = project.category === "Commercial";

  return {
    slug: `${project.slug}-floor-plans-price-maharera-artifact`,
    title: `${project.name} Price Sheet, Carpet Area, MahaRERA & ROI Artifact (${project.zone})`,
    metaTitle: `${project.name} Price Sheet, Carpet Area & MahaRERA ${project.reraNumber.split(" / ")[0]} | Pune`,
    metaDescription: `Unit-wise RERA carpet areas, indicative cost sheet (${project.startingPrice}), construction specifications, and ROI outlook for ${project.name} at ${project.location}, Pune.`,
    category: isCommercial ? "Commercial ROI & Specs Artifact" : "Price & Carpet Area Artifact",
    corridorFocus: `${project.location} • ${project.zone}`,
    readTime: "5 min read",
    publishedDate: "2026-12-28",
    heroImage: project.galleryImages[0] || project.heroImage,
    summary: `Structured pricing, RERA carpet area, and technical specification breakdown for ${project.name} (${project.configurationsSummary}, starting ${project.startingPrice}, MahaRERA ${project.reraNumber}).`,
    keywords: [
      `${project.name} cost sheet`,
      `${project.name} carpet area`,
      `${project.name} MahaRERA ${project.reraNumber.split(" / ")[0]}`,
      `${project.name} floor plan price`,
      `${project.zone} ${isCommercial ? "commercial ROI" : "2 BHK 3 BHK price"}`,
    ],
    sections: [
      {
        heading: `${project.name} Unit-Wise Carpet Area & Cost Sheet Overview`,
        body: `Evaluating total value in ${project.zone} starts with comparing usable MahaRERA carpet area against total ticket size. ${project.name} spans ${project.landParcel} (${project.towers}) with configurations starting at ${project.startingPrice}.`,
        bullets:
          unitBreakdown.length > 0
            ? unitBreakdown
            : [`${project.configurationsSummary} starting at ${project.startingPrice}`],
      },
      {
        heading: "Engineering Specifications & Delivery Standards",
        body: `Built under Kohinoor Group's Sada Sukhi Raho quality framework, ${project.name} pairs functional layouts with durable structural and finishing standards.`,
        bullets:
          specBullets.length > 0
            ? specBullets
            : [`MahaRERA Registration: ${project.reraNumber}`, `Target Possession: ${project.possession}`],
      },
      {
        heading: `${isCommercial ? "Commercial Lease Yield" : "Rental Yield & Capital Appreciation"} in ${project.zone}`,
        body: `${ZONE_MARKET_DRIVERS[project.zone]} With ${project.status} status and ${project.possession} possession, ${project.name} aligns with both end-user families and long-horizon Pune investors.`,
        bullets: project.connectivity
          .slice(0, 3)
          .map((c) => `${c.landmark}: ${c.distance} (${c.time})`),
      },
      {
        heading: "Request Official Cost Sheet & Payment Schedule",
        body: `To receive the latest floor-rise chart, GST/stamp-duty breakup, and subvention or construction-linked payment schedule for ${project.name} (MahaRERA: ${project.reraNumber}), use the Book Visit concierge on the project page.`,
      },
    ],
    relatedProjectSlugs: [project.slug, ...sameZoneAlts],
  };
}

function buildProjectFaqAndPossessionBlog(project: Project): InsightArticle {
  const sameZoneAlts = PROJECTS.filter(
    (other) => other.slug !== project.slug && other.zone === project.zone
  )
    .slice(0, 2)
    .map((o) => o.slug);

  const highlightBullets = project.keyHighlights.slice(0, 4);
  const transitAndHubBullets = project.connectivity
    .slice(0, 5)
    .map((c) => `${c.landmark} (${c.category}): ${c.distance} — approx. ${c.time}`);

  const isCommercial = project.category === "Commercial";

  return {
    slug: `${project.slug}-faqs-possession-connectivity-blog`,
    title: `${project.name} FAQs, Possession Timeline & Connectivity Blog (${project.location})`,
    metaTitle: `${project.name} FAQs, Possession ${project.possession} & Connectivity | ${project.zone}`,
    metaDescription: `Frequently asked questions, targeted possession (${project.possession}), commute distances & buyer verdict for ${project.name} in ${project.location}, Pune. MahaRERA: ${project.reraNumber.split(" / ")[0]}.`,
    category: isCommercial ? "Commercial FAQs & Verdict" : "Project FAQs & Connectivity Blog",
    corridorFocus: `${project.location} • ${project.zone}`,
    readTime: "5 min read",
    publishedDate: "2027-01-01",
    heroImage: project.galleryImages[1] || project.heroImage,
    summary: `Key buyer FAQs, possession milestone (${project.possession}), and daily commute analysis for ${project.name} (${project.configurationsSummary}, starting ${project.startingPrice}, MahaRERA: ${project.reraNumber}).`,
    keywords: [
      `${project.name} FAQs`,
      `${project.name} possession date`,
      `${project.name} connectivity ${project.location}`,
      `${project.name} review ${project.zone}`,
      `Kohinoor Group ${project.location}`,
    ],
    sections: [
      {
        heading: `Possession Timeline (${project.possession}) & Construction Status`,
        body: `${project.name} is currently in ${project.status} status with targeted possession in ${project.possession} under MahaRERA registration ${project.reraNumber}. Spanning ${project.landParcel} (${project.towers}), it offers ${project.configurationsSummary} starting at ${project.startingPrice}.`,
        bullets:
          highlightBullets.length > 0
            ? highlightBullets
            : [`MahaRERA: ${project.reraNumber}`, `Possession: ${project.possession}`],
      },
      {
        heading: `Daily Commute & Connectivity from ${project.location}`,
        body: `Positioned at ${project.address}, ${project.name} provides direct access to Pune's major IT parks, metro corridors, highways, schools, and hospitals.`,
        bullets:
          transitAndHubBullets.length > 0
            ? transitAndHubBullets
            : [`Prime ${project.zone} connectivity in Pune`],
      },
      {
        heading: `Who Should Consider ${project.name}?`,
        body: `${ZONE_MARKET_DRIVERS[project.zone]} Both end-user families and NRI/rental investors evaluate ${project.name} alongside neighboring ${project.zone} developments before booking.`,
      },
    ],
    relatedProjectSlugs: [project.slug, ...sameZoneAlts],
  };
}

export const PROJECT_DEEP_GUIDES: InsightArticle[] = [
  ...PROJECTS.map(buildProjectGuide),
  ...PROJECTS.map(buildProjectFinancialArtifact),
  ...PROJECTS.map(buildProjectFaqAndPossessionBlog),
];
