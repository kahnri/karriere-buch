import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  GraduationCap,
  ArrowRight,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { SEO_UNIVERSITIES } from "@/data/seo_universities";
import {
  VERIFIED_PROGRAMS,
  getVerifiedProgramsForSeoSlug,
} from "@/data/curricula_catalog";
import {
  HochschulenDirectoryClient,
  UniversityDirectoryItem,
} from "@/components/hochschulen/HochschulenDirectoryClient";
import { StudentToolsDock } from "@/components/seo/StudentToolsDock";
import { SubpageHeaderActions } from "@/components/navigation/SubpageHeaderActions";

export const metadata: Metadata = {
  title:
    "125 DACH Hochschulen & 700 Verifizierte Modulhandbücher (TUM, RWTH, KIT, ETH Zürich, EPFL, TU Wien, HPI, LMU, UZH)",
  description:
    "Übersicht von 125 führenden DACH-Hochschulen mit 700 sofort startbaren, verifizierten Studiengängen (Informatik, AI, Elektrotechnik, Maschinenbau, Aerospace, BWL/VWL, Jura LL.B./LL.M., Psychologie & Life Sciences) + KI-PDF-Analyse.",
  alternates: {
    canonical: "https://www.karrierebuch.app/hochschulen",
  },
  openGraph: {
    title: "125 DACH Hochschulen & 700 Verifizierte Modulhandbücher | KarriereBuch",
    description:
      "Starte in 0 Sekunden ohne PDF-Upload: 700 verifizierte Curricula an 125 Spitzenuniversitäten in Deutschland, Österreich und der Schweiz (TUM, RWTH, KIT, ETH Zürich, EPFL, TU Wien, HPI, LMU, UZH, WU Wien).",
    url: "https://www.karrierebuch.app/hochschulen",
  },
};

function inferCountry(city: string): "DE" | "AT" | "CH" {
  const normalized = city.toLowerCase();
  if (
    /wien|graz|linz|innsbruck|salzburg|klagenfurt|leoben|hagenberg|steiermark|oberösterreich|kärnten|österreich/.test(
      normalized
    )
  ) {
    return "AT";
  }
  if (
    /schweiz|zürich|lausanne|basel|bern|gallen|luzern|lugano|rapperswil|winterthur|windisch|brugg|buchs|rotkreuz|tessin/.test(
      normalized
    )
  ) {
    return "CH";
  }
  return "DE";
}

const CATEGORY_SHOWCASE = [
  { key: "informatik", title: "💻 Informatik, Data Science & KI" },
  { key: "elektrotechnik", title: "⚡ Elektrotechnik & Informationstechnik" },
  { key: "maschinenbau", title: "⚙️ Maschinenbau, Fahrzeugtechnik & Aerospace" },
  { key: "wing_winfo", title: "📊 Wirtschaftsingenieurwesen & Wirtschaftsinformatik" },
  { key: "bau_umwelt", title: "🏗️ Bauingenieurwesen, Umwelt & Geowissenschaften" },
  { key: "wirtschaft_recht", title: "📈 BWL, VWL, Finance & Jura (LL.B. / LL.M.)" },
  { key: "natur_gesundheit", title: "🧬 Architektur, Psychologie & Life Sciences" },
] as const;

