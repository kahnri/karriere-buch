"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  GraduationCap,
  ChevronDown,
  Grip,
  Menu,
  X,
  Network,
  Calculator,
  ShieldCheck,
  ExternalLink,
  Sparkles,
  FileText,
  CheckCircle2,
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
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const [isAppsGridOpen, setIsAppsGridOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toolsRef = useRef<HTMLDivElement>(null);
  const appsRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (toolsRef.current && !toolsRef.current.contains(event.target as Node)) {
        setIsToolsOpen(false);
      }
      if (appsRef.current && !appsRef.current.contains(event.target as Node)) {
        setIsAppsGridOpen(false);
      }
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-[#121212] border-b border-[#E6E0D2] dark:border-[#262626] font-sans h-16 sm:h-[68px] px-3 sm:px-4 lg:px-8 flex items-center justify-between shadow-2xs transition-colors w-full max-w-[100vw]">
      <div className="max-w-[1600px] w-full mx-auto flex items-center justify-between gap-2">
        {/* Left Side: Logo & Main Tool Links */}
        <div className="flex items-center gap-4 xl:gap-8 min-w-0">
          {/* Logo with custom uploaded brand logo */}
          <a href="#" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group">
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden shadow-xs group-hover:scale-105 transition-transform border border-[#E6E0D2] dark:border-[#333333] bg-white dark:bg-[#1A1A1A] flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="KarriereBuch Logo"
                width={36}
                height={36}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <span className="text-lg sm:text-2xl font-black tracking-tight text-[#121212] dark:text-white truncate">
              Karriere<span className="text-[#E5322D]">Buch</span>
            </span>
          </a>

          {/* Desktop Navigation Links (Uppercase, Bold, Clean Spacing like iLovePDF) */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {/* 1. MÜFREDAT HARİTASI */}
            <button
              onClick={onOpenWorkspace}
              className="text-[12px] xl:text-[13px] font-bold tracking-wider text-[#333333] dark:text-[#D1D5DB] hover:text-[#E5322D] dark:hover:text-[#EF4444] uppercase transition-colors py-2 flex items-center gap-1.5 cursor-pointer"
            >
              <span>{t.nav.curriculumMap}</span>
            </button>

            {/* 2. NASIL ÇALIŞIR */}
            <a
              href="#how-it-works"
              className="text-[12px] xl:text-[13px] font-bold tracking-wider text-[#333333] dark:text-[#D1D5DB] hover:text-[#E5322D] dark:hover:text-[#EF4444] uppercase transition-colors py-2"
            >
              {t.nav.howItWorks}
            </a>

            {/* 3. ÖZELLİKLER */}
            <a
              href="#features"
              className="text-[12px] xl:text-[13px] font-bold tracking-wider text-[#333333] dark:text-[#D1D5DB] hover:text-[#E5322D] dark:hover:text-[#EF4444] uppercase transition-colors py-2"
            >
              {t.nav.features}
            </a>

            {/* 4. FİYATLANDIRMA */}
            <a
              href="#pricing"
              className="text-[12px] xl:text-[13px] font-bold tracking-wider text-[#333333] dark:text-[#D1D5DB] hover:text-[#E5322D] dark:hover:text-[#EF4444] uppercase transition-colors py-2"
            >
              {t.nav.pricing}
            </a>

            {/* 5. TÜM ARAÇLAR ⌵ (Dropdown like ALLE PDF-TOOLS) */}
            <div className="relative" ref={toolsRef}>
              <button
                onClick={() => setIsToolsOpen(!isToolsOpen)}
                className={`text-[12px] xl:text-[13px] font-bold tracking-wider uppercase transition-colors py-2 flex items-center gap-1 cursor-pointer ${
                  isToolsOpen ? "text-[#E5322D]" : "text-[#333333] dark:text-[#D1D5DB] hover:text-[#E5322D] dark:hover:text-[#EF4444]"
                }`}
              >
                <span>{t.nav.allTools}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isToolsOpen ? "rotate-180 text-[#E5322D]" : ""}`} />
              </button>

              {/* Tools Dropdown Popover */}
              {isToolsOpen && (
                <div className="absolute left-0 mt-2 w-72 rounded-xl bg-white dark:bg-[#181818] border border-[#E6E0D2] dark:border-[#2E2E2E] shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#888888] dark:text-[#A3A3A3] border-b border-[#F1EDE2] dark:border-[#2E2E2E]">
                    {t.nav.toolsTitle}
                  </div>
                  <button
                    onClick={() => {
                      setIsToolsOpen(false);
                      onOpenWorkspace();
                    }}
                    className="w-full px-3.5 py-2.5 text-left text-xs font-semibold text-[#121212] dark:text-[#F5F5F5] hover:bg-[#F8F6F0] dark:hover:bg-[#242424] flex items-center gap-2.5 transition-colors"
                  >
                    <Network className="w-4 h-4 text-[#E5322D]" />
                    <div>
                      <p className="font-bold">{t.nav.curriculumMap}</p>
                      <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3] font-normal">{t.nav.curriculumMapDesc}</p>
                    </div>
                  </button>

                  <a
                    href="#how-it-works"
                    onClick={() => setIsToolsOpen(false)}
                    className="w-full px-3.5 py-2.5 text-left text-xs font-semibold text-[#121212] dark:text-[#F5F5F5] hover:bg-[#F8F6F0] dark:hover:bg-[#242424] flex items-center gap-2.5 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#121212] dark:text-[#F5F5F5]" />
                    <div>
                      <p className="font-bold">{t.nav.rulesValidatorTitle}</p>
                      <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3] font-normal">{t.nav.rulesValidatorDesc}</p>
                    </div>
                  </a>

                  {onOpenIndustryAnalysis && (
                    <button
                      onClick={() => {
                        setIsToolsOpen(false);
                        onOpenIndustryAnalysis();
                      }}
                      className="w-full px-3.5 py-2.5 text-left text-xs font-semibold text-[#121212] dark:text-[#F5F5F5] hover:bg-[#F8F6F0] dark:hover:bg-[#242424] flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <BarChart3 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <p className="font-bold">{t.industry.navToolTitle}</p>
                          <span className="text-[8px] font-black uppercase px-1 py-0.2 rounded bg-amber-400 text-amber-950">
                            PRO
                          </span>
                        </div>
                        <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3] font-normal">{t.industry.navToolDesc}</p>
                      </div>
                    </button>
                  )}

                  <a
                    href="#pricing"
                    onClick={() => setIsToolsOpen(false)}
                    className="w-full px-3.5 py-2.5 text-left text-xs font-semibold text-[#121212] dark:text-[#F5F5F5] hover:bg-[#F8F6F0] dark:hover:bg-[#242424] flex items-center gap-2.5 transition-colors"
                  >
                    <Calculator className="w-4 h-4 text-[#121212] dark:text-[#F5F5F5]" />
                    <div>
                      <p className="font-bold">{t.nav.packagesTitle}</p>
                      <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3] font-normal">{t.nav.packagesDesc}</p>
                    </div>
                  </a>

                  <div className="border-t border-[#F1EDE2] dark:border-[#2E2E2E] my-1"></div>

                  <a
                    href="#about"
                    onClick={() => setIsToolsOpen(false)}
                    className="w-full px-3.5 py-2 text-left text-xs text-[#555555] dark:text-[#CCCCCC] hover:bg-[#F8F6F0] dark:hover:bg-[#242424] flex items-center justify-between"
                  >
                    <span>{t.nav.about}</span>
                    <ExternalLink className="w-3 h-3 text-[#888888]" />
                  </a>

                  <button
                    onClick={() => {
                      setIsToolsOpen(false);
                      onOpenLegal("impressum");
                    }}
                    className="w-full px-3.5 py-1.5 text-left text-xs text-[#737373] dark:text-[#A3A3A3] hover:bg-[#F8F6F0] dark:hover:bg-[#242424]"
                  >
                    {t.nav.impressum}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Theme, Language, CTA Button, Apps Launcher, Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Theme Switcher */}
          <ThemeToggle />

          {/* Language Switcher (Text Button with Flag) */}
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-bold text-[#333333] dark:text-[#E0E0E0] hover:text-[#121212] dark:hover:text-white hover:bg-[#F8F6F0] dark:hover:bg-[#222222] transition-colors cursor-pointer"
              aria-label="Sprache wählen"
            >
              <span className="text-sm leading-none">{localeLabels[currentLocale].flag}</span>
              <span className="text-xs uppercase tracking-wider hidden sm:inline">{currentLocale}</span>
              <ChevronDown className="w-3 h-3 text-[#737373] dark:text-[#A3A3A3]" />
            </button>

            {isLangMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-36 rounded-xl bg-white dark:bg-[#1A1A1A] border border-[#E6E0D2] dark:border-[#2E2E2E] shadow-xl overflow-hidden py-1 z-50 animate-in fade-in duration-100">
                {(Object.keys(localeLabels) as Locale[]).map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      onLocaleChange(loc);
                      setIsLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-xs text-left hover:bg-[#F8F6F0] dark:hover:bg-[#242424] transition-colors cursor-pointer ${
                      currentLocale === loc ? "text-[#E5322D] font-bold bg-[#FDF2F2] dark:bg-[#381B1A]" : "text-[#555555] dark:text-[#CCCCCC]"
                    }`}
                  >
                    <span>{localeLabels[loc].flag}</span>
                    <span>{localeLabels[loc].label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Menu / Sign In (Desktop / Tablet) */}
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

          {/* Primary Action Button (Shown on tablet/desktop, inside mobile drawer for phone) */}
          <button
            onClick={onOpenWorkspace}
            className="hidden sm:inline-flex items-center bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-xs sm:text-[13px] tracking-wider uppercase px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg shadow-xs transition-all active:scale-[0.98] shrink-0 cursor-pointer"
          >
            {t.nav.openWorkspace}
          </button>

          {/* 9-Dot Apps Launcher (Tablet/Desktop) */}
          <div className="relative hidden sm:block" ref={appsRef}>
            <button
              onClick={() => setIsAppsGridOpen(!isAppsGridOpen)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isAppsGridOpen ? "bg-[#F1EDE2] dark:bg-[#262626] text-[#121212] dark:text-white" : "text-[#555555] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F8F6F0] dark:hover:bg-[#222222]"
              }`}
              title={t.nav.toolsTitle}
            >
              <Grip className="w-5 h-5" />
            </button>

            {/* Apps Grid Popover */}
            {isAppsGridOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white dark:bg-[#181818] border border-[#E6E0D2] dark:border-[#2E2E2E] shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between pb-3 border-b border-[#F1EDE2] dark:border-[#2E2E2E] mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#121212] dark:text-white">{t.nav.suiteTitle}</span>
                  <span className="text-[10px] font-mono text-[#888888] dark:text-[#A3A3A3]">v1.21</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      setIsAppsGridOpen(false);
                      onOpenWorkspace();
                    }}
                    className="p-3 rounded-xl border border-[#E6E0D2] dark:border-[#2E2E2E] hover:border-[#121212] dark:hover:border-white hover:bg-[#F8F6F0] dark:hover:bg-[#242424] text-left transition-all group cursor-pointer"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#F1EDE2] dark:bg-[#2A2A2A] text-[#121212] dark:text-white flex items-center justify-center mb-2 group-hover:bg-[#121212] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#121212] transition-colors">
                      <Network className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-bold text-[#121212] dark:text-white">{t.nav.curriculumMap}</p>
                    <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">{t.nav.curriculumMapDesc}</p>
                  </button>

                  <a
                    href="#how-it-works"
                    onClick={() => setIsAppsGridOpen(false)}
                    className="p-3 rounded-xl border border-[#E6E0D2] dark:border-[#2E2E2E] hover:border-[#121212] dark:hover:border-white hover:bg-[#F8F6F0] dark:hover:bg-[#242424] text-left transition-all group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#F1EDE2] dark:bg-[#2A2A2A] text-[#121212] dark:text-white flex items-center justify-center mb-2 group-hover:bg-[#121212] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#121212] transition-colors">
                      <FileText className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-bold text-[#121212] dark:text-white">{t.nav.pdfAnalysisTitle}</p>
                    <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">{t.nav.pdfAnalysisDesc}</p>
                  </a>

                  <a
                    href="#pricing"
                    onClick={() => setIsAppsGridOpen(false)}
                    className="p-3 rounded-xl border border-[#E6E0D2] dark:border-[#2E2E2E] hover:border-[#121212] dark:hover:border-white hover:bg-[#F8F6F0] dark:hover:bg-[#242424] text-left transition-all group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#F1EDE2] dark:bg-[#2A2A2A] text-[#121212] dark:text-white flex items-center justify-center mb-2 group-hover:bg-[#121212] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#121212] transition-colors">
                      <Calculator className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-bold text-[#121212] dark:text-white">{t.nav.pricingTitle}</p>
                    <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">{t.nav.pricingDesc}</p>
                  </a>

                  {onOpenIndustryAnalysis && (
                    <button
                      onClick={() => {
                        setIsAppsGridOpen(false);
                        onOpenIndustryAnalysis();
                      }}
                      className="p-3 rounded-xl border border-amber-300 dark:border-amber-700/60 bg-amber-50/40 dark:bg-amber-950/20 hover:border-amber-400 dark:hover:border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40 text-left transition-all group cursor-pointer"
                    >
                      <div className="w-7 h-7 rounded-lg bg-amber-400 text-amber-950 flex items-center justify-center mb-2 shadow-2xs">
                        <BarChart3 className="w-4 h-4" />
                      </div>
                      <div className="flex items-center gap-1">
                        <p className="text-xs font-bold text-[#121212] dark:text-white">{t.industry.navToolTitle}</p>
                        <span className="text-[7px] font-black uppercase px-1 rounded bg-amber-400 text-amber-950">PRO</span>
                      </div>
                      <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3] line-clamp-1">{t.industry.navToolDesc}</p>
                    </button>
                  )}

                  <a
                    href="#about"
                    onClick={() => setIsAppsGridOpen(false)}
                    className="p-3 rounded-xl border border-[#E6E0D2] dark:border-[#2E2E2E] hover:border-[#121212] dark:hover:border-white hover:bg-[#F8F6F0] dark:hover:bg-[#242424] text-left transition-all group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#F1EDE2] dark:bg-[#2A2A2A] text-[#121212] dark:text-white flex items-center justify-center mb-2 group-hover:bg-[#121212] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#121212] transition-colors">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-bold text-[#121212] dark:text-white">{t.nav.aboutTitle}</p>
                    <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">{t.nav.aboutDesc}</p>
                  </a>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#F1EDE2] dark:border-[#2E2E2E] flex items-center justify-between text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                  <button onClick={() => { setIsAppsGridOpen(false); onOpenLegal("impressum"); }} className="hover:underline">
                    {t.nav.impressum}
                  </button>
                  <span>•</span>
                  <button onClick={() => { setIsAppsGridOpen(false); onOpenLegal("datenschutz"); }} className="hover:underline">
                    {t.nav.datenschutz}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#333333] dark:text-[#E0E0E0] hover:text-[#121212] dark:hover:text-white hover:bg-[#F8F6F0] dark:hover:bg-[#222222] transition-colors cursor-pointer"
            aria-label="Menü öffnen"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6 text-[#E5322D]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bg-white/98 dark:bg-[#141414]/98 backdrop-blur-md border-b border-[#E6E0D2] dark:border-[#262626] p-4 sm:p-5 space-y-4 shadow-2xl z-50 animate-in slide-in-from-top-2 duration-150 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {/* Brand header in mobile drawer */}
          <div className="flex items-center gap-3 pb-3 border-b border-[#F1EDE2] dark:border-[#262626]">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-xs border border-[#E6E0D2] dark:border-[#333333] bg-white dark:bg-[#1A1A1A] flex items-center justify-center shrink-0">
              <Image
                src="/logo.png"
                alt="KarriereBuch Logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-[#121212] dark:text-white">
                Karriere<span className="text-[#E5322D]">Buch</span>
              </span>
              <p className="text-[10px] text-[#737373] dark:text-[#888888] font-medium">Dein Studium. Dein Plan. Deine Zukunft.</p>
            </div>
          </div>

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
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenWorkspace();
              }}
              className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-bold uppercase tracking-wider text-[#121212] dark:text-white hover:bg-[#F8F6F0] dark:hover:bg-[#222222] flex items-center justify-between transition-colors cursor-pointer"
            >
              <span>{t.nav.curriculumMap}</span>
              <Network className="w-4 h-4 text-[#E5322D]" />
            </button>
            <a
              href="#how-it-works"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold uppercase tracking-wider text-[#444444] dark:text-[#D1D5DB] hover:bg-[#F8F6F0] dark:hover:bg-[#222222] transition-colors"
            >
              {t.nav.howItWorks}
            </a>
            <a
              href="#features"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold uppercase tracking-wider text-[#444444] dark:text-[#D1D5DB] hover:bg-[#F8F6F0] dark:hover:bg-[#222222] transition-colors"
            >
              {t.nav.features}
            </a>
            <a
              href="#pricing"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-bold uppercase tracking-wider text-[#444444] dark:text-[#D1D5DB] hover:bg-[#F8F6F0] dark:hover:bg-[#222222] transition-colors"
            >
              {t.nav.pricing}
            </a>
            {onOpenIndustryAnalysis && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenIndustryAnalysis();
                }}
                className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30 flex items-center justify-between transition-colors cursor-pointer"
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
              className="block py-2.5 px-3 rounded-lg text-sm font-bold uppercase tracking-wider text-[#444444] dark:text-[#D1D5DB] hover:bg-[#F8F6F0] dark:hover:bg-[#222222] transition-colors"
            >
              {t.nav.about}
            </a>
          </div>

          {/* Mobile Language Selector */}
          <div className="pt-2 border-t border-[#F1EDE2] dark:border-[#262626]">
            <p className="text-[10px] uppercase font-bold text-[#888888] dark:text-[#777777] mb-2 px-1">
              Sprache / Dil / Language
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(localeLabels) as Locale[]).map((loc) => (
                <button
                  key={loc}
                  onClick={() => {
                    onLocaleChange(loc);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    currentLocale === loc
                      ? "bg-[#121212] dark:bg-white text-white dark:text-[#121212] shadow-xs"
                      : "bg-[#F8F6F0] dark:bg-[#222222] text-[#555555] dark:text-[#CCCCCC] hover:text-[#121212] dark:hover:text-white"
                  }`}
                >
                  <span className="text-sm leading-none">{localeLabels[loc].flag}</span>
                  <span className="text-xs uppercase">{loc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile User Menu / Sign In */}
          {onOpenAuth && (
            <div className="pt-2 border-t border-[#F1EDE2] dark:border-[#262626] flex justify-center">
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
          <div className="pt-2 border-t border-[#F1EDE2] dark:border-[#262626] flex items-center justify-center gap-4 text-xs text-[#888888] dark:text-[#777777]">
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
