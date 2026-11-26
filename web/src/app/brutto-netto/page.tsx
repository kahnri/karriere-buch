import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BruttoNettoClient } from "@/components/career-hub/BruttoNettoClient";
import { SITE_URL, buildOgImageUrl } from "@/lib/siteConfig";

const ogUrl = buildOgImageUrl({
  title: "DACH Brutto-Netto & AI-Gehaltssprung Rechner 2026",
  subtitle: "Steuerklasse I–V · Werkstudent · Österreich 14× · Schweiz Netto",
  badge: "NETTO-RECHNER · DACH",
  ects: "100 Berufe",
  country: "DE · AT · CH",
});

export const metadata: Metadata = {
  title: "DACH Brutto-Netto-Rechner 2026: Was bleibt vom AI-Ready Gehalt netto?",
  description:
    "Berechne dein monatliches Nettogehalt für alle 100 DACH-Berufe in Deutschland (Steuerklasse I–V & Werkstudent), Österreich (14 Gehälter) und der Schweiz.",
  alternates: { canonical: `${SITE_URL}/brutto-netto` },
  openGraph: {
    title: "DACH Brutto-Netto & AI-Gehaltssprung Rechner 2026 | KarriereBuch",
    description:
      "Vergleiche sofort dein monatliches Nettogehalt heute vs. AI-Ready in Deutschland, Österreich und der Schweiz.",
    url: `${SITE_URL}/brutto-netto`,
    type: "website",
    images: [{ url: ogUrl, width: 1200, height: 630, alt: "Brutto Netto Rechner DACH" }],
  },
};

export default function BruttoNettoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] flex items-center justify-center font-mono text-xs text-stone-400">
          Rechner wird geladen…
        </div>
      }
    >
      <BruttoNettoClient />
    </Suspense>
  );
}
