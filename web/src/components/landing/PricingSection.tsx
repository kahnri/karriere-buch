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
      cardStyle: "bg-[#F8F9FB] dark:bg-[#16181F] border border-[#E5E7EB] dark:border-[#262A33] hover:border-[#CBD5E1] dark:hover:border-[#374151] shadow-xs",
      btnStyle: "bg-white dark:bg-[#1F2430] hover:bg-[#F4F5F8] dark:hover:bg-[#282E3D] text-[#111827] dark:text-white border border-[#E5E7EB] dark:border-[#374151] font-bold shadow-2xs",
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
      cardStyle: "bg-[#F8F9FB] dark:bg-[#16181F] border border-[#E5E7EB] dark:border-[#262A33] hover:border-[#CBD5E1] dark:hover:border-[#374151] shadow-xs",
      btnStyle: "bg-white dark:bg-[#1F2430] hover:bg-[#F4F5F8] dark:hover:bg-[#282E3D] text-[#111827] dark:text-white border border-[#E5E7EB] dark:border-[#374151] font-bold shadow-2xs",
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
      cardStyle: "bg-white dark:bg-[#181B22] border-2 border-[#E5322D] shadow-xl relative z-10",
      btnStyle: "bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold shadow-md hover:shadow-lg active:scale-[0.99]",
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
      cardStyle: "bg-[#F8F9FB] dark:bg-[#16181F] border border-[#E5E7EB] dark:border-[#262A33] hover:border-[#CBD5E1] dark:hover:border-[#374151] shadow-xs",
      btnStyle: "bg-white dark:bg-[#1F2430] hover:bg-[#F4F5F8] dark:hover:bg-[#282E3D] text-[#111827] dark:text-white border border-[#E5E7EB] dark:border-[#374151] font-bold shadow-2xs",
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
    <section id="pricing" className="py-16 sm:py-20 px-3 sm:px-4 lg:px-8 border-b border-[#E5E7EB] dark:border-[#262A33] bg-white dark:bg-[#12141A] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F4F5F8] dark:bg-[#1A1D24] text-[#4B5563] dark:text-[#9CA3AF] border border-[#E5E7EB] dark:border-[#2D333F] uppercase tracking-wider">
            {t.pricing.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] dark:text-white tracking-tight">
            {t.pricing.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#9CA3AF] max-w-lg mx-auto">{t.pricing.subtitle}</p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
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
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#E5322D] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md">
                    <span>{t.pricing.popularBadge}</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-[#111827] dark:text-white">{p.name}</h3>
                      {isCurrentPlan && (
                        <span className="text-[9px] font-bold uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 px-1.5 py-0.2 rounded-md">
                          Aktif
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#4B5563] dark:text-[#9CA3AF] mt-1 min-h-[30px]">{p.desc}</p>
                  </div>

                  <div className="flex items-baseline gap-1.5 pt-2 border-t border-[#E5E7EB] dark:border-[#262A33]">
                    <span className="font-mono text-2xl font-black text-[#111827] dark:text-white">{p.price}</span>
                    <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">/ {p.period}</span>
                  </div>

                  <ul className="space-y-2.5 pt-3 text-xs text-[#374151] dark:text-[#D1D5DB]">
                    {p.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#E5322D] shrink-0 mt-0.5" />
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
