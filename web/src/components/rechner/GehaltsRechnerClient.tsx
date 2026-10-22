"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Briefcase,
  TrendingUp,
  Share2,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Building2,
  GraduationCap,
  Clock,
  Award,
} from "lucide-react";

type RegionKey = "nrw" | "bayern" | "bawue" | "hessen_berlin" | "at" | "ch";
type DegreeKey = "bachelor" | "master" | "phd";
type SpecKey =
  | "data_ai"
  | "robotics"
  | "software_cloud"
  | "simulation"
  | "supply_chain"
  | "classic";

const REGIONS: Record<
  RegionKey,
  {
    label: string;
    currency: string;
    baseBachelor35: number;
    baseMaster35: number;
    basePhd35: number;
    tarifBachelor: string;
    tarifMaster: string;
    tarifPhd: string;
  }
> = {
  nrw: {
    label: "NRW (IG Metall • TU Dortmund, RWTH, RUB, FH Dortmund)",
    currency: "€",
    baseBachelor35: 57500,
    baseMaster35: 66800,
    basePhd35: 76500,
    tarifBachelor: "IGM NRW EG 11 / EG 12",
    tarifMaster: "IGM NRW EG 13 (Entwicklungsingenieur / IT)",
    tarifPhd: "IGM NRW EG 14 / AT-Vorstufe",
  },
  bayern: {
    label: "Bayern (IG Metall • TU München, FAU, HS München)",
    currency: "€",
    baseBachelor35: 59200,
    baseMaster35: 69400,
    basePhd35: 79800,
    tarifBachelor: "IGM Bayern EG 9b / EG 10a",
    tarifMaster: "IGM Bayern EG 10b / EG 11a",
    tarifPhd: "IGM Bayern EG 11b / EG 12",
  },
  bawue: {
    label: "Baden-Württemberg (IG Metall • KIT Karlsruhe, Uni Stuttgart)",
    currency: "€",
    baseBachelor35: 60500,
    baseMaster35: 70800,
    basePhd35: 81200,
    tarifBachelor: "IGM BaWü EG 12 / EG 13",
    tarifMaster: "IGM BaWü EG 14 / EG 15",
    tarifPhd: "IGM BaWü EG 16 / AT",
  },
  hessen_berlin: {
    label: "Hessen, Berlin & Sachsen (TU Darmstadt, TU Berlin, TU Dresden)",
    currency: "€",
    baseBachelor35: 56200,
    baseMaster35: 65100,
    basePhd35: 74900,
    tarifBachelor: "Tarif / Mittelstand Junior-Level",
    tarifMaster: "IGM / Tech-Tarif Master-Einstieg",
    tarifPhd: "Senior R&D Einstieg",
  },
  at: {
    label: "Österreich (Wien / Graz / Linz • KV Metall & IT, 14 Gehälter)",
    currency: "€",
    baseBachelor35: 53500,
    baseMaster35: 62400,
    basePhd35: 71500,
    tarifBachelor: "KV Verwendungsgruppe E / ST1",
    tarifMaster: "KV Verwendungsgruppe F / ST1-Regelstufe",
    tarifPhd: "KV Gruppe G / Spezialisten-Einstufung",
  },
  ch: {
    label: "Schweiz (Zürich / Ostschweiz / Basel • ETH, EPFL, ZHAW)",
    currency: "CHF",
    baseBachelor35: 92000,
    baseMaster35: 106000,
    basePhd35: 121000,
    tarifBachelor: "Swissmem / Tech B.Sc. Einstieg",
    tarifMaster: "ETH / M.Sc. R&D Einstieg (40–42h)",
    tarifPhd: "Dr. sc. ETH Senior R&D",
  },
};

const SPECIALIZATIONS: Record<
  SpecKey,
  {
    label: string;
    multiplier: number;
    recommendedModules: string[];
    topEmployers: string;
  }
