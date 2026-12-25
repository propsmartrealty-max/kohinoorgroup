import { NextResponse } from "next/server";

export const dynamic = "force-static";

const ACP_DISCOVERY = {
  protocol: {
    name: "acp",
    version: "2026-01-30",
    supported_versions: ["2026-01-30"],
  },
  api_base_url: "https://kohinoor.group/api",
  transports: ["rest", "jsonrpc"],
  capabilities: {
    services: [
      "property-discovery",
      "site-visit-booking",
      "brochure-enquiry",
    ],
  },
  merchant: {
    name: "Kohinoor Group Pune",
    url: "https://kohinoor.group",
    country: "IN",
    currency: "INR",
  },
};

export function GET() {
  return NextResponse.json(ACP_DISCOVERY, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
