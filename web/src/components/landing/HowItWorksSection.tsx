"use client";

import React from "react";
import { FileUp, Network, Trophy } from "lucide-react";
import { Translations } from "@/locales";

interface HowItWorksSectionProps {
  t: Translations;
}

export function HowItWorksSection({ t }: HowItWorksSectionProps) {
  const steps = [
    {
      num: "01",
      icon: FileUp,
      title: t.howItWorks.step1Title,
      desc: t.howItWorks.step1Desc,
      tag: "PDF / JSON / 700 Curricula",
    },
    {
      num: "02",
      icon: Network,
      title: t.howItWorks.step2Title,
      desc: t.howItWorks.step2Desc,
      tag: "Prüfungsordnung & Turnus",
    },
    {
      num: "03",
      icon: Trophy,
      title: t.howItWorks.step3Title,
      desc: t.howItWorks.step3Desc,
      tag: "ECTS- & Noten-Harmonie",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 dark:border-stone-800/80 bg-[#FAF9F5] dark:bg-[#121211] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center space-y-2.5">
          <span className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full bg-white dark:bg-[#181816] text-stone-600 dark:text-stone-300 border border-stone-200/80 dark:border-stone-800 uppercase tracking-wider">
            {t.howItWorks.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] dark:text-stone-100 tracking-tight">
            {t.howItWorks.title}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto leading-relaxed">
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* Clean 3-Column Architectural Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="rounded-2xl p-6 bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 transition-colors flex flex-col justify-between gap-5 shadow-2xs"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400">
                      {step.num}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-[#1C1917] dark:text-stone-100 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-stone-500 dark:text-stone-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 dark:border-stone-800/80">
                  <span className="text-[11px] font-mono font-medium text-stone-400 dark:text-stone-500">
                    {step.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
