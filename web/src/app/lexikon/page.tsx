import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Calculator,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { LEXIKON_TERMS } from "@/data/lexikon_terms";

export const metadata: Metadata = {
  title:
    "Studien-Lexikon & Prüfungsordnungs-Ratgeber (Bologna, ECTS, GOP, STEOP, Turnus)",
  description:
    "Das kompakte A–Z Lexikon für dein Studium: Modulhandbuch richtig lesen, Pflicht- vs. Wahlpflichtmodul, Turnus (WiSe/SoSe), GOP, STEOP, 300-ECTS-Regel, SWS und mündliche Ergänzungsprüfung.",
  keywords: [
    "Studienlexikon",
    "Modulhandbuch erklärt",
    "Wahlpflichtmodul Unterschied",
    "GOP Grundlagen und Orientierungsprüfung",
    "STEOP Österreich erklärt",
    "Mündliche Ergänzungsprüfung",
    "300 ECTS Regel Master",
    "SWS in ECTS umrechnen",
  ],
  alternates: {
    canonical: "https://karrierebuch.app/lexikon",
  },
  openGraph: {
    title: "Bologna, ECTS & Prüfungsordnungs-Lexikon | KarriereBuch",
    description:
      "Alle wichtigen Begriffe aus Prüfungsordnung und Modulhandbuch verständlich für Studierende erklärt.",
    url: "https://karrierebuch.app/lexikon",
    type: "website",
  },
};

export default function LexikonIndexPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 dark:bg-[#141312]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 px-4 sm:px-8 h-16 flex items-center justify-between">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1E1C1A]">
                <Image
                  src="/logo.png"
                  alt="KarriereBuch Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-lg font-black tracking-tight">
                Karriere<span className="text-[#E5322D]">Buch</span>
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-200/70 dark:bg-stone-800 text-[11px] font-extrabold text-stone-700 dark:text-stone-300">
              <GraduationCap className="w-3 h-3 text-[#E5322D]" />
              <span>Bologna & PO Lexikon</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/rechner"
              className="hidden md:inline-flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Rechner</span>
            </Link>
            <Link
              href="/forum"
              className="hidden md:inline-flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Forum</span>
            </Link>
            <Link
              href="/"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Startseite</span>
            </Link>
            <Link
              href="/"
              className="text-xs font-extrabold bg-[#E5322D] hover:bg-[#D42A25] text-white px-3.5 sm:px-4 py-2 rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>PDF analysieren</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-12">
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-300 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bologna, ECTS & Prüfungsordnungs-Wissen von A bis Z</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Studien-Lexikon: Prüfungsordnung & Modulhandbuch verstehen
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Kompakte, praxisnahe Erklärungen zu den wichtigsten Begriffen im
            Bachelor- und Masterstudium in Deutschland, Österreich und der
            Schweiz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEXIKON_TERMS.map((item) => (
            <Link
              key={item.slug}
              href={`/lexikon/${item.slug}`}
              className="group p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] shadow-xs hover:shadow-xl transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[10px] font-extrabold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                  {item.category}
                </span>
                <h2 className="text-base sm:text-lg font-extrabold tracking-tight group-hover:text-[#E5322D] transition-colors">
                  {item.term}
                </h2>
                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-3 leading-relaxed">
                  {item.definitionSummary}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs font-extrabold text-[#E5322D]">
                <span>Erklärung & Tipps lesen</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
