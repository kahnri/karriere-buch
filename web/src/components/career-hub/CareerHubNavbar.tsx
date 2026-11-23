"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronDown,
  FileText,
  Globe,
  GraduationCap,
  Menu,
  Network,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import { HubLocale } from "@/data/ai_career_roles";
import { ThemeToggle } from "@/components/ThemeToggle";

export interface CareerHubNavbarProps {
  locale: HubLocale;
  onLocaleChange?: (locale: HubLocale) => void;
  activePath?: "/" | "/hub" | "/berufe";
  onOpenStudyPlanner?: () => void;
}

const NAV_COPY: Record<
  HubLocale,
  {
    xray: string;
    hub: string;
    roles: string;
    legacy: string;
    cta: string;
    planner: string;
    legacyCol1: string;
    legacyCol2: string;
  }
> = {
  de: {
    xray: "AI-Röntgen",
    hub: "Karriere-Hub",
    roles: "Berufe 2026",
    legacy: "Studium & Rechner",
    cta: "Hub starten",
    planner: "PDF-Studienplaner öffnen",
    legacyCol1: "Gehalt & Finanzen",
    legacyCol2: "Studium & Curricula",
  },
  en: {
    xray: "AI X-Ray",
    hub: "Career Hub",
    roles: "2026 Roles",
    legacy: "Study & Calculators",
    cta: "Open Hub",
    planner: "Open Study Planner",
    legacyCol1: "Salary & Finance",
    legacyCol2: "Study & Curricula",
  },
  tr: {
    xray: "AI Röntgeni",
    hub: "Kariyer Hub",
    roles: "2026 Meslekler",
    legacy: "Üniversite & Araçlar",
    cta: "Hub'ı Aç",
    planner: "PDF Ders Planlayıcı",
    legacyCol1: "Maaş & Finans Araçları",
    legacyCol2: "Üniversite & Bölümler",
  },
};

