"use client";

import React from "react";
import { FileUp, Network, Trophy, CheckCircle2, AlertCircle, Calendar } from "lucide-react";
import { Translations } from "@/locales";

interface HowItWorksSectionProps {
  t: Translations;
}

export function HowItWorksSection({ t }: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-5xl mx-auto space-y-14">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-white dark:bg-[#1E1C1A] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 tracking-wide uppercase shadow-2xs">
            {t.howItWorks.badge}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1C1917] dark:text-white tracking-tight">
            {t.howItWorks.title}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto leading-relaxed">
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Step 1: Upload */}
          <div className="relative overflow-hidden rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-5 hover:border-stone-300 dark:hover:border-stone-700 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 shadow-xs flex flex-col justify-between group">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#E5322D] via-rose-400 to-rose-200/60" />
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 flex items-center justify-center text-[#E5322D] shadow-2xs group-hover:scale-105 transition-transform">
                  <FileUp className="w-5 h-5" />
                </div>
                <span className="font-mono text-2xl font-black text-stone-300 dark:text-stone-700">
                  01
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#1C1917] dark:text-white tracking-tight">
                  {t.howItWorks.step1Title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  {t.howItWorks.step1Desc}
                </p>
              </div>
            </div>

            {/* Tangible Visual Illustration */}
            <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-[#151413] border border-stone-200/80 dark:border-stone-800 text-[11px] font-mono space-y-1.5">
              <div className="flex items-center justify-between text-stone-400 text-[10px]">
                <span>DATEI-STATUS</span>
                <span className="text-emerald-600 font-bold">BEREIT</span>
              </div>
              <p className="font-bold text-stone-800 dark:text-stone-200 truncate">
                Modulhandbuch_Informatik.pdf
              </p>
              <div className="flex gap-2 text-[10px] text-stone-500">
                <span>142 Seiten</span>
                <span>•</span>
                <span>PO 2024</span>
                <span>•</span>
                <span>180 ECTS</span>
              </div>
            </div>
          </div>

          {/* Step 2: Prerequisites Radar */}
          <div className="relative overflow-hidden rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-5 hover:border-stone-300 dark:hover:border-stone-700 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 shadow-xs flex flex-col justify-between group">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-200/60" />
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/60 flex items-center justify-center text-amber-600 shadow-2xs group-hover:scale-105 transition-transform">
                  <Network className="w-5 h-5" />
                </div>
                <span className="font-mono text-2xl font-black text-stone-300 dark:text-stone-700">
                  02
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#1C1917] dark:text-white tracking-tight">
                  {t.howItWorks.step2Title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  {t.howItWorks.step2Desc}
                </p>
              </div>
            </div>

            {/* Tangible Visual Illustration */}
            <div className="p-3.5 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 text-[11px] font-mono space-y-1.5">
              <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 font-bold text-[10px]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>VORAUSSETZUNGS-WARNUNG</span>
              </div>
              <p className="text-[11px] text-stone-800 dark:text-stone-200">
                Mathematik I (WiSe) schaltet <strong>4 Module</strong> im SoSe frei
              </p>
              <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                ✓ Im 1. Semester eingeplant
              </div>
            </div>
          </div>

          {/* Step 3: Cruise to Graduation */}
          <div className="relative overflow-hidden rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-5 hover:border-stone-300 dark:hover:border-stone-700 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 shadow-xs flex flex-col justify-between group">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-200/60" />
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center text-emerald-600 shadow-2xs group-hover:scale-105 transition-transform">
                  <Trophy className="w-5 h-5" />
                </div>
                <span className="font-mono text-2xl font-black text-stone-300 dark:text-stone-700">
                  03
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#1C1917] dark:text-white tracking-tight">
                  {t.howItWorks.step3Title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  {t.howItWorks.step3Desc}
                </p>
              </div>
            </div>

            {/* Tangible Visual Illustration */}
            <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-[#151413] border border-stone-200/80 dark:border-stone-800 text-[11px] font-mono space-y-1.5">
              <div className="flex items-center justify-between text-stone-400 text-[10px]">
                <span>SEMESTER-VERTEILUNG</span>
                <span className="text-emerald-600 font-bold">180 / 180 ECTS</span>
              </div>
              <div className="w-full bg-stone-200 dark:bg-stone-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[85%] rounded-full" />
              </div>
              <div className="flex items-center justify-between text-[10px] text-stone-500 pt-0.5">
                <span>30 ECTS / Semester</span>
                <span className="text-stone-700 dark:text-stone-300 font-bold">Regelstudienzeit ✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

