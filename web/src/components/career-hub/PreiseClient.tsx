"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, CreditCard, ShieldCheck } from "lucide-react";
import type { HubLocale } from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import { ProUpgradeModal } from "@/components/career-hub/ProUpgradeModal";
import {
  readHubProState,
  writeHubProState,
  type HubProState,
} from "@/lib/hubProClient";
import { readSavedLocale, writeSavedLocale } from "@/lib/localeStorage";

const COPY: Record<
  HubLocale,
  {
    eyebrow: string;
    h1Main: string;
    h1Italic: string;
    subtitle: string;
    activeProBanner: string;
    portalBtn: string;
    freeTitle: string;
    freePrice: string;
    freeSub: string;
    freeItems: string[];
    freeCta: string;
    sprintBadge: string;
    sprintTitle: string;
    sprintPrice: string;
    sprintSub: string;
    sprintItems: string[];
    sprintCta: string;
    proBadge: string;
    proTitle: string;
    proPrice: string;
    proSub: string;
    proItems: string[];
    proCta: string;
    faqHeading: string;
    faqs: Array<{ q: string; a: string }>;
  }
> = {
  de: {
    eyebrow: "PREISE & PLÄNE · DACH 2026",
    h1Main: "Kostenlos orientieren — ",
    h1Italic: "gezielt mit Pro bewerben.",
    subtitle:
      "Alle 50 DACH-Berufs-Reports, der 90-Tage-Hub und alle Studienrechner sind frei zugänglich. Pro schaltet unbegrenzte KI-Stellenabgleiche, CV-PDF-Scans und verifizierte Dossiers frei.",
    activeProBanner: "Dein Pro-Zugang ist aktiv",
    portalBtn: "Stripe Rechnungsportal",
    freeTitle: "Basis & Orientierung",
    freePrice: "0 €",
    freeSub: "dauerhaft kostenlos · ohne Anmeldung",
    freeItems: [
      "Alle 50 DACH-Berufe im Aufgaben-Röntgen",
      "90-Tage Skill-Roadmap & Wochen-Radar",
      "2 kostenlose Stellenanzeigen-Matches & CV-Scans",
      "Öffentliches /u/ Proof-of-Work Profil",
      "700 Studiengänge & ECTS-/BAföG-Rechner",
    ],
    freeCta: "Kostenlos im Hub starten",
    sprintBadge: "EMPFOHLEN · EINMALZAHLUNG",
    sprintTitle: "90-Tage Karriere-Sprint",
    sprintPrice: "29 €",
    sprintSub: "einmalig für 90 Tage · keine Abo-Verlängerung",
    sprintItems: [
      "Unbegrenzte Stellenanzeigen-Matches (Text & PDF)",
      "Unbegrenzte eigene CV-PDF-Analysen",
      "Swiss PDF-Dossier inkl. Gehalts- & Interview-Hebel",
      "Verifiziertes PRO-Badge auf deinem /u/ Profil",
      "Zahlung per Karte, SEPA-Lastschrift oder Klarna",
    ],
    sprintCta: "90-Tage-Sprint freischalten",
    proBadge: "MONATLICH KÜNDBAR",
    proTitle: "Career OS Pro",
    proPrice: "12 €",
    proSub: "pro Monat · jederzeit mit 1 Klick kündbar",
    proItems: [
      "Alles aus dem 90-Tage-Sprint dauerhaft inklusive",
      "Laufende CV-Stichpunkt-Optimierung & Interview-Prep",
      "Vollzugriff auf alle Bologna- & ECTS-Pro-Audits",
      "Rechnungen direkt im Stripe-Portal",
    ],
    proCta: "Career OS Pro abonnieren",
    faqHeading: "Häufige Fragen zu Pro & Abrechnung",
    faqs: [
      {
        q: "Verlängert sich der 90-Tage-Sprint automatisch?",
        a: "Nein. Der 90-Tage-Sprint (29 €) ist eine Einmalzahlung ohne Abonnement und endet nach 90 Tagen automatisch.",
      },
      {
        q: "Kann ich KarriereBuch Pro in der Steuererklärung absetzen?",
        a: "In Deutschland und Österreich können Ausgaben für Bewerbungstools und berufliche Weiterbildung in der Regel als Werbungskosten geltend gemacht werden. Einen ordentlichen Stripe-Beleg erhältst du direkt per E-Mail.",
      },
      {
        q: "Was passiert mit meinem öffentlichen /u/ Profil nach Ablauf?",
        a: "Dein veröffentlichtes Proof-of-Work Profil und alle erledigten Meilensteine bleiben dauerhaft online erreichbar.",
      },
    ],
  },
  en: {
    eyebrow: "PRICING & PLANS · DACH 2026",
    h1Main: "Explore for free — ",
    h1Italic: "land offers faster with Pro.",
    subtitle:
      "All 50 DACH role reports, the 90-Day Hub, and study calculators stay free. Upgrade to Pro when actively applying with unlimited job matches, CV PDF scans, and verified dossiers.",
    activeProBanner: "Your Pro access is active",
    portalBtn: "Stripe Billing Portal",
    freeTitle: "Core & Exploration",
    freePrice: "€0",
    freeSub: "free forever · no signup required",
    freeItems: [
      "All 50 DACH roles in the AI Task X-Ray",
      "90-Day Skill Roadmap & Weekly Radar",
      "2 free Job Ad Matches & custom CV scans",
      "Shareable /u/ Proof-of-Work public profile",
      "700 university programs & ECTS calculators",
    ],
    freeCta: "Open Free Hub",
    sprintBadge: "RECOMMENDED · ONE-TIME",
    sprintTitle: "90-Day Career Sprint",
    sprintPrice: "€29",
    sprintSub: "one-time for 90 days · zero auto-renewal",
    sprintItems: [
      "Unlimited DACH Job Posting Matches (Text & PDF)",
      "Unlimited custom CV PDF X-Ray analyses",
      "Swiss PDF Dossier incl. salary & interview prep",
      "Verified PRO badge on your /u/ public profile",
      "Pay via Card, SEPA Direct Debit, or Klarna",
    ],
    sprintCta: "Unlock 90-Day Sprint",
    proBadge: "CANCEL ANYTIME",
    proTitle: "Career OS Pro",
    proPrice: "€12",
    proSub: "per month · 1-click cancellation anytime",
    proItems: [
      "Everything in the 90-Day Sprint continuously",
      "Unlimited CV bullet rewrites & interview prep",
      "Full access to Bologna & ECTS Pro study audits",
      "Downloadable invoices via Stripe Portal",
    ],
    proCta: "Subscribe to Career OS Pro",
    faqHeading: "Pricing & Billing FAQ",
    faqs: [
      {
        q: "Does the 90-Day Career Sprint auto-renew?",
        a: "No. The €29 Sprint is a single one-time payment for 90 days of full Pro access and never renews automatically.",
      },
      {
        q: "Is KarriereBuch Pro tax-deductible in Germany?",
        a: "Job application and career development tools are generally deductible as Werbungskosten in Germany/Austria. Stripe issues an instant receipt by email.",
      },
      {
        q: "What happens to my public /u/ profile afterwards?",
        a: "Your published Proof-of-Work profile link and completed milestones remain live and accessible.",
      },
    ],
  },
  tr: {
    eyebrow: "FİYATLANDIRMA & PLANLAR · DACH 2026",
    h1Main: "Ücretsiz keşfet — ",
    h1Italic: "Pro ile başvurularında öne geç.",
    subtitle:
      "50 DACH meslek raporu, 90 Günlük Hub ve tüm üniversite hesaplayıcıları kalıcı olarak ücretsizdir. Aktif iş başvuru döneminde sınırsız ilan eşleştirme ve CV PDF analizi için Pro'ya geçebilirsin.",
    activeProBanner: "Pro erişimin aktif",
    portalBtn: "Stripe Fatura Portalı",
    freeTitle: "Temel & Keşif",
    freePrice: "0 €",
    freeSub: "kalıcı ücretsiz · üyelik gerekmez",
    freeItems: [
      "50 DACH mesleğinde görev bazlı AI analizi",
      "90 Günlük Yol Haritası & Haftalık Radar",
      "2 ücretsiz İş İlanı Eşleştirme & CV taraması",
      "Paylaşılabilir açık /u/ Proof-of-Work profili",
      "700 üniversite bölümü & ECTS/BAföG araçları",
    ],
    freeCta: "Ücretsiz Hub'ı Aç",
    sprintBadge: "ÖNERİLEN · TEK ÖDEME",
    sprintTitle: "90 Günlük Kariyer Sprinti",
    sprintPrice: "29 €",
    sprintSub: "90 gün için tek ödeme · otomatik yenileme yok",
    sprintItems: [
      "Sınırsız DACH İş İlanı AI Eşleştirme (Metin & PDF)",
      "Sınırsız kişisel CV PDF X-Ray analizi",
      "Maaş pazarlığı & mülakat kozlu Swiss PDF Dosyası",
      "Açık /u/ profilinde doğrulanmış PRO rozeti",
      "Kart, SEPA veya Klarna ile güvenli ödeme",
    ],
    sprintCta: "90 Günlük Sprinti Aç",
    proBadge: "İSTEDİĞİN AN İPTAL",
    proTitle: "Career OS Pro",
    proPrice: "12 €",
    proSub: "aylık · tek tıkla iptal edilebilir",
    proItems: [
      "90 Günlük Sprint'teki tüm özelliklere sürekli erişim",
      "Sınırsız CV madde güçlendirme & mülakat hazırlığı",
      "Tüm Bologna & ECTS Pro denetim araçları dahil",
      "Stripe portalı üzerinden anında fatura",
    ],
    proCta: "Career OS Pro'ya Geç",
    faqHeading: "Fiyatlandırma & Ödeme Sık Sorulan Sorular",
    faqs: [
      {
        q: "90 Günlük Kariyer Sprinti otomatik yenilenir mi?",
        a: "Hayır. 29 € tutarındaki Sprint tek seferlik bir ödemedir; 90 gün sonunda otomatik ücret çekilmez.",
      },
      {
        q: "Almanya'da vergiden düşülebilir mi?",
        a: "Almanya ve Avusturya'da iş başvurusu ve mesleki gelişim harcamaları genellikle Werbungskosten kapsamında vergiden düşülebilir.",
      },
      {
        q: "Süre bitince açık /u/ profilime ne olur?",
        a: "Yayınladığın Proof-of-Work profil bağlantın ve tamamladığın adımlar yayında kalmaya devam eder.",
      },
    ],
  },
};

