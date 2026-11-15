"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  HelpCircle,
  ArrowRight,
  Sparkles,
  Calculator,
  Target,
  Globe,
  ShieldCheck,
  ArrowLeftRight,
  Scale,
  TrendingUp,
  FileText,
  BookOpen,
} from "lucide-react";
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
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden"
    >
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

        {/* Free Student Calculators & Helpers Grid */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E5322D]">
                100 % Kostenlos &amp; Ohne Login
              </span>
              <h3 className="text-lg sm:text-2xl font-black tracking-tight text-[#1C1917] dark:text-white">
                KarriereBuch Werkzeugkasten: Alle 9 kostenlosen Rechner &amp; Ratgeber
              </h3>
            </div>
            <Link
              href="/studiengaenge"
              className="text-xs font-extrabold text-[#E5322D] hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>Alle 700 Curricula ansehen</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            <Link
              href="/rechner"
              className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3 shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E5322D]">
                    Kostenloses Tool
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-[#E5322D] flex items-center justify-center shrink-0">
                    <Calculator className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                  ECTS- &amp; Notenrechner
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  Gewichtete Abschlussnote, Workload in Stunden &amp; 300-ECTS-Check.
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
                <span>Zum Rechner</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              href="/abschlussnoten-rechner"
              className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3 shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    Zielnote &amp; Streichnoten
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-rose-100/80 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                  Wunschnote &amp; Abschlussnoten-Simulator
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  Benötigter Rest-Schnitt, Thesis-Hebel &amp; schwächste Module streichen.
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
                <span>Zielnote berechnen</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              href="/notenumrechner"
              className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3 shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    14 Länder-Skalen
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                  Auslandsnoten-Rechner (Bayerische Formel)
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  KMK-Umrechnung für CH, AT, US, UK, TR &amp; Erasmus ECTS-Gesamtschnitt.
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
                <span>Note umrechnen</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              href="/bafoeg-check"
              className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3 shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    Finanzen &amp; Amt
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                  BAföG-Check, Werkstudent (20h) &amp; KVdS
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  Formblatt 5 nach 4. Semester, Flexibilitätssemester &amp; 556 € Minijob.
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
                <span>Anspruch prüfen</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              href="/vergleich"
              className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3 shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E5322D]">
                    700 Curricula
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-[#E5322D] flex items-center justify-center shrink-0">
                    <ArrowLeftRight className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                  Studiengangs- &amp; Hochschul-Vergleich
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  TUM vs. RWTH vs. KIT, Uni vs. FH: ECTS, GOP/STEOP &amp; Praxisanteil.
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
                <span>Direkt vergleichen</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              href="/master-check"
              className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3 shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Bologna-Bilanz
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <Scale className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                  Master-Zulassungs- &amp; 300-ECTS-Check
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  Auflagen-Risiko in Mathe/Informatik &amp; 180+90=270 ECTS-Lücke prüfen.
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
                <span>Zulassung prüfen</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              href="/gehaltsrechner"
              className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3 shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    IG Metall &amp; DACH
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                  IG Metall &amp; DACH Einstiegsgehalt-Rechner
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  EG 9–15 nach Bundesland &amp; „Lohnt sich der Master?“-Rechner.
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
                <span>Gehalt prüfen</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              href="/vorlagen"
              className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3 shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    DIN-5008 PDF
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                  Prüfungsamt- &amp; Thesis-Vorlagen (DIN-5008 PDF)
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  8 Muster-Anträge: Klausureinsicht, Frist, Härtefall &amp; Attest als PDF.
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
                <span>Vorlage kopieren</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              href="/lexikon"
              className="group p-5 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3 shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
                    Wissen A–Z
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-black group-hover:text-[#E5322D] transition-colors">
                  Bologna &amp; PO Lexikon (50 Begriffe)
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  GOP, STEOP, Turnus, Wahlpflichtkataloge &amp; Freiversuch erklärt.
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#E5322D] inline-flex items-center gap-1">
                <span>Zum Lexikon</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          </div>
        </div>

        {/* Final Bottom Call-to-Action Card */}
        <div className="rounded-3xl p-8 sm:p-10 bg-[#1C1917] dark:bg-[#1E1C1A] text-white border border-stone-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% Kostenlos • Werbefrei • Ohne Account</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Schluss mit 150 Seiten Prüfungsordnungs-Chaos.
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Starte direkt mit einem verifizierten Studiengang (0 Sek.) oder lade das Modulhandbuch deiner Fakultät als PDF rein.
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
