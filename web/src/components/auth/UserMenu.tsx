"use client";

import React, { useState, useRef, useEffect } from "react";
import { LogOut, ChevronDown, UserCheck, FolderOpen, Compass, BookmarkCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Translations } from "@/locales";

interface UserMenuProps {
  t: Translations;
  onOpenAuth: () => void;
  onOpenSavedPlans?: () => void;
  compact?: boolean;
}

export function UserMenu({ t, onOpenAuth, onOpenSavedPlans, compact }: UserMenuProps) {
  const { user, logout, savedPlans } = useAuth();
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

  // Even without login, students can save & load plans locally!
  if (!user) {
    return (
      <div className="flex items-center gap-1.5">
        {onOpenSavedPlans && (
          <button
            onClick={onOpenSavedPlans}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#E6E0D2] dark:border-[#333333] bg-white dark:bg-[#1C1C1C] hover:bg-[#F8F6F0] dark:hover:bg-[#262626] text-xs font-bold text-[#121212] dark:text-[#F5F5F5] transition-colors shadow-2xs cursor-pointer"
            title={t.userMenu.savedPlans}
          >
            <FolderOpen className="w-3.5 h-3.5 text-[#E5322D]" />
            {!compact && <span className="hidden xl:inline">{t.userMenu.savedPlans}</span>}
            {savedPlans.length > 0 && (
              <span className="text-[10px] font-mono font-bold bg-[#F1EDE2] dark:bg-[#262626] px-1.5 py-0.2 rounded-md">
                {savedPlans.length}
              </span>
            )}
          </button>
        )}
        <button
          onClick={onOpenAuth}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#E6E0D2] dark:border-[#333333] bg-white dark:bg-[#1C1C1C] hover:bg-[#F8F6F0] dark:hover:bg-[#262626] text-xs font-semibold text-[#444444] dark:text-[#D4D4D4] transition-colors shadow-2xs cursor-pointer"
          title={t.auth.signIn}
        >
          <UserCheck className="w-3.5 h-3.5 text-[#E5322D]" />
          {!compact && <span className="hidden sm:inline">Profil</span>}
        </button>
      </div>
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border bg-white dark:bg-[#1C1C1C] border-[#E6E0D2] dark:border-[#333333] hover:border-[#CCCCCC] dark:hover:border-[#555555] shadow-2xs transition-all cursor-pointer"
      >
        <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold overflow-hidden bg-[#121212] dark:bg-white text-white dark:text-[#121212]">
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover rounded-lg" />
          ) : (
            user.name.charAt(0).toUpperCase()
          )}
        </div>

        {!compact && (
          <span className="hidden sm:inline text-xs font-bold text-[#121212] dark:text-[#F5F5F5] truncate max-w-[110px]">
            {user.name}
          </span>
        )}

        <ChevronDown
          className={`w-3.5 h-3.5 text-[#737373] dark:text-[#A3A3A3] transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#333333] shadow-2xl p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-left font-sans">
          <div className="p-2 border-b border-[#F1EDE2] dark:border-[#262626] mb-2 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold overflow-hidden shrink-0 bg-[#121212] dark:bg-white text-white dark:text-[#121212]">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover rounded-xl" />
              ) : (
                user.name.charAt(0).toUpperCase()
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#121212] dark:text-[#F5F5F5] truncate">{user.name}</p>
              <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3] font-mono truncate">{user.email}</p>
            </div>
          </div>

          <div className="p-2.5 mb-2 rounded-xl bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#2C2C2C] space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between text-[#737373] dark:text-[#A3A3A3]">
              <span className="flex items-center gap-1">
                <Compass className="w-3 h-3 text-[#121212] dark:text-white" />
                <span>Schwerpunkt:</span>
              </span>
              <span className="font-semibold text-[#121212] dark:text-[#F5F5F5] truncate max-w-[115px]" title={user.preferences?.selectedProfile || "Standard"}>
                {user.preferences?.selectedProfile || "Standard"}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#737373] dark:text-[#A3A3A3]">
              <span className="flex items-center gap-1">
                <BookmarkCheck className="w-3 h-3 text-[#121212] dark:text-white" />
                <span>{t.userMenu.savedPlans}:</span>
              </span>
              <span className="font-bold text-[#121212] dark:text-[#F5F5F5]">{savedPlans.length}</span>
            </div>
          </div>

          <div className="space-y-1">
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

            <button
              onClick={() => {
                setIsOpen(false);
                onOpenAuth();
              }}
              className="w-full px-3 py-2 rounded-xl hover:bg-[#F8F6F0] dark:hover:bg-[#262626] text-xs font-medium text-[#444444] dark:text-[#D4D4D4] flex items-center gap-2 transition-colors cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5 text-[#121212] dark:text-white" />
              <span>Profil bearbeiten</span>
            </button>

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
