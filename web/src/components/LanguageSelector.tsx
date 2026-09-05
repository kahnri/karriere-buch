"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { Locale, localeLabels } from "@/locales";

interface LanguageSelectorProps {
  currentLocale: Locale;
  onLocaleChange: (locale: Locale) => void;
  compact?: boolean;
}

export function LanguageSelector({
  currentLocale,
  onLocaleChange,
  compact = false,
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 rounded-xl bg-white border border-[#E6E0D2] hover:border-[#D5CCBA] text-[#121212] transition-colors shadow-2xs font-semibold ${
          compact ? "px-2 py-1 text-xs" : "px-2.5 py-1.5 text-xs"
        }`}
        title="Sprache wählen / Dil Seçin / Select Language"
      >
        <span className="text-sm leading-none">{localeLabels[currentLocale].flag}</span>
        <span className="text-xs uppercase tracking-wider font-bold">{currentLocale}</span>
        <ChevronDown className="w-3 h-3 text-[#737373]" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-36 rounded-xl bg-white border border-[#E6E0D2] shadow-xl overflow-hidden py-1 z-50 animate-in fade-in duration-100">
          {(Object.keys(localeLabels) as Locale[]).map((loc) => (
            <button
              key={loc}
              onClick={() => {
                onLocaleChange(loc);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2 text-xs text-left hover:bg-[#F8F6F0] transition-colors ${
                currentLocale === loc ? "text-[#E5322D] font-bold bg-[#FDF2F2]" : "text-[#555555]"
              }`}
            >
              <span>{localeLabels[loc].flag}</span>
              <span>{localeLabels[loc].label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
