"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Globe2,
  Info,
  Plus,
  RotateCcw,
  Scale,
  Sliders,
  Table as TableIcon,
  Trash2,
} from "lucide-react";

interface CountryGradePreset {
  id: string;
  flag: string;
  name: string;
  subtitle: string;
  nMax: number;
  nMin: number;
  scaleMin: number;
  scaleMax: number;
  step: number;
  defaultInput: number;
  noteHint: string;
}

const COUNTRY_PRESETS: CountryGradePreset[] = [
  {
    id: "ch",
    flag: "🇨🇭",
    name: "Schweiz (6,0 bis 1,0)",
    subtitle: "ETH Zürich, HSG St. Gallen, EPFL, UZH",
    nMax: 6.0,
    nMin: 4.0,
    scaleMin: 1.0,
    scaleMax: 6.0,
    step: 0.05,
    defaultInput: 5.25,
    noteHint: "Beste Note 6,0 · Bestehensnote 4,0 (umgekehrte Skala zu DE)",
  },
  {
    id: "at",
    flag: "🇦🇹",
    name: "Österreich (1 bis 5)",
    subtitle: "TU Wien, WU Wien, Uni Wien, TU Graz",
    nMax: 1.0,
    nMin: 4.0,
    scaleMin: 1.0,
    scaleMax: 5.0,
    step: 0.1,
    defaultInput: 1.8,
    noteHint: "1 = Sehr gut · 4 = Genügend · 5 = Nicht genügend",
  },
  {
    id: "us",
    flag: "🇺🇸",
    name: "USA (4.0 GPA Scale)",
    subtitle: "Amerikanische Universitäten (US-Bachelor/Exchange)",
    nMax: 4.0,
    nMin: 2.0,
    scaleMin: 0.0,
    scaleMax: 4.0,
    step: 0.05,
    defaultInput: 3.4,
    noteHint: "4.0 (A) Maximum · 2.0 (C) typischer Graduate-Pass-Cutoff",
  },
  {
    id: "uk",
    flag: "🇬🇧",
    name: "UK / Großbritannien (%)",
    subtitle: "First-Class (≥70%), Upper Second 2:1 (60–69%)",
    nMax: 100,
    nMin: 40,
    scaleMin: 0,
    scaleMax: 100,
    step: 1,
    defaultInput: 68,
    noteHint: "Pass 40 % · First Class Honours ab 70 % (selten >85 %)",
  },
  {
    id: "tr-gpa",
    flag: "🇹🇷",
    name: "Türkei (4.00 GPA / YÖK)",
    subtitle: "ODTÜ, İTÜ, Boğaziçi, Bilkent, Koç, Sabancı",
    nMax: 4.0,
    nMin: 2.0,
    scaleMin: 0.0,
    scaleMax: 4.0,
    step: 0.05,
    defaultInput: 3.25,
    noteHint: "4.00 (AA) Maximum · 2.00 (CC) übliche Master-Zulassungsschwelle",
  },
  {
    id: "tr-100",
    flag: "🇹🇷",
    name: "Türkei (100'lük Sistem)",
    subtitle: "YÖK 100-Punkte-Notenspiegel",
    nMax: 100,
    nMin: 50,
    scaleMin: 0,
    scaleMax: 100,
    step: 1,
    defaultInput: 82,
    noteHint: "100 Maximum · 50 Bestehensgrenze (je nach Uni teils 60)",
  },
  {
    id: "fr",
    flag: "🇫🇷",
    name: "Frankreich (0–20 Skala)",
    subtitle: "Grandes Écoles, Sorbonne, Université Paris-Saclay",
    nMax: 20,
    nMin: 10,
    scaleMin: 0,
    scaleMax: 20,
    step: 0.25,
    defaultInput: 14.5,
    noteHint: "20 Maximum · 10 Bestehensgrenze (16+ = Très Bien)",
  },
  {
    id: "nl",
    flag: "🇳🇱",
    name: "Niederlande (1–10 Skala)",
    subtitle: "TU Delft, UvA, EUR Rotterdam, TU/e",
    nMax: 10,
    nMin: 5.5,
    scaleMin: 1.0,
    scaleMax: 10.0,
    step: 0.1,
    defaultInput: 7.8,
    noteHint: "10 Maximum · 5,5 Bestehensgrenze (8,0+ = Cum Laude Niveau)",
  },
  {
    id: "it",
    flag: "🇮🇹",
    name: "Italien (18–30 Skala)",
    subtitle: "Politecnico di Milano, Bocconi, Bologna",
    nMax: 30,
    nMin: 18,
    scaleMin: 0,
    scaleMax: 30,
    step: 0.5,
    defaultInput: 27,
    noteHint: "30 (e lode) Maximum · 18 Bestehensnote",
  },
  {
    id: "es",
    flag: "🇪🇸",
    name: "Spanien (0–10 Skala)",
    subtitle: "UC3M, UPC Barcelona, IE, ESADE",
    nMax: 10,
    nMin: 5.0,
    scaleMin: 0,
    scaleMax: 10,
    step: 0.1,
    defaultInput: 8.2,
    noteHint: "10 (Matrícula de Honor) Maximum · 5,0 Bestehensgrenze",
  },
  {
    id: "pl",
    flag: "🇵🇱",
    name: "Polen (2,0–5,0 Skala)",
    subtitle: "Warsaw University of Technology, UW, AGH",
    nMax: 5.0,
    nMin: 3.0,
    scaleMin: 2.0,
    scaleMax: 5.0,
    step: 0.25,
    defaultInput: 4.25,
    noteHint: "5,0 (bardzo dobry) Maximum · 3,0 Bestehensnote",
  },
  {
    id: "in",
    flag: "🇮🇳",
    name: "Indien (10-Point CGPA)",
    subtitle: "IITs, NITs, BITS Pilani, Delhi University",
    nMax: 10.0,
    nMin: 5.0,
    scaleMin: 0,
    scaleMax: 10.0,
    step: 0.1,
    defaultInput: 8.4,
    noteHint: "10.0 Maximum · Pass-Cutoff i. d. R. 5.0 oder 4.0 (anpassbar)",
  },
  {
    id: "cn",
    flag: "🇨🇳",
    name: "China (0–100 %)",
    subtitle: "Tsinghua, Peking, SJTU, Fudan, Tongji",
    nMax: 100,
    nMin: 60,
    scaleMin: 0,
    scaleMax: 100,
    step: 1,
    defaultInput: 86,
    noteHint: "100 Maximum · 60 Bestehensgrenze",
  },
  {
    id: "custom",
    flag: "⚙️",
    name: "Individuell (Nmax / Nmin)",
    subtitle: "Freie Eingabe jeder beliebigen Notenskala weltweit",
    nMax: 100,
    nMin: 50,
    scaleMin: 0,
    scaleMax: 100,
    step: 0.1,
    defaultInput: 85,
    noteHint: "Stelle Nmax (Bestnote) und Nmin (Bestehensgrenze) frei ein",
  },
];

