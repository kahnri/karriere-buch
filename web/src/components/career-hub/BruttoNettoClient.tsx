"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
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
  type DachCountry,
  type GermanTaxClass,
} from "@/lib/dachTaxCalculator";
import { readSavedLocale, writeSavedLocale } from "@/lib/localeStorage";

const COPY: Record<
  HubLocale,
  {
    eyebrow: string;
    h1Main: string;
    h1Italic: string;
    lead: string;
    rolePresetLabel: string;
    countryLabel: string;
    taxClassLabel: string;
    grossNowLabel: string;
    grossTargetLabel: string;
    churchLabel: string;
    studentLabel: string;
    netNowTitle: string;
    netTargetTitle: string;
    upliftTitle: string;
    perMonth: string;
    perYear: string;
    taxRow: string;
    socialRow: string;
    deductionRow: string;
    hubCta: string;
    compareCta: string;
    note: string;
  }
> = {
  de: {
    eyebrow: "DACH Gehalts- & Steuer-Simulator 2026",
    h1Main: "Was bleibt vom AI-Gehaltssprung ",
    h1Italic: "wirklich netto übrig?",
    lead: "Wähle einen der 100 DACH-Berufe oder gib dein Wunsch-Bruttogehalt ein. Vergleiche sofort dein monatliches Nettogehalt heute vs. AI-Ready in Deutschland (Steuerklasse I–V & Werkstudent), Österreich (14 Gehälter) und der Schweiz.",
    rolePresetLabel: "Berufs-Benchmark übernehmen",
    countryLabel: "Land",
    taxClassLabel: "Steuerklasse (DE)",
    grossNowLabel: "Aktuelles Jahresbrutto (€)",
    grossTargetLabel: "AI-Ready Zielbrutto (€)",
    churchLabel: "Kirchensteuer (DE)",
    studentLabel: "Werkstudenten-Privileg (20h)",
    netNowTitle: "Netto heute (Monat)",
    netTargetTitle: "AI-Ready Netto (Monat)",
    upliftTitle: "Mehr Netto jeden Monat",
    perMonth: "/ Monat",
    perYear: "/ Jahr netto",
    taxRow: "Einkommen-/Lohnsteuer (Jahr)",
    socialRow: "Sozialabgaben KV/PV/RV/AV (Jahr)",
    deductionRow: "Effektive Abzüge gesamt",
    hubCta: "90-Tage-Plan für dieses Zielgehalt öffnen",
    compareCta: "Mit anderem Beruf vergleichen →",
    note: "Richtwert-Berechnung auf Basis der DACH-Tarif- und Beitragsbemessungsgrenzen 2026 (ohne Gewähr, ersetzt keine Steuerberatung).",
  },
  en: {
    eyebrow: "2026 DACH Net Pay & AI Uplift Calculator",
    h1Main: "What does your AI salary jump ",
    h1Italic: "actually pay net per month?",
    lead: "Pick any of the 100 DACH roles or enter custom gross figures. Compare monthly take-home pay today vs. AI-Ready across Germany (Tax Classes I–V & Working Student), Austria (14 salaries), and Switzerland.",
    rolePresetLabel: "Load benchmark from role",
    countryLabel: "Country",
    taxClassLabel: "Tax Class (DE)",
    grossNowLabel: "Current Annual Gross (€)",
    grossTargetLabel: "AI-Ready Target Gross (€)",
    churchLabel: "Church tax (DE)",
    studentLabel: "Working student 20h rule",
    netNowTitle: "Take-Home Today (Month)",
    netTargetTitle: "AI-Ready Take-Home (Month)",
    upliftTitle: "Extra Monthly Net Pay",
    perMonth: "/ month",
    perYear: "/ year net",
    taxRow: "Income / Wage Tax (Annual)",
    socialRow: "Social Security Contributions (Annual)",
    deductionRow: "Effective Total Deductions",
    hubCta: "Open 90-Day Plan for this target pay",
    compareCta: "Compare with another role →",
    note: "Indicative 2026 DACH statutory tax and social contribution estimate for orientation (non-binding, not tax advice).",
  },
  tr: {
    eyebrow: "DACH Brüt-Net & AI Maaş Farkı Hesaplayıcı 2026",
    h1Main: "AI maaş artışından eline ayda ",
    h1Italic: "gerçekte ne kadar net geçer?",
    lead: "100 DACH mesleğinden birini seç veya kendi brüt maaşını gir. Almanya (Vergi Sınıfı I–V ve Werkstudent), Avusturya (14 maaş) ve İsviçre için bugünkü ve AI-Ready aylık net kazancını anında karşılaştır.",
    rolePresetLabel: "Meslek maaş verisini yükle",
    countryLabel: "Ülke",
    taxClassLabel: "Vergi Sınıfı (Steuerklasse)",
    grossNowLabel: "Mevcut Yıllık Brüt (€)",
    grossTargetLabel: "AI-Ready Hedef Brüt (€)",
    churchLabel: "Kilise vergisi (DE)",
    studentLabel: "Werkstudent (20 saat) muafiyeti",
    netNowTitle: "Bugünkü Aylık Net",
    netTargetTitle: "AI-Ready Aylık Net",
    upliftTitle: "Her Ay Ekstra Net Kazanç",
    perMonth: "/ ay",
    perYear: "/ yıl net fark",
    taxRow: "Gelir / Maaş Vergisi (Yıllık)",
    socialRow: "Sosyal Güvenlik Kesintileri (Yıllık)",
    deductionRow: "Toplam Efektif Kesinti Oranı",
    hubCta: "Bu hedef maaş için 90 Günlük Planı aç",
    compareCta: "Başka bir meslekle kıyasla →",
    note: "2026 DACH vergi dilimleri ve sosyal güvenlik tavanlarına dayalı tahmini hesaplamadır (bağlayıcı mali müşavirlik değildir).",
  },
};

