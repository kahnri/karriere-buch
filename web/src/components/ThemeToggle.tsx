"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemeToggle({ compact, className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`relative inline-flex items-center justify-center p-2 rounded-xl transition-all cursor-pointer select-none ${
        isDark
          ? "bg-[#1E1E1E] text-amber-300 border border-[#333333] hover:border-[#4F4F4F] hover:bg-[#282828]"
          : "bg-white text-[#121212] border border-[#E6E0D2] hover:border-[#D5CCBA] hover:bg-[#F8F6F0]"
      } shadow-2xs ${className}`}
      title={isDark ? "Açık Temaya Geç (Light Mode)" : "Karanlık Temaya Geç (Dark Mode)"}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <Sun className="w-4 h-4 transition-transform hover:rotate-45 duration-300 text-amber-300" />
      ) : (
        <Moon className="w-4 h-4 transition-transform hover:-rotate-12 duration-300 text-[#444444]" />
      )}
      {!compact && (
        <span className="sr-only">{isDark ? "Açık Tema" : "Karanlık Tema"}</span>
      )}
    </button>
  );
}
