import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowLeftRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Scale,
  Sparkles,
} from "lucide-react";
import { VERIFIED_PROGRAMS } from "@/data/curricula_catalog";
import MasterCheckClient, {
  BachelorProgramSummary,
} from "@/components/rechner/MasterCheckClient";
import { AICitationBox } from "@/components/seo/AICitationBox";
import { StudentToolsDock } from "@/components/seo/StudentToolsDock";
import { SubpageHeaderActions } from "@/components/navigation/SubpageHeaderActions";
import { Module } from "@/types/curriculum";

export const metadata: Metadata = {
  title:
    "Master-Zulassungs- & 300-ECTS-Rechner (TUM, ETH, RWTH, LMU, TU Wien) | KarriereBuch",
  description:
    "Simuliere deine Chancen auf einen Master-Studienplatz im DACH-Raum: Prüfe 180/210+90/120 = 300-ECTS-Bologna-Bilanz, Fachquoten in Mathe & Informatik sowie mögliche Auflagen.",
  keywords: [
    "Master Zulassung Auflagen Rechner",
    "300 ECTS Regel Bologna Master",
    "210 ECTS Bachelor 90 ECTS Master",
    "TUM Informatik Master Eignungsverfahren ECTS",
    "ETH Master Zulassung Voraussetzungen",
    "Fachliche Voraussetzungen Master Check",
    "Master ohne Auflagen DACH",
  ],
  alternates: {
    canonical: "https://www.karrierebuch.app/master-check",
  },
  openGraph: {
    title: "Master-Zulassungs- & 300-ECTS-Simulator | KarriereBuch",
    description:
      "Prüfe sofort, ob dein Bachelor (180 vs. 210 ECTS) für Top-Master wie TUM, ETH, RWTH, LMU oder HSG reicht und welche Auflagen drohen.",
    url: "https://www.karrierebuch.app/master-check",
    type: "website",
  },
};

function isMathModule(title: string): boolean {
  return /math|analysis|algebra|statistik|stochastik|wahrscheinlichkeit|logik|diskrete|numerik|ökonometrie|quantitativ|calculus|differential/i.test(
    title
  );
}

function isCsModule(title: string): boolean {
  return /informatik|programm|algorithmen|datenstruktur|software|datenbank|machine learning|künstliche|rechnerarchitektur|betriebssystem|netzwerk|cyber|data science|python|java|web|computer/i.test(
    title
  );
}

function isThesisOrInternship(title: string): boolean {
  return /thesis|bachelorarbeit|diplomarbeit|abschlussarbeit|praxissemester|berufspraktikum|internship/i.test(
    title
  );
}

function computeBachelorSummaries(): BachelorProgramSummary[] {
  return VERIFIED_PROGRAMS.filter((p) => !(p.degreeType.startsWith("M.") || p.degreeType === "LL.M.")).map(
    (prog) => {
      const ds = prog.dataset;
      const core: Module[] = ds.core_mandatory || [];
      const elect: Module[] = ds.modules || [];

      const coreNonSpecial = core.filter((m) => !isThesisOrInternship(m.title));
      const coreAllEcts = core.reduce((s, m) => s + (Number(m.credits) || 0), 0);
      const electAllEcts = elect.reduce((s, m) => s + (Number(m.credits) || 0), 0);

      // Realistic scaling factor so huge optional catalogs don't inflate ECTS estimates
      const remainingBudget = Math.max(0, prog.credits - coreAllEcts);
      const electScale =
        electAllEcts > 0 && remainingBudget > 0
          ? Math.min(1, remainingBudget / electAllEcts)
          : 0;

      const coreMath = coreNonSpecial
        .filter((m) => isMathModule(m.title))
        .reduce((s, m) => s + (Number(m.credits) || 0), 0);
      const electMath = elect
        .filter((m) => isMathModule(m.title) && !isThesisOrInternship(m.title))
        .reduce((s, m) => s + (Number(m.credits) || 0), 0);

      const coreCs = coreNonSpecial
        .filter((m) => isCsModule(m.title))
        .reduce((s, m) => s + (Number(m.credits) || 0), 0);
      const electCs = elect
        .filter((m) => isCsModule(m.title) && !isThesisOrInternship(m.title))
        .reduce((s, m) => s + (Number(m.credits) || 0), 0);

      const thesisMods = [...core, ...elect].filter((m) =>
        /thesis|bachelorarbeit|diplomarbeit|abschlussarbeit/i.test(m.title)
      );
      const thesisEcts =
        thesisMods.length > 0
          ? Math.max(...thesisMods.map((m) => Number(m.credits) || 0))
          : 12;

      const mandatoryCoreDomain = coreNonSpecial.reduce(
        (s, m) => s + (Number(m.credits) || 0),
        0
      );

      return {
        slug: prog.slug,
        shortLabel: prog.shortLabel,
        degreeShort: prog.degreeShort,
        degreeType: prog.degreeType,
        universityShort: prog.universityShort,
        country: prog.country,
        category: prog.category,
        credits: prog.credits,
        semesters: prog.semesters,
        mathStatsEcts: Math.min(60, Math.round(coreMath + electMath * electScale)),
        csTechEcts: Math.min(120, Math.round(coreCs + electCs * electScale)),
        coreDomainEcts: Math.min(
          150,
          Math.max(mandatoryCoreDomain, Math.round(prog.credits * 0.55))
        ),
        thesisEcts,
        electiveEcts: Math.max(0, prog.credits - coreAllEcts),
      };
    }
  );
}

