"use client";

import React from "react";
import { CareerTarget } from "@/types/curriculum";
import { GraduationCap, Briefcase, Compass, Search, Calendar, Lock, Crown, BarChart3 } from "lucide-react";
import { Locale, Translations } from "@/locales";
import { LanguageSelector } from "@/components/LanguageSelector";
import { UserMenu } from "@/components/auth/UserMenu";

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
  isPremium?: boolean;
  onRequirePremium?: (context?: "career" | "filters" | "general") => void;
  onOpenAuth?: () => void;
  onOpenIndustryAnalysis?: () => void;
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
  isPremium = false,
  onRequirePremium,
  onOpenAuth,
  onOpenIndustryAnalysis,
}: HeaderProps) {
  return (
    <header className="border-b border-[#E6E0D2] bg-[#F8F6F0] sticky top-0 z-40 px-4 py-2.5 font-sans">
      <div className="max-w-[1700px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#121212] flex items-center justify-center text-white shadow-xs">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight text-[#121212]">KarriereBuch</span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#F1EDE2] text-[#121212] border border-[#E6E0D2]">
                  v1.21
                </span>
              </div>
              <p className="text-[11px] text-[#737373] truncate max-w-[260px]">{programSubtitle || "Muster-Hochschule • B.Sc. & M.Sc."}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            {/* User Menu Mobile */}
            {onOpenAuth && (
              <UserMenu
                t={t}
                onOpenAuth={onOpenAuth}
                onOpenUpgrade={() => onRequirePremium?.("general")}
                compact
              />
            )}

            {/* Language Switcher Mobile */}
            <LanguageSelector
              currentLocale={currentLocale}
              onLocaleChange={onLocaleChange}
              compact
            />

            {/* Turnus Switch (Mobile) */}
            <div className="flex items-center bg-white border border-[#E6E0D2] rounded-lg p-0.5">
              <button
                onClick={() => onToggleTurnus("WiSe")}
                className={`text-xs px-2 py-1 rounded font-medium ${
                  startTurnus === "WiSe" ? "bg-[#121212] text-white" : "text-[#737373]"
                }`}
              >
                WiSe
              </button>
              <button
                onClick={() => onToggleTurnus("SoSe")}
                className={`text-xs px-2 py-1 rounded font-medium ${
                  startTurnus === "SoSe" ? "bg-[#121212] text-white" : "text-[#737373]"
                }`}
              >
                SoSe
              </button>
            </div>
          </div>
        </div>

        {/* Controls: Profile, Career, Turnus, Search, Language, UserMenu */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Profile Select */}
          <div className="relative flex-1 sm:flex-initial">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E6E0D2] hover:border-[#D5CCBA] transition-colors shadow-2xs">
              <Compass className="w-3.5 h-3.5 text-[#121212] shrink-0" />
              <div className="text-left">
                <p className="text-[9px] text-[#737373] uppercase font-semibold leading-none">{t.header.specializationProfile}</p>
                <select
                  value={selectedProfile}
                  onChange={(e) => onSelectProfile(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-[#121212] focus:outline-none cursor-pointer pr-4"
                >
                  {profiles.map((p) => (
                    <option key={p} value={p} className="bg-white text-[#121212]">
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Career Target Select (Locked for Free users) */}
          <div className="relative flex-1 sm:flex-initial">
            <div
              onClick={() => {
                if (!isPremium) {
                  onRequirePremium?.("career");
                }
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all shadow-2xs ${
                !isPremium
                  ? "bg-gradient-to-r from-amber-50/70 to-amber-100/40 border-amber-300 hover:border-amber-400 cursor-pointer"
                  : "bg-white border-[#E6E0D2] hover:border-[#D5CCBA]"
              }`}
            >
              <Briefcase className={`w-3.5 h-3.5 shrink-0 ${!isPremium ? "text-amber-700" : "text-[#121212]"}`} />
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <p className="text-[9px] text-[#737373] uppercase font-semibold leading-none">{t.header.targetCareer}</p>
                  {!isPremium ? (
                    <span className="inline-flex items-center gap-0.5 text-[8px] font-black uppercase px-1.5 py-0.2 rounded bg-amber-400 text-amber-950 shadow-2xs">
                      <Lock className="w-2 h-2" />
                      PRO
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 text-[8px] font-bold uppercase px-1 py-0.2 rounded bg-amber-100 text-amber-900 border border-amber-300">
                      <Crown className="w-2 h-2 text-amber-600" />
                      PRO
                    </span>
                  )}
                </div>

                {isPremium ? (
                  <select
                    value={selectedCareerId}
                    onChange={(e) => onSelectCareer(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-[#121212] focus:outline-none cursor-pointer pr-4 max-w-[200px] truncate"
                  >
                    {careers.map((c) => (
                      <option key={c.id} value={c.id} className="bg-white text-[#121212]">
                        {c.title}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="flex items-center justify-between gap-1 text-xs font-bold text-amber-950 max-w-[190px] truncate cursor-pointer py-0.5">
                    <span className="truncate">
                      {careers.find((c) => c.id === selectedCareerId)?.title || "Kariyer Seçimi"}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Industry Market Analysis Button (PRO Tool) */}
          {onOpenIndustryAnalysis && (
            <button
              onClick={onOpenIndustryAnalysis}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-amber-950 text-xs font-bold transition-all shadow-xs active:scale-[0.98] cursor-pointer"
              title={t.industry.modalTitle}
            >
              <BarChart3 className="w-3.5 h-3.5 text-amber-950" />
              <span className="hidden sm:inline">{t.industry.navToolTitle}</span>
              <span className="text-[8px] font-black uppercase px-1 py-0.2 rounded bg-amber-950 text-amber-300">
                PRO
              </span>
            </button>
          )}

          {/* Turnus Switch (Desktop) */}
          <div className="hidden md:flex items-center gap-1 px-2 py-1 rounded-xl bg-white border border-[#E6E0D2] shadow-2xs">
            <Calendar className="w-3.5 h-3.5 text-[#737373] ml-1" />
            <span className="text-[11px] text-[#737373] mr-1">{t.header.startTerm}:</span>
            <button
              onClick={() => onToggleTurnus("WiSe")}
              className={`text-xs px-2 py-1 rounded-lg font-semibold transition-colors ${
                startTurnus === "WiSe" ? "bg-[#121212] text-white shadow-2xs" : "text-[#737373] hover:text-[#121212]"
              }`}
            >
              WiSe
            </button>
            <button
              onClick={() => onToggleTurnus("SoSe")}
              className={`text-xs px-2 py-1 rounded-lg font-semibold transition-colors ${
                startTurnus === "SoSe" ? "bg-[#121212] text-white shadow-2xs" : "text-[#737373] hover:text-[#121212]"
              }`}
            >
              SoSe
            </button>
          </div>

          {/* Quick Search */}
          <div className="relative flex-1 sm:w-[170px]">
            <Search className="w-3.5 h-3.5 text-[#737373] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t.header.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-white border border-[#E6E0D2] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#121212] placeholder-[#888888] focus:outline-none focus:border-[#121212] shadow-2xs"
            />
          </div>

          {/* Desktop Language Switcher */}
          <div className="hidden md:block">
            <LanguageSelector
              currentLocale={currentLocale}
              onLocaleChange={onLocaleChange}
            />
          </div>

          {/* User Menu (Desktop) */}
          {onOpenAuth && (
            <div className="hidden md:block">
              <UserMenu
                t={t}
                onOpenAuth={onOpenAuth}
                onOpenUpgrade={() => onRequirePremium?.("general")}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

