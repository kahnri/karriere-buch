"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Target,
  Trophy,
  Calculator,
  Sparkles,
  Share2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  Copy,
  Check,
  BookOpen,
  GraduationCap,
  Info,
} from "lucide-react";

export function AbschlussnotenSimulatorClient() {
  // Mode: Bachelor 180 ECTS, Bachelor 210 ECTS, Master 120 ECTS, Master 90 ECTS, or Custom
  const [degreeTotalEcts, setDegreeTotalEcts] = useState<number>(180);
  const [completedEcts, setCompletedEcts] = useState<number>(110);
  const [currentGpa, setCurrentGpa] = useState<number>(2.4);
  const [targetGpa, setTargetGpa] = useState<number>(1.7);

  // Thesis details
  const [hasThesis, setHasThesis] = useState<boolean>(true);
  const [thesisEcts, setThesisEcts] = useState<number>(15);
  const [expectedThesisGrade, setExpectedThesisGrade] = useState<number>(1.3);

  // Streichnoten / Dropped Credits (allowed by many German POs)
  const [hasDroppedCredits, setHasDroppedCredits] = useState<boolean>(false);
  const [droppedCredits, setDroppedCredits] = useState<number>(10);
  const [droppedAverageGrade, setDroppedAverageGrade] = useState<number>(3.7);

  // Copy state for sharing
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  // Mathematical Calculations
  const simulation = useMemo(() => {
    const totalEcts = Math.max(30, Number(degreeTotalEcts) || 180);
    const currEcts = Math.min(totalEcts, Math.max(0, Number(completedEcts) || 0));
    const currGrade = Math.min(5.0, Math.max(1.0, Number(currentGpa) || 2.0));
    const target = Math.min(4.0, Math.max(1.0, Number(targetGpa) || 1.7));

    // Adjust for dropped credits (Streichnoten) from already completed courses
    let effectiveCurrentEcts = currEcts;
    let effectiveCurrentWeightedSum = currEcts * currGrade;

    if (hasDroppedCredits && droppedCredits > 0 && currEcts >= droppedCredits) {
      const dropCredits = Math.min(currEcts, Number(droppedCredits) || 0);
      const dropGrade = Math.min(5.0, Math.max(1.0, Number(droppedAverageGrade) || 4.0));
      effectiveCurrentEcts = currEcts - dropCredits;
      effectiveCurrentWeightedSum = Math.max(0, effectiveCurrentWeightedSum - dropCredits * dropGrade);
    }

    // Thesis portion
    const tEcts = hasThesis ? Math.min(totalEcts - currEcts, Math.max(0, Number(thesisEcts) || 15)) : 0;
    const tGrade = hasThesis ? Math.min(4.0, Math.max(1.0, Number(expectedThesisGrade) || 1.3)) : 0;

    // Remaining coursework ECTS (excluding thesis)
    const remainingTotalEcts = Math.max(0, totalEcts - currEcts);
    const remainingCourseworkEcts = Math.max(0, remainingTotalEcts - tEcts);

    // Sum of weighted already locked in (current + thesis)
    const lockedInWeighted = effectiveCurrentWeightedSum + (hasThesis ? tEcts * tGrade : 0);
    const lockedInEcts = effectiveCurrentEcts + tEcts;

    // Formula: (lockedInWeighted + remainingCourseworkEcts * requiredGrade) / totalEffectiveEcts <= target
    const totalEffectiveEcts = effectiveCurrentEcts + remainingTotalEcts;

    // Best-Case Scenario: straight 1.0 in all remaining modules (and 1.0 thesis)
    const bestCaseWeighted = effectiveCurrentWeightedSum + remainingTotalEcts * 1.0;
    const bestPossibleGpa = totalEffectiveEcts > 0 ? bestCaseWeighted / totalEffectiveEcts : currGrade;

    // Worst-Case Scenario: 4.0 in all remaining modules (and 4.0 thesis)
    const worstCaseWeighted = effectiveCurrentWeightedSum + remainingTotalEcts * 4.0;
    const worstPossibleGpa = totalEffectiveEcts > 0 ? worstCaseWeighted / totalEffectiveEcts : currGrade;

    // Required GPA in remaining coursework
    let requiredRemainingGpa: number | null = null;
    let isPossible = true;

    if (remainingCourseworkEcts > 0) {
      const neededSum = target * totalEffectiveEcts - lockedInWeighted;
      requiredRemainingGpa = neededSum / remainingCourseworkEcts;

      if (requiredRemainingGpa < 1.0) {
        // Even easier than 1.0, target is easily surpassed
        isPossible = true;
      } else if (requiredRemainingGpa > 4.0) {
        // Even with 4.0 you wouldn't reach it? Wait, higher grade in Germany is worse.
        // If requiredRemainingGpa < 1.0, it means you need better than 1.0 (impossible)!
        // In Germany: 1.0 is highest, 4.0 is lowest passing.
        // target * totalEffectiveEcts is the maximum allowable weighted points.
        // If target = 1.5, totalPoints = 1.5 * 180 = 270.
        // If lockedInWeighted is 280, neededSum is negative -> impossible (< 1.0).
      }
    } else if (remainingTotalEcts === 0) {
      requiredRemainingGpa = null;
      isPossible = currGrade <= target;
    }

    // Feasibility calculation:
    // In German grading: smaller is better!
    // target is the maximum grade we want to achieve (e.g. 1.7).
    // If bestPossibleGpa > target, it is mathematically impossible to achieve target!
    const targetAchievable = bestPossibleGpa <= target;
    const easilyAchieved = worstPossibleGpa <= target;

    let difficulty: "impossible" | "extreme" | "challenging" | "realistic" | "guaranteed" = "realistic";

    if (!targetAchievable) {
      difficulty = "impossible";
    } else if (easilyAchieved) {
      difficulty = "guaranteed";
    } else if (requiredRemainingGpa !== null) {
      if (requiredRemainingGpa <= 1.3) {
        difficulty = "extreme";
      } else if (requiredRemainingGpa <= 2.0) {
        difficulty = "challenging";
      } else {
        difficulty = "realistic";
      }
    }

    return {
      totalEcts,
      currEcts,
      remainingTotalEcts,
      remainingCourseworkEcts,
      tEcts,
      tGrade,
      bestPossibleGpa: Number(bestPossibleGpa.toFixed(2)),
      worstPossibleGpa: Number(worstPossibleGpa.toFixed(2)),
      requiredRemainingGpa: requiredRemainingGpa !== null ? Number(requiredRemainingGpa.toFixed(2)) : null,
      targetAchievable,
      difficulty,
    };
  }, [
    degreeTotalEcts,
    completedEcts,
    currentGpa,
    targetGpa,
    hasThesis,
    thesisEcts,
    expectedThesisGrade,
    hasDroppedCredits,
    droppedCredits,
    droppedAverageGrade,
  ]);

  const handleShare = () => {
    const text = `🎓 Mein Wunschnoten-Check auf KarriereBuch:\n` +
      `Bisher: ${completedEcts} ECTS mit Schnitt ${currentGpa.toFixed(1)}\n` +
      `Ziel: Abschlussnote ${targetGpa.toFixed(1)} im ${degreeTotalEcts} ECTS Studium\n` +
      `Ergebnis: ${
        simulation.targetAchievable
          ? `Machbar! Benötigter Schnitt in den verbleibenden ${simulation.remainingCourseworkEcts} ECTS: ${simulation.requiredRemainingGpa?.toFixed(2) || "Bereits erreicht"}`
          : `Mathematisch nicht mehr erreichbar (Beste mögliche Note: ${simulation.bestPossibleGpa.toFixed(2)})`
      }\n\nKostenlos berechnen unter: https://karrierebuch.app/abschlussnoten-rechner`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const getDifficultyBadge = () => {
    switch (simulation.difficulty) {
      case "impossible":
        return {
          label: "Mathematisch unerreichbar",
          color: "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border-rose-300 dark:border-rose-800",
          icon: <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />,
          desc: `Selbst mit einer glatten 1,0 in allen verbleibenden ${simulation.remainingTotalEcts} ECTS und der Thesis erreichst du maximal einen Schnitt von ${simulation.bestPossibleGpa.toFixed(2)}.`,
        };
      case "extreme":
        return {
          label: "Sehr hoher Anspruch (1,0 – 1,3 nötig)",
          color: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300 dark:border-amber-800",
          icon: <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
          desc: `Du benötigst in fast allen verbleibenden Prüfungen Bestnoten (Ø ${simulation.requiredRemainingGpa?.toFixed(2)}). Fokussiere dich maximal auf die Vorbereitung!`,
        };
      case "challenging":
        return {
          label: "Ambitioniert, aber machbar (1,4 – 2,0 nötig)",
          color: "bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-300 dark:border-blue-800",
          icon: <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
          desc: `Mit einem Schnitt von Ø ${simulation.requiredRemainingGpa?.toFixed(2)} in den verbleibenden Modulen erreichst du deine Wunschnote von ${targetGpa.toFixed(1)}.`,
        };
      case "realistic":
        return {
          label: "Realistisch & gut erreichbar (2,1 – 3,0 nötig)",
          color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          desc: `Ein solider Notenschnitt von Ø ${simulation.requiredRemainingGpa?.toFixed(2)} in den offenen Modulen genügt für deine Wunschnote.`,
        };
      case "guaranteed":
        return {
          label: "Wunschnote bereits sicher!",
          color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
          icon: <Trophy className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          desc: `Selbst wenn du in allen offenen Prüfungen nur mit einer 4,0 bestehst, bleibt deine Abschlussnote bei ${simulation.worstPossibleGpa.toFixed(2)} oder besser!`,
        };
    }
  };

  const badge = getDifficultyBadge();

  return (
    <div className="space-y-8">
      {/* Configuration & Inputs Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-100 dark:border-stone-800">
          <div>
            <h2 className="text-xl sm:text-2xl font-black flex items-center gap-2">
              <Target className="w-6 h-6 text-[#E5322D]" />
              <span>Studienparameter & Wunschnote einstellen</span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1">
              Gib deinen aktuellen Notenstand und dein Abschlussziel ein – der Simulator berechnet in Echtzeit alle Szenarien.
            </p>
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            {[
              { label: "B.Sc. (180)", ects: 180 },
              { label: "B.Eng. (210)", ects: 210 },
              { label: "M.Sc. (120)", ects: 120 },
              { label: "Master (90)", ects: 90 },
            ].map((d) => (
              <button
                key={d.ects}
                type="button"
                onClick={() => {
                  setDegreeTotalEcts(d.ects);
                  if (completedEcts > d.ects) setCompletedEcts(Math.round(d.ects * 0.6));
                }}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                  degreeTotalEcts === d.ects
                    ? "bg-[#1C1917] text-white dark:bg-white dark:text-[#1C1917] border-transparent"
                    : "bg-[#FAF9F5] dark:bg-[#22201E] border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-stone-400"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* 1. Gesamte ECTS */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-stone-500 flex items-center justify-between">
              <span>Gesamtumfang Studium</span>
              <span className="font-mono text-stone-700 dark:text-stone-300">{degreeTotalEcts} ECTS</span>
            </label>
            <input
              type="number"
              min={30}
              max={360}
              step={30}
              value={degreeTotalEcts}
              onChange={(e) => setDegreeTotalEcts(Number(e.target.value) || 180)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 text-sm font-bold focus:outline-none focus:border-[#E5322D]"
            />
          </div>

          {/* 2. Bisher absolvierte ECTS */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-stone-500 flex items-center justify-between">
              <span>Bisher erreicht</span>
              <span className="font-mono text-stone-700 dark:text-stone-300">{completedEcts} ECTS</span>
            </label>
            <input
              type="number"
              min={0}
              max={degreeTotalEcts}
              value={completedEcts}
              onChange={(e) => setCompletedEcts(Number(e.target.value) || 0)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 text-sm font-bold focus:outline-none focus:border-[#E5322D]"
            />
          </div>

          {/* 3. Aktueller Notendurchschnitt */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-stone-500 flex items-center justify-between">
              <span>Aktueller Schnitt</span>
              <span className="font-mono text-stone-700 dark:text-stone-300">{currentGpa.toFixed(2)}</span>
            </label>
            <input
              type="number"
              min={1.0}
              max={4.0}
              step={0.1}
              value={currentGpa}
              onChange={(e) => setCurrentGpa(Number(e.target.value) || 2.0)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 text-sm font-bold focus:outline-none focus:border-[#E5322D]"
            />
          </div>

          {/* 4. Gewünschte Abschlussnote */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#E5322D] flex items-center justify-between">
              <span>Wunschnote (Ziel)</span>
              <span className="font-mono font-black">{targetGpa.toFixed(1)}</span>
            </label>
            <input
              type="number"
              min={1.0}
              max={4.0}
              step={0.1}
              value={targetGpa}
              onChange={(e) => setTargetGpa(Number(e.target.value) || 1.7)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FDF2F2] dark:bg-[#381B1A] border-2 border-[#E5322D] text-sm font-black text-[#E5322D] focus:outline-none"
            />
          </div>
        </div>

        {/* Sliders for Interactive Quick Exploration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-stone-100 dark:border-stone-800">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-stone-600 dark:text-stone-400">Fortschritt im Studium ({Math.round((completedEcts / degreeTotalEcts) * 100)} %)</span>
              <span className="font-mono">{completedEcts} von {degreeTotalEcts} ECTS</span>
            </div>
            <input
              type="range"
              min={0}
              max={degreeTotalEcts}
              step={5}
              value={completedEcts}
              onChange={(e) => setCompletedEcts(Number(e.target.value))}
              className="w-full accent-[#E5322D] cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-stone-600 dark:text-stone-400">Wunschnote justieren</span>
              <span className="font-mono text-[#E5322D] font-extrabold">{targetGpa.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={1.0}
              max={3.5}
              step={0.1}
              value={targetGpa}
              onChange={(e) => setTargetGpa(Number(e.target.value))}
              className="w-full accent-[#E5322D] cursor-pointer"
            />
          </div>
        </div>

        {/* Accordion / Optional Advanced Settings: Thesis & Streichnoten */}
        <div className="pt-4 border-t border-stone-100 dark:border-stone-800 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Thesis Option */}
          <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#201E1C] border border-stone-200 dark:border-stone-800 space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasThesis}
                  onChange={(e) => setHasThesis(e.target.checked)}
                  className="rounded text-[#E5322D] focus:ring-[#E5322D]"
                />
                <span className="text-xs font-extrabold text-[#1C1917] dark:text-white">
                  Abschlussarbeit gesondert gewichten
                </span>
              </label>
              <GraduationCap className="w-4 h-4 text-stone-400" />
            </div>

            {hasThesis && (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="text-[11px] font-bold text-stone-500">Thesis ECTS</label>
                  <input
                    type="number"
                    min={6}
                    max={30}
                    value={thesisEcts}
                    onChange={(e) => setThesisEcts(Number(e.target.value) || 12)}
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-stone-500">Erwartete Thesis-Note</label>
                  <input
                    type="number"
                    min={1.0}
                    max={4.0}
                    step={0.1}
                    value={expectedThesisGrade}
                    onChange={(e) => setExpectedThesisGrade(Number(e.target.value) || 1.3)}
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs font-bold"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Streichnoten / Freiversuch Option */}
          <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#201E1C] border border-stone-200 dark:border-stone-800 space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasDroppedCredits}
                  onChange={(e) => setHasDroppedCredits(e.target.checked)}
                  className="rounded text-[#E5322D] focus:ring-[#E5322D]"
                />
                <span className="text-xs font-extrabold text-[#1C1917] dark:text-white">
                  Streichnoten nach Prüfungsordnung nutzen
                </span>
              </label>
              <HelpCircle className="w-4 h-4 text-stone-400" />
            </div>

            {hasDroppedCredits && (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="text-[11px] font-bold text-stone-500">Gestrichene ECTS</label>
                  <input
                    type="number"
                    min={0}
                    max={30}
                    value={droppedCredits}
                    onChange={(e) => setDroppedCredits(Number(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-stone-500">Schnitt d. gestrichenen Fächer</label>
                  <input
                    type="number"
                    min={2.0}
                    max={4.0}
                    step={0.1}
                    value={droppedAverageGrade}
                    onChange={(e) => setDroppedAverageGrade(Number(e.target.value) || 3.7)}
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs font-bold"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Primary Result & Feasibility Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg space-y-6 ${badge.color}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/80 dark:bg-black/40 flex items-center justify-center shrink-0">
              {badge.icon}
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider opacity-80">
                Machbarkeits-Analyse
              </span>
              <h3 className="text-xl sm:text-2xl font-black">{badge.label}</h3>
            </div>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-[#1A1917] text-[#1C1917] dark:text-white text-xs font-extrabold shadow-sm hover:scale-105 transition-transform cursor-pointer shrink-0 self-start sm:self-auto"
          >
            {copiedShare ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>In die Zwischenablage kopiert!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-[#E5322D]" />
                <span>Ergebnis teilen (WhatsApp / Web)</span>
              </>
            )}
          </button>
        </div>

        <p className="text-sm sm:text-base leading-relaxed font-medium">
          {badge.desc}
        </p>

        {/* 3 Scenario Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Card 1: Best Case */}
          <div className="p-4 rounded-2xl bg-white/90 dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 text-[#1C1917] dark:text-white space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Best-Case Szenario (Ø 1,0)
            </span>
            <div className="text-2xl font-black">{simulation.bestPossibleGpa.toFixed(2)}</div>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 leading-snug">
              Wenn du in allen restlichen {simulation.remainingTotalEcts} ECTS und der Thesis eine glatte 1,0 erzielst.
            </p>
          </div>

          {/* Card 2: Required Target Case */}
          <div className="p-4 rounded-2xl bg-[#FDF2F2] dark:bg-[#331818] border-2 border-[#E5322D] text-[#1C1917] dark:text-white space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E5322D]">
              Benötigter Rest-Schnitt
            </span>
            <div className="text-2xl font-black text-[#E5322D]">
              {simulation.targetAchievable && simulation.requiredRemainingGpa !== null
                ? `Ø ${simulation.requiredRemainingGpa.toFixed(2)}`
                : simulation.targetAchievable
                ? "Ziel erreicht!"
                : "Nicht erreichbar"}
            </div>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 leading-snug">
              Erforderliche Durchschnittsnote in den verbleibenden {simulation.remainingCourseworkEcts} Prüfungs-ECTS.
            </p>
          </div>

          {/* Card 3: Worst Case Floor */}
          <div className="p-4 rounded-2xl bg-white/90 dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 text-[#1C1917] dark:text-white space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
              Worst-Case Puffer (Ø 4,0)
            </span>
            <div className="text-2xl font-black">{simulation.worstPossibleGpa.toFixed(2)}</div>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 leading-snug">
              Deine garantierte Endnote, falls du in allen verbleibenden Modulen lediglich mit 4,0 bestehst.
            </p>
          </div>
        </div>
      </div>

      {/* Graduation Degree Classification Scale */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 shadow-sm space-y-5">
        <h3 className="text-lg font-black flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <span>Deutsche Notenskala & Abschlussprädikate laut Prüfungsordnung</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className={`p-3.5 rounded-2xl border ${targetGpa <= 1.5 ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 font-bold" : "bg-[#FAF9F5] dark:bg-[#201E1C] border-stone-200 dark:border-stone-800"}`}>
            <span className="text-[10px] font-extrabold uppercase text-emerald-600 dark:text-emerald-400">1,0 – 1,5</span>
            <div className="text-sm font-black mt-0.5">Sehr gut</div>
            <p className="text-[10px] text-stone-500 mt-1">Hervorragende Leistung (Oft Voraussetzung für Spitzen-Stipendien)</p>
          </div>

          <div className={`p-3.5 rounded-2xl border ${targetGpa > 1.5 && targetGpa <= 2.5 ? "bg-blue-50 dark:bg-blue-950/40 border-blue-500 font-bold" : "bg-[#FAF9F5] dark:bg-[#201E1C] border-stone-200 dark:border-stone-800"}`}>
            <span className="text-[10px] font-extrabold uppercase text-blue-600 dark:text-blue-400">1,6 – 2,5</span>
            <div className="text-sm font-black mt-0.5">Gut</div>
            <p className="text-[10px] text-stone-500 mt-1">Erfüllt reguläre Master-Zulassungsvoraussetzungen (NC &gt; 2,5)</p>
          </div>

          <div className={`p-3.5 rounded-2xl border ${targetGpa > 2.5 && targetGpa <= 3.5 ? "bg-amber-50 dark:bg-amber-950/40 border-amber-500 font-bold" : "bg-[#FAF9F5] dark:bg-[#201E1C] border-stone-200 dark:border-stone-800"}`}>
            <span className="text-[10px] font-extrabold uppercase text-amber-600 dark:text-amber-400">2,6 – 3,5</span>
            <div className="text-sm font-black mt-0.5">Befriedigend</div>
            <p className="text-[10px] text-stone-500 mt-1">Durchschnittliche Leistung im Ingenieur- & Naturwissenschaftsbereich</p>
          </div>

          <div className={`p-3.5 rounded-2xl border ${targetGpa > 3.5 ? "bg-rose-50 dark:bg-rose-950/40 border-rose-500 font-bold" : "bg-[#FAF9F5] dark:bg-[#201E1C] border-stone-200 dark:border-stone-800"}`}>
            <span className="text-[10px] font-extrabold uppercase text-rose-600 dark:text-rose-400">3,6 – 4,0</span>
            <div className="text-sm font-black mt-0.5">Ausreichend</div>
            <p className="text-[10px] text-stone-500 mt-1">Erfüllt die Mindestanforderungen für den Studienabschluss</p>
          </div>
        </div>
      </div>

      {/* CTA To Curricula & Modulhandbuch-Verzeichnis */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-[#1C1917] to-[#292524] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold">
            <Sparkles className="w-4 h-4 fill-amber-400" />
            <span>Verifizierte DACH-Curricula & PO-Prüfung</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black">
            Möchtest du deine offenen Module strukturiert planen?
          </h3>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
            Überprüfe in KarriereBuch dein konkretes Modulhandbuch: Vermeide WiSe/SoSe-Turnusfallen, identifiziere Klausur-Engpässe und behalte deine ECTS-Noten automatisch im Blick.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
          <Link
            href="/studiengaenge"
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#E5322D] hover:bg-[#c92622] text-white text-xs font-black shadow-lg transition-transform active:scale-95 text-center flex items-center justify-center gap-2"
          >
            <span>600 Studiengänge ansehen</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/rechner"
            className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-extrabold border border-white/20 transition-colors text-center"
          >
            ECTS-Workload-Rechner
          </Link>
        </div>
      </div>
    </div>
  );
}
