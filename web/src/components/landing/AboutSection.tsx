"use client";

import React from "react";
import { ExternalLink, GraduationCap, Code2, Globe } from "lucide-react";
import { Translations } from "@/locales";

interface AboutSectionProps {
  t: Translations;
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-20 px-3 sm:px-4 lg:px-8 border-b border-[#E5E7EB] dark:border-[#262A33] bg-[#F4F5F8] dark:bg-[#0F1115] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white dark:bg-[#1A1D24] text-[#4B5563] dark:text-[#9CA3AF] border border-[#E5E7EB] dark:border-[#2D333F] uppercase tracking-wider">
            {t.about.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] dark:text-white tracking-tight">
            {t.about.title}
          </h2>
        </div>

        {/* Project & Developer Card */}
        <div className="rounded-2xl bg-white dark:bg-[#16181F] border border-[#E5E7EB] dark:border-[#262A33] p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB] dark:border-[#262A33]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#E5322D] text-white flex items-center justify-center shadow-xs">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#111827] dark:text-white">{t.about.developerTitle}</h3>
                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] font-mono">kaganbagdemir.de</p>
              </div>
            </div>

            <a
              href="https://kaganbagdemir.de"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] hover:bg-[#262A33] dark:bg-white dark:hover:bg-[#E5E7EB] text-white dark:text-[#111827] text-xs font-bold transition-all shadow-xs"
            >
              <span>{t.about.visitDeveloper}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-[#374151] dark:text-[#D1D5DB] leading-relaxed font-sans">
            <p>{t.about.developerBio}</p>
            <p className="text-[#6B7280] dark:text-[#9CA3AF]">{t.about.p2}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3.5 rounded-xl bg-[#F4F5F8] dark:bg-[#1E222B] border border-[#E5E7EB] dark:border-[#262A33] flex items-center gap-2.5">
              <GraduationCap className="w-4 h-4 text-[#E5322D] shrink-0" />
              <span className="text-[#1F2937] dark:text-[#E5E7EB] font-semibold">{t.about.archTitle}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F4F5F8] dark:bg-[#1E222B] border border-[#E5E7EB] dark:border-[#262A33] flex items-center gap-2.5">
              <Code2 className="w-4 h-4 text-[#E5322D] shrink-0" />
              <span className="text-[#1F2937] dark:text-[#E5E7EB] font-semibold">{t.about.optTitle}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