interface CourseRow {
  id: string;
  title: string;
  ects: number;
  foreignGrade: number;
}

interface ConversionResult {
  passed: boolean;
  exactGrade: number;
  truncatedGrade: number;
  kmkLabel: string;
  ectsClass: string;
}

function computeBavarianFormula(
  nInput: number,
  nMax: number,
  nMin: number
): ConversionResult {
  if (nMax === nMin || Number.isNaN(nInput)) {
    return {
      passed: false,
      exactGrade: 5.0,
      truncatedGrade: 5.0,
      kmkLabel: "Nicht bestanden / Ungültige Skala",
      ectsClass: "F",
    };
  }

  const isAscending = nMax > nMin;
  const passed = isAscending ? nInput >= nMin : nInput <= nMin;

  if (!passed) {
    return {
      passed: false,
      exactGrade: 5.0,
      truncatedGrade: 5.0,
      kmkLabel: "Nicht ausreichend (unter Bestehensgrenze)",
      ectsClass: "F",
    };
  }

  // Clamp grade above nMax to nMax -> yields 1.0
  const effectiveInput = isAscending
    ? Math.min(nMax, nInput)
    : Math.max(nMax, nInput);

  const raw = 1 + 3 * ((nMax - effectiveInput) / (nMax - nMin));
  const clamped = Math.min(4.0, Math.max(1.0, raw));
  const truncated = Math.floor(clamped * 10 + 1e-9) / 10;

  let kmkLabel = "Ausreichend";
  let ectsClass = "D / E";
  if (truncated <= 1.5) {
    kmkLabel = "Sehr gut";
    ectsClass = "A (Top 10 %)";
  } else if (truncated <= 2.5) {
    kmkLabel = "Gut";
    ectsClass = "B (Top 35 %)";
  } else if (truncated <= 3.5) {
    kmkLabel = "Befriedigend";
    ectsClass = "C (Mittelfeld)";
  }

  return {
    passed: true,
    exactGrade: clamped,
    truncatedGrade: truncated,
    kmkLabel,
    ectsClass,
  };
}

