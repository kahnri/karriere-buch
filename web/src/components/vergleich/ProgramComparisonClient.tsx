"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeftRight,
  Search,
  Sparkles,
  ArrowRight,
  Zap,
  Share2,
  Check,
  GraduationCap,
  AlertTriangle,
  Briefcase,
  BookOpen,
  Layers,
  MapPin,
  Plus,
  X,
  Compass,
} from "lucide-react";

export interface ComparisonProgramItem {
  slug: string;
  shortLabel: string;
  universityShort: string;
  degreeShort: string;
  badge: string;
  city: string;
  country: "DE" | "AT" | "CH";
  category: string;
  degreeType: string;
  credits: number;
  semesters: number;
  poVersion: string;
  modulesCount: number;
  mandatoryModulesCount: number;
  electiveModulesCount: number;
  mandatoryEcts: number;
  electiveEcts: number;
  ectsPerSemester: number;
  thesisEcts: number;
  hasInternship: boolean;
  bottleneckCount: number;
  orientationRule: string;
  sampleCoreModules: string[];
  topCareerTitle: string;
  salaryRange: string;
  highlightsDe: string;
}

interface PresetComparison {
  id: string;
  label: string;
  badge: string;
  slugs: string[];
}

const PRESET_COMPARISONS: PresetComparison[] = [
  {
    id: "inf-tu9",
    label: "TUM vs. RWTH vs. KIT — B.Sc. Informatik",
    badge: "Informatik Top-3",
    slugs: ["tum-inf-bsc", "rwth-inf-bsc", "kit-inf-bsc"],
  },
  {
    id: "mb-dach",
    label: "ETH Zürich vs. TUM vs. RWTH — Maschinenbau",
    badge: "DACH Maschinenbau",
    slugs: ["eth-mavt-bsc", "tum-mw-bsc", "rwth-mb-bsc"],
  },
  {
    id: "bwl-dach",
    label: "Uni Mannheim vs. WU Wien vs. HSG — BWL",
    badge: "BWL & Finance",
    slugs: ["uni-mannheim-bwl-bsc", "wu-wien-wiso-bsc", "hsg-st-gallen-bwl-bsc"],
  },
  {
    id: "uni-vs-fh",
    label: "Uni (TUM 180 ECTS) vs. FH (HM 210 ECTS) — Info",
    badge: "Uni vs. FH Praxis",
    slugs: ["tum-inf-bsc", "hm-inf-bsc"],
  },
  {
    id: "wing-tu9",
    label: "RWTH vs. KIT vs. TU Berlin — WIng",
    badge: "Wirtschaftsingenieur",
    slugs: ["rwth-wing-bsc", "kit-wing-bsc", "tu-berlin-wing-bsc"],
  },
  {
    id: "psych-dach",
    label: "LMU München vs. Uni Wien vs. UZH — Psychologie",
    badge: "Psychologie DACH",
    slugs: [
      "lmu-muenchen-psychologie-bsc",
      "uni-wien-psychologie-bsc",
      "uzh-zuerich-psychologie-bsc",
    ],
  },
];

interface SelectorSlotProps {
  slotIndex: number;
  selectedProgram: ComparisonProgramItem | null;
  programs: ComparisonProgramItem[];
  onSelect: (slug: string) => void;
  onRemove?: () => void;
}

