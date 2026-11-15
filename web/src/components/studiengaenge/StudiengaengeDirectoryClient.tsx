"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  ArrowLeftRight,
  Filter,
  X,
  Zap,
  ArrowUpDown,
} from "lucide-react";

export interface ProgramDirectoryItem {
  slug: string;
  shortLabel: string;
  universityShort: string;
  degreeShort: string;
  badge: string;
  city: string;
  country: "DE" | "AT" | "CH";
  category:
    | "informatik"
    | "maschinenbau"
    | "elektrotechnik"
    | "wing_winfo"
    | "bau_umwelt"
    | "wirtschaft_recht"
    | "natur_gesundheit";
  degreeType: "B.Sc." | "M.Sc." | "B.Eng." | "M.Eng." | "BSc" | "B.A." | "M.A." | "LL.B." | "LL.M.";
  credits: number;
  semesters: number;
  modulesCount: number;
  highlightsDe: string;
}

interface Props {
  programs: ProgramDirectoryItem[];
}

type SortOption = "default" | "uni_asc" | "ects_asc" | "ects_desc" | "modules_desc";

const POPULAR_QUICK_TAGS = [
  "TUM",
  "RWTH",
  "ETH Zürich",
  "KIT",
  "TU Wien",
  "Uni Mannheim",
  "Informatik",
  "BWL",
  "Wirtschaftsrecht",
  "Psychologie",
  "Medizininformatik",
  "Maschinenbau",
];

const VALID_CATEGORIES = new Set([
  "informatik",
  "maschinenbau",
  "elektrotechnik",
  "wing_winfo",
  "bau_umwelt",
  "wirtschaft_recht",
  "natur_gesundheit",
]);