> = {
  data_ai: {
    label: "Industrial Data Science, KI & Machine Learning in der Produktion",
    multiplier: 1.07,
    recommendedModules: [
      "Maschinelles Lernen / Deep Learning",
      "Industrial Data Science & Statistik",
      "Optimierung & Operations Research",
      "Python & Datenbanken",
    ],
    topEmployers: "Bosch, Siemens, BMW, Fraunhofer, Trumpf, Rheinmetall",
  },
  robotics: {
    label: "Robotik, Mechatronik, Regelungstechnik & Autonome Systeme",
    multiplier: 1.06,
    recommendedModules: [
      "Höhere Regelungstechnik & Systemdynamik",
      "Robotik & Kinematik (ROS2 / C++)",
      "Mechatronische Systeme & Sensorik",
      "Embedded Systems",
    ],
    topEmployers: "KUKA, Porsche, Mercedes-Benz, Festo, ABB, Zeiss",
  },
  software_cloud: {
    label: "Software Engineering, Cloud-Architektur & Wirtschaftsinformatik",
    multiplier: 1.06,
    recommendedModules: [
      "Verteilte Systeme & Cloud Native",
      "IT-Sicherheit & Kryptographie",
      "Softwarearchitektur & Datenbanken",
      "ERP-Systeme & Prozessmanagement",
    ],
    topEmployers: "SAP, Adesso, Materna, Infineon, Allianz Tech, Zalando",
  },
  simulation: {
    label: "Numerische Simulation (FEM / CFD), Leichtbau & Berechnung",
    multiplier: 1.03,
    recommendedModules: [
      "Finite-Elemente-Methode (FEM)",
      "Numerische Strömungsmechanik (CFD)",
      "Kontinuumsmechanik & Strukturdynamik",
      "Werkstoffmodellierung",
    ],
    topEmployers: "Airbus, MTU Aero Engines, Porsche, Schaeffler, ZF",
  },
  supply_chain: {
    label: "Produktionstechnik, Smart Factory & Supply Chain Management",
    multiplier: 1.02,
    recommendedModules: [
      "Produktionssystematik & Fabrikplanung",
      "Materialflusssysteme & Logistik",
      "Qualitätsmanagement & Six Sigma",
      "Supply Chain Analytics",
    ],
    topEmployers: "DHL Consulting, Miele, Claas, Volkswagen, Thyssenkrupp",
  },
  classic: {
    label: "Klassische Konstruktionstechnik, Allgemeiner Maschinenbau",
    multiplier: 0.97,
    recommendedModules: [
      "Maschinenelemente & CAD-Konstruktion",
      "Fertigungstechnik & Werkzeugmaschinen",
      "Thermodynamik & Wärmeübertragung",
      "Technisches Projektmanagement",
    ],
    topEmployers: "Deutscher Mittelstand (Hidden Champions), Anlagenbau",
  },
};

