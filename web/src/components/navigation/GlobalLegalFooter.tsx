"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { HubLocale } from "@/data/ai_career_roles";
import { readSavedLocale } from "@/lib/localeStorage";

const FOOTER_COPY: Record<
  HubLocale,
  {
    claim: string;
    colProduct: string;
    colStudy: string;
    colLegal: string;
    roles: string;
    hub: string;
    pricing: string;
    programs: string;
    universities: string;
    calculators: string;
    impressum: string;
    privacy: string;
    terms: string;
    cancelContract: string;
    rights: string;
  }
> = {
  de: {
    claim: "Ruhiges Career OS für den DACH-Raum — Aufgaben-Röntgen, 90-Tage-Praxispläne & Bologna-Studienplanung.",
    colProduct: "Karriere & KI",
    colStudy: "Studium & Rechner",
    colLegal: "Rechtliches & Service",
    roles: "Alle DACH-Berufe",
    hub: "90-Tage Career Hub",
    pricing: "Preise & Sprint",
    programs: "700 Studiengänge",
    universities: "125 Hochschulen",
    calculators: "Noten- & Gehaltsrechner",
    impressum: "Impressum",
    privacy: "Datenschutz",
    terms: "AGB & Widerruf",
    cancelContract: "Verträge hier kündigen",
    rights: "DSGVO-konform · Keine Tracking-Cookies · Entwickelt in Dortmund.",
  },
  en: {
    claim: "Calm Career OS for the DACH region — task-level AI X-Ray, 90-day roadmaps & Bologna degree planning.",
    colProduct: "Career & AI",
    colStudy: "Study & Tools",
    colLegal: "Legal & Billing",
    roles: "All DACH Roles",
    hub: "90-Day Career Hub",
    pricing: "Pricing & Sprint",
    programs: "700 Study Programs",
    universities: "125 Universities",
    calculators: "Grade & Salary Tools",
    impressum: "Imprint (Impressum)",
    privacy: "Privacy Policy",
    terms: "Terms & Withdrawal",
    cancelContract: "Cancel subscription here",
    rights: "GDPR-compliant · Zero tracking cookies · Built in Dortmund, Germany.",
  },
  tr: {
    claim: "DACH bölgesi için sade Kariyer İşletim Sistemi — görev bazlı AI röntgeni, 90 günlük yol haritaları ve üniversite planlayıcı.",
    colProduct: "Kariyer & AI",
    colStudy: "Üniversite & Araçlar",
    colLegal: "Yasal & Abonelik",
    roles: "Tüm DACH Meslekleri",
    hub: "90 Günlük Kariyer Hub'ı",
    pricing: "Fiyatlar & Sprint",
    programs: "700 Üniversite Bölümü",
    universities: "125 Üniversite",
    calculators: "Not & Maaş Hesaplayıcı",
    impressum: "Künye (Impressum)",
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Şartları & Cayma",
    cancelContract: "Aboneliği buradan iptal et",
    rights: "DSGVO/GDPR uyumlu · Çerezsiz analitik · Dortmund, Almanya.",
  },
};

export function GlobalLegalFooter() {
  const [locale, setLocale] = useState<HubLocale>("de");

  useEffect(() => {
    const saved = readSavedLocale();
    if (saved !== "de") setLocale(saved);

    const onStorage = () => {
      setLocale(readSavedLocale());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const c = FOOTER_COPY[locale];

  return (
    <footer className="border-t border-stone-200 dark:border-stone-800/90 bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] print:hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-[#141413] dark:text-white"
            >
              <span className="w-2 h-2 rounded-full bg-[#D92D20]" />
              <span>KarriereBuch</span>
            </Link>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed max-w-sm">
              {c.claim}
            </p>
          </div>

          <div className="md:col-span-2 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
              {c.colProduct}
            </p>
            <ul className="space-y-1.5 text-xs text-stone-600 dark:text-stone-400">
              <li>
                <Link href="/berufe" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {c.roles}
                </Link>
              </li>
              <li>
                <Link href="/berufe-vergleich" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {locale === "tr"
                    ? "Meslek Karşılaştırma"
                    : locale === "en"
                    ? "Compare Roles"
                    : "Berufe-Vergleich"}
                </Link>
              </li>
              <li>
                <Link href="/brutto-netto" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {locale === "tr"
                    ? "DACH Brüt-Net Hesaplayıcı"
                    : locale === "en"
                    ? "DACH Net Pay"
                    : "Brutto-Netto-Rechner"}
                </Link>
              </li>
              <li>
                <Link href="/staedte" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {locale === "tr"
                    ? "20 DACH Şehri & Alım Gücü"
                    : locale === "en"
                    ? "20 DACH Cities"
                    : "20 DACH-Städte"}
                </Link>
              </li>
              <li>
                <Link href="/visum-check" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {locale === "tr"
                    ? "EU Blue Card & Chancenkarte"
                    : locale === "en"
                    ? "Blue Card & Chancenkarte"
                    : "Blue Card & Chancenkarte"}
                </Link>
              </li>
              <li>
                <Link href="/hub" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {c.hub}
                </Link>
              </li>
              <li>
                <Link href="/preise" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {c.pricing}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
              {c.colStudy}
            </p>
            <ul className="space-y-1.5 text-xs text-stone-600 dark:text-stone-400">
              <li>
                <Link href="/studiengaenge" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {c.programs}
                </Link>
              </li>
              <li>
                <Link href="/hochschulen" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {c.universities}
                </Link>
              </li>
              <li>
                <Link href="/rechner" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {c.calculators}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
              {c.colLegal}
            </p>
            <ul className="space-y-1.5 text-xs text-stone-600 dark:text-stone-400">
              <li>
                <Link href="/impressum" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {c.impressum}
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {c.privacy}
                </Link>
              </li>
              <li>
                <Link href="/agb" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  {c.terms}
                </Link>
              </li>
              <li className="pt-1">
                <Link
                  href="/kuendigen"
                  className="inline-flex items-center font-medium text-[#141413] dark:text-stone-200 underline underline-offset-4 hover:text-[#D92D20] dark:hover:text-[#D92D20] transition-colors"
                >
                  {c.cancelContract}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-5 border-t border-stone-200/80 dark:border-stone-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-stone-500">
          <span>© {new Date().getFullYear()} KarriereBuch · Kağan Bağdemir</span>
          <span>{c.rights}</span>
        </div>
      </div>
    </footer>
  );
}
