"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";
import { AiCareerRole, HubLocale, pickText } from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import {
  calculateDachNetSalary,
  formatEuro,
  parseEuroString,
} from "@/lib/dachTaxCalculator";
import { readSavedLocale, writeSavedLocale } from "@/lib/localeStorage";
import {
  localizeBadge,
  localizeRiskDrop,
  localizeSalaryText,
  localizeToolChip,
} from "@/lib/roleLocalization";

interface BerufDetailClientProps {
  role: AiCareerRole;
  relatedRoles: AiCareerRole[];
}

const COPY: Record<
  HubLocale,
  {
    allRoles: string;
    reportTag: string;
    inAiEra: string;
    resilienceBase: string;
    automatable: string;
    salaryAi: string;
    today: string;
    launchHub: string;
    weightTasks: string;
    secTasks: string;
    zoneAutomate: string;
    zoneAugment: string;
    zoneMoat: string;
    secRoadmap: string;
    checkInteractively: string;
    phase: string;
    outputLabel: string;
    secPivots: string;
    matchWord: string;
    secFaq: string;
    moreReports: string;
    hoursUnit: string;
  }
> = {
  de: {
    allRoles: "Alle Berufe",
    reportTag: "Report 2026",
    inAiEra: "im KI-Zeitalter",
    resilienceBase: "Resilienz-Basis",
    automatable: "Automatisierbar",
    salaryAi: "AI-Ready Gehalt",
    today: "heute",
    launchHub: "90-Tage-Plan im Hub starten",
    weightTasks: "Eigene Aufgaben gewichten →",
    secTasks: "01 · Aufgaben-Röntgen",
    zoneAutomate: "Automatisierung",
    zoneAugment: "KI-Hebel",
    zoneMoat: "Human Moat",
    secRoadmap: "02 · 90-Tage-Praxisplan",
    checkInteractively: "Interaktiv abhaken →",
    phase: "PHASE",
    outputLabel: "Ergebnis",
    secPivots: "03 · Stärkste Karriere-Pivots",
    matchWord: "Match",
    secFaq: "04 · Häufige Fragen",
    moreReports: "Weitere Reports",
    hoursUnit: "Std.",
  },
  en: {
    allRoles: "All Roles",
    reportTag: "2026 Report",
    inAiEra: "in the AI Era",
    resilienceBase: "Resilience Baseline",
    automatable: "Automatable",
    salaryAi: "AI-Ready Pay",
    today: "today",
    launchHub: "Start 90-Day Plan in Hub",
    weightTasks: "Weight your own tasks →",
    secTasks: "01 · Task X-Ray",
    zoneAutomate: "Automated",
    zoneAugment: "AI Leverage",
    zoneMoat: "Human Moat",
    secRoadmap: "02 · 90-Day Action Plan",
    checkInteractively: "Track in Hub →",
    phase: "PHASE",
    outputLabel: "Deliverable",
    secPivots: "03 · Strongest Career Pivots",
    matchWord: "Match",
    secFaq: "04 · Frequently Asked Questions (DACH)",
    moreReports: "More Role Reports",
    hoursUnit: "h",
  },
  tr: {
    allRoles: "Tüm Meslekler",
    reportTag: "2026 Raporu",
    inAiEra: "Yapay Zeka Çağında",
    resilienceBase: "Temel Dayanıklılık",
    automatable: "Otomasyon Payı",
    salaryAi: "AI-Ready Maaş",
    today: "bugün",
    launchHub: "90 Günlük Planı Hub'da Aç",
    weightTasks: "Kendi görevlerini hesapla →",
    secTasks: "01 · Görev Röntgeni",
    zoneAutomate: "Otomasyon",
    zoneAugment: "AI Kaldıracı",
    zoneMoat: "İnsan Kalesi",
    secRoadmap: "02 · 90 Günlük Uygulama Planı",
    checkInteractively: "Hub'da takip et →",
    phase: "FAZ",
    outputLabel: "Somut Çıktı",
    secPivots: "03 · En Güçlü Kariyer Geçişleri",
    matchWord: "Eşleşme",
    secFaq: "04 · Sık Sorulan Sorular (DACH / DE)",
    moreReports: "Diğer Meslek Raporları",
    hoursUnit: "saat",
  },
};

