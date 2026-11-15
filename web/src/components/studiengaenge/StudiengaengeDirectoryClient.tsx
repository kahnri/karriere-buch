"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  ArrowLeftRight,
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
      if (selectedCountry !== "all" && p.country !== selectedCountry) {
        return false;
      }

      if (selectedCategory !== "all" && p.category !== selectedCategory) {
        return false;
      }

      if (selectedDegree !== "all") {
        if (selectedDegree === "bachelor") {
          if (!["B.Sc.", "B.Eng.", "BSc", "B.A.", "LL.B."].includes(p.degreeType)) return false;
        } else if (selectedDegree === "master") {
          if (!["M.Sc.", "M.Eng.", "M.A.", "LL.M."].includes(p.degreeType)) return false;
        }
      }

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
      {/* Clean 2-Row Studio Filter Bar */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 shadow-xs space-y-3.5">
        {/* Row 1: Search Input + Country Switch + Degree Switch + Sort Select */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Suche nach Studiengang, Hochschule oder Stadt (z.B. TUM, RWTH, ETH, BWL)..."
              className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#121211] border border-stone-200/80 dark:border-stone-800 text-xs sm:text-sm font-medium placeholder:text-stone-400 focus:outline-none focus:border-[#E5322D] transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Suche leeren"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Country Segmented Switch */}
            <div className="flex items-center gap-0.5 bg-[#FAF9F5] dark:bg-[#121211] p-1 rounded-xl border border-stone-200/80 dark:border-stone-800">
              {[
                { key: "all", label: "Alle" },
                { key: "DE", label: "DE" },
                { key: "AT", label: "AT" },
                { key: "CH", label: "CH" },
              ].map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setSelectedCountry(c.key)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCountry === c.key
                      ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917]"
                      : "text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {/* Degree Segmented Switch */}
            <div className="flex items-center gap-0.5 bg-[#FAF9F5] dark:bg-[#121211] p-1 rounded-xl border border-stone-200/80 dark:border-stone-800">
              {[
                { key: "all", label: "Alle" },
                { key: "bachelor", label: "Bachelor" },
                { key: "master", label: "Master" },
              ].map((d) => (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setSelectedDegree(d.key)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    selectedDegree === d.key
                      ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917]"
                      : "text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            {/* Sort Select */}
            <div className="flex items-center gap-1.5 bg-[#FAF9F5] dark:bg-[#121211] px-2.5 py-1.5 rounded-xl border border-stone-200/80 dark:border-stone-800">
              <ArrowUpDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <select
                id="program-sort"
                aria-label="Sortierung"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="text-xs font-semibold bg-transparent text-stone-700 dark:text-stone-200 focus:outline-none cursor-pointer"
              >
                <option value="default" className="bg-white dark:bg-[#181816]">Empfohlen</option>
                <option value="uni_asc" className="bg-white dark:bg-[#181816]">Hochschule (A–Z)</option>
                <option value="ects_asc" className="bg-white dark:bg-[#181816]">ECTS aufsteigend</option>
                <option value="ects_desc" className="bg-white dark:bg-[#181816]">ECTS absteigend</option>
                <option value="modules_desc" className="bg-white dark:bg-[#181816]">Meiste Module</option>
              </select>
            </div>
          </div>
        </div>

        {/* Row 2: Emoji-Free Category Pills + Result Count & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: "all", label: "Alle Fachbereiche" },
              { key: "informatik", label: "Informatik & KI" },
              { key: "maschinenbau", label: "Maschinenbau" },
              { key: "elektrotechnik", label: "Elektrotechnik" },
              { key: "wing_winfo", label: "WING & WInfo" },
              { key: "bau_umwelt", label: "Bau & Umwelt" },
              { key: "wirtschaft_recht", label: "Wirtschaft & Recht" },
              { key: "natur_gesundheit", label: "Natur & Gesundheit" },
            ].map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`text-xs font-semibold px-3 py-1 rounded-full transition-colors cursor-pointer border ${
                  selectedCategory === cat.key
                    ? "bg-[#E5322D] text-white border-[#E5322D]"
                    : "bg-[#FAF9F5] dark:bg-[#121211] text-stone-600 dark:text-stone-300 border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs shrink-0">
            <span className="font-mono text-stone-500 dark:text-stone-400">
              <strong className="text-[#1C1917] dark:text-stone-100">{filtered.length}</strong> / {programs.length}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[#E5322D] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" /> Zurücksetzen
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Program Cards Grid */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 space-y-3">
          <p className="text-base font-bold text-stone-700 dark:text-stone-300">
            Keine Studiengänge für deine Suchkriterien gefunden.
          </p>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            Versuche einen anderen Suchbegriff oder setze die Filter zurück. Du kannst dein eigenes PDF-Modulhandbuch auch jederzeit direkt auf der Startseite hochladen.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="px-4 py-2 rounded-full bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] font-bold text-xs cursor-pointer"
          >
            Alle {programs.length} Studiengänge anzeigen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.slug}
              className="group p-5 rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 hover:shadow-md transition-all flex flex-col justify-between gap-3.5"
            >
              <Link href={`/studiengaenge/${item.slug}`} className="space-y-2 block">
                <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-stone-500">
                  <span className="truncate">{item.universityShort}</span>
                  <span className="px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 font-mono text-[10px] shrink-0">
                    {item.country} · {item.city}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-[#1C1917] dark:text-stone-100 group-hover:text-[#E5322D] transition-colors leading-snug">
                  {item.degreeShort}
                </h3>

                <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-2 leading-relaxed">
                  {item.highlightsDe}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#FAF9F5] dark:bg-[#121211] text-stone-600 dark:text-stone-300 border border-stone-200/80 dark:border-stone-800">
                    {item.degreeType}
                  </span>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#FAF9F5] dark:bg-[#121211] text-stone-600 dark:text-stone-300 border border-stone-200/80 dark:border-stone-800">
                    {item.credits} ECTS
                  </span>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#FAF9F5] dark:bg-[#121211] text-stone-600 dark:text-stone-300 border border-stone-200/80 dark:border-stone-800">
                    {item.semesters} Sem.
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF9F5] dark:bg-[#121211] text-stone-500 border border-stone-200/80 dark:border-stone-800">
                    {item.modulesCount} Mod.
                  </span>
                </div>
              </Link>

              <div className="pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between gap-1.5 text-[11px] font-semibold">
                <Link
                  href={`/studiengaenge/${item.slug}`}
                  className="text-stone-600 dark:text-stone-300 hover:text-[#E5322D] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Modulhandbuch</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <div className="flex items-center gap-1.5">
                  <Link
                    href={`/vergleich?a=${item.slug}`}
                    className="px-2.5 py-1 rounded-lg bg-[#FAF9F5] dark:bg-[#121211] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 text-stone-600 dark:text-stone-300 inline-flex items-center gap-1 transition-colors"
                  >
                    <ArrowLeftRight className="w-3 h-3" />
                    <span>Vergleich</span>
                  </Link>
                  <Link
                    href={`/?program=${item.slug}`}
                    className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-800/60 hover:bg-[#E5322D] hover:text-white text-[#E5322D] inline-flex items-center gap-1 font-bold transition-colors"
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
