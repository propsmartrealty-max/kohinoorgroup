import { NextResponse } from "next/server";
import { SKILL_MD_CONTENT } from "@/lib/agentSkillDoc";

export const dynamic = "force-static";

export function GET() {
  return new NextResponse(SKILL_MD_CONTENT, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
