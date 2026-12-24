import { Project, getAllEnrichedProjects, getStatusPriority, RelevanceTier } from "@/data/projects";

export type AIPersonaId =
  | "all"
  | "it-professional"
  | "luxury-upgrade"
  | "first-home"
  | "ready-possession"
  | "commercial-enterprise";

export interface AIPersona {
  id: AIPersonaId;
  label: string;
  shortDesc: string;
  samplePrompt: string;
}

export const AI_PERSONAS: AIPersona[] = [
  {
    id: "all",
    label: "All Projects (AI Tiered)",
    shortDesc: "Entire 18-project portfolio segregated by segment & lifestyle tier",
    samplePrompt: "",
  },
  {
    id: "it-professional",
    label: "IT Corridor & Walk-to-Work",
    shortDesc: "Hinjewadi, Wakad & Kharadi hubs near major tech parks",
    samplePrompt: "2 or 3 BHK near Hinjewadi or Kharadi IT park",
  },
  {
    id: "luxury-upgrade",
    label: "Ultra-Luxury & Signature",
    shortDesc: "Low-density 3, 4 & 4.5 BHK residences & riverfront views",
    samplePrompt: "Ultra-luxury 3 or 4 BHK in Baner or Kharadi",
  },
  {
    id: "first-home",
    label: "First-Home & High Yield",
    shortDesc: "Smart 1 & 2 BHK homes starting ₹36 L* – ₹84 L*",
    samplePrompt: "1 or 2 BHK under 85 lakhs",
  },
  {
    id: "ready-possession",
    label: "Ready-to-Move / Zero GST",
    shortDesc: "Immediate & nearing-possession communities across Pune",
    samplePrompt: "Ready to move or nearing possession",
  },
  {
    id: "commercial-enterprise",
    label: "Grade-A Offices & Retail",
    shortDesc: "Corporate towers & high-street retail in Baner, KP Annexe & Pimpri",
    samplePrompt: "Grade-A commercial office or retail",
  },
];

export interface ScoredProject {
  project: Project;
  score: number;
  reasons: string[];
}

export interface SegregatedGroup {
  title: string;
  subtitle: string;
  badge: string;
  items: ScoredProject[];
}

const TIER_ORDER: { tier: RelevanceTier; subtitle: string; badge: string }[] = [
  {
    tier: "Ultra-Luxury & Signature",
    subtitle: "Low-density sky decks, riverfront residences & bespoke architecture",
    badge: "Flagship Luxury",
  },
  {
    tier: "Integrated Green Townships",
    subtitle: "Multi-acre master communities with 50–80+ amenities & central parks",
    badge: "Township Living",
  },
  {
    tier: "Ready-to-Move Communities",
    subtitle: "Inhabited & nearing-possession homes with Zero GST on OC units",
    badge: "Quick Possession",
  },
  {
    tier: "Smart Urban & First-Home",
    subtitle: "High-efficiency 1, 2 & 3 BHK homes in high-appreciation corridors",
    badge: "Smart Value",
  },
  {
    tier: "Grade-A Commercial & Retail",
    subtitle: "Institutional corporate towers & high-street retail ecosystems",
    badge: "Commercial Hubs",
  },
];

function parseQueryIntent(query: string) {
  const q = query.toLowerCase();
  const bedrooms: number[] = [];
  if (/\b1\s*bhk\b/.test(q)) bedrooms.push(1);
  if (/\b2\s*bhk\b/.test(q)) bedrooms.push(2);
  if (/\b3\s*bhk\b/.test(q)) bedrooms.push(3);
  if (/\b4(\.5)?\s*bhk\b/.test(q)) bedrooms.push(4);

  let maxBudgetLakhs: number | null = null;
  const crMatch = q.match(/(?:under|below|max|<)\s*₹?\s*(\d+(?:\.\d+)?)\s*cr/);
  const lakhMatch = q.match(/(?:under|below|max|<)\s*₹?\s*(\d+)\s*(?:l|lac|lakh|lakhs)/);
  if (crMatch) maxBudgetLakhs = Math.round(parseFloat(crMatch[1]) * 100);
  else if (lakhMatch) maxBudgetLakhs = parseInt(lakhMatch[1], 10);

  const zoneKeywords = [
    "wakad",
    "punawale",
    "hinjewadi",
    "baner",
    "balewadi",
    "kharadi",
    "dhanori",
    "kp annexe",
    "koregaon",
    "pimpri",
    "pcmc",
    "bhugaon",
    "bavdhan",
    "talegaon",
  ].filter((kw) => q.includes(kw));

  const wantsCommercial = /\b(commercial|office|retail|showroom|shop|kbt|kwt)\b/.test(q);
  const wantsReady = /\b(ready|immediate|zero gst|nearing)\b/.test(q);
  const wantsLuxury = /\b(luxury|ultra|penthouse|duplex|river|lagoon)\b/.test(q);

  return {
    q,
    bedrooms,
    maxBudgetLakhs,
    zoneKeywords,
    wantsCommercial,
    wantsReady,
    wantsLuxury,
  };
}

