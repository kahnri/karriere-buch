import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "AGB & Widerrufsbelehrung",
  description:
    "Allgemeine Geschäftsbedingungen (AGB) und Widerrufsbelehrung für digitale Leistungen auf KarriereBuch (90-Tage Karriere-Sprint & Career OS Pro).",
  alternates: { canonical: `${SITE_URL}/agb` },
};

export default function AgbPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED]">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
        <header className="space-y-3 border-b border-stone-200 dark:border-stone-800 pb-8">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
              Vertragsbedingungen & Widerruf
            </span>
            <Link
              href="/preise"
              className="font-mono text-xs text-stone-500 hover:text-[#141413] dark:hover:text-white"
            >
              ← Zu den Preisen
            </Link>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl tracking-tight">
            Allgemeine Geschäftsbedingungen & Widerrufsbelehrung
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Stand: November 2026 · Gültig für kostenlose und kostenpflichtige digitale Dienste auf karrierebuch.app.
          </p>
        </header>

        <section className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-7 text-sm leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-semibold text-base">§ 1 Geltungsbereich & Anbieter</h2>
            <p className="text-stone-600 dark:text-stone-400">
              Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für sämtliche Verträge über die Nutzung der
              Webplattform <strong>KarriereBuch</strong> (<code>karrierebuch.app</code>) zwischen dem Anbieter
              Kağan Bağdemir, Dortmund, Deutschland (E-Mail: <code>info@kaganbagdemir.de</code>) und den
              Nutzenden (Verbraucherinnen/Verbrauchern im Sinne des § 13 BGB sowie Unternehmern im Sinne des
              § 14 BGB).
            </p>
          </div>

          <div className="space-y-2 pt-5 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-semibold text-base">§ 2 Leistungsbeschreibung & Tarife</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-stone-600 dark:text-stone-400">
              <li>
                <strong>Basis-Zugang (0 €):</strong> Unentgeltlicher Zugriff auf den DACH-Berufskatalog, den
                90-Tage-Planer, alle Hochschul-/ECTS-Rechner sowie ein begrenztes Kontingent kostenloser
                KI-Analysen.
              </li>
              <li>
                <strong>90-Tage Karriere-Sprint (29,00 € inkl. gesetzl. MwSt., Einmalzahlung):</strong>{" "}
                Freischaltung erweiterter KI-Funktionen (unbegrenzter Stellenanzeigen-Match, Lebenslauf-Analyse,
                Anschreiben-Entwürfe, PDF-Dossier und PRO-Kennzeichnung) für genau 90 Kalendertage ab
                Zahlungseingang. Der Zugang endet nach 90 Tagen automatisch; es findet <strong>keine</strong>{" "}
                automatische Vertragsverlängerung statt.
              </li>
              <li>
                <strong>Career OS Pro (12,00 € / Monat inkl. gesetzl. MwSt., Abonnement):</strong>{" "}
                Fortlaufender Pro-Zugang auf Monatsbasis. Das Abonnement ist jederzeit ohne Einhaltung einer
                Kündigungsfrist zum Ende des laufenden Abrechnungsmonats über{" "}
                <Link href="/kuendigen" className="underline underline-offset-4">
                  Verträge hier kündigen
                </Link>{" "}
                oder das Stripe-Kundenportal kündbar.
              </li>
            </ul>
          </div>

          <div className="space-y-2 pt-5 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-semibold text-base">§ 3 Vertragsschluss, Zahlung & Freischaltung</h2>
            <p className="text-stone-600 dark:text-stone-400">
              Der Vertrag über kostenpflichtige Tarife kommt durch Abschluss des Bezahlvorgangs auf der
              gehosteten Checkout-Seite unseres Zahlungsdienstleisters Stripe zustande. Unmittelbar nach
              erfolgreicher Zahlung wird der digitale Zugang automatisch freigeschaltet und kann bei
              Gerätewechsel jederzeit über die beim Kauf angegebene E-Mail-Adresse wiederhergestellt werden.
            </p>
          </div>

          <div className="space-y-2 pt-5 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-semibold text-base">
              § 4 Charakter von KI-Ergebnissen & Nutzungsrechte
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              KI-gestützte Auswertungen (Lebenslauf-Röntgen, Stellenabgleich, Anschreiben-Vorschläge,
              Gehaltsbänder) basieren auf statistischen Sprachmodellen und dienen als strukturierte
              Entscheidungs- und Formulierungshilfe. Ein bestimmter Bewerbungs-, Einstellungs- oder
              Prüfungserfolg wird nicht geschuldet. Sie erhalten an allen für Sie generierten Dossiers und
              Textentwürfen ein zeitlich unbeschränktes Nutzungsrecht für eigene Bewerbungs- und
              Karrierezwecke; eine automatisierte Massennutzung (Scraping/Weiterverkauf des Dienstes) ist
              untersagt.
            </p>
          </div>

          <div className="space-y-3 pt-5 border-t border-stone-200 dark:border-stone-800 bg-[#FAF9F6] dark:bg-[#10100F] -mx-4 px-4 py-5 rounded-lg border">
            <h2 className="font-semibold text-base">
              § 5 Widerrufsbelehrung für Verbraucher (Digitale Inhalte & Dienste)
            </h2>
            <p className="text-stone-600 dark:text-stone-400">
              <strong>Widerrufsrecht:</strong> Verbraucher haben grundsätzlich das Recht, binnen vierzehn Tagen
              ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab
              dem Tag des Vertragsabschlusses. Um Ihr Widerrufsrecht auszuüben, genügt eine eindeutige
              Erklärung per E-Mail an{" "}
              <a href="mailto:info@kaganbagdemir.de" className="underline underline-offset-4">
                info@kaganbagdemir.de
              </a>{" "}
              unter Angabe der beim Kauf verwendeten E-Mail-Adresse.
            </p>
            <p className="text-stone-600 dark:text-stone-400">
              <strong>Vorzeitiges Erlöschen bei sofortiger Bereitstellung (§ 356 Abs. 5 BGB):</strong> Das
              Widerrufsrecht erlischt bei einem Vertrag über die Bereitstellung von nicht auf einem
              körperlichen Datenträger befindlichen digitalen Inhalten vorzeitig, sobald wir mit der
              Vertragserfüllung (sofortige Freischaltung der Pro-KI-Kontingente) begonnen haben, nachdem Sie
              ausdrücklich zugestimmt haben, dass wir vor Ablauf der Widerrufsfrist mit der Vertragserfüllung
              beginnen, und Ihre Kenntnis vom Verlust des Widerrufsrechts bestätigt haben.
            </p>
          </div>

          <div className="space-y-2 pt-5 border-t border-stone-200 dark:border-stone-800">
            <h2 className="font-semibold text-base">§ 6 Haftung & Schlussbestimmungen</h2>
            <p className="text-stone-600 dark:text-stone-400">
              Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie bei Verletzung von Leben,
              Körper oder Gesundheit. Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten
              (Kardinalpflichten) ist die Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt.
              Es gilt das Recht der Bundesrepublik Deutschland; bei Verbrauchern gilt diese Rechtswahl nur,
              soweit dadurch nicht zwingende Verbraucherschutzvorschriften des Wohnsitzstaates entzogen werden.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
