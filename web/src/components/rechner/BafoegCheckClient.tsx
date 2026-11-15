"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";

export default function BafoegCheckClient() {
  // Module 1: Formblatt 5 State
  const [regelstudienzeit, setRegelstudienzeit] = useState<6 | 7>(6);
  const [currentSemester, setCurrentSemester] = useState<number>(3);
  const [currentEcts, setCurrentEcts] = useState<number>(60);
  const [formblatt5Threshold, setFormblatt5Threshold] = useState<number>(90);

  // Module 2: Förderungshöchstdauer & Verlängerungsgründe
  const [useFlexiSemester, setUseFlexiSemester] = useState<boolean>(true);
  const [gremienSemesters, setGremienSemesters] = useState<0 | 1 | 2>(0);
  const [healthCareSemesters, setHealthCareSemesters] = useState<0 | 1 | 2>(0);
  const [abroadSemesters, setAbroadSemesters] = useState<0 | 1>(0);

  // Module 3: Werkstudent, Minijob & KVdS
  const [age, setAge] = useState<number>(22);
  const [weeklyHours, setWeeklyHours] = useState<number>(16);
  const [monthlyGross, setMonthlyGross] = useState<number>(556);

  // Compute Formblatt 5 diagnostics
  const formblatt5Eval = useMemo(() => {
    const gapEcts = Math.max(0, formblatt5Threshold - currentEcts);
    const alreadyPassed = currentEcts >= formblatt5Threshold;

    // Semesters remaining up to and including 4th semester
    const semsLeftIncludingCurrent = Math.max(0, 5 - currentSemester);
    const ectsPerRemSem =
      semsLeftIncludingCurrent > 0
        ? Math.ceil(gapEcts / semsLeftIncludingCurrent)
        : gapEcts;

    let status: "safe" | "warning" | "critical" = "safe";
    let headline = "Formblatt 5 sicher erreichbar";
    let detail = `Mit aktuell ${currentEcts} ECTS liegst du voll auf Kurs für die Hürde von ${formblatt5Threshold} ECTS nach dem 4. Fachsemester.`;

    if (alreadyPassed) {
      status = "safe";
      headline = `Formblatt 5 Hürde (${formblatt5Threshold} ECTS) bereits erreicht!`;
      detail =
        "Du erfüllst die übliche Leistungsnachweis-Grenze nach dem 4. Semester schon jetzt. Lade dir rechtzeitig die Bestätigung im Prüfungsportal herunter.";
    } else if (currentSemester > 4) {
      status = "critical";
      headline = `Stichtag nach 4. Semester überschritten (-${gapEcts} ECTS)`;
      detail = `Dir fehlen ${gapEcts} ECTS auf die ${formblatt5Threshold}-ECTS-Marke. Prüfe sofort das Flexibilitätssemester (+1 Semester Aufschub) oder einen wichtigen Verlängerungsgrund nach § 48 / § 15 BAföG.`;
    } else if (ectsPerRemSem > 36) {
      status = "critical";
      headline = `Hohe Lücke vor dem 5. Semester (${ectsPerRemSem} ECTS / Sem. nötig)`;
      detail = `Bis Ende des 4. Semesters fehlen noch ${gapEcts} ECTS (~${ectsPerRemSem} ECTS pro verbleibendem Semester). Das übersteigt das normale 30-ECTS-Pensum deutlich.`;
    } else if (ectsPerRemSem > 27) {
      status = "warning";
      headline = `Aufhol-Plan nötig (~${ectsPerRemSem} ECTS pro Semester bis Stichtag)`;
      detail = `Um bis zum Ende des 4. Semesters auf ${formblatt5Threshold} ECTS zu kommen, solltest du pro Semester ca. ${ectsPerRemSem} ECTS einplanen.`;
    }

    return {
      gapEcts,
      alreadyPassed,
      semsLeftIncludingCurrent,
      ectsPerRemSem,
      status,
      headline,
      detail,
    };
  }, [currentEcts, currentSemester, formblatt5Threshold]);

  // Compute max BAföG funding timeline
  const durationEval = useMemo(() => {
    const flexBonus = useFlexiSemester ? 1 : 0;
    const extraSemesters =
      flexBonus + gremienSemesters + healthCareSemesters + abroadSemesters;
    const totalFundedSemesters = regelstudienzeit + extraSemesters;
    const semestersLeft = Math.max(0, totalFundedSemesters - currentSemester + 1);

    return {
      flexBonus,
      extraSemesters,
      totalFundedSemesters,
      semestersLeft,
    };
  }, [
    abroadSemesters,
    currentSemester,
    gremienSemesters,
    healthCareSemesters,
    regelstudienzeit,
    useFlexiSemester,
  ]);

  // Compute Werkstudent, BAföG-Freibetrag (556€) & GKV status
  const jobInsuranceEval = useMemo(() => {
    const within20h = weeklyHours <= 20;
    const overMinijob = monthlyGross > 556;
    const excessMonthly = Math.max(0, monthlyGross - 556);

    let gkvTitle = "Familienversicherung (0 € Eigenbeitrag)";
    let gkvNote =
      "Unter 25 Jahren und mit max. 556 €/Monat Einkommen (Minijob) bleibst du beitragsfrei in der Familienversicherung.";
    let gkvTone: "good" | "warn" | "alert" = "good";

    if (age >= 30) {
      gkvTitle = "Freiwillige GKV (Ü30-Tarif)";
      gkvNote =
        "Ab dem 30. Geburtstag endet in der Regel die günstige studentische KVdS; es greift die freiwillige gesetzliche Versicherung (deutlich höherer Monatsbeitrag).";
      gkvTone = "alert";
    } else if (!within20h) {
      gkvTitle = "Regulärer Arbeitnehmer-Status (keine KVdS)";
      gkvNote =
        "Bei > 20 Std./Woche in der Vorlesungszeit entfällt das Werkstudentenprivileg — volle SV-Abzüge (KV, PV, AV, RV) direkt über den Lohn.";
      gkvTone = "alert";
    } else if (age >= 25 || overMinijob) {
      gkvTitle = "Studentische Krankenversicherung (KVdS)";
      gkvNote =
        age >= 25
          ? "Ab 25 Jahren endet die Familienversicherung automatisch: Du zahlst den ermäßigten KVdS-Studententarif (~130–145 €/Monat, BAföG leistet Zuschuss)."
          : "Durch Überschreiten der Minijob-Einkommensgrenze (> 556 €/Monat) endet die Familienversicherung; Wechsel in die günstige studentische KVdS nötig.";
      gkvTone = "warn";
    }

    return {
      within20h,
      overMinijob,
      excessMonthly,
      gkvTitle,
      gkvNote,
      gkvTone,
    };
  }, [age, monthlyGross, weeklyHours]);

  return (
    <div className="space-y-8">
      {/* MODULE 1: Formblatt 5 Check */}
      <section className="bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-[#E5322D] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 block">
                Modul 1 · § 48 BAföG
              </span>
              <h2 className="text-lg font-black text-[#1C1917] dark:text-white">
                BAföG Formblatt 5 Check (Leistungsnachweis nach 4. Semester)
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-stone-500 mr-1">
              Regelstudienzeit:
            </span>
            {([6, 7] as const).map((sem) => (
              <button
                key={sem}
                type="button"
                onClick={() => setRegelstudienzeit(sem)}
                className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                  regelstudienzeit === sem
                    ? "bg-[#1C1917] dark:bg-white text-white dark:text-[#1C1917]"
                    : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
                }`}
              >
                {sem} Sem. ({sem * 30} ECTS)
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Sliders Left */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-stone-700 dark:text-stone-200">
                  Aktuelles Fachsemester
                </span>
                <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                  {currentSemester}. Semester
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                step={1}
                value={currentSemester}
                onChange={(e) => setCurrentSemester(Number(e.target.value))}
                className="w-full accent-[#E5322D] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-stone-400 mt-0.5">
                <span>1. Sem.</span>
                <span>4. Sem. (Formblatt 5)</span>
                <span>6. Sem.</span>
                <span>8. Sem.</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-stone-700 dark:text-stone-200">
                  Aktuell bestandene ECTS-Credits
                </span>
                <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                  {currentEcts} ECTS
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={210}
                step={3}
                value={currentEcts}
                onChange={(e) => setCurrentEcts(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-stone-700 dark:text-stone-200">
                  Fakultäts-Hürde für Formblatt 5 (typ. 80–100 ECTS)
                </span>
                <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                  {formblatt5Threshold} ECTS
                </span>
              </div>
              <input
                type="range"
                min={75}
                max={120}
                step={5}
                value={formblatt5Threshold}
                onChange={(e) => setFormblatt5Threshold(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Result Card Right */}
          <div
            className={`lg:col-span-6 rounded-3xl p-6 border ${
              formblatt5Eval.status === "safe"
                ? "bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50"
                : formblatt5Eval.status === "warning"
                ? "bg-amber-50/80 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50"
                : "bg-red-50/80 dark:bg-red-950/20 border-red-200 dark:border-red-900/50"
            }`}
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                  formblatt5Eval.status === "safe"
                    ? "bg-emerald-600 text-white"
                    : formblatt5Eval.status === "warning"
                    ? "bg-amber-500 text-white"
                    : "bg-[#E5322D] text-white"
                }`}
              >
                {formblatt5Eval.status === "safe" ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : formblatt5Eval.status === "warning" ? (
                  <AlertTriangle className="w-6 h-6" />
                ) : (
                  <XCircle className="w-6 h-6" />
                )}
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-black text-[#1C1917] dark:text-white leading-snug">
                  {formblatt5Eval.headline}
                </h3>
                <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {formblatt5Eval.detail}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mt-5 pt-4 border-t border-black/10 dark:border-white/10">
              <div className="bg-white/80 dark:bg-[#121212]/70 rounded-2xl p-3">
                <div className="text-[10px] font-bold uppercase text-stone-500">
                  Offene ECTS
                </div>
                <div className="text-base font-black text-[#1C1917] dark:text-white font-mono">
                  {formblatt5Eval.gapEcts}
                </div>
              </div>
              <div className="bg-white/80 dark:bg-[#121212]/70 rounded-2xl p-3">
                <div className="text-[10px] font-bold uppercase text-stone-500">
                  Sem. bis Frist
                </div>
                <div className="text-base font-black text-[#1C1917] dark:text-white font-mono">
                  {formblatt5Eval.semsLeftIncludingCurrent} Sem.
                </div>
              </div>
              <div className="bg-white/80 dark:bg-[#121212]/70 rounded-2xl p-3">
                <div className="text-[10px] font-bold uppercase text-stone-500">
                  Soll pro Sem.
                </div>
                <div className="text-base font-black text-[#E5322D] font-mono">
                  {formblatt5Eval.ectsPerRemSem} ECTS
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom 2-Column Grid: Module 2 (Extension) & Module 3 (Werkstudent/KVdS) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* MODULE 2: Förderungshöchstdauer & Verlängerungsgründe */}
        <section className="bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100 dark:border-stone-800">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
              <CalendarClock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 block">
                Modul 2 · § 15 BAföG &amp; Reform
              </span>
              <h2 className="text-base font-black text-[#1C1917] dark:text-white">
                Förderungshöchstdauer &amp; Flexibilitätssemester
              </h2>
            </div>
          </div>

          <div className="space-y-3.5 text-xs">
            {/* Flexibilitätssemester */}
            <label className="flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-800 cursor-pointer">
              <div>
                <div className="font-extrabold text-[#1C1917] dark:text-white">
                  Flexibilitätssemester nutzen (+1 Sem. ohne Begründung)
                </div>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Einmaliges Bonussemester ohne Nachweis besonderer Gründe.
                </p>
              </div>
              <input
                type="checkbox"
                checked={useFlexiSemester}
                onChange={(e) => setUseFlexiSemester(e.target.checked)}
                className="w-4 h-4 accent-[#E5322D] mt-1 shrink-0"
              />
            </label>

            {/* Gremienarbeit */}
            <div className="p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3">
              <div>
                <div className="font-extrabold text-[#1C1917] dark:text-white">
                  Gremienarbeit (Fachschaft / AStA / Senat)
                </div>
                <p className="text-[11px] text-stone-500">
                  Offiziell gewählte Hochschulgremien
                </p>
              </div>
              <div className="flex gap-1">
                {([0, 1, 2] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setGremienSemesters(v)}
                    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                      gremienSemesters === v
                        ? "bg-[#E5322D] text-white"
                        : "bg-white dark:bg-[#1E1E1E] border border-stone-200 dark:border-stone-700"
                    }`}
                  >
                    +{v}
                  </button>
                ))}
              </div>
            </div>

            {/* Krankheit / Pflege / Schwangerschaft */}
            <div className="p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3">
              <div>
                <div className="font-extrabold text-[#1C1917] dark:text-white">
                  Krankheit, Kindererziehung oder Pflege
                </div>
                <p className="text-[11px] text-stone-500">
                  Schwerwiegende Gründe nach § 15 Abs. 3 BAföG
                </p>
              </div>
              <div className="flex gap-1">
                {([0, 1, 2] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setHealthCareSemesters(v)}
                    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                      healthCareSemesters === v
                        ? "bg-[#E5322D] text-white"
                        : "bg-white dark:bg-[#1E1E1E] border border-stone-200 dark:border-stone-700"
                    }`}
                  >
                    +{v}
                  </button>
                ))}
              </div>
            </div>

            {/* Auslandsstudium */}
            <div className="p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3">
              <div>
                <div className="font-extrabold text-[#1C1917] dark:text-white">
                  Auslandsaufenthalt (ohne volle Anrechnung)
                </div>
                <p className="text-[11px] text-stone-500">
                  Max. 1 Jahr Ausland nicht auf Höchstdauer angerechnet
                </p>
              </div>
              <div className="flex gap-1">
                {([0, 1] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setAbroadSemesters(v)}
                    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                      abroadSemesters === v
                        ? "bg-[#E5322D] text-white"
                        : "bg-white dark:bg-[#1E1E1E] border border-stone-200 dark:border-stone-700"
                    }`}
                  >
                    +{v}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/50 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-indigo-950 dark:text-indigo-200">
                Mögliche BAföG-Gesamtförderung:
              </span>
              <span className="text-xl font-black text-indigo-700 dark:text-indigo-300 font-mono">
                {durationEval.totalFundedSemesters} Semester
              </span>
            </div>
            <p className="text-[11px] text-stone-600 dark:text-stone-300 leading-relaxed">
              {regelstudienzeit} Sem. Regelstudienzeit + {durationEval.extraSemesters} Verlängerungssemester. Reicht das immer noch nicht, greift bei Prüfungszulassung ggf. <strong>Hilfe zum Studienabschluss</strong> (bis +12 Monate Darlehen).
            </p>
          </div>
        </section>

        {/* MODULE 3: Werkstudent, Minijob 556 € & KVdS */}
        <section className="bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100 dark:border-stone-800">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 block">
                Modul 3 · Nebenjob &amp; Versicherung
              </span>
              <h2 className="text-base font-black text-[#1C1917] dark:text-white">
                Werkstudent (20h), Minijob (556 €) &amp; KVdS-Check
              </h2>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-stone-700 dark:text-stone-200">
                  Dein Alter
                </span>
                <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                  {age} Jahre
                </span>
              </div>
              <input
                type="range"
                min={18}
                max={35}
                step={1}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full accent-[#E5322D] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-stone-700 dark:text-stone-200">
                  Arbeitszeit pro Woche (Vorlesungszeit)
                </span>
                <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                  {weeklyHours} Std./Woche
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                step={1}
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-stone-700 dark:text-stone-200">
                  Monatlicher Bruttoverdienst (Durchschnitt)
                </span>
                <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                  {monthlyGross} € / Monat
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={2500}
                step={28}
                value={monthlyGross}
                onChange={(e) => setMonthlyGross(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {/* Insurance Card */}
            <div
              className={`p-4 rounded-2xl border text-xs space-y-1 ${
                jobInsuranceEval.gkvTone === "good"
                  ? "bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50"
                  : jobInsuranceEval.gkvTone === "warn"
                  ? "bg-amber-50/80 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50"
                  : "bg-red-50/80 dark:bg-red-950/20 border-red-200 dark:border-red-900/50"
              }`}
            >
              <div className="font-extrabold flex items-center gap-1.5 text-[#1C1917] dark:text-white">
                <HeartPulse className="w-4 h-4 text-[#E5322D]" />
                <span>{jobInsuranceEval.gkvTitle}</span>
              </div>
              <p className="text-[11px] text-stone-700 dark:text-stone-300 leading-relaxed">
                {jobInsuranceEval.gkvNote}
              </p>
            </div>

            {/* 20h & 556€ Checks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-800">
                <div className="font-extrabold flex items-center gap-1.5 mb-1">
                  <Clock className="w-3.5 h-3.5 text-indigo-600" />
                  <span>20-Stunden-Werkstudentenregel</span>
                </div>
                <div className="text-[11px] text-stone-600 dark:text-stone-400">
                  {jobInsuranceEval.within20h
                    ? "OK: Werkstudentenstatus aktiv (nur RV-Beitrag; in Semesterferien bis 40 h möglich)."
                    : "Achtung: > 20 Std./Woche überschreitet das Privileg — volle Sozialversicherungspflicht."}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-800">
                <div className="font-extrabold flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>BAföG-Freibetrag (Minijob 556 €)</span>
                </div>
                <div className="text-[11px] text-stone-600 dark:text-stone-400">
                  {!jobInsuranceEval.overMinijob
                    ? "Anrechnungsfrei: Bis 556 €/Monat im Schnitt erfolgt kein BAföG-Abzug."
                    : `+${jobInsuranceEval.excessMonthly} €/Monat über Minijob-Niveau: Übersteigendes Einkommen wird anteilig angerechnet.`}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Deep Links Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-3xl bg-[#1C1917] text-white">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-1.5 text-amber-400 text-[11px] font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Direkt passende Dokumente &amp; Planung</span>
          </div>
          <p className="text-xs text-stone-300">
            Fehlen ECTS für Formblatt 5 oder musst du ein Verlängerungsgesuch stellen? Plane deinen Aufholpfad im Studienplaner oder lade dir fertige Anträge als DIN-5008 PDF herunter.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            href="/vorlagen"
            className="px-4 py-2.5 rounded-xl bg-white text-[#1C1917] text-xs font-extrabold flex items-center gap-1.5 hover:bg-stone-100 transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[#E5322D]" />
            <span>Fristverlängerungs-Antrag (PDF)</span>
          </Link>
          <Link
            href="/"
            className="px-4 py-2.5 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-xs font-extrabold flex items-center gap-1.5 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>ECTS im Planer optimieren</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
