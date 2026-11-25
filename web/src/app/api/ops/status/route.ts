import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { ALL_AI_CAREER_ROLES } from "@/data/ai_career_roles";
import { getFunnelSnapshot, pingKv } from "@/lib/hubAnalytics";
import {
  discoverActiveFlashModels,
  generateGeminiText,
  type GeminiAttempt,
} from "@/lib/geminiClient";
import { SITE_URL } from "@/lib/siteConfig";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function safeSecretEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

async function probeGemini(): Promise<{
  ok: boolean;
  model: string | null;
  discoveredFlashModels: string[];
  attempts: GeminiAttempt[];
  note: string;
}> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      model: null,
      discoveredFlashModels: [],
      attempts: [],
      note: "GEMINI_API_KEY is not configured in environment.",
    };
  }

  const [discoveredFlashModels, genResult] = await Promise.all([
    discoverActiveFlashModels(apiKey),
    generateGeminiText({
      apiKey,
      parts: [{ text: "Reply OK." }],
      jsonMode: false,
      temperature: 0,
      maxOutputTokens: 256,
      timeoutMs: 10000,
      minimalThinking: true,
    }),
  ]);

  if (genResult.ok && genResult.model) {
    return {
      ok: true,
      model: genResult.model,
      discoveredFlashModels,
      attempts: genResult.attempts,
      note: "Gemini live generation succeeded.",
    };
  }

  const lastAttempt = genResult.attempts[genResult.attempts.length - 1];
  return {
    ok: false,
    model: lastAttempt?.model || null,
    discoveredFlashModels,
    attempts: genResult.attempts,
    note: lastAttempt?.errorSnippet || "All candidate Flash models failed.",
  };
}

export async function GET(req: NextRequest) {
  const guardSecret = process.env.OPS_SECRET || process.env.CRON_SECRET || "";
  const url = new URL(req.url);

  if (guardSecret) {
    const authHeader = req.headers.get("authorization") || "";
    const bearer = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";
    const queryToken = (url.searchParams.get("token") || "").trim();
    const provided = bearer || queryToken;

    if (!provided || !safeSecretEqual(provided, guardSecret)) {
      return NextResponse.json({
        ok: true,
        protected: true,
        canonicalUrl: SITE_URL,
      });
    }
  }

  const [kvStatus, funnel] = await Promise.all([
    pingKv(),
    getFunnelSnapshot(),
  ]);

  const shouldProbeGemini = url.searchParams.get("probe") === "gemini";
  const geminiProbe = shouldProbeGemini ? await probeGemini() : undefined;

  return NextResponse.json({
    ok: true,
    protected: false,
    canonicalUrl: SITE_URL,
    integrations: {
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
      kvConfigured: kvStatus.configured,
      kvReachable: kvStatus.reachable,
      resendConfigured: Boolean(process.env.RESEND_API_KEY),
      stripeConfigured: Boolean(process.env.STRIPE_SECRET_KEY),
      stripeWebhookConfigured: Boolean(process.env.STRIPE_WEBHOOK_SECRET),
      cronSecretConfigured: Boolean(process.env.CRON_SECRET),
      opsSecretConfigured: Boolean(process.env.OPS_SECRET),
      gscVerificationConfigured: Boolean(
        process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      ),
      plausibleConfigured: Boolean(process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN),
      umamiConfigured: Boolean(process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID),
    },
    ...(geminiProbe ? { geminiProbe } : {}),
    seo: {
      aiRolesCount: ALL_AI_CAREER_ROLES.length,
      sitemapUrl: `${SITE_URL}/sitemap.xml`,
      robotsUrl: `${SITE_URL}/robots.txt`,
      indexNowUrl: `${SITE_URL}/api/indexnow`,
    },
    funnel,
  });
}
