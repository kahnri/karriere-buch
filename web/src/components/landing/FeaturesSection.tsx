"use client";

import React from "react";
import { GitFork, Compass, BarChart3, GraduationCap, FileCheck2, ShieldAlert } from "lucide-react";
import { Translations } from "@/locales";

interface FeaturesSectionProps {
  t: Translations;
}

export function FeaturesSection({ t }: FeaturesSectionProps) {
  const featureList = [
    {
      icon: GitFork,
      title: t.features.f1Title,
      desc: t.features.f1Desc,
    },
    {
      icon: Compass,
      title: t.features.f2Title,
      desc: t.features.f2Desc,
    },
    {
      icon: BarChart3,
      title: t.features.f3Title,
      desc: t.features.f3Desc,
    },
    {
      icon: GraduationCap,
      title: t.features.f4Title,
      desc: t.features.f4Desc,
    },
    {
      icon: FileCheck2,
      title: t.features.f5Title,
      desc: t.features.f5Desc,
    },
    {
      icon: ShieldAlert,
      title: t.features.f6Title,
      desc: t.features.f6Desc,
    },
  ];

  return (
    <section id="features" className="py-16 sm:py-20 px-3 sm:px-4 lg:px-8 border-b border-[#E5E7EB] dark:border-[#262A33] bg-[#F4F5F8] dark:bg-[#0F1115] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white dark:bg-[#1A1D24] text-[#4B5563] dark:text-[#9CA3AF] border border-[#E5E7EB] dark:border-[#2D333F] uppercase tracking-wider">
            {t.features.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] dark:text-white tracking-tight">
            {t.features.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#9CA3AF] max-w-xl mx-auto">{t.features.subtitle}</p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureList.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-[#16181F] border border-[#E5E7EB] dark:border-[#262A33] space-y-3 hover:border-[#CBD5E1] dark:hover:border-[#374151] transition-all shadow-xs group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F4F5F8] dark:bg-[#1E222B] border border-[#E5E7EB] dark:border-[#262A33] flex items-center justify-center text-[#E5322D] group-hover:scale-105 transition-transform shadow-2xs">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-[#111827] dark:text-[#F3F4F6]">{f.title}</h3>
                <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
