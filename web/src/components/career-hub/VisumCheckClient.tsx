"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  ALL_AI_CAREER_ROLES,
  HubLocale,
  pickText,
} from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import { RoleSearchCombobox } from "@/components/career-hub/RoleSearchCombobox";
import { formatEuro, parseEuroString } from "@/lib/dachTaxCalculator";
import { readSavedLocale, writeSavedLocale } from "@/lib/localeStorage";

const BLUE_CARD_REGULAR_2026 = 48300;
const BLUE_CARD_REDUCED_2026 = 43760;

function isShortageOrMintRole(slug: string, category: string): boolean {
  if (category === "tech" || category === "engineering" || category === "health_education") {
    return true;
  }
  return /arzt|apotheker|zahn|tierarzt|pflege|architekt|stadtplan|logistik|mathe|aktuar/.test(
    slug,
  );
}

export function VisumCheckClient() {
  const [locale, setLocale] = useState<HubLocale>("de");
  const [roleSlug, setRoleSlug] = useState("software-engineer");
  const [offerGross, setOfferGross] = useState(56000);
  const [recentGrad, setRecentGrad] = useState(false);

  // Chancenkarte points state
  const [directRecognition, setDirectRecognition] = useState(false);
  const [partialOrShortage, setPartialOrShortage] = useState(true);
  const [expYears, setExpYears] = useState<"none" | "2plus" | "5plus">("2plus");
  const [germanLevel, setGermanLevel] = useState<"none" | "a1" | "a2" | "b1" | "b2">("b1");
  const [englishC1, setEnglishC1] = useState(true);
  const [ageBand, setAgeBand] = useState<"u35" | "35to40" | "o40">("u35");
  const [priorStayDe, setPriorStayDe] = useState(false);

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

  const handleRoleSelect = (slug: string) => {
    setRoleSlug(slug);
    const found = ALL_AI_CAREER_ROLES.find((r) => r.slug === slug);
    if (found) {
      setOfferGross(parseEuroString(found.dachSalaryCurrent));
    }
  };

  const shortage = isShortageOrMintRole(role.slug, role.category);
  const requiredThreshold =
    shortage || recentGrad ? BLUE_CARD_REDUCED_2026 : BLUE_CARD_REGULAR_2026;
  const blueCardPass = offerGross >= requiredThreshold;
  const gap = requiredThreshold - offerGross;

  const points = useMemo(() => {
    if (directRecognition) return 10;
    let total = 0;
    if (partialOrShortage) total += 4;
    if (expYears === "5plus") total += 3;
    else if (expYears === "2plus") total += 2;
    if (germanLevel === "b2") total += 3;
    else if (germanLevel === "b1") total += 2;
    else if (germanLevel === "a2") total += 1;
    if (englishC1) total += 1;
    if (ageBand === "u35") total += 2;
    else if (ageBand === "35to40") total += 1;
    if (priorStayDe) total += 1;
    return total;
  }, [
    directRecognition,
    partialOrShortage,
    expYears,
    germanLevel,
    englishC1,
    ageBand,
    priorStayDe,
  ]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <CareerHubNavbar locale={locale} onLocaleChange={handleLocaleChange} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        <header className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-stone-400">
            § 18g & § 20a AufenthG · Orientierungs-Rechner 2026
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.08]">
            {locale === "tr"
              ? "Almanya EU Blue Card & "
              : locale === "en"
              ? "Germany EU Blue Card & "
              : "EU Blue Card & "}
            <span className="italic text-stone-500 dark:text-stone-400">
              {locale === "tr"
                ? "Chancenkarte (Fırsat Kartı) Kontrolü"
                : locale === "en"
                ? "Chancenkarte Eligibility Check"
                : "Chancenkarte Punkte-Check 2026"}
            </span>
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            {locale === "tr"
              ? "Hedeflediğin meslek ve brüt iş teklifi 2026 Almanya Mavi Kart (Blaue Karte EU) maaş eşiğini karşılıyor mu? İş teklifin henüz yoksa Chancenkarte puan sisteminde 6 puan barajını geçiyor musun? Saniyeler içinde kontrol et."
              : locale === "en"
              ? "Check whether your target role and gross salary meet Germany's 2026 EU Blue Card thresholds — or calculate your Opportunity Card (Chancenkarte) score toward the 6-point threshold."
              : "Prüfe sofort, ob dein Zielberuf und dein Bruttogehalt die Gehaltsschwellen der Blauen Karte EU erfüllen – oder berechne deine Punkte für die Chancenkarte (ab 6 Punkten)."}
          </p>
        </header>

        {/* PART 1: EU BLUE CARD CHECK */}
        <section className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-6">
          <h2 className="font-serif text-2xl">
            01 · Blaue Karte EU (§ 18g AufenthG)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
            <div className="md:col-span-6 space-y-1.5">
              <label className="text-xs font-medium block">
                {locale === "tr" ? "Hedef Meslek" : locale === "en" ? "Target Role" : "Ziel-Beruf"}
              </label>
              <RoleSearchCombobox
                locale={locale}
                value={roleSlug}
                onChange={handleRoleSelect}
              />
            </div>

            <div className="md:col-span-6 space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-medium">
                  {locale === "tr"
                    ? "Yıllık Brüt İş Teklifi (€)"
                    : locale === "en"
                    ? "Annual Gross Job Offer (€)"
                    : "Jährliches Bruttogehalt im Arbeitsvertrag (€)"}
                </label>
                <span className="font-mono font-semibold">
                  {formatEuro(offerGross, locale)}
                </span>
              </div>
              <input
                type="range"
                min={32000}
                max={130000}
                step={500}
                value={offerGross}
                onChange={(e) => setOfferGross(Number(e.target.value))}
                className="w-full accent-[#141413]"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-stone-600 dark:text-stone-300 cursor-pointer">
            <input
              type="checkbox"
              checked={recentGrad}
              onChange={(e) => setRecentGrad(e.target.checked)}
              className="accent-[#141413]"
            />
            <span>
              {locale === "tr"
                ? "Son 3 yıl içinde üniversiteden mezun oldum (indirimli maaş barajı uygulanır)"
                : locale === "en"
                ? "Graduated university within the last 3 years (reduced salary threshold applies)"
                : "Hochschulabschluss vor weniger als 3 Jahren erworben (reduzierte Gehaltsschwelle)"}
            </span>
          </label>

          <div
            className={`rounded-xl p-5 border ${
              blueCardPass
                ? "bg-[#FAF9F6] dark:bg-[#10100F] border-[#141413] dark:border-stone-200"
                : "bg-[#FAF9F6] dark:bg-[#10100F] border-[#D92D20]"
            } space-y-2`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider">
                {shortage
                  ? locale === "tr"
                    ? "Darboğaz / MINT / IT / Sağlık Mesleği (İndirimli Eşik)"
                    : locale === "en"
                    ? "Shortage / STEM / IT / Health Profession (Reduced Threshold)"
                    : "Engpassberuf / MINT / IT / Gesundheit (Reduzierte Schwelle)"
                  : locale === "tr"
                  ? "Genel Akademik Meslek Eşiği"
                  : locale === "en"
                  ? "Standard Academic Threshold"
                  : "Reguläre Gehaltsschwelle"}
              </span>
              <span className="font-mono text-sm font-semibold">
                Min. {formatEuro(requiredThreshold, locale)}
              </span>
            </div>

            <p className="text-sm font-medium">
              {blueCardPass ? (
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  {locale === "tr"
                    ? `Maaş barajı karşılanıyor! Süresiz oturum (Niederlassungserlaubnis): B1 Almanca ile 21 ay, A1 ile 27 ay.`
                    : locale === "en"
                    ? `Salary threshold met! Permanent residency eligible after 21 months (with B1 German) or 27 months (A1).`
                    : `Gehaltsschwelle erfüllt! Niederlassungserlaubnis nach 21 Monaten (mit Deutsch B1) bzw. 27 Monaten (A1).`}
                </span>
              ) : locale === "tr" ? (
                `Eşiğin ${formatEuro(gap, locale)} altındasın. AI-Ready hedef maaş (${role.dachSalaryAiReady}) ile barajı rahatlıkla aşabilirsin.`
              ) : locale === "en" ? (
                `Currently ${formatEuro(gap, locale)} below threshold. Reaching the AI-Ready band (${role.dachSalaryAiReady}) clears it comfortably.`
              ) : (
                `Aktuell fehlen ${formatEuro(gap, locale)} zur Schwelle. Mit dem AI-Ready Zielband (${role.dachSalaryAiReady}) liegst du sicher darüber.`
              )}
            </p>
          </div>
        </section>

        {/* PART 2: CHANCENKARTE 6-POINT CALCULATOR */}
        <section className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 dark:border-stone-800 pb-4">
            <div>
              <h2 className="font-serif text-2xl">
                02 · Chancenkarte Punkte-Rechner (§ 20a/20b AufenthG)
              </h2>
              <p className="text-xs text-stone-500">
                {locale === "tr"
                  ? "Temel şart: En az 2 yıllık mesleki eğitim veya üniversite diploması + A1 Almanca VEYA B2 İngilizce. Hedef: ≥ 6 Puan."
                  : locale === "en"
                  ? "Baseline: recognized degree/2yr vocational training + A1 German OR B2 English. Target: 6+ points."
                  : "Grundvoraussetzung: Abschluss + Deutsch A1 oder Englisch B2. Zielwert: mindestens 6 Punkte."}
              </p>
            </div>
            <div className="font-mono text-2xl font-semibold text-[#D92D20]">
              {directRecognition
                ? locale === "tr"
                  ? "Doğrudan Uygun"
                  : "Direkt erfüllt"
                : `${points} / 6 Pkt.`}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <label className="p-3.5 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-200 dark:border-stone-800 flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={directRecognition}
                onChange={(e) => setDirectRecognition(e.target.checked)}
                className="mt-0.5 accent-[#141413]"
              />
              <span>
                {locale === "tr"
                  ? "Diplomam Almanya'da tam denk (anabin H+ / tam Anerkennung) → Puan şartı aranmaz"
                  : locale === "en"
                  ? "Full German degree equivalence (anabin H+ & recognized) → Direct qualification"
                  : "Vollständig in Deutschland anerkannter Abschluss (anabin H+) → Direkt qualifiziert"}
              </span>
            </label>

            <label className="p-3.5 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-200 dark:border-stone-800 flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                disabled={directRecognition}
                checked={partialOrShortage}
                onChange={(e) => setPartialOrShortage(e.target.checked)}
                className="mt-0.5 accent-[#141413]"
              />
              <span>
                {locale === "tr"
                  ? "Kısmi denklik (Teilanerkennung) veya düzenlenmiş darboğaz meslek (+4 Puan)"
                  : locale === "en"
                  ? "Partial recognition notice (+4 pts)"
                  : "Teilanerkennung / Ausgleichsmaßnahme (+4 Punkte)"}
              </span>
            </label>

            <div className="space-y-1">
              <label className="font-medium block">
                {locale === "tr" ? "Mesleki Deneyim" : locale === "en" ? "Work Experience" : "Berufserfahrung"}
              </label>
              <select
                value={expYears}
                onChange={(e) => setExpYears(e.target.value as "none" | "2plus" | "5plus")}
                className="w-full h-9 px-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700"
              >
                <option value="none">&lt; 2 Jahre (0 Pkt.)</option>
                <option value="2plus">2+ Jahre in letzten 5 J. (+2 Pkt.)</option>
                <option value="5plus">5+ Jahre in letzten 7 J. (+3 Pkt.)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-medium block">
                {locale === "tr" ? "Almanca Seviyesi" : locale === "en" ? "German Level" : "Deutschkenntnisse"}
              </label>
              <select
                value={germanLevel}
                onChange={(e) =>
                  setGermanLevel(e.target.value as "none" | "a1" | "a2" | "b1" | "b2")
                }
                className="w-full h-9 px-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700"
              >
                <option value="none">Kein Nachweis / A1 (0 Pkt.)</option>
                <option value="a2">Deutsch A2 (+1 Pkt.)</option>
                <option value="b1">Deutsch B1 (+2 Pkt.)</option>
                <option value="b2">Deutsch B2 oder höher (+3 Pkt.)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-medium block">
                {locale === "tr" ? "Yaş" : locale === "en" ? "Age" : "Alter"}
              </label>
              <select
                value={ageBand}
                onChange={(e) => setAgeBand(e.target.value as "u35" | "35to40" | "o40")}
                className="w-full h-9 px-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700"
              >
                <option value="u35">Unter 35 Jahre (+2 Pkt.)</option>
                <option value="35to40">35 bis 40 Jahre (+1 Pkt.)</option>
                <option value="o40">Über 40 Jahre (0 Pkt.)</option>
              </select>
            </div>

            <div className="space-y-2 pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={englishC1}
                  onChange={(e) => setEnglishC1(e.target.checked)}
                  className="accent-[#141413]"
                />
                <span>Englisch C1 (+1 Pkt.)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={priorStayDe}
                  onChange={(e) => setPriorStayDe(e.target.checked)}
                  className="accent-[#141413]"
                />
                <span>Voraufenthalt in DE ≥ 6 Monate (+1 Pkt.)</span>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              href={`/hub?role=${role.slug}&tab=cv`}
              className="px-5 py-2.5 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors"
            >
              <span>
                {locale === "tr"
                  ? "DACH ATS Lebenslauf & Ön Yazı Hazırla"
                  : locale === "en"
                  ? "Prepare DACH ATS Resume & Cover Letter"
                  : "Jetzt passenden DACH-Lebenslauf erstellen"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href={`/brutto-netto?role=${role.slug}`}
              className="text-xs font-mono underline underline-offset-4 hover:text-[#D92D20]"
            >
              Nettogehalt berechnen →
            </Link>
          </div>
        </section>

        <p className="text-[11px] font-mono text-stone-400">
          Hinweis: Unverbindliche Orientierung auf Basis der AufenthG-Regelungen 2026 (ersetzt keine Rechtsberatung oder Auskunft der Auslandsvertretung / Ausländerbehörde).
        </p>
      </main>
    </div>
  );
}
