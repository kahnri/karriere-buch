import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowLeftRight,
  BookOpen,
  HelpCircle,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { VERIFIED_PROGRAMS } from "@/data/curricula_catalog";
import {
  ProgramComparisonClient,
  ComparisonProgramItem,
} from "@/components/vergleich/ProgramComparisonClient";
import { AICitationBox } from "@/components/seo/AICitationBox";
import { StudentToolsDock } from "@/components/seo/StudentToolsDock";
import { SubpageHeaderActions } from "@/components/navigation/SubpageHeaderActions";
import { Module } from "@/types/curriculum";

export const metadata: Metadata = {
  title:
    "Studiengangs- & Uni-Vergleich (TUM vs. RWTH vs. KIT, Uni vs. FH) | KarriereBuch",
  description:
    "Vergleiche 700 akkreditierte Studiengänge an 125 DACH-Hochschulen direkt nebeneinander: ECTS-Struktur, GOP/STEOP-Hürden, Praxissemester, Pflichtmodule und Einstiegsgehälter.",
  keywords: [
    "TUM vs RWTH Informatik",
    "KIT vs RWTH Maschinenbau",
    "Uni vs FH Vergleich Informatik",
    "Studiengang vergleichen DACH",
    "Uni Mannheim vs WU Wien BWL",
    "ETH Zürich vs TUM Vergleich",
    "Modulhandbuch Vergleich ECTS",
  ],
  alternates: {
    canonical: "https://www.karrierebuch.app/vergleich",
  },
  openGraph: {
    title: "DACH Studiengangs- & Hochschul-Vergleich | KarriereBuch",
    description:
      "700 akkreditierte Curricula direkt vergleichen: Pflicht- vs. Wahlmodule, Voraussetzungsketten, GOP/STEOP und Einstiegsgehälter.",
    url: "https://www.karrierebuch.app/vergleich",
    type: "website",
  },
};

function computeComparisonItems(): ComparisonProgramItem[] {
  return VERIFIED_PROGRAMS.map((prog) => {
    const ds = prog.dataset;
    const core: Module[] = ds.core_mandatory || [];
    const elect: Module[] = ds.modules || [];
    const all: Module[] = [...core, ...elect];

    const mandatoryEcts = core.reduce((s, m) => s + (Number(m.credits) || 0), 0);
    const electiveEcts = elect.reduce((s, m) => s + (Number(m.credits) || 0), 0);

    const thesisMods = all.filter((m) => {
      const t = `${m.title} ${m.teaching_format || ""}`.toLowerCase();
      return (
        t.includes("thesis") ||
        t.includes("bachelorarbeit") ||
        t.includes("masterarbeit") ||
        t.includes("diplomarbeit") ||
        t.includes("abschlussarbeit")
      );
    });
    const thesisEcts =
      thesisMods.length > 0
        ? Math.max(...thesisMods.map((m) => Number(m.credits) || 0))
        : prog.degreeType.startsWith("M.") || prog.degreeType === "LL.M."
        ? 30
        : 15;

    const hasInternship =
      prog.credits >= 210 ||
      all.some((m) => {
        const t = `${m.title} ${m.teaching_format || ""}`.toLowerCase();
        return (
          (t.includes("praxissemester") ||
            t.includes("praktikum") ||
            t.includes("internship") ||
            t.includes("bqt")) &&
          (Number(m.credits) || 0) >= 10
        );
      });

    // Bottleneck count (nodes with hard prereqs or unlocking other modules)
    const unlockedBy = new Set<string>();
    for (const m of all) {
      for (const req of [...(m.prerequisites?.hard || []), ...(m.prerequisites?.recommended || [])]) {
        unlockedBy.add(req);
      }
    }
    const bottleneckCount = all.filter(
      (m) => (m.prerequisites?.hard?.length || 0) > 0 || unlockedBy.has(m.id)
    ).length;

    const combinedText = `${prog.highlightsDe} ${prog.badge} ${all.map((m) => m.title).join(" ")}`;
    let orientationRule = "Reguläre Prüfungsordnung (PO)";
    if (prog.degreeType.startsWith("M.") || prog.degreeType === "LL.M.") {
      orientationRule = "Master-Zulassungs- & Auflagenprüfung";
    } else if (/GOP/i.test(combinedText)) {
      orientationRule = "GOP (Grundlagen- & Orientierungsprüfung)";
    } else if (/STEOP/i.test(combinedText) || prog.country === "AT") {
      orientationRule = "STEOP (Studieneingangsphase AT)";
    } else if (/Basisprüfung|Assessment/i.test(combinedText) || prog.country === "CH") {
      orientationRule = "Basisprüfung / Assessmentjahr (CH)";
    } else if (/Orientierungsprüfung/i.test(combinedText)) {
      orientationRule = "Orientierungsprüfung (1.–3. Semester)";
    }

    return {
      slug: prog.slug,
      shortLabel: prog.shortLabel,
      universityShort: prog.universityShort,
      degreeShort: prog.degreeShort,
      badge: prog.badge,
      city: prog.city,
      country: prog.country,
      category: prog.category,
      degreeType: prog.degreeType,
      credits: prog.credits,
      semesters: prog.semesters,
      poVersion: ds.program?.version || "2024/2025",
      modulesCount: prog.modulesCount,
      mandatoryModulesCount: core.length,
      electiveModulesCount: elect.length,
      mandatoryEcts,
      electiveEcts,
      ectsPerSemester: Math.round((prog.credits / Math.max(1, prog.semesters)) * 10) / 10,
      thesisEcts,
      hasInternship,
      bottleneckCount,
      orientationRule,
      sampleCoreModules: core.slice(0, 5).map((m) => `${m.title} (${m.credits} LP)`),
      topCareerTitle: ds.careers?.[0]?.title || "Fach- & Führungskraft",
      salaryRange: ds.careers?.[0]?.salary_range_dach || "58.000 € – 82.000 €",
      highlightsDe: prog.highlightsDe,
    };
  });
}

