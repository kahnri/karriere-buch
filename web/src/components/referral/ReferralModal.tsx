"use client";

import React, { useState } from "react";
import {
  X,
  Users,
  Share2,
  Copy,
  Check,
  Gift,
  Sparkles,
  Send,
  MessageCircle,
  Award,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Translations } from "@/locales";

interface ReferralModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
}

export function ReferralModal({ isOpen, onClose, t }: ReferralModalProps) {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentOrigin =
    typeof window !== "undefined" ? window.location.origin : "https://karrierebuch.app";

  const referralCode = user?.id ? user.id.replace("usr_", "").slice(0, 8) : "student";
  const referralLink = `${currentOrigin}/?ref=${referralCode}`;

  const shareTextDe = `Hey! Ich plane gerade mein Wirtschaftsinformatik-Studium an der FH Dortmund mit KarriereBuch. Schau dir deinen Verlaufsplan und Wahlmodule an: ${referralLink}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareTextDe)}`;
    window.open(url, "_blank");
  };

  const handleShareTelegram = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent("KarriereBuch - KI-Curriculum & Karriereplaner für dein Studium")}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-md bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-center justify-between transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-xs">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#121212] dark:text-white">
                Kommilitonen einladen
              </h3>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
                Teile KarriereBuch & erhalte Belohnungen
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

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Reward Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50/50 dark:from-amber-950/30 dark:to-orange-950/10 border border-amber-200 dark:border-amber-800/60 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-xs">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Dein Empfehlungs-Bonus</span>
            </div>
            <p className="text-xs text-[#444444] dark:text-[#D4D4D4] leading-relaxed">
              Lade <strong>2 Kommilitonen</strong> ein. Sobald sie ihren Studienplan erstellen, erhältst du <strong>1 Monat Semester-Pass kostenlos</strong> freigeschaltet!
            </p>

            {/* Progress indicator */}
            <div className="pt-2 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-[#666666] dark:text-[#A3A3A3]">
                <span>Erreichte Empfehlungen:</span>
                <span className="font-bold text-[#121212] dark:text-white">0 / 2 Kommilitonen</span>
              </div>
              <div className="w-full h-2 rounded-full bg-amber-200/60 dark:bg-amber-950/60 overflow-hidden">
                <div className="w-1/12 h-full bg-amber-500 rounded-full" />
              </div>
            </div>
          </div>

          {/* Referral Link Copy Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#444444] dark:text-[#CCCCCC] block">
              Dein persönlicher Einladungslink:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={referralLink}
                className="flex-1 px-3 py-2.5 rounded-xl bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#333333] text-xs font-mono text-[#121212] dark:text-white focus:outline-none"
              />
              <button
                onClick={handleCopyLink}
                className="px-3.5 py-2.5 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Kopiert!" : "Kopieren"}</span>
              </button>
            </div>
          </div>

          {/* Quick Share Buttons */}
          <div className="space-y-2 pt-1">
            <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block">
              Direkt in Lerngruppen teilen:
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleShareWhatsApp}
                className="py-2.5 px-3 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-[#128C7E] dark:text-[#25D366] text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </button>

              <button
                onClick={handleShareTelegram}
                className="py-2.5 px-3 rounded-xl bg-[#0088cc]/10 hover:bg-[#0088cc]/20 border border-[#0088cc]/30 text-[#0088cc] dark:text-[#29b6f6] text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Telegram</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
