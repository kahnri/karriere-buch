import { NextRequest, NextResponse } from "next/server";
import { ALL_AI_CAREER_ROLES, getAiRoleBySlug } from "@/data/ai_career_roles";
import { listRadarSubscribers } from "@/lib/hubStorage";
import {
  loadLiveRadarForCategory,
  refreshLiveWeeklyRadar,
} from "@/lib/liveRadarStore";
import {
  buildRadarEmailHtml,
  buildRadarEmailSubject,
} from "@/lib/radarEmailTemplate";
import { SITE_URL } from "@/lib/siteConfig";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function GET(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const auth = req.headers.get("authorization") || "";
    if (auth !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const radarRefresh = await refreshLiveWeeklyRadar().catch(() => null);
  const subscribers = await listRadarSubscribers();
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    return NextResponse.json({
      ok: true,
      radarRefreshed: Boolean(radarRefresh?.ok),
      weekLabel: radarRefresh?.weekLabel,
      categoriesUpdated: radarRefresh?.categoriesUpdated ?? 0,
      totalSubscribers: subscribers.length,
      sentCount: 0,
      skippedNoResend: true,
    });
  }

  const from =
    process.env.RESEND_FROM_EMAIL || "Karrierebuch Radar <radar@karrierebuch.app>";
  const baseUrl = SITE_URL;
  let sentCount = 0;
  let failedCount = 0;

  for (const sub of subscribers) {
    const baseRole = getAiRoleBySlug(sub.roleSlug) || ALL_AI_CAREER_ROLES[0];
    const liveCategory = await loadLiveRadarForCategory(baseRole.category);
    const role =
      liveCategory && liveCategory.items.length > 0
        ? {
            ...baseRole,
            weeklyRadar: [...liveCategory.items, ...baseRole.weeklyRadar].slice(
              0,
              3,
            ),
          }
        : baseRole;

    const unsubscribeUrl = `${baseUrl}/api/radar/unsubscribe?email=${encodeURIComponent(sub.email)}&token=${encodeURIComponent(sub.unsubscribeToken)}`;
    const subject = buildRadarEmailSubject({
      role,
      locale: sub.locale,
      isWelcome: false,
    });
    const html = buildRadarEmailHtml({
      role,
      locale: sub.locale,
      isWelcome: false,
      unsubscribeUrl,
      baseUrl,
    });

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [sub.email],
          subject,
          html,
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) sentCount += 1;
      else failedCount += 1;
    } catch {
      failedCount += 1;
    }
  }

  return NextResponse.json({
    ok: true,
    radarRefreshed: Boolean(radarRefresh?.ok),
    weekLabel: radarRefresh?.weekLabel,
    categoriesUpdated: radarRefresh?.categoriesUpdated ?? 0,
    totalSubscribers: subscribers.length,
    sentCount,
    failedCount,
  });
}
