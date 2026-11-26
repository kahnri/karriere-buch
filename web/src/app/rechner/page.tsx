import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Calculator,
  ArrowLeft,
  BookOpen,
  GraduationCap,
  HelpCircle,
  Target,
  ArrowRight,
} from "lucide-react";
import { EctsRechnerClient } from "@/components/rechner/EctsRechnerClient";
import { StudentToolsDock } from "@/components/seo/StudentToolsDock";
import { SubpageHeaderActions } from "@/components/navigation/SubpageHeaderActions";

export const metadata: Metadata = {
  title:
    "ECTS Rechner, Notendurchschnitt Studium berechnen & Workload-Planer (Bologna / BAföG)",
  description:
    "Kostenloser ECTS-Rechner für Studierende: Gewichteten Notendurchschnitt nach ECTS berechnen, ECTS in Arbeitsstunden (Workload inkl. Werkstudentenjob) umrechnen und die 300-ECTS Master-Regel & BAföG-Hürde prüfen.",
  keywords: [
    "ECTS Rechner",
    "Notendurchschnitt Studium berechnen",
    "Gewichtete Note nach ECTS berechnen",
    "ECTS in Stunden umrechnen",
    "Workload Rechner Studium",
    "1 ECTS wie viele Stunden",
    "300 ECTS Regel Master",
    "BAföG Leistungsnachweis ECTS Rechner",
    "Bachelor Master Gesamtnote berechnen",
  ],
  alternates: {
    canonical: "https://www.karrierebuch.app/rechner",
  },
  openGraph: {
    title:
      "ECTS-Rechner & Notendurchschnitt im Studium berechnen | KarriereBuch",
    description:
      "Berechne deinen ECTS-gewichteten Notenschnitt, deinen wöchentlichen Semester-Workload mit Werkstudentenjob und prüfe die 300-ECTS Bologna-Regel.",
    url: "https://www.karrierebuch.app/rechner",
    type: "website",
  },
};

