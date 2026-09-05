"use client";

import React from "react";
import { Check } from "lucide-react";
import { Translations } from "@/locales";

interface PricingSectionProps {
  t: Translations;
  onSelectPlan: (planName: string) => void;
}

export function PricingSection({ t, onSelectPlan }: PricingSectionProps) {
  const plans = [
    {
      name: t.pricing.freeTitle,
      price: t.pricing.freePrice,
      period: t.pricing.freePeriod,
      desc: t.pricing.freeDesc,
      features: t.pricing.freeFeatures,
      btnText: t.pricing.freeBtn,
      isPopular: false,
      cardStyle: "bg-white border-[#E6E0D2]",
      btnStyle: "bg-[#F8F6F0] hover:bg-[#F1EDE2] text-[#121212] border border-[#E6E0D2]",
    },
    {
      name: t.pricing.careerTitle,
      price: t.pricing.careerPrice,
      period: t.pricing.careerPeriod,
      desc: t.pricing.careerDesc,
      features: t.pricing.careerFeatures,
      btnText: t.pricing.careerBtn,
      isPopular: false,
      cardStyle: "bg-white border-[#E6E0D2]",
      btnStyle: "bg-[#F8F6F0] hover:bg-[#F1EDE2] text-[#121212] border border-[#E6E0D2]",
    },
    {
      name: t.pricing.semesterTitle,
      price: t.pricing.semesterPrice,
      period: t.pricing.semesterPeriod,
      desc: t.pricing.semesterDesc,
      features: t.pricing.semesterFeatures,
      btnText: t.pricing.semesterBtn,
      isPopular: true,
      cardStyle: "bg-white border-2 border-[#121212] shadow-md relative",
      btnStyle: "bg-[#121212] hover:bg-[#262626] text-white font-medium shadow-xs",
    },
    {
      name: t.pricing.masterTitle,
      price: t.pricing.masterPrice,
      period: t.pricing.masterPeriod,
      desc: t.pricing.masterDesc,
      features: t.pricing.masterFeatures,
      btnText: t.pricing.masterBtn,
      isPopular: false,
      cardStyle: "bg-white border-[#E6E0D2]",
      btnStyle: "bg-[#F8F6F0] hover:bg-[#F1EDE2] text-[#121212] border border-[#E6E0D2]",
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4 lg:px-8 border-b border-[#E6E0D2] bg-[#F4F0E6] font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#555555] border border-[#E6E0D2] uppercase tracking-wider">
            {t.pricing.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#121212] tracking-tight">
            {t.pricing.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] max-w-lg mx-auto">{t.pricing.subtitle}</p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((p, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 flex flex-col justify-between border transition-all ${p.cardStyle}`}
            >
              {p.isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#121212] text-white text-[10px] font-medium uppercase tracking-wider shadow">
                  <span>{t.pricing.popularBadge}</span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-sm text-[#121212]">{p.name}</h3>
                  <p className="text-[11px] text-[#666666] mt-1 min-h-[30px]">{p.desc}</p>
                </div>

                <div className="flex items-baseline gap-1.5 pt-2 border-t border-[#E6E0D2]">
                  <span className="font-mono text-2xl font-bold text-[#121212]">{p.price}</span>
                  <span className="text-xs text-[#737373]">/ {p.period}</span>
                </div>

                <ul className="space-y-2.5 pt-3 text-xs text-[#333333]">
                  {p.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#121212] shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => onSelectPlan(p.name)}
                  className={`w-full py-2 rounded-lg text-xs transition-colors ${p.btnStyle}`}
                >
                  {p.btnText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
