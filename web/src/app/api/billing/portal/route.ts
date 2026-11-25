import { NextRequest, NextResponse } from "next/server";
import { getAppBaseUrl } from "@/utils/url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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
    const sessionId =
      typeof body.sessionId === "string" ? body.sessionId.trim() : "";
    const returnPath = sanitizeReturnPath(body.returnPath);
    const sep = returnPath.includes("?") ? "&" : "?";

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    const origin = getAppBaseUrl(req);

    if (!stripeSecretKey || !stripeSecretKey.trim()) {
      return NextResponse.json(
        {
          ok: false,
          error: "Stripe-Konfiguration auf dem Server nicht gefunden.",
          code: "STRIPE_NOT_CONFIGURED",
        },
        { status: 503 },
      );
    }

    let customerId: string | null = null;

    if (sessionId && sessionId.startsWith("cs_")) {
      try {
        const sessionRes = await fetch(
          `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`,
          {
            headers: {
              Authorization: `Bearer ${stripeSecretKey.trim()}`,
            },
          },
        );
        if (sessionRes.ok) {
          const sessionData = await sessionRes.json();
          if (typeof sessionData.customer === "string") {
            customerId = sessionData.customer;
          }
        }
      } catch {
        // ignore
      }
    }

    if (!customerId && email && email.includes("@")) {
      try {
        const searchRes = await fetch(
          `https://api.stripe.com/v1/customers?email=${encodeURIComponent(email)}&limit=1`,
          {
            headers: {
              Authorization: `Bearer ${stripeSecretKey.trim()}`,
            },
          },
        );
        if (searchRes.ok) {
          const searchData = await searchRes.json();
          if (Array.isArray(searchData.data) && searchData.data.length > 0) {
            customerId = searchData.data[0].id;
          }
        }
      } catch {
        // ignore
      }
    }

    if (!customerId && email && email.includes("@")) {
      try {
        const createRes = await fetch("https://api.stripe.com/v1/customers", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${stripeSecretKey.trim()}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({ email }).toString(),
        });
        if (createRes.ok) {
          const newCust = await createRes.json();
          customerId = newCust.id;
        }
      } catch {
        // ignore
      }
    }

    if (!customerId) {
      return NextResponse.json(
        {
          ok: false,
          error: "Für dieses Konto konnte kein Stripe-Kunde gefunden werden.",
        },
        { status: 404 },
      );
    }

    const portalParams = new URLSearchParams();
    portalParams.append("customer", customerId);
    portalParams.append("return_url", `${origin}${returnPath}${sep}billing=closed`);

    const portalRes = await fetch(
      "https://api.stripe.com/v1/billing_portal/sessions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${stripeSecretKey.trim()}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: portalParams.toString(),
      },
    );

    const portalData = await portalRes.json();

    if (!portalRes.ok) {
      return NextResponse.json({
        ok: false,
        error:
          portalData.error?.message ||
          "Das Stripe-Kundenportal ist im Stripe-Dashboard noch nicht aktiviert.",
        code: "PORTAL_NOT_ACTIVATED",
      });
    }

    return NextResponse.json({
      ok: true,
      url: portalData.url,
    });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Interner Serverfehler beim Öffnen des Portals.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
