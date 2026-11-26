import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Target,
  ArrowLeft,
  BookOpen,
  GraduationCap,
  HelpCircle,
  Calculator,
  Sparkles,
} from "lucide-react";
import { AbschlussnotenSimulatorClient } from "@/components/rechner/AbschlussnotenSimulatorClient";
import { StudentToolsDock } from "@/components/seo/StudentToolsDock";
import { SubpageHeaderActions } from "@/components/navigation/SubpageHeaderActions";

export const metadata: Metadata = {
  title:
    "Abschlussnoten-Rechner Studium & Wunschnote berechnen (Bachelor & Master) | KarriereBuch",
  description:
    "Kostenloser Abschlussnoten-Rechner für Studierende: Berechne exakt, welchen Notenschnitt du in verbleibenden ECTS & deiner Thesis brauchst, um deine Wunschnote (z.B. 1,7 für den Master-NC) im Bachelor oder Master zu erreichen.",
  keywords: [
    "Abschlussnote berechnen Studium",
    "Bachelor Schnitt berechnen",
    "Wunschnote Rechner",
    "Abschlussnoten-Simulator",
    "Bachelorarbeit Note Gewichtung",
    "Master Zulassung NC Schnitt berechnen",
    "ECTS gewichtete Abschlussnote",
    "Streichnoten Rechner Prüfungsordnung",
    "Endnote Studium berechnen",
  ],
  alternates: {
    canonical: "https://www.karrierebuch.app/abschlussnoten-rechner",
  },
  openGraph: {
    title:
      "Abschlussnoten-Rechner & Wunschnoten-Simulator | KarriereBuch",
    description:
      "Berechne in Echtzeit, welchen Schnitt du in deinen restlichen Semestern und der Abschlussarbeit benötigst, um deine Wunsch-Abschlussnote im Studium zu erreichen.",
    url: "https://www.karrierebuch.app/abschlussnoten-rechner",
    type: "website",
  },
};

