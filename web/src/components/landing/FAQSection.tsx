"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  HelpCircle,
  ArrowRight,
  Sparkles,
  MessageSquare,
  ThumbsUp,
} from "lucide-react";
import { Translations } from "@/locales";
import { FORUM_THREADS } from "@/data/forum_posts";

interface FAQSectionProps {
  t: Translations;
  onTryDemo?: () => void;
}

export function FAQSection({ t, onTryDemo }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default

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

  const featuredThreads = FORUM_THREADS.slice(0, 4);

  return (
    <section id="faq" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-4xl mx-auto space-y-14">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-[#1E1C1A] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 text-xs font-mono font-semibold uppercase tracking-wider shadow-2xs">
            <HelpCircle className="w-3.5 h-3.5 text-[#E5322D]" />
            <span>{t.faq.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1C1917] dark:text-white tracking-tight">
            {t.faq.title}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto leading-relaxed">
            {t.faq.subtitle}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1A1918] overflow-hidden transition-all shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-[#1C1917] dark:text-white leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-[#E5322D] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed border-t border-stone-100 dark:border-stone-800/80 animate-in fade-in duration-150">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Free Student Tools & Calculators Grid (High-CTR SEO Hub) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <Link
            href="/rechner"
            className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all flex flex-col justify-between gap-3 shadow-2xs"
          >
            <div className="space-y-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E5322D]">
                Kostenloses Tool
              </span>
              <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                ECTS- & Notenrechner
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                Gewichtete Abschlussnote, Workload in Stunden & 300-ECTS-Check.
              </p>
            </div>
            <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
              <span>Zum Rechner</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>

          <Link
            href="/gehaltsrechner"
            className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all flex flex-col justify-between gap-3 shadow-2xs"
          >
            <div className="space-y-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                IG Metall & DACH
              </span>
              <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                Einstiegsgehalt-Rechner
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                EG 9–15 nach Bundesland & „Lohnt sich der Master?“-Rechner.
              </p>
            </div>
            <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
              <span>Gehalt prüfen</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>

          <Link
            href="/vorlagen"
            className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all flex flex-col justify-between gap-3 shadow-2xs"
          >
            <div className="space-y-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Sofort-Generator
              </span>
              <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                Prüfungsamt & Thesis Vorlagen
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                Muster-Mails für Bachelor-/Masterarbeit, Klausureinsicht & MEP.
              </p>
            </div>
            <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
              <span>Vorlage kopieren</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>

          <Link
            href="/lexikon"
            className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all flex flex-col justify-between gap-3 shadow-2xs"
          >
            <div className="space-y-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
                Wissen A–Z
              </span>
              <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                Bologna & PO Lexikon
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                GOP, STEOP, Turnus, Wahlpflichtkataloge & Freiversuch erklärt.
              </p>
            </div>
            <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
              <span>Zum Lexikon</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        </div>

        {/* Community Forum Showcase Box (SEO Internal Linking Hub) */}
        <div className="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E5322D]">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>DACH Studierenden-Forum</span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-[#1C1917] dark:text-white">
                Aktuelle Diskussionen zu Modulhandbüchern & Prüfungsordnungen
              </h3>
            </div>
            <Link
              href="/forum"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs font-extrabold text-[#1C1917] dark:text-white hover:border-[#E5322D] hover:text-[#E5322D] transition-all shrink-0"
            >
              <span>Alle {FORUM_THREADS.length} Threads im Forum</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {featuredThreads.map((thread) => (
              <Link
                key={thread.slug}
                href={`/forum/${thread.slug}`}
                className="group p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200/80 dark:border-stone-800 hover:border-[#E5322D] transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold">
                    <span className="px-2 py-0.5 rounded-md bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
                      {thread.universityTag}
                    </span>
                    <span className="text-stone-400">
                      {thread.replies.length} Antworten
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#1C1917] dark:text-stone-100 group-hover:text-[#E5322D] transition-colors line-clamp-2 leading-snug">
                    {thread.title}
                  </h4>
                </div>
                <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1">
                  <span>Von {thread.author.name}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#E5322D]">
                    <ThumbsUp className="w-3 h-3" />
                    {thread.upvotes}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Final Bottom Call-to-Action Card */}
        <div className="rounded-3xl p-8 sm:p-10 bg-[#1C1917] dark:bg-[#1E1C1A] text-white border border-stone-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bereit für deinen stressfreien Studienplan?</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Schluss mit 150 Seiten Prüfungsordnung-Chaos.
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Teste den interaktiven Studienplan-Workspace jetzt direkt im Browser oder lade dein eigenes Modulhandbuch als PDF hoch.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={() => {
                if (onTryDemo) {
                  onTryDemo();
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <span>{t.hero.tryDemoBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