function scoreProject(
  project: Project,
  persona: AIPersonaId,
  query: string
): ScoredProject {
  let score = 45;
  const reasons: string[] = [];

  // 1. Persona Scoring
  if (persona === "it-professional") {
    if (["Hinjewadi", "Wakad & Punawale", "Kharadi & Dhanori"].includes(project.zone) && project.category === "Residential") {
      score += 35;
      reasons.push(`${project.zone} IT Corridor`);
    }
    if (project.tags.includes("it-hub") || project.tags.includes("investor")) {
      score += 12;
      reasons.push("High Tech-Hub Connectivity");
    }
  } else if (persona === "luxury-upgrade") {
    if (project.segment === "Ultra-Luxury" || project.relevanceTier === "Ultra-Luxury & Signature") {
      score += 42;
      reasons.push("Ultra-Luxury Architecture");
    } else if (project.bedrooms.includes(3) || project.bedrooms.includes(4)) {
      score += 22;
      reasons.push("Spacious 3+ BHK Layouts");
    }
  } else if (persona === "first-home") {
    if (project.category === "Residential" && project.priceLakhs <= 85) {
      score += 40;
      reasons.push(`Accessible ${project.startingPrice}`);
    }
    if (project.bedrooms.includes(1) || project.bedrooms.includes(2)) {
      score += 12;
      reasons.push("Smart 1 & 2 BHK Plans");
    }
  } else if (persona === "ready-possession") {
    if (project.status === "Ready to Move") {
      score += 48;
      reasons.push("Ready Possession • Zero GST");
    } else if (project.status === "Nearing Possession") {
      score += 34;
      reasons.push(`Nearing Possession (${project.possession})`);
    }
  } else if (persona === "commercial-enterprise") {
    if (project.category === "Commercial") {
      score += 50;
      reasons.push("Grade-A Commercial Landmark");
    } else {
      score -= 25;
    }
  }

  // 2. Natural-Language Query Scoring
  const intent = parseQueryIntent(query);
  if (intent.q.trim().length > 0) {
    const haystack = `${project.name} ${project.tagline} ${project.location} ${project.zone} ${project.configurationsSummary} ${project.tags.join(" ")}`.toLowerCase();

    // Direct text match
    const tokens = intent.q.split(/\s+/).filter((t) => t.length > 2);
    let tokenHits = 0;
    for (const token of tokens) {
      if (haystack.includes(token)) tokenHits++;
    }
    if (tokenHits > 0) {
      score += Math.min(28, tokenHits * 9);
    }

    // Bedroom match
    if (intent.bedrooms.length > 0) {
      const matchedBed = intent.bedrooms.some((b) => project.bedrooms.includes(b));
      if (matchedBed) {
        score += 24;
        reasons.push(`Matches ${intent.bedrooms.join("/")} BHK`);
      } else {
        score -= 18;
      }
    }

    // Budget match
    if (intent.maxBudgetLakhs !== null) {
      if (project.priceLakhs <= intent.maxBudgetLakhs) {
        score += 20;
        reasons.push(`Within Budget (${project.startingPrice})`);
      } else {
        score -= 22;
      }
    }

    // Zone match
    if (intent.zoneKeywords.length > 0) {
      const matchedZone = intent.zoneKeywords.some((kw) => haystack.includes(kw));
      if (matchedZone) {
        score += 25;
        reasons.push(`Located in ${project.zone}`);
      } else {
        score -= 15;
      }
    }

    // Commercial / Ready / Luxury intent
    if (intent.wantsCommercial) {
      if (project.category === "Commercial") {
        score += 28;
        reasons.push("Commercial / Retail");
      } else {
        score -= 25;
      }
    }
    if (intent.wantsReady && (project.status === "Ready to Move" || project.status === "Nearing Possession")) {
      score += 24;
      reasons.push(project.status);
    }
    if (intent.wantsLuxury && (project.segment === "Ultra-Luxury" || project.tags.includes("duplex"))) {
      score += 22;
      reasons.push("Luxury Segment");
    }
  }

  const clampedScore = Math.max(18, Math.min(99, score));
  if (reasons.length === 0) {
    reasons.push(project.zone, project.segment);
  }

  return {
    project,
    score: clampedScore,
    reasons: Array.from(new Set(reasons)).slice(0, 3),
  };
}

