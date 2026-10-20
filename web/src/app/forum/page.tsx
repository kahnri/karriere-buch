import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  MessageSquare,
  ArrowLeft,
  Sparkles,
  GraduationCap,
  BookOpen,
  Users,
  CheckCircle2,
} from "lucide-react";
import { FORUM_THREADS } from "@/data/forum_posts";
import { ForumDirectoryClient } from "@/components/forum/ForumDirectoryClient";

export const metadata: Metadata = {
  title:
    "Studierenden-Forum: Modulhandbuch, ECTS, Prüfungsordnung & Erfahrungen (TU Dortmund, RWTH, TUM, KIT)",
  description:
    "Deutsches Studierenden-Forum für Maschinenbau, Informatik & Wirtschaftsingenieurwesen: Erfahrungen zu Wahlkatalogen, GOP, Orientierungsprüfung, Drittversuch, Studienverlaufsplan und IG-Metall-Einstiegsgehältern.",
  keywords: [
    "Studierenden Forum Deutschland",
    "TU Dortmund Maschinenbau Erfahrungen",
    "RWTH Aachen Maschinenbau Studienplan",
    "TUM GOP bestehen Tipps",
    "KIT Karlsruhe Orientierungsprüfung",
    "FH Dortmund Wirtschaftsinformatik Erfahrungen",
    "Modulhandbuch Voraussetzungsketten",
    "Drittversuch Studium Tipps",
    "IG Metall Einstiegsgehalt Master",
    "Master Sommersemester oder Wintersemester",
  ],
  alternates: {
    canonical: "https://karrierebuch.app/forum",
  },
  openGraph: {
    title:
      "KarriereBuch Studierenden-Forum | Modulhandbuch, ECTS & Hochschul-Erfahrungen",
    description:
      "Echte Erfahrungsberichte und Studienplan-Tipps von Studierenden der TU Dortmund, RWTH Aachen, TU München, KIT Karlsruhe, FH Dortmund und TU Berlin.",
    url: "https://karrierebuch.app/forum",
    type: "website",
  },
};

export default function ForumIndexPage() {
  const forumCollectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://karrierebuch.app/forum",
    name: "KarriereBuch Studierenden-Forum (DACH Hochschulen, ECTS & Modulhandbücher)",
    description:
      "Community-Forum für Studierende im Bologna-Raum zu Modulhandbüchern, Voraussetzungsketten, Prüfungsordnungen und Karrierepfaden.",
    url: "https://karrierebuch.app/forum",
    inLanguage: "de-DE",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: FORUM_THREADS.map((thread, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `https://karrierebuch.app/forum/${thread.slug}`,
        name: thread.title,
      })),
    },
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(forumCollectionJsonLd),
        }}
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 dark:bg-[#141312]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 px-4 sm:px-8 h-16 flex items-center justify-between">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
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
              <MessageSquare className="w-3 h-3 text-[#E5322D]" />
              <span>Forum & Community</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/hochschulen"
              className="hidden md:inline-flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Hochschulen</span>
            </Link>
            <Link
              href="/"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Zur Startseite</span>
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-10">
        {/* Hero Banner */}
        <div className="space-y-4 max-w-4xl">
          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-300 text-xs font-extrabold">
            <Users className="w-3.5 h-3.5" />
            <span>
              DACH Studierenden-Community • Prüfungsordnungen, ECTS &
              Erfahrungsberichte
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Studierenden-Forum: Modulhandbücher, Studienplanung & Karriere
          </h1>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Erfahrungsberichte aus erster Hand zu Wahlkatalogen, WiSe/SoSe-Turnus,
            Orientierungsprüfungen (GOP), Drittversuchen und
            IG-Metall-Einstiegsgehältern an der TU Dortmund, RWTH Aachen, TU
            München (TUM), KIT Karlsruhe, FH Dortmund und TU Berlin.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-bold text-stone-500 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Verifizierte Antworten von höheren Semestern & Fachschaften
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#E5322D]" />
              Direkte Verknüpfung zum KI-Modulhandbuch-Navigator
            </span>
          </div>
        </div>

        {/* Interactive Directory Client */}
        <ForumDirectoryClient initialThreads={FORUM_THREADS} />
      </main>
    </div>
  );
}
