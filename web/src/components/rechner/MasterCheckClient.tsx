"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Compass,
  GraduationCap,
  Info,
  Layers,
  Scale,
  Search,
  Sliders,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";

export interface BachelorProgramSummary {
  slug: string;
  shortLabel: string;
  degreeShort: string;
  degreeType: string;
  universityShort: string;
  country: "DE" | "AT" | "CH";
  category: string;
  credits: number;
  semesters: number;
  mathStatsEcts: number;
  csTechEcts: number;
  coreDomainEcts: number;
  thesisEcts: number;
  electiveEcts: number;
}

interface MasterTargetModel {
  id: string;
  university: string;
  title: string;
  country: "DE" | "AT" | "CH";
  masterEcts: 90 | 120;
  semesters: number;
  minBachelorEcts: number;
  maxGpaCutoff: number;
  minMathEcts: number;
  minCsEcts: number;
  minCoreEcts: number;
  maxAuflagenEcts: number;
  domainFamily: "cs" | "econ" | "eng" | "general";
  admissionType: string;
  highlights: string[];
}

const MASTER_TARGET_MODELS: MasterTargetModel[] = [
  {
    id: "tum-informatik-msc",
    university: "TU München (TUM)",
    title: "M.Sc. Informatik",
    country: "DE",
    masterEcts: 120,
    semesters: 4,
    minBachelorEcts: 180,
    maxGpaCutoff: 2.3,
    minMathEcts: 24,
    minCsEcts: 55,
    minCoreEcts: 75,
    maxAuflagenEcts: 30,
    domainFamily: "cs",
    admissionType: "Eignungsverfahren (Punktesystem)",
    highlights: [
      "Zweistufiges Eignungsverfahren (Curriculums-Abgleich + Bachelornote + ggf. Test/Gespräch)",
      "Theoretische Informatik, Algorithmen & Diskrete Strukturen werden stark gewichtet",
      "Fehlende Pflichtinhalte führen zu bis zu 30 ECTS Auflagen im ersten Masterjahr",
    ],
  },
  {
    id: "eth-cs-msc",
    university: "ETH Zürich",
    title: "M.Sc. Computer Science",
    country: "CH",
    masterEcts: 120,
    semesters: 4,
    minBachelorEcts: 180,
    maxGpaCutoff: 1.5,
    minMathEcts: 30,
    minCsEcts: 70,
    minCoreEcts: 95,
    maxAuflagenEcts: 30,
    domainFamily: "cs",
    admissionType: "Selektives Zulassungsverfahren",
    highlights: [
      "Sehr strenges Auswahlverfahren (Top-Abschluss, Empfehlungsschreiben, Motivationsschreiben)",
      "Hoher Anspruch an formale Mathematik, Stochastik & theoretische Informatik",
      "Auflagen im Umfang von max. 30 ECTS müssen fristgerecht nachgeholt werden",
    ],
  },
  {
    id: "rwth-data-science-msc",
    university: "RWTH Aachen",
    title: "M.Sc. Data Science",
    country: "DE",
    masterEcts: 120,
    semesters: 4,
    minBachelorEcts: 180,
    maxGpaCutoff: 2.5,
    minMathEcts: 26,
    minCsEcts: 32,
    minCoreEcts: 60,
    maxAuflagenEcts: 18,
    domainFamily: "cs",
    admissionType: "Fachliche Überprüfung + Auflagenlimit",
    highlights: [
      "Verlangt fundierte Nachweise in Analysis, Linearer Algebra, Stochastik & Informatik",
      "Offen für Informatik-, Mathematik- und Physik-Absolvent*innen bei passendem Schwerpunkt",
      "Geringeres Auflagenlimit — fehlen zu viele Basics, folgt oft direkte Ablehnung",
    ],
  },
  {
    id: "lmu-bwl-msc",
    university: "LMU München",
    title: "M.Sc. Betriebswirtschaftslehre",
    country: "DE",
    masterEcts: 120,
    semesters: 4,
    minBachelorEcts: 180,
    maxGpaCutoff: 2.3,
    minMathEcts: 15,
    minCsEcts: 0,
    minCoreEcts: 75,
    maxAuflagenEcts: 0,
    domainFamily: "econ",
    admissionType: "Eignungsverfahren (kein Auflagenpuffer)",
    highlights: [
      "Erfordert i. d. R. mind. 75–90 ECTS aus BWL/VWL/Quantitativen Methoden",
      "Zulassungsbeschränkte WiWi-Master vergeben üblicherweise keine nachträglichen Auflagen",
      "Rechtzeitige Wahl von Finance-, Statistik- und Ökonometrie-Modulen im Bachelor entscheidend",
    ],
  },
  {
    id: "mannheim-mmm",
    university: "Universität Mannheim",
    title: "M.Sc. Management (MMM)",
    country: "DE",
    masterEcts: 120,
    semesters: 4,
    minBachelorEcts: 180,
    maxGpaCutoff: 2.1,
    minMathEcts: 12,
    minCsEcts: 0,
    minCoreEcts: 36,
    maxAuflagenEcts: 0,
    domainFamily: "econ",
    admissionType: "Ranking (Note + GMAT/GRE + Fachanteil)",
    highlights: [
      "Flexibel bei nur 36 ECTS WiWi-Basis (auch für Wirtschaftsingenieure / Quereinsteiger)",
      "Starke Selektion über gewichteten Punktwert aus Bachelornote & GMAT/GRE",
      "Auslandssemester und statistische Methoden bringen entscheidende Zusatzpunkte",
    ],
  },
  {
    id: "kit-maschinenbau-msc",
    university: "KIT Karlsruhe",
    title: "M.Sc. Maschinenbau",
    country: "DE",
    masterEcts: 120,
    semesters: 4,
    minBachelorEcts: 180,
    maxGpaCutoff: 2.7,
    minMathEcts: 24,
    minCsEcts: 6,
    minCoreEcts: 80,
    maxAuflagenEcts: 30,
    domainFamily: "eng",
    admissionType: "Zugangsvoraussetzungen + Auflagen bis 30 ECTS",
    highlights: [
      "Prüft tiefgehend Höhere Mathematik, Technische Mechanik, Thermodynamik & Konstruktion",
      "Für 210-ECTS FH/HAW-Absolvent*innen: oft bis zu 30 ECTS Theorie-Auflagen möglich",
      "Bologna-Gesamtbilanz erreicht bei 210 + 120 überdurchschnittliche 330 ECTS",
    ],
  },
  {
    id: "tu-wien-inf-msc",
    university: "TU Wien",
    title: "M.Sc. Software Engineering & Internet Computing",
    country: "AT",
    masterEcts: 120,
    semesters: 4,
    minBachelorEcts: 180,
    maxGpaCutoff: 2.8,
    minMathEcts: 18,
    minCsEcts: 50,
    minCoreEcts: 68,
    maxAuflagenEcts: 30,
    domainFamily: "cs",
    admissionType: "Gleichwertigkeitsprüfung (AT Bologna)",
    highlights: [
      "Direkter Zugang mit facheinschlägigem TU-Bachelor an österreichischen Universitäten",
      "Bei FH- oder Auslandscurricula: Bescheid mit bis zu 30 ECTS Ergänzungsprüfungen",
      "180 ECTS Bachelor + 120 ECTS Master erfüllen genau das 300-ECTS-Bologna-Ziel",
    ],
  },
  {
    id: "hsg-mbf-msc",
    university: "Universität St. Gallen (HSG)",
    title: "M.Sc. Banking & Finance (MBF, 90 ECTS)",
    country: "CH",
    masterEcts: 90,
    semesters: 3,
    minBachelorEcts: 180,
    maxGpaCutoff: 1.8,
    minMathEcts: 18,
    minCsEcts: 6,
    minCoreEcts: 60,
    maxAuflagenEcts: 12,
    domainFamily: "econ",
    admissionType: "Strenges Ranking + 90-ECTS-Modell",
    highlights: [
      "Achtung 3-Semester-Master (90 ECTS): Ergibt mit 180-ECTS-Bachelor nur 270 Gesamt-ECTS!",
      "Für manche Promotionen oder deutsche Laufbahnen (höherer Dienst) fehlen dann 30 ECTS",
      "Perfekte Ergänzung für 210-ECTS-Bachelor (210 + 90 = 300 ECTS Punktlandung)",
    ],
  },
];

