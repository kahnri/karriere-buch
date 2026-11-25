import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { recordFunnelEvent } from "@/lib/hubAnalytics";
import {
  saveServerProEntitlement,
  type ProTierKey,
} from "@/lib/proEntitlements";

export const runtime = "nodejs";

function verifyStripeSignature(
  rawBody: string,
  signature: string,
  secret: string,
): boolean {
  const parts = signature.split(",");
  const timestampPart = parts.find((p) => p.startsWith("t="));
  const sigPart = parts.find((p) => p.startsWith("v1="));
  if (!timestampPart || !sigPart) return false;

  const timestamp = timestampPart.slice(2);
  const expectedHex = sigPart.slice(3);
  const computedHex = crypto
    .createHmac("sha256", secret.trim())
    .update(`${timestamp}.${rawBody}`, "utf8")
    .digest("hex");

  const a = Buffer.from(computedHex, "utf8");
  const b = Buffer.from(expectedHex, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("stripe-signature");
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (webhookSecret) {
      if (
        !signature ||
        !verifyStripeSignature(rawBody, signature, webhookSecret)
      ) {
        return NextResponse.json(
          { error: "Ungültige Webhook-Signatur." },
          { status: 400 },
        );
      }
    }

    const event = JSON.parse(rawBody);

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data?.object || {};
        const rawTier = session.metadata?.tier;
        const tier: ProTierKey =
          rawTier === "pro_monthly" || rawTier === "sprint_90d"
            ? rawTier
            : "pro";
        const planName =
          session.metadata?.planName ||
          (tier === "sprint_90d"
            ? "KarriereBuch · 90-Tage Sprint"
            : "KarriereBuch · Career OS Pro");
        const email =
          session.customer_details?.email || session.customer_email || "";
        const customerId =
          typeof session.customer === "string" ? session.customer : undefined;

        if (email) {
          await saveServerProEntitlement({
            email,
            tier,
            planName,
            active: true,
            sessionId: session.id,
            customerId,
          });
        }
        await recordFunnelEvent("pro_upgrade_success").catch(() => {});
        break;
      }
      case "invoice.paid": {
        const invoice = event.data?.object || {};
        const email = invoice.customer_email || "";
        const customerId =
          typeof invoice.customer === "string" ? invoice.customer : undefined;
        if (email) {
          await saveServerProEntitlement({
            email,
            tier: "pro_monthly",
            planName: "KarriereBuch · Career OS Pro",
            active: true,
            customerId,
            expiresAt: null,
          });
        }
        break;
      }
      case "customer.subscription.deleted": {
        const sub = event.data?.object || {};
        const email = sub.metadata?.email || "";
        if (email) {
          await saveServerProEntitlement({
            email,
            tier: "pro_monthly",
            planName: "KarriereBuch · Career OS Pro",
            active: false,
            expiresAt: new Date().toISOString(),
          });
        }
        break;
      }
      default:
        break;
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json(
      { error: "Webhook handler error" },
      { status: 500 },
    );
  }
}
