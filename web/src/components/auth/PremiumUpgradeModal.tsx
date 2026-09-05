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

  if (!isOpen) return null;

  const handleInstantBypass = () => {
    upgradePlan("semester");
    onClose();
  };

  const handleUpgradeClick = () => {
    if (onOpenPricing) {
      onOpenPricing();
    }
    upgradePlan("semester");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-lg bg-white border border-[#E6E0D2] rounded-3xl shadow-2xl overflow-hidden text-[#121212]">
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 w-52 h-52 bg-amber-300/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-52 h-52 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="p-6 pb-4 border-b border-[#E6E0D2] bg-[#F8F6F0] flex items-center justify-between relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400/90 text-amber-950 flex items-center justify-center shadow-xs border border-amber-300">
              <Crown className="w-5 h-5 text-amber-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base tracking-tight text-[#121212]">
                  {t.premium.lockedFeatureTitle}
                </h3>
                <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 tracking-wider">
                  {t.premium.badgePro}
                </span>
              </div>
              <p className="text-[11px] text-[#737373]">
                {t.premium.activePlanLabel} {user?.planName || t.premium.activePlanFree}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#737373] hover:text-[#121212] hover:bg-[#F1EDE2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feature Context Banner */}
        <div className="p-6 space-y-5">
          {featureContext === "career" ? (
            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300 space-y-1 text-left">
              <div className="flex items-center gap-2 text-amber-950 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{t.premium.unlockCareerTitle}</span>
              </div>
              <p className="text-xs text-amber-900/90 leading-relaxed pl-6">
                {t.premium.unlockCareerDesc}
              </p>
            </div>
          ) : featureContext === "filters" ? (
            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300 space-y-1 text-left">
              <div className="flex items-center gap-2 text-amber-950 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{t.premium.unlockFiltersTitle}</span>
              </div>
              <p className="text-xs text-amber-900/90 leading-relaxed pl-6">
                {t.premium.unlockFiltersDesc}
              </p>
            </div>
          ) : (
            <p className="text-xs text-[#555555] leading-relaxed text-left">
              {t.premium.lockedFeatureSubtitle}
            </p>
          )}

          {/* Benefits List */}
          <div className="space-y-2 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#737373]">
              {t.premium.featureListTitle}
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {t.premium.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] text-xs text-[#262626]"
                >
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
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
              className="w-full py-3 px-4 rounded-xl bg-[#121212] hover:bg-[#2A2A2A] text-white text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.99] cursor-pointer"
            >
              <Crown className="w-4 h-4 text-amber-400" />
              <span>{t.premium.upgradeBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Instant Developer / Tester Bypass Button */}
            <button
              type="button"
              onClick={handleInstantBypass}
              className="w-full py-2.5 px-4 rounded-xl bg-amber-50 hover:bg-amber-100/80 border border-amber-300 text-amber-950 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-amber-600" />
              <span>{t.premium.devBypassBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
