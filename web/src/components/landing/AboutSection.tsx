"use client";

import React from "react";
import { ExternalLink, GraduationCap, Code2, Globe } from "lucide-react";
import { Translations } from "@/locales";

interface AboutSectionProps {
  t: Translations;
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-white dark:bg-[#1E1C1A] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 uppercase tracking-wider shadow-2xs">
            {t.about.badge}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1C1917] dark:text-white tracking-tight">
            {t.about.title}
          </h2>
        </div>

        {/* Project & Developer Card */}
        <div className="rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 p-6 sm:p-10 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E5322D] text-white flex items-center justify-center shadow-xs">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1C1917] dark:text-white">{t.about.developerTitle}</h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 font-mono">kaganbagdemir.de</p>
              </div>
            </div>

            <a
              href="https://kaganbagdemir.de"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1C1917] hover:bg-stone-800 dark:bg-white dark:hover:bg-stone-200 text-white dark:text-[#1C1917] text-xs font-bold transition-all shadow-xs"
            >
              <span>{t.about.visitDeveloper}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-sans">
            <p>{t.about.developerBio}</p>
            <p className="text-stone-500 dark:text-stone-400">{t.about.p2}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-[#151413] border border-stone-200 dark:border-stone-800 flex items-center gap-2.5">
              <GraduationCap className="w-4 h-4 text-[#E5322D] shrink-0" />
              <span className="text-[#1C1917] dark:text-[#E5E7EB] font-semibold">{t.about.archTitle}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-[#151413] border border-stone-200 dark:border-stone-800 flex items-center gap-2.5">
              <Code2 className="w-4 h-4 text-[#E5322D] shrink-0" />
              <span className="text-[#1C1917] dark:text-[#E5E7EB] font-semibold">{t.about.optTitle}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
