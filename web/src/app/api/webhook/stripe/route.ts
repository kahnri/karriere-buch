import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("stripe-signature");
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    // If webhook secret is configured, verify HMAC signature
    if (webhookSecret && signature) {
      const parts = signature.split(",");
      const timestampPart = parts.find((p) => p.startsWith("t="));
      const sigPart = parts.find((p) => p.startsWith("v1="));

      if (timestampPart && sigPart) {
        const timestamp = timestampPart.slice(2);
        const expectedSignature = sigPart.slice(3);
        const signedPayload = `${timestamp}.${rawBody}`;

        const hmac = crypto
          .createHmac("sha256", webhookSecret.trim())
          .update(signedPayload, "utf8")
          .digest("hex");

        if (hmac !== expectedSignature) {
          console.warn("Invalid Stripe Webhook Signature.");
          return NextResponse.json({ error: "Ungültige Webhook-Signatur." }, { status: 400 });
        }
      }
    }

    const event = JSON.parse(rawBody);

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const plan = session.metadata?.plan || "semester";
        const email = session.customer_email || session.customer_details?.email;
        const userId = session.metadata?.userId;

        console.log(`[Stripe Webhook] Payment completed! Plan: ${plan}, Email: ${email}, UserID: ${userId}`);
        break;
      }
      case "payment_intent.succeeded": {
        console.log("[Stripe Webhook] Payment intent succeeded.");
        break;
      }
      default:
        console.log(`[Stripe Webhook] Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error("Stripe Webhook error:", err);
    return NextResponse.json(
      { error: "Webhook handler error" },
      { status: 500 }
    );
  }
}
