import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  FileText,
  ArrowLeft,
  BookOpen,
  Calculator,
  MessageSquare,
} from "lucide-react";
import { VorlagenGeneratorClient } from "@/components/vorlagen/VorlagenGeneratorClient";

export const metadata: Metadata = {
  title:
    "Prüfungsamt & Thesis Vorlagen (Muster): Bachelorarbeit E-Mail, Modulanerkennung & Drittversuch",
  description:
    "Kostenlose Muster-Vorlagen für Studierende: E-Mail an Professor wegen Bachelor-/Masterarbeit, Antrag auf Anerkennung von Prüfungsleistungen, vorgezogene Klausurkorrektur und Klausureinsicht-Nachbewertung.",
  keywords: [
    "E-Mail an Professor wegen Bachelorarbeit Muster",
    "Anfrage Masterarbeit Lehrstuhl E-Mail Vorlage",
    "Antrag auf Anerkennung von Prüfungsleistungen Muster",
    "Antrag vorgezogene Korrektur Klausur",
    "Klausureinsicht Nachkorrektur Antrag Muster",
    "Antrag mündliche Ergänzungsprüfung Drittversuch",
    "Bewerbung externe Bachelorarbeit Unternehmen Muster",
  ],
  alternates: {
    canonical: "https://karrierebuch.app/vorlagen",
  },
  openGraph: {
    title:
      "Prüfungsamt, Klausureinsicht & Thesis Vorlagen-Generator | KarriereBuch",
    description:
      "Erstelle in 10 Sekunden rechtssichere und höfliche E-Mails für Lehrstühle, Prüfungsämter und externe Abschlussarbeiten.",
    url: "https://karrierebuch.app/vorlagen",
    type: "website",
  },
};

export default function VorlagenPage() {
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
              <FileText className="w-3 h-3 text-[#E5322D]" />
              <span>Prüfungsamt & Thesis Vorlagen</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/rechner"
              className="hidden md:inline-flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>ECTS-Rechner</span>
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

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12">
        <div className="space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-300 text-xs font-extrabold">
            <FileText className="w-3.5 h-3.5" />
            <span>Sofort kopierbare Muster-Schreiben für Uni & FH</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Prüfungsamt-, Klausureinsicht- & Thesis-Vorlagen Generator
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Wähle deinen Anwendungsfall, trage deinen Namen, deine
            Matrikelnummer und dein Modul ein und kopiere dein fertiges,
            akademisch einwandfreies Schreiben mit einem Klick.
          </p>
        </div>

        <VorlagenGeneratorClient />
      </main>
    </div>
  );
}
