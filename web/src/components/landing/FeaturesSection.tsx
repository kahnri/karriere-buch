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
    <section id="features" className="py-16 sm:py-20 px-3 sm:px-4 lg:px-8 border-b border-[#E6E0D2] dark:border-[#262626] bg-[#F8F6F0] dark:bg-[#121212] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white dark:bg-[#1A1A1A] text-[#555555] dark:text-[#A3A3A3] border border-[#E6E0D2] dark:border-[#2E2E2E] uppercase tracking-wider">
            {t.features.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#121212] dark:text-white tracking-tight">
            {t.features.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] dark:text-[#999999] max-w-xl mx-auto">{t.features.subtitle}</p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureList.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E6E0D2] dark:border-[#282828] space-y-3 hover:border-[#D5CCBA] dark:hover:border-[#3A3A3A] transition-colors shadow-xs"
              >
                <div className="w-9 h-9 rounded-lg bg-[#F8F6F0] dark:bg-[#222222] border border-[#E6E0D2] dark:border-[#333333] flex items-center justify-center text-[#121212] dark:text-white">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-[#121212] dark:text-[#F5F5F5]">{f.title}</h3>
                <p className="text-xs text-[#555555] dark:text-[#A3A3A3] leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