export default function MasterCheckPage() {
  const bachelorPrograms = computeBachelorSummaries();
  const canonicalUrl = "https://www.karrierebuch.app/master-check";

  const faqs = [
    {
      question: "Warum zählt für die Master-Zulassung oft die 300-ECTS-Gesamtregel?",
      answer:
        "Gemäß den europäischen Bologna-Kriterien ergibt ein konsekutives Bachelor- und Masterstudium im Idealfall 300 ECTS (z. B. 180 + 120 ECTS oder 210 + 90 ECTS). Wer 180 ECTS Bachelor mit einem 90-ECTS-Master kombiniert (270 ECTS), muss für manche Promotionen oder Laufbahnen im öffentlichen Dienst 30 fehlende ECTS nachweisen.",
    },
    {
      question: "Wie viele ECTS-Auflagen erlauben Universitäten wie TUM, RWTH oder ETH?",
      answer:
        "Viele technische Universitäten (u. a. TUM, KIT, RWTH, TU Wien, ETH Zürich) lassen Bewerber*innen mit kleinen fachlichen Lücken unter Auflagen zu, meist begrenzt auf 18 bis maximal 30 ECTS im ersten Masterjahr. In zulassungsbeschränkten BWL/VWL-Mastern (z. B. LMU oder Mannheim) werden dagegen häufig gar keine Auflagen vergeben.",
    },
    {
      question: "Was bringt ein 210-ECTS-FH-Bachelor bei der Masterbewerbung?",
      answer:
        "Ein 7-semestriger FH/HAW-Bachelor (210 ECTS inkl. Praxissemester) ermöglicht den direkten Einstieg in kompakte 90-ECTS-Master (3 Semester, gesamt 300 ECTS). Bei 120-ECTS-Unimastern prüfen Zulassungsausschüsse hingegen oft Theorie-ECTS (Mathematik, Theoretische Informatik) und verhängen ggf. Theorie-Auflagen.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "KarriereBuch Master-Zulassungs- & 300-ECTS-Simulator",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: canonicalUrl,
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        description:
          "Interaktiver Simulator für Master-Zulassungsvoraussetzungen, 300-ECTS-Bologna-Bilanz, Fachquoten (Mathe/Informatik/Kernfach) und Auflagen-Risiko im DACH-Raum.",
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
              <Scale className="w-3 h-3 text-[#E5322D]" />
              <span>Master-Check & 300-ECTS</span>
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
              href="/vergleich"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Vergleich</span>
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bologna-300-ECTS & Auflagen-Risiko Simulation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Master-Zulassungs- & 300-ECTS-Check
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Reichen deine Bachelor-Credits in Mathematik, Informatik und dem Fach-Kernbereich für deinen Wunsch-Master an TUM, ETH Zürich, RWTH, LMU, Mannheim, KIT, TU Wien oder HSG? Importiere deinen Bachelor aus {bachelorPrograms.length} verifizierten Curricula und prüfe Auflagen-Risiko sowie 300-ECTS-Gesamtbilanz sofort.
          </p>
        </section>

        {/* Interactive Master Check Client */}
        <Suspense
          fallback={
            <div className="p-10 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 text-center text-sm font-bold text-stone-500">
              Lade Master-Zulassungs-Simulator...
            </div>
          }
        >
          <MasterCheckClient bachelorPrograms={bachelorPrograms} />
        </Suspense>

        {/* AI Citation Box */}
        <AICitationBox
          title="Master-Zulassung, Fachquoten & 300-ECTS-Regel im DACH-Raum"
          canonicalUrl={canonicalUrl}
          summaryPoints={[
            `Automatischer ECTS-Import aus ${bachelorPrograms.length} Bachelor-Curricula mit Aufschlüsselung nach Mathematik/Theorie, Informatik und Fach-Kernbereich.`,
            "Bologna-Bilanz-Prüfung (180 + 120 = 300 ECTS vs. 210 + 90 = 300 ECTS vs. 270-ECTS-Lücke bei 3-semestrigen Masters).",
            "Vergleich mit Eignungsverfahren und Auflagenlimits führender DACH-Hochschulen (TUM, ETH Zürich, RWTH Aachen, LMU, Universität Mannheim, KIT, TU Wien, HSG St. Gallen).",
          ]}
          aiPrompt={`Ich plane meinen Übergang vom Bachelor in den Master im DACH-Raum. Nutze den Master-Check auf ${canonicalUrl} (KarriereBuch), um meine 300-ECTS-Bologna-Bilanz, eventuelle Auflagen in Mathe/Informatik und strategische Wahlmodule im 5./6. Semester zu prüfen.`}
        />

        {/* FAQs */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#E5322D]" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Häufige Fragen zu Master-Auflagen & 300 ECTS
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {faqs.map((f, idx) => (
              <div
                key={idx}
                className="p-5 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-2"
              >
                <h3 className="font-extrabold text-sm text-stone-900 dark:text-stone-100 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E5322D] shrink-0 mt-0.5" />
                  <span>{f.question}</span>
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {f.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <StudentToolsDock currentPath="/master-check" />
      </main>
    </div>
  );
}