export default function RechnerPage() {
  const rechnerJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "KarriereBuch ECTS- & Studiennoten-Rechner",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: "https://www.karrierebuch.app/rechner",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
        },
        description:
          "Kostenloser Online-Rechner für gewichteten ECTS-Notendurchschnitt, Semester-Workload in Stunden und Bologna 300-ECTS-Prüfung.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Wie vielen Arbeitsstunden entspricht 1 ECTS-Punkt im Studium?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Nach dem europäischen Bologna-Standard entspricht 1 ECTS-Punkt (Leistungspunkt / Credit Point) in Deutschland in der Regel 30 Arbeitsstunden (in Österreich und an einigen Hochschulen 25 bis 30 Stunden). Ein Vollzeitsemester mit 30 ECTS umfasst somit rund 900 Arbeitsstunden (Vorlesung, Übung, Selbststudium und Prüfungsvorbereitung).",
            },
          },
          {
            "@type": "Question",
            name: "Wie berechnet man den gewichteten Notendurchschnitt nach ECTS?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Jede Modulnote wird mit den zugehörigen ECTS-Punkten multipliziert. Anschließend teilt man die Summe aller gewichteten Noten durch die Gesamtzahl der benoteten ECTS-Punkte. Laut den meisten deutschen Prüfungsordnungen wird für die Gesamtnote nur die erste Nachkommastelle hinter dem Komma ohne Rundung berücksichtigt.",
            },
          },
          {
            "@type": "Question",
            name: "Was besagt die 300-ECTS-Regel beim Übergang vom Bachelor in den Master?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Für einen Masterabschluss sind im Bologna-Raum insgesamt 300 ECTS erforderlich (Bachelor + Master). Wer einen 6-semestrigen Bachelor mit 180 ECTS absolviert hat und in einen 3-semestrigen Master mit 90 ECTS wechselt, erreicht 270 ECTS und muss in der Regel 30 ECTS über ein Praxissemester oder Auflagenmodule nachweisen.",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(rechnerJsonLd) }}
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
              <Calculator className="w-3 h-3 text-[#E5322D]" />
              <span>Bologna & ECTS Rechner</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <SubpageHeaderActions />
            <Link
              href="/hochschulen"
              className="hidden md:inline-flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Hochschulen</span>
            </Link>
            <Link
              href="/"
              className="hidden sm:flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Zur Startseite</span>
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

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-14">
        {/* Hero */}
        <div className="space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-300 text-xs font-extrabold">
            <Calculator className="w-3.5 h-3.5" />
            <span>Kostenlose Bologna-Studientools • Deutschland, Österreich & Schweiz</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            ECTS-Rechner, Notendurchschnitt & Semester-Workload Planer
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Berechne deinen gewichteten Notendurchschnitt für Bachelor & Master
            nach deutscher Prüfungsordnung, rechne ECTS-Punkte in reale
            Wochenstunden (inkl. Werkstudentenjob) um und prüfe die 300-ECTS
            Master-Regel sowie deinen BAföG-Leistungsnachweis.
          </p>
        </div>

        {/* NEW FEATURE CALLOUT: Wunschnote & Abschlussnoten-Simulator */}
        <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-rose-50 via-amber-50 to-orange-50 dark:from-rose-950/40 dark:via-stone-900/60 dark:to-orange-950/40 border border-rose-200 dark:border-rose-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5322D] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#E5322D]">
                Neu: Wunschnote & Abschlussnoten-Simulator
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-300 font-medium">
                Berechne exakt, welchen Schnitt du in verbleibenden ECTS & Thesis brauchst, um dein Abschlussziel (z. B. 1,7 für Master-NC) zu schaffen.
              </p>
            </div>
          </div>
          <Link
            href="/abschlussnoten-rechner"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#E5322D] hover:bg-[#c92622] text-white text-xs font-black shrink-0 transition-transform active:scale-95 shadow-sm text-center justify-center"
          >
            <span>Zum Abschlussnoten-Simulator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Interactive Calculator Suite */}
        <EctsRechnerClient />

        {/* Informational SEO Reference Tables */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-4">
            <h2 className="text-lg font-black">
              Umrechnungstabelle: ECTS-Punkte in Arbeitsstunden (Workload)
            </h2>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              Im Bologna-System bemisst sich der studentische Arbeitsaufwand
              (Workload) aus Präsenzzeit (Vorlesung, Übung, Praktikum) und
              Selbststudium (Nachbereitung, Hausarbeiten, Klausurvorbereitung)
              bei 30 Stunden pro 1 ECTS:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 text-stone-500">
                    <th className="py-2 font-extrabold">ECTS / LP</th>
                    <th className="py-2 font-extrabold">Gesamtstunden (30h/ECTS)</th>
                    <th className="py-2 font-extrabold">Aufwand / Woche (18 Wo.)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-800/70 font-semibold">
                  <tr>
                    <td className="py-2.5">5 ECTS (1 Modul)</td>
                    <td className="py-2.5">150 Stunden</td>
                    <td className="py-2.5">ca. 8,3 Std. / Woche</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">6 ECTS (1 Kernmodul)</td>
                    <td className="py-2.5">180 Stunden</td>
                    <td className="py-2.5">ca. 10,0 Std. / Woche</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">20 ECTS (mit Werkstudentenjob)</td>
                    <td className="py-2.5">600 Stunden</td>
                    <td className="py-2.5">ca. 33,3 Std. / Woche</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-[#E5322D] font-extrabold">
                      30 ECTS (Regelsemester)
                    </td>
                    <td className="py-2.5 font-extrabold">900 Stunden</td>
                    <td className="py-2.5 font-extrabold">ca. 50,0 Std. / Woche</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">180 ECTS (6 Sem. Bachelor)</td>
                    <td className="py-2.5">5.400 Stunden</td>
                    <td className="py-2.5">3 Studienjahre Vollzeit</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-4">
            <h2 className="text-lg font-black flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#E5322D]" />
              <span>Häufige Fragen zur ECTS- & Notenberechnung</span>
            </h2>
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="space-y-1">
                <h3 className="font-extrabold">
                  Wie wird die Gesamtnote im Bachelor und Master gerundet?
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  Nach fast allen deutschen Prüfungsordnungen (z.B. TU Dortmund,
                  RWTH Aachen, TUM, KIT, FH Dortmund) wird die gewichtete
                  Durchschnittsnote nach der ersten Dezimalstelle abgeschnitten
                  und nicht kaufmännisch gerundet: Ein rechnerischer Schnitt von
                  1,59 ergibt auf dem Zeugnis eine <strong>1,5 (Sehr gut)</strong>.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold">
                  Zählen unbenotete Module (Bestanden / Nicht bestanden) in den
                  Notenschnitt?
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  Nein! Unbenotete Studienleistungen (z.B. Fachlabore,
                  Industriepraktika oder manche Seminare) erhöhen zwar dein
                  ECTS-Konto Richtung 180 bzw. 90/120 ECTS, fließen aber nicht
                  in den Nenner der gewichteten Durchschnittsnote ein.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold">
                  Wie vermeide ich Voraussetzungsfallen zwischen den Semestern?
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  Reine ECTS-Summen zeigen dir nicht, ob ein Modul nur im
                  Wintersemester angeboten wird oder auf einem Vorgängermodul
                  aufbaut. Nutze dafür unseren{" "}
                  <Link
                    href="/"
                    className="text-[#E5322D] font-extrabold hover:underline"
                  >
                    kostenlosen PDF-Modulhandbuch-Navigator
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <StudentToolsDock currentPath="/rechner" />
      </main>
    </div>
  );
}