export function PreiseClient() {
  const searchParams = useSearchParams();
  const [locale, setLocale] = useState<HubLocale>("de");
  const [proState, setProState] = useState<HubProState>({
    isPro: false,
    tier: "free",
    planName: "Free",
    updatedAt: "",
  });
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const savedLoc = readSavedLocale();
    if (savedLoc !== "de") setLocale(savedLoc);
    setProState(readHubProState());
  }, []);

  // Verify Stripe return if user checked out from /preise
  useEffect(() => {
    const upgrade = searchParams.get("upgrade");
    const sessionId = searchParams.get("session_id");
    if (upgrade === "success" && sessionId) {
      fetch(`/api/checkout/verify?session_id=${encodeURIComponent(sessionId)}`)
        .then((r) => r.json())
        .then((data) => {
          if (data?.ok && data?.paid) {
            const unlocked = writeHubProState({
              tier: data.tier || "pro",
              planName: data.planName || "KarriereBuch PRO",
              email: data.customerEmail,
              sessionId,
              expiresAt: data.expiresAt,
            });
            setProState(unlocked);
          }
        })
        .catch(() => {});
    }
  }, [searchParams]);

  const handleOpenPortal = async () => {
    try {
      const res = await fetch("/api/billing/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: proState.email,
          sessionId: proState.sessionId,
          returnPath: "/preise",
        }),
      });
      const data = await res.json();
      if (data?.ok && data?.url) {
        window.location.href = data.url;
      }
    } catch {
      // ignore
    }
  };

  const c = COPY[locale];

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <CareerHubNavbar
        locale={locale}
        onLocaleChange={(next) => {
          setLocale(next);
          writeSavedLocale(next);
        }}
        activePath="/preise"
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
        <header className="max-w-2xl space-y-4">
          <p className="text-xs font-mono uppercase tracking-wider text-[#D92D20]">
            {c.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight leading-[1.08] text-[#141413] dark:text-white">
            {c.h1Main}
            <span className="italic text-stone-500 dark:text-stone-400">
              {c.h1Italic}
            </span>
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            {c.subtitle}
          </p>
        </header>

        {proState.isPro && (
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171715] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#D92D20] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#141413] dark:text-white">
                  {c.activeProBanner} · {proState.planName}
                </p>
                {proState.email && (
                  <p className="text-xs font-mono text-stone-500">{proState.email}</p>
                )}
              </div>
            </div>
            {(proState.email || proState.sessionId) && (
              <button
                type="button"
                onClick={handleOpenPortal}
                className="px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-medium inline-flex items-center gap-1.5 hover:border-[#141413] cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>{c.portalBtn}</span>
              </button>
            )}
          </div>
        )}

        {/* 3-Column Swiss Editorial Pricing Comparison */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Free */}
          <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 block">
                FREE
              </span>
              <div>
                <h2 className="font-serif text-2xl text-[#141413] dark:text-white">
                  {c.freeTitle}
                </h2>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-semibold">
                    {c.freePrice}
                  </span>
                  <span className="text-xs text-stone-500">{c.freeSub}</span>
                </div>
              </div>
              <ul className="space-y-2.5 pt-3 border-t border-stone-200 dark:border-stone-800">
                {c.freeItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 flex items-start gap-2"
                  >
                    <Check className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/hub"
              className="w-full py-2.5 px-4 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-[#141413] text-xs sm:text-sm font-medium text-center transition-colors"
            >
              {c.freeCta}
            </Link>
          </div>

          {/* 90-Day Sprint */}
          <div className="bg-white dark:bg-[#171715] border-2 border-[#141413] dark:border-stone-100 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6 relative">
            <div className="space-y-4">
              <span className="inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#D92D20] text-white font-semibold">
                {c.sprintBadge}
              </span>
              <div>
                <h2 className="font-serif text-2xl text-[#141413] dark:text-white">
                  {c.sprintTitle}
                </h2>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-semibold">
                    {c.sprintPrice}
                  </span>
                  <span className="text-xs text-stone-500">{c.sprintSub}</span>
                </div>
              </div>
              <ul className="space-y-2.5 pt-3 border-t border-stone-200 dark:border-stone-800">
                {c.sprintItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm text-[#141413] dark:text-stone-200 flex items-start gap-2"
                  >
                    <Check className="w-4 h-4 text-[#D92D20] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="w-full py-3 px-4 rounded-lg bg-[#D92D20] hover:bg-[#B42318] text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>{c.sprintCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Career OS Pro Monthly */}
          <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 block">
                {c.proBadge}
              </span>
              <div>
                <h2 className="font-serif text-2xl text-[#141413] dark:text-white">
                  {c.proTitle}
                </h2>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-semibold">
                    {c.proPrice}
                  </span>
                  <span className="text-xs text-stone-500">{c.proSub}</span>
                </div>
              </div>
              <ul className="space-y-2.5 pt-3 border-t border-stone-200 dark:border-stone-800">
                {c.proItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 flex items-start gap-2"
                  >
                    <Check className="w-4 h-4 text-[#141413] dark:text-stone-200 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="w-full py-2.5 px-4 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>{c.proCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-3xl space-y-4 pt-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-stone-400">
            {c.faqHeading}
          </h2>
          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {c.faqs.map((faq, idx) => (
              <div key={idx} className="py-5 space-y-1.5">
                <h3 className="text-sm font-semibold text-[#141413] dark:text-white">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <ProUpgradeModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        locale={locale}
        returnPath="/preise"
        initialEmail={proState.email}
        onUnlocked={(unlocked) => setProState(unlocked)}
      />
    </div>
  );
}
