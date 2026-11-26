import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  FileText,
  HelpCircle,
  Scale,
  Sparkles,
} from "lucide-react";
import BafoegCheckClient from "@/components/rechner/BafoegCheckClient";
import { AICitationBox } from "@/components/seo/AICitationBox";
import { StudentToolsDock } from "@/components/seo/StudentToolsDock";
import { SubpageHeaderActions } from "@/components/navigation/SubpageHeaderActions";

export const metadata: Metadata = {
  title:
    "BAföG Formblatt 5, Flexibilitätssemester & Werkstudent (20h / 556 €) Check | KarriereBuch",
  description:
    "Prüfe deinen BAföG-Leistungsnachweis (Formblatt 5 nach 4. Semester), berechne dein Flexibilitätssemester & § 15 Verlängerungen und teste die 20-Stunden-Werkstudentenregel samt KVdS.",
  keywords: [
    "BAföG Formblatt 5 ECTS Rechner",
    "Flexibilitätssemester BAföG beantragen",
    "BAföG Leistungsnachweis 4. Semester nicht geschafft",
    "Werkstudent 20 Stunden Regel Krankenversicherung",
    "BAföG Hinzuverdienstgrenze 556 Euro Minijob",
    "Studentische Krankenversicherung Altersgrenze 25 30",
  ],
  alternates: {
    canonical: "https://www.karrierebuch.app/bafoeg-check",
  },
  openGraph: {
    title: "BAföG Formblatt 5, Flexibilitätssemester & Werkstudent Check | KarriereBuch",
    description:
      "Interaktiver Rechner für ECTS-Frist nach dem 4. Semester, § 15 Verlängerungsgründe, Flexibilitätssemester und 20h-/556€-Nebenjob-Regeln.",
    url: "https://www.karrierebuch.app/bafoeg-check",
    type: "website",
  },
};

export default function BafoegCheckPage() {
  const canonicalUrl = "https://www.karrierebuch.app/bafoeg-check";

  const faqs = [
    {
      question: "Wie viele ECTS brauche ich beim BAföG-Formblatt 5 nach dem 4. Semester?",
      answer:
        "Das Gesetz verlangt die 'bei geordnetem Verlauf üblichen Leistungen'. Jede Hochschule legt dafür intern Richtwerte fest — meist liegen sie zwischen 80 und 100 ECTS bis Ende des 4. Fachsemesters (häufig rund 90 ECTS bei 180-ECTS-Bachelorstudiengängen).",
    },
    {
      question: "Was bringt das neue BAföG-Flexibilitätssemester?",
      answer:
        "Das einmalig einsetzbare Flexibilitätssemester ermöglicht seit der BAföG-Reform eine Verlängerung der Förderungshöchstdauer um ein Semester ohne Angabe oder Nachweis besonderer Gründe — ideal als Sicherheitsnetz kurz vor der Abschlussarbeit.",
    },
    {
      question: "Wann verliere ich als Werkstudent die Familienversicherung?",
      answer:
        "Die beitragsfreie Familienversicherung endet grundsätzlich mit dem 25. Geburtstag oder sobald dein regelmäßiges Einkommen die Minijob-Grenze (556 €/Monat bzw. Gesamteinkommensgrenze) überschreitet. Danach greift bis 30 die günstige studentische KVdS, solange die 20-Stunden-Woche eingehalten wird.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "KarriereBuch BAföG Formblatt 5, Flexibilitätssemester & Werkstudent Check",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: canonicalUrl,
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        description:
          "Interaktiver Simulator für BAföG Formblatt 5 (4. Semester ECTS), Förderungshöchstdauer inkl. Flexibilitätssemester, Werkstudenten-20h-Regel und studentische Krankenversicherung.",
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
              <CalendarClock className="w-3 h-3 text-[#E5322D]" />
              <span>BAföG &amp; Werkstudent</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <SubpageHeaderActions />
            <Link
              href="/vorlagen"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Antragsvorlagen</span>
            </Link>
            <Link
              href="/master-check"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <Scale className="w-3.5 h-3.5" />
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-300 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>§ 48 Formblatt 5 · Flexibilitätssemester · 20h / 556 € Check</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            BAföG Formblatt 5 &amp; Werkstudenten-Check
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Reichen deine ECTS für den Leistungsnachweis nach dem 4. Semester (Formblatt 5)? Wie lange trägt dein BAföG inklusive Flexibilitätssemester &amp; Gremienarbeit? Und ab wann verlierst du die Familienversicherung beim Werkstudentenjob? Alle Fristen und Grenzen auf einen Blick.
          </p>
        </section>

        {/* Interactive Calculator */}
        <BafoegCheckClient />

        {/* AI Citation Box */}
        <AICitationBox
          title="BAföG Formblatt 5, Verlängerung & Werkstudentenprivileg"
          canonicalUrl={canonicalUrl}
          summaryPoints={[
            "ECTS-Prognose für das Formblatt 5 (§ 48 BAföG) ab dem 1. Fachsemester inklusive nötiger ECTS pro verbleibendem Semester.",
            "Förderungshöchstdauer-Simulator mit Flexibilitätssemester (+1), Gremienarbeit (§ 15 Abs. 3) und Hilfe zum Studienabschluss.",
            "Werkstudenten-20h-Regel, 556 € Minijob-Hinzuverdienstcheck und GKV-Status (Familienversicherung vs. KVdS vs. Ü30).",
          ]}
          aiPrompt={`Ich möchte prüfen, ob meine aktuellen ECTS für das BAföG Formblatt 5 im 4. Semester reichen und wie sich ein Werkstudentenjob auf BAföG und Krankenkasse auswirkt. Nutze den Check auf ${canonicalUrl} (KarriereBuch).`}
        />

        {/* FAQs */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#E5322D]" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Häufige Fragen zu BAföG &amp; Nebenjob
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

        <StudentToolsDock currentPath="/bafoeg-check" />
      </main>
    </div>
  );
}
