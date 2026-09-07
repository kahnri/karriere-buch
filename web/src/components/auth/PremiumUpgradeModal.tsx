"use client";

import React from "react";
import { X, Sparkles, Check, Crown, ShieldAlert, ArrowRight, Zap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Translations } from "@/locales";

interface PremiumUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
  featureContext?: "career" | "filters" | "general";
  onOpenPricing?: () => void;
}

export function PremiumUpgradeModal({
  isOpen,
  onClose,
  t,
  featureContext = "general",
  onOpenPricing,
}: PremiumUpgradeModalProps) {
  const { user, upgradePlan } = useAuth();
  const [loading, setLoading] = React.useState(false);

  if (!isOpen) return null;

  const handleInstantBypass = () => {
    upgradePlan("semester");
    onClose();
  };

  const handleUpgradeClick = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: "semester",
          email: user?.email,
          userId: user?.id,
        }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        upgradePlan("semester");
        onClose();
      }
    } catch (err) {
      console.error("Checkout initiation error:", err);
      upgradePlan("semester");
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-lg bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors">
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 w-52 h-52 bg-amber-300/30 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-52 h-52 bg-amber-400/20 dark:bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="p-6 pb-4 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-center justify-between relative transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400/90 text-amber-950 flex items-center justify-center shadow-xs border border-amber-300">
              <Crown className="w-5 h-5 text-amber-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base tracking-tight text-[#121212] dark:text-white">
                  {t.premium.lockedFeatureTitle}
                </h3>
                <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 tracking-wider">
                  {t.premium.badgePro}
                </span>
              </div>
              <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                {t.premium.activePlanLabel} {user?.planName || t.premium.activePlanFree}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#262626] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feature Context Banner */}
        <div className="p-6 space-y-5">
          {featureContext === "career" ? (
            <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-700/60 space-y-1 text-left">
              <div className="flex items-center gap-2 text-amber-950 dark:text-amber-300 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>{t.premium.unlockCareerTitle}</span>
              </div>
              <p className="text-xs text-amber-900/90 dark:text-amber-200/80 leading-relaxed pl-6">
                {t.premium.unlockCareerDesc}
              </p>
            </div>
          ) : featureContext === "filters" ? (
            <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-700/60 space-y-1 text-left">
              <div className="flex items-center gap-2 text-amber-950 dark:text-amber-300 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>{t.premium.unlockFiltersTitle}</span>
              </div>
              <p className="text-xs text-amber-900/90 dark:text-amber-200/80 leading-relaxed pl-6">
                {t.premium.unlockFiltersDesc}
              </p>
            </div>
          ) : (
            <p className="text-xs text-[#555555] dark:text-[#D4D4D4] leading-relaxed text-left">
              {t.premium.lockedFeatureSubtitle}
            </p>
          )}

          {/* Benefits List */}
          <div className="space-y-2 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#737373] dark:text-[#A3A3A3]">
              {t.premium.featureListTitle}
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {t.premium.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#2D2D2D] text-xs text-[#262626] dark:text-[#E5E5E5]"
                >
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span className="font-medium leading-snug">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={handleUpgradeClick}
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.99] cursor-pointer disabled:opacity-60"
            >
              <Crown className="w-4 h-4 text-amber-400 dark:text-amber-500" />
              <span>{loading ? "Stripe Checkout wird geladen..." : t.premium.upgradeBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Instant Developer / Tester Bypass Button */}
            <button
              type="button"
              onClick={handleInstantBypass}
              className="w-full py-2.5 px-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100/80 dark:hover:bg-amber-900/50 border border-amber-300 dark:border-amber-700/60 text-amber-950 dark:text-amber-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>{t.premium.devBypassBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
