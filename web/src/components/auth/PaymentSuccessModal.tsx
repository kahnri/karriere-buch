"use client";

import React from "react";
import { Crown, Sparkles, Check, ArrowRight, X, ShieldCheck } from "lucide-react";
import { Translations } from "@/locales";

interface PaymentSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  planName?: string;
  t: Translations;
}

export function PaymentSuccessModal({
  isOpen,
  onClose,
  planName = "Semester-Pass (Pro All-Access)",
  t,
}: PaymentSuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
      <div className="relative w-full max-w-md bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors text-center p-6 sm:p-7 space-y-6">
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 w-52 h-52 bg-amber-300/30 dark:bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-52 h-52 bg-emerald-400/20 dark:bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-xl text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#262626] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Crown & Badge */}
        <div className="relative mx-auto w-16 h-16">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-400 to-amber-300 flex items-center justify-center text-amber-950 shadow-md">
            <Crown className="w-8 h-8" />
          </div>
          <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs">
            <Check className="w-3 h-3 stroke-[3]" />
          </span>
        </div>

        {/* Heading */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-400 text-amber-950 tracking-wider">
            {t.payment.activeBadge}
          </span>
          <h3 className="font-extrabold text-xl tracking-tight text-[#121212] dark:text-white">
            {t.payment.successTitle}
          </h3>
          <p className="text-xs text-[#666666] dark:text-[#A3A3A3] max-w-sm mx-auto">
            <span className="font-semibold text-[#121212] dark:text-white">{planName}</span> {t.payment.successSubtitle}
          </p>
        </div>

        {/* Unlocked Benefits */}
        <div className="p-4 rounded-2xl bg-[#F8F6F0] dark:bg-[#1E1E1E] border border-[#E6E0D2] dark:border-[#333333] space-y-2 text-left text-xs">
          <div className="flex items-center gap-2 text-[#262626] dark:text-[#E5E5E5]">
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="font-medium">{t.payment.benefit1}</span>
          </div>
          <div className="flex items-center gap-2 text-[#262626] dark:text-[#E5E5E5]">
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="font-medium">{t.payment.benefit2}</span>
          </div>
          <div className="flex items-center gap-2 text-[#262626] dark:text-[#E5E5E5]">
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="font-medium">{t.payment.benefit3}</span>
          </div>
          <div className="flex items-center gap-2 text-[#262626] dark:text-[#E5E5E5]">
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="font-medium">{t.payment.benefit4}</span>
          </div>
        </div>

        {/* Action CTA */}
        <button
          onClick={onClose}
          className="w-full py-3 px-4 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.99] cursor-pointer"
        >
          <span>{t.payment.continueWorkspaceBtn}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