export function CareerHubNavbar({
  locale,
  onLocaleChange,
  activePath = "/",
  onOpenStudyPlanner,
}: CareerHubNavbarProps) {
  const [isLegacyOpen, setIsLegacyOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const legacyRef = useRef<HTMLDivElement>(null);
  const c = NAV_COPY[locale];

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (legacyRef.current && !legacyRef.current.contains(e.target as Node)) {
        setIsLegacyOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 h-16 w-full bg-[#FAF9F5]/90 dark:bg-[#121211]/90 backdrop-blur-md border-b border-stone-200/80 dark:border-stone-800/80 px-4 sm:px-6 lg:px-8 flex items-center transition-colors">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-stone-200/80 dark:border-stone-800 bg-white dark:bg-[#181816] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
            <Image
              src="/logo.png"
              alt="KarriereBuch Logo"
              width={32}
              height={32}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-black tracking-tight text-[#1C1917] dark:text-stone-100">
              Karriere<span className="text-[#E5322D]">Buch</span>
            </span>
            <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-stone-200/70 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
              AI OS
            </span>
          </div>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center gap-7 whitespace-nowrap">
          <Link
            href="/#xray"
            className={`text-[13px] font-semibold transition-colors py-2 ${
              activePath === "/"
                ? "text-[#1C1917] dark:text-white"
                : "text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white"
            }`}
          >
            {c.xray}
          </Link>

          <Link
            href="/hub"
            className={`text-[13px] font-semibold transition-colors py-2 inline-flex items-center gap-1.5 ${
              activePath === "/hub"
                ? "text-[#E5322D]"
                : "text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E5322D]" />
            <span>{c.hub}</span>
          </Link>

          <Link
            href="/berufe"
            className={`text-[13px] font-semibold transition-colors py-2 ${
              activePath === "/berufe"
                ? "text-[#E5322D]"
                : "text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white"
            }`}
          >
            {c.roles}
          </Link>

          {/* Secondary Dropdown: Preserved Student & DACH Calculators */}
          <div className="relative" ref={legacyRef}>
            <button
              type="button"
              onClick={() => setIsLegacyOpen((prev) => !prev)}
              aria-expanded={isLegacyOpen}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-stone-500 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white transition-colors py-2 cursor-pointer"
            >
              <span>{c.legacy}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  isLegacyOpen ? "rotate-180 text-[#E5322D]" : "text-stone-400"
                }`}
              />
            </button>

            {isLegacyOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-[560px] rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 shadow-2xl overflow-hidden z-50">
                <div className="grid grid-cols-2 divide-x divide-stone-200/70 dark:divide-stone-800 p-3 gap-2">
                  <div className="space-y-0.5 pr-2">
                    <p className="px-2.5 pt-1 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      {c.legacyCol1}
                    </p>
                    {[
                      { href: "/gehaltsrechner", icon: TrendingUp, title: "IG Metall & DACH Gehalt", desc: "Tarifgebiete, Netto & Master-ROI" },
                      { href: "/bafoeg-check", icon: ShieldCheck, title: "BAföG, 20h & KVdS Check", desc: "Formblatt 5 & Werkstudent-Grenzen" },
                      { href: "/notenumrechner", icon: Globe, title: "Bayerische Formel", desc: "Auslandsnoten (14 Länder)" },
                      { href: "/rechner", icon: Calculator, title: "ECTS- & Notenrechner", desc: "Gewichteter Schnitt & Workload" },
                      { href: "/abschlussnoten-rechner", icon: Target, title: "Wunschnote Simulator", desc: "Benötigter Rest-Schnitt & Thesis" },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsLegacyOpen(false)}
                          className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#22201E] transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 group-hover:text-[#E5322D] flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#1C1917] dark:text-stone-100 group-hover:text-[#E5322D]">
                              {item.title}
                            </div>
                            <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="space-y-0.5 pl-3">
                    <p className="px-2.5 pt-1 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      {c.legacyCol2}
                    </p>
                    {[
                      { href: "/studiengaenge", icon: BookOpen, title: "700 Studiengänge", desc: "Verifizierte DACH Modulhandbücher" },
                      { href: "/hochschulen", icon: GraduationCap, title: "125 Hochschulen", desc: "TUM, RWTH, KIT, ETH Zürich & mehr" },
                      { href: "/master-check", icon: Scale, title: "Master- & 300-ECTS-Check", desc: "Auflagen-Risiko prüfen" },
                      { href: "/vorlagen", icon: FileText, title: "Prüfungsamt-Vorlagen", desc: "DIN-5008 PDF Anträge" },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsLegacyOpen(false)}
                          className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#22201E] transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 group-hover:text-[#E5322D] flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#1C1917] dark:text-stone-100 group-hover:text-[#E5322D]">
                              {item.title}
                            </div>
                            <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}

                    {onOpenStudyPlanner && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsLegacyOpen(false);
                          onOpenStudyPlanner();
                        }}
                        className="w-full mt-1 flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-stone-100/80 dark:bg-stone-800/80 hover:bg-stone-200/70 dark:hover:bg-stone-700/80 text-xs font-bold text-[#1C1917] dark:text-stone-100 transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Network className="w-3.5 h-3.5 text-[#E5322D]" />
                          {c.planner}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {onLocaleChange && (
            <div
              className="hidden sm:inline-flex items-center p-0.5 rounded-xl bg-stone-200/60 dark:bg-stone-800/80 border border-stone-200/70 dark:border-stone-700/70 text-[11px] font-bold"
              role="group"
              aria-label="Language"
            >
              {(["de", "en", "tr"] as HubLocale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLocaleChange(code)}
                  className={`px-2 py-1 rounded-lg uppercase transition-colors cursor-pointer ${
                    locale === code
                      ? "bg-white dark:bg-[#1C1B19] text-[#1C1917] dark:text-white shadow-2xs"
                      : "text-stone-500 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          )}

          <ThemeToggle compact />

          <Link
            href="/hub"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1C1917] dark:bg-stone-100 hover:bg-[#E5322D] dark:hover:bg-[#E5322D] text-white dark:text-[#1C1917] dark:hover:text-white text-xs font-bold transition-colors shadow-2xs"
          >
            <span>{c.cta}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label="Menu"
            className="lg:hidden p-2 rounded-xl border border-stone-200/80 dark:border-stone-800 bg-white dark:bg-[#181816] text-stone-700 dark:text-stone-200 cursor-pointer"
          >
            {isMobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bg-[#FAF9F5] dark:bg-[#121211] border-b border-stone-200 dark:border-stone-800 p-4 shadow-xl space-y-3 z-50">
          {onLocaleChange && (
            <div className="flex items-center gap-1.5">
              {(["de", "en", "tr"] as HubLocale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLocaleChange(code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase cursor-pointer ${
                    locale === code
                      ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917]"
                      : "bg-white dark:bg-[#181816] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-1.5">
            <Link
              href="/#xray"
              onClick={() => setIsMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 text-sm font-bold"
            >
              {c.xray}
            </Link>
            <Link
              href="/hub"
              onClick={() => setIsMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl bg-[#E5322D] text-white text-sm font-bold flex items-center justify-between"
            >
              <span>{c.hub}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/berufe"
              onClick={() => setIsMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 text-sm font-bold"
            >
              {c.roles}
            </Link>
            <div className="pt-2 border-t border-stone-200 dark:border-stone-800 grid grid-cols-2 gap-1.5 text-xs">
              <Link href="/gehaltsrechner" onClick={() => setIsMobileOpen(false)} className="p-2 rounded-lg bg-stone-100/70 dark:bg-stone-800/70 font-semibold">
                Gehaltsrechner
              </Link>
              <Link href="/studiengaenge" onClick={() => setIsMobileOpen(false)} className="p-2 rounded-lg bg-stone-100/70 dark:bg-stone-800/70 font-semibold">
                700 Studiengänge
              </Link>
              <Link href="/bafoeg-check" onClick={() => setIsMobileOpen(false)} className="p-2 rounded-lg bg-stone-100/70 dark:bg-stone-800/70 font-semibold">
                BAföG-Check
              </Link>
              <Link href="/vorlagen" onClick={() => setIsMobileOpen(false)} className="p-2 rounded-lg bg-stone-100/70 dark:bg-stone-800/70 font-semibold">
                PDF-Vorlagen
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