export default function HochschulenDirectoryPage() {
  const directoryItems: UniversityDirectoryItem[] = SEO_UNIVERSITIES.map((uni) => {
    const matched = getVerifiedProgramsForSeoSlug(uni.slug);
    return {
      slug: uni.slug,
      university: uni.university,
      shortUni: uni.shortUni,
      city: uni.city,
      country: inferCountry(uni.city),
      program: uni.program,
      heroSubtitle: uni.heroSubtitle,
      degrees: uni.degrees,
      matchedPrograms: matched.map((m) => ({
        slug: m.slug,
        degreeShort: m.degreeShort,
        credits: m.credits,
      })),
    };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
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
            name: "125 DACH-Hochschulen",
            item: "https://www.karrierebuch.app/hochschulen",
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "125 DACH Hochschulen & Studienverlaufspläne",
        numberOfItems: SEO_UNIVERSITIES.length,
        itemListElement: SEO_UNIVERSITIES.map((uni, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${uni.shortUni} – ${uni.program}`,
          url: `https://www.karrierebuch.app/hochschulen/${uni.slug}`,
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141312] bg-editorial-grid text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 dark:bg-[#141312]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 px-4 sm:px-8 h-16 flex items-center justify-between">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1E1C1A]">
              <Image src="/logo.png" alt="KarriereBuch Logo" width={32} height={32} className="w-full h-full object-cover" />
            </div>
            <span className="text-lg font-black tracking-tight">
              Karriere<span className="text-[#E5322D]">Buch</span>
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <SubpageHeaderActions />
            <Link
              href="/studiengaenge"
              className="hidden sm:flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>{VERIFIED_PROGRAMS.length} Studiengänge</span>
            </Link>
            <Link
              href="/"
              className="text-xs font-bold bg-[#E5322D] hover:bg-[#D42A25] text-white px-4 py-2 rounded-xl shadow-xs transition-all"
            >
              Eigenes PDF analysieren
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-300 text-xs font-extrabold">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{SEO_UNIVERSITIES.length} DACH-Hochschulen • {VERIFIED_PROGRAMS.length} Verifizierte Curricula</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Modulhandbücher & Studienverlaufspläne im DACH-Raum
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            KarriereBuch unterstützt {SEO_UNIVERSITIES.length} führende Universitäten und Hochschulen in Deutschland, Österreich und der Schweiz – zu 100 % kostenlos und ohne Login. Durchsuche alle Hochschulen nach Land oder Stadt, starte eines von {VERIFIED_PROGRAMS.length} verifizierten Modulhandbüchern in 0 Sekunden oder lade dein eigenes PDF hoch.
          </p>
        </div>

        {/* Interactive Searchable Universities Directory */}
        <HochschulenDirectoryClient universities={directoryItems} />

        {/* Instant Verified Programs Banner (All 7 Categories) */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border-2 border-emerald-500/40 dark:border-emerald-700/50 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-base sm:text-lg font-black tracking-tight">
                {VERIFIED_PROGRAMS.length} Verifizierte Studiengänge — 0 Sek. Direktstart ohne PDF-Upload
              </h2>
            </div>
            <Link
              href="/studiengaenge"
              className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-900/70 transition-colors"
            >
              Alle {VERIFIED_PROGRAMS.length} Programme durchsuchen →
            </Link>
          </div>

          {CATEGORY_SHOWCASE.map((group) => {
            const items = VERIFIED_PROGRAMS.filter((p) => p.category === group.key);
            if (items.length === 0) return null;
            return (
              <div key={group.key} className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    {group.title} ({items.length})
                  </h3>
                  <Link
                    href={`/studiengaenge?category=${group.key}`}
                    className="text-xs font-extrabold text-[#E5322D] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Alle {items.length} Programme in diesem Fachbereich</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {items.slice(0, 8).map((item) => (
                    <Link
                      key={item.slug}
                      href={`/studiengaenge/${item.slug}`}
                      className="group p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all flex flex-col justify-between gap-2"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1 text-[10px] font-extrabold text-stone-500 dark:text-stone-400">
                          <span className="uppercase tracking-wider truncate">{item.universityShort}</span>
                          <span className="font-mono shrink-0">{item.country}</span>
                        </div>
                        <p className="text-xs sm:text-sm font-black text-stone-900 dark:text-stone-100 group-hover:text-[#E5322D] transition-colors mt-0.5 leading-snug">
                          {item.degreeShort}
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] pt-1 border-t border-stone-200/60 dark:border-stone-700/60">
                        <span className="font-mono text-[10px] text-stone-500">
                          {item.credits} ECTS • {item.modulesCount} Mod.
                        </span>
                        <span className="font-bold text-[#E5322D] inline-flex items-center gap-1">
                          Öffnen <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Server-rendered A-Z Crawl Index for all Universities & Programs */}
        <details className="group rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 p-5">
          <summary className="cursor-pointer list-none flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-stone-700 dark:text-stone-300">
            <span>
              Vollständiges Index-Verzeichnis ({SEO_UNIVERSITIES.length} Hochschulen &amp; {VERIFIED_PROGRAMS.length} Studiengänge)
            </span>
            <span className="text-[11px] font-mono text-stone-400 group-open:hidden">
              Aufklappen ↓
            </span>
            <span className="text-[11px] font-mono text-stone-400 hidden group-open:inline">
              Zuklappen ↑
            </span>
          </summary>
          <div className="mt-4 pt-4 border-t border-stone-200/70 dark:border-stone-800 space-y-6">
            <div>
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 mb-2.5">
                Alle {SEO_UNIVERSITIES.length} DACH-Hochschulen
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1.5 text-xs">
                {SEO_UNIVERSITIES.map((uni) => (
                  <Link
                    key={uni.slug}
                    href={`/hochschulen/${uni.slug}`}
                    className="text-stone-600 dark:text-stone-400 hover:text-[#E5322D] dark:hover:text-[#E5322D] truncate py-0.5 transition-colors"
                  >
                    {uni.shortUni} – {uni.program}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 mb-2.5">
                Alle {VERIFIED_PROGRAMS.length} Verifizierten Studiengänge
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1.5 text-xs">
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
            </div>
          </div>
        </details>

        <StudentToolsDock currentPath="/hochschulen" />

        {/* Custom Upload Callout */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-[#1C1917] to-[#292524] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Universelle KI-Modulhandbuch-Engine</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              Deine Hochschule oder dein Studiengang ist noch nicht gelistet?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Kein Problem! Lade einfach das offizielle PDF-Modulhandbuch deiner Universität oder Fachhochschule auf der Startseite hoch. Unsere Gemini-Engine extrahiert alle Module, ECTS-Regeln und Voraussetzungsketten vollautomatisch.
            </p>
          </div>
          <Link
            href="/"
            className="px-6 py-3.5 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs sm:text-sm shrink-0 shadow-lg transition-all flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Jetzt PDF-Modulhandbuch hochladen</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
