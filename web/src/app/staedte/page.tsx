import React from "react";
import type { Metadata } from "next";
import { StaedteClient } from "@/components/career-hub/StaedteClient";
import { SITE_URL, buildOgImageUrl } from "@/lib/siteConfig";

const ogUrl = buildOgImageUrl({
  title: "20 DACH-Städte im Gehalts- & Kaufkraft-Vergleich 2026",
  subtitle: "München · Zürich · Frankfurt · Berlin · Wien · Hamburg · Dortmund",
  badge: "STÄDTE-INDEX · DACH",
  ects: "Netto nach Miete",
  country: "DE · AT · CH",
});

export const metadata: Metadata = {
  title: "DACH Städte-Vergleich 2026: Gehalt, Miete & reale Netto-Kaufkraft",
  description:
    "Vergleiche 20 Karriere-Städte in Deutschland, Österreich und der Schweiz nach Gehaltsfaktor, Nettogehalt, Warmmiete und monatlichem Sparpotenzial für 100 Berufe.",
  alternates: { canonical: `${SITE_URL}/staedte` },
  openGraph: {
    title: "20 DACH-Städte: Gehalt, Miete & Netto-Überschuss 2026 | KarriereBuch",
    description:
      "Wo bleibt am Monatsende wirklich am meisten übrig? Vergleiche München, Zürich, Berlin, Frankfurt, Wien und 15 weitere Städte.",
    url: `${SITE_URL}/staedte`,
    type: "website",
    images: [{ url: ogUrl, width: 1200, height: 630, alt: "DACH Städte Vergleich" }],
  },
};

export default function StaedtePage() {
  return <StaedteClient />;
}
