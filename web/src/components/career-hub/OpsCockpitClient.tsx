"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, RefreshCw } from "lucide-react";

interface OpsStatusResponse {
  ok: boolean;
  protected?: boolean;
  canonicalUrl?: string;
  integrations?: {
    geminiConfigured: boolean;
    kvConfigured: boolean;
    kvReachable: boolean;
    resendConfigured: boolean;
    stripeConfigured: boolean;
    stripeWebhookConfigured: boolean;
    cronSecretConfigured: boolean;
    opsSecretConfigured: boolean;
    gscVerificationConfigured: boolean;
    plausibleConfigured: boolean;
    umamiConfigured: boolean;
  };
  seo?: {
    aiRolesCount: number;
    sitemapUrl: string;
    robotsUrl: string;
    indexNowUrl: string;
  };
  funnel?: {
    storage: string;
    totals: Record<string, number>;
    last7Days: Array<{ date: string; counts: Record<string, number> }>;
    topRoles: Array<{ roleSlug: string; count: number }>;
    conversionRates: {
      xrayToHubPct: number;
      hubToMissionPct: number;
      hubToRadarPct: number;
      hubToProfilePct: number;
    };
  };
}

export function OpsCockpitClient() {
  const [data, setData] = useState<OpsStatusResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [pingResult, setPingResult] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const loadStatus = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ops/status", { cache: "no-store" });
      const json = (await res.json()) as OpsStatusResponse;
      setData(json);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  const handleIndexNow = async () => {
    setPingResult("IndexNow wird ausgeführt...");
    try {
      const res = await fetch("/api/indexnow");
      const json = (await res.json()) as { submittedCount?: number; indexNowStatus?: number };
      setPingResult(
        `✓ ${json.submittedCount || 0} URLs übermittelt (HTTP ${json.indexNowStatus || res.status})`,
      );
    } catch {
      setPingResult("Fehler beim IndexNow-Ping.");
    }
  };

  const copyText = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore
    }
  };

  const integrations = data?.integrations;
  const totals = data?.funnel?.totals || {};

  const envItems = [
    {
      key: "GEMINI_API_KEY",
      ready: Boolean(integrations?.geminiConfigured),
      desc: "Google Gemini 3 Flash API für CV-Röntgen, Stellen-Matcher & Anschreiben",
    },
    {
      key: "STRIPE_SECRET_KEY",
      ready: Boolean(integrations?.stripeConfigured),
      desc: "Stripe Checkout für 29 € Karriere-Sprint & 12 €/Monat Career OS Pro (für Echtbetrieb sk_live_... hinterlegen)",
    },
    {
      key: "STRIPE_WEBHOOK_SECRET",
      ready: Boolean(integrations?.stripeWebhookConfigured),
      desc: "Webhook-Ziel: https://www.karrierebuch.app/api/webhook/stripe (checkout.session.completed, invoice.paid, customer.subscription.deleted)",
    },
    {
      key: "KV_REST_API_URL + KV_REST_API_TOKEN",
      ready: Boolean(integrations?.kvConfigured && integrations?.kvReachable),
      desc: "Upstash Redis / Vercel KV für dauerhafte Speicherung von /u/[handle]-Profilen, Pro-Käufen & Funnel-Zahlen",
    },
    {
      key: "RESEND_API_KEY",
      ready: Boolean(integrations?.resendConfigured),
      desc: "Automatischer Versand des Montags-Karriere-Radars & E-Mail-Benachrichtigungen",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED]">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-6">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
              KarriereBuch · Internes System- & Funnel-Cockpit
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl tracking-tight">
              Operations & Live-Readiness
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleIndexNow}
              className="px-3.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-mono hover:border-[#141413] cursor-pointer"
            >
              IndexNow Sitemap Ping
            </button>
            <button
              type="button"
              onClick={loadStatus}
              className="px-3.5 py-2 rounded-lg bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Aktualisieren</span>
            </button>
          </div>
        </header>

        {pingResult && (
          <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171715] px-4 py-3 text-xs font-mono">
            {pingResult}
          </div>
        )}

        {/* KPI Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: "Aktive KI-Berufe", value: data?.seo?.aiRolesCount ?? "—" },
            { label: "Startseiten-Aufrufe", value: totals.home_view ?? 0 },
            { label: "Röntgen-Läufe", value: (totals.xray_catalog_run ?? 0) + (totals.xray_custom_success ?? 0) },
            { label: "Hub-Sitzungen", value: totals.hub_view ?? 0 },
            { label: "Pro-Checkouts", value: totals.pro_checkout_start ?? 0 },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-4 space-y-1"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 block">
                {kpi.label}
              </span>
              <span className="font-mono text-2xl font-semibold">{kpi.value}</span>
            </div>
          ))}
        </section>

        {/* Infrastructure Checklist */}
        <section className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl">Produktions-Integrationen (Vercel Env)</h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Aktueller Speicher-Modus:{" "}
                <span className="font-mono uppercase">{data?.funnel?.storage || "tmp"}</span>
              </p>
            </div>
            <Link href="/preise" className="text-xs font-mono underline underline-offset-4">
              Checkout testen →
            </Link>
          </div>

          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {envItems.map((item) => (
              <div
                key={item.key}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-block w-2 h-2 rounded-full ${
                        item.ready ? "bg-emerald-600" : "bg-[#D92D20]"
                      }`}
                    />
                    <code className="font-mono text-xs font-semibold">{item.key}</code>
                    <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded border border-stone-200 dark:border-stone-700 text-stone-500">
                      {item.ready ? "Aktiv" : "Optional / Ausstehend"}
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-400">{item.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => copyText(item.key, item.key.split(" ")[0])}
                  className="self-start sm:self-center shrink-0 text-xs font-mono text-stone-500 hover:text-[#141413] dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === item.key ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>Key kopieren</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Top Roles */}
        {data?.funnel?.topRoles && data.funnel.topRoles.length > 0 && (
          <section className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-stone-400">
              Meistgeprüfte Berufe (Funnel)
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.funnel.topRoles.map((r) => (
                <Link
                  key={r.roleSlug}
                  href={`/berufe/${r.roleSlug}`}
                  className="px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 text-xs font-mono hover:border-[#D92D20]"
                >
                  {r.roleSlug} · {r.count}
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
