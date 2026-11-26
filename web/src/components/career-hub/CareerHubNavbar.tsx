"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { HubLocale } from "@/data/ai_career_roles";
import { ThemeToggle } from "@/components/ThemeToggle";

export interface CareerHubNavbarProps {
  locale: HubLocale;
  onLocaleChange?: (locale: HubLocale) => void;
  activePath?: "/" | "/hub" | "/berufe" | "/preise";
  onOpenStudyPlanner?: () => void;
}

const NAV_COPY: Record<
  HubLocale,
  {
    xray: string;
    hub: string;
    roles: string;
    pricing: string;
    more: string;
    planner: string;
    tools: {
      salary: string;
      programs: string;
      universities: string;
      bafoeg: string;
      bavarian: string;
      ects: string;
      templates: string;
    };
  }
> = {
  de: {
    xray: "Check",
    hub: "90-Tage-Hub",
    roles: "Berufe",
    pricing: "Preise",
    more: "Studium & Rechner",
    planner: "PDF-Studienplaner",
    tools: {
      salary: "Gehaltsrechner (IG Metall)",
      programs: "700 Studiengänge (DACH)",
      universities: "125 Hochschulen",
      bafoeg: "BAföG & 20h Check",
      bavarian: "Bayerische Formel",
      ects: "ECTS- & Notenrechner",
      templates: "Prüfungsamt-Vorlagen",
    },
  },
  en: {
    xray: "Check",
    hub: "90-Day Hub",
    roles: "Roles",
    pricing: "Pricing",
    more: "Study & Tools",
    planner: "PDF Study Planner",
    tools: {
      salary: "DACH Salary Calculator",
      programs: "700 Study Programs",
      universities: "125 Universities",
      bafoeg: "BAföG & 20h Check",
      bavarian: "Bavarian Grade Formula",
      ects: "ECTS & GPA Calculator",
      templates: "Exam Office Templates",
    },
  },
  tr: {
    xray: "Analiz",
    hub: "90 Günlük Hub",
    roles: "Meslekler",
    pricing: "Fiyatlar",
    more: "Üniversite & Araçlar",
    planner: "PDF Ders Planlayıcı",
    tools: {
      salary: "DACH Maaş Hesaplayıcı",
      programs: "700 Üniversite Bölümü",
      universities: "125 Üniversite",
      bafoeg: "BAföG & 20 Saat Kuralı",
      bavarian: "Bavyera Not Dönüşümü",
      ects: "ECTS & Not Ortalaması",
      templates: "Sınav Dairesi Şablonları",
    },
  },
};

