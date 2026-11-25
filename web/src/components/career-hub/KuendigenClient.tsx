"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import type { HubLocale } from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import { readHubProState } from "@/lib/hubProClient";
import { readSavedLocale, writeSavedLocale } from "@/lib/localeStorage";

export function KuendigenClient() {
  const [locale, setLocale] = useState<HubLocale>("de");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const [planType, setPlanType] = useState("pro_monthly");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    confirmedAt: string;
    confirmationCode: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    const saved = readSavedLocale();
    if (saved !== "de") setLocale(saved);
    const pro = readHubProState();
    if (pro.email) setEmail(pro.email);
  }, []);

  const handleLocaleChange = (next: HubLocale) => {
    setLocale(next);
    writeSavedLocale(next);
  };

  const handleConfirmCancel = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/billing/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), planType, reason, locale }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        confirmedAt?: string;
        confirmationCode?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || "Fehler bei der Kündigung.");
        return;
      }
      setResult({
        confirmedAt: data.confirmedAt || new Date().toISOString(),
        confirmationCode: data.confirmationCode || "KB-KND",
        message: data.message || "",
      });
      setStep(3);
    } catch {
      setError("Netzwerkfehler. Bitte erneut versuchen oder E-Mail an info@kaganbagdemir.de senden.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED]">
      <CareerHubNavbar activePath="/preise" locale={locale} onLocaleChange={handleLocaleChange} />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
        <header className="space-y-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
            Online-Kündigung gemäß § 312k BGB · Ohne Login
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl tracking-tight">
            {locale === "tr"
              ? "Aboneliği buradan iptal et"
              : locale === "en"
              ? "Cancel Subscription Online"
              : "Verträge hier online kündigen"}
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
            {locale === "tr"
              ? "Career OS Pro (12 €/ay) aboneliğinizi giriş yapmadan 2 adımda iptal edebilirsiniz. Not: 90 Günlük Kariyer Sprinti (29 €) tek seferliktir ve otomatik yenilenmez."
              : locale === "en"
              ? "Cancel your Career OS Pro (12 €/month) subscription in 2 steps without logging in. Note: the 90-Day Career Sprint (29 €) is a one-time purchase and never auto-renews."
              : "Hier kannst du dein Career OS Pro Monatsabo (12 €/Monat) ohne Passwort in zwei klaren Schritten zum Laufzeitende kündigen. Hinweis: Der 90-Tage Karriere-Sprint (29 €) ist eine Einmalzahlung und endet ohnehin automatisch."}
          </p>
        </header>

        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.includes("@")) return;
              setStep(2);
            }}
            className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-5"
          >
            <div className="space-y-1.5">
              <label className="text-xs font-medium block">
                1. E-Mail-Adresse des Vertrags (Pflichtangabe)
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@beispiel.de"
                className="w-full h-10 px-3.5 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-sm focus:outline-none focus:border-[#141413]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium block">2. Betroffener Vertrag</label>
              <select
                value={planType}
                onChange={(e) => setPlanType(e.target.value)}
                className="w-full h-10 px-3 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-sm focus:outline-none focus:border-[#141413]"
              >
                <option value="pro_monthly">Career OS Pro — Monatsabonnement (12,00 € / Monat)</option>
                <option value="radar">Wöchentlicher E-Mail-Radar (kostenlos)</option>
                <option value="other">Sonstige Vereinbarung / Anfrage</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium block text-stone-500">
                Optionales Feedback / Hinweis
              </label>
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Optional (keine Angabe von Gründen erforderlich)"
                className="w-full h-10 px-3.5 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-sm focus:outline-none focus:border-[#141413]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-lg bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] text-sm font-medium hover:bg-[#D92D20] dark:hover:bg-[#D92D20] dark:hover:text-white transition-colors cursor-pointer"
            >
              Weiter zur Kündigungsbestätigung →
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="bg-white dark:bg-[#171715] border-2 border-[#141413] dark:border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#D92D20]">
                Bestätigungsseite gemäß § 312k Abs. 2 BGB
              </span>
              <h2 className="font-serif text-2xl">Angaben prüfen & verbindlich kündigen</h2>
            </div>

            <dl className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800 text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-stone-500">E-Mail-Adresse</dt>
                <dd className="font-mono">{email}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-stone-500">Vertragstyp</dt>
                <dd>{planType === "pro_monthly" ? "Career OS Pro (Monatsabo)" : planType}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-stone-500">Wirksamkeit</dt>
                <dd>Zum Ende des laufenden Abrechnungszeitraums (ordentlich)</dd>
              </div>
            </dl>

            {error && <p className="text-xs font-medium text-[#D92D20]">{error}</p>}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-3 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-medium cursor-pointer"
              >
                ← Angaben ändern
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={handleConfirmCancel}
                className="flex-1 py-3 px-5 rounded-lg bg-[#D92D20] hover:bg-[#B42318] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Jetzt kündigen</span>
              </button>
            </div>
          </div>
        )}

        {step === 3 && result && (
          <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <Check className="w-4 h-4" />
              <span>Eingangsbestätigung (§ 312k Abs. 4 BGB)</span>
            </div>
            <h2 className="font-serif text-2xl">Kündigung eingegangen & erfasst</h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {result.message}
            </p>
            <div className="rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-200 dark:border-stone-800 p-4 font-mono text-xs space-y-1">
              <p>Bestätigungs-ID: {result.confirmationCode}</p>
              <p>E-Mail: {email}</p>
              <p>Zeitstempel: {new Date(result.confirmedAt).toLocaleString("de-DE")}</p>
            </div>
            <div className="flex items-center justify-between pt-2 text-xs">
              <button
                type="button"
                onClick={() => window.print()}
                className="underline underline-offset-4 hover:text-[#D92D20] cursor-pointer"
              >
                Bestätigung als PDF speichern / drucken
              </button>
              <Link href="/hub" className="font-medium hover:text-[#D92D20]">
                Zurück zum Hub →
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