export function BruttoNettoClient() {
  const searchParams = useSearchParams();
  const initialRoleSlug = searchParams.get("role") || "software-engineer";
  const initialRole =
    ALL_AI_CAREER_ROLES.find((r) => r.slug === initialRoleSlug) ||
    ALL_AI_CAREER_ROLES[0];

  const [locale, setLocale] = useState<HubLocale>("de");
  const [roleSlug, setRoleSlug] = useState(initialRole.slug);
  const [country, setCountry] = useState<DachCountry>("DE");
  const [taxClass, setTaxClass] = useState<GermanTaxClass>(1);
  const [churchTax, setChurchTax] = useState(false);
  const [isWorkingStudent, setIsWorkingStudent] = useState(
    initialRole.slug.includes("werkstudent"),
  );
  const [grossNow, setGrossNow] = useState<number>(() =>
    parseEuroString(initialRole.dachSalaryCurrent),
  );
  const [grossTarget, setGrossTarget] = useState<number>(() =>
    parseEuroString(initialRole.dachSalaryAiReady),
  );

  useEffect(() => {
    const saved = readSavedLocale();
    if (saved !== "de") setLocale(saved);
  }, []);

  const handleLocaleChange = (next: HubLocale) => {
    setLocale(next);
    writeSavedLocale(next);
  };

  const handleRoleSelect = (slug: string) => {
    setRoleSlug(slug);
    const found = ALL_AI_CAREER_ROLES.find((r) => r.slug === slug);
    if (found) {
      setGrossNow(parseEuroString(found.dachSalaryCurrent));
      setGrossTarget(parseEuroString(found.dachSalaryAiReady));
      setIsWorkingStudent(found.slug.includes("werkstudent"));
    }
  };

  const c = COPY[locale];
  const selectedRole =
    ALL_AI_CAREER_ROLES.find((r) => r.slug === roleSlug) || ALL_AI_CAREER_ROLES[0];

  const nowCalc = useMemo(
    () =>
      calculateDachNetSalary({
        grossAnnual: grossNow,
        country,
        taxClass,
        churchTax,
        isWorkingStudent,
      }),
    [grossNow, country, taxClass, churchTax, isWorkingStudent],
  );

  const targetCalc = useMemo(
    () =>
      calculateDachNetSalary({
        grossAnnual: grossTarget,
        country,
        taxClass,
        churchTax,
        isWorkingStudent,
      }),
    [grossTarget, country, taxClass, churchTax, isWorkingStudent],
  );

  const monthlyNetDelta = targetCalc.netMonthly - nowCalc.netMonthly;
  const annualNetDelta = targetCalc.netAnnual - nowCalc.netAnnual;

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <CareerHubNavbar locale={locale} onLocaleChange={handleLocaleChange} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <header className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-stone-400">
            {c.eyebrow}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.08]">
            {c.h1Main}
            <span className="italic text-stone-500 dark:text-stone-400">
              {c.h1Italic}
            </span>
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            {c.lead}
          </p>
        </header>

        {/* Controls Sheet */}
        <section className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
            <div className="md:col-span-5 space-y-1.5">
              <label className="text-xs font-medium text-stone-600 dark:text-stone-300 block">
                {c.rolePresetLabel}
              </label>
              <RoleSearchCombobox
                locale={locale}
                value={roleSlug}
                onChange={handleRoleSelect}
              />
            </div>

            <div className="md:col-span-4 space-y-1.5">
              <label className="text-xs font-medium text-stone-600 dark:text-stone-300 block">
                {c.countryLabel}
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(["DE", "AT", "CH"] as DachCountry[]).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setCountry(cnt)}
                    className={`h-10 rounded-lg border text-xs font-mono transition-colors cursor-pointer ${
                      country === cnt
                        ? "bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] border-[#141413] dark:border-stone-100 font-semibold"
                        : "border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-300"
                    }`}
                  >
                    {cnt === "DE" ? "🇩🇪 DE" : cnt === "AT" ? "🇦🇹 AT (14×)" : "🇨🇭 CH"}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-medium text-stone-600 dark:text-stone-300 block">
                {c.taxClassLabel}
              </label>
              <select
                disabled={country !== "DE"}
                value={taxClass}
                onChange={(e) => setTaxClass(Number(e.target.value) as GermanTaxClass)}
                className="w-full h-10 px-3 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-xs font-mono disabled:opacity-40"
              >
                <option value={1}>Steuerklasse I (Ledig)</option>
                <option value={2}>Steuerklasse II (Alleinerz.)</option>
                <option value={3}>Steuerklasse III (Verh. höher)</option>
                <option value={4}>Steuerklasse IV (Verh. gleich)</option>
                <option value={5}>Steuerklasse V (Verh. Partner III)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-stone-200 dark:border-stone-800">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-medium">{c.grossNowLabel}</label>
                <span className="font-mono font-semibold">
                  {formatEuro(grossNow, locale)}
                </span>
              </div>
              <input
                type="range"
                min={12000}
                max={180000}
                step={1000}
                value={grossNow}
                onChange={(e) => setGrossNow(Number(e.target.value))}
                className="w-full accent-[#141413]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-medium text-[#D92D20]">
                  {c.grossTargetLabel}
                </label>
                <span className="font-mono font-semibold text-[#D92D20]">
                  {formatEuro(grossTarget, locale)}
                </span>
              </div>
              <input
                type="range"
                min={12000}
                max={220000}
                step={1000}
                value={grossTarget}
                onChange={(e) => setGrossTarget(Number(e.target.value))}
                className="w-full accent-[#D92D20]"
              />
            </div>
          </div>

          {country === "DE" && (
            <div className="flex flex-wrap items-center gap-6 text-xs text-stone-600 dark:text-stone-300">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={churchTax}
                  onChange={(e) => setChurchTax(e.target.checked)}
                  className="accent-[#141413]"
                />
                <span>{c.churchLabel}</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isWorkingStudent}
                  onChange={(e) => setIsWorkingStudent(e.target.checked)}
                  className="accent-[#141413]"
                />
                <span>{c.studentLabel}</span>
              </label>
            </div>
          )}
        </section>

        {/* 3-Column Net Pay Comparison */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 block">
              {c.netNowTitle}
            </span>
            <p className="font-mono text-3xl font-semibold">
              {formatEuro(nowCalc.netMonthly, locale)}
            </p>
            <p className="font-mono text-xs text-stone-500">
              {formatEuro(nowCalc.netAnnual, locale)} {c.perYear}
            </p>
          </div>

          <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 block">
              {c.netTargetTitle}
            </span>
            <p className="font-mono text-3xl font-semibold text-[#141413] dark:text-white">
              {formatEuro(targetCalc.netMonthly, locale)}
            </p>
            <p className="font-mono text-xs text-stone-500">
              {formatEuro(targetCalc.netAnnual, locale)} {c.perYear}
            </p>
          </div>

          <div className="bg-white dark:bg-[#171715] border-2 border-[#141413] dark:border-stone-200 rounded-xl p-6 space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#D92D20] block">
              {c.upliftTitle}
            </span>
            <p className="font-mono text-3xl font-semibold text-[#D92D20]">
              {monthlyNetDelta >= 0 ? "+" : ""}
              {formatEuro(monthlyNetDelta, locale)}
            </p>
            <p className="font-mono text-xs text-stone-500">
              {annualNetDelta >= 0 ? "+" : ""}
              {formatEuro(annualNetDelta, locale)} {c.perYear}
            </p>
          </div>
        </section>

        {/* Detailed Deduction Table */}
        <section className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-stone-200 dark:border-stone-800">
            <h2 className="font-serif text-xl">
              {pickText(selectedRole.title, locale)}
            </h2>
            <span className="font-mono text-xs text-stone-400">{country} · 2026</span>
          </div>

          <div className="divide-y divide-stone-200 dark:divide-stone-800 text-xs sm:text-sm">
            <div className="py-3 grid grid-cols-3 gap-2">
              <span className="text-stone-500">{c.taxRow}</span>
              <span className="font-mono text-right">
                {formatEuro(nowCalc.incomeTaxAnnual, locale)}
              </span>
              <span className="font-mono text-right font-medium">
                {formatEuro(targetCalc.incomeTaxAnnual, locale)}
              </span>
            </div>
            <div className="py-3 grid grid-cols-3 gap-2">
              <span className="text-stone-500">{c.socialRow}</span>
              <span className="font-mono text-right">
                {formatEuro(nowCalc.socialSecurityAnnual, locale)}
              </span>
              <span className="font-mono text-right font-medium">
                {formatEuro(targetCalc.socialSecurityAnnual, locale)}
              </span>
            </div>
            <div className="py-3 grid grid-cols-3 gap-2">
              <span className="text-stone-500">{c.deductionRow}</span>
              <span className="font-mono text-right">
                {nowCalc.effectiveDeductionPct}%
              </span>
              <span className="font-mono text-right font-medium">
                {targetCalc.effectiveDeductionPct}%
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              href={`/hub?role=${selectedRole.slug}`}
              className="px-5 py-2.5 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>{c.hubCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href={`/berufe-vergleich?a=${selectedRole.slug}`}
              className="text-xs sm:text-sm font-medium text-stone-600 dark:text-stone-300 hover:text-[#D92D20]"
            >
              {c.compareCta}
            </Link>
          </div>
        </section>

        <p className="text-[11px] font-mono text-stone-400">{c.note}</p>
      </main>
    </div>
  );
}
