"use client";

import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { Translations } from "@/locales";
import {
  X,
  ExternalLink,
  Key,
  ShieldCheck,
  Check,
  Copy,
  ArrowRight,
  Zap,
} from "lucide-react";

declare global {
  interface Window {
    google?: any;
  }
}

interface GoogleAuthButtonProps {
  mode: "signin" | "signup";
  t: Translations;
  onSuccess: () => void;
  onError?: (err: string) => void;
}

export function GoogleAuthButton({ mode, t, onSuccess, onError }: GoogleAuthButtonProps) {
  const { loginAsDeveloper, setAuthenticatedGoogleUser } = useAuth();
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isGsiRendered, setIsGsiRendered] = useState(false);
  const [inputClientId, setInputClientId] = useState("");
  const [inputClientSecret, setInputClientSecret] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const googleBtnContainerRef = useRef<HTMLDivElement>(null);
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  // Process verified Google token from popup response
  const handleCredentialResponse = async (response: any) => {
    if (!response?.credential) return;
    setLoading(true);
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: response.credential }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Google-Anmeldung fehlgeschlagen.");
      }

      setAuthenticatedGoogleUser(data.user);
      onSuccess();
    } catch (err: any) {
      console.error("GIS Sign-in error:", err);
      onError?.(err.message || "Google ile oturum açılamadı.");
    } finally {
      setLoading(false);
    }
  };

  // Initialize official Google Identity Services (Popup Mode - Zero URL redirects)
  useEffect(() => {
    if (!clientId || clientId.trim().length <= 10) return;

    let isMounted = true;

    const setupGoogleGsi = () => {
      if (typeof window === "undefined" || !window.google?.accounts?.id) return false;

      try {
        window.google.accounts.id.initialize({
          client_id: clientId.trim(),
          callback: handleCredentialResponse,
          ux_mode: "popup",
          auto_select: false,
          cancel_on_tap_outside: true,
        });

        if (googleBtnContainerRef.current && isMounted) {
          googleBtnContainerRef.current.innerHTML = "";
          window.google.accounts.id.renderButton(googleBtnContainerRef.current, {
            type: "standard",
            theme: "outline",
            size: "large",
            text: mode === "signin" ? "signin_with" : "signup_with",
            shape: "rectangular",
            logo_alignment: "left",
            width: 380,
          });
          setIsGsiRendered(true);
        }
        return true;
      } catch (e) {
        console.warn("Failed to initialize GIS:", e);
        return false;
      }
    };

    if (!setupGoogleGsi()) {
      const interval = setInterval(() => {
        if (setupGoogleGsi()) {
          clearInterval(interval);
        }
      }, 250);
      return () => {
        isMounted = false;
        clearInterval(interval);
      };
    }

    return () => {
      isMounted = false;
    };
  }, [clientId, mode]);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleClickFallback = () => {
    if (window.google?.accounts?.id) {
      try {
        window.google.accounts.id.prompt();
      } catch (e) {
        console.warn("Prompt error:", e);
      }
    } else if (!clientId || clientId.trim().length <= 10) {
      setShowConfigModal(true);
    }
  };

  const handleSaveAndLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputClientId.trim()) {
      setSaveError("Lütfen Google Cloud Console'dan aldığınız Client ID'yi girin.");
      return;
    }

    setLoading(true);
    setSaveError(null);

    try {
      const res = await fetch("/api/auth/google/save-config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId: inputClientId.trim(),
          clientSecret: inputClientSecret.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Client ID kaydedilemedi.");
      }

      window.location.reload();
    } catch (err: any) {
      setSaveError(err.message || "Bir hata oluştu.");
      setLoading(false);
    }
  };

  const buttonText =
    mode === "signin"
      ? t.auth?.googleSignIn || "Mit Google fortfahren"
      : t.auth?.googleSignUp || "Mit Google registrieren";

  const currentOrigin =
    typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
  const redirectUri = `${currentOrigin}/api/auth/callback/google`;

  return (
    <>
      <div className="w-full flex flex-col items-center justify-center">
        {/* Official Google GSI Rendered Button Container */}
        <div
          ref={googleBtnContainerRef}
          className={`w-full flex justify-center ${isGsiRendered ? "block" : "hidden"}`}
        />

        {/* Fallback button when GSI is loading or if script is blocked */}
        {!isGsiRendered && (
          <button
            type="button"
            onClick={handleClickFallback}
            disabled={loading}
            className="w-full py-3 px-4 rounded-2xl border border-[#D5D0C5] dark:border-[#333333] bg-white dark:bg-[#1E1E1E] hover:bg-[#F8F6F0] dark:hover:bg-[#282828] hover:border-[#B8B2A5] dark:hover:border-[#555555] active:border-[#121212] dark:active:border-white text-[#121212] dark:text-white text-xs font-bold flex items-center justify-center gap-3 shadow-xs hover:shadow-sm transition-all active:scale-[0.99] cursor-pointer disabled:opacity-60"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.26v3.15C3.25 21.36 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.26C.46 8.16 0 9.97 0 12s.46 3.84 1.26 5.42l4.02-3.15z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.64 1.26 6.58l4.02 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
              />
            </svg>
            <span>{loading ? "Google ile bağlanıyor..." : buttonText}</span>
          </button>
        )}
      </div>

      {/* Real Google OAuth 2.0 Credentials Setup Modal */}
      {showConfigModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors">
            {/* Modal Header */}
            <div className="p-5 pb-4 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-center justify-between transition-colors">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#262626] border border-[#E6E0D2] dark:border-[#333333] flex items-center justify-center shadow-xs">
                  <Key className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-[#121212] dark:text-white">
                    Google ile Gerçek Giriş (OAuth 2.0)
                  </h4>
                  <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">
                    Google Cloud Console Entegrasyonu
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowConfigModal(false)}
                className="p-1.5 rounded-xl text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#EBE7DC] dark:hover:bg-[#262626] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                <p className="font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Google Güvenlik Standardı</span>
                </p>
                <p className="text-[11px] leading-relaxed text-amber-800 dark:text-amber-300">
                  Google&apos;ın resmi oturum açma sayfasına (<strong>accounts.google.com</strong>) yönlendirilmeniz için Google Cloud Console&apos;da oluşturacağınız Client ID gereklidir.
                </p>
              </div>

              {/* Step 1: Open Google Cloud Console */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>1. Google Cloud Credentials Sayfasını Açın</span>
                  <a
                    href="https://console.cloud.google.com/apis/credentials"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 dark:text-blue-400 text-[11px] underline font-bold"
                  >
                    <span>Console&apos;u Aç</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3]">
                  <strong>Create Credentials → OAuth client ID → Web application</strong> seçin.
                </p>
              </div>

              {/* Step 2: Copy values */}
              <div className="space-y-2 pt-1 border-t border-[#E6E0D2] dark:border-[#262626]">
                <span className="text-xs font-semibold block">2. Google Console&apos;a Yapıştırılacak Değerler</span>

                {/* Origin */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#666666] dark:text-[#A3A3A3] block">
                    Authorized JavaScript origins:
                  </label>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#333333] text-[11px] font-mono text-[#121212] dark:text-white truncate">
                      {currentOrigin}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentOrigin, "origin")}
                      className="px-2.5 py-1.5 rounded-lg border border-[#E6E0D2] dark:border-[#333333] hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A] text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      {copiedField === "origin" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span className="text-[10px]">{copiedField === "origin" ? "Kopyalandı" : "Kopyala"}</span>
                    </button>
                  </div>
                </div>

                {/* Redirect URI */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#666666] dark:text-[#A3A3A3] block">
                    Authorized redirect URIs:
                  </label>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#333333] text-[11px] font-mono text-[#121212] dark:text-white truncate">
                      {redirectUri}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopy(redirectUri, "redirect")}
                      className="px-2.5 py-1.5 rounded-lg border border-[#E6E0D2] dark:border-[#333333] hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A] text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      {copiedField === "redirect" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span className="text-[10px]">{copiedField === "redirect" ? "Kopyalandı" : "Kopyala"}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 3: Enter Client ID Form */}
              <form onSubmit={handleSaveAndLogin} className="space-y-3 pt-2 border-t border-[#E6E0D2] dark:border-[#262626]">
                <span className="text-xs font-semibold block">{"3. Alınan Client ID'yi Yapıştırın"}</span>

                {saveError && (
                  <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-300">
                    {saveError}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#555555] dark:text-[#A3A3A3] block">
                    Google Client ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={inputClientId}
                    onChange={(e) => setInputClientId(e.target.value)}
                    placeholder="xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxx.apps.googleusercontent.com"
                    className="w-full px-3 py-2 rounded-xl bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#333333] text-xs text-[#121212] dark:text-white font-mono focus:outline-none focus:border-[#121212] dark:focus:border-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#555555] dark:text-[#A3A3A3] block">
                    Client Secret (Opsiyonel):
                  </label>
                  <input
                    type="password"
                    value={inputClientSecret}
                    onChange={(e) => setInputClientSecret(e.target.value)}
                    placeholder="GOCSPX-xxxxxxxxxxxxxxxxxxxxxxxx"
                    className="w-full px-3 py-2 rounded-xl bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#333333] text-xs text-[#121212] dark:text-white font-mono focus:outline-none focus:border-[#121212] dark:focus:border-white"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      loginAsDeveloper();
                      setShowConfigModal(false);
                      onSuccess();
                    }}
                    className="py-2.5 px-3 rounded-xl border border-[#E6E0D2] dark:border-[#333333] hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A] text-xs font-semibold text-[#555555] dark:text-[#A3A3A3] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-600" />
                    <span>Hızlı Dev Girişi</span>
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer disabled:opacity-60"
                  >
                    <span>{loading ? "Kaydediliyor..." : "Kaydet & Google ile Bağlan"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
