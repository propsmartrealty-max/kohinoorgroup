import { NextResponse } from "next/server";
import { SKILL_MD_DIGEST, SKILL_NAME } from "@/lib/agentSkillDoc";

export const dynamic = "force-static";

const SKILLS_INDEX = {
  $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
  skills: [
    {
      name: SKILL_NAME,
      type: "skill-md",
      description:
        "Search MahaRERA-verified Kohinoor Group Pune residential & commercial projects, fetch Markdown specs, and submit private site-visit enquiries.",
      url: `https://kohinoor.group/.well-known/agent-skills/${SKILL_NAME}/SKILL.md`,
      digest: SKILL_MD_DIGEST,
    },
  ],
};

export function GET() {
  return NextResponse.json(SKILLS_INDEX, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
