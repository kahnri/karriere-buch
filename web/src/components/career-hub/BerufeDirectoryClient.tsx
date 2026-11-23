"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  AI_ROLE_CATEGORIES,
  AiCareerRole,
  RoleCategoryId,
} from "@/data/ai_career_roles";

interface BerufeDirectoryClientProps {
  roles: AiCareerRole[];
}

type SortKey = "default" | "risk_desc" | "resilience_desc";

export function BerufeDirectoryClient({ roles }: BerufeDirectoryClientProps) {
  const [category, setCategory] = useState<RoleCategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("default");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = roles.filter((r) => {
      if (category !== "all" && r.category !== category) return false;
      if (!q) return true;
      const hay = `${r.title.de} ${r.title.en} ${r.shortSummary.de} ${r.badge} ${r.slug}`.toLowerCase();
      return hay.includes(q);
    });

    if (sortBy === "risk_desc") {
      return [...list].sort((a, b) => b.baseAutomationRisk - a.baseAutomationRisk);
    }
    if (sortBy === "resilience_desc") {
      return [...list].sort((a, b) => a.baseAutomationRisk - b.baseAutomationRisk);
    }
    return list;
  }, [roles, category, query, sortBy]);

  return (
    <section className="space-y-6">
      {/* Quiet Editorial Controls: Search + Category Underline Tabs + Sort */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Beruf oder Fachrichtung filtern (z. B. Arzt, SAP, Bau, Text)..."
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 text-sm text-[#141413] dark:text-white placeholder:text-stone-400 focus:outline-none focus:border-[#141413]"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-stone-400 font-mono">Sortierung:</span>
            <select
              aria-label="Sortierung"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="h-9 px-2.5 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 text-xs font-medium text-[#141413] dark:text-white cursor-pointer focus:outline-none focus:border-[#141413]"
            >
              <option value="default">Empfohlen ({filtered.length})</option>
              <option value="risk_desc">Höchstes KI-Risiko zuerst</option>
              <option value="resilience_desc">Höchste Resilienz zuerst</option>
            </select>
          </div>
        </div>

        {/* Clean Category Underline Tabs */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-stone-200 dark:border-stone-800 text-xs">
          {AI_ROLE_CATEGORIES.map((cat) => {
            const count =
              cat.id === "all"
                ? roles.length
                : roles.filter((r) => r.category === cat.id).length;
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`pb-2.5 -mb-px border-b-2 transition-colors cursor-pointer ${
                  active
                    ? "border-[#141413] dark:border-white text-[#141413] dark:text-white font-semibold"
                    : "border-transparent text-stone-500 hover:text-[#141413] dark:hover:text-white"
                }`}
              >
                {cat.label.de}{" "}
                <span className="font-mono text-[11px] text-stone-400">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Crisp Financial-Times Style Role Index Table */}
      <div className="border-y border-stone-200 dark:border-stone-800 divide-y divide-stone-200 dark:divide-stone-800">
        <div className="hidden md:grid md:grid-cols-12 py-3 text-[11px] font-mono uppercase tracking-wider text-stone-400">
          <span className="col-span-5">Beruf</span>
          <span className="col-span-2">Bereich</span>
          <span className="col-span-2 text-right">KI-Anteil</span>
          <span className="col-span-2 text-right">AI-Ready Gehalt</span>
          <span className="col-span-1" />
        </div>

        {filtered.length === 0 ? (
          <div className="py-10 text-center text-sm text-stone-500">
            Keine passenden Berufe für „{query}“.{" "}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              className="text-[#D92D20] underline underline-offset-4 ml-1 cursor-pointer"
            >
              Filter zurücksetzen
            </button>
          </div>
        ) : (
          filtered.map((role) => (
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
          ))
        )}
      </div>
    </section>
  );
}
