import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BerufeVergleichClient } from "@/components/career-hub/BerufeVergleichClient";
import { SITE_URL, buildOgImageUrl } from "@/lib/siteConfig";

const ogUrl = buildOgImageUrl({
  title: "DACH Berufe-Vergleich 2026: KI-Risiko, Netto & 90-Tage-Plan",
  subtitle: "Vergleiche 100 Berufe & JobTypen direkt gegeneinander",
  badge: "BERUFE-DUELLE · DACH",
  ects: "100 × 100 Berufe",
  country: "DACH",
});

export const metadata: Metadata = {
  title: "Berufe-Vergleich 2026: KI-Risiko, Brutto/Netto-Gehalt & Karrierepfade",
  description:
    "Vergleiche 100 DACH-Berufe direkt gegeneinander: Automatisierungsrisiko, AI-Ready Brutto- und Nettogehalt, Human Moats und 90-Tage-Praxispläne.",
  alternates: { canonical: `${SITE_URL}/berufe-vergleich` },
  openGraph: {
    title: "DACH Berufe-Vergleich 2026 | KarriereBuch",
    description:
      "Welcher Karrierepfad bietet mehr Resilienz und Netto-Gehalt im KI-Zeitalter? Vergleiche 100 Berufe im Direktduell.",
    url: `${SITE_URL}/berufe-vergleich`,
    type: "website",
    images: [{ url: ogUrl, width: 1200, height: 630, alt: "Berufe Vergleich 2026" }],
  },
};

export default function BerufeVergleichPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] flex items-center justify-center font-mono text-xs text-stone-400">
          Berufe-Vergleich wird geladen…
        </div>
      }
    >
      <BerufeVergleichClient />
    </Suspense>
  );
}
