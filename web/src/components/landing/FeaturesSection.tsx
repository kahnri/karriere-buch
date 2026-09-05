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
    <section id="features" className="py-20 px-4 lg:px-8 border-b border-[#E6E0D2] bg-[#F8F6F0] font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#555555] border border-[#E6E0D2] uppercase tracking-wider">
            {t.features.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#121212] tracking-tight">
            {t.features.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] max-w-xl mx-auto">{t.features.subtitle}</p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureList.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-[#E6E0D2] space-y-3 hover:border-[#D5CCBA] transition-colors shadow-xs"
              >
                <div className="w-9 h-9 rounded-lg bg-[#F8F6F0] border border-[#E6E0D2] flex items-center justify-center text-[#121212]">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-[#121212]">{f.title}</h3>
                <p className="text-xs text-[#555555] leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
