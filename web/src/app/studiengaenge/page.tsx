import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  GraduationCap,
  ArrowLeft,
  Sparkles,
  BookOpen,
  MapPin,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { VERIFIED_PROGRAMS } from "@/data/curricula_catalog";
import { SEO_UNIVERSITIES } from "@/data/seo_universities";
import {
  StudiengaengeDirectoryClient,
  ProgramDirectoryItem,
} from "@/components/studiengaenge/StudiengaengeDirectoryClient";
import { StudentToolsDock } from "@/components/seo/StudentToolsDock";
import { SubpageHeaderActions } from "@/components/navigation/SubpageHeaderActions";

export const metadata: Metadata = {
  title:
    "700 Verifizierte Studiengänge & Modulhandbücher (TUM, RWTH, ETH, KIT, TU Wien, HPI) | KarriereBuch",
  description:
    "Durchsuche 700 Bologna-akkreditierte Bachelor- und Master-Studiengänge an 125 Universitäten in Deutschland, Österreich und der Schweiz. Interaktive Studienverlaufspläne, ECTS-Kataloge und Voraussetzungsgraphen in 0 Sekunden.",
  alternates: {
    canonical: "https://www.karrierebuch.app/studiengaenge",
  },
  openGraph: {
    title: "700 Verifizierte Studiengänge & Modulhandbücher | KarriereBuch",
    description:
      "0-Sekunden Direktstart für 700 Studiengänge an 125 DACH-Hochschulen: BWL/VWL, Wirtschaftsrecht, Psychologie, Architektur, Informatik, AI, Biomedizin, Maschinenbau, Elektrotechnik, Aerospace & Data Science.",
    url: "https://www.karrierebuch.app/studiengaenge",
    type: "website",
  },
};

export default function StudiengaengeDirectoryPage() {
  const serializablePrograms: ProgramDirectoryItem[] = VERIFIED_PROGRAMS.map(
    (p) => ({
      slug: p.slug,
      shortLabel: p.shortLabel,
      universityShort: p.universityShort,
      degreeShort: p.degreeShort,
      badge: p.badge,
      city: p.city,
      country: p.country,
      category: p.category,
      degreeType: p.degreeType,
      credits: p.credits,
      semesters: p.semesters,
      modulesCount: p.modulesCount,
      highlightsDe: p.highlightsDe,
    })
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: `${VERIFIED_PROGRAMS.length} Verifizierte DACH-Studiengänge & Modulhandbücher`,
        description:
          `Verzeichnis aller ${VERIFIED_PROGRAMS.length} offiziell akkreditierten Bachelor- und Masterstudiengänge auf KarriereBuch.`,
        numberOfItems: VERIFIED_PROGRAMS.length,
        itemListElement: VERIFIED_PROGRAMS.map((prog, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: prog.shortLabel,
          url: `https://www.karrierebuch.app/studiengaenge/${prog.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "KarriereBuch",
            item: "https://www.karrierebuch.app",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Studiengänge",
            item: "https://www.karrierebuch.app/studiengaenge",
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141312] bg-editorial-grid text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 dark:bg-[#141312]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 px-4 sm:px-8 h-16 flex items-center justify-between">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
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

          <div className="flex items-center gap-2 sm:gap-3">
            <SubpageHeaderActions />
            <Link
              href="/hochschulen"
              className="hidden sm:flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Hochschulen ({SEO_UNIVERSITIES.length})</span>
            </Link>
            <Link
              href="/"
              className="text-xs font-bold bg-[#E5322D] hover:bg-[#D42A25] text-white px-4 py-2 rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Eigenes PDF scannen</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero & Directory */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-10">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-300 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{VERIFIED_PROGRAMS.length} Verifizierte Bologna-Curricula • 0-Sekunden Direktstart</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Offizielle Modulhandbücher & Studienverlaufspläne (DACH)
          </h1>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Finde dein Curriculum an Spitzenhochschulen in Deutschland, Österreich und der Schweiz. Analysiere Voraussetzungsketten, WiSe/SoSe-Turnus und Abschlusszeiten – 100 % kostenlos, werbefrei und ohne Registrierung.
          </p>
        </div>

        {/* Client Search & Grid */}
        <StudiengaengeDirectoryClient programs={serializablePrograms} />

        {/* Server-rendered A-Z Crawl Index for Googlebot & AI Search Engines */}
        <details className="group rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 p-5">
          <summary className="cursor-pointer list-none flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-stone-700 dark:text-stone-300">
            <span>
              Vollständiges A–Z Crawl-Verzeichnis aller {VERIFIED_PROGRAMS.length} Studiengänge
            </span>
            <span className="text-[11px] font-mono text-stone-400 group-open:hidden">
              Aufklappen ↓
            </span>
            <span className="text-[11px] font-mono text-stone-400 hidden group-open:inline">
              Zuklappen ↑
            </span>
          </summary>
          <div className="mt-4 pt-4 border-t border-stone-200/70 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1.5 text-xs">
            {VERIFIED_PROGRAMS.map((p) => (
              <Link
                key={p.slug}
                href={`/studiengaenge/${p.slug}`}
                className="text-stone-600 dark:text-stone-400 hover:text-[#E5322D] dark:hover:text-[#E5322D] truncate py-0.5 transition-colors"
              >
                {p.shortLabel} ({p.credits} ECTS)
              </Link>
            ))}
          </div>
        </details>

        <StudentToolsDock currentPath="/studiengaenge" />

        {/* Custom Upload Callout */}
        <section className="p-8 rounded-3xl bg-gradient-to-br from-[#1C1917] to-[#292524] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold">
              <Zap className="w-4 h-4 fill-amber-400" />
              <span>Universeller PDF-Modulhandbuch-Scanner</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              Dein Studiengang ist nicht in der Liste?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Lade einfach das offizielle PDF-Modulhandbuch deiner Hochschule hoch. Unsere KI-Engine extrahiert alle Module, Voraussetzungen und Prüfungsordnungsregeln in wenigen Sekunden automatisch.
            </p>
          </div>
          <Link
            href="/"
            className="px-6 py-3.5 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs sm:text-sm shrink-0 shadow-lg transition-all flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Eigenes PDF jetzt scannen</span>
          </Link>
        </section>
      </main>
    </div>
  );
}
