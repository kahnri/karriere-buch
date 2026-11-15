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
      <nav className="sticky top-0 z-50 bg-[#FAF9F5]/90 dark:bg-[#121211]/90 backdrop-blur-md border-b border-stone-200/80 dark:border-stone-800/80 font-sans h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-colors w-full max-w-[100vw]">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
          {/* Left: Clean Brand Wordmark */}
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
            <span className="text-lg font-black tracking-tight text-[#1C1917] dark:text-stone-100">
              Karriere<span className="text-[#E5322D]">Buch</span>
            </span>
          </Link>

          {/* Center: Clean 4-Item Student Navigation */}
          <div className="hidden lg:flex items-center gap-7 whitespace-nowrap">
            <Link
              href="/studiengaenge"
              className="text-[13px] font-semibold text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white transition-colors py-2"
            >
              {currentLocale === "tr"
                ? "Bölümler"
                : currentLocale === "en"
                ? "Programs"
                : "Studiengänge"}
            </Link>

            <Link
              href="/hochschulen"
              className="text-[13px] font-semibold text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white transition-colors py-2"
            >
              {currentLocale === "tr"
                ? "Üniversiteler"
                : currentLocale === "en"
                ? "Universities"
                : "Hochschulen"}
            </Link>

            <Link
              href="/vergleich"
              className="text-[13px] font-semibold text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white transition-colors py-2"
            >
              {currentLocale === "tr"
                ? "Karşılaştır"
                : currentLocale === "en"
                ? "Compare"
                : "Uni-Vergleich"}
            </Link>

            {/* Rechner & Tools Popover Menu */}
            <div className="relative" ref={toolsRef}>
              <button
                type="button"
                onClick={() => setIsToolsMenuOpen(!isToolsMenuOpen)}
                aria-expanded={isToolsMenuOpen}
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white transition-colors py-2 cursor-pointer"
              >
                <span>
                  {currentLocale === "tr"
                    ? "Araçlar & Hesaplayıcı"
                    : currentLocale === "en"
                    ? "Calculators & Tools"
                    : "Rechner & Tools"}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    isToolsMenuOpen ? "rotate-180 text-[#E5322D]" : "text-stone-400"
                  }`}
                />
              </button>

              {isToolsMenuOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-[600px] rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 shadow-2xl overflow-hidden z-50 animate-in fade-in duration-100">
                  <div className="grid grid-cols-2 divide-x divide-stone-200/70 dark:divide-stone-800 p-3 gap-2">
                    {/* Left Column: Rechner & Simulatoren */}
                    <div className="space-y-0.5 pr-2">
                      <p className="px-2.5 pt-1 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                        Rechner &amp; Simulatoren
                      </p>

                      {[
                        {
                          href: "/rechner",
                          icon: Calculator,
                          title:
                            currentLocale === "tr"
                              ? "ECTS & Not Hesaplayıcı"
                              : currentLocale === "en"
                              ? "ECTS & Grade Calculator"
                              : "ECTS- & Notenrechner",
                          desc: "Gewichtete Note & Semester-Workload",
                        },
                        {
                          href: "/abschlussnoten-rechner",
                          icon: Target,
                          title:
                            currentLocale === "tr"
                              ? "Mezuniyet Hedef Notu"
                              : currentLocale === "en"
                              ? "Target Grade Simulator"
                              : "Wunschnote & Abschlussnoten",
                          desc: "Rest-Schnitt, Thesis-Hebel & Streichnoten",
                        },
                        {
                          href: "/notenumrechner",
                          icon: Globe,
                          title: "Bayerische Formel (Ausland)",
                          desc: "14 Länderskalen (CH, US, UK, TR) & Erasmus",
                        },
                        {
                          href: "/bafoeg-check",
                          icon: ShieldCheck,
                          title: "BAföG-Check, 20h & KVdS",
                          desc: "Formblatt 5 (4. Sem.), Flex-Sem. & 556 €",
                        },
                        {
                          href: "/gehaltsrechner",
                          icon: TrendingUp,
                          title: "IG Metall & DACH Gehaltsrechner",
                          desc: "B.Sc. vs. M.Sc. Tarif & Amortisation",
                        },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsToolsMenuOpen(false)}
                            className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#22201E] transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 group-hover:bg-rose-50 dark:group-hover:bg-rose-950/50 group-hover:text-[#E5322D] dark:group-hover:text-rose-400 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                                {item.title}
                              </div>
                              <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Right Column: Verzeichnisse, Vergleich & Amt */}
                    <div className="space-y-0.5 pl-3">
                      <p className="px-2.5 pt-1 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                        Verzeichnisse &amp; Amt
                      </p>

                      {[
                        {
                          href: "/master-check",
                          icon: Scale,
                          title: "Master-Zulassungs- & 300-ECTS",
                          desc: "Auflagen-Risiko & Bologna-Bilanz",
                        },
                        {
                          href: "/studiengaenge",
                          icon: BookOpen,
                          title: "700 Studiengänge & Curricula",
                          desc: "Alle DACH-Modulhandbücher mit ECTS",
                        },
                        {
                          href: "/hochschulen",
                          icon: GraduationCap,
                          title: "125 DACH Hochschulen-Guides",
                          desc: "TUM, RWTH, KIT, ETH Zürich & mehr",
                        },
                        {
                          href: "/vorlagen",
                          icon: FileText,
                          title: "Prüfungsamt-Vorlagen (PDF)",
                          desc: "Muster-Anträge für Einsicht & Thesis",
                        },
                        {
                          href: "/lexikon",
                          icon: Network,
                          title: "Studien- & PO-Lexikon (50 Begriffe)",
                          desc: "GOP, STEOP, Turnus & Freiversuch",
                        },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsToolsMenuOpen(false)}
                            className="flex items-start gap-3 p-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#22201E] transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 group-hover:bg-rose-50 dark:group-hover:bg-rose-950/50 group-hover:text-[#E5322D] dark:group-hover:text-rose-400 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                                {item.title}
                              </div>
                              <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Mega-Menu Footer Search Bar */}
                  <div className="border-t border-stone-200/80 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsToolsMenuOpen(false);
                        setIsSearchOpen(true);
                      }}
                      className="w-full flex items-center justify-between gap-2 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Search className="w-3.5 h-3.5 text-[#E5322D]" />
                        <span>Globale Sofortsuche über 700 Studiengänge &amp; Tools</span>
                      </span>
                      <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded text-stone-500 dark:text-stone-400">
                        ⌘K
                      </kbd>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Raycast Search Pill, Controls & Rounded CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Globale Suche öffnen"
              className="inline-flex items-center justify-between gap-2 sm:w-36 xl:w-48 px-3 py-1.5 rounded-full bg-stone-100/80 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 text-xs text-stone-500 dark:text-stone-400 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 truncate">
                <Search className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <span className="hidden sm:inline truncate">Suche...</span>
              </span>
              <kbd className="hidden md:inline-block px-1.5 py-0.2 text-[10px] font-mono bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded text-stone-500 dark:text-stone-400 shrink-0">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle compact />

            {/* Language Selector */}
            <div className="relative shrink-0" ref={langRef}>
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 transition-colors cursor-pointer"
                aria-label="Sprache wählen / Dil seçin"
              >
                <span className="text-sm leading-none">
                  {localeLabels[currentLocale].flag}
                </span>
                <span className="text-[11px] uppercase tracking-wider font-bold">
                  {currentLocale}
                </span>
                <ChevronDown
                  className={`w-3 h-3 text-stone-400 transition-transform duration-150 ${
                    isLangMenuOpen ? "rotate-180 text-[#E5322D]" : ""
                  }`}
                />
              </button>

              {isLangMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-36 rounded-xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 shadow-xl overflow-hidden py-1 z-50 animate-in fade-in duration-100">
                  {(Object.keys(localeLabels) as Locale[]).map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        onLocaleChange(loc);
                        setIsLangMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs text-left hover:bg-[#FAF9F5] dark:hover:bg-[#22201E] transition-colors cursor-pointer ${
                        currentLocale === loc
                          ? "text-[#E5322D] font-bold bg-rose-50/70 dark:bg-rose-950/30"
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
              className="hidden sm:inline-flex items-center bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-xs px-4 py-2 rounded-full shadow-xs hover:shadow-md transition-all active:scale-[0.98] shrink-0 cursor-pointer whitespace-nowrap"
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
              className="lg:hidden p-2 rounded-full text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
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
          <div className="lg:hidden fixed inset-x-0 top-16 bg-[#FAF9F5]/98 dark:bg-[#121211]/98 backdrop-blur-md border-b border-stone-200/80 dark:border-stone-800 p-4 sm:p-5 space-y-4 shadow-2xl z-50 animate-in slide-in-from-top-2 duration-150 max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenWorkspace();
              }}
              className="w-full py-3 px-4 rounded-full bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-sm shadow-sm text-center flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer"
            >
              <Network className="w-4 h-4" />
              <span>
                {currentLocale === "tr"
                  ? "Planlayıcıyı Aç"
                  : currentLocale === "en"
                  ? "Open Study Planner"
                  : "Studienplaner öffnen"}
              </span>
            </button>

            <div className="space-y-1 pt-1">
              {[
                { href: "/studiengaenge", label: "700 Studiengänge & Curricula", icon: BookOpen },
                { href: "/hochschulen", label: "125 Hochschulen (DACH)", icon: GraduationCap },
                { href: "/vergleich", label: "Uni-Vergleich", icon: ArrowLeftRight },
                { href: "/rechner", label: "ECTS- & Notenrechner", icon: Calculator },
                { href: "/abschlussnoten-rechner", label: "Wunschnote & Abschlussnoten", icon: Target },
                { href: "/notenumrechner", label: "Bayerische Formel (Ausland)", icon: Globe },
                { href: "/bafoeg-check", label: "BAföG-Check, 20h & KVdS", icon: ShieldCheck },
                { href: "/gehaltsrechner", label: "IG Metall & Gehaltsrechner", icon: TrendingUp },
                { href: "/master-check", label: "Master-Zulassungs-Check", icon: Scale },
                { href: "/vorlagen", label: "Prüfungsamt-Vorlagen (PDF)", icon: FileText },
                { href: "/lexikon", label: "Studien- & PO-Lexikon (A–Z)", icon: Network },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#1E1D1B] transition-colors"
                  >
                    <span>{item.label}</span>
                    <Icon className="w-4 h-4 text-stone-400" />
                  </Link>
                );
              })}
              <Link
                href="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2.5 px-3 rounded-xl text-sm font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#1E1D1B] transition-colors"
              >
                {t.nav.about}
              </Link>
            </div>

            {onOpenAuth && (
              <div className="pt-2 border-t border-stone-200/80 dark:border-stone-800 flex justify-center">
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

            <div className="pt-2 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-center gap-4 text-xs text-stone-500 dark:text-stone-400">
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