export function CareerHubNavbar({
  locale,
  onLocaleChange,
  activePath = "/",
  onOpenStudyPlanner,
}: CareerHubNavbarProps) {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const c = NAV_COPY[locale];

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setIsMoreOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 h-14 w-full bg-[#FAF9F6]/95 dark:bg-[#10100F]/95 backdrop-blur-sm border-b border-stone-200 dark:border-stone-800 px-4 sm:px-6">
      <div className="max-w-5xl w-full h-full mx-auto flex items-center justify-between gap-4">
        {/* Wordmark — pure editorial typography, zero decorative pills */}
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-[#141413] dark:text-[#F2F1ED] shrink-0"
        >
          Karriere<span className="text-[#D92D20]">Buch</span>
        </Link>

        {/* Quiet Center Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-[13px]">
          <Link
            href="/#check"
            className={`transition-colors ${
              activePath === "/"
                ? "text-[#141413] dark:text-white font-medium"
                : "text-stone-500 dark:text-stone-400 hover:text-[#141413] dark:hover:text-white"
            }`}
          >
            {c.xray}
          </Link>

          <Link
            href="/hub"
            className={`transition-colors ${
              activePath === "/hub"
                ? "text-[#141413] dark:text-white font-medium"
                : "text-stone-500 dark:text-stone-400 hover:text-[#141413] dark:hover:text-white"
            }`}
          >
            {c.hub}
          </Link>

          <Link
            href="/berufe"
            className={`transition-colors ${
              activePath === "/berufe"
                ? "text-[#141413] dark:text-white font-medium"
                : "text-stone-500 dark:text-stone-400 hover:text-[#141413] dark:hover:text-white"
            }`}
          >
            {c.roles}
          </Link>

          <Link
            href="/preise"
            className={`transition-colors ${
              activePath === "/preise"
                ? "text-[#141413] dark:text-white font-medium"
                : "text-stone-500 dark:text-stone-400 hover:text-[#141413] dark:hover:text-white"
            }`}
          >
            {c.pricing}
          </Link>

          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setIsMoreOpen((prev) => !prev)}
              aria-expanded={isMoreOpen}
              className="inline-flex items-center gap-1 text-stone-500 dark:text-stone-400 hover:text-[#141413] dark:hover:text-white transition-colors cursor-pointer"
            >
              <span>{c.more}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  isMoreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isMoreOpen && (
              <div className="absolute right-0 mt-2.5 w-60 rounded-lg bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 shadow-lg py-1.5 z-50 text-[13px]">
                {[
                  {
                    href: "/brutto-netto",
                    label:
                      locale === "tr"
                        ? "Brüt-Net & AI Maaş Farkı"
                        : locale === "en"
                        ? "DACH Net Pay Calculator"
                        : "Brutto-Netto & AI-Sprung",
                  },
                  {
                    href: "/berufe-vergleich",
                    label:
                      locale === "tr"
                        ? "100 Meslek Karşılaştırma"
                        : locale === "en"
                        ? "Compare 100 Roles"
                        : "100 Berufe vergleichen",
                  },
                  {
                    href: "/staedte",
                    label:
                      locale === "tr"
                        ? "20 DACH Şehri & Kira/Net"
                        : locale === "en"
                        ? "20 DACH Cities & Net Surplus"
                        : "20 DACH-Städte & Kaufkraft",
                  },
                  {
                    href: "/visum-check",
                    label:
                      locale === "tr"
                        ? "Blue Card & Chancenkarte"
                        : locale === "en"
                        ? "Blue Card & Opportunity Card"
                        : "Blue Card & Chancenkarte",
                  },
                  { href: "/gehaltsrechner", label: c.tools.salary },
                  { href: "/studiengaenge", label: c.tools.programs },
                  { href: "/hochschulen", label: c.tools.universities },
                  { href: "/bafoeg-check", label: c.tools.bafoeg },
                  { href: "/notenumrechner", label: c.tools.bavarian },
                  { href: "/rechner", label: c.tools.ects },
                  { href: "/vorlagen", label: c.tools.templates },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMoreOpen(false)}
                    className="block px-3.5 py-2 text-stone-600 dark:text-stone-300 hover:bg-stone-100/80 dark:hover:bg-stone-800/70 hover:text-[#141413] dark:hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                {onOpenStudyPlanner && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMoreOpen(false);
                      onOpenStudyPlanner();
                    }}
                    className="w-full text-left px-3.5 py-2 mt-1 border-t border-stone-200 dark:border-stone-800 text-[#D92D20] font-medium hover:bg-stone-100/80 dark:hover:bg-stone-800/70 transition-colors cursor-pointer"
                  >
                    {c.planner} →
                  </button>
                )}
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls — quiet, minimal */}
        <div className="flex items-center gap-3">
          {onLocaleChange && (
            <div className="hidden sm:flex items-center gap-1 text-[11px] font-mono">
              {(["de", "en", "tr"] as HubLocale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLocaleChange(code)}
                  className={`px-1.5 py-0.5 uppercase transition-colors cursor-pointer ${
                    locale === code
                      ? "text-[#141413] dark:text-white font-semibold underline underline-offset-4"
                      : "text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          )}

          <ThemeToggle compact className="!rounded-md !p-1.5 !shadow-none" />

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label="Menu"
            className="md:hidden p-1.5 rounded-md border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 cursor-pointer"
          >
            {isMobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Minimal Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-14 bg-[#FAF9F6] dark:bg-[#10100F] border-b border-stone-200 dark:border-stone-800 px-5 py-4 space-y-3 z-50 text-sm">
          {onLocaleChange && (
            <div className="flex items-center gap-3 pb-2 border-b border-stone-200 dark:border-stone-800 font-mono text-xs">
              {(["de", "en", "tr"] as HubLocale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLocaleChange(code)}
                  className={`uppercase cursor-pointer ${
                    locale === code
                      ? "text-[#141413] dark:text-white font-bold underline underline-offset-4"
                      : "text-stone-400"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-col space-y-2.5">
            <Link href="/#check" onClick={() => setIsMobileOpen(false)} className="font-medium">
              {c.xray}
            </Link>
            <Link href="/hub" onClick={() => setIsMobileOpen(false)} className="font-medium">
              {c.hub}
            </Link>
            <Link href="/berufe" onClick={() => setIsMobileOpen(false)} className="font-medium">
              {c.roles}
            </Link>
            <Link href="/preise" onClick={() => setIsMobileOpen(false)} className="font-medium">
              {c.pricing}
            </Link>
            <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex flex-wrap gap-x-4 gap-y-2 text-xs text-stone-500">
              <Link href="/gehaltsrechner" onClick={() => setIsMobileOpen(false)}>{c.tools.salary}</Link>
              <Link href="/studiengaenge" onClick={() => setIsMobileOpen(false)}>{c.tools.programs}</Link>
              <Link href="/bafoeg-check" onClick={() => setIsMobileOpen(false)}>{c.tools.bafoeg}</Link>
              <Link href="/vorlagen" onClick={() => setIsMobileOpen(false)}>{c.tools.templates}</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
