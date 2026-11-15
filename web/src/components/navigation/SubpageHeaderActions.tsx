"use client";

import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { QuickSearchModal } from "@/components/navigation/QuickSearchModal";

export function SubpageHeaderActions() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setIsSearchOpen(true)}
          aria-label="Globale Suche öffnen"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold text-stone-700 dark:text-stone-200 hover:text-[#E5322D] dark:hover:text-white hover:bg-stone-100 dark:hover:bg-[#22201E] bg-white dark:bg-[#1C1B19] border border-stone-200 dark:border-stone-800 transition-colors cursor-pointer shadow-2xs"
        >
          <Search className="w-3.5 h-3.5 text-[#E5322D]" />
          <span className="hidden sm:inline">Suche</span>
          <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#FAF9F5] dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded text-stone-500 dark:text-stone-400">
            ⌘K
          </kbd>
        </button>

        <ThemeToggle compact />
      </div>

      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
