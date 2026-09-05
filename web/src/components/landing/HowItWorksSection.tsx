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
    <section id="how-it-works" className="py-20 px-4 lg:px-8 border-b border-[#E6E0D2] bg-[#F4F0E6] font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#555555] border border-[#E6E0D2] uppercase tracking-wider">
            {t.howItWorks.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#121212] tracking-tight">
            {t.howItWorks.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] max-w-lg mx-auto">{t.howItWorks.subtitle}</p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl p-6 bg-white border border-[#E6E0D2] space-y-4 hover:border-[#D5CCBA] transition-colors shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] flex items-center justify-center text-[#121212]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xl font-bold text-[#A39B8E]">
                    {s.num}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#121212]">{s.title}</h3>
                  <p className="text-xs text-[#555555] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
