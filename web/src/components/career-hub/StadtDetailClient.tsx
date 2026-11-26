"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  ALL_AI_CAREER_ROLES,
  AiCareerRole,
  HubLocale,
  pickText,
} from "@/data/ai_career_roles";
import type { DachCityProfile } from "@/data/dachCities";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import {
  calculateDachNetSalary,
  formatEuro,
  parseEuroString,
} from "@/lib/dachTaxCalculator";
import { readSavedLocale, writeSavedLocale } from "@/lib/localeStorage";

export function StadtDetailClient({
  city,
  otherCities,
}: {
  city: DachCityProfile;
  otherCities: DachCityProfile[];
}) {
  const [locale, setLocale] = useState<HubLocale>("de");

  useEffect(() => {
    const saved = readSavedLocale();
    if (saved !== "de") setLocale(saved);
  }, []);

  const handleLocaleChange = (next: HubLocale) => {
    setLocale(next);
    writeSavedLocale(next);
  };

  const featuredRoles: AiCareerRole[] = city.featuredRoleSlugs
    .map((s) => ALL_AI_CAREER_ROLES.find((r) => r.slug === s))
    .filter((r): r is AiCareerRole => Boolean(r));

  const sampleRoles = [
    ...featuredRoles,
    ...ALL_AI_CAREER_ROLES.filter(
      (r) => !city.featuredRoleSlugs.includes(r.slug),
    ).slice(0, 7),
  ];

  const monthlyCosts = city.rentWarmMonthly + city.livingOtherMonthly;

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <CareerHubNavbar locale={locale} onLocaleChange={handleLocaleChange} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <div className="flex items-center justify-between text-xs text-stone-500">
          <Link
            href="/staedte"
            className="inline-flex items-center gap-1.5 hover:text-[#141413] dark:hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {locale === "tr" ? "20 DACH Şehri" : locale === "en" ? "20 DACH Cities" : "Alle 20 Städte"}
            </span>
          </Link>
          <span className="font-mono">
            {city.region} · {city.country}
          </span>
        </div>

        <header className="space-y-5">
          <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.08]">
            {pickText(city.name, locale)}:{" "}
            <span className="italic text-stone-500 dark:text-stone-400">
              {locale === "tr"
                ? "Maaş, Kira & Net Alım Gücü 2026"
                : locale === "en"
                ? "Salaries, Rent & Net Pay 2026"
                : "Gehalt, Miete & Netto-Kaufkraft 2026"}
            </span>
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            {pickText(city.summary, locale)}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800 py-5">
            <div className="pb-4 sm:pb-0 sm:pr-6">
              <span className="text-xs text-stone-500 block">
                {locale === "tr" ? "Maaş Çarpanı" : locale === "en" ? "Pay Multiplier" : "Gehalts-Faktor"}
              </span>
              <span className="font-mono text-3xl font-semibold">
                {city.salaryFactor >= 1 ? "+" : ""}
                {Math.round((city.salaryFactor - 1) * 100)}%
              </span>
            </div>
            <div className="py-4 sm:py-0 sm:px-6">
              <span className="text-xs text-stone-500 block">
                {locale === "tr" ? "1+1 Kira (Warmmiete)" : locale === "en" ? "1-BR Warm Rent" : "1-Zi./2-Zi. Warmmiete"}
              </span>
              <span className="font-mono text-3xl font-semibold">
                {formatEuro(city.rentWarmMonthly, locale)}
              </span>
            </div>
            <div className="pt-4 sm:pt-0 sm:pl-6">
              <span className="text-xs text-stone-500 block">
                {locale === "tr" ? "Toplam Aylık Gider" : locale === "en" ? "Total Monthly Living" : "Fixkosten gesamt/Monat"}
              </span>
              <span className="font-mono text-3xl font-semibold text-[#D92D20]">
                {formatEuro(monthlyCosts, locale)}
              </span>
            </div>
          </div>

          <p className="text-xs font-mono text-stone-500">
            <strong>Top-Branchen:</strong> {pickText(city.topSectors, locale)}
          </p>
        </header>

        {/* Role Table in this City */}
        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-stone-400">
            {locale === "tr"
              ? `${pickText(city.name, locale)} İçin Meslek Bazlı Aylık Net & Kira Sonrası Kalan`
              : locale === "en"
              ? `Role Compensation & Post-Rent Surplus in ${pickText(city.name, locale)}`
              : `Berufe in ${pickText(city.name, locale)}: Lokales Gehalt & Überschuss nach Miete`}
          </h2>

          <div className="border-y border-stone-200 dark:border-stone-800 divide-y divide-stone-200 dark:divide-stone-800">
            {sampleRoles.map((role) => {
              const localGross =
                Math.round(
                  (parseEuroString(role.dachSalaryAiReady) * city.salaryFactor) / 500,
                ) * 500;
              const net = calculateDachNetSalary({
                grossAnnual: localGross,
                country: city.country,
                taxClass: 1,
                isWorkingStudent: role.slug.includes("werkstudent"),
              });
              const surplus = net.netMonthly - monthlyCosts;

              return (
                <Link
                  key={role.slug}
                  href={`/berufe/${role.slug}`}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-stone-100/70 dark:hover:bg-stone-900/50 -mx-3 px-3 rounded-lg transition-colors"
                >
                  <div>
                    <h3 className="text-sm font-medium text-[#141413] dark:text-white">
                      {pickText(role.title, locale)}
                    </h3>
                    <span className="font-mono text-xs text-stone-400">
                      Brutto ~{formatEuro(localGross, locale)} · Netto ~
                      {formatEuro(net.netMonthly, locale)}/Monat
                    </span>
                  </div>

                  <div className="font-mono text-xs sm:text-right">
                    <span className="text-stone-400 mr-2">
                      {locale === "tr" ? "Kira sonrası:" : locale === "en" ? "After rent:" : "Nach Miete:"}
                    </span>
                    <strong className="text-[#D92D20]">
                      {surplus >= 0 ? "+" : ""}
                      {formatEuro(surplus, locale)}/Monat
                    </strong>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/brutto-netto"
            className="px-4 py-2.5 rounded-lg bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] text-xs font-medium inline-flex items-center gap-1.5"
          >
            <span> Eigene Steuerklasse im Brutto-Netto-Rechner prüfen</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/hub"
            className="px-4 py-2.5 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-medium"
          >
            90-Tage Career Hub öffnen
          </Link>
        </div>

        <section className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-2">
          <span className="font-mono text-xs uppercase text-stone-400 block">
            Weitere DACH-Städte
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
            {otherCities.map((oc) => (
              <Link
                key={oc.slug}
                href={`/staedte/${oc.slug}`}
                className="underline underline-offset-4 text-stone-600 dark:text-stone-300 hover:text-[#D92D20]"
              >
                {pickText(oc.name, locale)}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
