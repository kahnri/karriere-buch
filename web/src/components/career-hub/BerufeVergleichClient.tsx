"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeftRight, ArrowRight } from "lucide-react";
import {
  ALL_AI_CAREER_ROLES,
  HubLocale,
  pickText,
} from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import { RoleSearchCombobox } from "@/components/career-hub/RoleSearchCombobox";
import {
  calculateDachNetSalary,
  formatEuro,
  parseEuroString,
} from "@/lib/dachTaxCalculator";
import { getPrimaryJobTypeLabel } from "@/lib/jobTypeClassifier";
import { readSavedLocale, writeSavedLocale } from "@/lib/localeStorage";
import { localizeSalaryText } from "@/lib/roleLocalization";

const POPULAR_DUELS: Array<{ a: string; b: string }> = [
  { a: "software-engineer", b: "ai-engineer-llm" },
  { a: "maschinenbau-ingenieur", b: "wirtschaftsingenieur" },
  { a: "management-consultant", b: "wirtschaftspruefer-audit" },
  { a: "werkstudent-software-data", b: "werkstudent-bwl-marketing-finance" },
  { a: "rechtsanwalt-kanzlei", b: "datenschutz-ai-governance" },
  { a: "fachinformatiker-ihk", b: "devops-platform-engineer" },
];

