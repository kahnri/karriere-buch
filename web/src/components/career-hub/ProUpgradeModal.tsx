"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Check, Loader2, ShieldCheck, X } from "lucide-react";
import type { HubLocale } from "@/data/ai_career_roles";
import { writeHubProState, type HubProState } from "@/lib/hubProClient";
import { trackFunnelEvent } from "@/lib/trackEvent";

interface ProUpgradeModalProps {
  open: boolean;
  onClose: () => void;
  locale: HubLocale;
  returnPath?: string;
  initialEmail?: string;
  triggerReason?: string;
  onUnlocked?: (state: HubProState) => void;
}

const COPY: Record<
  HubLocale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    sprintBadge: string;
    sprintTitle: string;
    sprintPrice: string;
    sprintCadence: string;
    sprintFeatures: string[];
    sprintCta: string;
    monthlyBadge: string;
    monthlyTitle: string;
    monthlyPrice: string;
    monthlyCadence: string;
    monthlyFeatures: string[];
    monthlyCta: string;
    emailPlaceholder: string;
    taxNote: string;
    restoreToggle: string;
    restoreBtn: string;
    restoringBtn: string;
    restoreSuccess: string;
    waitlistBtn: string;
    waitlistDone: string;
  }
> = {
  de: {
    eyebrow: "KARRIEREBUCH PRO · DACH",
    title: "Unbegrenzter KI-Bewerbungs- & Karriere-Hebel.",
    subtitle:
      "Die 50 Berufs-Reports und der Basis-Hub bleiben dauerhaft kostenlos. Mit Pro schaltest du unbegrenzte Stellenanzeigen-Matches, CV-PDF-Scans und verifizierte Dossiers frei.",
    sprintBadge: "BELIEBTESTE WAHL · KEIN ABO",
    sprintTitle: "90-Tage Karriere-Sprint",
    sprintPrice: "29 €",
    sprintCadence: "einmalig für 90 Tage · Karte, SEPA & Klarna",
    sprintFeatures: [
      "Unbegrenzte Stellenanzeigen-Matches (Text & PDF)",
      "Unbegrenzte eigene CV-PDF-Röntgen-Analysen",
      "Swiss PDF-Dossier inkl. Bewerbungs- & Gehaltshebel",
      "Verifiziertes PRO-Badge auf deinem /u/ Profil",
    ],
    sprintCta: "90-Tage-Sprint starten",
    monthlyBadge: "FLEXIBEL · MONATLICH",
    monthlyTitle: "Career OS Pro",
    monthlyPrice: "12 €",
    monthlyCadence: "pro Monat · jederzeit mit 1 Klick kündbar",
    monthlyFeatures: [
      "Alle Funktionen des 90-Tage-Sprints dauerhaft",
      "Laufende CV-Upgrades & Interview-Vorbereitung",
      "Inklusive aller Bologna- & ECTS-Pro-Werkzeuge",
      "Rechnung über Stripe Kundenportal abrufbar",
    ],
    monthlyCta: "Monats-Pass wählen",
    emailPlaceholder: "Optional: E-Mail für Beleg & Wiederherstellung",
    taxNote:
      "Tipp: In Deutschland i. d. R. als berufliche Weiterbildung / Bewerbungskosten (Werbungskosten) steuerlich absetzbar.",
    restoreToggle: "Bereits Pro gekauft? Mit E-Mail wiederherstellen",
    restoreBtn: "Zugang prüfen",
    restoringBtn: "Prüfe...",
    restoreSuccess: "Pro-Zugang erfolgreich wiederhergestellt.",
    waitlistBtn: "Für sofortige Pro-Freischaltung vormerken",
    waitlistDone: "Vorgemerkt – wir benachrichtigen dich sofort bei Aktivierung.",
  },
  en: {
    eyebrow: "KARRIEREBUCH PRO · DACH",
    title: "Unlimited AI Job-Match & Career Leverage.",
    subtitle:
      "All 50 role reports and the core Hub remain free forever. Upgrade to unlock unlimited job-posting matches, custom CV PDF X-Rays, and verified PDF dossiers.",
    sprintBadge: "MOST POPULAR · NO SUBSCRIPTION",
    sprintTitle: "90-Day Career Sprint",
    sprintPrice: "€29",
    sprintCadence: "one-time for 90 days · Card, SEPA & Klarna",
    sprintFeatures: [
      "Unlimited DACH Job Posting Matches (Text & PDF)",
      "Unlimited custom CV PDF X-Ray analyses",
      "Swiss PDF Dossier incl. salary & interview leverage",
      "Verified PRO badge on your public /u/ profile",
    ],
    sprintCta: "Start 90-Day Sprint",
    monthlyBadge: "FLEXIBLE · MONTHLY",
    monthlyTitle: "Career OS Pro",
    monthlyPrice: "€12",
    monthlyCadence: "per month · cancel anytime in 1 click",
    monthlyFeatures: [
      "Everything in the 90-Day Sprint continuously",
      "Ongoing CV bullet rewrites & interview prep",
      "Includes all Bologna & ECTS Pro study tools",
      "Invoices via Stripe Customer Portal",
    ],
    monthlyCta: "Choose Monthly Pro",
    emailPlaceholder: "Optional: email for receipt & cross-device restore",
    taxNote:
      "Note: Typically tax-deductible in Germany/DACH as career development costs (Werbungskosten).",
    restoreToggle: "Already upgraded? Restore access via email",
    restoreBtn: "Restore Pro",
    restoringBtn: "Checking...",
    restoreSuccess: "Pro access restored.",
    waitlistBtn: "Notify me as soon as checkout goes live",
    waitlistDone: "Saved — we will notify you first.",
  },
  tr: {
    eyebrow: "KARRIEREBUCH PRO · DACH",
    title: "Sınırsız AI İlan Eşleştirme & Kariyer Kaldıracı.",
    subtitle:
      "50 meslek raporu ve temel Hub kalıcı olarak ücretsizdir. Pro ile sınırsız iş ilanı eşleştirme, kişisel CV PDF analizi ve doğrulanmış PDF dosyalarını açarsın.",
    sprintBadge: "EN ÇOK TERCİH EDİLEN · ABONELİK YOK",
    sprintTitle: "90 Günlük Kariyer Sprinti",
    sprintPrice: "29 €",
    sprintCadence: "90 gün için tek ödeme · Kart, SEPA & Klarna",
    sprintFeatures: [
      "Sınırsız DACH iş ilanı AI eşleştirme (Metin & PDF)",
      "Sınırsız kişisel CV PDF X-Ray analizi",
      "Maaş pazarlığı & mülakat kozlu Swiss PDF Dosyası",
      "Açık /u/ profilinde doğrulanmış PRO rozeti",
    ],
    sprintCta: "90 Günlük Sprinti Başlat",
    monthlyBadge: "ESNEK · AYLIK",
    monthlyTitle: "Career OS Pro",
    monthlyPrice: "12 €",
    monthlyCadence: "aylık · istediğin an tek tıkla iptal",
    monthlyFeatures: [
      "90 Günlük Sprint'teki tüm özelliklere sürekli erişim",
      "Sınırsız CV madde güçlendirme & mülakat hazırlığı",
      "Tüm Bologna & ECTS Pro üniversite araçları dahil",
      "Stripe müşteri portalı üzerinden fatura erişimi",
    ],
    monthlyCta: "Aylık Pro Seç",
    emailPlaceholder: "İsteğe bağlı: Fatura ve erişim kurtarma için e-posta",
    taxNote:
      "Not: Almanya'da kariyer ve başvuru giderleri genellikle vergiden düşülebilir (Werbungskosten).",
    restoreToggle: "Zaten Pro musun? E-posta ile erişimi geri yükle",
    restoreBtn: "Erişimi Kontrol Et",
    restoringBtn: "Kontrol ediliyor...",
    restoreSuccess: "Pro erişimin başarıyla geri yüklendi.",
    waitlistBtn: "Ödeme açıldığında bana öncelikli haber ver",
    waitlistDone: "Kaydedildi — aktif olur olmaz bilgilendireceğiz.",
  },
};