export function BerufDetailClient({ role, relatedRoles }: BerufDetailClientProps) {
  const [locale, setLocale] = useState<HubLocale>("de");
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    const saved = readSavedLocale();
    if (saved !== "de") {
      setLocale(saved);
    }
  }, []);

  const handleLocaleChange = (next: HubLocale) => {
    setLocale(next);
    writeSavedLocale(next);
  };

  const c = COPY[locale];
  const resilienceScore = 100 - role.baseAutomationRisk;
  const isStudentRole = role.slug.includes("werkstudent");
  const netCurrent = calculateDachNetSalary({
    grossAnnual: parseEuroString(role.dachSalaryCurrent),
    country: "DE",
    taxClass: 1,
    isWorkingStudent: isStudentRole,
  }).netMonthly;
  const netTarget = calculateDachNetSalary({
    grossAnnual: parseEuroString(role.dachSalaryAiReady),
    country: "DE",
    taxClass: 1,
    isWorkingStudent: isStudentRole,
  }).netMonthly;
  const netDelta = netTarget - netCurrent;

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <CareerHubNavbar
        locale={locale}
        onLocaleChange={handleLocaleChange}
        activePath="/berufe"
      />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between text-xs text-stone-500">
          <Link
            href="/berufe"
            className="inline-flex items-center gap-1.5 hover:text-[#141413] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{c.allRoles}</span>
          </Link>
          <span className="font-mono">
            {localizeBadge(role.badge, locale)} · {c.reportTag}
          </span>
        </div>

        {/* Editorial Article Header */}
        <header className="space-y-6">
          <div className="space-y-3">
            <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.08] text-[#141413] dark:text-white">
              {pickText(role.title, locale)}{" "}
              <span className="italic text-stone-500 dark:text-stone-400">
                {c.inAiEra}
              </span>
            </h1>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
              {pickText(role.shortSummary, locale)}
            </p>
          </div>

          {/* 3-Column Hairline Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800 py-5">
            <div className="pb-4 sm:pb-0 sm:pr-6">
              <span className="text-xs text-stone-500 block">{c.resilienceBase}</span>
              <span className="font-mono text-3xl font-semibold text-[#141413] dark:text-white">
                {resilienceScore}
                <span className="text-sm text-stone-400 font-normal">/100</span>
              </span>
            </div>
            <div className="py-4 sm:py-0 sm:px-6">
              <span className="text-xs text-stone-500 block">{c.automatable}</span>
              <span className="font-mono text-3xl font-semibold text-[#D92D20]">
                {role.baseAutomationRisk}%
              </span>
            </div>
            <div className="pt-4 sm:pt-0 sm:pl-6">
              <span className="text-xs text-stone-500 block">
                {c.salaryAi} ({role.salaryUpliftPct})
              </span>
              <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#141413] dark:text-white block">
                {localizeSalaryText(role.dachSalaryAiReady, locale)}
              </span>
              <span className="text-[11px] font-mono text-stone-400">
                {c.today}: {localizeSalaryText(role.dachSalaryCurrent, locale)}
              </span>
            </div>
          </div>

          {/* Monthly Net Take-Home Strip (DE Stkl. I) */}
          <div className="rounded-xl bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="font-mono text-stone-600 dark:text-stone-300">
              {locale === "tr"
                ? `Aylık Net (DE Stkl. I): ~${formatEuro(netCurrent, locale)} → AI-Ready ~${formatEuro(netTarget, locale)}`
                : locale === "en"
                ? `Est. Monthly Net (DE Class I): ~${formatEuro(netCurrent, locale)} → AI-Ready ~${formatEuro(netTarget, locale)}`
                : `Monatliches Netto (DE Stkl. I): ~${formatEuro(netCurrent, locale)} → AI-Ready ~${formatEuro(netTarget, locale)}`}{" "}
              <strong className="text-[#D92D20]">
                ({netDelta >= 0 ? "+" : ""}
                {formatEuro(netDelta, locale)}/{locale === "tr" ? "ay" : locale === "en" ? "mo" : "Monat"})
              </strong>
            </span>
            <Link
              href={`/brutto-netto?role=${role.slug}`}
              className="font-mono text-[#141413] dark:text-white underline underline-offset-4 hover:text-[#D92D20] shrink-0"
            >
              {locale === "tr"
                ? "Vergi sınıfı / AT / CH hesapla →"
                : locale === "en"
                ? "Adjust tax class / AT / CH →"
                : "Steuerklasse / AT / CH berechnen →"}
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <Link
              href={`/hub?role=${role.slug}`}
              className="px-5 py-2.5 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white font-medium inline-flex items-center gap-2 transition-colors"
            >
              <span>{c.launchHub}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/hub?role=${role.slug}&tab=matcher`}
              className="px-4 py-2.5 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-[#141413] text-xs sm:text-sm font-medium text-[#141413] dark:text-stone-100 transition-colors"
            >
              {locale === "tr"
                ? "İş İlanıyla Eşleştir"
                : locale === "en"
                ? "Match Job Posting"
                : "Stellenanzeige abgleichen"}
            </Link>
            <Link
              href={`/berufe-vergleich?a=${role.slug}&b=${relatedRoles[0]?.slug || "software-engineer"}`}
              className="text-xs sm:text-sm font-medium text-stone-600 dark:text-stone-300 hover:text-[#D92D20] transition-colors"
            >
              {locale === "tr"
                ? "Meslek Kıyasla →"
                : locale === "en"
                ? "Compare Role →"
                : "Beruf vergleichen →"}
            </Link>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(window.location.href);
                  setCopiedUrl(true);
                  window.setTimeout(() => setCopiedUrl(false), 1800);
                } catch {
                  // ignore
                }
              }}
              className="ml-auto font-mono text-xs text-stone-500 hover:text-[#141413] dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
            >
              {copiedUrl ? (
                <Check className="w-3.5 h-3.5 text-[#D92D20]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>
                {copiedUrl
                  ? locale === "tr"
                    ? "Kopyalandı"
                    : locale === "en"
                    ? "Copied"
                    : "Kopiert"
                  : locale === "tr"
                  ? "Link"
                  : "Share"}
              </span>
            </button>
          </div>
        </header>

        {/* Task Breakdown Table */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-stone-400">
            {c.secTasks}
          </h2>
          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {role.tasks.map((task) => {
              const zoneText =
                task.zone === "automate"
                  ? c.zoneAutomate
                  : task.zone === "augment"
                  ? c.zoneAugment
                  : c.zoneMoat;
              return (
                <div
                  key={task.id}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                >
                  <div className="sm:col-span-8 space-y-1">
                    <h3 className="text-sm font-medium text-[#141413] dark:text-white">
                      {pickText(task.label, locale)}
                    </h3>
                    <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                      {pickText(task.tacticalMove, locale)}
                    </p>
                  </div>
                  <div className="sm:col-span-4 sm:text-right font-mono space-y-1">
                    <span
                      className={`text-xs block font-medium ${
                        task.zone === "automate"
                          ? "text-[#D92D20]"
                          : "text-[#141413] dark:text-stone-200"
                      }`}
                    >
                      {zoneText} · {task.automationPct}%
                    </span>
                    <span className="text-[11px] text-stone-400 block">
                      {task.aiTools.map((t) => localizeToolChip(t, locale)).join(" · ")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 90-Day Roadmap List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-stone-400">
              {c.secRoadmap}
            </h2>
            <Link
              href={`/hub?role=${role.slug}`}
              className="text-xs font-medium text-[#D92D20] hover:underline"
            >
              {c.checkInteractively}
            </Link>
          </div>
          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {role.skillRoadmap.map((node, idx) => (
              <div key={node.id} className="py-5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-stone-400">
                  <span>
                    0{idx + 1} · {c.phase} {node.phase} ·{" "}
                    {pickText(node.impactLabel, locale)}
                  </span>
                  <span>
                    ~{node.estimatedHours} {c.hoursUnit}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[#141413] dark:text-white">
                  {pickText(node.title, locale)}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {pickText(node.microMission, locale)}
                </p>
                <p className="text-xs font-mono text-stone-500 pt-1">
                  {c.outputLabel}: {pickText(node.proofOfWorkArtifact, locale)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pivots */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-stone-400">
            {c.secPivots}
          </h2>
          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {role.pivotPaths.map((pivot) => (
              <div
                key={pivot.targetRole.de}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-[#141413] dark:text-white">
                    {pickText(pivot.targetRole, locale)}
                  </h3>
                  <p className="text-xs font-mono text-stone-400">
                    {pivot.missingSkills.map((s) => localizeToolChip(s, locale)).join(" · ")}
                  </p>
                </div>
                <div className="sm:text-right font-mono text-xs shrink-0 space-y-0.5">
                  <span className="block font-medium text-[#141413] dark:text-white">
                    {localizeSalaryText(pivot.salaryDelta, locale)}
                  </span>
                  <span className="block text-stone-400">
                    {pivot.overlapPct}% {c.matchWord} · {pickText(pivot.timeframe, locale)} ·{" "}
                    {localizeRiskDrop(pivot.riskDrop, locale)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-stone-400">
            {c.secFaq}
          </h2>
          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {role.faqs.map((faq) => (
              <div key={faq.question} className="py-5 space-y-1.5">
                <h3 className="text-sm font-semibold text-[#141413] dark:text-white">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Roles */}
        <section className="pt-4 space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
            {c.moreReports}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {relatedRoles.map((r) => (
              <Link
                key={r.slug}
                href={`/berufe/${r.slug}`}
                className="text-stone-600 dark:text-stone-300 hover:text-[#D92D20] underline underline-offset-4 transition-colors"
              >
                {pickText(r.title, locale)}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
