"use client";

import React from "react";
import Image from "next/image";
import { GraduationCap, ExternalLink } from "lucide-react";
import { Translations } from "@/locales";

interface FooterProps {
  t: Translations;
  onOpenLegal: (type: "impressum" | "datenschutz") => void;
}

export function Footer({ t, onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-[#E6E0D2] dark:border-[#262626] bg-[#F8F6F0] dark:bg-[#0D0D0D] px-3 sm:px-4 lg:px-8 py-8 sm:py-10 text-xs text-[#666666] dark:text-[#A3A3A3] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-xs border border-[#E6E0D2] dark:border-[#333333] bg-white dark:bg-[#1A1A1A] flex items-center justify-center shrink-0">
            <Image
              src="/logo.png"
              alt="KarriereBuch Logo"
              width={36}
              height={36}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-bold text-sm text-[#121212] dark:text-white">KarriereBuch</span>
            <p className="text-[11px] text-[#737373] dark:text-[#888888]">{t.footer.desc}</p>
          </div>
        </div>

        {/* Legal & Developer Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs">
          <button
            onClick={() => onOpenLegal("impressum")}
            className="hover:text-[#121212] dark:hover:text-white transition-colors underline-offset-4 hover:underline cursor-pointer"
          >
            {t.nav.impressum}
          </button>
          <button
            onClick={() => onOpenLegal("datenschutz")}
            className="hover:text-[#121212] dark:hover:text-white transition-colors underline-offset-4 hover:underline cursor-pointer"
          >
            {t.nav.datenschutz}
          </button>
          <a
            href="https://kaganbagdemir.de"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#121212] dark:hover:text-white transition-colors flex items-center gap-1 underline-offset-4 hover:underline font-medium text-[#121212] dark:text-white"
          >
            <span>kaganbagdemir.de</span>
            <ExternalLink className="w-3 h-3 text-[#737373] dark:text-[#888888]" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right space-y-0.5">
          <p>© {new Date().getFullYear()} KarriereBuch. {t.footer.rights}</p>
          <p className="text-[11px] text-[#888888] dark:text-[#666666] font-mono">{t.footer.demoUni}</p>
        </div>
      </div>
    </footer>
  );
}
