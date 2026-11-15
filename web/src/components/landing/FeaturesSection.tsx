"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GitFork, Calendar, Compass, BarChart3, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import { Translations } from "@/locales";

interface FeaturesSectionProps {
  t: Translations;
}

const CAREER_SAMPLES = [
  {
    id: "ai",
    label: "Data Science",
    match: "+94%",
    modules: ["Maschinelles Lernen (6 LP)", "Statistische Verfahren (6 LP)"],
  },
  {
    id: "cloud",
    label: "Cloud & IoT",
    match: "+89%",
    modules: ["Verteilte Systeme (6 LP)", "IT-Sicherheit (6 LP)"],
  },
  {
    id: "robotics",
    label: "Robotics",
    match: "+91%",
    modules: ["Regelungstechnik II (8 LP)", "Aktorik & Sensorik (6 LP)"],
  },
];

export function FeaturesSection({ t }: FeaturesSectionProps) {
  const [sampleTurnus, setSampleTurnus] = useState<"WiSe" | "SoSe">("WiSe");
  const [sampleCareerIdx, setSampleCareerIdx] = useState<number>(0);
  const activeSampleCareer = CAREER_SAMPLES[sampleCareerIdx];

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
          <div className="lg:col-span-2 rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-6 hover:border-stone-300 dark:hover:border-stone-700 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 shadow-xs flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 flex items-center justify-center text-[#E5322D] shadow-2xs">
                  <GitFork className="w-5 h-5" />
                </div>
                <Link
                  href="/studiengaenge"
                  className="text-[11px] font-extrabold text-[#E5322D] hover:underline inline-flex items-center gap-1"
                >
                  <span>700 Modulhandbücher entdecken</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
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
                  <span className="font-bold text-stone-800 dark:text-stone-200">Signale &amp; Systeme</span>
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

          {/* Card 2: Interactive Seasonal Turnus Guard */}
          <div className="rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-5 hover:border-stone-300 dark:hover:border-stone-700 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 shadow-xs flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/60 flex items-center justify-center text-amber-600 shadow-2xs">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="inline-flex rounded-xl bg-stone-100 dark:bg-[#141312] p-1 border border-stone-200 dark:border-stone-800 text-[10px] font-mono font-bold">
                  <button
                    type="button"
                    onClick={() => setSampleTurnus("WiSe")}
                    className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                      sampleTurnus === "WiSe"
                        ? "bg-[#E5322D] text-white"
                        : "text-stone-500 hover:text-stone-800 dark:hover:text-white"
                    }`}
                  >
                    Start: WiSe
                  </button>
                  <button
                    type="button"
                    onClick={() => setSampleTurnus("SoSe")}
                    className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                      sampleTurnus === "SoSe"
                        ? "bg-[#E5322D] text-white"
                        : "text-stone-500 hover:text-stone-800 dark:hover:text-white"
                    }`}
                  >
                    Start: SoSe
                  </button>
                </div>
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

            <div className="space-y-2.5">
              <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-[#151413] border border-stone-200/80 dark:border-stone-800 text-[11px] font-mono space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 font-bold text-[10px]">
                    1. Sem ({sampleTurnus})
                  </span>
                  <span className="text-stone-600 dark:text-stone-300 text-[10px] font-semibold">
                    {sampleTurnus === "WiSe" ? "Mathe I (Nur WiSe)" : "Technische Mechanik"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 font-bold text-[10px]">
                    2. Sem ({sampleTurnus === "WiSe" ? "SoSe" : "WiSe"})
                  </span>
                  <span className="text-emerald-600 font-bold text-[10px]">Automatisch angepasst ✓</span>
                </div>
              </div>
              <Link
                href="/vergleich"
                className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#E5322D] hover:underline"
              >
                <span>Hochschulen im Turnus-Vergleich</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Card 3: Interactive Career Electives */}
          <div className="rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-5 hover:border-stone-300 dark:hover:border-stone-700 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 shadow-xs flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 flex items-center justify-center text-indigo-600 shadow-2xs">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                  Match {activeSampleCareer.match}
                </span>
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

            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {CAREER_SAMPLES.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSampleCareerIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                      sampleCareerIdx === idx
                        ? "bg-[#1C1917] dark:bg-white text-white dark:text-[#1C1917] shadow-2xs"
                        : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-[#151413] border border-stone-200/80 dark:border-stone-800 space-y-1 text-[10px] font-mono">
                {activeSampleCareer.modules.map((m) => (
                  <div key={m} className="flex items-center gap-1.5 text-stone-700 dark:text-stone-300">
                    <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                    <span className="truncate">{m}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/gehaltsrechner"
                className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#E5322D] hover:underline"
              >
                <span>IG Metall &amp; DACH Gehalts-Check</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Card 4: ECTS & Weighted Grade Harmony */}
          <div className="rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-5 hover:border-stone-300 dark:hover:border-stone-700 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 shadow-xs flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center text-emerald-600 shadow-2xs">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <span className="font-mono font-bold text-[11px] px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                  Ø Note: 1.7
                </span>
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

            <div className="space-y-2.5">
              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-[#151413] border border-stone-200/80 dark:border-stone-800 space-y-1.5 font-mono text-[10px]">
                <div className="flex justify-between text-stone-400">
                  <span>SEMESTER-WORKLOAD</span>
                  <span className="text-emerald-600 font-bold">OPTIMAL (180 LP)</span>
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
              <div className="flex items-center justify-between gap-2">
                <Link
                  href="/rechner"
                  className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#E5322D] hover:underline"
                >
                  <span>ECTS-Rechner</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <Link
                  href="/abschlussnoten-rechner"
                  className="inline-flex items-center gap-1 text-[11px] font-extrabold text-stone-600 dark:text-stone-300 hover:text-[#E5322D]"
                >
                  <span>Wunschnote →</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Card 5: Local & Private */}
          <div className="rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 space-y-5 hover:border-stone-300 dark:hover:border-stone-700 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 shadow-xs flex flex-col justify-between group">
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

