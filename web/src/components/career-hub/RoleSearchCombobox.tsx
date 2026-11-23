"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import {
  ALL_AI_CAREER_ROLES,
  HubLocale,
  pickText,
} from "@/data/ai_career_roles";
import { localizeBadge, localizeSalaryText } from "@/lib/roleLocalization";

interface RoleSearchComboboxProps {
  id?: string;
  locale: HubLocale;
  value: string;
  onChange: (slug: string) => void;
  compact?: boolean;
}

const PLACEHOLDER: Record<HubLocale, string> = {
  de: "Beruf suchen (z. B. Software, Arzt, SAP, Bau, Bank)...",
  en: "Search 50 roles (e.g. Software, Doctor, SAP, Finance)...",
  tr: "50 meslek ara (örn. Yazılım, Doktor, SAP, İnşaat)...",
};

const EMPTY: Record<HubLocale, string> = {
  de: "Kein passender Beruf gefunden.",
  en: "No matching role found.",
  tr: "Eşleşen meslek bulunamadı.",
};

export function RoleSearchCombobox({
  id,
  locale,
  value,
  onChange,
  compact = false,
}: RoleSearchComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selectedRole = useMemo(
    () =>
      ALL_AI_CAREER_ROLES.find((r) => r.slug === value) ||
      ALL_AI_CAREER_ROLES[0],
    [value]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_AI_CAREER_ROLES;
    return ALL_AI_CAREER_ROLES.filter((r) => {
      const hay = `${r.title.de} ${r.title.en} ${r.title.tr} ${r.badge} ${localizeBadge(r.badge, locale)} ${r.slug}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, locale]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    } else {
      setQuery("");
    }
  }, [open]);

  const handleSelect = (slug: string) => {
    onChange(slug);
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "Enter") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      handleSelect(filtered[activeIndex].slug);
    }
  };

  return (
    <div ref={rootRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full px-3 rounded-lg border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
          compact
            ? "h-9 bg-white dark:bg-[#171715] border-stone-300 dark:border-stone-700 text-xs min-w-[240px]"
            : "h-11 bg-[#FAF9F6] dark:bg-[#10100F] border-stone-300 dark:border-stone-700 text-sm"
        } font-medium text-[#141413] dark:text-white hover:border-stone-400 focus:outline-none focus:border-[#141413]`}
      >
        <span className="truncate">{pickText(selectedRole.title, locale)}</span>
        <ChevronDown
          className={`w-4 h-4 text-stone-400 shrink-0 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-1.5 min-w-[290px] sm:min-w-[360px] rounded-xl bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 shadow-xl z-50 overflow-hidden">
          <div className="p-2 border-b border-stone-200 dark:border-stone-800 flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-stone-400 shrink-0 ml-1" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={PLACEHOLDER[locale]}
              className="w-full py-1.5 text-xs sm:text-sm bg-transparent text-[#141413] dark:text-white placeholder:text-stone-400 focus:outline-none"
            />
          </div>

          <ul
            role="listbox"
            className="max-h-72 overflow-y-auto divide-y divide-stone-100 dark:divide-stone-800/70 py-1"
          >
            {filtered.length === 0 ? (
              <li className="px-3.5 py-4 text-xs text-stone-400 text-center">
                {EMPTY[locale]}
              </li>
            ) : (
              filtered.map((role, idx) => {
                const isSelected = role.slug === selectedRole.slug;
                const isHighlighted = idx === activeIndex;
                return (
                  <li key={role.slug}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(role.slug)}
                      className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        isHighlighted
                          ? "bg-stone-100 dark:bg-stone-800/70"
                          : "hover:bg-stone-50 dark:hover:bg-stone-800/40"
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-xs sm:text-sm font-medium text-[#141413] dark:text-white block truncate">
                          {pickText(role.title, locale)}
                        </span>
                        <span className="text-[11px] font-mono text-stone-400">
                          {localizeBadge(role.badge, locale)} ·{" "}
                          {locale === "en" ? "AI" : locale === "tr" ? "AI" : "KI"}{" "}
                          {role.baseAutomationRisk}% ·{" "}
                          {localizeSalaryText(role.dachSalaryAiReady, locale)}
                        </span>
                      </div>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-[#D92D20] shrink-0" />
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
