"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  Menu,
  X,
  Network,
  Calculator,
  GraduationCap,
  FileText,
  Sparkles,
  BookOpen,
  Target,
  ArrowLeftRight,
  Scale,
  Globe,
  ShieldCheck,
  Search,
  TrendingUp,
} from "lucide-react";
import { Locale, localeLabels, Translations } from "@/locales";
import { UserMenu } from "@/components/auth/UserMenu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { QuickSearchModal } from "@/components/navigation/QuickSearchModal";

interface NavbarProps {
  currentLocale: Locale;
  onLocaleChange: (loc: Locale) => void;
  t: Translations;
  onOpenWorkspace: () => void;
  onOpenLegal: (type: "impressum" | "datenschutz") => void;
  onOpenAuth?: () => void;
  onOpenSavedPlans?: () => void;
}

export function Navbar({
  currentLocale,
  onLocaleChange,
  t,
  onOpenWorkspace,
  onOpenLegal,
  onOpenAuth,
  onOpenSavedPlans,
}: NavbarProps) {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isToolsMenuOpen, setIsToolsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
      if (toolsRef.current && !toolsRef.current.contains(event.target as Node)) {
        setIsToolsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#FAF9F5]/95 dark:bg-[#141312]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 font-sans h-16 sm:h-[68px] px-3 sm:px-6 lg:px-8 flex items-center justify-between shadow-2xs transition-colors w-full max-w-[100vw]">
        <div className="max-w-[1520px] w-full mx-auto flex items-center justify-between gap-4">
          {/* Left Side: Brand Logo + Free Badge */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden shadow-xs group-hover:scale-105 transition-transform border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1E1C1A] flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="KarriereBuch Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <span className="text-lg sm:text-xl font-black tracking-tight text-[#1C1917] dark:text-white truncate">
                Karriere<span className="text-[#E5322D]">Buch</span>
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              100% Kostenlos
            </span>
          </div>

          {/* Center: Clean Student Navigation */}
          <div className="hidden lg:flex items-center gap-7 whitespace-nowrap">
            <Link
              href="/#studiengaenge"
              className="text-xs xl:text-sm font-extrabold text-[#1C1917] dark:text-white hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2"
            >
              {currentLocale === "tr"
                ? "Hazır Bölümler"
                : currentLocale === "en"
                ? "Verified Programs"
                : "Studiengänge"}
            </Link>

            <Link
              href="/#features"
              className="text-xs xl:text-sm font-semibold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2"
            >
              {t.nav.features}
            </Link>

            {/* Studientools & Hochschulen 2-Column Mega-Menu */}
            <div className="relative" ref={toolsRef}>
              <button
                type="button"
                onClick={() => setIsToolsMenuOpen(!isToolsMenuOpen)}
                aria-expanded={isToolsMenuOpen}
                className="inline-flex items-center gap-1.5 text-xs xl:text-sm font-semibold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2 cursor-pointer"
              >
                <span>
                  {currentLocale === "tr"
                    ? "Ücretsiz Araçlar"
                    : currentLocale === "en"
                    ? "Student Tools"
                    : "Studientools"}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    isToolsMenuOpen ? "rotate-180 text-[#E5322D]" : ""
                  }`}
                />
              </button>

              {isToolsMenuOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-[620px] rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 shadow-2xl overflow-hidden z-50 animate-in fade-in duration-100">
                  <div className="grid grid-cols-2 divide-x divide-stone-200/80 dark:divide-stone-800 p-3 gap-2">
                    {/* Left Column: Rechner & Simulatoren */}
                    <div className="space-y-1 pr-2">
                      <p className="px-2.5 pt-1 pb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                        Rechner &amp; Simulatoren
                      </p>

                      <Link
                        href="/rechner"
                        onClick={() => setIsToolsMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-[#E5322D] border border-rose-200/70 dark:border-rose-800/50 flex items-center justify-center shrink-0 mt-0.5">
                          <Calculator className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                            {currentLocale === "tr"
                              ? "ECTS & Not Hesaplayıcı"
                              : currentLocale === "en"
                              ? "ECTS & Grade Calculator"
                              : "ECTS- & Notenrechner"}
                          </div>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                            Gewichtete Note &amp; Semester-Workload
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/abschlussnoten-rechner"
                        onClick={() => setIsToolsMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-rose-100/80 dark:bg-rose-950/60 text-[#E5322D] border border-rose-200/70 dark:border-rose-800/50 flex items-center justify-center shrink-0 mt-0.5">
                          <Target className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                            {currentLocale === "tr"
                              ? "Mezuniyet & Hedef Not Simülatörü"
                              : currentLocale === "en"
                              ? "Graduation Target Grade Calculator"
                              : "Wunschnote & Abschlussnoten"}
                          </div>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                            Rest-Schnitt, Thesis-Hebel &amp; Streichnoten
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/notenumrechner"
                        onClick={() => setIsToolsMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-sky-100/80 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 border border-sky-200/70 dark:border-sky-800/50 flex items-center justify-center shrink-0 mt-0.5">
                          <Globe className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                            Bayerische Formel (Ausland)
                          </div>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                            14 Länderskalen (CH, US, UK, TR) &amp; Erasmus
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/bafoeg-check"
                        onClick={() => setIsToolsMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-violet-100/80 dark:bg-violet-950/60 text-violet-700 dark:text-violet-400 border border-violet-200/70 dark:border-violet-800/50 flex items-center justify-center shrink-0 mt-0.5">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                            BAföG-Check, 20h &amp; KVdS
                          </div>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                            Formblatt 5 (4. Sem.), Flex-Sem. &amp; 556 €
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/gehaltsrechner"
                        onClick={() => setIsToolsMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/50 flex items-center justify-center shrink-0 mt-0.5">
                          <TrendingUp className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                            IG Metall &amp; DACH Gehaltsrechner
                          </div>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                            B.Sc. vs. M.Sc. Tarif &amp; Amortisation
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/master-check"
                        onClick={() => setIsToolsMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/50 flex items-center justify-center shrink-0 mt-0.5">
                          <Scale className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                            Master-Zulassungs- &amp; 300-ECTS
                          </div>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                            Auflagen-Risiko &amp; Bologna-Bilanz
                          </p>
                        </div>
                      </Link>
                    </div>

                    {/* Right Column: Verzeichnisse, Vergleich & Amt */}
                    <div className="space-y-1 pl-3">
                      <p className="px-2.5 pt-1 pb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                        Verzeichnisse, Vergleich &amp; Amt
                      </p>

                      <Link
                        href="/studiengaenge"
                        onClick={() => setIsToolsMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-indigo-100/80 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400 border border-indigo-200/70 dark:border-indigo-800/50 flex items-center justify-center shrink-0 mt-0.5">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                            700 Studiengänge &amp; Curricula
                          </div>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                            Alle DACH-Modulhandbücher mit ECTS &amp; Engpässen
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/hochschulen"
                        onClick={() => setIsToolsMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-amber-100/80 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200/70 dark:border-amber-800/50 flex items-center justify-center shrink-0 mt-0.5">
                          <GraduationCap className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                            125 DACH Hochschulen-Guides
                          </div>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                            TUM, RWTH, KIT, ETH Zürich, EPFL, TU Wien &amp; FH
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/vergleich"
                        onClick={() => setIsToolsMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-rose-100/80 dark:bg-rose-950/60 text-[#E5322D] dark:text-rose-400 border border-rose-200/70 dark:border-rose-800/50 flex items-center justify-center shrink-0 mt-0.5">
                          <ArrowLeftRight className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                            Studiengangs- &amp; Uni-Vergleich
                          </div>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                            TUM vs. RWTH vs. KIT, Uni vs. FH direkt vergleichen
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/vorlagen"
                        onClick={() => setIsToolsMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 flex items-center justify-center shrink-0 mt-0.5">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                            Prüfungsamt-Vorlagen (DIN-5008 PDF)
                          </div>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                            Muster-Anträge für Klausureinsicht, Frist &amp; Thesis
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/lexikon"
                        onClick={() => setIsToolsMenuOpen(false)}
                        className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 flex items-center justify-center shrink-0 mt-0.5">
                          <Network className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                            Studien- &amp; PO-Lexikon (50 Begriffe)
                          </div>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                            GOP, STEOP, Turnus, 300-ECTS-Regel &amp; Freiversuch
                          </p>
                        </div>
                      </Link>
                    </div>
                  </div>

                  {/* Mega-Menu Footer Search Bar */}
                  <div className="border-t border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsToolsMenuOpen(false);
                        setIsSearchOpen(true);
                      }}
                      className="w-full flex items-center justify-between gap-2 text-xs font-bold text-stone-700 dark:text-stone-200 hover:text-[#E5322D] transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Search className="w-3.5 h-3.5 text-[#E5322D]" />
                        <span>⌘K Globale Sofortsuche über 700 Studiengänge &amp; Tools</span>
                      </span>
                      <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded text-stone-500 dark:text-stone-400">
                        ⌘K / Strg+K
                      </kbd>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className="text-xs xl:text-sm font-semibold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2"
            >
              {t.nav.about}
            </Link>
          </div>

          {/* Right Side: Compact Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Globale Suche öffnen"
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-bold text-stone-700 dark:text-stone-200 hover:text-[#E5322D] dark:hover:text-white hover:bg-stone-100 dark:hover:bg-[#22201E] bg-white dark:bg-[#1C1B19] border border-stone-200 dark:border-stone-800 transition-colors cursor-pointer shadow-2xs"
            >
              <Search className="w-3.5 h-3.5 text-[#E5322D]" />
              <span className="hidden sm:inline">Suche...</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#FAF9F5] dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded text-stone-500 dark:text-stone-400">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />

            {/* Language Selector */}
            <div className="relative shrink-0" ref={langRef}>
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold text-stone-700 dark:text-stone-200 hover:text-[#1C1917] dark:hover:text-white hover:bg-stone-100 dark:hover:bg-[#22201E] bg-white dark:bg-[#1C1B19] border border-stone-200 dark:border-stone-800 transition-colors cursor-pointer shadow-2xs"
                aria-label="Sprache wählen / Dil seçin"
              >
                <span className="text-base leading-none">
                  {localeLabels[currentLocale].flag}
                </span>
                <span className="text-xs uppercase tracking-wider font-extrabold">
                  {currentLocale}
                </span>
                <ChevronDown
                  className={`w-3 h-3 text-stone-400 transition-transform duration-150 ${
                    isLangMenuOpen ? "rotate-180 text-[#E5322D]" : ""
                  }`}
                />
              </button>

              {isLangMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-36 rounded-xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 shadow-xl overflow-hidden py-1 z-50 animate-in fade-in duration-100">
                  {(Object.keys(localeLabels) as Locale[]).map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        onLocaleChange(loc);
                        setIsLangMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs text-left hover:bg-[#FAF9F5] dark:hover:bg-[#22201E] transition-colors cursor-pointer ${
                        currentLocale === loc
                          ? "text-[#E5322D] font-bold bg-rose-50/80 dark:bg-rose-950/40"
                          : "text-stone-700 dark:text-stone-300"
                      }`}
                    >
                      <span className="text-sm">{localeLabels[loc].flag}</span>
                      <span>{localeLabels[loc].label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Plans & Optional Login */}
            {onOpenAuth && (
              <div className="hidden sm:block">
                <UserMenu
                  t={t}
                  onOpenAuth={onOpenAuth}
                  onOpenSavedPlans={onOpenSavedPlans}
                />
              </div>
            )}

            {/* Primary CTA Button */}
            <button
              onClick={onOpenWorkspace}
              className="hidden sm:inline-flex items-center bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl shadow-xs hover:shadow-md transition-all active:scale-[0.98] shrink-0 cursor-pointer whitespace-nowrap"
            >
              {currentLocale === "tr"
                ? "Planlayıcıyı Aç →"
                : currentLocale === "en"
                ? "Open Planner →"
                : "Planer öffnen →"}
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white hover:bg-stone-100 dark:hover:bg-[#22201E] border border-transparent hover:border-stone-200 dark:hover:border-stone-800 transition-colors cursor-pointer"
              aria-label="Menü öffnen"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-[#E5322D]" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-16 bg-[#FAF9F5]/98 dark:bg-[#141312]/98 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 p-4 sm:p-5 space-y-4 shadow-2xl z-50 animate-in slide-in-from-top-2 duration-150 max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenWorkspace();
              }}
              className="w-full py-3 px-4 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-sm shadow-md text-center flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer"
            >
              <Network className="w-4 h-4" />
              <span>
                {currentLocale === "tr"
                  ? "Planlayıcıyı Hemen Aç"
                  : currentLocale === "en"
                  ? "Open Study Planner"
                  : "Studienplaner sofort öffnen"}
              </span>
            </button>

            <div className="space-y-1 pt-1">
              <Link
                href="/#studiengaenge"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-extrabold text-[#1C1917] dark:text-white hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>
                  {currentLocale === "tr"
                    ? "Doğrulanmış Hazır Bölümler"
                    : currentLocale === "en"
                    ? "Verified Programs"
                    : "Verifizierte Studiengänge"}
                </span>
                <GraduationCap className="w-4 h-4 text-[#E5322D]" />
              </Link>
              <Link
                href="/rechner"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>
                  {currentLocale === "tr"
                    ? "ECTS & Not Hesaplayıcı"
                    : currentLocale === "en"
                    ? "ECTS & Grade Calculator"
                    : "ECTS- & Notenrechner"}
                </span>
                <Calculator className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                href="/abschlussnoten-rechner"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>Wunschnote &amp; Abschlussnoten-Simulator</span>
                <Target className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                href="/notenumrechner"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>Auslandsnoten-Rechner (Bayerische Formel)</span>
                <Globe className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                href="/bafoeg-check"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>BAföG-Check, Werkstudent (20h) &amp; KVdS</span>
                <ShieldCheck className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                href="/gehaltsrechner"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>IG Metall &amp; DACH Gehaltsrechner</span>
                <TrendingUp className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                href="/vorlagen"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>Prüfungsamt- &amp; Thesis-Vorlagen</span>
                <FileText className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                href="/studiengaenge"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>700 Studiengänge &amp; Curricula</span>
                <BookOpen className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                href="/vergleich"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>Studiengangs-Vergleich</span>
                <ArrowLeftRight className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                href="/master-check"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>Master-Zulassungs-Check</span>
                <Scale className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                href="/hochschulen"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>125 Hochschulen (DACH)</span>
                <GraduationCap className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                href="/lexikon"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                <span>Studien- &amp; PO-Lexikon (A–Z)</span>
                <Network className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2.5 px-3 rounded-lg text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#22201E] transition-colors"
              >
                {t.nav.about}
              </Link>
            </div>

            {onOpenAuth && (
              <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex justify-center">
                <UserMenu
                  t={t}
                  onOpenAuth={() => {
                    setIsMobileMenuOpen(false);
                    onOpenAuth();
                  }}
                  onOpenSavedPlans={() => {
                    setIsMobileMenuOpen(false);
                    onOpenSavedPlans?.();
                  }}
                />
              </div>
            )}

            <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex items-center justify-center gap-4 text-xs text-stone-500 dark:text-stone-400">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenLegal("impressum");
                }}
                className="hover:underline cursor-pointer"
              >
                {t.nav.impressum}
              </button>
              <span>•</span>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenLegal("datenschutz");
                }}
                className="hover:underline cursor-pointer"
              >
                {t.nav.datenschutz}
              </button>
            </div>
          </div>
        )}
      </nav>
      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
