import { NextRequest, NextResponse } from "next/server";
import { getAppBaseUrl } from "@/utils/url";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { email, sessionId } = body;
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    const origin = getAppBaseUrl(req);

    if (!stripeSecretKey || !stripeSecretKey.trim()) {
      return NextResponse.json(
        {
          ok: false,
          error: "Stripe-Konfiguration auf dem Server nicht gefunden.",
          code: "STRIPE_NOT_CONFIGURED",
        },
        { status: 500 }
      );
    }

    let customerId: string | null = null;

    // 1. Try to find customer from checkout session if sessionId is provided
    if (sessionId && sessionId.startsWith("cs_")) {
      try {
        const sessionRes = await fetch(
          `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId.trim())}`,
          {
            headers: {
              Authorization: `Bearer ${stripeSecretKey.trim()}`,
            },
          }
        );
        if (sessionRes.ok) {
          const sessionData = await sessionRes.json();
          if (sessionData.customer) {
            customerId = sessionData.customer;
          }
        }
      } catch (err) {
        console.warn("Could not retrieve customer from session:", err);
      }
    }

    // 2. If no customerId from session, lookup customer by email
    if (!customerId && email && email.includes("@")) {
      try {
        const searchRes = await fetch(
          `https://api.stripe.com/v1/customers?email=${encodeURIComponent(email.trim())}&limit=1`,
          {
            headers: {
              Authorization: `Bearer ${stripeSecretKey.trim()}`,
            },
          }
        );
        if (searchRes.ok) {
          const searchData = await searchRes.json();
          if (searchData.data && searchData.data.length > 0) {
            customerId = searchData.data[0].id;
          }
        }
      } catch (err) {
        console.warn("Customer search by email failed:", err);
      }
    }

    // 3. If customer not found in Stripe, create a customer representation for them
    if (!customerId && email && email.includes("@")) {
      try {
        const createRes = await fetch("https://api.stripe.com/v1/customers", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${stripeSecretKey.trim()}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({ email: email.trim() }).toString(),
        });
        if (createRes.ok) {
          const newCust = await createRes.json();
          customerId = newCust.id;
        }
      } catch (err) {
        console.warn("Customer creation failed:", err);
      }
    }

    if (!customerId) {
      return NextResponse.json(
        {
          ok: false,
          error: "Für dieses Konto konnte kein Stripe-Kunde gefunden werden.",
        },
        { status: 404 }
      );
    }

    // 4. Create Stripe Billing Portal Session
    const portalParams = new URLSearchParams();
    portalParams.append("customer", customerId);
    portalParams.append("return_url", `${origin}/?billing=closed`);

    const portalRes = await fetch("https://api.stripe.com/v1/billing_portal/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeSecretKey.trim()}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: portalParams.toString(),
    });

    const portalData = await portalRes.json();

    if (!portalRes.ok) {
      // If Customer Portal is not enabled yet in Stripe Dashboard settings, provide clear guidance
      console.warn("Stripe Customer Portal notice:", portalData);
      return NextResponse.json({
        ok: false,
        error:
          portalData.error?.message ||
          "Das Stripe-Kundenportal ist im Stripe-Dashboard noch nicht aktiviert. Bitte aktivieren Sie es unter Dashboard > Einstellungen > Kundenportal.",
        code: "PORTAL_NOT_ACTIVATED",
      });
    }

    return NextResponse.json({
      ok: true,
      url: portalData.url,
    });
  } catch (err: any) {
    console.error("Billing portal API error:", err);
    return NextResponse.json(
      { ok: false, error: err.message || "Interner Serverfehler beim Öffnen des Portals." },
      { status: 500 }
    );
  }
}
