import React from "react";
import type { Metadata } from "next";
import { VisumCheckClient } from "@/components/career-hub/VisumCheckClient";
import { SITE_URL, buildOgImageUrl } from "@/lib/siteConfig";

const ogUrl = buildOgImageUrl({
  title: "EU Blue Card & Chancenkarte Rechner 2026 (Deutschland)",
  subtitle: "Gehaltsschwellen § 18g AufenthG & 6-Punkte-Check § 20b AufenthG",
  badge: "BLUE CARD · CHANCENKARTE",
  ects: "100 Berufe",
  country: "DE",
});

export const metadata: Metadata = {
  title: "EU Blue Card & Chancenkarte Rechner 2026: Gehaltsschwellen & Punkte-Check",
  description:
    "Prüfe kostenlos die Gehaltsschwellen der Blauen Karte EU 2026 für 100 Berufe und berechne deine Punkte für die deutsche Chancenkarte (§ 20a/20b AufenthG).",
  alternates: { canonical: `${SITE_URL}/visum-check` },
  openGraph: {
    title: "EU Blue Card & Chancenkarte Rechner 2026 | KarriereBuch",
    description:
      "Erfüllt dein Jobangebot die Blaue Karte EU 2026 oder erreichst du 6 Punkte für die Chancenkarte?",
    url: `${SITE_URL}/visum-check`,
    type: "website",
    images: [{ url: ogUrl, width: 1200, height: 630, alt: "Blue Card & Chancenkarte Check" }],
  },
};

export default function VisumCheckPage() {
  return <VisumCheckClient />;
}