export function GehaltsRechnerClient() {
  const [region, setRegion] = useState<RegionKey>("nrw");
  const [degree, setDegree] = useState<DegreeKey>("master");
  const [spec, setSpec] = useState<SpecKey>("data_ai");
  const [weeklyHours, setWeeklyHours] = useState<35 | 38 | 40>(35);
  const [experienceLevel, setExperienceLevel] = useState<0 | 1 | 2>(1);
  const [copiedShare, setCopiedShare] = useState(false);

  const result = useMemo(() => {
    const reg = REGIONS[region];
    const sp = SPECIALIZATIONS[spec];

    const base35 =
      degree === "bachelor"
        ? reg.baseBachelor35
        : degree === "master"
        ? reg.baseMaster35
        : reg.basePhd35;

    // Hours factor (in Switzerland 40h is already standard, so smaller delta)
    const hoursFactor =
      region === "ch"
        ? weeklyHours === 40
          ? 1.0
          : weeklyHours === 38
          ? 0.96
          : 0.92
        : weeklyHours === 35
        ? 1.0
        : weeklyHours === 38
        ? 1.085
        : 1.14;

    // Practical experience bonus (Werkstudent / Praxissemester / Industrie-Thesis)
    const expFactor =
      experienceLevel === 0 ? 0.96 : experienceLevel === 1 ? 1.0 : 1.055;

    const annualGross = Math.round(
      (base35 * sp.multiplier * hoursFactor * expFactor) / 100
    ) * 100;

    const monthlyAvg = Math.round(annualGross / 12);

    // Master vs Bachelor Break-Even Calculation
    const bachelorAnnual =
      Math.round(
        (reg.baseBachelor35 * sp.multiplier * hoursFactor * expFactor) / 100
      ) * 100;
    const masterAnnual =
      Math.round(
        (reg.baseMaster35 * sp.multiplier * hoursFactor * expFactor) / 100
      ) * 100;
    const annualDeltaMasterVsBachelor = masterAnnual - bachelorAnnual;

    // Opportunity cost of 1.5 years (3 semesters) Master minus Werkstudent income (~14k/yr)
    const netOpportunityCost = Math.round((bachelorAnnual * 0.62 - 14400) * 1.5);
    const netAnnualAdvantage = Math.round(annualDeltaMasterVsBachelor * 0.58);
    const breakEvenYears =
      netAnnualAdvantage > 0
        ? (netOpportunityCost / netAnnualAdvantage).toFixed(1)
        : "3.5";

    const tarifLabel =
      degree === "bachelor"
        ? reg.tarifBachelor
        : degree === "master"
        ? reg.tarifMaster
        : reg.tarifPhd;

    return {
      annualGross,
      monthlyAvg,
      currency: reg.currency,
      tarifLabel,
      bachelorAnnual,
      masterAnnual,
      annualDeltaMasterVsBachelor,
      breakEvenYears,
      recommendedModules: sp.recommendedModules,
      topEmployers: sp.topEmployers,
    };
  }, [region, degree, spec, weeklyHours, experienceLevel]);

  const shareText = `💶 Mein prognostiziertes Einstiegsgehalt (${
    degree === "master" ? "M.Sc." : degree === "bachelor" ? "B.Sc." : "Dr.-Ing."
  }) im Bereich "${SPECIALIZATIONS[spec].label}" liegt bei ${result.annualGross.toLocaleString(
    "de-DE"
  )} ${result.currency}/Jahr (${result.tarifLabel}). Prüfe dein Profil & Wahlmodule auf KarriereBuch: https://karrierebuch.app/gehaltsrechner`;

  const handleWhatsAppShare = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyShare = () => {
    navigator.clipboard?.writeText(shareText);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Configuration Form (7 cols) */}
      <div className="lg:col-span-7 bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-black">
            1. Dein Studien- & Tarifprofil konfigurieren
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Wähle Bundesland/Tarifgebiet, angestrebten Abschluss und deine
            Vertiefungsrichtung im Modulhandbuch.
          </p>
        </div>

        <div className="space-y-5">
          {/* Region */}
          <div>
            <label className="block text-xs font-extrabold mb-1.5 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>Bundesland / Tarifgebiet (IG Metall & DACH)</span>
            </label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as RegionKey)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
            >
              {(Object.keys(REGIONS) as RegionKey[]).map((rk) => (
                <option key={rk} value={rk}>
                  {REGIONS[rk].label}
                </option>
              ))}
            </select>
          </div>

          {/* Degree */}
          <div>
            <label className="block text-xs font-extrabold mb-1.5 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>Akademischer Abschluss</span>
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {(
                [
                  { id: "bachelor", label: "Bachelor (B.Sc./B.Eng.)" },
                  { id: "master", label: "Master (M.Sc./M.Eng.)" },
                  { id: "phd", label: "Promotion (Dr.-Ing.)" },
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDegree(d.id)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                    degree === d.id
                      ? "bg-[#E5322D] text-white border-[#E5322D] shadow-xs"
                      : "bg-[#FAF9F5] dark:bg-[#141312] border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Specialization */}
          <div>
            <label className="block text-xs font-extrabold mb-1.5 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>Schwerpunkt / Wahlpflicht-Profil im Studium</span>
            </label>
            <select
              value={spec}
              onChange={(e) => setSpec(e.target.value as SpecKey)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
            >
              {(Object.keys(SPECIALIZATIONS) as SpecKey[]).map((sk) => (
                <option key={sk} value={sk}>
                  {SPECIALIZATIONS[sk].label}
                </option>
              ))}
            </select>
          </div>

          {/* Weekly Hours & Practical Experience */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold mb-1.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#E5322D]" />
                <span>Vertragliche Wochenarbeitszeit</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {([35, 38, 40] as const).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setWeeklyHours(h)}
                    className={`py-2 rounded-xl text-xs font-extrabold border cursor-pointer ${
                      weeklyHours === h
                        ? "bg-[#1C1917] dark:bg-white text-white dark:text-[#1C1917] border-[#1C1917]"
                        : "bg-[#FAF9F5] dark:bg-[#141312] border-stone-200 dark:border-stone-800"
                    }`}
                  >
                    {h} Std./Wo.
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold mb-1.5 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#E5322D]" />
                <span>Praxiserfahrung (Werkstudent / Thesis)</span>
              </label>
              <select
                value={experienceLevel}
                onChange={(e) =>
                  setExperienceLevel(Number(e.target.value) as 0 | 1 | 2)
                }
                className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs font-bold"
              >
                <option value={0}>Nur Pflichtpraktikum</option>
                <option value={1}>1 Jahr Werkstudent / Praxissemester</option>
                <option value={2}>2+ Jahre Werkstudent + Industrie-Thesis</option>
              </select>
            </div>
          </div>

          {/* Recommended Modules for this Salary Band */}
          <div className="p-5 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 space-y-3">
            <div className="text-xs font-black text-[#1C1917] dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#E5322D]" />
              <span>
                Welche Wahlmodule im Modulhandbuch öffnen diese Gehaltsstufe?
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {result.recommendedModules.map((mod) => (
                <div
                  key={mod}
                  className="flex items-center gap-2 text-xs font-bold text-stone-700 dark:text-stone-300"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{mod}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-stone-500 pt-1">
              <strong>Typische Arbeitgeber:</strong> {result.topEmployers}
            </p>
          </div>
        </div>
      </div>

      {/* Right Result & Break-Even Card (5 cols) */}
      <div className="lg:col-span-5 space-y-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#1C1917] text-white space-y-5 shadow-xl border border-stone-800">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
              Prognostiziertes Jahreszielgehalt (Brutto)
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-[10px] font-bold text-stone-200">
              {weeklyHours}h / Woche
            </span>
          </div>

          <div>
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-white">
              {result.annualGross.toLocaleString("de-DE")} {result.currency}
            </div>
            <p className="text-xs text-stone-400 mt-1">
              ≈{" "}
              <strong className="text-stone-200">
                {result.monthlyAvg.toLocaleString("de-DE")} {result.currency} / Monat
              </strong>{" "}
              (inkl. Weihnachts-/Urlaubsgeld, T-ZUG & Leistungszulage)
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 space-y-1">
            <div className="text-[11px] text-stone-300">
              Typische Tarif-Eingruppierung:
            </div>
            <div className="text-sm font-extrabold text-emerald-400">
              {result.tarifLabel}
            </div>
          </div>

          {/* Master vs Bachelor Break-Even Box */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-300">
              <TrendingUp className="w-4 h-4" />
              <span>Lohnt sich der Master? (Bachelor vs. Master Vergleich)</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              <div>
                <div className="text-stone-400 text-[11px]">B.Sc. Einstieg:</div>
                <div className="font-bold">
                  {result.bachelorAnnual.toLocaleString("de-DE")} {result.currency}
                </div>
              </div>
              <div>
                <div className="text-stone-400 text-[11px]">M.Sc. Einstieg:</div>
                <div className="font-extrabold text-emerald-400">
                  {result.masterAnnual.toLocaleString("de-DE")} {result.currency} (+
                  {result.annualDeltaMasterVsBachelor.toLocaleString("de-DE")}{" "}
                  {result.currency})
                </div>
              </div>
            </div>
            <p className="text-[11px] text-stone-300 leading-relaxed pt-1">
              Durch den Gehaltssprung von{" "}
              <strong>
                +{result.annualDeltaMasterVsBachelor.toLocaleString("de-DE")}{" "}
                {result.currency}/Jahr
              </strong>{" "}
              amortisiert sich ein 3-semestriger Master (90 ECTS) bereits nach{" "}
              <strong className="text-amber-300">
                ca. {result.breakEvenYears} Berufsjahren
              </strong>
              !
            </p>
          </div>

          {/* Share Buttons (WhatsApp + Copy) */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>WhatsApp teilen</span>
            </button>
            <button
              type="button"
              onClick={handleCopyShare}
              className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <span>{copiedShare ? "✓ Kopiert!" : "Ergebnis kopieren"}</span>
            </button>
          </div>

          <Link
            href="/"
            className="w-full py-3.5 px-4 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>Eigenes Modulhandbuch auf Top-Karriere prüfen</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