export function ProUpgradeModal({
  open,
  onClose,
  locale,
  returnPath = "/hub",
  initialEmail = "",
  triggerReason,
  onUnlocked,
}: ProUpgradeModalProps) {
  const c = COPY[locale];
  const [email, setEmail] = useState(initialEmail);
  const [loadingTier, setLoadingTier] = useState<"sprint_90d" | "pro_monthly" | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [stripePending, setStripePending] = useState(false);
  const [waitlistSaved, setWaitlistSaved] = useState(false);

  const [showRestore, setShowRestore] = useState(false);
  const [restoreEmail, setRestoreEmail] = useState(initialEmail);
  const [restoring, setRestoring] = useState(false);
  const [restoreMsg, setRestoreMsg] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      trackFunnelEvent("pro_modal_open");
      if (initialEmail && !email) setEmail(initialEmail);
      if (initialEmail && !restoreEmail) setRestoreEmail(initialEmail);
    }
  }, [open, initialEmail, email, restoreEmail]);

  if (!open) return null;

  const startCheckout = async (tier: "sprint_90d" | "pro_monthly") => {
    setError(null);
    setStripePending(false);
    setLoadingTier(tier);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tier,
          email: email.trim() || undefined,
          locale,
          returnPath,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        url?: string;
        error?: string;
        code?: string;
      };

      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }

      if (data.code === "STRIPE_NOT_CONFIGURED") {
        setStripePending(true);
      }
      setError(data.error || "Checkout error");
    } catch {
      setError("Netzwerkfehler / Network error");
    } finally {
      setLoadingTier(null);
    }
  };

  const handleRestore = async (e: React.FormEvent) => {
    e.preventDefault();
    setRestoreMsg(null);
    setRestoring(true);
    try {
      const res = await fetch("/api/pro/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: restoreEmail.trim(), locale }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        found?: boolean;
        message?: string;
        error?: string;
        entitlement?: {
          tier: "pro_monthly" | "sprint_90d" | "pro";
          planName: string;
          email: string;
          sessionId?: string;
          expiresAt?: string | null;
        };
      };

      if (res.ok && data.found && data.entitlement) {
        const saved = writeHubProState({
          tier: data.entitlement.tier,
          planName: data.entitlement.planName,
          email: data.entitlement.email,
          sessionId: data.entitlement.sessionId,
          expiresAt: data.entitlement.expiresAt,
        });
        setRestoreMsg(c.restoreSuccess);
        onUnlocked?.(saved);
        window.setTimeout(() => onClose(), 900);
        return;
      }

      setRestoreMsg(data.message || data.error || "Not found");
    } catch {
      setRestoreMsg("Network error");
    } finally {
      setRestoring(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#FAF9F6] dark:bg-[#141413] border border-stone-200 dark:border-stone-800 rounded-xl overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[3px] bg-[#D92D20]" />

        <div className="p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D92D20] font-medium block">
                {c.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413] dark:text-white tracking-tight">
                {c.title}
              </h2>
              {triggerReason ? (
                <p className="text-xs sm:text-sm text-[#D92D20] font-medium">
                  {triggerReason}
                </p>
              ) : (
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-2xl">
                  {c.subtitle}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-1.5 rounded-lg border border-stone-200 dark:border-stone-800 text-stone-500 hover:text-[#141413] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Optional Email Input */}
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={c.emailPlaceholder}
              className="w-full h-10 px-3.5 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 text-xs sm:text-sm text-[#141413] dark:text-white placeholder:text-stone-400 focus:outline-none focus:border-[#141413]"
            />
          </div>

          {/* 2-Column Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Sprint 90d Card */}
            <div className="bg-white dark:bg-[#171715] border-2 border-[#141413] dark:border-stone-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <span className="inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] font-semibold">
                  {c.sprintBadge}
                </span>
                <div>
                  <h3 className="font-serif text-xl text-[#141413] dark:text-white">
                    {c.sprintTitle}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-mono text-3xl font-semibold text-[#141413] dark:text-white">
                      {c.sprintPrice}
                    </span>
                    <span className="text-xs text-stone-500">{c.sprintCadence}</span>
                  </div>
                </div>
                <ul className="space-y-2 pt-2 border-t border-stone-200 dark:border-stone-800">
                  {c.sprintFeatures.map((f, i) => (
                    <li
                      key={i}
                      className="text-xs text-stone-700 dark:text-stone-300 flex items-start gap-2"
                    >
                      <Check className="w-3.5 h-3.5 text-[#D92D20] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={loadingTier !== null}
                onClick={() => startCheckout("sprint_90d")}
                className="w-full py-2.5 px-4 rounded-lg bg-[#D92D20] hover:bg-[#B42318] disabled:opacity-60 text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {loadingTier === "sprint_90d" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
                <span>{c.sprintCta}</span>
              </button>
            </div>

            {/* Monthly Pro Card */}
            <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-stone-500">
                  {c.monthlyBadge}
                </span>
                <div>
                  <h3 className="font-serif text-xl text-[#141413] dark:text-white">
                    {c.monthlyTitle}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-mono text-3xl font-semibold text-[#141413] dark:text-white">
                      {c.monthlyPrice}
                    </span>
                    <span className="text-xs text-stone-500">{c.monthlyCadence}</span>
                  </div>
                </div>
                <ul className="space-y-2 pt-2 border-t border-stone-200 dark:border-stone-800">
                  {c.monthlyFeatures.map((f, i) => (
                    <li
                      key={i}
                      className="text-xs text-stone-700 dark:text-stone-300 flex items-start gap-2"
                    >
                      <Check className="w-3.5 h-3.5 text-stone-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={loadingTier !== null}
                onClick={() => startCheckout("pro_monthly")}
                className="w-full py-2.5 px-4 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] disabled:opacity-60 text-white dark:text-[#141413] dark:hover:text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {loadingTier === "pro_monthly" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
                <span>{c.monthlyCta}</span>
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171715] p-4 space-y-3 text-xs">
              <p className="text-[#D92D20] font-medium">{error}</p>
              {stripePending && !waitlistSaved && (
                <button
                  type="button"
                  onClick={async () => {
                    if (!email.includes("@")) return;
                    await fetch("/api/radar/subscribe", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        email: email.trim(),
                        roleSlug: "software-engineer",
                        locale,
                      }),
                    }).catch(() => {});
                    setWaitlistSaved(true);
                  }}
                  className="px-3.5 py-2 rounded-md bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] font-medium cursor-pointer"
                >
                  {c.waitlistBtn}
                </button>
              )}
              {waitlistSaved && (
                <p className="font-mono text-stone-600 dark:text-stone-300">
                  ✓ {c.waitlistDone}
                </p>
              )}
            </div>
          )}

          {/* Tax Note, Digital Content Withdrawal Consent & Restore Access */}
          <div className="pt-3 border-t border-stone-200 dark:border-stone-800 space-y-2 text-xs text-stone-500">
            <p className="text-[11px] leading-relaxed text-stone-500 dark:text-stone-400">
              {locale === "tr" ? (
                <>
                  Ödeme adımına geçerek dijital Pro özelliklerinin cayma süresi dolmadan hemen başlatılmasını kabul eder,{" "}
                  <a href="/agb" target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    Kullanım Şartları & Cayma Bilgilendirmesi
                  </a>{" "}
                  ile{" "}
                  <a href="/datenschutz" target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    Gizlilik Politikasını
                  </a>{" "}
                  onaylarsınız.
                </>
              ) : locale === "en" ? (
                <>
                  By continuing to checkout, you request immediate activation of digital Pro access prior to the end of the withdrawal period (§ 356(5) BGB) and acknowledge our{" "}
                  <a href="/agb" target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    Terms & Withdrawal Notice
                  </a>{" "}
                  and{" "}
                  <a href="/datenschutz" target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    Privacy Policy
                  </a>
                  .
                </>
              ) : (
                <>
                  Mit Weiterleitung zum Checkout verlangst du ausdrücklich die sofortige Freischaltung der digitalen Inhalte vor Ablauf der Widerrufsfrist (§ 356 Abs. 5 BGB) und nimmst{" "}
                  <a href="/agb" target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    AGB & Widerrufsbelehrung
                  </a>{" "}
                  sowie{" "}
                  <a href="/datenschutz" target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    Datenschutzerklärung
                  </a>{" "}
                  zur Kenntnis.
                </>
              )}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-stone-400" />
                <span>{c.taxNote}</span>
              </span>

              <button
                type="button"
                onClick={() => setShowRestore((p) => !p)}
                className="underline underline-offset-4 hover:text-[#141413] dark:hover:text-white shrink-0 cursor-pointer text-left"
              >
                {c.restoreToggle}
              </button>
            </div>
          </div>

          {showRestore && (
            <form
              onSubmit={handleRestore}
              className="flex flex-col sm:flex-row gap-2 pt-1"
            >
              <input
                type="email"
                required
                value={restoreEmail}
                onChange={(e) => setRestoreEmail(e.target.value)}
                placeholder="name@beispiel.de"
                className="flex-1 h-9 px-3 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 text-xs focus:outline-none focus:border-[#141413]"
              />
              <button
                type="submit"
                disabled={restoring}
                className="h-9 px-4 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-medium text-[#141413] dark:text-white hover:border-[#141413] cursor-pointer"
              >
                {restoring ? c.restoringBtn : c.restoreBtn}
              </button>
              {restoreMsg && (
                <span className="text-xs font-mono text-[#D92D20] self-center">
                  {restoreMsg}
                </span>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
