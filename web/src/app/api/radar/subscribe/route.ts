import { NextRequest, NextResponse } from "next/server";
import {
  ALL_AI_CAREER_ROLES,
  getAiRoleBySlug,
  pickText,
  type AiCareerRole,
  type HubLocale,
} from "@/data/ai_career_roles";
import { saveRadarSubscriber } from "@/lib/hubStorage";
import { recordFunnelEvent } from "@/lib/hubAnalytics";
import {
  buildRadarEmailHtml,
  buildRadarEmailSubject,
} from "@/lib/radarEmailTemplate";

export const runtime = "nodejs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resolveBaseUrl(req: NextRequest): string {
  const host =
    req.headers.get("x-forwarded-host") ||
    req.headers.get("host") ||
    "www.karrierebuch.app";
  const proto =
    req.headers.get("x-forwarded-proto") ||
    (host.includes("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

async function dispatchViaResend(params: {
  to: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const from =
    process.env.RESEND_FROM_EMAIL || "Karrierebuch Radar <radar@karrierebuch.app>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
      }),
      signal: AbortSignal.timeout(12000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const email = String(body.email || "").trim().toLowerCase();
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Bitte gib eine gültige E-Mail-Adresse ein." },
        { status: 400 },
      );
    }

    const locale: HubLocale =
      body.locale === "en" || body.locale === "tr" ? body.locale : "de";
    const roleSlug = String(body.roleSlug || "software-engineer").trim();

    let role: AiCareerRole | undefined = getAiRoleBySlug(roleSlug);
    if (!role && body.customRole && typeof body.customRole === "object") {
      const candidate = body.customRole as AiCareerRole;
      if (
        candidate.slug &&
        candidate.title &&
        Array.isArray(candidate.weeklyRadar) &&
        candidate.weeklyRadar.length > 0
      ) {
        role = candidate;
      }
    }
    if (!role) {
      role = ALL_AI_CAREER_ROLES[0];
    }

    const roleTitle = pickText(role.title, locale);
    const { subscriber, persistedToKv, persistedLocally } =
      await saveRadarSubscriber({
        email,
        roleSlug: role.slug,
        roleTitle,
        locale,
      });

    const baseUrl = resolveBaseUrl(req);
    const unsubscribeUrl = `${baseUrl}/api/radar/unsubscribe?email=${encodeURIComponent(subscriber.email)}&token=${encodeURIComponent(subscriber.unsubscribeToken)}`;
    const subject = buildRadarEmailSubject({ role, locale, isWelcome: true });
    const previewHtml = buildRadarEmailHtml({
      role,
      locale,
      isWelcome: true,
      unsubscribeUrl,
      baseUrl,
    });

    const emailSent = await dispatchViaResend({
      to: subscriber.email,
      subject,
      html: previewHtml,
    });

    await recordFunnelEvent("radar_subscribe", role.slug).catch(() => {});

    return NextResponse.json({
      ok: true,
      emailSent,
      persisted: persistedToKv || persistedLocally,
      persistedToKv,
      roleSlug: role.slug,
      roleTitle,
      subject,
      previewHtml,
    });
  } catch (err) {
    console.error("radar/subscribe error:", err);
    return NextResponse.json(
      { error: "Radar-Anmeldung fehlgeschlagen." },
      { status: 500 },
    );
  }
}
