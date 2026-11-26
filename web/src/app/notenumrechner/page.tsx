import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Calculator,
  CheckCircle2,
  Globe2,
  HelpCircle,
  Scale,
  Sparkles,
} from "lucide-react";
import NotenumrechnerClient from "@/components/rechner/NotenumrechnerClient";
import { AICitationBox } from "@/components/seo/AICitationBox";
import { StudentToolsDock } from "@/components/seo/StudentToolsDock";
import { SubpageHeaderActions } from "@/components/navigation/SubpageHeaderActions";

export const metadata: Metadata = {
  title:
    "Auslandsnoten-Umrechner & Bayerische Formel (CH, AT, US GPA, UK, TR, Erasmus) | KarriereBuch",
  description:
    "Offizieller Notenumrechner nach der Modifizierten Bayerischen Formel der KMK: Rechne Schweizer Noten (6,0–1,0), US-GPA, Türkei (4.00/100), UK-Prozente, Frankreich & Italien exakt ins deutsche System um.",
  keywords: [
    "Bayerische Formel Rechner",
    "Auslandsnoten in deutsche Note umrechnen",
    "Schweizer Note in deutsche umrechnen",
    "GPA to German grade calculator",
    "Modifizierte Bayerische Formel KMK",
    "Erasmus Noten umrechnen ECTS",
    "Türkische Noten in deutsche Note umrechnen",
  ],
  alternates: {
    canonical: "https://www.karrierebuch.app/notenumrechner",
  },
  openGraph: {
    title: "Auslandsnoten- & Bayerische Formel-Rechner (KMK) | KarriereBuch",
    description:
      "14 Länder-Notensysteme (CH, AT, US, UK, TR, FR, NL, IT, ES, PL, IN, CN) + Erasmus-Transkriptrechner exakt nach Modifizierter Bayerischer Formel.",
    url: "https://www.karrierebuch.app/notenumrechner",
    type: "website",
  },
};

export default function NotenumrechnerPage() {
  const canonicalUrl = "https://www.karrierebuch.app/notenumrechner";

  const faqs = [
    {
      question: "Wie lautet die Modifizierte Bayerische Formel der KMK genau?",
      answer:
        "Die offizielle Formel der Kultusministerkonferenz lautet x = 1 + 3 × ((N_max − N_d) ÷ (N_max − N_min)). Dabei ist N_max die bestmögliche erreichbare Note der Auslandshochschule, N_min die kleinste zum Bestehen nötige Note und N_d deine erzielte Note.",
    },
    {
      question: "Wird das Ergebnis kaufmännisch gerundet oder nach der 1. Nachkommastelle gekappt?",
      answer:
        "Nach dem KMK-Beschluss und den meisten deutschen Hochschul-Prüfungsordnungen wird nach der ersten Nachkommastelle abgeschnitten (nicht gerundet): Aus 1,79 wird in der Zeugnisumrechnung 1,7 (oder exakt mit 2 Nachkommastellen bei Ranking-Verfahren wie uni-assist).",
    },
    {
      question: "Wie rechne ich Schweizer ETH-/HSG-Noten (6er-Skala) ins deutsche System um?",
      answer:
        "In der Schweiz liegt das Maximum N_max bei 6,0 und die Bestehensgrenze N_min bei 4,0. Eine Schweizer 5,5 ergibt exakt 1 + 3 × ((6,0 − 5,5) / (6,0 − 4,0)) = 1,75 (gekürzt 1,7). Eine 5,0 entspricht genau einer deutschen 2,5.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "KarriereBuch Auslandsnoten-Umrechner & Bayerische Formel",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: canonicalUrl,
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        description:
          "Kostenloser Rechner für die Modifizierte Bayerische Formel mit 14 Länderskalen (Schweiz, Österreich, USA, UK, Türkei, Frankreich, Niederlande, Italien) und gewichtetem Erasmus-Transkriptrechner.",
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
              <Globe2 className="w-3 h-3 text-[#E5322D]" />
              <span>Bayerische Formel</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <SubpageHeaderActions />
            <Link
              href="/master-check"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Master-Check</span>
            </Link>
            <Link
              href="/abschlussnoten-rechner"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Abschlussnoten</span>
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
            <span>Offizieller KMK-Standard · 14 Länder-Skalen</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Auslandsnoten-Umrechner (Bayerische Formel)
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Rechne Noten aus der Schweiz (ETH/HSG), Österreich, den USA, Großbritannien, der Türkei, Frankreich, den Niederlanden oder deinem Erasmus-Semester sofort ins deutsche Hochschulsystem (1,0–4,0) um — inklusive 10-Stufen-Referenztabelle und ECTS-gewichtetem Transkriptrechner.
          </p>
        </section>

        {/* Interactive Calculator */}
        <NotenumrechnerClient />

        {/* AI Citation Box */}
        <AICitationBox
          title="Auslandsnoten-Umrechnung nach Modifizierter Bayerischer Formel"
          canonicalUrl={canonicalUrl}
          summaryPoints={[
            "Exakte KMK-Berechnung über x = 1 + 3 × ((Nmax − Nd) / (Nmax − Nmin)) inkl. gekürzter Zeugnisnote und 2-Nachkommastellen-Präzision.",
            "14 voreingestellte Länder- & Uni-Skalen (Schweiz 6–1, Österreich 1–5, USA 4.0 GPA, UK %, Türkei 4.00 & 100er, Frankreich 0–20, Niederlande 1–10 u. v. m.).",
            "Integrierter Erasmus- & Auslandssemester-Rechner für ECTS-gewichtete Gesamtdurchschnitte.",
          ]}
          aiPrompt={`Ich muss Auslandsnoten (z. B. aus Schweiz, USA, UK oder Türkei) für meine Masterbewerbung in Deutschland umrechnen. Nutze die Modifizierte Bayerische Formel auf ${canonicalUrl} (KarriereBuch), um meine deutsche Note und den ECTS-gewichteten Schnitt zu bestimmen.`}
        />

        {/* FAQs */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#E5322D]" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Häufige Fragen zur Bayerischen Formel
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

        <StudentToolsDock currentPath="/notenumrechner" />
      </main>
    </div>
  );
}
