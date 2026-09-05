"use client";

import React from "react";
import { ExternalLink, GraduationCap, Code2, Globe } from "lucide-react";
import { Translations } from "@/locales";

interface AboutSectionProps {
  t: Translations;
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 px-4 lg:px-8 border-b border-[#E6E0D2] bg-[#F8F6F0] font-sans">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#555555] border border-[#E6E0D2] uppercase tracking-wider">
            {t.about.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#121212] tracking-tight">
            {t.about.title}
          </h2>
        </div>

        {/* Project & Developer Card */}
        <div className="rounded-2xl bg-white border border-[#E6E0D2] p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#E6E0D2]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#121212] flex items-center justify-center text-white shadow-2xs">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#121212]">{t.about.developerTitle}</h3>
                <p className="text-xs text-[#737373] font-mono">kaganbagdemir.de</p>
              </div>
            </div>

            <a
              href="https://kaganbagdemir.de"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#121212] hover:bg-[#262626] text-white text-xs font-medium transition-all shadow-xs"
            >
              <span>{t.about.visitDeveloper}</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/80" />
            </a>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-[#444444] leading-relaxed font-sans">
            <p>{t.about.developerBio}</p>
            <p className="text-[#666666]">{t.about.p2}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] flex items-center gap-2.5">
              <GraduationCap className="w-4 h-4 text-[#121212] shrink-0" />
              <span className="text-[#262626] font-medium">{t.about.archTitle}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] flex items-center gap-2.5">
              <Code2 className="w-4 h-4 text-[#121212] shrink-0" />
              <span className="text-[#262626] font-medium">{t.about.optTitle}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
