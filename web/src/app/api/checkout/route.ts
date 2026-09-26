import { NextRequest, NextResponse } from "next/server";
import { getAppBaseUrl } from "@/utils/url";

interface LocalizedPlan {
  name: string;
  description: string;
  amountCents: number;
  currency: string;
  planKey: "career" | "semester" | "master";
}

const LOCALIZED_PLANS: Record<"de" | "tr" | "en", Record<string, LocalizedPlan>> = {
  de: {
    career: {
      name: "Karriere-Report (Einmalig)",
      description: "Gezielte Moduloptimierung für Ihr Karriereziel, ATS CV-Vorlagen & 3 gespeicherte Pläne",
      amountCents: 999,
      currency: "eur",
      planKey: "career",
    },
    semester: {
      name: "Semester-Pass (Pro All-Access)",
      description: "Alle Karriereprofile, Wahl A & B Katalogfilter, DACH-Gehaltsmatrix & unbegrenzte Pläne",
      amountCents: 999,
      currency: "eur",
      planKey: "semester",
    },
    master: {
      name: "Master-Hunter (Jahreszugang)",
      description: "Bologna-Konformität, ECTS-Audits, KI-Modulanalysen & Masterbewerbungs-Optimierung für 1 Jahr",
      amountCents: 999,
      currency: "eur",
      planKey: "master",
    },
  },
  tr: {
    career: {
      name: "Kariyer Raporu (Tek Seferlik)",
      description: "Hedef mesleğe özel ders sıralaması, ATS CV maddeleri ve 3 adet kayıtlı plan",
      amountCents: 999,
      currency: "eur",
      planKey: "career",
    },
    semester: {
      name: "Dönemlik Pro Paket (Tüm Erişim)",
      description: "Tüm kariyer rotaları, Wahl A & B ileri katalog filtreleri, DACH maaş matrisi ve sınırsız plan",
      amountCents: 999,
      currency: "eur",
      planKey: "semester",
    },
    master: {
      name: "Master & Yurt Dışı Paketi (Yıllık)",
      description: "1 yıl tam erişim, Bologna ECTS denklik denetimi, sınırsız yapay zeka müfredat analizi",
      amountCents: 999,
      currency: "eur",
      planKey: "master",
    },
  },
  en: {
    career: {
      name: "Career Report (One-Time)",
      description: "Targeted course optimization for your dream role, ATS CV bullets & 3 saved plans",
      amountCents: 999,
      currency: "eur",
      planKey: "career",
    },
    semester: {
      name: "Semester Pass (Pro All-Access)",
      description: "All career tracks, Wahl A & B catalog filters, DACH salary insights & unlimited plans",
      amountCents: 999,
      currency: "eur",
      planKey: "semester",
    },
    master: {
      name: "Master Hunter (Annual Access)",
      description: "1-year full access, Bologna ECTS compliance audit, unlimited AI curriculum analyses",
      amountCents: 999,
      currency: "eur",
      planKey: "master",
    },
  },
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { plan = "semester", email, userId, locale = "de" } = body;

    const selectedLocale = (["de", "tr", "en"].includes(locale) ? locale : "de") as "de" | "tr" | "en";
    const planConfig =
      LOCALIZED_PLANS[selectedLocale][plan] || LOCALIZED_PLANS[selectedLocale].semester;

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