export function BerufeVergleichClient() {
  const searchParams = useSearchParams();
  const paramA = searchParams.get("a") || "software-engineer";
  const paramB = searchParams.get("b") || "ai-engineer-llm";

  const [locale, setLocale] = useState<HubLocale>("de");
  const [slugA, setSlugA] = useState(
    ALL_AI_CAREER_ROLES.some((r) => r.slug === paramA) ? paramA : "software-engineer",
  );
  const [slugB, setSlugB] = useState(
    ALL_AI_CAREER_ROLES.some((r) => r.slug === paramB && r.slug !== paramA)
      ? paramB
      : "ai-engineer-llm",
  );

  useEffect(() => {
    const saved = readSavedLocale();
    if (saved !== "de") setLocale(saved);
  }, []);

  const handleLocaleChange = (next: HubLocale) => {
    setLocale(next);
    writeSavedLocale(next);
  };

  const roleA = useMemo(
    () => ALL_AI_CAREER_ROLES.find((r) => r.slug === slugA) || ALL_AI_CAREER_ROLES[0],
    [slugA],
  );
  const roleB = useMemo(
    () => ALL_AI_CAREER_ROLES.find((r) => r.slug === slugB) || ALL_AI_CAREER_ROLES[1],
    [slugB],
  );

  const netA = calculateDachNetSalary({
    grossAnnual: parseEuroString(roleA.dachSalaryAiReady),
    country: "DE",
    taxClass: 1,
    isWorkingStudent: roleA.slug.includes("werkstudent"),
  }).netMonthly;

  const netB = calculateDachNetSalary({
    grossAnnual: parseEuroString(roleB.dachSalaryAiReady),
    country: "DE",
    taxClass: 1,
    isWorkingStudent: roleB.slug.includes("werkstudent"),
  }).netMonthly;

  const hoursA = roleA.skillRoadmap.reduce((s, n) => s + n.estimatedHours, 0);
  const hoursB = roleB.skillRoadmap.reduce((s, n) => s + n.estimatedHours, 0);

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <CareerHubNavbar
        locale={locale}
        onLocaleChange={handleLocaleChange}
        activePath="/berufe"
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <header className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-stone-400">
            {locale === "tr"
              ? "100 DACH Mesleği · Birebir Kıyaslama"
              : locale === "en"
              ? "100 DACH Roles · Head-to-Head Comparison"
              : "100 DACH-Berufe · Direktvergleich 2026"}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.08]">
            {locale === "tr"
              ? "Hangi kariyer yolu AI çağında "
              : locale === "en"
              ? "Which career path holds stronger "
              : "Welcher Karrierepfad hat im KI-Zeitalter "}
            <span className="italic text-stone-500 dark:text-stone-400">
              {locale === "tr"
                ? "daha dayanıklı ve kazançlı?"
                : locale === "en"
                ? "leverage and pay?"
                : "den stärkeren Hebel?"}
            </span>
          </h1>
        </header>

        {/* Quick Preset Duels */}
        <div className="flex flex-wrap items-center gap-2">
          {POPULAR_DUELS.map((d) => {
            const r1 = ALL_AI_CAREER_ROLES.find((r) => r.slug === d.a);
            const r2 = ALL_AI_CAREER_ROLES.find((r) => r.slug === d.b);
            if (!r1 || !r2) return null;
            const active = slugA === d.a && slugB === d.b;
            return (
              <button
                key={`${d.a}-${d.b}`}
                type="button"
                onClick={() => {
                  setSlugA(d.a);
                  setSlugB(d.b);
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                  active
                    ? "bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] border-[#141413] dark:border-stone-100 font-medium"
                    : "bg-white dark:bg-[#171715] border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:border-stone-400"
                }`}
              >
                {r1.slug.split("-")[0]} vs. {r2.slug.split("-")[0]}
              </button>
            );
          })}
        </div>

        {/* Role Pickers */}
        <section className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
          <div className="md:col-span-5 space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
              Beruf A
            </span>
            <RoleSearchCombobox locale={locale} value={slugA} onChange={setSlugA} />
          </div>

          <div className="md:col-span-1 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setSlugA(slugB);
                setSlugB(slugA);
              }}
              title="Tauschen"
              className="w-9 h-9 rounded-full border border-stone-300 dark:border-stone-700 flex items-center justify-center hover:border-[#D92D20] cursor-pointer"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>

          <div className="md:col-span-5 space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
              Beruf B
            </span>
            <RoleSearchCombobox locale={locale} value={slugB} onChange={setSlugB} />
          </div>
        </section>

        {/* Side-by-Side Comparison Matrix */}
        <section className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl divide-y divide-stone-200 dark:divide-stone-800">
          {/* Titles */}
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-3 font-mono text-xs uppercase tracking-wider text-stone-400">
              {locale === "tr" ? "Kriter" : locale === "en" ? "Dimension" : "Kennzahl"}
            </div>
            <div className="md:col-span-4 space-y-1">
              <span className="font-mono text-[10px] uppercase text-stone-400 block">
                {getPrimaryJobTypeLabel(roleA, locale)}
              </span>
              <h2 className="font-serif text-xl">{pickText(roleA.title, locale)}</h2>
            </div>
            <div className="md:col-span-5 space-y-1">
              <span className="font-mono text-[10px] uppercase text-stone-400 block">
                {getPrimaryJobTypeLabel(roleB, locale)}
              </span>
              <h2 className="font-serif text-xl">{pickText(roleB.title, locale)}</h2>
            </div>
          </div>

          {/* Resilience */}
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-3 text-xs text-stone-500">
              {locale === "tr"
                ? "AI Dayanıklılık / Otomasyon Riski"
                : locale === "en"
                ? "AI Resilience / Exposure"
                : "KI-Resilienz / Automatisierung"}
            </div>
            <div className="md:col-span-4 font-mono text-sm">
              <strong className="text-lg">{100 - roleA.baseAutomationRisk}/100</strong>{" "}
              <span className="text-stone-400">({roleA.baseAutomationRisk}% KI)</span>
            </div>
            <div className="md:col-span-5 font-mono text-sm">
              <strong className="text-lg">{100 - roleB.baseAutomationRisk}/100</strong>{" "}
              <span className="text-stone-400">({roleB.baseAutomationRisk}% KI)</span>
            </div>
          </div>

          {/* Gross Salary */}
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-3 text-xs text-stone-500">
              {locale === "tr"
                ? "Yıllık Brüt (Bugün → AI-Ready)"
                : locale === "en"
                ? "Annual Gross (Now → AI-Ready)"
                : "Jahresbrutto (Heute → AI-Ready)"}
            </div>
            <div className="md:col-span-4 font-mono text-sm">
              <span className="text-stone-400">
                {localizeSalaryText(roleA.dachSalaryCurrent, locale)} →{" "}
              </span>
              <strong className="text-[#141413] dark:text-white">
                {localizeSalaryText(roleA.dachSalaryAiReady, locale)}
              </strong>{" "}
              <span className="text-[#D92D20]">{roleA.salaryUpliftPct}</span>
            </div>
            <div className="md:col-span-5 font-mono text-sm">
              <span className="text-stone-400">
                {localizeSalaryText(roleB.dachSalaryCurrent, locale)} →{" "}
              </span>
              <strong className="text-[#141413] dark:text-white">
                {localizeSalaryText(roleB.dachSalaryAiReady, locale)}
              </strong>{" "}
              <span className="text-[#D92D20]">{roleB.salaryUpliftPct}</span>
            </div>
          </div>

          {/* Monthly Net */}
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-3 text-xs text-stone-500">
              {locale === "tr"
                ? "Tahmini Aylık Net (DE Stkl. I)"
                : locale === "en"
                ? "Est. Monthly Net (DE Class I)"
                : "Monatliches Netto (DE Stkl. I)"}
            </div>
            <div className="md:col-span-4 font-mono text-sm font-semibold">
              ~{formatEuro(netA, locale)} / {locale === "tr" ? "ay" : locale === "en" ? "mo" : "Monat"}
            </div>
            <div className="md:col-span-5 font-mono text-sm font-semibold">
              ~{formatEuro(netB, locale)} / {locale === "tr" ? "ay" : locale === "en" ? "mo" : "Monat"}
            </div>
          </div>

          {/* Human Moat Tasks */}
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className="md:col-span-3 text-xs text-stone-500">
              {locale === "tr"
                ? "En Güçlü İnsan Kalesi (Moat)"
                : locale === "en"
                ? "Core Human Moat"
                : "Wichtigster Human Moat"}
            </div>
            <div className="md:col-span-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
              {pickText(
                roleA.tasks.find((t) => t.zone === "moat")?.label || roleA.tasks[0].label,
                locale,
              )}
            </div>
            <div className="md:col-span-5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
              {pickText(
                roleB.tasks.find((t) => t.zone === "moat")?.label || roleB.tasks[0].label,
                locale,
              )}
            </div>
          </div>

          {/* 90-Day Roadmap Effort & CTAs */}
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-3 text-xs text-stone-500">
              90-Tage-Praxisplan (~{hoursA}h vs. ~{hoursB}h)
            </div>
            <div className="md:col-span-4 flex flex-wrap gap-2">
              <Link
                href={`/berufe/${roleA.slug}`}
                className="px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-medium hover:border-[#141413]"
              >
                Report A
              </Link>
              <Link
                href={`/hub?role=${roleA.slug}`}
                className="px-3.5 py-2 rounded-lg bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] text-xs font-medium inline-flex items-center gap-1 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] dark:hover:text-white"
              >
                <span>Hub A</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="md:col-span-5 flex flex-wrap gap-2">
              <Link
                href={`/berufe/${roleB.slug}`}
                className="px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-medium hover:border-[#141413]"
              >
                Report B
              </Link>
              <Link
                href={`/hub?role=${roleB.slug}`}
                className="px-3.5 py-2 rounded-lg bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] text-xs font-medium inline-flex items-center gap-1 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] dark:hover:text-white"
              >
                <span>Hub B</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
