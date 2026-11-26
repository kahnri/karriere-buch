"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ALL_AI_CAREER_ROLES,
  HubLocale,
  pickText,
} from "@/data/ai_career_roles";
import { DACH_CITIES } from "@/data/dachCities";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import { RoleSearchCombobox } from "@/components/career-hub/RoleSearchCombobox";
import {
  calculateDachNetSalary,
  formatEuro,
  parseEuroString,
} from "@/lib/dachTaxCalculator";
import { readSavedLocale, writeSavedLocale } from "@/lib/localeStorage";

export function StaedteClient() {
  const [locale, setLocale] = useState<HubLocale>("de");
  const [roleSlug, setRoleSlug] = useState("software-engineer");

  useEffect(() => {
    const saved = readSavedLocale();
    if (saved !== "de") setLocale(saved);
  }, []);

  const handleLocaleChange = (next: HubLocale) => {
    setLocale(next);
    writeSavedLocale(next);
  };

  const role =
    ALL_AI_CAREER_ROLES.find((r) => r.slug === roleSlug) || ALL_AI_CAREER_ROLES[0];
  const baseAiGross = parseEuroString(role.dachSalaryAiReady);
  const isStudent = role.slug.includes("werkstudent");

  const rows = DACH_CITIES.map((city) => {
    const localGross = Math.round((baseAiGross * city.salaryFactor) / 500) * 500;
    const net = calculateDachNetSalary({
      grossAnnual: localGross,
      country: city.country,
      taxClass: 1,
      isWorkingStudent: isStudent,
    });
    const totalCosts = city.rentWarmMonthly + city.livingOtherMonthly;
    const monthlySurplus = net.netMonthly - totalCosts;
    return { city, localGross, netMonthly: net.netMonthly, totalCosts, monthlySurplus };
  }).sort((a, b) => b.monthlySurplus - a.monthlySurplus);

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <CareerHubNavbar locale={locale} onLocaleChange={handleLocaleChange} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <header className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-stone-400">
            {locale === "tr"
              ? "DACH 20 Şehir · Kira Sonrası Net Alım Gücü 2026"
              : locale === "en"
              ? "20 DACH Cities · Post-Rent Net Purchasing Power 2026"
              : "20 DACH-Städte · Reale Netto-Kaufkraft nach Miete 2026"}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.08]">
            {locale === "tr"
              ? "Yüksek brüt maaş mı, yoksa "
              : locale === "en"
              ? "High gross pay — or higher "
              : "Hohes Bruttogehalt — oder "}
            <span className="italic text-stone-500 dark:text-stone-400">
              {locale === "tr"
                ? "ay sonunda elde kalan net birikim mi?"
                : locale === "en"
                ? "monthly net savings?"
                : "mehr echtes Netto nach Miete?"}
            </span>
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            {locale === "tr"
              ? "Mesleğini seç: Almanya, Avusturya ve İsviçre'deki 20 kariyer şehrinde yerel maaş çarpanı, vergi sonrası aylık net gelir ve 1+1 kira + yaşam giderleri düşüldükten sonra cebinde kalan gerçek tutarı sırala."
              : locale === "en"
              ? "Select your role to rank 20 career hubs across Germany, Austria, and Switzerland by local AI-Ready pay, net take-home, 1-bedroom rent, and real monthly surplus."
              : "Wähle deinen Beruf und vergleiche 20 Wirtschaftsstandorte in Deutschland, Österreich und der Schweiz nach lokalem Gehalt, Netto, Warmmiete und monatlichem Sparpotenzial."}
          </p>
        </header>

        <div className="max-w-md space-y-1.5">
          <label className="text-xs font-mono uppercase tracking-wider text-stone-400 block">
            {locale === "tr" ? "Meslek Seç:" : locale === "en" ? "Target Role:" : "Ziel-Beruf:"}
          </label>
          <RoleSearchCombobox locale={locale} value={roleSlug} onChange={setRoleSlug} />
        </div>

        <section className="border-y border-stone-200 dark:border-stone-800 divide-y divide-stone-200 dark:divide-stone-800">
          <div className="hidden md:grid md:grid-cols-12 py-3 text-[11px] font-mono uppercase tracking-wider text-stone-400">
            <span className="col-span-3">
              {locale === "tr" ? "Şehir" : locale === "en" ? "City" : "Stadt"}
            </span>
            <span className="col-span-2 text-right">
              {locale === "tr" ? "Yıllık Brüt" : locale === "en" ? "Local Gross" : "Jahresbrutto"}
            </span>
            <span className="col-span-2 text-right">
              {locale === "tr" ? "Aylık Net" : locale === "en" ? "Monthly Net" : "Netto/Monat"}
            </span>
            <span className="col-span-2 text-right">
              {locale === "tr" ? "Kira + Yaşam" : locale === "en" ? "Rent + Living" : "Miete + Leben"}
            </span>
            <span className="col-span-2 text-right">
              {locale === "tr" ? "Net Kalan" : locale === "en" ? "Net Surplus" : "Überschuss"}
            </span>
            <span className="col-span-1" />
          </div>

          {rows.map(({ city, localGross, netMonthly, totalCosts, monthlySurplus }, idx) => (
            <Link
              key={city.slug}
              href={`/staedte/${city.slug}`}
              className="group py-4 md:grid md:grid-cols-12 gap-3 items-center flex flex-col md:flex-row hover:bg-stone-100/70 dark:hover:bg-stone-900/50 -mx-3 px-3 rounded-lg transition-colors"
            >
              <div className="md:col-span-3 w-full">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-stone-400">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium text-sm group-hover:text-[#D92D20] transition-colors">
                    {pickText(city.name, locale)}
                  </span>
                  <span className="font-mono text-[10px] text-stone-400">
                    {city.country}
                  </span>
                </div>
              </div>

              <div className="md:col-span-2 md:text-right font-mono text-xs text-stone-500 w-full md:w-auto flex justify-between md:block">
                <span className="md:hidden">Brüt:</span>
                <span>{formatEuro(localGross, locale)}</span>
              </div>

              <div className="md:col-span-2 md:text-right font-mono text-xs w-full md:w-auto flex justify-between md:block">
                <span className="md:hidden">Net:</span>
                <span>{formatEuro(netMonthly, locale)}</span>
              </div>

              <div className="md:col-span-2 md:text-right font-mono text-xs text-stone-500 w-full md:w-auto flex justify-between md:block">
                <span className="md:hidden">Gider:</span>
                <span>-{formatEuro(totalCosts, locale)}</span>
              </div>

              <div className="md:col-span-2 md:text-right font-mono text-xs font-semibold w-full md:w-auto flex justify-between md:block">
                <span className="md:hidden">Net Kalan:</span>
                <span
                  className={
                    monthlySurplus >= 2000
                      ? "text-[#D92D20]"
                      : "text-[#141413] dark:text-white"
                  }
                >
                  {monthlySurplus >= 0 ? "+" : ""}
                  {formatEuro(monthlySurplus, locale)}
                </span>
              </div>

              <div className="hidden md:flex md:col-span-1 justify-end text-stone-400 group-hover:text-[#D92D20]">
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
