"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Translations } from "@/locales";

interface FAQSectionProps {
  t: Translations;
  onTryDemo?: () => void;
}

export function FAQSection({ t, onTryDemo }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqItems = [
    { q: t.faq.q1, a: t.faq.a1 },
    { q: t.faq.q2, a: t.faq.a2 },
    { q: t.faq.q3, a: t.faq.a3 },
    { q: t.faq.q4, a: t.faq.a4 },
    { q: t.faq.q5, a: t.faq.a5 },
  ];

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 dark:border-stone-800/80 bg-[#FAF9F5] dark:bg-[#121211] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden"
    >
      <div className="max-w-3xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-2.5">
          <span className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full bg-white dark:bg-[#181816] text-stone-600 dark:text-stone-300 border border-stone-200/80 dark:border-stone-800 uppercase tracking-wider">
            {t.faq.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] dark:text-stone-100 tracking-tight">
            {t.faq.title}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto leading-relaxed">
            {t.faq.subtitle}
          </p>
        </div>

        {/* 5-Item FAQ Accordion */}
        <div className="space-y-2.5">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-white dark:bg-[#181816] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-stone-50/70 dark:hover:bg-[#1F1E1C] transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-[15px] font-bold text-[#1C1917] dark:text-stone-100 leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-stone-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#E5322D]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-2 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed border-t border-stone-100 dark:border-stone-800/80 animate-in fade-in duration-150">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Calm Bottom CTA Card */}
        <div className="rounded-2xl p-7 sm:p-8 bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left max-w-md">
            <span className="text-[11px] font-mono font-medium text-emerald-700 dark:text-emerald-400">
              100 % Kostenlos • Werbefrei • Ohne Account
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#1C1917] dark:text-stone-100 tracking-tight">
              Schluss mit 150 Seiten Prüfungsordnungs-Chaos.
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
              Starte mit einem verifizierten Studiengang oder lade das Modulhandbuch deiner Fakultät hoch.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-2.5 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={() => {
                if (onTryDemo) {
                  onTryDemo();
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>{t.hero.tryDemoBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <Link
              href="/studiengaenge"
              className="w-full sm:w-auto px-4 py-2.5 rounded-full bg-[#FAF9F5] dark:bg-[#121211] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 text-[#1C1917] dark:text-stone-200 font-semibold text-xs text-center transition-colors"
            >
              700 Studiengänge
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
