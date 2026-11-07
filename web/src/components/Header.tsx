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
    <header className="border-b border-[#E6E0D2] dark:border-[#262626] bg-[#F8F6F0] dark:bg-[#141414] sticky top-0 z-40 px-3 sm:px-4 py-2 font-sans transition-colors w-full max-w-[100vw]">
      <div className="max-w-[1700px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-2">
        {/* Left: Brand & Mobile Quick Actions */}
        <div className="flex items-center gap-2 w-full lg:w-auto justify-between lg:justify-start shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <div className="relative w-8 h-8 rounded-xl overflow-hidden shadow-xs border border-[#E6E0D2] dark:border-[#333333] bg-white dark:bg-[#1A1A1A] flex items-center justify-center shrink-0">
              <Image
                src="/logo.png"
                alt="KarriereBuch Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm tracking-tight text-[#121212] dark:text-white truncate">
                  KarriereBuch
                </span>
                <span className="text-[9px] font-semibold px-1.5 py-0.2 rounded bg-[#F1EDE2] dark:bg-[#262626] text-[#121212] dark:text-[#E5E5E5] border border-[#E6E0D2] dark:border-[#333333] shrink-0">
                  {programVersion || "PO"}
                </span>
              </div>
              <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3] truncate max-w-[160px] xl:max-w-[230px]">
                {programSubtitle || "TU Dortmund • M.Sc. Maschinenbau"}
              </p>
            </div>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-1.5 lg:hidden shrink-0">
            <button
              onClick={handleShareLink}
              className="p-1.5 rounded-xl bg-white dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#333333] text-[#121212] dark:text-white cursor-pointer"
              title={currentLocale === "tr" ? "Bölüm linkini paylaş" : "Direktlink teilen"}
            >
              {copiedShare ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>

            <ThemeToggle />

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

        {/* Center & Right Controls: Compact Single-Row on Desktop */}
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-end gap-2 w-full lg:w-auto">
          {/* Profile / Schwerpunkt Select */}
          <div className="relative flex-1 sm:flex-initial min-w-0">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#333333] hover:border-[#D5CCBA] dark:hover:border-[#555555] transition-colors shadow-2xs">
              <Compass className="w-3.5 h-3.5 text-[#121212] dark:text-[#E5E5E5] shrink-0" />
              <div className="text-left min-w-0">
                <p className="text-[8px] text-[#737373] dark:text-[#A3A3A3] uppercase font-bold leading-none">
                  {t.header.specializationProfile}
                </p>
                <select
                  value={selectedProfile}
                  onChange={(e) => onSelectProfile(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-[#121212] dark:text-[#F5F5F5] focus:outline-none cursor-pointer pr-3 max-w-[145px] xl:max-w-[190px] truncate block"
                >
                  {profiles.map((p) => (
                    <option
                      key={p}
                      value={p}
                      className="bg-white dark:bg-[#1C1C1C] text-[#121212] dark:text-[#F5F5F5]"
                    >
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Career Target Select (100% Unlocked & Free) */}
          <div className="relative flex-1 sm:flex-initial min-w-0">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#333333] hover:border-[#D5CCBA] dark:hover:border-[#555555] transition-colors shadow-2xs">
              <Briefcase className="w-3.5 h-3.5 text-[#E5322D] shrink-0" />
              <div className="text-left min-w-0">
                <p className="text-[8px] text-[#737373] dark:text-[#A3A3A3] uppercase font-bold leading-none">
                  {t.header.targetCareer}
                </p>
                <select
                  value={selectedCareerId}
                  onChange={(e) => onSelectCareer(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-[#121212] dark:text-[#F5F5F5] focus:outline-none cursor-pointer pr-3 max-w-[145px] xl:max-w-[190px] truncate block"
                >
                  {careers.map((c) => (
                    <option
                      key={c.id}
                      value={c.id}
                      className="bg-white dark:bg-[#1C1C1C] text-[#121212] dark:text-[#F5F5F5]"
                    >
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Industry Skill-Gap & Job Market Button (100% Free) */}
          {onOpenIndustryAnalysis && (
            <button
              onClick={onOpenIndustryAnalysis}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#1C1C1C] hover:bg-[#F1EDE2] dark:hover:bg-[#262626] border border-[#E6E0D2] dark:border-[#333333] text-[#121212] dark:text-[#F5F5F5] text-xs font-bold transition-all shadow-2xs active:scale-[0.98] cursor-pointer shrink-0 whitespace-nowrap"
              title={t.industry.modalTitle}
            >
              <BarChart3 className="w-3.5 h-3.5 text-[#E5322D]" />
              <span className="hidden xl:inline">{t.industry.navToolTitle}</span>
            </button>
          )}

          {/* Turnus Switch */}
          <div className="flex items-center gap-1 px-2 py-1 rounded-xl bg-white dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#333333] shadow-2xs shrink-0">
            <Calendar className="w-3.5 h-3.5 text-[#737373] dark:text-[#A3A3A3]" />
            <button
              onClick={() => onToggleTurnus("WiSe")}
              className={`text-[11px] px-2 py-0.5 rounded-lg font-bold transition-colors cursor-pointer ${
                startTurnus === "WiSe"
                  ? "bg-[#121212] dark:bg-white text-white dark:text-[#121212]"
                  : "text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white"
              }`}
            >
              WiSe
            </button>
            <button
              onClick={() => onToggleTurnus("SoSe")}
              className={`text-[11px] px-2 py-0.5 rounded-lg font-bold transition-colors cursor-pointer ${
                startTurnus === "SoSe"
                  ? "bg-[#121212] dark:bg-white text-white dark:text-[#121212]"
                  : "text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white"
              }`}
            >
              SoSe
            </button>
          </div>

          {/* Quick Search */}
          <div className="relative flex-1 sm:w-[130px] xl:w-[160px] shrink-0">
            <Search className="w-3.5 h-3.5 text-[#737373] dark:text-[#A3A3A3] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t.header.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-white dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#333333] rounded-xl pl-8 pr-2.5 py-1.5 text-xs text-[#121212] dark:text-[#F5F5F5] placeholder-[#888888] focus:outline-none focus:border-[#121212] shadow-2xs"
            />
          </div>

          {/* Desktop Right Utilities */}
          <div className="hidden lg:flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleShareLink}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#F1EDE2] dark:bg-[#1C1C1C] dark:hover:bg-[#262626] border border-[#E6E0D2] dark:border-[#333333] text-[#121212] dark:text-[#F5F5F5] text-xs font-bold transition-colors cursor-pointer shrink-0 shadow-2xs"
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

            <ThemeToggle />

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
    </header>
  );
}
