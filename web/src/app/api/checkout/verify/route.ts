import { NextRequest, NextResponse } from "next/server";
import { recordFunnelEvent } from "@/lib/hubAnalytics";
import {
  saveServerProEntitlement,
  type ProTierKey,
} from "@/lib/proEntitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const sessionId = req.nextUrl.searchParams.get("session_id");
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    if (!sessionId || !sessionId.trim()) {
      return NextResponse.json(
        { ok: false, error: "Fehlende session_id." },
        { status: 400 },
      );
    }

    if (!stripeSecretKey || !stripeSecretKey.trim()) {
      return NextResponse.json(
        { ok: false, error: "Stripe-Konfiguration auf dem Server nicht gefunden." },
        { status: 500 },
      );
    }

    const res = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId.trim())}`,
      {
        headers: {
          Authorization: `Bearer ${stripeSecretKey.trim()}`,
        },
        cache: "no-store",
      },
    );

    const sessionData = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            sessionData.error?.message ||
            "Stripe-Sitzung konnte nicht überprüft werden.",
        },
        { status: 400 },
      );
    }

    const isPaid =
      sessionData.payment_status === "paid" ||
      sessionData.status === "complete";
    const rawTier = sessionData.metadata?.tier;
    const tier: ProTierKey =
      rawTier === "pro_monthly" || rawTier === "sprint_90d" ? rawTier : "pro";
    const planName =
      sessionData.metadata?.planName ||
      (tier === "sprint_90d"
        ? "KarriereBuch · 90-Tage Sprint"
        : "KarriereBuch · Career OS Pro");
    const customerEmail =
      sessionData.customer_details?.email || sessionData.customer_email || "";
    const customerName = sessionData.customer_details?.name || "";
    const customerId =
      typeof sessionData.customer === "string" ? sessionData.customer : "";

    let expiresAt: string | null = null;
    if (isPaid && customerEmail) {
      const saved = await saveServerProEntitlement({
        email: customerEmail,
        tier,
        planName,
        active: true,
        sessionId: sessionId.trim(),
        customerId: customerId || undefined,
      });
      expiresAt = saved?.expiresAt ?? null;
      await recordFunnelEvent("pro_upgrade_success").catch(() => {});
    } else if (tier === "sprint_90d") {
      expiresAt = new Date(Date.now() + 90 * 86_400_000).toISOString();
    }

    return NextResponse.json({
      ok: true,
      paid: isPaid,
      plan: "pro",
      tier,
      planName,
      expiresAt,
      customerEmail,
      customerName,
      customerId,
      amountTotal: sessionData.amount_total,
      currency: sessionData.currency,
    });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Interner Serverfehler bei der Verifikation.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
