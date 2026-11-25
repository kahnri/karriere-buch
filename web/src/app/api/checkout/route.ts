import { NextRequest, NextResponse } from "next/server";
import { recordFunnelEvent } from "@/lib/hubAnalytics";
import type { ProTierKey } from "@/lib/proEntitlements";
import { getAppBaseUrl } from "@/utils/url";

export const runtime = "nodejs";

interface TierSpec {
  tier: ProTierKey;
  mode: "payment" | "subscription";
  amountCents: number;
  currency: "eur";
  copy: Record<"de" | "en" | "tr", { name: string; description: string }>;
}

const TIER_SPECS: Record<ProTierKey, TierSpec> = {
  sprint_90d: {
    tier: "sprint_90d",
    mode: "payment",
    amountCents: 2900,
    currency: "eur",
    copy: {
      de: {
        name: "KarriereBuch · 90-Tage Karriere-Sprint (Einmalzahlung)",
        description:
          "90 Tage unbegrenzter Zugriff: Stellenanzeigen-Matches, CV-PDF-Röntgen, AI-Ready PDF-Dossier & verifiziertes Pro-Profil (keine Abo-Verlängerung).",
      },
      en: {
        name: "KarriereBuch · 90-Day Career Sprint (One-Time)",
        description:
          "90 days unlimited access: Job Ad AI Matches, CV PDF X-Rays, Swiss PDF Dossier & Verified Pro Profile (no auto-renewal).",
      },
      tr: {
        name: "KarriereBuch · 90 Günlük Kariyer Sprinti (Tek Seferlik)",
        description:
          "90 gün sınırsız erişim: İş ilanı AI eşleştirme, CV PDF analizi, Swiss PDF Dossier ve doğrulanmış Pro profil rozeti (otomatik yenileme yok).",
      },
    },
  },
  pro_monthly: {
    tier: "pro_monthly",
    mode: "subscription",
    amountCents: 1200,
    currency: "eur",
    copy: {
      de: {
        name: "KarriereBuch · Career OS Pro (Monatlich kündbar)",
        description:
          "Unbegrenzte Stellenanzeigen-Matches, CV-Analysen, PDF-Dossiers, verifiziertes Pro-Profil & alle DACH-Studien-/ECTS-Werkzeuge.",
      },
      en: {
        name: "KarriereBuch · Career OS Pro (Monthly, cancel anytime)",
        description:
          "Unlimited Job Ad Matches, CV X-Rays, PDF Dossiers, Verified Pro Profile & all DACH study/ECTS tools.",
      },
      tr: {
        name: "KarriereBuch · Career OS Pro (Aylık, istediğin an iptal)",
        description:
          "Sınırsız iş ilanı eşleştirme, CV analizi, PDF Dossier çıktısı, doğrulanmış Pro profil ve tüm DACH üniversite/ECTS araçları.",
      },
    },
  },
  pro: {
    tier: "pro",
    mode: "payment",
    amountCents: 999,
    currency: "eur",
    copy: {
      de: {
        name: "KarriereBuch PRO (All-Access)",
        description:
          "Vollständiger Zugriff auf alle Karriereprofile, DACH-Gehaltsmatrix, Wahlfilter & ECTS-Audits",
      },
      en: {
        name: "KarriereBuch PRO (All-Access)",
        description:
          "Complete access to all career tracks, DACH salary matrix, catalog filters & ECTS audits",
      },
      tr: {
        name: "KarriereBuch PRO (Tam Erişim)",
        description:
          "Tüm kariyer rotaları, sektör analizleri, DACH maaş matrisi ve Bologna ECTS denetimi",
      },
    },
  },
};