function ProgramSelectorSlot({
  slotIndex,
  selectedProgram,
  programs,
  onSelect,
  onRemove,
}: SelectorSlotProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return programs.slice(0, 40);
    return programs
      .filter(
        (p) =>
          p.shortLabel.toLowerCase().includes(q) ||
          p.universityShort.toLowerCase().includes(q) ||
          p.degreeShort.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q)
      )
      .slice(0, 40);
  }, [programs, query]);

  return (
    <div className="relative p-4 rounded-2xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-2.5 shadow-2xs">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-black uppercase tracking-wider text-stone-500">
          Studiengang {slotIndex + 1}
        </span>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-[11px] font-bold text-stone-400 hover:text-[#E5322D] flex items-center gap-0.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" /> Entfernen
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-700 hover:border-[#E5322D] transition-colors cursor-pointer"
      >
        {selectedProgram ? (
          <div>
            <div className="text-[10px] font-extrabold text-[#E5322D] uppercase">
              {selectedProgram.universityShort} • {selectedProgram.country}
            </div>
            <div className="text-sm font-black text-stone-900 dark:text-stone-100 truncate">
              {selectedProgram.degreeShort}
            </div>
            <div className="text-[11px] text-stone-500 font-mono">
              {selectedProgram.credits} ECTS • {selectedProgram.semesters} Sem.
            </div>
          </div>
        ) : (
          <span className="text-xs font-bold text-stone-500">
            + Studiengang auswählen...
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-700 shadow-2xl p-3 space-y-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Suchen (z.B. TUM, RWTH, BWL, Wien)..."
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-700 text-xs focus:outline-none focus:border-[#E5322D]"
            />
          </div>
          <div className="max-h-60 overflow-y-auto space-y-1">
            {filtered.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => {
                  onSelect(p.slug);
                  setIsOpen(false);
                  setQuery("");
                }}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#FAF9F5] dark:hover:bg-[#252320] transition-colors flex items-center justify-between gap-2 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-stone-900 dark:text-stone-100 truncate">
                    {p.shortLabel}
                  </div>
                  <div className="text-[10px] text-stone-500 truncate">
                    {p.city} • {p.credits} ECTS • {p.modulesCount} Module
                  </div>
                </div>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 shrink-0">
                  {p.degreeType}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-full py-1.5 text-[11px] font-bold text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer"
          >
            Schließen
          </button>
        </div>
      )}
    </div>
  );
}

export function ProgramComparisonClient({
  programs,
}: {
  programs: ComparisonProgramItem[];
}) {
  const searchParams = useSearchParams();
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "tum-inf-bsc",
    "rwth-inf-bsc",
    "kit-inf-bsc",
  ]);
  const [copiedShare, setCopiedShare] = useState(false);

  const programsMap = useMemo(() => {
    const map = new Map<string, ComparisonProgramItem>();
    for (const p of programs) map.set(p.slug, p);
    return map;
  }, [programs]);

  useEffect(() => {
    const a = searchParams.get("a");
    const b = searchParams.get("b");
    const c = searchParams.get("c");
    const next: string[] = [];
    if (a && programsMap.has(a)) next.push(a);
    if (b && programsMap.has(b)) next.push(b);
    if (c && programsMap.has(c)) next.push(c);
    if (next.length >= 2) {
      setSelectedSlugs(next);
    } else if (next.length === 1) {
      const first = programsMap.get(next[0])!;
      const partner = programs.find(
        (p) => p.slug !== first.slug && p.category === first.category
      );
      setSelectedSlugs(partner ? [first.slug, partner.slug] : [first.slug, "tum-inf-bsc"]);
    }
  }, [searchParams, programsMap, programs]);

  const selectedPrograms = useMemo(
    () =>
      selectedSlugs
        .map((slug) => programsMap.get(slug))
        .filter((p): p is ComparisonProgramItem => Boolean(p)),
    [selectedSlugs, programsMap]
  );

  const handleSelectSlot = (idx: number, slug: string) => {
    setSelectedSlugs((prev) => {
      const copy = [...prev];
      copy[idx] = slug;
      return copy;
    });
  };

  const handleAddThirdSlot = () => {
    if (selectedSlugs.length >= 3) return;
    const baseCat = selectedPrograms[0]?.category;
    const candidate =
      programs.find(
        (p) => !selectedSlugs.includes(p.slug) && p.category === baseCat
      ) || programs.find((p) => !selectedSlugs.includes(p.slug));
    if (candidate) {
      setSelectedSlugs((prev) => [...prev, candidate.slug]);
    }
  };

  const handleRemoveSlot = (idx: number) => {
    if (selectedSlugs.length <= 2) return;
    setSelectedSlugs((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleCopyShareLink = async () => {
    const params = new URLSearchParams();
    if (selectedSlugs[0]) params.set("a", selectedSlugs[0]);
    if (selectedSlugs[1]) params.set("b", selectedSlugs[1]);
    if (selectedSlugs[2]) params.set("c", selectedSlugs[2]);
    const url = `https://karrierebuch.app/vergleich?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const countryLabel = (c: "DE" | "AT" | "CH") =>
    c === "DE" ? "🇩🇪 Deutschland" : c === "AT" ? "🇦🇹 Österreich" : "🇨🇭 Schweiz";

  return (
    <div className="space-y-8">
      {/* Quick Presets */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-stone-500">
            <Sparkles className="w-3.5 h-3.5 text-[#E5322D]" />
            <span>Beliebte DACH-Vergleiche (1-Klick Preset)</span>
          </div>
          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] text-xs font-bold cursor-pointer transition-colors"
          >
            {copiedShare ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600">Vergleichs-Link kopiert!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#E5322D]" />
                <span>Vergleichs-Link teilen</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESET_COMPARISONS.map((preset) => {
            const isActive =
              preset.slugs.length === selectedSlugs.length &&
              preset.slugs.every((s, idx) => s === selectedSlugs[idx]);
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelectedSlugs(preset.slugs)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer border text-left ${
                  isActive
                    ? "bg-[#E5322D] text-white border-[#E5322D] shadow-sm"
                    : "bg-white dark:bg-[#1A1917] text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-800 hover:border-[#E5322D]"
                }`}
              >
                <span className="block text-[9px] uppercase opacity-75">
                  {preset.badge}
                </span>
                <span>{preset.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selector Row (2 or 3 Slots) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {selectedSlugs.map((slug, idx) => (
          <ProgramSelectorSlot
            key={`slot-${idx}`}
            slotIndex={idx}
            selectedProgram={programsMap.get(slug) || null}
            programs={programs}
            onSelect={(newSlug) => handleSelectSlot(idx, newSlug)}
            onRemove={selectedSlugs.length > 2 ? () => handleRemoveSlot(idx) : undefined}
          />
        ))}

        {selectedSlugs.length < 3 && (
          <button
            type="button"
            onClick={handleAddThirdSlot}
            className="p-4 rounded-2xl border-2 border-dashed border-stone-300 dark:border-stone-700 hover:border-[#E5322D] flex flex-col items-center justify-center gap-1.5 text-xs font-extrabold text-stone-500 hover:text-[#E5322D] transition-colors cursor-pointer min-h-[104px]"
          >
            <Plus className="w-5 h-5" />
            <span>3. Studiengang zum Vergleich hinzufügen</span>
          </button>
        )}
      </div>

      {/* Side-by-Side Comparison Matrix */}
      <div className="rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-[#FAF9F5] dark:bg-[#22201E] border-b border-stone-200 dark:border-stone-800">
                <th className="p-5 w-56 text-xs font-black uppercase tracking-wider text-stone-500 align-bottom">
                  <div className="flex items-center gap-1.5">
                    <ArrowLeftRight className="w-4 h-4 text-[#E5322D]" />
                    <span>Kriterium</span>
                  </div>
                </th>
                {selectedPrograms.map((p, idx) => (
                  <th key={`${p.slug}-${idx}`} className="p-5 align-top border-l border-stone-200/70 dark:border-stone-800">
                    <div className="space-y-1.5">
                      <span className="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/50 text-[#E5322D] border border-rose-200/70 dark:border-rose-800/50">
                        {p.universityShort}
                      </span>
                      <h2 className="text-base font-black text-stone-900 dark:text-stone-100 leading-snug">
                        {p.degreeShort}
                      </h2>
                      <p className="text-[11px] font-medium text-stone-500">
                        {p.badge}
                      </p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-stone-200/70 dark:divide-stone-800 text-xs sm:text-sm">
              {/* Row: Standort & Land */}
              <tr>
                <td className="p-4 font-bold text-stone-600 dark:text-stone-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Standort & Land
                  </span>
                </td>
                {selectedPrograms.map((p, idx) => (
                  <td key={idx} className="p-4 border-l border-stone-200/70 dark:border-stone-800 font-semibold">
                    {p.city} ({countryLabel(p.country)})
                  </td>
                ))}
              </tr>

              {/* Row: Abschluss & ECTS */}
              <tr className="bg-[#FAF9F5]/50 dark:bg-[#1E1C1A]/50">
                <td className="p-4 font-bold text-stone-600 dark:text-stone-400">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" /> Umfang & Dauer
                  </span>
                </td>
                {selectedPrograms.map((p, idx) => (
                  <td key={idx} className="p-4 border-l border-stone-200/70 dark:border-stone-800">
                    <span className="font-black text-stone-900 dark:text-white">
                      {p.credits} ECTS
                    </span>{" "}
                    <span className="text-stone-500">
                      ({p.semesters} Semester • ~{p.ectsPerSemester} LP/Sem.)
                    </span>
                  </td>
                ))}
              </tr>

              {/* Row: Pflicht vs. Wahlmodule */}
              <tr>
                <td className="p-4 font-bold text-stone-600 dark:text-stone-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" /> Modulstruktur
                  </span>
                </td>
                {selectedPrograms.map((p, idx) => (
                  <td key={idx} className="p-4 border-l border-stone-200/70 dark:border-stone-800 space-y-1">
                    <div className="font-bold">
                      {p.modulesCount} Module gesamt
                    </div>
                    <div className="text-xs text-stone-500">
                      {p.mandatoryModulesCount} Pflicht ({p.mandatoryEcts} ECTS) •{" "}
                      {p.electiveModulesCount} Wahl ({p.electiveEcts} ECTS)
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row: Praxissemester & Thesis */}
              <tr className="bg-[#FAF9F5]/50 dark:bg-[#1E1C1A]/50">
                <td className="p-4 font-bold text-stone-600 dark:text-stone-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" /> Praxis & Abschlussarbeit
                  </span>
                </td>
                {selectedPrograms.map((p, idx) => (
                  <td key={idx} className="p-4 border-l border-stone-200/70 dark:border-stone-800 space-y-1">
                    <div>
                      {p.hasInternship ? (
                        <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold">
                          Pflicht-Praxisphase integriert
                        </span>
                      ) : (
                        <span className="text-xs text-stone-500">
                          Forschungs- / Theorie-Fokus (freiwilliges Praktikum)
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                      Thesis-Gewicht: {p.thesisEcts} ECTS
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row: Siebklausuren & Prüfungsordnung */}
              <tr>
                <td className="p-4 font-bold text-stone-600 dark:text-stone-400">
                  <span className="inline-flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> Hürden & Engpässe
                  </span>
                </td>
                {selectedPrograms.map((p, idx) => (
                  <td key={idx} className="p-4 border-l border-stone-200/70 dark:border-stone-800 space-y-1">
                    <div className="font-bold text-amber-700 dark:text-amber-400 text-xs">
                      {p.orientationRule}
                    </div>
                    <div className="text-xs text-stone-500">
                      {p.bottleneckCount} kritische Engpass-/Kettenmodule (PO {p.poVersion})
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row: Beispiel-Kernmodule */}
              <tr className="bg-[#FAF9F5]/50 dark:bg-[#1E1C1A]/50">
                <td className="p-4 font-bold text-stone-600 dark:text-stone-400 align-top">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Typische Kernmodule
                  </span>
                </td>
                {selectedPrograms.map((p, idx) => (
                  <td key={idx} className="p-4 border-l border-stone-200/70 dark:border-stone-800 align-top">
                    <ul className="space-y-1 text-xs text-stone-700 dark:text-stone-300">
                      {p.sampleCoreModules.map((title, mIdx) => (
                        <li key={mIdx} className="flex items-start gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E5322D] mt-1.5 shrink-0" />
                          <span>{title}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Row: Karriere & Einstiegsgehalt */}
              <tr>
                <td className="p-4 font-bold text-stone-600 dark:text-stone-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-emerald-600" /> DACH Einstiegsgehalt
                  </span>
                </td>
                {selectedPrograms.map((p, idx) => (
                  <td key={idx} className="p-4 border-l border-stone-200/70 dark:border-stone-800 space-y-1">
                    <div className="font-black text-emerald-700 dark:text-emerald-400">
                      {p.salaryRange}
                    </div>
                    <div className="text-xs text-stone-500">
                      Top-Rolle: {p.topCareerTitle}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row: Highlights */}
              <tr className="bg-[#FAF9F5]/50 dark:bg-[#1E1C1A]/50">
                <td className="p-4 font-bold text-stone-600 dark:text-stone-400">
                  Besonderheiten
                </td>
                {selectedPrograms.map((p, idx) => (
                  <td key={idx} className="p-4 border-l border-stone-200/70 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    {p.highlightsDe}
                  </td>
                ))}
              </tr>

              {/* Row: Actions */}
              <tr>
                <td className="p-4 font-bold text-stone-600 dark:text-stone-400">
                  Direkt starten
                </td>
                {selectedPrograms.map((p, idx) => (
                  <td key={idx} className="p-4 border-l border-stone-200/70 dark:border-stone-800">
                    <div className="flex flex-col gap-2">
                      <Link
                        href={`/?program=${p.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-xs font-extrabold transition-colors"
                      >
                        <Zap className="w-3.5 h-3.5 fill-white" />
                        <span>Im Planer öffnen</span>
                      </Link>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/studiengaenge/${p.slug}`}
                          className="flex-1 text-center px-2.5 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-[11px] font-bold transition-colors"
                        >
                          Modulhandbuch
                        </Link>
                        {!(p.degreeType.startsWith("M.") || p.degreeType === "LL.M.") && (
                          <Link
                            href={`/master-check?bachelor=${p.slug}`}
                            className="flex-1 text-center px-2.5 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-[11px] font-bold transition-colors inline-flex items-center justify-center gap-1"
                          >
                            <span>Master-Check</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
