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
    },
    {
      num: "02",
      icon: Network,
      title: t.howItWorks.step2Title,
      desc: t.howItWorks.step2Desc,
    },
    {
      num: "03",
      icon: Trophy,
      title: t.howItWorks.step3Title,
      desc: t.howItWorks.step3Desc,
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-20 px-3 sm:px-4 lg:px-8 border-b border-[#E5E7EB] dark:border-[#262A33] bg-white dark:bg-[#12141A] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F4F5F8] dark:bg-[#1A1D24] text-[#4B5563] dark:text-[#9CA3AF] border border-[#E5E7EB] dark:border-[#2D333F] uppercase tracking-wider">
            {t.howItWorks.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] dark:text-white tracking-tight">
            {t.howItWorks.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#9CA3AF] max-w-lg mx-auto">{t.howItWorks.subtitle}</p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl p-6 bg-[#F8F9FB] dark:bg-[#16181F] border border-[#E5E7EB] dark:border-[#262A33] space-y-4 hover:border-[#CBD5E1] dark:hover:border-[#374151] transition-all shadow-xs group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-white dark:bg-[#1E222B] border border-[#E5E7EB] dark:border-[#262A33] flex items-center justify-center text-[#E5322D] shadow-2xs group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xl font-black text-[#9CA3AF] dark:text-[#4B5563]">
                    {s.num}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-[#111827] dark:text-[#F3F4F6]">{s.title}</h3>
                  <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
