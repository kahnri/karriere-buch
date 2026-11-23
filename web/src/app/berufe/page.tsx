import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_AI_CAREER_ROLES } from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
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
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CareerHubNavbar locale="de" activePath="/berufe" />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        {/* Clean Editorial Header */}
        <section className="max-w-2xl space-y-4">
          <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
            DACH-Index 2026 · {ALL_AI_CAREER_ROLES.length} Berufe
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight leading-[1.08] text-[#141413] dark:text-white">
            Ersetzt KI deinen Beruf —{" "}
            <span className="italic text-stone-500 dark:text-stone-400">
              oder nur die falschen Aufgaben?
            </span>
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Jeder Report zerlegt einen Beruf in reale Wochenaufgaben, Automatisierungs-Risiko, konkrete Tools, DACH-Gehaltspotenzial und einen 90-Tage-Praxisplan.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
            <Link
              href="/#check"
              className="px-5 py-2.5 rounded-lg bg-[#D92D20] hover:bg-[#B42318] text-white font-medium inline-flex items-center gap-2 transition-colors"
            >
              <span>Eigene Aufgaben prüfen</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/hub"
              className="font-medium text-stone-600 dark:text-stone-300 hover:text-[#141413] dark:hover:text-white transition-colors"
            >
              90-Tage-Hub öffnen →
            </Link>
          </div>
        </section>

        <BerufeDirectoryClient roles={ALL_AI_CAREER_ROLES} />
      </main>
    </div>
  );
}
