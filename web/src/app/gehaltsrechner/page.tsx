import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Briefcase,
  ArrowLeft,
  BookOpen,
  Calculator,
  MessageSquare,
  HelpCircle,
} from "lucide-react";
import { GehaltsRechnerClient } from "@/components/rechner/GehaltsRechnerClient";

export const metadata: Metadata = {
  title:
    "IG Metall Einstiegsgehalt Rechner 2026: Bachelor vs. Master (Ingenieur & IT)",
  description:
    "Kostenloser IG Metall & DACH Einstiegsgehalt-Rechner für Maschinenbau, Informatik & Wirtschaftsingenieurwesen: Berechne dein Jahreszielgehalt (EG 9–EG 15 in NRW, Bayern, BaWü) und prüfe, ab wann sich der Master lohnt.",
  keywords: [
    "IG Metall Einstiegsgehalt Rechner",
    "IG Metall Entgelttabelle Ingenieur",
    "Einstiegsgehalt Maschinenbau Bachelor vs Master",
    "Einstiegsgehalt Informatik Master",
    "EG 13 NRW Gehalt Master",
    "EG 10 Bayern Einstiegsgehalt",
    "EG 14 Baden-Württemberg Ingenieur",
    "Lohnt sich der Master Rechner",
    "Industrial Data Scientist Gehalt",
  ],
  alternates: {
    canonical: "https://karrierebuch.app/gehaltsrechner",
  },
  openGraph: {
    title:
      "IG Metall & DACH Einstiegsgehalt-Rechner (Bachelor vs. Master) | KarriereBuch",
    description:
      "Berechne dein Einstiegsgehalt nach IG Metall Tarif (NRW, Bayern, BaWü, AT, CH) und finde heraus, welche Wahlmodule im Studium den höchsten Gehaltssprung bringen.",
    url: "https://karrierebuch.app/gehaltsrechner",
    type: "website",
  },
};

export default function GehaltsrechnerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "KarriereBuch IG Metall & DACH Einstiegsgehalt-Rechner",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: "https://karrierebuch.app/gehaltsrechner",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
        },
        description:
          "Interaktiver Gehaltsrechner für Hochschulabsolventen (B.Sc. & M.Sc.) nach IG Metall Tarifgebiet und Spezialisierung.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "In welche IG Metall Entgeltgruppe wird man mit Bachelor oder Master eingruppiert?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "In Nordrhein-Westfalen (NRW) erfolgt der Einstieg mit Bachelor (B.Sc./B.Eng.) meist in EG 11 oder EG 12 (ca. 55.000 € – 62.000 €), mit Master (M.Sc.) auf Entwicklungsstellen in EG 13 (ca. 65.000 € – 73.000 € bei 35h). In Bayern entspricht dies meist EG 9b/10a (Bachelor) bzw. EG 10b/11a (Master), in Baden-Württemberg EG 12/13 (Bachelor) bzw. EG 14/15 (Master).",
            },
          },
          {
            "@type": "Question",
            name: "Lohnt sich ein Masterstudium im Ingenieurwesen und der Informatik finanziell?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ja, durch die höhere tarifliche Start-Entgeltgruppe liegt das Einstiegsgehalt mit Master im Schnitt 8.000 € bis 11.500 € pro Jahr über dem Bachelor-Einstieg. Ein 3-semestriger Master (90 ECTS) amortisiert sich dadurch meist schon nach 3 bis 3,5 Berufsjahren.",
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
              <Briefcase className="w-3 h-3 text-[#E5322D]" />
              <span>IG Metall & DACH Gehaltsrechner</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/rechner"
              className="hidden md:inline-flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>ECTS-Rechner</span>
            </Link>
            <Link
              href="/forum"
              className="hidden md:inline-flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Forum</span>
            </Link>
            <Link
              href="/"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Startseite</span>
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
        <div className="space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-300 text-xs font-extrabold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>DACH Gehalts-Benchmark 2026 • IG Metall Tarif & Tech</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            IG Metall & DACH Einstiegsgehalt-Rechner (Bachelor vs. Master)
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Berechne dein realistisches Einstiegsgehalt als Ingenieur,
            Informatiker oder Wirtschaftsingenieur nach Bundesland, Wochenstunden
            und Studien-Vertiefung – inklusive Amortisationsrechnung für deinen
            Master.
          </p>
        </div>

        <GehaltsRechnerClient />

        {/* SEO Comparison Table */}
        <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-4">
          <h2 className="text-lg sm:text-xl font-black">
            Übersicht: IG Metall Einstiegs-Entgeltgruppen für Absolventen (35h vs. 40h)
          </h2>
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            Da jedes Tarifgebiet der IG Metall eine eigene Nummerierung der
            Entgeltgruppen (EG) nutzt, zeigt diese Tabelle die typische
            Zuordnung für Hochschulabsolventen (inkl. Sonderzahlungen wie
            Urlaubsgeld, Weihnachtsgeld, T-ZUG und durchschnittlicher
            Leistungszulage):
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-200 dark:border-stone-800 text-stone-500">
                  <th className="py-2.5 font-extrabold">Tarifgebiet</th>
                  <th className="py-2.5 font-extrabold">Bachelor (B.Sc. / B.Eng.)</th>
                  <th className="py-2.5 font-extrabold">Master (M.Sc. / M.Eng.)</th>
                  <th className="py-2.5 font-extrabold">Jahreszielgehalt M.Sc. (35h / 40h)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800/70 font-semibold">
                <tr>
                  <td className="py-2.5 font-extrabold">NRW (Metall & Elektro)</td>
                  <td className="py-2.5">EG 11 / EG 12</td>
                  <td className="py-2.5 text-[#E5322D] font-extrabold">EG 13</td>
                  <td className="py-2.5">ca. 65.500 € / 74.800 €</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-extrabold">Bayern</td>
                  <td className="py-2.5">EG 9b / EG 10a</td>
                  <td className="py-2.5 text-[#E5322D] font-extrabold">EG 10b / EG 11a</td>
                  <td className="py-2.5">ca. 68.000 € / 77.500 €</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-extrabold">Baden-Württemberg</td>
                  <td className="py-2.5">EG 12 / EG 13</td>
                  <td className="py-2.5 text-[#E5322D] font-extrabold">EG 14 / EG 15</td>
                  <td className="py-2.5">ca. 69.500 € / 79.200 €</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-extrabold">Schweiz (Zürich / ETH)</td>
                  <td className="py-2.5">Swissmem Junior</td>
                  <td className="py-2.5 text-[#E5322D] font-extrabold">M.Sc. ETH R&D</td>
                  <td className="py-2.5">ca. 102.000 – 118.000 CHF (40–42h)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
