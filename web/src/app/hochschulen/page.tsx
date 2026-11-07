import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  GraduationCap,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Briefcase,
  CheckCircle2,
  MapPin,
  Sparkles,
} from "lucide-react";
import { SEO_UNIVERSITIES } from "@/data/seo_universities";

export const metadata: Metadata = {
  title: "Unterstützte DACH Hochschulen & Modulhandbücher (TU Dortmund, FH Dortmund, RWTH, TUM, KIT)",
  description:
    "Übersicht der unterstützten Universitäten und Fachhochschulen im DACH-Raum: Analysiere dein Modulhandbuch (PDF) für Maschinenbau, Wirtschaftsinformatik, Informatik und Wirtschaftsingenieurwesen.",
  alternates: {
    canonical: "https://karrierebuch.app/hochschulen",
  },
  openGraph: {
    title: "DACH Hochschulen & Modulhandbuch-Navigator | KarriereBuch",
    description:
      "Finde deinen Studiengang an der TU Dortmund, FH Dortmund, RWTH Aachen, TU München, KIT Karlsruhe, TU Berlin, RUB Bochum oder Uni Stuttgart.",
    url: "https://karrierebuch.app/hochschulen",
  },
};

export default function HochschulenDirectoryPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F5F4] font-sans">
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

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Zur Startseite</span>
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
            <span>DACH Hochschul-Verzeichnis • Bologna & ECTS</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Modulhandbücher & Studienverlaufspläne deutscher Hochschulen
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            KarriereBuch unterstützt alle akkreditierten Bachelor- und Masterstudiengänge im Bologna-Raum – zu 100 % kostenlos und ohne Login. Starte direkt mit einem vorab verifizierten Studiengang in 0 Sekunden oder lade dein eigenes PDF-Modulhandbuch hoch.
          </p>
        </div>

        {/* Instant Verified Programs Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border-2 border-emerald-500/40 dark:border-emerald-700/50 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-base sm:text-lg font-black tracking-tight">
                Sofort startbar ohne PDF-Upload (Vorab verifizierte Curricula)
              </h2>
            </div>
            <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
              0 Sek. Direktstart • 100% Kostenlos
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { slug: "tu-dortmund-mb-msc", uni: "TU Dortmund", title: "M.Sc. Maschinenbau (90 ECTS)" },
              { slug: "tu-dortmund-inf-bsc", uni: "TU Dortmund", title: "B.Sc. Informatik (180 ECTS)" },
              { slug: "tum-inf-bsc", uni: "TU München (TUM)", title: "B.Sc. Informatik + GOP (180 ECTS)" },
              { slug: "rwth-wing-bsc", uni: "RWTH Aachen", title: "B.Sc. Wirt.-Ing. MB (180 ECTS)" },
            ].map((item) => (
              <Link
                key={item.slug}
                href={`/?program=${item.slug}`}
                className="group p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all flex flex-col justify-between gap-2"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    {item.uni}
                  </span>
                  <p className="text-xs sm:text-sm font-black text-stone-900 dark:text-stone-100 group-hover:text-[#E5322D] transition-colors mt-0.5">
                    {item.title}
                  </p>
                </div>
                <span className="text-[11px] font-bold text-[#E5322D] inline-flex items-center gap-1">
                  Direkt öffnen <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Universities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SEO_UNIVERSITIES.map((uni) => (
            <Link
              key={uni.slug}
              href={`/hochschulen/${uni.slug}`}
              className="group flex flex-col justify-between p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] dark:hover:border-[#E5322D] shadow-xs hover:shadow-xl transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                    {uni.shortUni}
                  </span>
                  <span className="text-[11px] text-stone-500 dark:text-stone-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {uni.city}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-extrabold tracking-tight group-hover:text-[#E5322D] transition-colors">
                    {uni.university}
                  </h2>
                  <p className="text-sm font-bold text-stone-700 dark:text-stone-300 mt-0.5">
                    {uni.program}
                  </p>
                </div>

                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-3 leading-relaxed">
                  {uni.heroSubtitle}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {uni.degrees.map((d) => (
                    <span
                      key={d}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#242220] border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-xs font-extrabold text-[#E5322D]">
                <span>Studienplan & Module ansehen</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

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
