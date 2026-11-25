import React from "react";
import type { Metadata } from "next";
import { ALL_AI_CAREER_ROLES } from "@/data/ai_career_roles";
import { BerufeDirectoryClient } from "@/components/career-hub/BerufeDirectoryClient";
import { SITE_URL, buildOgImageUrl } from "@/lib/siteConfig";

const roleCount = ALL_AI_CAREER_ROLES.length;

const berufeOg = buildOgImageUrl({
  title: `${roleCount} DACH-Berufe im KI-Zeitalter 2026`,
  subtitle: "Aufgaben-Röntgen · JobTypen · AI-Ready Gehalt & 90-Tage-Plan",
  badge: "BERUFE-REPORT · DACH",
  ects: `${roleCount} Berufe`,
  country: "DACH",
});

export const metadata: Metadata = {
  title: `Ersetzt KI meinen Beruf? ${roleCount} Berufe & JobTypen im Aufgaben-Röntgen 2026`,
  description: `Aufgaben-basiertes KI-Risiko, JobTypen (Vollzeit, Werkstudent, Trainee, IHK, Lead), DACH-Gehaltspotenziale und konkrete 90-Tage-Skill-Roadmaps für ${roleCount} Berufe.`,
  alternates: {
    canonical: `${SITE_URL}/berufe`,
  },
  openGraph: {
    title: `${roleCount} DACH-Berufe & JobTypen im KI-Zeitalter 2026 | KarriereBuch`,
    description: `Keine pauschalen Prognosen: Prüfe konkrete Wochenaufgaben, reale Tools und Gehalts-Pivots für ${roleCount} Berufe in DACH.`,
    url: `${SITE_URL}/berufe`,
    type: "website",
    images: [{ url: berufeOg, width: 1200, height: 630, alt: `${roleCount} DACH-Berufe 2026` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${roleCount} Berufe im KI-Zeitalter 2026 | KarriereBuch`,
    description: `Aufgaben-basiertes KI-Risiko, echte KI-Tools und DACH-Gehaltsbänder für ${roleCount} Berufe.`,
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
