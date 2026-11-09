"use client";

import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { Translations } from "@/locales";
import { Loader2 } from "lucide-react";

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
  const { setAuthenticatedGoogleUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const tokenClientRef = useRef<any>(null);

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

  // Initialize GIS OAuth 2.0 Token Client (Popup flow, zero ugly iframes)
  useEffect(() => {
    if (!clientId || clientId.trim().length <= 10) return;

    let isMounted = true;

    const initTokenClient = () => {
      if (typeof window === "undefined" || !window.google?.accounts?.oauth2) {
        return false;
      }

      try {
        tokenClientRef.current = window.google.accounts.oauth2.initTokenClient({
          client_id: clientId.trim(),
          scope: "openid email profile",
          callback: async (tokenResponse: any) => {
            if (tokenResponse.error) {
              console.error("Google OAuth token error:", tokenResponse);
              onError?.(
                tokenResponse.error_description ||
                "Google ile oturum açılamadı."
              );
              setLoading(false);
              return;
            }

            if (!tokenResponse.access_token) {
              setLoading(false);
              return;
            }

            try {
              const res = await fetch("/api/auth/google", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ access_token: tokenResponse.access_token }),
              });

              const data = await res.json();
              if (!res.ok) {
                throw new Error(data.error || "Google-Anmeldung fehlgeschlagen.");
              }

              setAuthenticatedGoogleUser(data.user);
              onSuccess();
            } catch (err: any) {
              console.error("Google verify error:", err);
              onError?.(err.message || "Google ile oturum açılamadı.");
            } finally {
              if (isMounted) setLoading(false);
            }
          },
        });
        return true;
      } catch (e) {
        console.warn("Failed to init Google OAuth token client:", e);
        return false;
      }
    };

    if (!initTokenClient()) {
      const interval = setInterval(() => {
        if (initTokenClient()) {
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
  }, [clientId, onSuccess, onError, setAuthenticatedGoogleUser]);

  const handleSignInClick = () => {
    if (loading) return;
    setLoading(true);

    // 1. If Token Client is ready, trigger clean Google OAuth popup
    if (tokenClientRef.current) {
      try {
        tokenClientRef.current.requestAccessToken({ prompt: "" });
        return;
      } catch (e) {
        console.warn("Error requesting access token, falling back to redirect:", e);
      }
    }

    // 2. Fallback: Inform user cleanly if Google GIS script is blocked or client ID is not configured
    setLoading(false);
    onError?.(
      "Google OAuth ist in dieser Umgebung nicht aktiv. Bitte nutze das lokale Studienprofil direkt darüber."
    );
  };

  const buttonText =
    mode === "signin"
      ? t.auth?.googleSignIn || "Google ile Giriş Yap"
      : t.auth?.googleSignUp || "Google ile Kayıt Ol";

  return (
    <button
      type="button"
      onClick={handleSignInClick}
      disabled={loading}
      className="w-full h-12 px-4 rounded-xl border border-neutral-200 dark:border-[#2E333D] bg-white dark:bg-[#181A20] hover:bg-neutral-50 dark:hover:bg-[#22252E] active:border-neutral-400 dark:active:border-neutral-500 text-neutral-800 dark:text-neutral-100 text-sm font-medium flex items-center justify-center gap-3 shadow-xs hover:shadow-sm transition-all duration-150 active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed select-none"
    >
      {loading ? (
        <Loader2 className="w-5 h-5 text-neutral-500 animate-spin" />
      ) : (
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
      )}
      <span>{loading ? "Google..." : buttonText}</span>
    </button>
  );
}
