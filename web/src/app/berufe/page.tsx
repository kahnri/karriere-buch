import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Flame,
  Shield,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { ALL_AI_CAREER_ROLES } from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import { ViralShareBar } from "@/components/seo/ViralShareBar";

export const metadata: Metadata = {
  title:
    "Ersetzt KI meinen Beruf? 2026 Aufgaben-Röntgen & Gehalts-Report | KarriereBuch",
  description:
    "Aufgaben-basiertes KI-Risiko, 10x-Hebel-Tools, Human Moats, DACH-Gehaltspotenziale und konkrete 90-Tage-Skill-Roadmaps für die wichtigsten Berufe 2026.",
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
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#121211] bg-editorial-grid text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CareerHubNavbar locale="de" activePath="/berufe" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* Hero */}
        <section className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-900/60 text-[#E5322D] text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>2026 Aufgaben- &amp; Gehalts-Index · {ALL_AI_CAREER_ROLES.length} Kernberufe</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-[#1C1917] dark:text-white">
            Ersetzt KI deinen Beruf — oder vervielfacht sie dein Gehalt?
          </h1>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            KI automatisiert keine ganzen Berufsbezeichnungen, sondern konkrete{" "}
            <strong className="text-[#1C1917] dark:text-stone-200">Aufgaben</strong>. Jeder Report zerlegt den Beruf in Automatisierungs-Risiko, 10x-Hebel-Tools, Human Moat, DACH-Gehaltshebel und eine konkrete 90-Tage-Roadmap.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/#xray"
              className="px-5 py-3 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm transition-colors"
            >
              <span>Eigenen Job in 30 Sek. röntgen</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/hub"
              className="px-5 py-3 rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 hover:border-stone-400 font-bold text-xs sm:text-sm text-[#1C1917] dark:text-stone-100 inline-flex items-center gap-2 transition-colors"
            >
              <Compass className="w-4 h-4 text-[#E5322D]" />
              <span>Karriere-Hub öffnen</span>
            </Link>
          </div>
        </section>

        {/* Role Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALL_AI_CAREER_ROLES.map((role) => {
            const resilience = 100 - role.baseAutomationRisk;
            return (
              <div
                key={role.slug}
                className="group rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 hover:border-[#E5322D]/70 p-6 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-[10px] font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                      {role.badge}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      {role.salaryUpliftPct} AI-Hebel
                    </span>
                  </div>

                  <Link href={`/berufe/${role.slug}`} className="block space-y-1.5">
                    <h2 className="text-base sm:text-lg font-black tracking-tight text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors leading-snug">
                      {role.title.de}
                    </h2>
                    <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-3">
                      {role.shortSummary.de}
                    </p>
                  </Link>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/70 dark:border-stone-800">
                      <span className="text-[10px] font-bold text-stone-400 flex items-center gap-1">
                        <Flame className="w-3 h-3 text-[#E5322D]" />
                        KI-Risiko
                      </span>
                      <span className="text-sm font-black font-mono text-[#1C1917] dark:text-white">
                        {role.baseAutomationRisk}%
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/70 dark:border-stone-800">
                      <span className="text-[10px] font-bold text-stone-400 flex items-center gap-1">
                        <Shield className="w-3 h-3 text-emerald-600" />
                        Resilienz
                      </span>
                      <span className="text-sm font-black font-mono text-emerald-700 dark:text-emerald-400">
                        {resilience}/100
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-200/70 dark:border-stone-800 flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-stone-600 dark:text-stone-300 inline-flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                    {role.dachSalaryAiReady}
                  </span>
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/hub?role=${role.slug}`}
                      className="font-bold text-stone-500 hover:text-[#1C1917] dark:hover:text-white transition-colors"
                    >
                      90-Tage-Plan
                    </Link>
                    <Link
                      href={`/berufe/${role.slug}`}
                      className="font-extrabold text-[#E5322D] inline-flex items-center gap-1 hover:underline"
                    >
                      <span>Report</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <ViralShareBar
          url="https://karrierebuch.app/berufe"
          title="Ersetzt KI meinen Beruf? 2026 DACH Report"
          contextLabel="2026 KI-Berufe-Index"
          shareText="Spannendes Aufgaben-Röntgen für Berufe im KI-Zeitalter inkl. konkretem 90-Tage-Plan & DACH-Gehaltshebel:"
        />
      </main>
    </div>
  );
}