function formatDe(num: number, decimals = 1): string {
  return num.toFixed(decimals).replace(".", ",");
}

export default function NotenumrechnerClient() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>("ch");
  const activePreset = useMemo(
    () =>
      COUNTRY_PRESETS.find((p) => p.id === selectedPresetId) || COUNTRY_PRESETS[0],
    [selectedPresetId]
  );

  const [nMax, setNMax] = useState<number>(activePreset.nMax);
  const [nMin, setNMin] = useState<number>(activePreset.nMin);
  const [inputGrade, setInputGrade] = useState<number>(activePreset.defaultInput);

  const [courses, setCourses] = useState<CourseRow[]>([
    { id: "c1", title: "Machine Learning & Data Mining", ects: 6, foreignGrade: 5.5 },
    { id: "c2", title: "Corporate Finance / Quantitative Methods", ects: 6, foreignGrade: 5.0 },
    { id: "c3", title: "Distributed Systems / Seminar", ects: 4, foreignGrade: 5.25 },
  ]);

  const handleSelectPreset = (preset: CountryGradePreset) => {
    setSelectedPresetId(preset.id);
    setNMax(preset.nMax);
    setNMin(preset.nMin);
    setInputGrade(preset.defaultInput);

    // Seed multi-course rows realistically near defaultInput
    const mid = Number(((preset.nMax + preset.nMin) / 2).toFixed(2));
    const upper = Number(((preset.nMax * 0.75 + preset.nMin * 0.25)).toFixed(2));
    setCourses([
      { id: "c1", title: "Schwerpunkt-Modul I (Ausland)", ects: 6, foreignGrade: preset.defaultInput },
      { id: "c2", title: "Wahlpflicht-Modul II", ects: 6, foreignGrade: upper },
      { id: "c3", title: "Seminar / Projektarbeit", ects: 4, foreignGrade: mid },
    ]);
  };

  const singleResult = useMemo(
    () => computeBavarianFormula(inputGrade, nMax, nMin),
    [inputGrade, nMax, nMin]
  );

  // Build 10-step reference conversion table between nMax and nMin
  const referenceRows = useMemo(() => {
    const steps = 10;
    const rows: {
      foreign: number;
      deTruncated: number;
      deExact: number;
      kmkLabel: string;
    }[] = [];
    for (let i = 0; i <= steps; i++) {
      const val = nMax + ((nMin - nMax) * i) / steps;
      const roundedForeign = Number(val.toFixed(2));
      const conv = computeBavarianFormula(roundedForeign, nMax, nMin);
      rows.push({
        foreign: roundedForeign,
        deTruncated: conv.truncatedGrade,
        deExact: conv.exactGrade,
        kmkLabel: conv.kmkLabel,
      });
    }
    return rows;
  }, [nMax, nMin]);

  // Multi-course weighted German average
  const multiCourseStats = useMemo(() => {
    let totalPassedEcts = 0;
    let weightedSum = 0;
    let totalAllEcts = 0;

    const evaluated = courses.map((row) => {
      const conv = computeBavarianFormula(row.foreignGrade, nMax, nMin);
      const ects = Math.max(0, Number(row.ects) || 0);
      totalAllEcts += ects;
      if (conv.passed && ects > 0) {
        totalPassedEcts += ects;
        weightedSum += conv.exactGrade * ects;
      }
      return { ...row, conv };
    });

    const exactAvg = totalPassedEcts > 0 ? weightedSum / totalPassedEcts : null;
    const truncatedAvg =
      exactAvg !== null ? Math.floor(exactAvg * 10 + 1e-9) / 10 : null;

    return {
      evaluated,
      totalPassedEcts,
      totalAllEcts,
      exactAvg,
      truncatedAvg,
    };
  }, [courses, nMax, nMin]);

  const handleAddCourse = () => {
    setCourses((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        title: `Auslandsmodul ${prev.length + 1}`,
        ects: 5,
        foreignGrade: inputGrade,
      },
    ]);
  };

  const handleUpdateCourse = (
    id: string,
    patch: Partial<Pick<CourseRow, "title" | "ects" | "foreignGrade">>
  ) => {
    setCourses((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...patch } : row))
    );
  };

  const handleRemoveCourse = (id: string) => {
    setCourses((prev) => prev.filter((row) => row.id !== id));
  };

  return (
    <div className="space-y-10">
      {/* Preset Picker */}
      <section className="bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-[#E5322D] flex items-center justify-center shrink-0">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 block">
                Schritt 1 · Herkunftsland &amp; Notenskala
              </span>
              <h2 className="text-base font-extrabold text-[#1C1917] dark:text-white">
                Land oder eigenes Notensystem wählen (14 Presets)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleSelectPreset(activePreset)}
            className="text-xs font-bold text-stone-500 hover:text-[#E5322D] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Standardwerte laden</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {COUNTRY_PRESETS.map((p) => {
            const active = p.id === selectedPresetId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPreset(p)}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1 ${
                  active
                    ? "bg-[#E5322D]/8 border-[#E5322D] text-[#E5322D] shadow-xs"
                    : "bg-[#FAF9F5] dark:bg-[#121212] border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-stone-400"
                }`}
              >
                <div className="text-lg leading-none">{p.flag}</div>
                <div className="text-xs font-extrabold leading-tight mt-1">
                  {p.name}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex items-start gap-2 text-xs text-stone-600 dark:text-stone-400 bg-stone-50 dark:bg-[#121212] px-4 py-2.5 rounded-2xl border border-stone-200/70 dark:border-stone-800">
          <Info className="w-4 h-4 text-[#E5322D] shrink-0 mt-0.5" />
          <span>
            <strong>{activePreset.subtitle}:</strong> {activePreset.noteHint}
          </span>
        </div>
      </section>

      {/* Main Converter Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 5 cols: Parameters & Single Input */}
        <div className="lg:col-span-5 bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100 dark:border-stone-800">
            <Sliders className="w-4 h-4 text-[#E5322D]" />
            <h3 className="text-sm font-extrabold text-[#1C1917] dark:text-white">
              Notenwerte &amp; Formel-Parameter
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1">
                Bestnote (Nmax)
              </label>
              <input
                type="number"
                step="0.05"
                value={nMax}
                onChange={(e) => setNMax(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-700 font-mono text-sm font-extrabold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1">
                Bestehensgrenze (Nmin)
              </label>
              <input
                type="number"
                step="0.05"
                value={nMin}
                onChange={(e) => setNMin(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-700 font-mono text-sm font-extrabold"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label className="font-bold text-stone-700 dark:text-stone-200">
                Deine Auslandsnote / Durchschnitt (Nd)
              </label>
              <span className="font-mono font-extrabold text-[#E5322D] text-sm">
                {inputGrade}
              </span>
            </div>
            <input
              type="number"
              step={activePreset.step}
              min={activePreset.id === "custom" ? undefined : activePreset.scaleMin}
              max={activePreset.id === "custom" ? undefined : activePreset.scaleMax}
              value={inputGrade}
              onChange={(e) => setInputGrade(Number(e.target.value))}
              className="w-full px-3.5 py-3 rounded-xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-700 font-mono text-lg font-black mb-2"
            />
            {activePreset.id !== "custom" && (
              <input
                type="range"
                min={activePreset.scaleMin}
                max={activePreset.scaleMax}
                step={activePreset.step}
                value={inputGrade}
                onChange={(e) => setInputGrade(Number(e.target.value))}
                className="w-full accent-[#E5322D] cursor-pointer"
              />
            )}
          </div>

          {/* KMK Formula Visualization */}
          <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-800 space-y-1.5 text-xs">
            <div className="font-extrabold text-stone-700 dark:text-stone-200">
              Modifizierte Bayerische Formel (KMK):
            </div>
            <div className="font-mono text-[11px] text-stone-600 dark:text-stone-400">
              x = 1 + 3 × ((Nmax − Nd) / (Nmax − Nmin))
            </div>
            <div className="font-mono text-[11px] text-[#E5322D] font-bold">
              x = 1 + 3 × (({nMax} − {inputGrade}) / ({nMax} − {nMin})) ={" "}
              {singleResult.passed ? formatDe(singleResult.exactGrade, 2) : "5,00"}
            </div>
          </div>
        </div>

        {/* Right 7 cols: Instant Result Card + Reference Table */}
        <div className="lg:col-span-7 space-y-6">
          {/* Output Card */}
          <div
            className={`rounded-3xl p-6 border shadow-sm ${
              singleResult.passed
                ? "bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50"
                : "bg-red-50/80 dark:bg-red-950/20 border-red-200 dark:border-red-900/50"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-75">
                  Umgerechnete deutsche Hochschulnote
                </div>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-4xl sm:text-5xl font-black text-[#1C1917] dark:text-white font-mono">
                    {formatDe(singleResult.truncatedGrade, 1)}
                  </span>
                  <span className="text-sm font-bold text-stone-600 dark:text-stone-300 font-mono">
                    (exakt {formatDe(singleResult.exactGrade, 2)})
                  </span>
                </div>
                <div className="text-sm font-bold text-stone-700 dark:text-stone-200 mt-1.5 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    {singleResult.kmkLabel} · ECTS-Richtbereich:{" "}
                    {singleResult.ectsClass}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Link
                  href="/master-check"
                  className="px-4 py-2.5 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-xs font-extrabold transition-colors flex items-center gap-1.5"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Im Master-Check testen</span>
                </Link>
                <Link
                  href="/abschlussnoten-rechner"
                  className="px-4 py-2 rounded-xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-700 text-xs font-bold text-stone-700 dark:text-stone-200 hover:border-[#E5322D] transition-colors flex items-center gap-1.5"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Abschlussnoten-Prognose</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 10-Step Reference Table */}
          <div className="bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <TableIcon className="w-4 h-4 text-[#E5322D]" />
                <h3 className="text-sm font-extrabold text-[#1C1917] dark:text-white">
                  Umrechnungstabelle ({activePreset.name})
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-stone-400">
                10 Stufen von Bestnote bis Bestehensgrenze
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 text-stone-500 text-left">
                    <th className="py-2 pr-3 font-extrabold">Auslandsnote</th>
                    <th className="py-2 px-3 font-extrabold">DE (KMK gekappt)</th>
                    <th className="py-2 px-3 font-extrabold">DE (exakt)</th>
                    <th className="py-2 pl-3 font-extrabold">Prädikat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-800/70">
                  {referenceRows.map((row, i) => (
                    <tr
                      key={i}
                      className="hover:bg-stone-50 dark:hover:bg-stone-900/50 transition-colors"
                    >
                      <td className="py-2 pr-3 font-mono font-bold text-[#1C1917] dark:text-white">
                        {row.foreign}
                      </td>
                      <td className="py-2 px-3 font-mono font-extrabold text-[#E5322D]">
                        {formatDe(row.deTruncated, 1)}
                      </td>
                      <td className="py-2 px-3 font-mono text-stone-500">
                        {formatDe(row.deExact, 2)}
                      </td>
                      <td className="py-2 pl-3 font-semibold text-stone-600 dark:text-stone-300">
                        {row.kmkLabel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Course Erasmus / Auslandssemester Weighted Average Calculator */}
      <section className="bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block">
              Erasmus+ &amp; Auslandssemester Transkript-Rechner
            </span>
            <h2 className="text-lg font-black text-[#1C1917] dark:text-white">
              Mehrere Auslandsmodule ECTS-gewichtet umrechnen
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Trage deine Kurse aus dem Auslandssemester oder Bachelor-Transkript ein (nutzt aktuell gewählte Skala: {activePreset.name}).
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddCourse}
            className="px-4 py-2.5 rounded-xl bg-[#1C1917] dark:bg-white text-white dark:text-[#1C1917] text-xs font-extrabold flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Modul hinzufügen</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {multiCourseStats.evaluated.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center p-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-800"
            >
              <div className="sm:col-span-5">
                <input
                  type="text"
                  value={row.title}
                  onChange={(e) =>
                    handleUpdateCourse(row.id, { title: e.target.value })
                  }
                  placeholder="Kursname..."
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-700 text-xs font-bold"
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-stone-500 shrink-0">
                  ECTS:
                </span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={row.ects}
                  onChange={(e) =>
                    handleUpdateCourse(row.id, { ects: Number(e.target.value) })
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-700 font-mono text-xs font-bold"
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-stone-500 shrink-0">
                  Note:
                </span>
                <input
                  type="number"
                  step={activePreset.step}
                  value={row.foreignGrade}
                  onChange={(e) =>
                    handleUpdateCourse(row.id, {
                      foreignGrade: Number(e.target.value),
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-700 font-mono text-xs font-bold"
                />
              </div>
              <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2">
                <span
                  className={`text-xs font-mono font-extrabold px-2.5 py-1 rounded-lg ${
                    row.conv.passed
                      ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300"
                      : "bg-red-100 dark:bg-red-950/60 text-[#E5322D]"
                  }`}
                >
                  {row.conv.passed
                    ? `DE ${formatDe(row.conv.truncatedGrade, 1)} (${formatDe(
                        row.conv.exactGrade,
                        2
                      )})`
                    : "5,0 (n.b.)"}
                </span>
              </div>
              <div className="sm:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => handleRemoveCourse(row.id)}
                  aria-label="Modul entfernen"
                  className="p-2 rounded-xl text-stone-400 hover:text-[#E5322D] hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-stone-100 dark:border-stone-800">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <div className="text-[11px] font-bold uppercase text-stone-400">
                Anerkannte ECTS
              </div>
              <div className="text-lg font-black text-[#1C1917] dark:text-white font-mono">
                {multiCourseStats.totalPassedEcts} / {multiCourseStats.totalAllEcts}{" "}
                ECTS
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase text-stone-400">
                Gewichteter DE-Schnitt
              </div>
              <div className="text-2xl font-black text-[#E5322D] font-mono">
                {multiCourseStats.truncatedAvg !== null &&
                multiCourseStats.exactAvg !== null
                  ? `${formatDe(multiCourseStats.truncatedAvg, 1)} (exakt ${formatDe(
                      multiCourseStats.exactAvg,
                      2
                    )})`
                  : "—"}
              </div>
            </div>
          </div>

          <Link
            href="/vorlagen"
            className="text-xs font-extrabold text-[#1C1917] dark:text-white hover:text-[#E5322D] flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#E5322D]" />
            <span>Anerkennungs-Antrag für Prüfungsamt erstellen</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
