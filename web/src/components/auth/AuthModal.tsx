"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Sparkles, GraduationCap, ShieldCheck, CheckCircle2, Cloud } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Translations } from "@/locales";
import { GoogleAuthButton } from "./GoogleAuthButton";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
}

export function AuthModal({ isOpen, onClose, t }: AuthModalProps) {
  const { loginAsDeveloper } = useAuth();
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDeveloperLogin = () => {
    loginAsDeveloper();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-md bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors">
        {/* Subtle decorative background glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-200/30 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-200/20 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="p-6 pb-5 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-start justify-between transition-colors">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-2xl overflow-hidden shadow-xs border border-[#E6E0D2] dark:border-[#333333] bg-white dark:bg-[#1A1A1A] flex items-center justify-center shrink-0">
              <Image
                src="/logo.png"
                alt="KarriereBuch Logo"
                width={44}
                height={44}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base tracking-tight text-[#121212] dark:text-white">
                  {t.auth.welcomeBack}
                </h3>
                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  Google One-Click
                </span>
              </div>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-0.5">
                {t.auth.googleSubtitle}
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

        {/* Modal Content */}
        <div className="p-6 space-y-5">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-300 font-medium">
              {error}
            </div>
          )}

          {/* Benefits Bullet Points */}
          <div className="space-y-2 py-1">
            <div className="flex items-center gap-2.5 text-xs text-[#444444] dark:text-[#CCCCCC]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{t.auth.benefit1}</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#444444] dark:text-[#CCCCCC]">
              <Cloud className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>{t.auth.benefit2}</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#444444] dark:text-[#CCCCCC]">
              <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{t.auth.benefit3}</span>
            </div>
          </div>

          {/* Single Google One-Click Action */}
          <div className="pt-2">
            <GoogleAuthButton
              mode="signin"
              t={t}
              onSuccess={onClose}
              onError={(err) => setError(err)}
            />
          </div>

          {/* Divider */}
          <div className="relative py-1 flex items-center justify-center">
            <div className="border-t border-[#E6E0D2] dark:border-[#2D2D2D] w-full" />
            <span className="bg-white dark:bg-[#161616] px-3 text-[10px] font-mono uppercase text-[#888888] dark:text-[#A3A3A3] absolute">
              {t.auth.orDeveloper}
            </span>
          </div>

          {/* Kağan Bağdemir Developer Fast-Pass */}
          <button
            type="button"
            onClick={handleDeveloperLogin}
            className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-amber-50 to-amber-100/60 dark:from-amber-950/40 dark:to-amber-900/30 border border-amber-300 dark:border-amber-700/60 hover:border-amber-500 dark:hover:border-amber-500 text-amber-950 dark:text-amber-300 text-xs font-bold flex items-center justify-between shadow-2xs hover:shadow-sm transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-2 text-left">
              <span className="w-7 h-7 rounded-lg bg-amber-400/90 text-amber-950 flex items-center justify-center shrink-0 shadow-2xs">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <p className="leading-tight text-[11px] font-extrabold">{t.auth.quickDevLogin}</p>
                <p className="text-[10px] text-amber-800 dark:text-amber-400 font-normal">kagan@kaganbagdemir.de • PRO Sınırsız</p>
              </div>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider bg-amber-400 text-amber-950 px-2 py-0.5 rounded-md">
              PRO Giriş
            </span>
          </button>

          <p className="text-[10px] text-[#888888] dark:text-[#888888] text-center leading-relaxed">
            {t.auth.termsNote}
          </p>
        </div>
      </div>
    </div>
  );
}
