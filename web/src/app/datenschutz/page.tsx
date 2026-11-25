import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Datenschutzerklärung (DSGVO)",
  description:
    "Datenschutzerklärung gemäß Art. 13 DSGVO für KarriereBuch: keine Tracking-Cookies, transparente KI-Dokumentenanalyse und Zahlungsabwicklung.",
  alternates: { canonical: `${SITE_URL}/datenschutz` },
};

export default function DatenschutzPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED]">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
        <header className="space-y-3 border-b border-stone-200 dark:border-stone-800 pb-8">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
              Datenschutz · Art. 13 DSGVO
            </span>
            <Link
              href="/"
              className="font-mono text-xs text-stone-500 hover:text-[#141413] dark:hover:text-white"
            >
              ← Startseite
            </Link>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl tracking-tight">
            Datenschutzerklärung
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Stand: November 2026 · Klar verständliche Übersicht zur Verarbeitung personenbezogener Daten auf karrierebuch.app.
          </p>
        </header>

        <section className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-7 text-sm leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-semibold text-base">1. Verantwortlicher</h2>
            <p className="text-stone-600 dark:text-stone-400">
              Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
              <br />
              <strong>Kağan Bağdemir</strong>, Dortmund, Nordrhein-Westfalen, Deutschland · E-Mail:{" "}
              <a href="mailto:info@kaganbagdemir.de" className="underline underline-offset-4">
                info@kaganbagdemir.de
              </a>
              .
            </p>
          </div>

          <div className="space-y-2 pt-5 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-semibold text-base">
              2. Grundprinzip: Keine Werbe-Cookies & lokale Speicherung (LocalStorage)
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              KarriereBuch setzt keine Werbe-, Remarketing- oder Drittanbieter-Tracking-Cookies ein.
              Ihre im Browser ausgewählten Studienpläne, Spracheinstellungen, erledigten 90-Tage-Missionen
              und Bewerbungs-Notizen werden standardmäßig lokal in Ihrem eigenen Endgerät
              (<code>localStorage</code>) gespeichert (§ 25 Abs. 2 Nr. 2 TDDDG, da technisch erforderlich für
              die von Ihnen ausdrücklich gewünschte Funktion). Sie können diese Daten jederzeit in Ihren
              Browser-Einstellungen löschen. Zur Fehlerdiagnose und Produktverbesserung erfassen wir
              ausschließlich aggregierte, IP-lose Funktionszähler ohne Personenbezug.
            </p>
          </div>

          <div className="space-y-2 pt-5 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-semibold text-base">
              3. Hosting & Server-Logfiles
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              Unsere Webanwendung wird über die Cloud-Infrastruktur der Vercel Inc. (440 N Barranca Ave #4133,
              Covina, CA 91723, USA; EU-Edge-Standorte u. a. Frankfurt am Main) ausgeliefert. Beim Aufruf
              werden technisch notwendige Verbindungsdaten (IP-Adresse, Zeitstempel, angeforderter Pfad,
              User-Agent) kurzzeitig verarbeitet, um Betriebssicherheit und Schutz vor Missbrauch zu
              gewährleisten (Art. 6 Abs. 1 lit. f DSGVO). Drittlandtransfers sind über das EU-US Data Privacy
              Framework sowie EU-Standardvertragsklauseln abgesichert.
            </p>
          </div>

          <div className="space-y-2 pt-5 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-semibold text-base">
              4. Optionale KI-Analyse (Lebenslauf, Stellenanzeigen & Modulhandbücher)
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              Wenn Sie aktiv einen Text einfügen oder eine PDF-Datei hochladen (z. B. im Aufgaben-Röntgen,
              Stellenanzeigen-Matcher, Anschreiben-Generator oder Modulhandbuch-Scanner), wird der extrahierte
              Textinhalt ausschließlich zur unmittelbaren Beantwortung Ihrer Anfrage über eine verschlüsselte
              API-Schnittstelle an die Google Gemini API (Google Ireland Limited / Google LLC, kostenpflichtiger
              API-Tarif ohne Nutzung der Eingaben zum Training öffentlicher Sprachmodelle) übermittelt.
              Rechtsgrundlage ist die Durchführung vorvertraglicher bzw. vertraglicher Maßnahmen auf Ihre
              Anforderung hin (Art. 6 Abs. 1 lit. b DSGVO). Bitte schwärzen Sie vor dem Upload besondere
              Kategorien personenbezogener Daten (Art. 9 DSGVO), sofern diese für die Analyse nicht nötig sind.
            </p>
          </div>

          <div className="space-y-2 pt-5 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-semibold text-base">
              5. Öffentliche Proof-of-Work Profile (/u/[handle]) & E-Mail-Radar
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              Ein öffentliches Proof-of-Work-Profil unter <code>/u/[handle]</code> wird nur dann erstellt,
              wenn Sie aktiv auf „Öffentliches Profil veröffentlichen“ klicken (Art. 6 Abs. 1 lit. a / lit. b
              DSGVO). Wenn Sie den wöchentlichen KI-Karriere-Radar abonnieren, speichern wir Ihre E-Mail-Adresse,
              Sprache und Zielrolle zum Versand des Briefings (Dienstleister: Resend Inc.). Jede E-Mail enthält
              einen sofort wirksamen 1-Klick-Abmeldelink.
            </p>
          </div>

          <div className="space-y-2 pt-5 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-semibold text-base">
              6. Zahlungsabwicklung (Stripe)
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              Für kostenpflichtige Pakete (90-Tage Karriere-Sprint oder Career OS Pro) erfolgt die
              Zahlungsabwicklung über Stripe Payments Europe, Ltd. (1 Grand Canal Street Lower, Grand Canal
              Dock, Dublin, Irland). Zahlungsdaten (Kreditkarte, IBAN/SEPA, Klarna) werden direkt bei Stripe
              eingegeben und nicht auf unseren Servern gespeichert. Wir speichern lediglich Ihre E-Mail-Adresse,
              den gebuchten Tarif, die Stripe-Transaktions-/Kundenkennung und die Laufzeit zur Freischaltung
              und steuerlichen Aufbewahrung (Art. 6 Abs. 1 lit. b und lit. c DSGVO).
            </p>
          </div>

          <div className="space-y-2 pt-5 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-semibold text-base">
              7. Ihre Betroffenenrechte (Art. 15–21 DSGVO)
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              Sie haben jederzeit das Recht auf unentgeltliche Auskunft, Berichtigung, Löschung, Einschränkung
              der Verarbeitung, Datenübertragbarkeit sowie Widerspruch gegen Verarbeitungen auf Grundlage von
              Art. 6 Abs. 1 lit. f DSGVO. Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die
              Zukunft per E-Mail an{" "}
              <a href="mailto:info@kaganbagdemir.de" className="underline underline-offset-4">
                info@kaganbagdemir.de
              </a>{" "}
              widerrufen. Zudem steht Ihnen ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde zu
              (z. B. LDI Nordrhein-Westfalen).
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
