import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "kohinoor-group-pune-seo-edge",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