export default function AbschlussnotenRechnerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "KarriereBuch Abschlussnoten-Rechner & Wunschnoten-Simulator",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: "https://www.karrierebuch.app/abschlussnoten-rechner",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
        },
        description:
          "Online-Rechner zur Ermittlung des erforderlichen Notendurchschnitts in verbleibenden ECTS-Punkten und der Abschlussarbeit für die persönliche Wunschnote im Bachelor- und Masterstudium.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Wie berechnet sich die Abschlussnote im Bachelor- und Masterstudium?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Die Gesamtabschlussnote wird als ECTS-gewichtetes arithmetisches Mittel aller im Studium erbrachten Prüfungsleistungen berechnet. Jedes Modul fließt mit seinen Leistungspunkten (ECTS) gewichtet ein. Die Bachelor- bzw. Masterarbeit wird entweder mit ihren regulären ECTS (meist 12, 15 oder 30 ECTS) oder laut Prüfungsordnung mit einem gesonderten prozentualen Gewicht (oft 15 % bis 25 % der Gesamtnote) eingerechnet.",
            },
          },
          {
            "@type": "Question",
            name: "Was kann ich tun, wenn meine Wunschnote mathematisch nicht mehr erreichbar ist?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Prüfe deine Prüfungsordnung (PO) auf folgende Mechanismen: 1. Streichnoten / Freiversuche: Viele Universitäten (z. B. TUM, RWTH Aachen, KIT, TU Dortmund) erlauben das Streichen oder Nicht-Einberechnen von 1–2 schwachen Modulnoten. 2. Notenverbesserung: In manchen POs können bestandene Erstversuche innerhalb einer Frist zur Notenverbesserung wiederholt werden. 3. Gewichtung der Abschlussarbeit: Eine exzellente Note (z. B. 1,0 oder 1,3) in der meist stark gewichteten Thesis hebt den Gesamtschnitt oft noch um mehrere Zehntel.",
            },
          },
          {
            "@type": "Question",
            name: "Welcher Notenschnitt ist für die Master-Zulassung oder Top-Jobs erforderlich?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Für zulassungsbeschränkte Masterstudiengänge (NC) verlangen renommierte Universitäten in der Regel einen Bachelorschnitt von 2,5 oder besser (an manchen Spitzenuniversitäten wie der TUM oder ETH Zürich für Direkteinladungen 2,0 oder 1,7). Im Berufseinstieg gilt im technischen und naturwissenschaftlichen Bereich ein Schnitt von 1,0 bis 2,0 als sehr gut bis gut.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#141312]/80 backdrop-blur-md border-b border-stone-200 dark:border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/branding/logo_dark.png"
                alt="KarriereBuch Logo"
                width={28}
                height={28}
                className="hidden dark:block object-contain"
              />
              <Image
                src="/images/branding/logo_light.png"
                alt="KarriereBuch Logo"
                width={28}
                height={28}
                className="block dark:hidden object-contain"
              />
              <span className="font-black text-lg tracking-tight">
                Karriere<span className="text-[#E5322D]">Buch</span>
              </span>
            </Link>
            <span className="text-stone-300 dark:text-stone-700">/</span>
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              Abschlussnoten-Simulator
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <SubpageHeaderActions />
            <Link
              href="/rechner"
              className="hidden md:block text-xs font-extrabold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] transition-colors"
            >
              ECTS-Rechner
            </Link>
            <Link
              href="/studiengaenge"
              className="text-xs font-extrabold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] transition-colors hidden sm:block"
            >
              700 Studiengänge
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-xs font-extrabold shadow-sm hover:scale-105 transition-transform"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Zum Planer</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero & Simulator */}
      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-stone-500">
          <Link href="/" className="hover:text-stone-800 dark:hover:text-stone-200">
            Startseite
          </Link>
          <span>/</span>
          <Link href="/rechner" className="hover:text-stone-800 dark:hover:text-stone-200">
            Rechner
          </Link>
          <span>/</span>
          <span className="text-stone-800 dark:text-stone-200 font-bold">
            Wunschnote & Abschlussnoten-Simulator
          </span>
        </nav>

        {/* Hero Title */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-[#E5322D] text-xs font-extrabold border border-rose-200/60 dark:border-rose-900/40">
            <Target className="w-3.5 h-3.5" />
            <span>Wunschnoten- & Notenverbesserungs-Simulator</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Abschlussnote berechnen & Wunschnote simulieren
          </h1>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Welche Noten brauchst du in den verbleibenden Semestern und deiner Bachelor- oder Masterarbeit, um deinen Wunschschnitt zu schaffen? Berechne Best-Case-, Realistik- und Worst-Case-Szenarien inklusive Streichnoten nach deiner Prüfungsordnung.
          </p>
        </div>

        {/* Interactive Simulator Client */}
        <AbschlussnotenSimulatorClient />

        {/* Educational Content & FAQs */}
        <section className="space-y-6 pt-8 border-t border-stone-200 dark:border-stone-800">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-black tracking-tight">
              Häufige Fragen zur Abschlussnote & Notenverbesserung
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1">
              Alles Wissenswerte über ECTS-Gewichtung, Streichnoten und Master-NC-Hürden.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-2">
              <h3 className="text-sm font-black text-[#1C1917] dark:text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#E5322D] shrink-0" />
                <span>Wie stark beeinflusst die Bachelorarbeit die Gesamtnote?</span>
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                In einem 180-ECTS-Bachelor umfasst die Thesis meist 12 bis 15 ECTS (oft zzgl. 3 ECTS Kolloquium). Das entspricht ca. 8 % bis 10 % des Studiums. Manche Prüfungsordnungen (POs) gewichten die Thesis jedoch mit einem festen Faktor von 15 % bis 20 %. Bei einer guten Note (1,0 bis 1,3) kann die Thesis den Gesamtschnitt um 0,1 bis 0,25 Notenstufen verbessern.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-2">
              <h3 className="text-sm font-black text-[#1C1917] dark:text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#E5322D] shrink-0" />
                <span>Was sind Streichnoten und wie funktionieren sie?</span>
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Viele deutsche Universitäten (z. B. an der RWTH Aachen, TUM, Uni Stuttgart oder TU Dortmund) erlauben Studierenden das Streichen der schwächsten Modulnoten (meist im Umfang von 5 bis 15 ECTS). Diese Module werden dann als &quot;bestanden&quot; verbucht, fließen aber nicht in den Notendurchschnitt ein.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-2">
              <h3 className="text-sm font-black text-[#1C1917] dark:text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#E5322D] shrink-0" />
                <span>Wird die Abschlussnote gerundet oder abgeschnitten?</span>
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Laut den meisten deutschen Rahmenprüfungsordnungen wird die Gesamtnote nach der ersten Nachkommastelle <strong>abgeschnitten (nicht kaufmännisch gerundet)</strong>. Ein rechnerischer Schnitt von 1,79 ergibt somit eine Endnote von 1,7. Prüfe dazu den Paragrafen &quot;Bildung der Gesamtnote&quot; in deiner spezifischen PO.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-2">
              <h3 className="text-sm font-black text-[#1C1917] dark:text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#E5322D] shrink-0" />
                <span>Welche Note brauche ich für den Übergang in den Master?</span>
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Für zulassungsfreie Master genügt in der Regel das Bestehen (4,0). Bei qualitätsgesicherten Masterstudiengängen an TU9-Universitäten liegt die NC-Schwelle meist zwischen 2,5 und 2,0. Wer einen Schnitt von 2,1 bis 2,5 hat, muss häufig an einem Eignungsfeststellungsverfahren (Interview oder Fachtest) teilnehmen.
              </p>
            </div>
          </div>
        </section>

        <StudentToolsDock currentPath="/abschlussnoten-rechner" />
      </main>
    </div>
  );
}
