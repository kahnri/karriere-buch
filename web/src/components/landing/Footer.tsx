"use client";

import React from "react";
import { GraduationCap, ExternalLink } from "lucide-react";
import { Translations } from "@/locales";

interface FooterProps {
  t: Translations;
  onOpenLegal: (type: "impressum" | "datenschutz") => void;
}

export function Footer({ t, onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-[#E6E0D2] bg-[#F8F6F0] px-4 lg:px-8 py-10 text-xs text-[#666666] font-sans">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#121212] flex items-center justify-center text-white">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-sm text-[#121212]">KarriereBuch</span>
            <p className="text-[11px] text-[#737373]">{t.footer.desc}</p>
          </div>
        </div>

        {/* Legal & Developer Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs">
          <button
            onClick={() => onOpenLegal("impressum")}
            className="hover:text-[#121212] transition-colors underline-offset-4 hover:underline"
          >
            {t.nav.impressum}
          </button>
          <button
            onClick={() => onOpenLegal("datenschutz")}
            className="hover:text-[#121212] transition-colors underline-offset-4 hover:underline"
          >
            {t.nav.datenschutz}
          </button>
          <a
            href="https://kaganbagdemir.de"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#121212] transition-colors flex items-center gap-1 underline-offset-4 hover:underline font-medium text-[#121212]"
          >
            <span>kaganbagdemir.de</span>
            <ExternalLink className="w-3 h-3 text-[#737373]" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right space-y-0.5">
          <p>© {new Date().getFullYear()} KarriereBuch. {t.footer.rights}</p>
          <p className="text-[11px] text-[#888888] font-mono">{t.footer.demoUni}</p>
        </div>
      </div>
    </footer>
  );
}
