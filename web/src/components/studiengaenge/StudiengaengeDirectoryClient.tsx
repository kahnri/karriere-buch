"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  GraduationCap,
  ArrowRight,
  Sparkles,
  MapPin,
  Layers,
  Filter,
  CheckCircle2,
  X,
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

export function StudiengaengeDirectoryClient({ programs }: Props) {
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDegree, setSelectedDegree] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return programs.filter((p) => {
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
  }, [programs, search, selectedCountry, selectedCategory, selectedDegree]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCountry("all");
    setSelectedCategory("all");
    setSelectedDegree("all");
  };

  const hasActiveFilters =
    search !== "" ||
    selectedCountry !== "all" ||
    selectedCategory !== "all" ||
    selectedDegree !== "all";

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
              onClick={() => setSearch("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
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
              { key: "wirtschaft_recht", label: "💼 BWL, VWL & Finance" },
              { key: "natur_gesundheit", label: "🏛️ Architektur & Psychologie" },
            ].map((cat) => (
              <button
                key={cat.key}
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
              { key: "bachelor", label: "Bachelor (B.Sc./B.Eng.)" },
              { key: "master", label: "Master (M.Sc./M.Eng.)" },
            ].map((d) => (
              <button
                key={d.key}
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

        {/* Status Bar */}
        <div className="flex items-center justify-between pt-2 border-t border-stone-100 dark:border-stone-800 text-xs">
          <span className="font-bold text-stone-600 dark:text-stone-400">
            Zeige <strong className="text-stone-900 dark:text-stone-100">{filtered.length}</strong> von {programs.length} verifizierten Studiengängen
          </span>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-[#E5322D] font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Filter zurücksetzen
            </button>
          )}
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
            onClick={clearFilters}
            className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-bold text-xs"
          >
            Alle {programs.length} Studiengänge anzeigen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <Link
              key={item.slug}
              href={`/studiengaenge/${item.slug}`}
              className="group p-5 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-1 text-[10px] font-extrabold text-stone-500">
                  <span className="uppercase tracking-wider truncate">
                    {item.universityShort}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 font-mono text-[9px]">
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
                </div>
              </div>

              <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs font-bold">
                <span className="text-stone-500 text-[11px] font-mono">
                  {item.modulesCount} Module
                </span>
                <span className="text-[#E5322D] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  Modulhandbuch <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
