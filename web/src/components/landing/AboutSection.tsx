"use client";

import React from "react";
import { ExternalLink, GraduationCap, Code2, Globe } from "lucide-react";
import { Translations } from "@/locales";

interface AboutSectionProps {
  t: Translations;
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-20 px-3 sm:px-4 lg:px-8 border-b border-[#E6E0D2] dark:border-[#262626] bg-[#F8F6F0] dark:bg-[#101010] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white dark:bg-[#1A1A1A] text-[#555555] dark:text-[#A3A3A3] border border-[#E6E0D2] dark:border-[#2E2E2E] uppercase tracking-wider">
            {t.about.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#121212] dark:text-white tracking-tight">
            {t.about.title}
          </h2>
        </div>

        {/* Project & Developer Card */}
        <div className="rounded-2xl bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#262626] p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#E6E0D2] dark:border-[#262626]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#121212] dark:bg-white flex items-center justify-center text-white dark:text-[#121212] shadow-2xs">
                <Globe className="w-5 h-5 text-white dark:text-[#121212]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#121212] dark:text-white">{t.about.developerTitle}</h3>
                <p className="text-xs text-[#737373] dark:text-[#A3A3A3] font-mono">kaganbagdemir.de</p>
              </div>
            </div>

            <a
              href="https://kaganbagdemir.de"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#121212] hover:bg-[#262626] dark:bg-white dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-medium transition-all shadow-xs"
            >
              <span>{t.about.visitDeveloper}</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/80 dark:text-[#121212]/80" />
            </a>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-[#444444] dark:text-[#CCCCCC] leading-relaxed font-sans">
            <p>{t.about.developerBio}</p>
            <p className="text-[#666666] dark:text-[#A3A3A3]">{t.about.p2}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3 rounded-xl bg-[#F8F6F0] dark:bg-[#1F1F1F] border border-[#E6E0D2] dark:border-[#333333] flex items-center gap-2.5">
              <GraduationCap className="w-4 h-4 text-[#121212] dark:text-white shrink-0" />
              <span className="text-[#262626] dark:text-[#E5E5E5] font-medium">{t.about.archTitle}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F8F6F0] dark:bg-[#1F1F1F] border border-[#E6E0D2] dark:border-[#333333] flex items-center gap-2.5">
              <Code2 className="w-4 h-4 text-[#121212] dark:text-white shrink-0" />
              <span className="text-[#262626] dark:text-[#E5E5E5] font-medium">{t.about.optTitle}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
