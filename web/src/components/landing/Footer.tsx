"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, ExternalLink } from "lucide-react";
import { Translations } from "@/locales";

interface FooterProps {
  t: Translations;
  onOpenLegal: (type: "impressum" | "datenschutz") => void;
}

export function Footer({ t, onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] px-4 sm:px-6 lg:px-8 py-10 sm:py-12 text-xs text-stone-500 dark:text-stone-400 font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-xs border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1E1C1A] flex items-center justify-center shrink-0">
            <Image
              src="/logo.png"
              alt="KarriereBuch Logo"
              width={36}
              height={36}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-extrabold text-sm text-[#1C1917] dark:text-white">
              Karriere<span className="text-[#E5322D]">Buch</span>
            </span>
            <p className="text-[11px] text-stone-500 dark:text-stone-400">{t.footer.desc}</p>
          </div>
        </div>

        {/* Legal & Developer Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs">
          <Link
            href="/about"
            className="hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors underline-offset-4 hover:underline"
          >
            {t.nav.about}
          </Link>
          <button
            onClick={() => onOpenLegal("impressum")}
            className="hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors underline-offset-4 hover:underline cursor-pointer"
          >
            {t.nav.impressum}
          </button>
          <button
            onClick={() => onOpenLegal("datenschutz")}
            className="hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors underline-offset-4 hover:underline cursor-pointer"
          >
            {t.nav.datenschutz}
          </button>
          <a
            href="https://kaganbagdemir.de"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors flex items-center gap-1 underline-offset-4 hover:underline font-bold text-[#111827] dark:text-white"
          >
            <span>kaganbagdemir.de</span>
            <ExternalLink className="w-3 h-3 text-[#6B7280] dark:text-[#9CA3AF]" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right space-y-0.5">
          <p>© {new Date().getFullYear()} KarriereBuch. {t.footer.rights}</p>
          <p className="text-[11px] text-[#9CA3AF] dark:text-[#6B7280] font-mono">{t.footer.demoUni}</p>
        </div>
      </div>
    </footer>
  );
}
