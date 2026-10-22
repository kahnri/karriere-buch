"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  Menu,
  X,
  Network,
  Gift,
  Calculator,
  GraduationCap,
  MessageSquare,
  FileText,
  Sparkles,
} from "lucide-react";
import { Locale, localeLabels, Translations } from "@/locales";
import { UserMenu } from "@/components/auth/UserMenu";
import { ThemeToggle } from "@/components/ThemeToggle";

interface NavbarProps {
  currentLocale: Locale;
  onLocaleChange: (loc: Locale) => void;
  t: Translations;
  onOpenWorkspace: () => void;
  onOpenLegal: (type: "impressum" | "datenschutz") => void;
  onOpenAuth?: () => void;
  onOpenUpgrade?: () => void;
  onOpenSavedPlans?: () => void;
  onOpenIndustryAnalysis?: () => void;
  onOpenReferral?: () => void;
  onOpenBilling?: () => void;
}

export function Navbar({
  currentLocale,
  onLocaleChange,
  t,
  onOpenWorkspace,
  onOpenLegal,
  onOpenAuth,
  onOpenUpgrade,
  onOpenSavedPlans,
  onOpenReferral,
  onOpenBilling,
}: NavbarProps) {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isToolsMenuOpen, setIsToolsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);

  // Close dropdown menus when clicking outside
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
    <nav className="sticky top-0 z-50 bg-[#FAF9F5]/95 dark:bg-[#141312]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 font-sans h-16 sm:h-[68px] px-3 sm:px-6 lg:px-8 flex items-center justify-between shadow-2xs transition-colors w-full max-w-[100vw]">
      <div className="max-w-[1520px] w-full mx-auto flex items-center justify-between gap-4">
        {/* Left Side: Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 group"
        >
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

        {/* Center: Clean 4-item navigation with Tools Popover */}
        <div className="hidden lg:flex items-center gap-7 whitespace-nowrap">
          <Link
            href="/#features"
            className="text-xs xl:text-sm font-semibold text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2"
          >
            {t.nav.features}
          </Link>

          {/* Studientools & Hochschulen Dropdown */}
          <div className="relative" ref={toolsRef}>
            <button
              type="button"
              onClick={() => setIsToolsMenuOpen(!isToolsMenuOpen)}
              className="inline-flex items-center gap-1.5 text-xs xl:text-sm font-semibold text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2 cursor-pointer"
            >
              <span>
                {currentLocale === "tr"
                  ? "Araçlar & Üniversiteler"
                  : currentLocale === "en"
                  ? "Tools & Universities"
                  : "Studientools & Hochschulen"}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  isToolsMenuOpen ? "rotate-180 text-[#E5322D]" : ""
                }`}
              />
            </button>

            {isToolsMenuOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-80 rounded-2xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 shadow-2xl p-2 z-50 animate-in fade-in duration-100 space-y-1">
                <Link
                  href="/rechner"
                  onClick={() => setIsToolsMenuOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#FDF2F2] dark:bg-[#381B1A] text-[#E5322D] flex items-center justify-center shrink-0 mt-0.5">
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
                      Gewichtete Note, Workload mit Werkstudentenjob & BAföG
                    </p>
                  </div>
                </Link>

                <Link
                  href="/gehaltsrechner"
                  onClick={() => setIsToolsMenuOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                      IG Metall & DACH Gehaltsrechner
                    </div>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                      Einstiegsgehalt (B.Sc. vs. M.Sc.) & Master-Amortisation
                    </p>
                  </div>
                </Link>

                <Link
                  href="/vorlagen"
                  onClick={() => setIsToolsMenuOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                      Prüfungsamt- & Thesis-Vorlagen
                    </div>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                      Muster-Mails für Abschlussarbeit, Klausureinsicht & MEP
                    </p>
                  </div>
                </Link>

                <Link
                  href="/hochschulen"
                  onClick={() => setIsToolsMenuOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-100/80 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                      DACH Hochschulen (12 Unis)
                    </div>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                      TU Dortmund, RWTH, TUM, KIT, FH Dortmund, ETH Zürich, TU Wien
                    </p>
                  </div>
                </Link>

                <Link
                  href="/lexikon"
                  onClick={() => setIsToolsMenuOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#242220] transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Network className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                      Studien- & PO-Lexikon (A–Z)
                    </div>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 whitespace-normal leading-snug mt-0.5">
                      GOP, STEOP, Turnus, 300-ECTS-Regel & Freiversuch erklärt
                    </p>
                  </div>
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/forum"
            className="text-xs xl:text-sm font-extrabold text-[#1C1917] dark:text-white hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2 inline-flex items-center gap-1.5"
          >
            <span>Forum</span>
            <span className="px-1.5 py-0.5 text-[9px] font-black uppercase rounded-md bg-[#FDF2F2] dark:bg-[#381B1A] text-[#E5322D] border border-[#E5322D]/30">
              DE
            </span>
          </Link>

          <Link
            href="/#pricing"
            className="text-xs xl:text-sm font-semibold text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2"
          >
            {t.nav.pricing}
          </Link>

          <Link
            href="/about"
            className="text-xs xl:text-sm font-semibold text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2"
          >
            {t.nav.about}
          </Link>
        </div>

        {/* Right Side: Compact Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Theme Switcher */}
          <ThemeToggle />

          {/* Language Selector */}
          <div className="relative shrink-0" ref={langRef}>
            <button
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#374151] dark:text-[#D1D5DB] hover:text-[#111827] dark:hover:text-white hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] border border-[#E5E7EB] dark:border-[#262A33] transition-colors cursor-pointer shadow-2xs"
              aria-label="Sprache wählen / Dil seçin"
            >
              <span className="text-base leading-none">
                {localeLabels[currentLocale].flag}
              </span>
              <span className="text-xs uppercase tracking-wider font-extrabold">
                {currentLocale}
              </span>
              <ChevronDown
                className={`w-3 h-3 text-[#9CA3AF] transition-transform duration-150 ${
                  isLangMenuOpen ? "rotate-180 text-[#E5322D]" : ""
                }`}
              />
            </button>

            {isLangMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-36 rounded-xl bg-white dark:bg-[#1A1D24] border border-[#E5E7EB] dark:border-[#262A33] shadow-xl overflow-hidden py-1 z-50 animate-in fade-in duration-100">
                {(Object.keys(localeLabels) as Locale[]).map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      onLocaleChange(loc);
                      setIsLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs text-left hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors cursor-pointer ${
                      currentLocale === loc
                        ? "text-[#E5322D] font-bold bg-[#FDF2F2] dark:bg-[#381B1A]"
                        : "text-[#4B5563] dark:text-[#D1D5DB]"
                    }`}
                  >
                    <span className="text-sm">{localeLabels[loc].flag}</span>
                    <span>{localeLabels[loc].label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Compact Referral Pill */}
          {onOpenReferral && (
            <button
              onClick={onOpenReferral}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50/80 dark:from-amber-950/40 dark:to-orange-950/20 hover:from-amber-100 hover:to-orange-100 dark:hover:from-amber-900/50 dark:hover:to-orange-900/30 border border-amber-300/80 dark:border-amber-700/60 text-amber-950 dark:text-amber-300 text-xs font-extrabold transition-all shadow-2xs cursor-pointer shrink-0"
              title="Kommilitonen einladen & 1 Monat PRO gratis sichern"
            >
              <Gift className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span className="hidden xl:inline">
                {currentLocale === "tr"
                  ? "1 Ay PRO"
                  : currentLocale === "en"
                  ? "Free PRO"
                  : "Gratis PRO"}
              </span>
            </button>
          )}

          {/* User Menu / Profile */}
          {onOpenAuth && (
            <div className="hidden sm:block">
              <UserMenu
                t={t}
                onOpenAuth={onOpenAuth}
                onOpenUpgrade={onOpenUpgrade}
                onOpenSavedPlans={onOpenSavedPlans}
                onOpenReferral={onOpenReferral}
                onOpenBilling={onOpenBilling}
              />
            </div>
          )}

          {/* Primary CTA Button */}
          <button
            onClick={onOpenWorkspace}
            className="hidden sm:inline-flex items-center bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl shadow-xs hover:shadow-md transition-all active:scale-[0.98] shrink-0 cursor-pointer whitespace-nowrap"
          >
            {t.nav.openWorkspace}
          </button>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] border border-transparent hover:border-[#E5E7EB] dark:hover:border-[#262A33] transition-colors cursor-pointer"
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
        <div className="lg:hidden fixed inset-x-0 top-16 bg-white/98 dark:bg-[#12141A]/98 backdrop-blur-md border-b border-[#E5E7EB] dark:border-[#262A33] p-4 sm:p-5 space-y-4 shadow-2xl z-50 animate-in slide-in-from-top-2 duration-150 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {/* Primary Action Button at Top of Mobile Drawer */}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenWorkspace();
            }}
            className="w-full py-3 px-4 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-sm uppercase tracking-wider shadow-md text-center flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer"
          >
            <Network className="w-4 h-4" />
            <span>{t.nav.openWorkspace}</span>
          </button>

          {/* Mobile Referral CTA */}
          {onOpenReferral && (
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenReferral();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/20 border border-amber-300 dark:border-amber-700/60 text-amber-950 dark:text-amber-300 font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <Gift className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>
                {currentLocale === "tr"
                  ? "🎁 Arkadaşını Davet Et (1 Ay PRO Kazan)"
                  : currentLocale === "en"
                  ? "🎁 Invite Classmates (Get 1 Month PRO)"
                  : "🎁 Kommilitonen einladen (1 Monat PRO gratis)"}
              </span>
            </button>
          )}

          {/* Navigation Links */}
          <div className="space-y-1 pt-1">
            <Link
              href="/forum"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-extrabold text-[#E5322D] bg-[#FDF2F2]/60 dark:bg-[#381B1A]/40 transition-colors"
            >
              <span>Studierenden-Forum (DE)</span>
              <MessageSquare className="w-4 h-4" />
            </Link>
            <Link
              href="/rechner"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors"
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
              href="/hochschulen"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors"
            >
              <span>
                {currentLocale === "tr"
                  ? "Üniversiteler (DACH)"
                  : currentLocale === "en"
                  ? "Universities (DACH)"
                  : "Hochschulen (DACH)"}
              </span>
              <GraduationCap className="w-4 h-4 text-stone-400" />
            </Link>
            <Link
              href="/#features"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors"
            >
              {t.nav.features}
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors"
            >
              {t.nav.howItWorks}
            </Link>
            <Link
              href="/#pricing"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors"
            >
              {t.nav.pricing}
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors"
            >
              {t.nav.about}
            </Link>
          </div>

          {/* Mobile User Menu / Sign In */}
          {onOpenAuth && (
            <div className="pt-2 border-t border-[#E5E7EB] dark:border-[#262A33] flex justify-center">
              <UserMenu
                t={t}
                onOpenAuth={() => {
                  setIsMobileMenuOpen(false);
                  onOpenAuth();
                }}
                onOpenUpgrade={() => {
                  setIsMobileMenuOpen(false);
                  onOpenUpgrade?.();
                }}
                onOpenSavedPlans={() => {
                  setIsMobileMenuOpen(false);
                  onOpenSavedPlans?.();
                }}
                onOpenReferral={() => {
                  setIsMobileMenuOpen(false);
                  onOpenReferral?.();
                }}
                onOpenBilling={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBilling?.();
                }}
              />
            </div>
          )}

          {/* Legal Links in Mobile Drawer */}
          <div className="pt-2 border-t border-[#E5E7EB] dark:border-[#262A33] flex items-center justify-center gap-4 text-xs text-[#888888] dark:text-[#777777]">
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
  );
}
