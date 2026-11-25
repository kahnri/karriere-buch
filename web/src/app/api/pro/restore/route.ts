import { NextRequest, NextResponse } from "next/server";
import type { HubLocale } from "@/data/ai_career_roles";
import {
  getServerProEntitlementByEmail,
  saveServerProEntitlement,
  type ProTierKey,
} from "@/lib/proEntitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NOT_FOUND_COPY: Record<HubLocale, string> = {
  de: "Unter dieser E-Mail-Adresse wurde kein aktiver Pro-Zugang gefunden.",
  en: "No active Pro access was found for this email address.",
  tr: "Bu e-posta adresiyle ilişkili aktif bir Pro erişimi bulunamadı.",
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const locale: HubLocale =
      body.locale === "en" || body.locale === "tr" ? body.locale : "de";

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: NOT_FOUND_COPY[locale] },
        { status: 400 },
      );
    }

    // 1. Check KV / tmpdir / developer whitelist
    const existing = await getServerProEntitlementByEmail(email);
    if (existing) {
      return NextResponse.json({
        ok: true,
        found: true,
        entitlement: existing,
      });
    }

    // 2. If Stripe is configured, verify directly against Stripe Customers / Subscriptions / Sessions
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (stripeKey && stripeKey.trim()) {
      const custRes = await fetch(
        `https://api.stripe.com/v1/customers?email=${encodeURIComponent(email)}&limit=3`,
        {
          headers: { Authorization: `Bearer ${stripeKey.trim()}` },
          cache: "no-store",
        },
      );

      if (custRes.ok) {
        const custJson = await custRes.json();
        const customers: Array<{ id: string }> = Array.isArray(custJson.data)
          ? custJson.data
          : [];

        for (const cust of customers) {
          // Active subscriptions
          const subRes = await fetch(
            `https://api.stripe.com/v1/subscriptions?customer=${encodeURIComponent(cust.id)}&status=active&limit=1`,
            {
              headers: { Authorization: `Bearer ${stripeKey.trim()}` },
              cache: "no-store",
            },
          );
          if (subRes.ok) {
            const subJson = await subRes.json();
            if (Array.isArray(subJson.data) && subJson.data.length > 0) {
              const saved = await saveServerProEntitlement({
                email,
                tier: "pro_monthly",
                planName: "KarriereBuch · Career OS Pro",
                active: true,
                customerId: cust.id,
                expiresAt: null,
              });
              return NextResponse.json({
                ok: true,
                found: true,
                entitlement: saved,
              });
            }
          }

          // One-time paid checkout sessions (within 90d for sprint_90d, or lifetime for legacy pro)
          const sessRes = await fetch(
            `https://api.stripe.com/v1/checkout/sessions?customer=${encodeURIComponent(cust.id)}&limit=5`,
            {
              headers: { Authorization: `Bearer ${stripeKey.trim()}` },
              cache: "no-store",
            },
          );
          if (sessRes.ok) {
            const sessJson = await sessRes.json();
            const sessions: Array<{
              id: string;
              created: number;
              payment_status?: string;
              metadata?: Record<string, string>;
            }> = Array.isArray(sessJson.data) ? sessJson.data : [];

            for (const s of sessions) {
              if (s.payment_status !== "paid") continue;
              const rawTier = s.metadata?.tier;
              const tier: ProTierKey =
                rawTier === "sprint_90d" || rawTier === "pro_monthly"
                  ? rawTier
                  : "pro";

              if (tier === "sprint_90d") {
                const expiresMs = (s.created + 90 * 86400) * 1000;
                if (expiresMs < Date.now()) continue;
                const saved = await saveServerProEntitlement({
                  email,
                  tier: "sprint_90d",
                  planName: "KarriereBuch · 90-Tage Sprint",
                  active: true,
                  sessionId: s.id,
                  customerId: cust.id,
                  expiresAt: new Date(expiresMs).toISOString(),
                });
                return NextResponse.json({
                  ok: true,
                  found: true,
                  entitlement: saved,
                });
              }

              const saved = await saveServerProEntitlement({
                email,
                tier,
                planName: "KarriereBuch PRO",
                active: true,
                sessionId: s.id,
                customerId: cust.id,
                expiresAt: null,
              });
              return NextResponse.json({
                ok: true,
                found: true,
                entitlement: saved,
              });
            }
          }
        }
      }
    }

    return NextResponse.json({
      ok: true,
      found: false,
      message: NOT_FOUND_COPY[locale],
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Verification failed" },
      { status: 500 },
    );
  }
}
