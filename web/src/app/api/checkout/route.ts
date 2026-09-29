import { NextRequest, NextResponse } from "next/server";
import { getAppBaseUrl } from "@/utils/url";

interface LocalizedPlan {
  name: string;
  description: string;
  amountCents: number;
  currency: string;
  planKey: "pro";
}

const PRO_PLAN_CONFIG: Record<"de" | "tr" | "en", LocalizedPlan> = {
  de: {
    name: "KarriereBuch PRO (All-Access)",
    description: "Vollständiger Zugriff auf alle Karriereprofile, DACH-Gehaltsmatrix, Wahlfilter & ECTS-Audits",
    amountCents: 999,
    currency: "eur",
    planKey: "pro",
  },
  tr: {
    name: "KarriereBuch PRO (Tam Erişim)",
    description: "Tüm kariyer rotaları, sektör analizleri, DACH maaş matrisi ve Bologna ECTS denetimi",
    amountCents: 999,
    currency: "eur",
    planKey: "pro",
  },
  en: {
    name: "KarriereBuch PRO (All-Access)",
    description: "Complete access to all career tracks, DACH salary matrix, catalog filters & ECTS audits",
    amountCents: 999,
    currency: "eur",
    planKey: "pro",
  },
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { email, userId, locale = "de" } = body;

    const selectedLocale = (["de", "tr", "en"].includes(locale) ? locale : "de") as "de" | "tr" | "en";
    const planConfig = PRO_PLAN_CONFIG[selectedLocale];

    const origin = getAppBaseUrl(req);
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    // 1. Live/Test Stripe Checkout via Stripe REST API
    if (stripeSecretKey && (stripeSecretKey.trim().startsWith("sk_live_") || stripeSecretKey.trim().startsWith("sk_test_"))) {
      const params = new URLSearchParams();
      
      // Supported European payment methods
      params.append("payment_method_types[0]", "card");
      params.append("payment_method_types[1]", "sepa_debit");
      params.append("payment_method_types[2]", "klarna");

      params.append("line_items[0][price_data][currency]", planConfig.currency);
      params.append("line_items[0][price_data][product_data][name]", planConfig.name);
      params.append("line_items[0][price_data][product_data][description]", planConfig.description);
      params.append("line_items[0][price_data][unit_amount]", planConfig.amountCents.toString());
      params.append("line_items[0][quantity]", "1");
      
      params.append("mode", "payment");
      params.append("billing_address_collection", "auto");
      params.append("customer_creation", "always");
      params.append("allow_promotion_codes", "true");
      params.append("locale", selectedLocale);
      params.append(
        "success_url",
        `${origin}/?upgrade=success&plan=${planConfig.planKey}&session_id={CHECKOUT_SESSION_ID}`
      );
      params.append("cancel_url", `${origin}/?upgrade=cancel`);
      
      params.append("metadata[plan]", planConfig.planKey);
      params.append("metadata[userId]", userId || "guest");
      params.append("metadata[locale]", selectedLocale);

      if (email && email.includes("@")) {
        params.append("customer_email", email.trim());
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
          { error: session.error?.message || "Stripe-Sitzung konnte nicht erstellt werden." },
          { status: 400 }
        );
      }

      return NextResponse.json({
        ok: true,
        url: session.url,
        sessionId: session.id,
        plan: planConfig.planKey,
      });
    }

    // 2. Stripe is not yet configured with secret key
    return NextResponse.json(
      {
        ok: false,
        error:
          "Das Stripe-Zahlungssystem ist auf dem Server noch nicht mit STRIPE_SECRET_KEY konfiguriert. Bitte tragen Sie Ihren Stripe-Schlüssel in Vercel oder .env.local ein.",
        code: "STRIPE_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  } catch (err: any) {
    console.error("Checkout API error:", err);
    return NextResponse.json(
      { error: err.message || "Interner Serverfehler beim Checkout." },
      { status: 500 }
    );
  }
}
