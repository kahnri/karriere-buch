"use client";

import React, { useState } from "react";
import { X, Mail, Lock, User as UserIcon, Sparkles, GraduationCap, ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Translations } from "@/locales";
import { GoogleAuthButton } from "./GoogleAuthButton";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
  initialMode?: "signin" | "signup";
}

export function AuthModal({ isOpen, onClose, t, initialMode = "signin" }: AuthModalProps) {
  const { login, register, loginAsDeveloper } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === "signin") {
        if (!email.trim()) {
          setError("Lütfen geçerli bir e-posta adresi girin.");
          setLoading(false);
          return;
        }
        await login(email, password);
      } else {
        if (!name.trim() || !email.trim()) {
          setError("Lütfen tüm alanları doldurun.");
          setLoading(false);
          return;
        }
        await register(name, email, password);
      }
      onClose();
    } catch (err: any) {
      setError(err.message || "Giriş yapılırken bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeveloperLogin = () => {
    loginAsDeveloper();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-md bg-white border border-[#E6E0D2] rounded-3xl shadow-2xl overflow-hidden text-[#121212]">
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="p-6 pb-4 border-b border-[#E6E0D2] bg-[#F8F6F0] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#E5322D] flex items-center justify-center text-white shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#121212]">
                {mode === "signin" ? t.auth.signInTab : t.auth.signUpTab}
              </h3>
              <p className="text-[11px] text-[#737373]">KarriereBuch Cloud</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#737373] hover:text-[#121212] hover:bg-[#F1EDE2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-6 pt-5">
          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F4F0E6] border border-[#E6E0D2] text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError(null);
              }}
              className={`py-2 rounded-lg transition-all ${
                mode === "signin" ? "bg-white text-[#121212] shadow-xs" : "text-[#737373] hover:text-[#121212]"
              }`}
            >
              {t.auth.signInTab}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError(null);
              }}
              className={`py-2 rounded-lg transition-all ${
                mode === "signup" ? "bg-white text-[#121212] shadow-xs" : "text-[#737373] hover:text-[#121212]"
              }`}
            >
              {t.auth.signUpTab}
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {error}
            </div>
          )}

          {/* Google One-Click Sign In / Register */}
          <GoogleAuthButton
            mode={mode}
            t={t}
            onSuccess={onClose}
            onError={(err) => setError(err)}
          />

          {/* Divider between Google and Email */}
          <div className="relative py-1 flex items-center justify-center">
            <div className="border-t border-[#E6E0D2] w-full" />
            <span className="bg-white px-3 text-[10px] font-mono uppercase text-[#888888] absolute">
              {t.auth.orDivider}
            </span>
          </div>

          {mode === "signup" && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#121212] flex items-center gap-1.5">
                <UserIcon className="w-3.5 h-3.5 text-[#737373]" />
                <span>{t.auth.nameLabel}</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.auth.namePlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] text-xs text-[#121212] placeholder-[#888888] focus:outline-none focus:border-[#121212] focus:bg-white transition-all shadow-2xs"
                required
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#121212] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#737373]" />
              <span>{t.auth.emailLabel}</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.auth.emailPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] text-xs text-[#121212] placeholder-[#888888] focus:outline-none focus:border-[#121212] focus:bg-white transition-all shadow-2xs"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#121212] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#737373]" />
              <span>{t.auth.passwordLabel}</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.auth.passwordPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] text-xs text-[#121212] placeholder-[#888888] focus:outline-none focus:border-[#121212] focus:bg-white transition-all shadow-2xs"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#121212] hover:bg-[#2A2A2A] text-white text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.99] cursor-pointer"
          >
            <span>{mode === "signin" ? t.auth.loginBtn : t.auth.registerBtn}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Divider */}
          <div className="relative py-2 flex items-center justify-center">
            <div className="border-t border-[#E6E0D2] w-full" />
            <span className="bg-white px-3 text-[10px] font-mono uppercase text-[#888888] absolute">
              Veya
            </span>
          </div>

          {/* Developer Quick-Login Button */}
          <button
            type="button"
            onClick={handleDeveloperLogin}
            className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-amber-50 to-amber-100/60 border border-amber-300 hover:border-amber-500 text-amber-950 text-xs font-bold flex items-center justify-between shadow-2xs hover:shadow-sm transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-2 text-left">
              <span className="w-6 h-6 rounded-lg bg-amber-400/80 text-amber-950 flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <div>
                <p className="leading-tight text-[11px] font-extrabold">{t.auth.quickDevLogin}</p>
                <p className="text-[10px] text-amber-800 font-normal">kagan@kaganbagdemir.de • PRO Sınırsız</p>
              </div>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider bg-amber-400 text-amber-950 px-2 py-0.5 rounded-md">
              Hızlı Giriş
            </span>
          </button>

          <p className="text-[10px] text-[#888888] text-center pt-1 leading-relaxed">
            {t.auth.termsNote}
          </p>
        </form>
      </div>
    </div>
  );
}
