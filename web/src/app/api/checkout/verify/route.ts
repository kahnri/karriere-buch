import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const sessionId = req.nextUrl.searchParams.get("session_id");
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    if (!sessionId || !sessionId.trim()) {
      return NextResponse.json(
        { ok: false, error: "Fehlende session_id." },
        { status: 400 }
      );
    }

    if (!stripeSecretKey || !stripeSecretKey.trim()) {
      return NextResponse.json(
        { ok: false, error: "Stripe-Konfiguration auf dem Server nicht gefunden." },
        { status: 500 }
      );
    }

    // Call Stripe API to retrieve the checkout session
    const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId.trim())}`, {
      headers: {
        Authorization: `Bearer ${stripeSecretKey.trim()}`,
      },
    });

    const sessionData = await res.json();

    if (!res.ok) {
      console.error("Stripe Session Verification Failed:", sessionData);
      return NextResponse.json(
        { ok: false, error: sessionData.error?.message || "Stripe-Sitzung konnte nicht überprüft werden." },
        { status: 400 }
      );
    }

    // Check payment status
    const isPaid = sessionData.payment_status === "paid" || sessionData.status === "complete";
    const plan = sessionData.metadata?.plan || "semester";
    const customerEmail = sessionData.customer_details?.email || sessionData.customer_email || "";
    const customerName = sessionData.customer_details?.name || "";
    const customerId = sessionData.customer || "";

    return NextResponse.json({
      ok: true,
      paid: isPaid,
      plan,
      customerEmail,
      customerName,
      customerId,
      amountTotal: sessionData.amount_total,
      currency: sessionData.currency,
    });
  } catch (err: any) {
    console.error("Verification endpoint error:", err);
    return NextResponse.json(
      { ok: false, error: err.message || "Interner Serverfehler bei der Verifikation." },
      { status: 500 }
    );
  }
}
