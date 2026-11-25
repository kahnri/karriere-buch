import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AiCareerRole } from "@/data/ai_career_roles";

interface AiCareerBridgeSectionProps {
  contextTitle: string;
  roles: AiCareerRole[];
}

export function AiCareerBridgeSection({
  contextTitle,
  roles,
}: AiCareerBridgeSectionProps) {
  if (!roles || roles.length === 0) return null;

  return (
    <section className="rounded-2xl bg-[#FAF9F6] dark:bg-[#171715] border border-stone-200 dark:border-stone-800 p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-stone-200 dark:border-stone-800 pb-5">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#D92D20]">
            Karriere-Röntgen & DACH-Gehalt 2026
          </span>
          <h2 className="font-serif text-xl sm:text-2xl text-[#141413] dark:text-white tracking-tight">
            Berufseinstieg nach {contextTitle}: Welche Aufgaben übernimmt KI?
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
            Vergleiche reale Wochenaufgaben, Automatisierungs-Anteil, AI-Ready Gehaltsspannen und den
            konkreten 90-Tage-Praxisplan für deinen Berufseinstieg oder Werkstudenten-Job.
          </p>
        </div>

        <Link
          href="/berufe"
          className="shrink-0 font-mono text-xs text-[#141413] dark:text-stone-200 underline underline-offset-4 hover:text-[#D92D20]"
        >
          Alle DACH-Berufe ansehen →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {roles.map((role) => {
          const resilience = Math.max(5, 100 - role.baseAutomationRisk);
          return (
            <div
              key={role.slug}
              className="bg-white dark:bg-[#10100F] border border-stone-200 dark:border-stone-800 hover:border-[#141413] dark:hover:border-stone-500 rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-stone-500">
                  <span>{role.badge}</span>
                  <span>Resilienz {resilience}/100</span>
                </div>

                <Link
                  href={`/berufe/${role.slug}`}
                  className="block font-serif text-lg text-[#141413] dark:text-white hover:text-[#D92D20] transition-colors leading-snug"
                >
                  {role.title.de}
                </Link>

                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
                  {role.shortSummary.de}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-stone-200 dark:border-stone-800">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase text-stone-400">
                    AI-Ready DACH
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#141413] dark:text-white">
                    {role.dachSalaryAiReady}{" "}
                    <span className="text-[#D92D20] text-xs">({role.salaryUpliftPct})</span>
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                  <Link
                    href={`/berufe/${role.slug}`}
                    className="text-stone-600 dark:text-stone-400 hover:text-[#141413] dark:hover:text-white"
                  >
                    Aufgaben-Report
                  </Link>
                  <Link
                    href={`/hub?role=${role.slug}`}
                    className="font-medium text-[#D92D20] inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Stellen-Match & Plan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-600 dark:text-stone-400">
        <span>
          Bewirbst du dich gerade auf ein Praktikum, eine Werkstudentenstelle oder den Berufseinstieg?
        </span>
        <Link
          href={`/hub?role=${roles[0].slug}&tab=matcher`}
          className="inline-flex items-center gap-1.5 font-medium text-[#141413] dark:text-white underline underline-offset-4 hover:text-[#D92D20]"
        >
          <span>Eigene Stellenanzeige & Lebenslauf im KI-Matcher prüfen →</span>
        </Link>
      </div>
    </section>
  );
}
