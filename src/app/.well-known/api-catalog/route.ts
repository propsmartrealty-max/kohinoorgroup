import { NextResponse } from "next/server";

export const dynamic = "force-static";

const BASE_URL = "https://kohinoor.group";

const API_CATALOG = {
  linkset: [
    {
      anchor: `${BASE_URL}/api/enquiry`,
      "service-desc": [
        {
          href: `${BASE_URL}/api/openapi.json`,
          type: "application/openapi+json",
        },
      ],
      "service-doc": [
        {
          href: `${BASE_URL}/llms-full.txt`,
          type: "text/plain",
        },
      ],
      status: [
        {
          href: `${BASE_URL}/api/health`,
          type: "application/json",
        },
      ],
    },
    {
      anchor: `${BASE_URL}/api/markdown`,
      "service-desc": [
        {
          href: `${BASE_URL}/api/openapi.json`,
          type: "application/openapi+json",
        },
      ],
      "service-doc": [
        {
          href: `${BASE_URL}/llms.txt`,
          type: "text/plain",
        },
      ],
      status: [
        {
          href: `${BASE_URL}/api/health`,
          type: "application/json",
        },
      ],
    },
  ],
};

export function GET() {
  return new NextResponse(JSON.stringify(API_CATALOG, null, 2), {
    status: 200,
    headers: {
      "Content-Type":
        'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
