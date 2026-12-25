import { NextResponse } from "next/server";

export const dynamic = "force-static";

const AGENT_CARD = {
  name: "Kohinoor Group Pune Concierge & SEO Agent",
  version: "1.0.0",
  description:
    "Official A2A agent for Kohinoor Group Pune (Sada Sukhi Raho). Provides MahaRERA-verified 2/3/4 BHK, Duplex & Commercial project discovery, Gemini-calibrated Pune real estate market intelligence, and site-visit concierge.",
  url: "https://kohinoor.group/api/a2a",
  provider: {
    organization: "Kohinoor Group Pune",
    url: "https://kohinoor.group",
  },
  supportedInterfaces: [
    {
      url: "https://kohinoor.group/api/a2a",
      transport: "HTTP+JSON",
      protocol: "jsonrpc",
    },
  ],
  capabilities: {
    streaming: false,
    pushNotifications: false,
    stateTransitionHistory: false,
  },
  defaultInputModes: ["text/plain", "application/json"],
  defaultOutputModes: ["text/plain", "application/json", "text/markdown"],
  skills: [
    {
      id: "pune-project-discovery",
      name: "Pune Real Estate Project Discovery",
      description:
        "Search and compare all 18 MahaRERA-verified Kohinoor Group residential and commercial projects across Punawale, Wakad, Hinjewadi, Baner, Kharadi, Viman Nagar-Dhanori, Talegaon, and Pimpri PCMC.",
      tags: ["pune-real-estate", "maharera", "2bhk", "3bhk", "4bhk", "commercial"],
    },
    {
      id: "gemini-pune-seo-advisor",
      name: "Gemini Pune Market & Investment Advisor",
      description:
        "Live Gemini-calibrated advisory on Pune real estate corridors, Metro Line 3 appreciation, rental yields, and NRI investment options.",
      tags: ["gemini-ai", "pune-seo", "nri-investment", "market-intelligence"],
    },
    {
      id: "book-private-site-visit",
      name: "Private Site Visit & Cost Sheet Concierge",
      description:
        "Schedule a guided site visit or request an official cost sheet via +91 77440 09295 or /api/enquiry.",
      tags: ["site-visit", "enquiry", "concierge"],
    },
  ],
};

export function GET() {
  return NextResponse.json(AGENT_CARD, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
