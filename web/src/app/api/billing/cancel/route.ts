import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { kvCommand } from "@/lib/hubStorage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface CancellationRecord {
  email: string;
  planType: string;
  reason?: string;
  canceledSubscriptions: number;
  confirmedAt: string;
}

const TMP_CANCEL_PATH = path.join(os.tmpdir(), "karrierebuch_cancellations_v1.json");

async function recordCancellation(entry: CancellationRecord): Promise<void> {
  await kvCommand([
    "HSET",
    "kb:billing:cancellations:v1",
    `${entry.email}:${entry.confirmedAt}`,
    JSON.stringify(entry),
  ]);

  try {
    let list: CancellationRecord[] = [];
    if (fs.existsSync(TMP_CANCEL_PATH)) {
      list = JSON.parse(fs.readFileSync(TMP_CANCEL_PATH, "utf8")) as CancellationRecord[];
    }
    list.push(entry);
    fs.writeFileSync(TMP_CANCEL_PATH, JSON.stringify(list.slice(-200)), "utf8");
  } catch {
    // ignore read-only fs errors
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      email?: string;
      planType?: string;
      reason?: string;
      locale?: string;
    };

    const email = (body.email || "").trim().toLowerCase();
    const locale = body.locale === "en" || body.locale === "tr" ? body.locale : "de";
    const planType = (body.planType || "pro_monthly").trim();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        {
          ok: false,
          error:
            locale === "tr"
              ? "Lütfen geçerli bir e-posta adresi girin."
              : locale === "en"
              ? "Please enter a valid email address."
              : "Bitte gib die beim Abschluss verwendete E-Mail-Adresse ein.",
        },
        { status: 400 },
      );
    }

    const confirmedAt = new Date().toISOString();
    let canceledSubscriptions = 0;

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    if (stripeSecretKey) {
      const custRes = await fetch(
        `https://api.stripe.com/v1/customers?email=${encodeURIComponent(email)}&limit=5`,
        { headers: { Authorization: `Bearer ${stripeSecretKey}` }, cache: "no-store" },
      );

      if (custRes.ok) {
        const custJson = (await custRes.json()) as { data?: Array<{ id: string }> };
        for (const customer of custJson.data || []) {
          const subRes = await fetch(
            `https://api.stripe.com/v1/subscriptions?customer=${encodeURIComponent(customer.id)}&status=active&limit=5`,
            { headers: { Authorization: `Bearer ${stripeSecretKey}` }, cache: "no-store" },
          );
          if (!subRes.ok) continue;
          const subJson = (await subRes.json()) as { data?: Array<{ id: string }> };
          for (const sub of subJson.data || []) {
            const params = new URLSearchParams();
            params.append("cancel_at_period_end", "true");
            const upd = await fetch(
              `https://api.stripe.com/v1/subscriptions/${encodeURIComponent(sub.id)}`,
              {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${stripeSecretKey}`,
                  "Content-Type": "application/x-www-form-urlencoded",
                },
                body: params.toString(),
              },
            );
            if (upd.ok) canceledSubscriptions += 1;
          }
        }
      }
    }

    await recordCancellation({
      email,
      planType,
      reason: body.reason ? String(body.reason).slice(0, 300) : undefined,
      canceledSubscriptions,
      confirmedAt,
    });

    const confirmationCode = `KB-KND-${confirmedAt.slice(0, 10).replace(/-/g, "")}-${Math.abs(
      email.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0),
    )
      .toString(36)
      .toUpperCase()}`;

    return NextResponse.json({
      ok: true,
      email,
      canceledSubscriptions,
      confirmedAt,
      confirmationCode,
      message:
        locale === "tr"
          ? canceledSubscriptions > 0
            ? "Aboneliğiniz dönem sonu itibarıyla iptal edildi; bir daha tahsilat yapılmayacaktır."
            : "İptal talebiniz zaman damgalı olarak kaydedildi. 90 Günlük Sprint zaten tek seferliktir ve otomatik yenilenmez."
          : locale === "en"
          ? canceledSubscriptions > 0
            ? "Your subscription has been scheduled to end at the current billing period; you will not be charged again."
            : "Your cancellation notice has been recorded with timestamp. Note: the 90-Day Sprint is one-time and never auto-renews."
          : canceledSubscriptions > 0
          ? "Dein Abonnement wurde erfolgreich zum Ende des laufenden Abrechnungszeitraums gekündigt. Es erfolgt keine weitere Abbuchung."
          : "Deine Kündigungserklärung wurde mit Zeitstempel erfasst. Hinweis: Der 90-Tage-Sprint ist eine Einmalzahlung und verlängert sich ohnehin nie automatisch.",
    });
  } catch (error) {
    console.error("Cancel API error:", error);
    return NextResponse.json(
      { ok: false, error: "Kündigungsanfrage konnte technisch nicht verarbeitet werden." },
      { status: 500 },
    );
  }
}
