import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Impressum (§ 5 DDG)",
  description:
    "Impressum und Anbieterkennzeichnung gemäß § 5 Digitale-Dienste-Gesetz (DDG) und § 18 Abs. 2 MStV für KarriereBuch (karrierebuch.app).",
  alternates: { canonical: `${SITE_URL}/impressum` },
};

export default function ImpressumPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED]">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
        <header className="space-y-3 border-b border-stone-200 dark:border-stone-800 pb-8">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
              Anbieterkennzeichnung · § 5 DDG
            </span>
            <Link
              href="/"
              className="font-mono text-xs text-stone-500 hover:text-[#141413] dark:hover:text-white"
            >
              ← Startseite
            </Link>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl tracking-tight">
            Impressum
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) und § 18 Abs. 2 Medienstaatsvertrag (MStV).
          </p>
        </header>

        <section className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-6 text-sm leading-relaxed">
          <div className="space-y-1">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
              Diensteanbieter
            </h2>
            <p className="font-semibold text-base">Kağan Bağdemir</p>
            <p className="text-stone-600 dark:text-stone-400">
              Dortmund, Nordrhein-Westfalen, Deutschland
            </p>
          </div>

          <div className="space-y-1 pt-4 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
              Kontakt
            </h2>
            <p>
              E-Mail:{" "}
              <a
                href="mailto:info@kaganbagdemir.de"
                className="underline underline-offset-4 hover:text-[#D92D20]"
              >
                info@kaganbagdemir.de
              </a>
            </p>
            <p>
              Website:{" "}
              <a
                href="https://kaganbagdemir.de"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#D92D20]"
              >
                https://kaganbagdemir.de
              </a>
            </p>
          </div>

          <div className="space-y-1 pt-4 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              Kağan Bağdemir, Dortmund, Deutschland (Kontakt wie oben).
            </p>
          </div>

          <div className="space-y-1.5 pt-4 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
              Verbraucherstreitbeilegung (§ 36 VSBG)
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen. Bei Fragen zu Bestellungen, Rechnungen oder
              Kündigungen erreichen Sie uns jederzeit direkt unter{" "}
              <a href="mailto:info@kaganbagdemir.de" className="underline underline-offset-4">
                info@kaganbagdemir.de
              </a>{" "}
              oder über die Selbstverwaltungsseite{" "}
              <Link href="/kuendigen" className="underline underline-offset-4">
                Verträge kündigen
              </Link>
              .
            </p>
          </div>

          <div className="space-y-1.5 pt-4 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
              Haftung für Inhalte & KI-Analysen
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              Als Diensteanbieter sind wir gemäß den allgemeinen Gesetzen für eigene Inhalte auf diesen
              Seiten verantwortlich. Alle bereitgestellten Karriere-, Gehalts-, Modulhandbuch- und
              Prüfungsordnungsdaten dienen ausschließlich der unverbindlichen Orientierung und stellen
              keine Rechts-, Steuer- oder verbindliche Studienberatung dar. Rechtsverbindlich für
              Studienleistungen sind ausschließlich die offiziellen Prüfungsordnungen der jeweiligen
              Hochschule.
            </p>
          </div>

          <div className="space-y-1.5 pt-4 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
              Haftung für externe Links & Urheberrecht
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
              Einfluss haben; für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              verantwortlich. Die durch den Seitenbetreiber erstellten Inhalte, Texte und Software-Strukturen
              unterliegen dem deutschen Urheberrecht.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
