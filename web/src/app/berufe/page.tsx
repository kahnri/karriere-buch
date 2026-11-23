import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_AI_CAREER_ROLES } from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";

export const metadata: Metadata = {
  title:
    "Ersetzt KI meinen Beruf? 2026 Aufgaben-Röntgen & Gehalts-Report | KarriereBuch",
  description:
    "Aufgaben-basiertes KI-Risiko, 10x-Hebel-Tools, Human Moats, DACH-Gehaltspotenziale und konkrete 90-Tage-Skill-Roadmaps für die 16 wichtigsten Berufe 2026.",
  alternates: {
    canonical: "https://karrierebuch.app/berufe",
  },
  openGraph: {
    title: "Ersetzt KI meinen Beruf? 2026 Berufe-Report | KarriereBuch",
    description:
      "Keine pauschalen Prognosen: Prüfe konkrete Wochenaufgaben, reale Tools und Gehalts-Pivots für deine Rolle im KI-Zeitalter.",
    url: "https://karrierebuch.app/berufe",
    type: "website",
  },
};

export default function BerufeIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Ersetzt KI meinen Beruf? 2026 Berufe-Reports (DACH)",
        numberOfItems: ALL_AI_CAREER_ROLES.length,
        itemListElement: ALL_AI_CAREER_ROLES.map((role, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: role.title.de,
          url: `https://karrierebuch.app/berufe/${role.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "KarriereBuch",
            item: "https://karrierebuch.app",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Berufe 2026",
            item: "https://karrierebuch.app/berufe",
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

        {/* Crisp Financial-Times Style Role Index Table */}
        <section className="border-y border-stone-200 dark:border-stone-800 divide-y divide-stone-200 dark:divide-stone-800">
          <div className="hidden md:grid md:grid-cols-12 py-3 text-[11px] font-mono uppercase tracking-wider text-stone-400">
            <span className="col-span-5">Beruf</span>
            <span className="col-span-2">Bereich</span>
            <span className="col-span-2 text-right">KI-Anteil</span>
            <span className="col-span-2 text-right">AI-Ready Gehalt</span>
            <span className="col-span-1" />
          </div>

          {ALL_AI_CAREER_ROLES.map((role) => (
            <Link
              key={role.slug}
              href={`/berufe/${role.slug}`}
              className="group py-4 md:grid md:grid-cols-12 gap-4 items-center flex flex-col md:flex-row hover:bg-stone-100/70 dark:hover:bg-stone-900/50 -mx-3 px-3 rounded-lg transition-colors"
            >
              <div className="md:col-span-5 space-y-0.5 w-full">
                <h2 className="text-sm font-medium text-[#141413] dark:text-white group-hover:text-[#D92D20] transition-colors">
                  {role.title.de}
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-1">
                  {role.shortSummary.de}
                </p>
              </div>

              <div className="md:col-span-2 text-xs font-mono text-stone-400 w-full md:w-auto">
                {role.badge}
              </div>

              <div className="md:col-span-2 md:text-right font-mono text-xs w-full md:w-auto flex md:block justify-between">
                <span className="md:hidden text-stone-400">KI-Anteil</span>
                <span
                  className={
                    role.baseAutomationRisk >= 60
                      ? "text-[#D92D20] font-medium"
                      : "text-stone-600 dark:text-stone-300"
                  }
                >
                  {role.baseAutomationRisk}%
                </span>
              </div>

              <div className="md:col-span-2 md:text-right font-mono text-xs w-full md:w-auto flex md:block justify-between">
                <span className="md:hidden text-stone-400">AI-Ready</span>
                <span>
                  <strong className="text-[#141413] dark:text-white font-medium">
                    {role.dachSalaryAiReady}
                  </strong>{" "}
                  <span className="text-stone-400">{role.salaryUpliftPct}</span>
                </span>
              </div>

              <div className="hidden md:flex md:col-span-1 justify-end text-stone-400 group-hover:text-[#D92D20] transition-colors">
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