export function StudiengaengeDirectoryClient({ programs }: Props) {
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDegree, setSelectedDegree] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get("q");
    const catParam = params.get("category");
    const countryParam = params.get("country");
    const degreeParam = params.get("degree");
    if (qParam) setSearch(qParam);
    if (catParam && VALID_CATEGORIES.has(catParam)) setSelectedCategory(catParam);
    if (countryParam === "DE" || countryParam === "AT" || countryParam === "CH") {
      setSelectedCountry(countryParam);
    }
    if (degreeParam === "bachelor" || degreeParam === "master") {
      setSelectedDegree(degreeParam);
    }
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = programs.filter((p) => {
      // Country match
      if (selectedCountry !== "all" && p.country !== selectedCountry) {
        return false;
      }

      // Category match
      if (selectedCategory !== "all" && p.category !== selectedCategory) {
        return false;
      }

      // Degree match
      if (selectedDegree !== "all") {
        if (selectedDegree === "bachelor") {
          if (!["B.Sc.", "B.Eng.", "BSc", "B.A.", "LL.B."].includes(p.degreeType)) return false;
        } else if (selectedDegree === "master") {
          if (!["M.Sc.", "M.Eng.", "M.A.", "LL.M."].includes(p.degreeType)) return false;
        }
      }

      // Text query match
      if (!q) return true;

      return (
        p.shortLabel.toLowerCase().includes(q) ||
        p.universityShort.toLowerCase().includes(q) ||
        p.degreeShort.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.highlightsDe.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      );
    });

    if (sortBy === "uni_asc") {
      return [...list].sort((a, b) => a.universityShort.localeCompare(b.universityShort, "de"));
    }
    if (sortBy === "ects_asc") {
      return [...list].sort((a, b) => a.credits - b.credits);
    }
    if (sortBy === "ects_desc") {
      return [...list].sort((a, b) => b.credits - a.credits);
    }
    if (sortBy === "modules_desc") {
      return [...list].sort((a, b) => b.modulesCount - a.modulesCount);
    }
    return list;
  }, [programs, search, selectedCountry, selectedCategory, selectedDegree, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCountry("all");
    setSelectedCategory("all");
    setSelectedDegree("all");
    setSortBy("default");
  };

  const hasActiveFilters =
    search !== "" ||
    selectedCountry !== "all" ||
    selectedCategory !== "all" ||
    selectedDegree !== "all" ||
    sortBy !== "default";

  return (
    <div className="space-y-8">
      {/* Search & Filter Bar */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 shadow-sm space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Suche nach Studiengang, Hochschule oder Stadt (z.B. TUM, Robotik, ETH, Aachen, AI, Medizintechnik)..."
            className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-800 text-sm font-medium placeholder:text-stone-400 focus:outline-none focus:border-[#E5322D] focus:ring-1 focus:ring-[#E5322D] transition-all"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Popular Quick-Search Tags */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-extrabold uppercase text-stone-500 mr-1">
            Schnellfilter:
          </span>
          {POPULAR_QUICK_TAGS.map((tag) => {
            const isActive = search.trim().toLowerCase() === tag.toLowerCase();
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSearch(isActive ? "" : tag)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-stone-900 dark:bg-white text-white dark:text-stone-900 border-stone-900 dark:border-white"
                    : "bg-[#FAF9F5] dark:bg-[#22201E] text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:border-[#E5322D]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* Countries */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-extrabold uppercase text-stone-500 mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Land:
            </span>
            {[
              { key: "all", label: "Alle Länder" },
              { key: "DE", label: "🇩🇪 Deutschland" },
              { key: "AT", label: "🇦🇹 Österreich" },
              { key: "CH", label: "🇨🇭 Schweiz" },
            ].map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setSelectedCountry(c.key)}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  selectedCountry === c.key
                    ? "bg-[#E5322D] text-white shadow-xs"
                    : "bg-[#FAF9F5] dark:bg-[#22201E] text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-800"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Categories */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: "all", label: "Alle Fachbereiche" },
              { key: "informatik", label: "💻 Informatik & KI" },
              { key: "maschinenbau", label: "⚙️ Maschinenbau & Aero" },
              { key: "elektrotechnik", label: "⚡ Elektrotechnik" },
              { key: "wing_winfo", label: "📊 WING & Winfo" },
              { key: "bau_umwelt", label: "🏗️ Bau & Umwelt" },
              { key: "wirtschaft_recht", label: "💼 BWL, VWL, Finance & Recht" },
              { key: "natur_gesundheit", label: "🏛️ Arch., Psych. & Life Sci." },
            ].map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  selectedCategory === cat.key
                    ? "bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 shadow-xs"
                    : "bg-[#FAF9F5] dark:bg-[#22201E] text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Degree Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: "all", label: "Alle Abschlüsse" },
              { key: "bachelor", label: "Bachelor (B.Sc./B.Eng./B.A./LL.B.)" },
              { key: "master", label: "Master (M.Sc./M.Eng./M.A./LL.M.)" },
            ].map((d) => (
              <button
                key={d.key}
                type="button"
                onClick={() => setSelectedDegree(d.key)}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  selectedDegree === d.key
                    ? "bg-amber-500 text-white shadow-xs"
                    : "bg-[#FAF9F5] dark:bg-[#22201E] text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-800"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Status Bar & Sort Control */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100 dark:border-stone-800 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-bold text-stone-600 dark:text-stone-400">
              Zeige <strong className="text-stone-900 dark:text-stone-100">{filtered.length}</strong> von {programs.length} verifizierten Studiengängen
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[#E5322D] font-bold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" /> Filter zurücksetzen
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" />
            <label htmlFor="program-sort" className="text-[11px] font-bold text-stone-500">
              Sortierung:
            </label>
            <select
              id="program-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="text-xs font-bold px-2.5 py-1 rounded-xl bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-[#E5322D]"
            >
              <option value="default">Empfohlen (Standard)</option>
              <option value="uni_asc">Hochschule (A–Z)</option>
              <option value="ects_asc">ECTS aufsteigend</option>
              <option value="ects_desc">ECTS absteigend</option>
              <option value="modules_desc">Meiste Module</option>
            </select>
          </div>
        </div>
      </div>

      {/* Program Cards Grid */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-3">
          <p className="text-base font-extrabold text-stone-700 dark:text-stone-300">
            Keine Studiengänge für deine Suchkriterien gefunden.
          </p>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            Versuche einen anderen Suchbegriff oder setze die Filter zurück. Du kannst dein eigenes PDF-Modulhandbuch auch jederzeit direkt auf der Startseite hochladen.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-bold text-xs cursor-pointer"
          >
            Alle {programs.length} Studiengänge anzeigen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.slug}
              className="group p-5 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <Link href={`/studiengaenge/${item.slug}`} className="space-y-2 block">
                <div className="flex items-center justify-between gap-1 text-[10px] font-extrabold text-stone-500">
                  <span className="uppercase tracking-wider truncate">
                    {item.universityShort}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 font-mono text-[9px] shrink-0">
                    {item.country} • {item.city}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-black text-stone-900 dark:text-stone-100 group-hover:text-[#E5322D] transition-colors leading-snug">
                  {item.degreeShort}
                </h3>

                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
                  {item.highlightsDe}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#22201E] text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
                    {item.degreeType}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#22201E] text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
                    {item.credits} ECTS
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#22201E] text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
                    {item.semesters} Sem.
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#22201E] text-stone-500 border border-stone-200 dark:border-stone-700">
                    {item.modulesCount} Mod.
                  </span>
                </div>
              </Link>

              <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between gap-1.5 text-[11px] font-bold">
                <Link
                  href={`/studiengaenge/${item.slug}`}
                  className="text-[#E5322D] hover:underline inline-flex items-center gap-1"
                >
                  <span>Modulhandbuch</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <div className="flex items-center gap-1.5">
                  <Link
                    href={`/vergleich?a=${item.slug}`}
                    className="px-2 py-1 rounded-lg bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-700 hover:border-[#E5322D] text-stone-700 dark:text-stone-300 inline-flex items-center gap-1 transition-colors"
                  >
                    <ArrowLeftRight className="w-3 h-3" />
                    <span>Vergleich</span>
                  </Link>
                  <Link
                    href={`/?program=${item.slug}`}
                    className="px-2 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 hover:bg-[#E5322D] hover:text-white text-[#E5322D] inline-flex items-center gap-0.5 font-extrabold transition-colors"
                  >
                    <Zap className="w-3 h-3" />
                    <span>Planer</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