export function segregatePortfolioByRelevance(
  persona: AIPersonaId,
  query: string
): SegregatedGroup[] {
  const hasQuery = query.trim().length > 0;

  const allProjects = getAllEnrichedProjects(); // Already sorted latest-first

  // When browsing "All" with no search query:
  // 1) Lead with Pinned Top Flagships (Uptown Avenue, Avantara, Central Park)
  // 2) Then "Latest Launches & Newest Additions"
  // 3) Then segregate the rest by Relevance Tier
  if (persona === "all" && !hasQuery) {
    const pinnedKeys = [
      "uptown-avenue",
      "avantara",
      "central-park",
      "abhimaan-homes",
    ];
    const pinnedProjects = allProjects.filter((p) => pinnedKeys.includes(p.ogKey));
    const latestLaunches = allProjects.filter(
      (p) => p.status === "New Launch" && !pinnedKeys.includes(p.ogKey)
    );
    const groups: SegregatedGroup[] = [];

    if (pinnedProjects.length > 0) {
      groups.push({
        title: "Featured Priority Landmarks",
        subtitle:
          "Kohinoor Uptown Avenue, Kohinoor Avantara, Kohinoor Central Park & Kohinoor Abhimaan Homes",
        badge: `${pinnedProjects.length} Top Priority`,
        items: pinnedProjects.map((project) => ({
          project,
          score: 99,
          reasons: ["Top Priority", project.zone],
        })),
      });
    }

    if (latestLaunches.length > 0) {
      groups.push({
        title: "Latest Launches & Newest Additions",
        subtitle: "Newest residential & commercial releases across Pune",
        badge: `${latestLaunches.length} New Launches`,
        items: latestLaunches.map((project) => ({
          project,
          score: 98,
          reasons: ["Latest Launch", project.zone],
        })),
      });
    }

    for (const tierMeta of TIER_ORDER) {
      const items = allProjects
        .filter(
          (p) =>
            p.relevanceTier === tierMeta.tier &&
            p.status !== "New Launch" &&
            !pinnedKeys.includes(p.ogKey)
        )
        .map((project) => ({
          project,
          score: 95,
          reasons: [project.zone, project.status],
        }));
      if (items.length > 0) {
        groups.push({
          title: tierMeta.tier,
          subtitle: tierMeta.subtitle,
          badge: `${items.length} Projects • ${tierMeta.badge}`,
          items,
        });
      }
    }

    return groups;
  }

  // Otherwise, AI-rank all 18 projects, using latest-launch recency as priority tie-breaker
  const scored = allProjects
    .map((p) => scoreProject(p, persona, query))
    .sort((a, b) => {
      const scoreDiff = b.score - a.score;
      if (Math.abs(scoreDiff) > 4) return scoreDiff;
      return getStatusPriority(b.project.status) - getStatusPriority(a.project.status);
    });

  const topMatches = scored.filter((s) => s.score >= 75);
  const strongAlternatives = scored.filter((s) => s.score >= 50 && s.score < 75);
  const otherPortfolio = scored.filter((s) => s.score < 50);

  const groups: SegregatedGroup[] = [];

  if (topMatches.length > 0) {
    groups.push({
      title: "Top AI-Recommended Matches",
      subtitle: "Highest relevance to your selected buyer goal & search criteria",
      badge: `${topMatches.length} Best Matches (75%–99%)`,
      items: topMatches,
    });
  }

  if (strongAlternatives.length > 0) {
    groups.push({
      title: "Strong Corridor & Lifestyle Alternatives",
      subtitle: "Adjacent Pune corridors or complementary configurations worth exploring",
      badge: `${strongAlternatives.length} Alternatives`,
      items: strongAlternatives,
    });
  }

  if (otherPortfolio.length > 0) {
    groups.push({
      title: "Remaining Kohinoor Portfolio",
      subtitle: "Other residential & commercial landmarks across Pune",
      badge: `${otherPortfolio.length} Other Landmarks`,
      items: otherPortfolio,
    });
  }

  return groups;
}