const NOT_CONFIGURED_MSG: Record<"de" | "en" | "tr", string> = {
  de: "Live-Kartenzahlung wird gerade aktiviert (STRIPE_SECRET_KEY noch nicht hinterlegt). Du kannst dich unten unverbindlich für die sofortige Pro-Freischaltung vormerken.",
  en: "Live Stripe checkout is being activated (STRIPE_SECRET_KEY not set yet). Leave your email below for priority Pro activation.",
  tr: "Canlı Stripe ödemesi şu an aktifleştiriliyor (STRIPE_SECRET_KEY henüz tanımlanmadı). Öncelikli Pro aktivasyonu için aşağıya e-postanı bırakabilirsin.",
};

function sanitizeReturnPath(raw: unknown): string {
  if (typeof raw !== "string") return "/";
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return "/";
  return trimmed.slice(0, 120);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const userId = typeof body.userId === "string" ? body.userId.trim() : "guest";
    const selectedLocale = (
      body.locale === "en" || body.locale === "tr" ? body.locale : "de"
    ) as "de" | "en" | "tr";

    const rawTier = body.tier;
    const tierKey: ProTierKey =
      rawTier === "pro_monthly" || rawTier === "sprint_90d"
        ? rawTier
        : "pro";

    const spec = TIER_SPECS[tierKey];
    const localized = spec.copy[selectedLocale];
    const returnPath = sanitizeReturnPath(body.returnPath);
    const origin = getAppBaseUrl(req);
    const sep = returnPath.includes("?") ? "&" : "?";

    await recordFunnelEvent("pro_checkout_start").catch(() => {});

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    if (
      stripeSecretKey &&
      (stripeSecretKey.trim().startsWith("sk_live_") ||
        stripeSecretKey.trim().startsWith("sk_test_"))
    ) {
      const params = new URLSearchParams();

      params.append("payment_method_types[0]", "card");
      params.append("payment_method_types[1]", "sepa_debit");
      if (spec.mode === "payment") {
        params.append("payment_method_types[2]", "klarna");
      }

      params.append("line_items[0][price_data][currency]", spec.currency);
      params.append(
        "line_items[0][price_data][product_data][name]",
        localized.name,
      );
      params.append(
        "line_items[0][price_data][product_data][description]",
        localized.description,
      );
      params.append(
        "line_items[0][price_data][unit_amount]",
        spec.amountCents.toString(),
      );
      if (spec.mode === "subscription") {
        params.append(
          "line_items[0][price_data][recurring][interval]",
          "month",
        );
      }
      params.append("line_items[0][quantity]", "1");

      params.append("mode", spec.mode);
      params.append("billing_address_collection", "auto");
      if (spec.mode === "payment") {
        params.append("customer_creation", "always");
      }
      params.append("allow_promotion_codes", "true");
      params.append("locale", selectedLocale);
      params.append(
        "success_url",
        `${origin}${returnPath}${sep}upgrade=success&plan=pro&tier=${spec.tier}&session_id={CHECKOUT_SESSION_ID}`,
      );
      params.append("cancel_url", `${origin}${returnPath}${sep}upgrade=cancel`);

      params.append("metadata[plan]", "pro");
      params.append("metadata[tier]", spec.tier);
      params.append("metadata[planName]", localized.name);
      params.append("metadata[userId]", userId || "guest");
      params.append("metadata[locale]", selectedLocale);

      if (email && email.includes("@")) {
        params.append("customer_email", email);
      }

      const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${stripeSecretKey.trim()}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      });

      const session = await res.json();

      if (!res.ok) {
        console.error("Stripe Checkout Error:", session);
        return NextResponse.json(
          {
            ok: false,
            error:
              session.error?.message ||
              "Stripe-Sitzung konnte nicht erstellt werden.",
          },
          { status: 400 },
        );
      }

      return NextResponse.json({
        ok: true,
        url: session.url,
        sessionId: session.id,
        plan: "pro",
        tier: spec.tier,
      });
    }

    return NextResponse.json(
      {
        ok: false,
        error: NOT_CONFIGURED_MSG[selectedLocale],
        code: "STRIPE_NOT_CONFIGURED",
      },
      { status: 503 },
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Interner Serverfehler beim Checkout.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
