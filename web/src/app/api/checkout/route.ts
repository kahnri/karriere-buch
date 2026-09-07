import { NextRequest, NextResponse } from "next/server";

interface PlanConfig {
  name: string;
  amountCents: number;
  currency: string;
  description: string;
  planKey: "career" | "semester" | "master";
}

const PLAN_CONFIGS: Record<string, PlanConfig> = {
  career: {
    name: "Karriere-Report (Einmalig)",
    amountCents: 1900, // 19.00 EUR
    currency: "eur",
    description: "Gezielte Moduloptimierung für Ihr Karriereziel & ATS CV-Vorlagen",
    planKey: "career",
  },
  semester: {
    name: "Semester-Pass (Pro All-Access)",
    amountCents: 2900, // 29.00 EUR
    currency: "eur",
    description: "Alle Karriereprofile, Wahl A & B Katalogfilter, Unbegrenzte Plan-Speicherung",
    planKey: "semester",
  },
  master: {
    name: "Master-Hunter (Jahreszugang)",
    amountCents: 4900, // 49.00 EUR
    currency: "eur",
    description: "Bologna-Konformität, ECTS-Audits & Masterbewerbungs-Optimierung für 1 Jahr",
    planKey: "master",
  },
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { plan = "semester", email, userId } = body;

    const planConfig = PLAN_CONFIGS[plan] || PLAN_CONFIGS.semester;
    const origin = req.headers.get("origin") || req.nextUrl.origin || "http://localhost:3000";

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    // 1. Live Stripe Checkout via Stripe REST API
    if (stripeSecretKey && stripeSecretKey.trim().startsWith("sk_")) {
      const params = new URLSearchParams();
      params.append("payment_method_types[0]", "card");
      params.append("line_items[0][price_data][currency]", planConfig.currency);
      params.append("line_items[0][price_data][product_data][name]", planConfig.name);
      params.append("line_items[0][price_data][product_data][description]", planConfig.description);
      params.append("line_items[0][price_data][unit_amount]", planConfig.amountCents.toString());
      params.append("line_items[0][quantity]", "1");
      params.append("mode", "payment");
      params.append("success_url", `${origin}/?upgrade=success&plan=${planConfig.planKey}&session_id={CHECKOUT_SESSION_ID}`);
      params.append("cancel_url", `${origin}/?upgrade=cancel`);
      params.append("metadata[plan]", planConfig.planKey);
      params.append("metadata[userId]", userId || "guest");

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
          { error: session.error?.message || "Stripe-Sitzung konnte nicht erstellt werden." },
          { status: 400 }
        );
      }

      return NextResponse.json({
        ok: true,
        url: session.url,
        sessionId: session.id,
        simulated: false,
      });
    }

    // 2. Intelligent Simulation Fallback (When STRIPE_SECRET_KEY is not yet entered)
    // Instant frictionless preview: activates PRO immediately
    return NextResponse.json({
      ok: true,
      url: `${origin}/?upgrade=success&plan=${planConfig.planKey}&simulated=true`,
      simulated: true,
      planInfo: planConfig,
    });
  } catch (err: any) {
    console.error("Checkout API error:", err);
    return NextResponse.json(
      { error: err.message || "Interner Serverfehler beim Checkout." },
      { status: 500 }
    );
  }
}
