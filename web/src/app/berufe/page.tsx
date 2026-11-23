import React from "react";
import type { Metadata } from "next";
import { ALL_AI_CAREER_ROLES } from "@/data/ai_career_roles";
import { BerufeDirectoryClient } from "@/components/career-hub/BerufeDirectoryClient";
import { SITE_URL, buildOgImageUrl } from "@/lib/siteConfig";

const berufeOg = buildOgImageUrl({
  title: "50 DACH-Berufe im KI-Zeitalter 2026",
  subtitle: "Aufgaben-Röntgen · KI-Hebel · AI-Ready Gehalt & 90-Tage-Plan",
  badge: "BERUFE-REPORT · DACH",
  ects: "50 Berufe",
  country: "DACH",
});

export const metadata: Metadata = {
  title:
    "Ersetzt KI meinen Beruf? 50 Berufe im 2026 Aufgaben-Röntgen & Gehalts-Report | KarriereBuch",
  description:
    "Aufgaben-basiertes KI-Risiko, 10x-Hebel-Tools, Human Moats, DACH-Gehaltspotenziale und konkrete 90-Tage-Skill-Roadmaps für 50 Kernberufe 2026.",
  alternates: {
    canonical: `${SITE_URL}/berufe`,
  },
  openGraph: {
    title: "50 Berufe im KI-Zeitalter 2026 | KarriereBuch",
    description:
      "Keine pauschalen Prognosen: Prüfe konkrete Wochenaufgaben, reale Tools und Gehalts-Pivots für 50 Berufe in DACH.",
    url: `${SITE_URL}/berufe`,
    type: "website",
    images: [{ url: berufeOg, width: 1200, height: 630, alt: "50 DACH-Berufe 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "50 Berufe im KI-Zeitalter 2026 | KarriereBuch",
    description:
      "Aufgaben-basiertes KI-Risiko, echte KI-Tools und DACH-Gehaltsbänder für 50 Berufe.",
    images: [berufeOg],
  },
};

export default function BerufeIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: `Ersetzt KI meinen Beruf? ${ALL_AI_CAREER_ROLES.length} Berufe-Reports 2026 (DACH)`,
        numberOfItems: ALL_AI_CAREER_ROLES.length,
        itemListElement: ALL_AI_CAREER_ROLES.map((role, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: role.title.de,
          url: `${SITE_URL}/berufe/${role.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "KarriereBuch",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Berufe 2026",
            item: `${SITE_URL}/berufe`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BerufeDirectoryClient roles={ALL_AI_CAREER_ROLES} />
    </>
  );
}
