"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  X,
  UserCheck,
  ShieldCheck,
  FolderOpen,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Translations } from "@/locales";
import { useAuth } from "@/context/AuthContext";
import { GoogleAuthButton } from "./GoogleAuthButton";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSavedPlans?: () => void;
  t: Translations;
}

export function AuthModal({
  isOpen,
  onClose,
  onOpenSavedPlans,
  t,
}: AuthModalProps) {
  const { user, loginWithGoogle } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const hasGoogleClientId = Boolean(
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID &&
      process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID.trim().length > 10
  );

  const isTr = t.nav.features === "Özellikler";
  const isEn = t.nav.features === "Features";

  const handleSaveLocalProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanName = name.trim();
    if (!cleanName) {
      setError(
        isTr
          ? "Lütfen adınızı veya bir profil adı girin."
          : isEn
          ? "Please enter your name or a profile label."
          : "Bitte gib deinen Namen oder ein Profilkürzel ein."
      );
      return;
    }

    const cleanEmail =
      email.trim() ||
      `${cleanName.toLowerCase().replace(/[^a-z0-9]/g, "") || "stud"}@lokal.karrierebuch.app`;

    await loginWithGoogle(undefined, {
      name: cleanName,
      email: cleanEmail,
    });

    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-[420px] bg-white dark:bg-[#15171C] border border-[#E5E7EB] dark:border-[#262A35] rounded-3xl shadow-2xl p-6 sm:p-7 text-[#121212] dark:text-[#F5F5F5] transition-colors">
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
          <div className="relative w-13 h-13 rounded-2xl overflow-hidden shadow-xs border border-neutral-200 dark:border-[#2D3342] bg-white dark:bg-[#1E2028] p-1.5 flex items-center justify-center mb-3">
            <Image
              src="/logo.png"
              alt="KarriereBuch Logo"
              width={44}
              height={44}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/70 text-[10px] font-extrabold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider mb-2">
            <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
            <span>
              {isTr
                ? "100% Ücretsiz • DSGVO Uyumlu"
                : isEn
                ? "100% Free • Privacy-First"
                : "100% Kostenlos • DSGVO-konform"}
            </span>
          </div>

          <h3 className="font-bold text-lg text-neutral-900 dark:text-white tracking-tight">
            {isTr
              ? "Öğrenci Profili & Plan Kaydı"
              : isEn
              ? "Student Profile & Plan Sync"
              : "Studienprofil & Plan-Speicherung"}
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 max-w-[330px] leading-relaxed">
            {isTr
              ? "Planların, geçtiğin dersler ve notların şifresiz olarak tarayıcında saklanır ve istediğin an .json dosyası olarak yedeklenebilir."
              : isEn
              ? "Your study plans, passed courses, and grades are saved locally in your browser and can be backed up as a .json file anytime."
              : "Deine Studienpläne, bestandenen Module und Noten werden lokal im Browser gespeichert und lassen sich jederzeit als .json-Backup sichern."}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-xs text-red-700 dark:text-red-300 font-medium text-center">
            {error}
          </div>
        )}

        {/* Instant Local Student Profile Form */}
        <form onSubmit={handleSaveLocalProfile} className="mt-5 space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-neutral-700 dark:text-neutral-300 mb-1">
              {isTr ? "Adın / Profil Adı *" : isEn ? "Your Name / Profile Label *" : "Dein Name / Profilname *"}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isTr ? "Örn: Kağan Bağdemir" : isEn ? "e.g. Alex Miller" : "z.B. Max Mustermann"}
              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#1C1F26] border border-neutral-200 dark:border-[#2E333D] text-xs font-medium text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-[#E5322D] transition-colors"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-neutral-700 dark:text-neutral-300 mb-1">
              {isTr
                ? "Üniversite E-Postası veya Not (İsteğe bağlı)"
                : isEn
                ? "University Email or Note (Optional)"
                : "Hochschul-E-Mail oder Notiz (optional)"}
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                isTr
                  ? "Örn: ad.soyad@tu-dortmund.de"
                  : isEn
                  ? "e.g. student@tum.de"
                  : "z.B. max.mustermann@rwth-aachen.de"
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#1C1F26] border border-neutral-200 dark:border-[#2E333D] text-xs font-medium text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-[#E5322D] transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full h-11 px-4 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-[0.99]"
          >
            {savedNotice ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {isTr ? "Profil Kaydedildi!" : isEn ? "Profile Saved!" : "Profil aktiviert!"}
                </span>
              </>
            ) : (
              <>
                <UserCheck className="w-4 h-4" />
                <span>
                  {isTr
                    ? "Profili Etkinleştir & Planları Bağla"
                    : isEn
                    ? "Activate Profile & Link Plans"
                    : "Studienprofil aktivieren & speichern"}
                </span>
              </>
            )}
          </button>
        </form>

        {/* Quick Link to Saved Plans & JSON Backup */}
        {onOpenSavedPlans && (
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSavedPlans();
            }}
            className="mt-3 w-full py-2.5 px-3.5 rounded-xl border border-neutral-200 dark:border-[#2E333D] bg-neutral-50/80 dark:bg-[#1C1F26] hover:bg-neutral-100 dark:hover:bg-[#242832] text-xs font-bold text-neutral-700 dark:text-neutral-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <FolderOpen className="w-3.5 h-3.5 text-[#E5322D]" />
            <span>
              {isTr
                ? "Kayıtlı Planlar & .JSON Yedekleme"
                : isEn
                ? "Saved Plans & .JSON Backup"
                : "Gespeicherte Pläne & .JSON-Backup öffnen"}
            </span>
          </button>
        )}

        {/* Optional Google OAuth (only shown if NEXT_PUBLIC_GOOGLE_CLIENT_ID is configured) */}
        {hasGoogleClientId && (
          <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-[#262A35]">
            <GoogleAuthButton
              mode="signin"
              t={t}
              onSuccess={onClose}
              onError={(err) => setError(err)}
            />
          </div>
        )}

        {/* Privacy Note */}
        <p className="text-[11px] text-neutral-400 dark:text-neutral-500 text-center leading-relaxed mt-4 flex items-center justify-center gap-1">
          <Sparkles className="w-3 h-3 text-[#E5322D] shrink-0" />
          <span>
            {isTr
              ? "Şifre gerekmez • Verilerin cihazında güvende kalır"
              : isEn
              ? "No password required • Data stays on your device"
              : "Kein Passwort nötig • Alle Daten bleiben auf deinem Gerät"}
          </span>
        </p>
      </div>
    </div>
  );
}
