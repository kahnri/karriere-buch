"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  ChevronDown,
  Menu,
  X,
  Network,
  BarChart3,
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
  onOpenIndustryAnalysis,
}: NavbarProps) {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);

  // Close language menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-[#12141A]/95 backdrop-blur-md border-b border-[#E5E7EB] dark:border-[#262A33] font-sans h-16 sm:h-[68px] px-3 sm:px-6 lg:px-8 flex items-center justify-between shadow-2xs transition-colors w-full max-w-[100vw]">
      <div className="max-w-[1600px] w-full mx-auto flex items-center justify-between gap-4">
        
        {/* Left Side: Language Selector (Far Left) + Brand Logo */}
        <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
          {/* Language Selector placed on the FAR LEFT */}
          <div className="relative shrink-0" ref={langRef}>
            <button
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#374151] dark:text-[#D1D5DB] hover:text-[#111827] dark:hover:text-white hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] border border-[#E5E7EB] dark:border-[#262A33] transition-colors cursor-pointer shadow-2xs"
              aria-label="Sprache wählen / Dil seçin"
            >
              <span className="text-base leading-none">{localeLabels[currentLocale].flag}</span>
              <span className="text-xs uppercase tracking-wider font-extrabold">{currentLocale}</span>
              <ChevronDown className={`w-3 h-3 text-[#9CA3AF] transition-transform duration-150 ${isLangMenuOpen ? "rotate-180 text-[#E5322D]" : ""}`} />
            </button>

            {isLangMenuOpen && (
              <div className="absolute left-0 mt-1.5 w-36 rounded-xl bg-white dark:bg-[#1A1D24] border border-[#E5E7EB] dark:border-[#262A33] shadow-xl overflow-hidden py-1 z-50 animate-in fade-in duration-100">
                {(Object.keys(localeLabels) as Locale[]).map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      onLocaleChange(loc);
                      setIsLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs text-left hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors cursor-pointer ${
                      currentLocale === loc ? "text-[#E5322D] font-bold bg-[#FDF2F2] dark:bg-[#381B1A]" : "text-[#4B5563] dark:text-[#D1D5DB]"
                    }`}
                  >
                    <span className="text-sm">{localeLabels[loc].flag}</span>
                    <span>{localeLabels[loc].label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Subtle Vertical Divider */}
          <div className="h-5 w-px bg-[#E5E7EB] dark:bg-[#262A33] shrink-0" />

          {/* Logo with uploaded brand logo */}
          <a href="#" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group">
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden shadow-xs group-hover:scale-105 transition-transform border border-[#E5E7EB] dark:border-[#333742] bg-white dark:bg-[#1A1D24] flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="KarriereBuch Logo"
                width={36}
                height={36}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <span className="text-lg sm:text-xl font-black tracking-tight text-[#111827] dark:text-white truncate">
              Karriere<span className="text-[#E5322D]">Buch</span>
            </span>
          </a>
        </div>

        {/* Center: Simplified, uncrowded navigation links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          <a
            href="#how-it-works"
            className="text-xs xl:text-sm font-semibold text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2"
          >
            {t.nav.howItWorks}
          </a>
          <a
            href="#features"
            className="text-xs xl:text-sm font-semibold text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2"
          >
            {t.nav.features}
          </a>
          <a
            href="#pricing"
            className="text-xs xl:text-sm font-semibold text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2"
          >
            {t.nav.pricing}
          </a>
          {onOpenIndustryAnalysis && (
            <button
              onClick={onOpenIndustryAnalysis}
              className="text-xs xl:text-sm font-semibold text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2 flex items-center gap-1.5 cursor-pointer"
            >
              <span>{t.industry.navToolTitle}</span>
              <span className="text-[8px] font-black uppercase px-1 py-0.2 rounded bg-amber-400 text-amber-950">
                PRO
              </span>
            </button>
          )}
          <a
            href="#about"
            className="text-xs xl:text-sm font-semibold text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors py-2"
          >
            {t.nav.about}
          </a>
        </div>

        {/* Right Side: Theme Switcher, User Menu, Primary CTA, Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Theme Switcher */}
          <ThemeToggle />

          {/* User Menu / Profile (Desktop & Tablet) */}
          {onOpenAuth && (
            <div className="hidden sm:block">
              <UserMenu
                t={t}
                onOpenAuth={onOpenAuth}
                onOpenUpgrade={onOpenUpgrade}
                onOpenSavedPlans={onOpenSavedPlans}
              />
            </div>
          )}

          {/* Clean Primary CTA Button */}
          <button
            onClick={onOpenWorkspace}
            className="hidden sm:inline-flex items-center bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl shadow-xs hover:shadow-md transition-all active:scale-[0.98] shrink-0 cursor-pointer"
          >
            {t.nav.openWorkspace}
          </button>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] border border-transparent hover:border-[#E5E7EB] dark:hover:border-[#262A33] transition-colors cursor-pointer"
            aria-label="Menü öffnen"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 text-[#E5322D]" /> : <Menu className="w-5 h-5" />}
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

          {/* Navigation Links */}
          <div className="space-y-1 pt-1">
            <a
              href="#how-it-works"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors"
            >
              {t.nav.howItWorks}
            </a>
            <a
              href="#features"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors"
            >
              {t.nav.features}
            </a>
            <a
              href="#pricing"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors"
            >
              {t.nav.pricing}
            </a>
            {onOpenIndustryAnalysis && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenIndustryAnalysis();
                }}
                className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-bold text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30 flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  <span>{t.industry.navToolTitle}</span>
                </div>
                <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-amber-400 text-amber-950">
                  PRO
                </span>
              </button>
            )}
            <a
              href="#about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F8] dark:hover:bg-[#22252D] transition-colors"
            >
              {t.nav.about}
            </a>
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