interface MasterCheckClientProps {
  bachelorPrograms: BachelorProgramSummary[];
}

export default function MasterCheckClient({
  bachelorPrograms,
}: MasterCheckClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialBachelorSlug = searchParams.get("bachelor") || "";
  const initialBachelor = useMemo(
    () => bachelorPrograms.find((p) => p.slug === initialBachelorSlug) ?? null,
    [bachelorPrograms, initialBachelorSlug]
  );

  const [selectedBachelorSlug, setSelectedBachelorSlug] = useState<string>(
    initialBachelor?.slug || ""
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);

  const [selectedMasterId, setSelectedMasterId] = useState<string>(
    MASTER_TARGET_MODELS[0].id
  );
  const [customMasterEcts, setCustomMasterEcts] = useState<90 | 120>(120);

  // User editable academic profile state
  const [bachelorEcts, setBachelorEcts] = useState<number>(
    initialBachelor?.credits || 180
  );
  const [gpa, setGpa] = useState<number>(2.1);
  const [mathEcts, setMathEcts] = useState<number>(
    initialBachelor?.mathStatsEcts ?? 24
  );
  const [csEcts, setCsEcts] = useState<number>(
    initialBachelor?.csTechEcts ?? 62
  );
  const [coreEcts, setCoreEcts] = useState<number>(
    initialBachelor?.coreDomainEcts ?? 90
  );
  const [extraEcts, setExtraEcts] = useState<number>(0);

  const targetMaster = useMemo(
    () =>
      MASTER_TARGET_MODELS.find((m) => m.id === selectedMasterId) ||
      MASTER_TARGET_MODELS[0],
    [selectedMasterId]
  );

  // Sync master ECTS when changing target master template
  useEffect(() => {
    setCustomMasterEcts(targetMaster.masterEcts);
  }, [targetMaster]);

  const applyBachelorProgram = (prog: BachelorProgramSummary) => {
    setSelectedBachelorSlug(prog.slug);
    setBachelorEcts(prog.credits);
    setMathEcts(prog.mathStatsEcts);
    setCsEcts(prog.csTechEcts);
    setCoreEcts(prog.coreDomainEcts);
    setIsSelectorOpen(false);
    setSearchQuery("");

    // Auto-pick a matching target master domain if helpful
    if (prog.category === "wirtschaft_recht" && targetMaster.domainFamily === "cs") {
      setSelectedMasterId("lmu-bwl-msc");
    } else if (
      prog.category === "maschinenbau_ing" &&
      targetMaster.domainFamily === "cs"
    ) {
      setSelectedMasterId("kit-maschinenbau-msc");
    } else if (prog.category === "informatik_it" && targetMaster.domainFamily !== "cs") {
      setSelectedMasterId("tum-informatik-msc");
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set("bachelor", prog.slug);
    router.replace(`/master-check?${params.toString()}`, { scroll: false });
  };

  const selectedBachelorObj = useMemo(
    () => bachelorPrograms.find((p) => p.slug === selectedBachelorSlug) || null,
    [bachelorPrograms, selectedBachelorSlug]
  );

  const filteredBachelors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return bachelorPrograms.slice(0, 40);
    return bachelorPrograms
      .filter(
        (p) =>
          p.shortLabel.toLowerCase().includes(q) ||
          p.universityShort.toLowerCase().includes(q) ||
          p.degreeShort.toLowerCase().includes(q)
      )
      .slice(0, 40);
  }, [bachelorPrograms, searchQuery]);

  // Core simulation math
  const simulation = useMemo(() => {
    const mathGap = Math.max(0, targetMaster.minMathEcts - mathEcts);
    const csGap = Math.max(0, targetMaster.minCsEcts - csEcts);
    const coreGap = Math.max(0, targetMaster.minCoreEcts - coreEcts);

    // Avoid double-counting overlap between math/cs and total domain core:
    // take the larger of summed specific pillar gaps or overall core gap
    const combinedSpecificGap = mathGap + csGap;
    const estimatedAuflagen = Math.max(combinedSpecificGap, coreGap);

    const gpaDiff = Number((gpa - targetMaster.maxGpaCutoff).toFixed(2));
    const hasGpaPass = gpa <= targetMaster.maxGpaCutoff;
    const hasBorderlineGpa = gpa > targetMaster.maxGpaCutoff && gpa <= targetMaster.maxGpaCutoff + 0.3;

    const withinAuflagenCap = estimatedAuflagen <= targetMaster.maxAuflagenEcts;
    const bachelorEctsOk = bachelorEcts >= targetMaster.minBachelorEcts;

    const totalCombinedEcts = bachelorEcts + customMasterEcts + extraEcts;
    const bolognaDiff300 = totalCombinedEcts - 300;

    let overallStatus: "direct" | "auflagen" | "critical" = "direct";
    let statusHeadline = "Gute Direktzulassungs-Chancen";
    let statusDetail =
      "Deine Fach-ECTS, dein Noten-Richtwert und die Bologna-ECTS decken die typischen Anforderungen dieses Ziel-Masters ab.";

    if (!bachelorEctsOk || !withinAuflagenCap || (!hasGpaPass && !hasBorderlineGpa)) {
      overallStatus = "critical";
      statusHeadline = "Kritische Zulassungs-Hürde erkannt";
      if (!withinAuflagenCap) {
        statusDetail = `Geschätzter Nachholbedarf (~${estimatedAuflagen} ECTS) überschreitet das typische Auflagen-Maximum (${targetMaster.maxAuflagenEcts} ECTS). Es droht eine formale Ablehnung.`;
      } else if (!hasGpaPass && !hasBorderlineGpa) {
        statusDetail = `Dein Schnitt (${gpa.toFixed(1).replace(".", ",")}) liegt spürbar über dem üblichen Richtwert (≤ ${targetMaster.maxGpaCutoff.toFixed(1).replace(".", ",")}). Kompensation über Eignungstest/GMAT oder Alternativ-Unis prüfen.`;
      } else {
        statusDetail = "Die Mindest-ECTS im Bachelor reichen für diesen Master noch nicht aus.";
      }
    } else if (estimatedAuflagen > 0 || hasBorderlineGpa) {
      overallStatus = "auflagen";
      statusHeadline =
        estimatedAuflagen > 0
          ? `Zulassung voraussichtlich mit Auflagen (~${estimatedAuflagen} ECTS)`
          : "Knapper Schnitt — Eignungsverfahren entscheidend";
      statusDetail =
        estimatedAuflagen > 0
          ? `Dir fehlen voraussichtlich ca. ${estimatedAuflagen} ECTS in Basis-/Kernfächern. Das liegt innerhalb des typischen Auflagen-Rahmens (max. ${targetMaster.maxAuflagenEcts} ECTS).`
          : "Fachlich passt dein Profil gut, allerdings liegt dein Schnitt im Grenzbereich des Eignungsverfahrens (Test/Essay/Wahlmodule optimieren).";
    }

    // Build concrete recommendations
    const recommendations: string[] = [];

    if (mathGap > 0) {
      recommendations.push(
        `Mathe/Statistik stärken: Es fehlen ca. ${mathGap} ECTS. Belege noch im 5./6. Semester Wahlpflichtmodule wie Numerik, Stochastik, Lineare Algebra oder Ökonometrie.`
      );
    }
    if (csGap > 0) {
      recommendations.push(
        `Informatik-/Tech-Basis ausbauen: ${csGap} ECTS Lücke erkannt. Plane Kurse in Algorithmen & Datenstrukturen, Datenbanken oder Software Engineering ein.`
      );
    }
    if (coreGap > 0 && coreGap > combinedSpecificGap) {
      recommendations.push(
        `Kernfach-Quote anheben: Insgesamt fehlen noch ${coreGap} ECTS im Kernbereich (${targetMaster.minCoreEcts} ECTS Richtwert). Nutze freie Wahlbereiche gezielt fachnah stattfachfremd.`
      );
    }
    if (bolognaDiff300 < 0) {
      recommendations.push(
        `300-ECTS-Lücke (${totalCombinedEcts} statt 300 ECTS): Mit ${bachelorEcts} Bachelor-ECTS + ${customMasterEcts} Master-ECTS erreichst du nur ${totalCombinedEcts} ECTS. Für eine Promotion oder TVöD E13+ empfiehlt sich ein 120-ECTS-Master oder +${Math.abs(bolognaDiff300)} ECTS Zusatzleistung.`
      );
    } else if (bolognaDiff300 > 0) {
      recommendations.push(
        `${totalCombinedEcts} Gesamt-ECTS (${bolognaDiff300} ECTS über 300-ECTS-Marke): Prüfe bei einem ${customMasterEcts}-ECTS-Master, ob du aus einem 210er-Bachelor bis zu 30 ECTS anerkennen lassen oder auf einen 90-ECTS-Master wechseln kannst.`
      );
    }
    if (!hasGpaPass) {
      recommendations.push(
        `Notenhebel nutzen: Durch stark gewichtete Abschlussarbeit (12–15 ECTS) & Wahlmodule kannst du im Abschlussnoten-Rechner gezielt die Zielmarke ≤ ${targetMaster.maxGpaCutoff.toFixed(1).replace(".", ",")} simulieren.`
      );
    }
    if (recommendations.length === 0) {
      recommendations.push(
        "Optimal aufgestellt: Bereite frühzeitig dein Modulhandbuch (Kursbeschreibungen auf Deutsch/Englisch) sowie fristgerechte Bewerbungsunterlagen (Bewerbungsportal & ggf. VPD/uni-assist) vor."
      );
    }

    return {
      mathGap,
      csGap,
      coreGap,
      estimatedAuflagen,
      gpaDiff,
      hasGpaPass,
      hasBorderlineGpa,
      withinAuflagenCap,
      totalCombinedEcts,
      bolognaDiff300,
      overallStatus,
      statusHeadline,
      statusDetail,
      recommendations,
    };
  }, [
    bachelorEcts,
    coreEcts,
    csEcts,
    customMasterEcts,
    extraEcts,
    gpa,
    mathEcts,
    targetMaster,
  ]);

  // Helper to convert DE GPA (1.0-4.0) to approximate CH note (6.0-4.0)
  const approxSwissGrade = useMemo(() => {
    const ch = 6 - ((gpa - 1) / 3) * 2;
    return Math.min(6, Math.max(4, ch)).toFixed(2);
  }, [gpa]);

  return (
    <div className="space-y-8">
      {/* Top 2-Column Configuration Bar: Bachelor Source & Master Target */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: Dein Bachelor-Ausgangsprofil */}
        <div className="bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 block">
                    Schritt 1 · Ausgangspunkt
                  </span>
                  <h2 className="text-base font-extrabold text-[#1C1917] dark:text-white">
                    Dein Bachelor-Studiengang
                  </h2>
                </div>
              </div>
              {selectedBachelorObj && (
                <button
                  type="button"
                  onClick={() => setSelectedBachelorSlug("")}
                  className="text-xs font-semibold text-stone-500 hover:text-[#E5322D] transition-colors cursor-pointer"
                >
                  Zurücksetzen
                </button>
              )}
            </div>

            {/* Searchable Bachelor Program Picker */}
            <div className="relative mb-4">
              <button
                type="button"
                onClick={() => setIsSelectorOpen((prev) => !prev)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-700 text-left hover:border-[#E5322D] transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#1C1917] dark:text-white truncate">
                    {selectedBachelorObj
                      ? selectedBachelorObj.shortLabel
                      : "Bachelor aus 650+ Curricula importieren (optional)"}
                  </div>
                  <div className="text-[11px] text-stone-500 truncate mt-0.5">
                    {selectedBachelorObj
                      ? `${selectedBachelorObj.credits} ECTS · ${selectedBachelorObj.semesters} Sem. · ${selectedBachelorObj.mathStatsEcts} Mathe · ${selectedBachelorObj.csTechEcts} CS`
                      : "Übernimmt echte Modul-ECTS automatisch in die Regler unten"}
                  </div>
                </div>
                <Search className="w-4 h-4 text-stone-400 shrink-0" />
              </button>

              {isSelectorOpen && (
                <div className="absolute z-30 mt-2 w-full bg-white dark:bg-[#1E1E1E] border border-stone-200 dark:border-stone-700 rounded-2xl shadow-xl p-3">
                  <div className="relative mb-2">
                    <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Uni oder Studiengang suchen (z. B. TUM Informatik, Mannheim BWL)..."
                      autoFocus
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#FAF9F5] dark:bg-[#121212] border border-stone-200 dark:border-stone-700 text-[#1C1917] dark:text-white focus:outline-none focus:border-[#E5322D]"
                    />
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-1">
                    {filteredBachelors.length === 0 ? (
                      <div className="text-xs text-stone-500 py-4 text-center">
                        Kein passender Bachelor gefunden. Passe die ECTS-Regler einfach manuell an.
                      </div>
                    ) : (
                      filteredBachelors.map((prog) => (
                        <button
                          key={prog.slug}
                          type="button"
                          onClick={() => applyBachelorProgram(prog)}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                            prog.slug === selectedBachelorSlug
                              ? "bg-red-50 dark:bg-red-950/30 text-[#E5322D] font-bold"
                              : "hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-200"
                          }`}
                        >
                          <span className="truncate font-semibold">{prog.shortLabel}</span>
                          <span className="text-[10px] font-mono text-stone-500 shrink-0">
                            {prog.credits} ECTS
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Bachelor ECTS Presets */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100 dark:border-stone-800">
            <span className="text-[11px] font-bold text-stone-500 mr-1">
              Schnellwahl Bachelor-Umfang:
            </span>
            {[180, 210, 240].map((ects) => (
              <button
                key={ects}
                type="button"
                onClick={() => setBachelorEcts(ects)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  bachelorEcts === ects
                    ? "bg-[#1C1917] dark:bg-white text-white dark:text-[#1C1917]"
                    : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700"
                }`}
              >
                {ects} ECTS ({ects / 30} Sem.)
              </button>
            ))}
          </div>
        </div>

        {/* Card 2: Ziel-Master-Programm */}
        <div className="bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-950/50 text-[#E5322D] flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 block">
                    Schritt 2 · Ziel-Master
                  </span>
                  <h2 className="text-base font-extrabold text-[#1C1917] dark:text-white">
                    DACH Referenz-Master wählen
                  </h2>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                {targetMaster.country} · {customMasterEcts} ECTS
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              {MASTER_TARGET_MODELS.map((m) => {
                const active = m.id === selectedMasterId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMasterId(m.id)}
                    className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? "bg-[#E5322D]/8 border-[#E5322D] text-[#E5322D] shadow-xs"
                        : "bg-[#FAF9F5] dark:bg-[#121212] border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-stone-400"
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wide opacity-75 truncate">
                      {m.university}
                    </div>
                    <div className="text-xs font-extrabold leading-tight mt-0.5 line-clamp-2">
                      {m.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100 dark:border-stone-800">
            <span className="text-[11px] font-semibold text-stone-500">
              {targetMaster.admissionType}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-stone-500">Master-ECTS:</span>
              {([90, 120] as const).map((ects) => (
                <button
                  key={ects}
                  type="button"
                  onClick={() => setCustomMasterEcts(ects)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    customMasterEcts === ects
                      ? "bg-[#E5322D] text-white"
                      : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
                  }`}
                >
                  {ects} ECTS
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Workspace: Sliders Left + Diagnostic Scorecard Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 5 cols: Academic Parameter Sliders */}
        <div className="lg:col-span-5 bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100 dark:border-stone-800">
            <Sliders className="w-4 h-4 text-[#E5322D]" />
            <h3 className="text-sm font-extrabold text-[#1C1917] dark:text-white">
              Deine Leistungs- & Modul-Parameter
            </h3>
          </div>

          {/* Slider 1: Bachelor ECTS */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-stone-700 dark:text-stone-200">
                Bachelor-Umfang (ECTS)
              </span>
              <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                {bachelorEcts} ECTS
              </span>
            </div>
            <input
              type="range"
              min={150}
              max={240}
              step={5}
              value={bachelorEcts}
              onChange={(e) => setBachelorEcts(Number(e.target.value))}
              className="w-full accent-[#E5322D] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400 font-medium mt-0.5">
              <span>150</span>
              <span>180 (6 Sem.)</span>
              <span>210 (7 Sem.)</span>
              <span>240</span>
            </div>
          </div>

          {/* Slider 2: GPA */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-stone-700 dark:text-stone-200">
                Voraussichtliche Bachelornote (DE/AT)
              </span>
              <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                {gpa.toFixed(1).replace(".", ",")} <span className="text-stone-400 font-normal">(≈ CH {approxSwissGrade})</span>
              </span>
            </div>
            <input
              type="range"
              min={1.0}
              max={4.0}
              step={0.1}
              value={gpa}
              onChange={(e) => setGpa(Number(e.target.value))}
              className="w-full accent-[#E5322D] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400 font-medium mt-0.5">
              <span>1,0 (Sehr gut)</span>
              <span>2,0 (Gut)</span>
              <span>3,0</span>
              <span>4,0</span>
            </div>
          </div>

          {/* Slider 3: Mathe / Statistik ECTS */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-stone-700 dark:text-stone-200">
                Mathematik, Statistik & Theorie
              </span>
              <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                {mathEcts} / {targetMaster.minMathEcts} ECTS
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={60}
              step={1}
              value={mathEcts}
              onChange={(e) => setMathEcts(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          {/* Slider 4: CS / Tech ECTS */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-stone-700 dark:text-stone-200">
                Informatik, Daten & Programmierung
              </span>
              <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                {csEcts} / {targetMaster.minCsEcts} ECTS
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={120}
              step={1}
              value={csEcts}
              onChange={(e) => setCsEcts(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          {/* Slider 5: Domain Core ECTS */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-stone-700 dark:text-stone-200">
                Fachspezifische Kern-ECTS gesamt
              </span>
              <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                {coreEcts} / {targetMaster.minCoreEcts} ECTS
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={150}
              step={1}
              value={coreEcts}
              onChange={(e) => setCoreEcts(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          {/* Slider 6: Additional Bridge ECTS */}
          <div className="pt-2 border-t border-stone-100 dark:border-stone-800">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-stone-700 dark:text-stone-200">
                Zusatz- / Brücken-ECTS (Praktikum/Ausland)
              </span>
              <span className="font-mono font-extrabold text-[#1C1917] dark:text-white">
                +{extraEcts} ECTS
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={30}
              step={5}
              value={extraEcts}
              onChange={(e) => setExtraEcts(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Right 7 cols: Admission Traffic Light, 300-ECTS Bologna Balance, Breakdown & Tips */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status Banner Card */}
          <div
            className={`rounded-3xl p-6 border shadow-sm ${
              simulation.overallStatus === "direct"
                ? "bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50"
                : simulation.overallStatus === "auflagen"
                ? "bg-amber-50/80 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50"
                : "bg-red-50/80 dark:bg-red-950/20 border-red-200 dark:border-red-900/50"
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  simulation.overallStatus === "direct"
                    ? "bg-emerald-600 text-white"
                    : simulation.overallStatus === "auflagen"
                    ? "bg-amber-500 text-white"
                    : "bg-[#E5322D] text-white"
                }`}
              >
                {simulation.overallStatus === "direct" ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : simulation.overallStatus === "auflagen" ? (
                  <AlertTriangle className="w-6 h-6" />
                ) : (
                  <XCircle className="w-6 h-6" />
                )}
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-75">
                  Prognose für {targetMaster.university} · {targetMaster.title}
                </div>
                <h3 className="text-xl font-black text-[#1C1917] dark:text-white mt-0.5">
                  {simulation.statusHeadline}
                </h3>
                <p className="text-sm text-stone-700 dark:text-stone-300 mt-2 leading-relaxed">
                  {simulation.statusDetail}
                </p>
              </div>
            </div>

            {/* Key KPI Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-5 border-t border-black/10 dark:border-white/10">
              <div className="bg-white/80 dark:bg-[#121212]/70 rounded-2xl p-3">
                <div className="text-[10px] font-bold uppercase text-stone-500">
                  Geschätzte Auflagen
                </div>
                <div className="text-lg font-black text-[#1C1917] dark:text-white mt-0.5">
                  {simulation.estimatedAuflagen} ECTS
                </div>
                <div className="text-[10px] text-stone-500">
                  Max. erlaubt: {targetMaster.maxAuflagenEcts} ECTS
                </div>
              </div>

              <div className="bg-white/80 dark:bg-[#121212]/70 rounded-2xl p-3">
                <div className="text-[10px] font-bold uppercase text-stone-500">
                  Noten-Check
                </div>
                <div className="text-lg font-black text-[#1C1917] dark:text-white mt-0.5">
                  {gpa.toFixed(1).replace(".", ",")}
                </div>
                <div className="text-[10px] text-stone-500">
                  Richtwert: ≤ {targetMaster.maxGpaCutoff.toFixed(1).replace(".", ",")}
                </div>
              </div>

              <div className="bg-white/80 dark:bg-[#121212]/70 rounded-2xl p-3">
                <div className="text-[10px] font-bold uppercase text-stone-500">
                  Bologna-Bilanz
                </div>
                <div className="text-lg font-black text-[#1C1917] dark:text-white mt-0.5">
                  {simulation.totalCombinedEcts} ECTS
                </div>
                <div className="text-[10px] text-stone-500">
                  {simulation.bolognaDiff300 === 0
                    ? "Punktlandung 300"
                    : simulation.bolognaDiff300 > 0
                    ? `+${simulation.bolognaDiff300} Überschuss`
                    : `${simulation.bolognaDiff300} unter 300`}
                </div>
              </div>

              <div className="bg-white/80 dark:bg-[#121212]/70 rounded-2xl p-3">
                <div className="text-[10px] font-bold uppercase text-stone-500">
                  Master-Dauer
                </div>
                <div className="text-lg font-black text-[#1C1917] dark:text-white mt-0.5">
                  {customMasterEcts === 90 ? "3 Sem." : "4 Sem."}
                </div>
                <div className="text-[10px] text-stone-500">
                  {customMasterEcts} ECTS Master
                </div>
              </div>
            </div>
          </div>

          {/* 300-ECTS Bologna Balance Visualizer */}
          <div className="bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-[#E5322D]" />
                <h3 className="text-sm font-extrabold text-[#1C1917] dark:text-white">
                  300-ECTS Bologna-Bilanz-Check
                </h3>
              </div>
              <span
                className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${
                  simulation.bolognaDiff300 >= 0
                    ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300"
                    : "bg-red-50 dark:bg-red-950/40 text-[#E5322D]"
                }`}
              >
                {simulation.totalCombinedEcts} / 300 ECTS Ziel
              </span>
            </div>

            {/* Stacked Progress Bar */}
            <div className="relative w-full h-8 rounded-2xl bg-stone-100 dark:bg-stone-900 overflow-hidden flex">
              <div
                style={{
                  width: `${Math.min(100, (bachelorEcts / Math.max(300, simulation.totalCombinedEcts)) * 100)}%`,
                }}
                className="h-full bg-indigo-600 flex items-center justify-center text-[11px] font-bold text-white transition-all"
              >
                BA {bachelorEcts}
              </div>
              <div
                style={{
                  width: `${Math.min(100, (customMasterEcts / Math.max(300, simulation.totalCombinedEcts)) * 100)}%`,
                }}
                className="h-full bg-[#E5322D] flex items-center justify-center text-[11px] font-bold text-white transition-all"
              >
                MA {customMasterEcts}
              </div>
              {extraEcts > 0 && (
                <div
                  style={{
                    width: `${Math.min(100, (extraEcts / Math.max(300, simulation.totalCombinedEcts)) * 100)}%`,
                  }}
                  className="h-full bg-amber-500 flex items-center justify-center text-[11px] font-bold text-white transition-all"
                >
                  +{extraEcts}
                </div>
              )}
            </div>

            <p className="text-xs text-stone-600 dark:text-stone-400 mt-3 leading-relaxed">
              {simulation.bolognaDiff300 < 0 ? (
                <>
                  <strong>Achtung ({simulation.totalCombinedEcts} ECTS):</strong> Mit einem 180-ECTS-Bachelor und 90-ECTS-Master fehlen dir <strong>{Math.abs(simulation.bolognaDiff300)} ECTS</strong> bis zum deutschen 300-ECTS-Promotions- und Laufbahnstandard. Plane Brückenmodule oder einen 120-ECTS-Master ein.
                </>
              ) : simulation.bolognaDiff300 === 0 ? (
                <>
                  <strong>Perfekte 300-ECTS-Punktlandung:</strong> Dein Bachelor-Master-Pfad erfüllt exakt das europäische Bologna-Optimum für Promotion, höheren Dienst und internationale Anerkennung.
                </>
              ) : (
                <>
                  <strong>+{simulation.bolognaDiff300} ECTS Überschuss ({simulation.totalCombinedEcts} ECTS):</strong> Durch deinen 210/240-ECTS-Bachelor überschreitest du 300 ECTS. Viele Hochschulen erlauben bei einem 210er-Bachelor eine Anrechnung von bis zu 30 ECTS auf den 120er-Master — oder einen regulären 3-semestrigen 90-ECTS-Master.
                </>
              )}
            </p>
          </div>

          {/* Subject Pillar Progress Bars */}
          <div className="bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-extrabold text-[#1C1917] dark:text-white">
                Fachliche Quoten & Modul-Abgleich
              </h3>
            </div>

            {[
              {
                label: "Mathematik, Statistik & Theorie",
                current: mathEcts,
                required: targetMaster.minMathEcts,
                gap: simulation.mathGap,
              },
              {
                label: "Informatik, Daten & Programmierung",
                current: csEcts,
                required: targetMaster.minCsEcts,
                gap: simulation.csGap,
              },
              {
                label: "Fachspezifische Kernmodule gesamt",
                current: coreEcts,
                required: targetMaster.minCoreEcts,
                gap: simulation.coreGap,
              },
            ].map((row) => {
              const pct =
                row.required === 0
                  ? 100
                  : Math.min(100, Math.round((row.current / row.required) * 100));
              return (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-stone-700 dark:text-stone-200">
                      {row.label}
                    </span>
                    <span className="font-mono font-bold">
                      {row.current} / {row.required} ECTS{" "}
                      {row.gap > 0 ? (
                        <span className="text-[#E5322D]">(-{row.gap})</span>
                      ) : (
                        <span className="text-emerald-600">(OK)</span>
                      )}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className={`h-full rounded-full transition-all ${
                        row.gap === 0 ? "bg-emerald-500" : "bg-[#E5322D]"
                      }`}
                    />
                  </div>
                </div>
              );
            })}

            {/* Highlights & Besonderheiten */}
            <div className="pt-3 border-t border-stone-100 dark:border-stone-800">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 mb-2">
                Besonderheiten {targetMaster.university}
              </div>
              <ul className="space-y-1.5">
                {targetMaster.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs text-stone-600 dark:text-stone-300"
                  >
                    <Info className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Actionable Recommendations + Deep Links */}
          <div className="bg-white dark:bg-[#181818] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-extrabold text-[#1C1917] dark:text-white">
                Konkrete Handlungsempfehlungen
              </h3>
            </div>
            <ul className="space-y-2.5 mb-5">
              {simulation.recommendations.map((rec, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-stone-100 dark:bg-stone-800 text-[#1C1917] dark:text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-stone-100 dark:border-stone-800">
              {selectedBachelorObj && (
                <Link
                  href={`/?program=${selectedBachelorObj.slug}`}
                  className="px-4 py-2.5 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-xs font-extrabold transition-colors flex items-center gap-1.5"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Wahlmodule im Planer anpassen</span>
                </Link>
              )}
              <Link
                href="/abschlussnoten-rechner"
                className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-100 text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Abschlussnoten-Prognose rechnen</span>
              </Link>
              <Link
                href="/vergleich"
                className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-100 text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Studiengänge direkt vergleichen</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer Footer */}
      <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-stone-100/80 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400">
        <Award className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
        <p>
          <strong>Hinweis zur Orientierung:</strong> Die Richtwerte der Referenz-Master basieren auf öffentlich zugänglichen Eignungsordnungen und Prüfungsordnungen (Stand 2025/2026). Rechtsverbindlich ist stets die zum Bewerbungszeitpunkt gültige Satzung über das Eignungsverfahren der jeweiligen Hochschule.
        </p>
      </div>
    </div>
  );
}
