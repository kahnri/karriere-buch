import { NextRequest, NextResponse } from "next/server";
import type { RoleCategoryId } from "@/data/ai_career_roles";
import { loadLiveRadarForCategory } from "@/lib/liveRadarStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALID_CATEGORIES = new Set<string>([
  "tech",
  "engineering",
  "finance_law",
  "business_design",
  "health_education",
  "early_career",
]);

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = (searchParams.get("category") || "tech").trim();

  if (!VALID_CATEGORIES.has(category)) {
    return NextResponse.json({ ok: true, live: null });
  }

  const live = await loadLiveRadarForCategory(category as RoleCategoryId);
  return NextResponse.json({ ok: true, live });
}
