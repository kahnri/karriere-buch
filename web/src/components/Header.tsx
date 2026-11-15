"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CareerTarget } from "@/types/curriculum";
import {
  Briefcase,
  Compass,
  Search,
  Calendar,
  BarChart3,
  Share2,
  Check,
} from "lucide-react";
import { Locale, Translations } from "@/locales";
import { LanguageSelector } from "@/components/LanguageSelector";
import { UserMenu } from "@/components/auth/UserMenu";
import { ThemeToggle } from "@/components/ThemeToggle";

interface HeaderProps {
  profiles: string[];
  selectedProfile: string;
  onSelectProfile: (profile: string) => void;
  careers: CareerTarget[];
  selectedCareerId: string;
  onSelectCareer: (careerId: string) => void;
  startTurnus: "WiSe" | "SoSe";
  onToggleTurnus: (turnus: "WiSe" | "SoSe") => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  currentLocale: Locale;
  onLocaleChange: (locale: Locale) => void;
  t: Translations;
  programSubtitle?: string;
  programVersion?: string;
  onOpenAuth?: () => void;
  onOpenIndustryAnalysis?: () => void;
  onOpenSavedPlans?: () => void;
  shareUrl?: string;
}

export function Header({
  profiles,
  selectedProfile,
  onSelectProfile,
  careers,
  selectedCareerId,
  onSelectCareer,
  startTurnus,
  onToggleTurnus,
  searchQuery,
  onSearchChange,
  currentLocale,
  onLocaleChange,
  t,
  programSubtitle,
  programVersion,
  onOpenAuth,
  onOpenIndustryAnalysis,
  onOpenSavedPlans,
  shareUrl,
}: HeaderProps) {
  const [copiedShare, setCopiedShare] = useState(false);

  const handleShareLink = async () => {
    const urlToShare = shareUrl || (typeof window !== "undefined" ? window.location.href : "https://karrierebuch.app");
    try {
      if (navigator.share && typeof window !== "undefined" && window.innerWidth < 768) {
        await navigator.share({
          title: `KarriereBuch • ${programSubtitle || "Studienplaner"}`,
          text: `Interaktiver Studien- & Voraussetzungsplaner für ${programSubtitle || "unseren Studiengang"} (kostenlos & ohne Anmeldung):`,
          url: urlToShare,
        });
        return;
      }
      await navigator.clipboard.writeText(urlToShare);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      // Fallback ignore
    }
  };

  return (
    <header className="border-b border-stone-200/80 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] sticky top-0 z-40 px-3 sm:px-4 py-2 font-sans transition-colors w-full max-w-[100vw]">
      <div className="max-w-[1700px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-2">
        {/* Mobile Brand Bar (hidden on Desktop to avoid duplicate program title) */}
        <div className="flex lg:hidden items-center gap-2 w-full justify-between shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <div className="relative w-7 h-7 rounded-lg overflow-hidden border border-stone-200/80 dark:border-stone-800 bg-white dark:bg-[#181816] flex items-center justify-center shrink-0">
              <Image
                src="/logo.png"
                alt="KarriereBuch Logo"
                width={28}
                height={28}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-xs tracking-tight text-[#1C1917] dark:text-white truncate">
                  KarriereBuch
                </span>
                <span className="text-[9px] font-semibold px-1.5 py-0.2 rounded bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200/80 dark:border-stone-700 shrink-0">
                  {programVersion || "PO"}
                </span>
              </div>
              <p className="text-[10px] text-stone-500 dark:text-stone-400 truncate max-w-[160px]">
                {programSubtitle || "TU Dortmund • M.Sc. Maschinenbau"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleShareLink}
              className="p-1.5 rounded-xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 text-[#1C1917] dark:text-white cursor-pointer"
              title={currentLocale === "tr" ? "Bölüm linkini paylaş" : "Direktlink teilen"}
            >
              {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
            </button>

            <ThemeToggle compact />

            <LanguageSelector
              currentLocale={currentLocale}
              onLocaleChange={onLocaleChange}
              compact
            />

            {onOpenAuth && (
              <UserMenu
                t={t}
                onOpenAuth={onOpenAuth}
                onOpenSavedPlans={onOpenSavedPlans}
                compact
              />
            )}
          </div>
        </div>

        {/* Desktop Unified Control Bar (Left selectors + Right search & utilities) */}
        <div className="w-full flex flex-wrap lg:flex-nowrap items-center justify-between gap-2">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 min-w-0 flex-1 lg:flex-initial">
            {/* Profile / Schwerpunkt Select */}
            <div className="relative flex-1 sm:flex-initial min-w-0">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 transition-colors">
                <Compass className="w-3.5 h-3.5 text-stone-600 dark:text-stone-300 shrink-0" />
                <div className="text-left min-w-0">
                  <p className="text-[8px] text-stone-400 dark:text-stone-500 uppercase font-bold leading-none">
                    {t.header.specializationProfile}
                  </p>
                  <select
                    value={selectedProfile}
                    onChange={(e) => onSelectProfile(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-[#1C1917] dark:text-stone-100 focus:outline-none cursor-pointer pr-3 max-w-[145px] xl:max-w-[190px] truncate block"
                  >
                    {profiles.map((p) => (
                      <option
                        key={p}
                        value={p}
                        className="bg-white dark:bg-[#181816] text-[#1C1917] dark:text-stone-100"
                      >
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Career Target Select */}
            <div className="relative flex-1 sm:flex-initial min-w-0">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 transition-colors">
                <Briefcase className="w-3.5 h-3.5 text-[#E5322D] shrink-0" />
                <div className="text-left min-w-0">
                  <p className="text-[8px] text-stone-400 dark:text-stone-500 uppercase font-bold leading-none">
                    {t.header.targetCareer}
                  </p>
                  <select
                    value={selectedCareerId}
                    onChange={(e) => onSelectCareer(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-[#1C1917] dark:text-stone-100 focus:outline-none cursor-pointer pr-3 max-w-[145px] xl:max-w-[190px] truncate block"
                  >
                    {careers.map((c) => (
                      <option
                        key={c.id}
                        value={c.id}
                        className="bg-white dark:bg-[#181816] text-[#1C1917] dark:text-stone-100"
                      >
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Industry Skill-Gap & Job Market Button */}
            {onOpenIndustryAnalysis && (
              <button
                onClick={onOpenIndustryAnalysis}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#181816] hover:bg-stone-100 dark:hover:bg-[#22201E] border border-stone-200/80 dark:border-stone-800 text-[#1C1917] dark:text-stone-100 text-xs font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                title={t.industry.modalTitle}
              >
                <BarChart3 className="w-3.5 h-3.5 text-[#E5322D]" />
                <span className="hidden xl:inline">{t.industry.navToolTitle}</span>
              </button>
            )}

            {/* Turnus Switch */}
            <div className="flex items-center gap-1 px-2 py-1 rounded-xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 shrink-0">
              <Calendar className="w-3.5 h-3.5 text-stone-400" />
              <button
                onClick={() => onToggleTurnus("WiSe")}
                className={`text-[11px] px-2 py-0.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  startTurnus === "WiSe"
                    ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917]"
                    : "text-stone-500 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white"
                }`}
              >
                WiSe
              </button>
              <button
                onClick={() => onToggleTurnus("SoSe")}
                className={`text-[11px] px-2 py-0.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  startTurnus === "SoSe"
                    ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917]"
                    : "text-stone-500 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white"
                }`}
              >
                SoSe
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 w-full sm:w-auto justify-end">
            {/* Module Search */}
            <div className="relative flex-1 sm:w-[160px] xl:w-[210px] shrink-0">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t.header.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 rounded-xl pl-8 pr-2.5 py-1.5 text-xs text-[#1C1917] dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-stone-400"
              />
            </div>

            {/* Desktop Right Utilities */}
            <div className="hidden lg:flex items-center gap-1.5 shrink-0">
              <button
                onClick={handleShareLink}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-stone-100 dark:bg-[#181816] dark:hover:bg-[#22201E] border border-stone-200/80 dark:border-stone-800 text-[#1C1917] dark:text-stone-100 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                title={
                  currentLocale === "tr"
                    ? "WhatsApp / Fachschaft grubunda paylaşmak için direkt linki kopyala"
                    : currentLocale === "en"
                    ? "Copy direct program link to share with classmates"
                    : "Direktlink für WhatsApp / Kommilitonen kopieren"
                }
              >
                {copiedShare ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-400">
                      {currentLocale === "tr" ? "Kopyalandı!" : currentLocale === "en" ? "Copied!" : "Kopiert!"}
                    </span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-[#E5322D]" />
                    <span>
                      {currentLocale === "tr" ? "Paylaş" : currentLocale === "en" ? "Share" : "Teilen"}
                    </span>
                  </>
                )}
              </button>

              <LanguageSelector
                currentLocale={currentLocale}
                onLocaleChange={onLocaleChange}
                compact
              />

              <ThemeToggle compact />

              {onOpenAuth && (
                <UserMenu
                  t={t}
                  onOpenAuth={onOpenAuth}
                  onOpenSavedPlans={onOpenSavedPlans}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
