"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Filter,
  MapPin,
  Search,
  X,
} from "lucide-react";

export interface UniversityDirectoryItem {
  slug: string;
  university: string;
  shortUni: string;
  city: string;
  country: "DE" | "AT" | "CH";
  program: string;
  heroSubtitle: string;
  degrees: string[];
  matchedPrograms: Array<{
    slug: string;
    degreeShort: string;
    credits: number;
  }>;
}

interface Props {
  universities: UniversityDirectoryItem[];
}

const CITY_QUICK_FILTERS = [
  "München",
  "Berlin",
  "Aachen",
  "Zürich",
  "Wien",
  "Karlsruhe",
  "Dortmund",
  "Frankfurt",
  "Mannheim",
  "Stuttgart",
  "Münster",
  "Köln",
];

export function HochschulenDirectoryClient({ universities }: Props) {
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<"all" | "DE" | "AT" | "CH">("all");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get("q");
    const countryParam = params.get("country");
    if (qParam) setSearch(qParam);
    if (countryParam === "DE" || countryParam === "AT" || countryParam === "CH") {
      setSelectedCountry(countryParam);
    }
  }, []);

  const countryCounts = useMemo(
    () => ({
      all: universities.length,
      DE: universities.filter((u) => u.country === "DE").length,
      AT: universities.filter((u) => u.country === "AT").length,
      CH: universities.filter((u) => u.country === "CH").length,
    }),
    [universities]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return universities.filter((u) => {
      if (selectedCountry !== "all" && u.country !== selectedCountry) {
        return false;
      }
      if (!q) return true;
      const haystack = `${u.university} ${u.shortUni} ${u.city} ${u.program} ${u.heroSubtitle} ${u.degrees.join(" ")} ${u.matchedPrograms.map((m) => m.degreeShort).join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [universities, search, selectedCountry]);

  const hasActiveFilters = search.trim().length > 0 || selectedCountry !== "all";

  return (
    <div className="space-y-6">
      {/* Search & Filter Panel */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Suche nach Hochschule, Stadt oder Schwerpunkt, z. B. TUM, Mannheim, Zürich, Wien, BWL, Informatik..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-800 text-sm font-medium placeholder:text-stone-400 focus:outline-none focus:border-[#E5322D] focus:ring-1 focus:ring-[#E5322D] transition-all"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Suche löschen"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <span className="text-[11px] font-extrabold uppercase text-stone-500 mr-1 hidden lg:inline-flex items-center gap-1">
              <Filter className="w-3 h-3" /> Region:
            </span>
            {(
              [
                { key: "all" as const, label: `Alle (${countryCounts.all})` },
                { key: "DE" as const, label: `🇩🇪 Deutschland (${countryCounts.DE})` },
                { key: "AT" as const, label: `🇦🇹 Österreich (${countryCounts.AT})` },
                { key: "CH" as const, label: `🇨🇭 Schweiz (${countryCounts.CH})` },
              ] as const
            ).map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setSelectedCountry(c.key)}
                className={`text-xs font-bold px-3 py-2 rounded-xl transition-all cursor-pointer ${
                  selectedCountry === c.key
                    ? "bg-[#E5322D] text-white shadow-xs"
                    : "bg-[#FAF9F5] dark:bg-[#22201E] text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-800"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Popular City Quick-Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 mr-1">
            Städte &amp; Hubs:
          </span>
          {CITY_QUICK_FILTERS.map((city) => {
            const active = search.trim().toLowerCase() === city.toLowerCase();
            return (
              <button
                key={city}
                type="button"
                onClick={() => setSearch(active ? "" : city)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? "bg-stone-900 dark:bg-white text-white dark:text-stone-900 border-stone-900 dark:border-white"
                    : "bg-[#FAF9F5] dark:bg-[#22201E] text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:border-[#E5322D]"
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-stone-100 dark:border-stone-800 text-xs">
          <span className="font-bold text-stone-600 dark:text-stone-400">
            Zeige <strong className="text-stone-900 dark:text-stone-100">{filtered.length}</strong> von{" "}
            {universities.length} Hochschul-Guides
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCountry("all");
              }}
              className="text-[#E5322D] font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Filter zurücksetzen
            </button>
          )}
        </div>
      </div>

      {/* Universities Grid */}
      {filtered.length === 0 ? (
        <div className="p-10 text-center rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-3">
          <p className="text-sm font-extrabold text-stone-700 dark:text-stone-300">
            Keine Hochschule für &ldquo;{search}&rdquo; gefunden.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCountry("all");
            }}
            className="px-4 py-2 rounded-xl bg-[#E5322D] text-white font-bold text-xs cursor-pointer"
          >
            Alle {universities.length} Hochschulen anzeigen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((uni) => (
            <Link
              key={uni.slug}
              href={`/hochschulen/${uni.slug}`}
              className="group flex flex-col justify-between p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] dark:hover:border-[#E5322D] shadow-xs hover:shadow-xl transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                    {uni.shortUni}
                  </span>
                  <span className="text-[11px] text-stone-500 dark:text-stone-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {uni.country} • {uni.city}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-extrabold tracking-tight group-hover:text-[#E5322D] transition-colors">
                    {uni.university}
                  </h2>
                  <p className="text-sm font-bold text-stone-700 dark:text-stone-300 mt-0.5">
                    {uni.program}
                  </p>
                </div>

                {uni.matchedPrograms.length > 0 && (
                  <div className="p-2.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/50 space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{uni.matchedPrograms.length} Live-Planer (0 Sek. Direktstart)</span>
                    </div>
                    <p className="text-[11px] font-bold text-stone-700 dark:text-stone-300 leading-snug line-clamp-2">
                      {uni.matchedPrograms
                        .map((m) => `${m.degreeShort} (${m.credits} LP)`)
                        .join(" • ")}
                    </p>
                  </div>
                )}

                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-3 leading-relaxed">
                  {uni.heroSubtitle}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {uni.degrees.map((d) => (
                    <span
                      key={d}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#242220] border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-xs font-extrabold text-[#E5322D]">
                <span>Studienplan &amp; Module ansehen</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
