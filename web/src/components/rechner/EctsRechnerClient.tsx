"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calculator,
  Clock,
  GraduationCap,
  Plus,
  Trash2,
  Sparkles,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Briefcase,
  RotateCcw,
} from "lucide-react";

interface GradeRow {
  id: string;
  name: string;
  ects: number;
  grade: number;
}

const INITIAL_MODULES: GradeRow[] = [
  { id: "m1", name: "Höhere Mathematik I / Analysis", ects: 8, grade: 2.3 },
  { id: "m2", name: "Technische Mechanik I / Programmierung", ects: 6, grade: 2.0 },
  { id: "m3", name: "Maschinenelemente / Datenbanken", ects: 6, grade: 1.7 },
  { id: "m4", name: "Wahlpflichtmodul Spezialisierung", ects: 5, grade: 1.3 },
  { id: "m5", name: "Fachlabor / Projektarbeit", ects: 5, grade: 1.0 },
];

export function EctsRechnerClient() {
  const [activeTab, setActiveTab] = useState<"noten" | "workload" | "bologna">(
    "noten"
  );

  // --- TAB 1: ECTS Notenrechner State ---
  const [rows, setRows] = useState<GradeRow[]>(INITIAL_MODULES);
  const [thesisEcts, setThesisEcts] = useState<number>(15);
  const [thesisGrade, setThesisGrade] = useState<number>(1.3);
  const [includeThesis, setIncludeThesis] = useState<boolean>(true);

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        name: `Modul ${prev.length + 1}`,
        ects: 6,
        grade: 2.0,
      },
    ]);
  };

  const removeRow = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const updateRow = (
    id: string,
    field: keyof GradeRow,
    value: string | number
  ) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const gradeStats = useMemo(() => {
    let totalEcts = 0;
    let weightedSum = 0;

    rows.forEach((r) => {
      const e = Number(r.ects) || 0;
      const g = Number(r.grade) || 0;
      if (e > 0 && g >= 1.0 && g <= 5.0) {
        totalEcts += e;
        weightedSum += e * g;
      }
    });

    if (includeThesis && thesisEcts > 0 && thesisGrade >= 1.0) {
      totalEcts += Number(thesisEcts);
      weightedSum += Number(thesisEcts) * Number(thesisGrade);
    }

    const exactAvg = totalEcts > 0 ? weightedSum / totalEcts : 0;
    // German Prüfungsordnung truncates after 1st decimal place (e.g., 1.59 -> 1.5)
    const poTruncated =
      totalEcts > 0 ? Math.floor(exactAvg * 10) / 10 : 0;

    let predicate = "Noch keine Module";
    if (totalEcts > 0) {
      if (poTruncated <= 1.2) predicate = "Mit Auszeichnung (1,0 – 1,2)";
      else if (poTruncated <= 1.5) predicate = "Sehr gut (1,0 – 1,5)";
      else if (poTruncated <= 2.5) predicate = "Gut (1,6 – 2,5)";
      else if (poTruncated <= 3.5) predicate = "Befriedigend (2,6 – 3,5)";
      else if (poTruncated <= 4.0) predicate = "Ausreichend (3,6 – 4,0)";
      else predicate = "Nicht bestanden (> 4,0)";
    }

    return {
      totalEcts,
      exactAvg,
      poTruncated,
      predicate,
    };
  }, [rows, includeThesis, thesisEcts, thesisGrade]);

  // --- TAB 2: Workload & Werkstudent State ---
  const [semesterEcts, setSemesterEcts] = useState<number>(30);
  const [hoursPerEcts, setHoursPerEcts] = useState<number>(30);
  const [jobHoursPerWeek, setJobHoursPerWeek] = useState<number>(16);
  const [semesterWeeks, setSemesterWeeks] = useState<number>(18); // Lecture + Exam period

  const workloadStats = useMemo(() => {
    const totalStudyHours = semesterEcts * hoursPerEcts;
    const studyHoursPerWeek = totalStudyHours / semesterWeeks;
    const totalWeeklyHours = studyHoursPerWeek + jobHoursPerWeek;

    let status: "optimal" | "warning" | "critical" = "optimal";
    let recommendation =
      "Realistischer Workload! Du hast genügend Puffer für Klausurenvorbereitung und Freizeit.";

    if (totalWeeklyHours > 52) {
      status = "critical";
      recommendation =
        "Akute Überlastungsgefahr (> 52h/Woche)! Reduziere deine Semester-ECTS auf ca. 20–24 ECTS oder ersetze reine Rechenklausuren durch Seminare/Labore.";
    } else if (totalWeeklyHours > 42) {
      status = "warning";
      recommendation =
        "Anspruchsvolle Woche (42–52h/Woche). Achte im Modulhandbuch unbedingt auf das Verhältnis von Präsenzzeit zu Selbststudium und nutze Urlaubstage für die Klausurenphase.";
    }

    return {
      totalStudyHours,
      studyHoursPerWeek,
      totalWeeklyHours,
      status,
      recommendation,
    };
  }, [semesterEcts, hoursPerEcts, jobHoursPerWeek, semesterWeeks]);

  // --- TAB 3: Bologna 300-ECTS & BAföG Check State ---
  const [bachelorEcts, setBachelorEcts] = useState<number>(180);
  const [masterEcts, setMasterEcts] = useState<number>(90);
  const [currentSemester, setCurrentSemester] = useState<number>(4);
  const [earnedEctsSoFar, setEarnedEctsSoFar] = useState<number>(95);

  const bolognaStats = useMemo(() => {
    const combinedEcts = bachelorEcts + masterEcts;
    const missingFor300 = Math.max(0, 300 - combinedEcts);
    // Typical BAföG Formblatt 5 requirement after 4th semester is ~90 to 100 ECTS (usually 22.5 - 25 ECTS/semester)
    const minBafoegThreshold = currentSemester * 22.5;
    const standardBolognaTarget = currentSemester * 30;
    const bafoegSafe = earnedEctsSoFar >= minBafoegThreshold;

    return {
      combinedEcts,
      missingFor300,
      minBafoegThreshold,
      standardBolognaTarget,
      bafoegSafe,
    };
  }, [bachelorEcts, masterEcts, currentSemester, earnedEctsSoFar]);

  return (
    <div className="space-y-8">
      {/* Tool Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white dark:bg-[#1A1917] p-2.5 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-xs">
        <button
          type="button"
          onClick={() => setActiveTab("noten")}
          className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
            activeTab === "noten"
              ? "bg-[#E5322D] text-white shadow-md"
              : "text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
          }`}
        >
          <Calculator className="w-4 h-4 shrink-0" />
          <span>1. ECTS-Notenrechner</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("workload")}
          className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
            activeTab === "workload"
              ? "bg-[#E5322D] text-white shadow-md"
              : "text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
          }`}
        >
          <Clock className="w-4 h-4 shrink-0" />
          <span>2. Workload & Werkstudent</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("bologna")}
          className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
            activeTab === "bologna"
              ? "bg-[#E5322D] text-white shadow-md"
              : "text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
          }`}
        >
          <GraduationCap className="w-4 h-4 shrink-0" />
          <span>3. 300-ECTS & BAföG-Check</span>
        </button>
      </div>

      {/* TAB 1: ECTS NOTENRECHNER */}
      {activeTab === "noten" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-black">
                  Gewichteter ECTS-Notendurchschnitt Rechner
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Berechnet deine Gesamtnote exakt nach deutscher Prüfungsordnung
                  (nur die erste Nachkommastelle wird ohne Rundung berücksichtigt).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRows(INITIAL_MODULES)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-bold text-stone-500 hover:text-[#E5322D] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Beispiel laden</span>
              </button>
            </div>

            {/* Module Rows */}
            <div className="space-y-3">
              <div className="hidden sm:grid sm:grid-cols-12 gap-3 text-[11px] font-extrabold uppercase tracking-wider text-stone-400 px-1">
                <div className="col-span-6">Modulname / Fach</div>
                <div className="col-span-3">ECTS-Credits</div>
                <div className="col-span-2">Note (1,0–4,0)</div>
                <div className="col-span-1 text-right">Aktion</div>
              </div>

              {rows.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center p-3 sm:p-2 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200/80 dark:border-stone-800"
                >
                  <div className="sm:col-span-6">
                    <input
                      type="text"
                      value={row.name}
                      onChange={(e) =>
                        updateRow(row.id, "name", e.target.value)
                      }
                      placeholder="Modulname"
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
                    />
                  </div>
                  <div className="grid grid-cols-2 sm:col-span-5 gap-2">
                    <div className="relative">
                      <input
                        type="number"
                        min={1}
                        max={30}
                        step={1}
                        value={row.ects}
                        onChange={(e) =>
                          updateRow(row.id, "ects", parseFloat(e.target.value))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-extrabold"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-stone-400 pointer-events-none">
                        ECTS
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        type="number"
                        min={1.0}
                        max={5.0}
                        step={0.1}
                        value={row.grade}
                        onChange={(e) =>
                          updateRow(row.id, "grade", parseFloat(e.target.value))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-extrabold text-[#E5322D]"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => removeRow(row.id)}
                      className="p-2 rounded-xl text-stone-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                      aria-label="Modul entfernen"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addRow}
              className="w-full py-3 rounded-2xl border-2 border-dashed border-stone-300 dark:border-stone-700 hover:border-[#E5322D] text-xs sm:text-sm font-extrabold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Weiteres Modul hinzufügen</span>
            </button>

            {/* Thesis Option */}
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 space-y-3">
              <label className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeThesis}
                  onChange={(e) => setIncludeThesis(e.target.checked)}
                  className="w-4 h-4 accent-[#E5322D] rounded"
                />
                <span>
                  Bachelorarbeit / Masterarbeit in die Berechnung einbeziehen
                </span>
              </label>

              {includeThesis && (
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[11px] font-bold text-stone-500 mb-1">
                      ECTS-Gewichtung der Thesis (z.B. 12, 15 oder 30 ECTS)
                    </label>
                    <input
                      type="number"
                      min={6}
                      max={60}
                      value={thesisEcts}
                      onChange={(e) =>
                        setThesisEcts(parseFloat(e.target.value) || 0)
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-extrabold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-stone-500 mb-1">
                      Erwartete / Erzielte Thesis-Note
                    </label>
                    <input
                      type="number"
                      min={1.0}
                      max={4.0}
                      step={0.1}
                      value={thesisGrade}
                      onChange={(e) =>
                        setThesisGrade(parseFloat(e.target.value) || 1.0)
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-extrabold text-emerald-600"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#1C1917] text-white space-y-5 shadow-xl border border-stone-800">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                Dein ECTS-gewichtetes Ergebnis
              </span>

              <div className="flex items-baseline gap-4">
                <div className="text-5xl sm:text-6xl font-black text-white">
                  {gradeStats.poTruncated.toFixed(1).replace(".", ",")}
                </div>
                <div className="text-xs text-stone-400">
                  <div>Offizielle Zeugnisnote</div>
                  <div className="font-mono text-[11px]">
                    (Exakt: {gradeStats.exactAvg.toFixed(3).replace(".", ",")})
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 space-y-1">
                <div className="text-[11px] text-stone-300">
                  Gesamtprädikat nach Prüfungsordnung:
                </div>
                <div className="text-sm font-extrabold text-emerald-400">
                  {gradeStats.predicate}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-stone-800 text-stone-300">
                <span>Berücksichtigte Credits:</span>
                <span className="font-black text-white">
                  {gradeStats.totalEcts} ECTS
                </span>
              </div>
            </div>

            {/* Lead Magnet Conversion Box */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border-2 border-[#E5322D]/30 space-y-3.5 shadow-xs">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E5322D]">
                <Sparkles className="w-4 h-4" />
                <span>Keine Lust auf manuelles Abtippen?</span>
              </div>
              <h3 className="text-base font-black leading-snug">
                Lade dein offizielles Modulhandbuch (PDF) hoch!
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Im KarriereBuch-Workspace sind alle Module, ECTS-Gewichtungen,
                Wahlkataloge und Voraussetzungsketten deines Studiengangs sofort
                samt Noten-Tracker verfügbar.
              </p>
              <Link
                href="/"
                className="w-full py-3 px-4 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>Jetzt PDF-Modulhandbuch analysieren</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: WORKLOAD & WERKSTUDENT RECHNER */}
      {activeTab === "workload" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg sm:text-xl font-black">
                ECTS in Stunden & Werkstudenten-Workload Rechner
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Nach Bologna-Standard entspricht 1 ECTS-Punkt genau 25 bis 30
                Arbeitsstunden (Präsenzzeit + Selbststudium + Klausurvorbereitung).
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs sm:text-sm font-extrabold mb-2">
                  <span>Geplante ECTS in diesem Semester:</span>
                  <span className="text-[#E5322D]">{semesterEcts} ECTS</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={40}
                  step={1}
                  value={semesterEcts}
                  onChange={(e) => setSemesterEcts(Number(e.target.value))}
                  className="w-full accent-[#E5322D]"
                />
                <div className="flex justify-between text-[10px] text-stone-400 mt-1">
                  <span>10 ECTS (Teilzeit)</span>
                  <span>30 ECTS (Regelstudienzeit)</span>
                  <span>40 ECTS (Intensiv)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs sm:text-sm font-extrabold mb-2">
                  <span>Werkstudentenjob / Nebenjob pro Woche:</span>
                  <span className="text-[#E5322D]">
                    {jobHoursPerWeek} Std. / Woche
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={1}
                  value={jobHoursPerWeek}
                  onChange={(e) => setJobHoursPerWeek(Number(e.target.value))}
                  className="w-full accent-[#E5322D]"
                />
                <div className="flex justify-between text-[10px] text-stone-400 mt-1">
                  <span>0h (Vollzeitstudium)</span>
                  <span>12–15h (Empfohlen)</span>
                  <span>20h (Max. Werkstudenten-Privileg)</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-extrabold mb-1.5">
                    Stunden pro 1 ECTS (laut Prüfungsordnung)
                  </label>
                  <select
                    value={hoursPerEcts}
                    onChange={(e) => setHoursPerEcts(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
                  >
                    <option value={30}>30 Stunden / ECTS (DE Standard)</option>
                    <option value={27}>27,5 Stunden / ECTS</option>
                    <option value={25}>25 Stunden / ECTS (AT / FH)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold mb-1.5">
                    Aktive Lernwochen pro Semester (inkl. Klausuren)
                  </label>
                  <select
                    value={semesterWeeks}
                    onChange={(e) => setSemesterWeeks(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
                  >
                    <option value={16}>16 Wochen (Kompakt)</option>
                    <option value={18}>18 Wochen (14 VL + 4 Klausurphase)</option>
                    <option value={20}>20 Wochen (Mit Semesterferien)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#1C1917] text-white space-y-5 shadow-xl">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                Wöchentliche Gesamtbelastung
              </span>

              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-black">
                  {workloadStats.totalWeeklyHours.toFixed(1).replace(".", ",")}
                </span>
                <span className="text-sm text-stone-300 font-bold">
                  Stunden / Woche
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-white/10">
                  <div className="text-stone-400">Studium ({semesterEcts} ECTS)</div>
                  <div className="text-base font-black mt-0.5">
                    {workloadStats.studyHoursPerWeek.toFixed(1)}h / Wo.
                  </div>
                  <div className="text-[10px] text-stone-400">
                    ({workloadStats.totalStudyHours}h im Semester)
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/10">
                  <div className="text-stone-400">Werkstudentenjob</div>
                  <div className="text-base font-black mt-0.5">
                    {jobHoursPerWeek}h / Wo.
                  </div>
                  <div className="text-[10px] text-stone-400">
                    Max. 20h in der Vorlesungszeit
                  </div>
                </div>
              </div>

              <div
                className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                  workloadStats.status === "optimal"
                    ? "bg-emerald-950/60 border-emerald-500/50 text-emerald-200"
                    : workloadStats.status === "warning"
                    ? "bg-amber-950/60 border-amber-500/50 text-amber-200"
                    : "bg-red-950/60 border-red-500/50 text-red-200"
                }`}
              >
                <p className="font-extrabold mb-1">Studienplan-Diagnose:</p>
                <p>{workloadStats.recommendation}</p>
              </div>

              <Link
                href="/"
                className="w-full py-3.5 px-4 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>Eigenes Modulhandbuch auf Workload prüfen</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BOLOGNA 300-ECTS & BAFÖG CHECK */}
      {activeTab === "bologna" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <h2 className="text-lg sm:text-xl font-black">
              Bologna 300-ECTS Master-Check & BAföG-Leistungsnachweis
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold mb-1.5">
                  Dein Bachelor-Abschluss (ECTS)
                </label>
                <select
                  value={bachelorEcts}
                  onChange={(e) => setBachelorEcts(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
                >
                  <option value={180}>180 ECTS (6 Semester Regelstudienzeit)</option>
                  <option value={210}>210 ECTS (7 Semester inkl. Praxissemester)</option>
                  <option value={240}>240 ECTS (8 Semester)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold mb-1.5">
                  Gewünschter Master-Studiengang (ECTS)
                </label>
                <select
                  value={masterEcts}
                  onChange={(e) => setMasterEcts(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
                >
                  <option value={90}>90 ECTS (3 Semester Master, z.B. TU Dortmund)</option>
                  <option value={120}>120 ECTS (4 Semester Master, z.B. RWTH / TUM / KIT)</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 dark:border-stone-800 space-y-4">
              <h3 className="text-sm font-extrabold">
                BAföG Formblatt 5 / Semester-ECTS-Kontrolle
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    Aktuelles Fachsemester
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={currentSemester}
                    onChange={(e) =>
                      setCurrentSemester(Number(e.target.value) || 1)
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-extrabold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    Bereits bestandene & verbuchte ECTS
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={240}
                    value={earnedEctsSoFar}
                    onChange={(e) =>
                      setEarnedEctsSoFar(Number(e.target.value) || 0)
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-extrabold"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#1C1917] text-white space-y-5 shadow-xl">
              <div className="space-y-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                  Bologna 300-ECTS-Audit
                </span>
                <div className="text-3xl font-black">
                  {bolognaStats.combinedEcts} / 300 ECTS
                </div>
                {bolognaStats.missingFor300 > 0 ? (
                  <p className="text-xs text-amber-300 leading-relaxed">
                    Achtung: Mit einem {bachelorEcts}-ECTS-Bachelor und einem{" "}
                    {masterEcts}-ECTS-Master kommst du auf{" "}
                    {bolognaStats.combinedEcts} ECTS. Für die 300-ECTS-Schwelle
                    verlangen Hochschulen{" "}
                    <strong>{bolognaStats.missingFor300} ECTS Auflagenmodule</strong>{" "}
                    (oder ein anrechenbares Praxissemester).
                  </p>
                ) : (
                  <p className="text-xs text-emerald-300 leading-relaxed">
                    Perfekt! Deine Kombination ({bachelorEcts} + {masterEcts}{" "}
                    ECTS) erfüllt die europaweite 300-ECTS-Bologna-Vorgabe ohne
                    Auflagenfächer.
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-stone-800 space-y-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                  Semester- & BAföG-Richtwert ({currentSemester}. Semester)
                </span>
                <div className="text-xs text-stone-300 space-y-1">
                  <p>
                    Regelstudienzeit-Soll:{" "}
                    <strong>{bolognaStats.standardBolognaTarget} ECTS</strong>
                  </p>
                  <p>
                    Typische BAföG-Mindesthürde (~22,5 ECTS/Sem.):{" "}
                    <strong>{bolognaStats.minBafoegThreshold} ECTS</strong>
                  </p>
                </div>
                <p
                  className={`text-xs font-bold pt-1 ${
                    bolognaStats.bafoegSafe
                      ? "text-emerald-400"
                      : "text-amber-400"
                  }`}
                >
                  {bolognaStats.bafoegSafe
                    ? "✓ Du liegst im grünen Bereich für den Leistungsnachweis (Formblatt 5)."
                    : `⚠ Dir fehlen aktuell ca. ${
                        bolognaStats.minBafoegThreshold - earnedEctsSoFar
                      } ECTS auf den üblichen BAföG-Richtwert.`}
                </p>
              </div>

              <Link
                href="/forum"
                className="w-full py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <span>Erfahrungsberichte im Forum lesen →</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
