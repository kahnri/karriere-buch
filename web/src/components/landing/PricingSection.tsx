"use client";

import React, { useState } from "react";
import { Check, Loader2, Crown } from "lucide-react";
import { Translations } from "@/locales";
import { useAuth, isAuthorizedDeveloper } from "@/context/AuthContext";

interface PricingSectionProps {
  t: Translations;
  onSelectPlan: (planName: string) => Promise<void> | void;
}

export function PricingSection({ t, onSelectPlan }: PricingSectionProps) {
  const { user } = useAuth();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const isDev = isAuthorizedDeveloper(user?.email);

  const plans = [
    {
      planKey: "free",
      name: t.pricing.freeTitle,
      price: t.pricing.freePrice,
      period: t.pricing.freePeriod,
      desc: t.pricing.freeDesc,
      features: t.pricing.freeFeatures,
      btnText: t.pricing.freeBtn,
      isPopular: false,
      cardStyle: "bg-white dark:bg-[#141414] border-[#E6E0D2] dark:border-[#262626]",
      btnStyle: "bg-[#F8F6F0] dark:bg-[#202020] hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A] text-[#121212] dark:text-white border border-[#E6E0D2] dark:border-[#333333]",
    },
    {
      planKey: "career",
      name: t.pricing.careerTitle,
      price: t.pricing.careerPrice,
      period: t.pricing.careerPeriod,
      desc: t.pricing.careerDesc,
      features: t.pricing.careerFeatures,
      btnText: t.pricing.careerBtn,
      isPopular: false,
      cardStyle: "bg-white dark:bg-[#141414] border-[#E6E0D2] dark:border-[#262626]",
      btnStyle: "bg-[#F8F6F0] dark:bg-[#202020] hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A] text-[#121212] dark:text-white border border-[#E6E0D2] dark:border-[#333333]",
    },
    {
      planKey: "semester",
      name: t.pricing.semesterTitle,
      price: t.pricing.semesterPrice,
      period: t.pricing.semesterPeriod,
      desc: t.pricing.semesterDesc,
      features: t.pricing.semesterFeatures,
      btnText: t.pricing.semesterBtn,
      isPopular: true,
      cardStyle: "bg-white dark:bg-[#181818] border-2 border-[#121212] dark:border-white shadow-md relative",
      btnStyle: "bg-[#121212] dark:bg-white hover:bg-[#262626] dark:hover:bg-[#EDEDED] text-white dark:text-[#121212] font-medium shadow-xs",
    },
    {
      planKey: "master",
      name: t.pricing.masterTitle,
      price: t.pricing.masterPrice,
      period: t.pricing.masterPeriod,
      desc: t.pricing.masterDesc,
      features: t.pricing.masterFeatures,
      btnText: t.pricing.masterBtn,
      isPopular: false,
      cardStyle: "bg-white dark:bg-[#141414] border-[#E6E0D2] dark:border-[#262626]",
      btnStyle: "bg-[#F8F6F0] dark:bg-[#202020] hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A] text-[#121212] dark:text-white border border-[#E6E0D2] dark:border-[#333333]",
    },
  ];

  const handlePlanClick = async (planKey: string) => {
    try {
      setLoadingPlan(planKey);
      await onSelectPlan(planKey);
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section id="pricing" className="py-16 sm:py-20 px-3 sm:px-4 lg:px-8 border-b border-[#E6E0D2] dark:border-[#262626] bg-[#F4F0E6] dark:bg-[#0D0D0D] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white dark:bg-[#1A1A1A] text-[#555555] dark:text-[#A3A3A3] border border-[#E6E0D2] dark:border-[#2E2E2E] uppercase tracking-wider">
            {t.pricing.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#121212] dark:text-white tracking-tight">
            {t.pricing.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] dark:text-[#999999] max-w-lg mx-auto">{t.pricing.subtitle}</p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((p, idx) => {
            const isCurrentPlan =
              (isDev && p.planKey === "master") ||
              (!isDev && user?.plan === p.planKey) ||
              (!user && p.planKey === "free");

            const isLoading = loadingPlan === p.planKey;

            return (
              <div
                key={idx}
                className={`rounded-2xl p-6 flex flex-col justify-between border transition-all ${p.cardStyle}`}
              >
                {p.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#121212] dark:bg-white text-white dark:text-[#121212] text-[10px] font-bold uppercase tracking-wider shadow">
                    <span>{t.pricing.popularBadge}</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-sm text-[#121212] dark:text-white">{p.name}</h3>
                      {isCurrentPlan && (
                        <span className="text-[9px] font-bold uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 px-1.5 py-0.2 rounded-md">
                          Aktif
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] mt-1 min-h-[30px]">{p.desc}</p>
                  </div>

                  <div className="flex items-baseline gap-1.5 pt-2 border-t border-[#E6E0D2] dark:border-[#262626]">
                    <span className="font-mono text-2xl font-bold text-[#121212] dark:text-white">{p.price}</span>
                    <span className="text-xs text-[#737373] dark:text-[#888888]">/ {p.period}</span>
                  </div>

                  <ul className="space-y-2.5 pt-3 text-xs text-[#333333] dark:text-[#CCCCCC]">
                    {p.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#121212] dark:text-white shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <button
                    disabled={isLoading || (isCurrentPlan && p.planKey !== "free")}
                    onClick={() => handlePlanClick(p.planKey)}
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 ${p.btnStyle}`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Checkout...</span>
                      </>
                    ) : isCurrentPlan && p.planKey !== "free" ? (
                      <>
                        <Crown className="w-3.5 h-3.5 text-amber-500" />
                        <span>Mevcut Planınız</span>
                      </>
                    ) : (
                      p.btnText
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
