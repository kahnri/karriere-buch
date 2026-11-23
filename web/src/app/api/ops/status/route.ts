import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { ALL_AI_CAREER_ROLES } from "@/data/ai_career_roles";
import { getFunnelSnapshot, pingKv } from "@/lib/hubAnalytics";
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
  statusCode: number | null;
  note: string;
}> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      model: null,
      statusCode: null,
      note: "GEMINI_API_KEY is not configured in environment.",
    };
  }

  const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
  let lastStatus: number | null = null;
  let lastNote = "No response from Gemini API.";

  for (const model of models) {
    try {
      const generationConfig: Record<string, unknown> = {
        temperature: 0,
        maxOutputTokens: 16,
      };
      if (model.includes("2.5")) {
        generationConfig.thinkingConfig = { thinkingBudget: 0 };
      }

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: "Reply OK." }] }],
            generationConfig,
          }),
          signal: AbortSignal.timeout(10000),
          cache: "no-store",
        },
      );

      lastStatus = res.status;
      if (res.ok) {
        return {
          ok: true,
          model,
          statusCode: res.status,
          note: "Gemini live generation succeeded.",
        };
      }
      lastNote = `HTTP ${res.status} from ${model}`;
    } catch (err) {
      lastNote = err instanceof Error ? err.message : "Gemini request timed out";
    }
  }

  return {
    ok: false,
    model: models[0],
    statusCode: lastStatus,
    note: lastNote,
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