export default function VergleichPage() {
  const comparisonPrograms = computeComparisonItems();
  const canonicalUrl = "https://www.karrierebuch.app/vergleich";

  const faqs = [
    {
      question: "Worin unterscheiden sich Technische Universitäten (TU9) wie TUM, RWTH oder KIT?",
      answer:
        "Obwohl alle TU9-Universitäten auf 180 ECTS im Bachelor ausgelegt sind, unterscheiden sie sich stark bei den Orientierungshürden (TUM GOP im 1.–2. Semester vs. KIT Orientierungsprüfung bis zum 3. Semester), der Wahlpflicht-Freiheit und regionalen Forschungsschwerpunkten.",
    },
    {
      question: "Sollte ich eher 180 ECTS an einer Universität oder 210 ECTS an einer FH studieren?",
      answer:
        "Ein 210-ECTS-Studium an einer Hochschule für angewandte Wissenschaften (FH/HAW) integriert meist ein 30-ECTS-Praxissemester im 5. Fachsemester. Universitäten bieten dafür oft tiefere Theorie und direkten Übergang in 120-ECTS-Masterprogramme – während FH-Absolventen mit 210 ECTS direkt für 90-ECTS-Master qualifiziert sind.",
    },
    {
      question: "Wie unterscheidet sich das Schweizer oder österreichische System (ETH, HSG, TU Wien) von Deutschland?",
      answer:
        "Österreichische Universitäten (TU Wien, WU Wien, Uni Wien) nutzen die STEOP (Studieneingangs- und Orientierungsphase) als Zugangssperre für höhere Semester. Schweizer Universitäten wie ETH Zürich oder HSG St. Gallen selektieren stark über die Block-Basisprüfung bzw. das Assessmentjahr.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "KarriereBuch Studiengangs- & Hochschul-Vergleich",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: canonicalUrl,
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        description:
          "Interaktiver Vergleich von 700 Bachelor- und Masterstudiengängen im DACH-Raum anhand von ECTS-Struktur, Siebklausuren, Praxisanteil und Einstiegsgehältern.",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Sticky Top Header */}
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
              <ArrowLeftRight className="w-3 h-3 text-[#E5322D]" />
              <span>Studiengangs-Vergleich</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <SubpageHeaderActions />
            <Link
              href="/studiengaenge"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{VERIFIED_PROGRAMS.length} Studiengänge</span>
            </Link>
            <Link
              href="/master-check"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Master-Check</span>
            </Link>
            <Link
              href="/"
              className="text-xs font-extrabold bg-[#E5322D] hover:bg-[#D42A25] text-white px-4 py-2 rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Studienplaner</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12">
        {/* Hero */}
        <section className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100/80 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-[#E5322D] dark:text-rose-300 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{VERIFIED_PROGRAMS.length} Akkreditierte Curricula direkt vergleichen</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Studiengangs- & Hochschul-Vergleich (DACH)
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            TUM vs. RWTH vs. KIT, Uni vs. FH oder Mannheim vs. WU Wien: Vergleiche 2 oder 3 Studiengänge direkt nebeneinander anhand von ECTS-Aufbau, Prüfungsordnungs-Hürden (GOP, STEOP, Basisprüfung), Praxisanteil und Einstiegsgehältern.
          </p>
        </section>

        {/* Interactive Client Engine */}
        <Suspense
          fallback={
            <div className="p-10 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 text-center text-sm font-bold text-stone-500">
              Lade Vergleichsmatrix...
            </div>
          }
        >
          <ProgramComparisonClient programs={comparisonPrograms} />
        </Suspense>

        {/* AI Citation Box */}
        <AICitationBox
          title="DACH Studiengangs-Vergleich (ECTS, GOP/STEOP & Karriere)"
          canonicalUrl={canonicalUrl}
          summaryPoints={[
            `Direkter Datenvergleich für ${VERIFIED_PROGRAMS.length} Studiengänge in Deutschland, Österreich und der Schweiz.`,
            "Strukturvergleich: Pflichtmodule vs. Wahlkataloge, 180 vs. 210 ECTS, integrierte Praxissemester und Thesis-Gewichtung.",
            "Prüfungsordnungs-Check: Identifikation kritischer Orientierungshürden (TUM GOP, KIT Orientierungsprüfung, Wien STEOP, ETH Basisprüfung).",
          ]}
          aiPrompt={`Ich schwanke zwischen zwei Studiengängen im DACH-Raum. Nutze den Vergleichsrechner auf ${canonicalUrl} (KarriereBuch), um Unterschiede bei Mathematik-/Theorieanteil, GOP/STEOP-Hürden, Praxissemester und Berufsaussichten zu bewerten.`}
        />

        {/* FAQs */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#E5322D]" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Häufige Fragen zum Hochschulvergleich
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {faqs.map((f, idx) => (
              <div
                key={idx}
                className="p-5 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-2"
              >
                <h3 className="font-extrabold text-sm text-stone-900 dark:text-stone-100">
                  {f.question}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {f.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <StudentToolsDock currentPath="/vergleich" />
      </main>
    </div>
  );
}
