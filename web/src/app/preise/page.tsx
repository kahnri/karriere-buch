import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PreiseClient } from "@/components/career-hub/PreiseClient";
import { SITE_URL, buildOgImageUrl } from "@/lib/siteConfig";

const preiseOg = buildOgImageUrl({
  title: "KarriereBuch Preise & 90-Tage Karriere-Sprint",
  subtitle: "50 Berufe kostenlos · Unbegrenzter Stellenanzeigen-Match & CV-Scan mit Pro",
  badge: "PREISE · DACH 2026",
  ects: "0 € / 29 € Sprint",
  country: "DACH",
});

export const metadata: Metadata = {
  title: "Preise: 90-Tage Karriere-Sprint & Career OS Pro",
  description:
    "Alle DACH-Berufe und Studienrechner kostenlos. Schalte mit dem 90-Tage-Sprint (29 € einmalig) oder Career OS Pro (12 €/Monat) unbegrenzte KI-Stellenanzeigen-Matches, Anschreiben & CV-Analysen frei.",
  alternates: {
    canonical: `${SITE_URL}/preise`,
  },
  openGraph: {
    title: "Preise: 90-Tage Karriere-Sprint & Career OS Pro | KarriereBuch",
    description:
      "Kostenloser Einstieg für alle 50 DACH-Berufe. Unbegrenzte Stellenanzeigen-Matches, CV-PDF-Röntgen & verifizierte Dossiers mit Pro.",
    url: `${SITE_URL}/preise`,
    type: "website",
    images: [{ url: preiseOg, width: 1200, height: 630, alt: "KarriereBuch Preise" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Preise & 90-Tage Karriere-Sprint | KarriereBuch",
    description:
      "50 DACH-Berufe kostenlos · Unbegrenzter Stellenanzeigen-Match & CV-Scan mit Pro.",
    images: [preiseOg],
  },
};

const pricingJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "KarriereBuch Career OS & 90-Tage Karriere-Sprint",
  description:
    "KI-gestütztes Aufgaben-Röntgen, Stellenanzeigen-Matcher, Anschreiben-Generator und 90-Tage-Karriereplan für den DACH-Raum.",
  brand: { "@type": "Brand", name: "KarriereBuch" },
  offers: [
    {
      "@type": "Offer",
      name: "KarriereBuch Free",
      price: "0.00",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/preise`,
    },
    {
      "@type": "Offer",
      name: "90-Tage Karriere-Sprint (Einmalzahlung)",
      price: "29.00",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/preise`,
    },
    {
      "@type": "Offer",
      name: "Career OS Pro (Monatsabo)",
      price: "12.00",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/preise`,
    },
  ],
};

export default function PreisePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] flex items-center justify-center text-xs font-mono text-stone-400">
            Preise werden geladen…
          </div>
        }
      >
        <PreiseClient />
      </Suspense>
    </>
  );
}
