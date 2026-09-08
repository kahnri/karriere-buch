"use client";

import React, { useState, useRef, useEffect } from "react";
import { User, Crown, LogOut, Sparkles, ChevronDown, Check, Zap, LogIn, FolderOpen, Compass, BookmarkCheck, Receipt, Gift } from "lucide-react";
import { useAuth, isAuthorizedDeveloper } from "@/context/AuthContext";
import { Translations } from "@/locales";

interface UserMenuProps {
  t: Translations;
  onOpenAuth: () => void;
  onOpenUpgrade?: () => void;
  onOpenSavedPlans?: () => void;
  onOpenBilling?: () => void;
  onOpenReferral?: () => void;
  compact?: boolean;
}

export function UserMenu({ t, onOpenAuth, onOpenUpgrade, onOpenSavedPlans, onOpenBilling, onOpenReferral, compact }: UserMenuProps) {
  const { user, logout, togglePremium, loginAsDeveloper, savedPlans } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // If not logged in, render Sign In button
  if (!user) {
    return (
      <button
        onClick={onOpenAuth}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E6E0D2] dark:border-[#333333] bg-white dark:bg-[#1C1C1C] hover:bg-[#F8F6F0] dark:hover:bg-[#262626] text-xs font-bold text-[#121212] dark:text-[#F5F5F5] transition-colors shadow-2xs cursor-pointer"
      >
        <LogIn className="w-3.5 h-3.5 text-[#121212] dark:text-[#F5F5F5]" />
        <span>{t.auth.signIn}</span>
      </button>
    );
  }

  const isPro = user.isPremium;

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border transition-all cursor-pointer ${
          isPro
            ? "bg-gradient-to-r from-amber-50 to-white dark:from-amber-950/40 dark:to-[#1C1C1C] border-amber-300 dark:border-amber-700/60 hover:border-amber-400 dark:hover:border-amber-500 shadow-2xs"
            : "bg-white dark:bg-[#1C1C1C] border-[#E6E0D2] dark:border-[#333333] hover:border-[#CCCCCC] dark:hover:border-[#555555] shadow-2xs"
        }`}
      >
        {/* Avatar badge */}
        <div
          className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold overflow-hidden ${
            isPro ? "bg-amber-400 text-amber-950 font-black" : "bg-[#121212] dark:bg-white text-white dark:text-[#121212]"
          }`}
        >
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover rounded-lg" />
          ) : isPro ? (
            <Crown className="w-3.5 h-3.5" />
          ) : (
            user.name.charAt(0).toUpperCase()
          )}
        </div>

        {/* User name & Pro Pill */}
        {!compact && (
          <div className="hidden sm:flex items-center gap-1.5 text-left">
            <span className="text-xs font-bold text-[#121212] dark:text-[#F5F5F5] truncate max-w-[110px]">
              {user.name}
            </span>
            {isPro ? (
              <span className="text-[9px] font-black uppercase tracking-wider bg-amber-400 text-amber-950 px-1.5 py-0.2 rounded-md">
                PRO
              </span>
            ) : (
              <span className="text-[9px] font-semibold uppercase bg-[#F1EDE2] dark:bg-[#262626] text-[#737373] dark:text-[#A3A3A3] px-1.5 py-0.2 rounded-md">
                FREE
              </span>
            )}
          </div>
        )}

        <ChevronDown
          className={`w-3.5 h-3.5 text-[#737373] dark:text-[#A3A3A3] transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Popover Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#333333] shadow-2xl p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-left font-sans">
          {/* User Info Header */}
          <div className="p-2 border-b border-[#F1EDE2] dark:border-[#262626] mb-2 flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold overflow-hidden shrink-0 ${
                isPro ? "bg-amber-400 text-amber-950 font-black" : "bg-[#121212] dark:bg-white text-white dark:text-[#121212]"
              }`}
            >
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover rounded-xl" />
              ) : isPro ? (
                <Crown className="w-4 h-4" />
              ) : (
                user.name.charAt(0).toUpperCase()
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#121212] dark:text-[#F5F5F5] truncate">{user.name}</p>
                {isPro ? (
                  <span className="text-[9px] font-black uppercase tracking-wider bg-amber-400 text-amber-950 px-1.5 py-0.2 rounded-md flex items-center gap-1">
                    <Crown className="w-2.5 h-2.5" />
                    PRO
                  </span>
                ) : (
                  <span className="text-[9px] font-semibold uppercase bg-[#F1EDE2] dark:bg-[#262626] text-[#737373] dark:text-[#A3A3A3] px-1.5 py-0.2 rounded-md">
                    FREE
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3] font-mono truncate">{user.email}</p>
            </div>
          </div>

          {/* User Active Preferences & Saved Modulhandbuch Info */}
          <div className="p-2.5 mb-2 rounded-xl bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#2C2C2C] space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between text-[#737373] dark:text-[#A3A3A3]">
              <span className="flex items-center gap-1">
                <Compass className="w-3 h-3 text-[#121212] dark:text-white" />
                <span>Uzmanlık / Profil:</span>
              </span>
              <span className="font-semibold text-[#121212] dark:text-[#F5F5F5] truncate max-w-[110px]" title={user.preferences?.selectedProfile || "Standart"}>
                {user.preferences?.selectedProfile || "Standart"}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#737373] dark:text-[#A3A3A3]">
              <span className="flex items-center gap-1">
                <BookmarkCheck className="w-3 h-3 text-[#121212] dark:text-white" />
                <span>Kayıtlı Planlar:</span>
              </span>
              <span className="font-bold text-[#121212] dark:text-[#F5F5F5]">
                {savedPlans.length} Modül El Kitabı
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-1">
            {/* If Free, show Upgrade button */}
            {!isPro && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenUpgrade?.();
                }}
                className="w-full px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-amber-950 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer shadow-2xs"
              >
                <Crown className="w-3.5 h-3.5" />
                <span>{t.userMenu.upgradeToPro}</span>
              </button>
            )}

            {/* Saved Plans Action */}
            {onOpenSavedPlans && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenSavedPlans();
                }}
                className="w-full px-3 py-2 rounded-xl hover:bg-[#F8F6F0] dark:hover:bg-[#262626] text-xs font-medium text-[#444444] dark:text-[#D4D4D4] flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <FolderOpen className="w-3.5 h-3.5 text-[#121212] dark:text-white" />
                  <span>{t.userMenu.savedPlans}</span>
                </div>
                {savedPlans.length > 0 && (
                  <span className="text-[10px] font-mono font-bold bg-[#F1EDE2] dark:bg-[#333333] text-[#121212] dark:text-white px-1.5 py-0.2 rounded-md">
                    {savedPlans.length}
                  </span>
                )}
              </button>
            )}

            {/* Developer Free/Pro Toggle (Strictly for authorized developer accounts only) */}
            {isAuthorizedDeveloper(user.email) && (
              <button
                onClick={() => {
                  togglePremium();
                }}
                className="w-full px-3 py-2 rounded-xl hover:bg-[#F8F6F0] dark:hover:bg-[#262626] text-xs font-medium text-[#444444] dark:text-[#D4D4D4] flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>{isPro ? t.userMenu.testToggleFree : t.userMenu.testTogglePro}</span>
                </div>
                <span className="text-[9px] font-mono text-[#888888] dark:text-[#A3A3A3]">⚡ Dev Switch</span>
              </button>
            )}

            {/* Billing & Invoices Action */}
            {onOpenBilling && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenBilling();
                }}
                className="w-full px-3 py-2 rounded-xl hover:bg-[#F8F6F0] dark:hover:bg-[#262626] text-xs font-medium text-[#444444] dark:text-[#D4D4D4] flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Receipt className="w-3.5 h-3.5 text-[#121212] dark:text-white" />
                  <span>Abo & Rechnungen</span>
                </div>
                {isPro && (
                  <span className="text-[9px] font-mono font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 px-1.5 py-0.2 rounded-md">
                    Stripe
                  </span>
                )}
              </button>
            )}

            {/* Referral / Invite Classmates Action */}
            {onOpenReferral && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenReferral();
                }}
                className="w-full px-3 py-2 rounded-xl hover:bg-[#F8F6F0] dark:hover:bg-[#262626] text-xs font-medium text-[#444444] dark:text-[#D4D4D4] flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Gift className="w-3.5 h-3.5 text-amber-500" />
                  <span>Kommilitonen einladen</span>
                </div>
                <span className="text-[9px] font-bold bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 px-1.5 py-0.2 rounded-md">
                  Bonus
                </span>
              </button>
            )}

            {/* Logout */}
            <button
              onClick={() => {
                setIsOpen(false);
                logout();
              }}
              className="w-full px-3 py-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/40 text-xs font-semibold text-red-700 dark:text-red-400 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
              <span>{t.userMenu.logout}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
