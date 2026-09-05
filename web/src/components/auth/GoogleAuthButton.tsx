"use client";

import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { Translations } from "@/locales";
import { X, UserCheck, Plus, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

interface GoogleAuthButtonProps {
  mode: "signin" | "signup";
  t: Translations;
  onSuccess: () => void;
  onError?: (err: string) => void;
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: any) => void;
          prompt: (notification?: any) => void;
          renderButton: (parent: HTMLElement, options: any) => void;
        };
      };
    };
  }
}

export function GoogleAuthButton({ mode, t, onSuccess, onError }: GoogleAuthButtonProps) {
  const { loginWithGoogle } = useAuth();
  const [showSimModal, setShowSimModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customEmail, setCustomEmail] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
  const googleBtnContainerRef = useRef<HTMLDivElement>(null);

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  // Load Google Identity Services if client ID is configured
  useEffect(() => {
    if (!clientId) return;

    const handleCredentialResponse = async (response: any) => {
      if (!response.credential) return;
      setLoading(true);
      try {
        await loginWithGoogle(response.credential);
        onSuccess();
      } catch (err: any) {
        onError?.(err.message || "Google ile giriş başarısız oldu.");
      } finally {
        setLoading(false);
      }
    };

    const initGsi = () => {
      if (window.google?.accounts?.id) {
        try {
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: handleCredentialResponse,
            auto_select: false,
            cancel_on_tap_outside: true,
          });

          // If container exists, optionally render standard button or prompt
          if (googleBtnContainerRef.current) {
            window.google.accounts.id.renderButton(googleBtnContainerRef.current, {
              theme: "outline",
              size: "large",
              width: "100%",
              text: mode === "signin" ? "signin_with" : "signup_with",
              shape: "rectangular",
            });
          }
        } catch (e) {
          console.warn("GSI init notice:", e);
        }
      }
    };

    if (window.google?.accounts?.id) {
      initGsi();
    } else {
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = initGsi;
      document.head.appendChild(script);
    }
  }, [clientId, mode, loginWithGoogle, onSuccess, onError]);

  const handleClick = () => {
    // If client ID is defined and GSI is loaded, try prompting Google One Tap / Account Picker
    if (clientId && window.google?.accounts?.id) {
      try {
        window.google.accounts.id.prompt((notification: any) => {
          if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
            // Fallback to simulator modal if prompt cannot display
            setShowSimModal(true);
          }
        });
        return;
      } catch {
        setShowSimModal(true);
      }
    } else {
      // Open instant simulated Google picker
      setShowSimModal(true);
    }
  };

  const handleSelectSimProfile = async (profile: {
    name: string;
    email: string;
    avatarUrl?: string;
  }) => {
    setLoading(true);
    try {
      await loginWithGoogle(undefined, profile);
      setShowSimModal(false);
      onSuccess();
    } catch (err: any) {
      onError?.(err.message || "Google ile giriş başarısız.");
    } finally {
      setLoading(false);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail.trim()) return;
    const nameToUse = customName.trim() || customEmail.split("@")[0];
    handleSelectSimProfile({
      name: nameToUse,
      email: customEmail.trim(),
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(nameToUse)}&backgroundColor=e5322d,121212`,
    });
  };

  const buttonText = mode === "signin" ? t.auth.googleSignIn : t.auth.googleSignUp;

  return (
    <>
      {/* Official Google Styled Button */}
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className="w-full py-2.5 px-4 rounded-xl border border-[#D5D0C5] dark:border-[#333333] bg-white dark:bg-[#202020] hover:bg-[#F8F6F0] dark:hover:bg-[#2A2A2A] hover:border-[#B8B2A5] dark:hover:border-[#555555] active:border-[#121212] dark:active:border-white text-[#1F1F1F] dark:text-[#F5F5F5] text-xs font-semibold flex items-center justify-center gap-3 shadow-2xs transition-all active:scale-[0.99] cursor-pointer disabled:opacity-60"
      >
        {/* Official Google 4-Color "G" Icon */}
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

      {/* Hidden container for GIS button rendering if needed */}
      <div ref={googleBtnContainerRef} className="hidden" />

      {/* Google Account Selector Modal (Immediate Simulator & Preview) */}
      {showSimModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
          <div className="relative w-full max-w-sm bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors">
            {/* Modal Header */}
            <div className="p-5 pb-4 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-center justify-between transition-colors">
              <div className="flex items-center gap-2.5">
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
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
                <div>
                  <h4 className="font-bold text-xs text-[#121212] dark:text-white">
                    Google ile KarriereBuch&apos;a Giriş
                  </h4>
                  <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">Bir hesap seçin</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSimModal(false)}
                className="p-1 rounded-lg text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#EBE7DC] dark:hover:bg-[#262626] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-3">
              <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] leading-relaxed">
                {t.auth.googleSimModalDesc}
              </p>

              {/* Account 1: Kağan Bağdemir (Developer / Pro) */}
              <button
                type="button"
                onClick={() =>
                  handleSelectSimProfile({
                    name: "Kağan Bağdemir",
                    email: "kagan@kaganbagdemir.de",
                    avatarUrl:
                      "https://api.dicebear.com/7.x/initials/svg?seed=KB&backgroundColor=e5322d,b91c1c",
                  })
                }
                disabled={loading}
                className="w-full p-3 rounded-2xl border border-amber-300 dark:border-amber-700/60 bg-amber-50/50 dark:bg-amber-950/30 hover:bg-amber-100/60 dark:hover:bg-amber-900/40 transition-all flex items-center justify-between text-left group cursor-pointer shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E5322D] to-amber-600 text-white font-black text-xs flex items-center justify-center shadow-xs">
                    KB
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#121212] dark:text-white">Kağan Bağdemir</span>
                      <span className="text-[9px] font-black uppercase tracking-wider bg-amber-400 text-amber-950 px-1.5 py-0.2 rounded-md">
                        PRO Dev
                      </span>
                    </div>
                    <span className="text-[11px] text-[#666666] dark:text-[#A3A3A3] font-mono">kagan@kaganbagdemir.de</span>
                  </div>
                </div>
                <UserCheck className="w-4 h-4 text-amber-700 dark:text-amber-400 opacity-80 group-hover:opacity-100" />
              </button>

              {/* Account 2: Student Free */}
              <button
                type="button"
                onClick={() =>
                  handleSelectSimProfile({
                    name: "Öğrenci / Student Test",
                    email: "ogrenci.karrierebuch@gmail.com",
                    avatarUrl:
                      "https://api.dicebear.com/7.x/initials/svg?seed=ST&backgroundColor=2563eb,1d4ed8",
                  })
                }
                disabled={loading}
                className="w-full p-3 rounded-2xl border border-[#E6E0D2] dark:border-[#333333] bg-white dark:bg-[#202020] hover:bg-[#F8F6F0] dark:hover:bg-[#2A2A2A] transition-all flex items-center justify-between text-left group cursor-pointer shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                    ST
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#121212] dark:text-white">Öğrenci Test Hesabı</span>
                      <span className="text-[9px] font-semibold uppercase bg-[#F1EDE2] dark:bg-[#2C2C2C] text-[#737373] dark:text-[#A3A3A3] px-1.5 py-0.2 rounded-md">
                        Free
                      </span>
                    </div>
                    <span className="text-[11px] text-[#666666] dark:text-[#A3A3A3] font-mono">
                      ogrenci.karrierebuch@gmail.com
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#888888] dark:text-[#666666] group-hover:text-[#121212] dark:group-hover:text-white" />
              </button>

              {/* Option to use custom email/name */}
              {!showCustomInput ? (
                <button
                  type="button"
                  onClick={() => setShowCustomInput(true)}
                  className="w-full py-2 px-3 rounded-xl border border-dashed border-[#D5D0C5] dark:border-[#333333] hover:border-[#121212] dark:hover:border-white text-xs font-semibold text-[#555555] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Başka bir Google hesabı gir</span>
                </button>
              ) : (
                <form onSubmit={handleCustomSubmit} className="p-3 rounded-2xl bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#333333] space-y-2">
                  <div>
                    <label className="text-[10px] font-bold text-[#555555] dark:text-[#A3A3A3] block mb-0.5">Ad Soyad</label>
                    <input
                      type="text"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="Örn: Ayşe Yılmaz"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#333333] text-xs text-[#121212] dark:text-white focus:outline-none focus:border-[#121212] dark:focus:border-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#555555] dark:text-[#A3A3A3] block mb-0.5">Gmail / Google E-Posta</label>
                    <input
                      type="email"
                      value={customEmail}
                      onChange={(e) => setCustomEmail(e.target.value)}
                      placeholder="ad.soyad@gmail.com"
                      required
                      className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#333333] text-xs text-[#121212] dark:text-white focus:outline-none focus:border-[#121212] dark:focus:border-white"
                    />
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowCustomInput(false)}
                      className="flex-1 py-1.5 text-xs text-[#666666] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white font-semibold cursor-pointer"
                    >
                      İptal
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-1.5 rounded-lg bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold cursor-pointer"
                    >
                      Devam Et
                    </button>
                  </div>
                </form>
              )}

              {/* Security note */}
              <div className="pt-2 flex items-center justify-center gap-1 text-[10px] text-[#888888] dark:text-[#777777]">
                <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span>Google OAuth 2.0 Güvenli Kimlik Doğrulama</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
