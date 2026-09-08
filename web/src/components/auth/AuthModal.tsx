"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { Translations } from "@/locales";
import { GoogleAuthButton } from "./GoogleAuthButton";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
}

export function AuthModal({ isOpen, onClose, t }: AuthModalProps) {
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-[380px] bg-white dark:bg-[#15171C] border border-[#E5E7EB] dark:border-[#262A35] rounded-3xl shadow-2xl p-6 sm:p-7 text-[#121212] dark:text-[#F5F5F5] transition-colors">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#20232B] transition-colors cursor-pointer"
          aria-label="Schließen"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Centered Brand Icon */}
        <div className="flex flex-col items-center text-center mt-1">
          <div className="relative w-14 h-14 rounded-2xl overflow-hidden shadow-xs border border-neutral-200 dark:border-[#2D3342] bg-white dark:bg-[#1E2028] p-1.5 flex items-center justify-center mb-3.5">
            <Image
              src="/logo.png"
              alt="KarriereBuch Logo"
              width={48}
              height={48}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          <h3 className="font-bold text-lg text-neutral-900 dark:text-white tracking-tight">
            {t.auth.welcomeBack}
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 max-w-[280px] leading-relaxed">
            {t.auth.googleSubtitle}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-xs text-red-700 dark:text-red-300 font-medium text-center">
            {error}
          </div>
        )}

        {/* Google Sign-in Action */}
        <div className="mt-6">
          <GoogleAuthButton
            mode="signin"
            t={t}
            onSuccess={onClose}
            onError={(err) => setError(err)}
          />
        </div>

        {/* Legal Disclaimer */}
        <p className="text-[11px] text-neutral-400 dark:text-neutral-500 text-center leading-relaxed mt-5">
          {t.auth.termsNote}
        </p>
      </div>
    </div>
  );
}
