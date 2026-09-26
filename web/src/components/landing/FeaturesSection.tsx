"use client";

import React from "react";
import { GitFork, Calendar, Compass, BarChart3, ShieldCheck, GraduationCap, ArrowRight, Check } from "lucide-react";
import { Translations } from "@/locales";

interface FeaturesSectionProps {
  t: Translations;
}

export function FeaturesSection({ t }: FeaturesSectionProps) {
  return (
    <section id="features" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-white dark:bg-[#1E1C1A] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 tracking-wide uppercase shadow-2xs">
            {t.features.badge}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1C1917] dark:text-white tracking-tight">
            {t.features.title}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto leading-relaxed">
            {t.features.subtitle}
          </p>
        </div>

        {/* Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Prerequisite Radar (Hero Bento - Spans 2 cols on lg) */}
          <div className="lg:col-span-2 rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-6 hover:border-stone-300 dark:hover:border-stone-700 transition-all shadow-xs flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 flex items-center justify-center text-[#E5322D] shadow-2xs">
                <GitFork className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-[#1C1917] dark:text-white tracking-tight">
                  {t.features.f1Title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl leading-relaxed">
                  {t.features.f1Desc}
                </p>
              </div>
            </div>

            {/* Interactive Graph Node Strip */}
            <div className="p-4 rounded-2xl bg-stone-50 dark:bg-[#151413] border border-stone-200/80 dark:border-stone-800 overflow-x-auto">
              <div className="flex items-center gap-3 min-w-[460px] text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-700/80 shadow-2xs">
                  <span className="text-[10px] text-emerald-600 font-bold block">SEMESTER 1</span>
                  <span className="font-bold text-stone-800 dark:text-stone-200">Höhere Mathematik I</span>
                  <span className="text-[10px] text-stone-400 block">8 ECTS • WiSe</span>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-700/80 shadow-2xs">
                  <span className="text-[10px] text-amber-600 font-bold block">SEMESTER 2</span>
                  <span className="font-bold text-stone-800 dark:text-stone-200">Signale & Systeme</span>
                  <span className="text-[10px] text-stone-400 block">6 ECTS • SoSe</span>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200 shadow-2xs">
                  <span className="text-[10px] text-emerald-600 font-bold block">SEMESTER 6</span>
                  <span className="font-bold">Bachelorarbeit</span>
                  <span className="text-[10px] text-emerald-700/80 block">12 ECTS • Freigeschaltet ✓</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Seasonal Turnus Guard */}
          <div className="rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-5 hover:border-stone-300 dark:hover:border-stone-700 transition-all shadow-xs flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/60 flex items-center justify-center text-amber-600 shadow-2xs">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#1C1917] dark:text-white tracking-tight">
                  {t.features.f2Title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  {t.features.f2Desc}
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-[#151413] border border-stone-200/80 dark:border-stone-800 text-[11px] font-mono space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 font-bold text-[10px]">
                  Wintersemester (WiSe)
                </span>
                <span className="text-stone-400 text-[10px]">Vorlesung</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 font-bold text-[10px]">
                  Sommersemester (SoSe)
                </span>
                <span className="text-emerald-600 font-bold text-[10px]">Keine Lücke ✓</span>
              </div>
            </div>
          </div>

          {/* Card 3: Career Electives */}
          <div className="rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-5 hover:border-stone-300 dark:hover:border-stone-700 transition-all shadow-xs flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 flex items-center justify-center text-indigo-600 shadow-2xs">
                <Compass className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#1C1917] dark:text-white tracking-tight">
                  {t.features.f3Title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  {t.features.f3Desc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2">
              <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-[11px] font-mono">
                Data Science +94%
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-[11px] font-mono">
                Cloud Systems +88%
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-[11px] font-mono">
                Automotive +81%
              </span>
            </div>
          </div>

          {/* Card 4: ECTS & Workload Harmony */}
          <div className="rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-5 hover:border-stone-300 dark:hover:border-stone-700 transition-all shadow-xs flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center text-emerald-600 shadow-2xs">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#1C1917] dark:text-white tracking-tight">
                  {t.features.f4Title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  {t.features.f4Desc}
                </p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-stone-50 dark:bg-[#151413] border border-stone-200/80 dark:border-stone-800 space-y-1.5 font-mono text-[10px]">
              <div className="flex justify-between text-stone-400">
                <span>SEMESTER-WORKLOAD</span>
                <span className="text-emerald-600 font-bold">OPTIMAL</span>
              </div>
              <div className="grid grid-cols-6 gap-1">
                {[1, 2, 3, 4, 5, 6].map((sem) => (
                  <div key={sem} className="p-1 rounded bg-white dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-800 text-center">
                    <span className="text-stone-400 block text-[8px]">S{sem}</span>
                    <span className="font-bold text-stone-700 dark:text-stone-300 text-[10px]">30</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 5: Local & Private */}
          <div className="rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-5 hover:border-stone-300 dark:hover:border-stone-700 transition-all shadow-xs flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex items-center justify-center text-stone-700 dark:text-stone-300 shadow-2xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#1C1917] dark:text-white tracking-tight">
                  {t.features.f6Title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  {t.features.f6Desc}
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-[#151413] border border-stone-200/80 dark:border-stone-800 flex items-center gap-2.5 text-xs text-stone-700 dark:text-stone-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <span className="text-[11px] font-medium">100% DSGVO-konform • Client-First</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

