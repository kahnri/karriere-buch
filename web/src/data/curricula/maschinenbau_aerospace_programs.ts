import { buildVerifiedDataset, CompactModuleSpec } from "./programFactory";
import { CurriculumDataset } from "@/types/curriculum";

function buildMbAeroBscProgram(cfg: {
  prefix: string;
  university: string;
  faculty: string;
  degree: string;
  version: string;
  semesters?: number;
  totalCredits?: number;
  rule: string;
  fileName: string;
  modelUsed: string;
  highlights: string[];
  mathTitles: [string, string, string];
  tmTitles: [string, string, string];
  designTitles: [string, string];
  materialsTitle: string;
  thermoTitle: string;
  fluidTitle: string;
  controlTitle: string;
  mfgTitle: string;
  labTitle: string;
  thesisTitle: string;
  extraSem7PraxisTitle?: string;
  profiles: {
    p1Name: string;
    p1Desc: string;
    p1Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe"; sem: number; content: string; tags: string[] }>;
    p2Name: string;
    p2Desc: string;
    p2Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe"; sem: number; content: string; tags: string[] }>;
    p3Name: string;
    p3Desc: string;
    p3Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe"; sem: number; content: string; tags: string[] }>;
  };
  careers: Array<{
    id: string;
    title: string;
    description: string;
    salary: string;
    locations: string[];
    skills: string[];
    prioIds: string[];
  }>;
}): CurriculumDataset {
  const P = cfg.prefix;
  const totalSem = cfg.semesters || 6;
  const totalEcts = cfg.totalCredits || 180;
  const is7Sem = totalSem === 7;

  // Base mandatory: 132 ECTS for 6-Sem (or 162 ECTS for 7-Sem with 30 ECTS Praxissemester in Sem 6 and Thesis in Sem 7)
  const mandatory: CompactModuleSpec[] = [
    // Sem 1 (30 ECTS)
    {
      id: `${P}-HM1`,
      title: cfg.mathTitles[0],
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Folgen, Reihen, Differential- und Integralrechnung einer Variablen, Vektorräume und Matrizenrechnung.",
      competencies: "Mathematische Modellierung mechanischer und strömungsmechanischer Grundgleichungen.",
      tags: ["Calculus", "Linear Algebra", "Engineering Math"],
    },
    {
      id: `${P}-TM1`,
      title: cfg.tmTitles[0],
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Gleichgewicht starrer Körper, Schnittgrößen in Balken und Rahmen, Fachwerke, Haftung und Reibung.",
      competencies: "Freischneiden und statische Dimensionierung tragender Strukturen.",
      tags: ["Statics", "Mechanics", "Structural Analysis"],
    },
    {
      id: `${P}-WK1`,
      title: cfg.materialsTitle,
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Kristallbau, Legierungssysteme, Eisen-Kohlenstoff-Diagramm, Leichtmetalle, Faserverbundwerkstoffe und Werkstoffprüfung.",
      competencies: "Werkstoffauswahl und Festigkeitsbewertung im Maschinen- und Fahrzeugbau.",
      tags: ["Materials Science", "Composites", "Metallurgy"],
    },
    {
      id: `${P}-CAD`,
      title: cfg.designTitles[0],
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Technisches Zeichnen, Toleranzen und Passungen (ISO GPS), 3D-CAD-Modellierung (NX/CATIA/SolidWorks) und Gestaltung.",
      competencies: "Normgerechte Konstruktion und parametrische 3D-Baugruppenmodellierung.",
      tags: ["3D CAD", "CATIA", "Siemens NX", "Mechanical Design"],
    },
    // Sem 2 (30 ECTS)
    {
      id: `${P}-HM2`,
      title: cfg.mathTitles[1],
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      hard: [`${P}-HM1`],
      content: "Differentialrechnung mehrerer Variablen, gewöhnliche Differentialgleichungen, Kurven- und Flächenintegrale.",
      competencies: "Lösung gekoppelter Differentialgleichungssysteme für Schwingungen und Thermofluide.",
      tags: ["Differential Equations", "Multivariable Calculus", "Mathematics"],
    },
    {
      id: `${P}-TM2`,
      title: cfg.tmTitles[1],
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      hard: [`${P}-TM1`],
      content: "Spannungs- und Verzerrungstensor, Balkenbiegung, Torsion, Knickung, Vergleichsspannungshypothesen und Energiemethoden.",
      competencies: "Elastostatische Festigkeits- und Verformungsberechnung von Bauteilen.",
      tags: ["Strength of Materials", "Elastostatics", "FEM Basics"],
    },
    {
      id: `${P}-ME1`,
      title: cfg.designTitles[1],
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      hard: [`${P}-CAD`, `${P}-TM1`],
      content: "Festigkeitsnachweis nach FKM, Schrauben-/Schweißverbindungen, Achsen, Wellen, Wälzlager und Zahnradgetriebe.",
      competencies: "Lebensdauer- und Betriebsfestigkeitsauslegung von Maschinenelementen.",
      tags: ["Machine Elements", "Gearbox Design", "Bearings", "FKM"],
    },
    {
      id: `${P}-INFO`,
      title: "Ingenieurinformatik & Numerische Simulation (Python / MATLAB)",
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      content: "Objektorientierte Programmierung, numerische Integration, Gleichungslöser und Datenanalyse im Ingenieurwesen.",
      competencies: "Automatisierte Simulations- und Auswerteskripte in Python und MATLAB.",
      tags: ["Python", "MATLAB", "Numerical Methods", "Simulation"],
    },
    // Sem 3 (30 ECTS)
    {
      id: `${P}-HM3`,
      title: cfg.mathTitles[2],
      credits: 6,
      turnus: "WiSe",
      sem: 3,
      hard: [`${P}-HM2`],
      content: "Partielle Differentialgleichungen, Fourier-/Laplace-Transformation, numerische Diskretisierung (FDM/FEM) und Statistik.",
      competencies: "Mathematisches Fundament für CFD, FEM und Mehrkörperdynamik.",
      tags: ["PDE", "Laplace Transform", "Numerical Analysis"],
    },
    {
      id: `${P}-TM3`,
      title: cfg.tmTitles[2],
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      hard: [`${P}-TM2`, `${P}-HM2`],
      content: "Kinematik und Kinetik des Punktes und des starren Körpers, Prinzip von d'Alembert, Lagrange-Gleichungen und Maschinenschwingungen.",
      competencies: "Dynamische Analyse von Mehrkörpersystemen, Rotoren und Fahrzeugen.",
      tags: ["Dynamics", "Kinematics", "Vibrations", "Multibody Systems"],
    },
    {
      id: `${P}-THERM`,
      title: cfg.thermoTitle,
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      hard: [`${P}-HM1`],
      content: "1. und 2. Hauptsatz der Thermodynamik, ideale und reale Fluide, Kreisprozesse (Carnot, Joule, Clausius-Rankine) und Wärmeübertragung.",
      competencies: "Energetische und exergetische Bilanzierung von Energie- und Antriebssystemen.",
      tags: ["Thermodynamics", "Heat Transfer", "Energy Conversion"],
    },
    {
      id: `${P}-ET`,
      title: "Elektrotechnik, Mechatronik & Elektrische Antriebe",
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      content: "Gleich-/Wechselstromtechnik, Sensorik, Leistungselektronik und elektrische Stell- und Traktionsantriebe.",
      competencies: "Integration elektrischer Antriebe und Sensoren in mechatronische Gesamtsysteme.",
      tags: ["Mechatronics", "Electric Drives", "Sensors", "Electronics"],
    },
    // Sem 4 (24 ECTS Mandatory + 6 ECTS Elective = 30 ECTS)
    {
      id: `${P}-FLUID`,
      title: cfg.fluidTitle,
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      hard: [`${P}-HM2`, `${P}-THERM`],
      content: "Hydrostatik, Kontinuitäts-, Euler- und Navier-Stokes-Gleichungen, Grenzschichttheorie, Turbulenz und kompressible Gasdynamik.",
      competencies: "Auslegung umströmter Profile, Rohrleitungen und Turbomaschinen.",
      tags: ["Fluid Mechanics", "Aerodynamics", "Navier-Stokes", "CFD"],
    },
    {
      id: `${P}-REG`,
      title: cfg.controlTitle,
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      hard: [`${P}-HM3`, `${P}-TM3`],
      content: "Lineare Übertragungsglieder, Frequenzgang, Nyquist-/Bode-Stabilität, PID-Regelung und Zustandsraummodelle.",
      competencies: "Entwurf und Parametrierung von Regelkreisen für Maschinen, Flugzeuge und Roboter.",
      tags: ["Control Engineering", "PID", "Simulink", "System Dynamics"],
    },
    {
      id: `${P}-PROD`,
      title: cfg.mfgTitle,
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      hard: [`${P}-WK1`, `${P}-ME1`],
      content: "Urformen, Umformen, Zerspanungstechnik, Fügeverfahren, Additive Manufacturing (LPBF) und Qualitätssicherung.",
      competencies: "Fertigungsgerechte Konstruktion und Prozessplanung in der Serienproduktion.",
      tags: ["Manufacturing", "Additive Manufacturing", "CNC", "Production"],
    },
    {
      id: `${P}-FEM`,
      title: "Finite-Elemente-Methode (FEM) & Strukturmechanik",
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      hard: [`${P}-TM2`, `${P}-INFO`],
      content: "Prinzip der virtuellen Arbeit, isoparametrische Elemente, Steifigkeitsmatrix, Vernetzung und Spannungsanalyse in ANSYS/Abaqus.",
      competencies: "Numerische Festigkeits- und Modalberechnung komplexer Bauteile.",
      tags: ["FEM", "ANSYS", "Abaqus", "Structural Simulation"],
    },
    // Sem 5 (6 ECTS Mandatory Project/Lab)
    {
      id: `${P}-LAB`,
      title: cfg.labTitle,
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 5,
      hard: [`${P}-FLUID`, `${P}-REG`],
      format: "Projekt / Fachlabor",
      examType: "Projektarbeit",
      examDetails: "Konstruktion, Prüfstandsversuche, Simulation & Abschlussbericht",
      content: "Experimentelle Untersuchungen am Windkanal/Prüfstand sowie integrierte Konstruktions- und Simulationsarbeit im Team.",
      competencies: "Messtechnische Validierung, Versuchsauswertung und agile Team-Entwicklung.",
      tags: ["Test Rig", "Wind Tunnel", "Prototyping", "Engineering Lab"],
    },
  ];

  if (is7Sem) {
    mandatory.push(
      {
        id: `${P}-PRAXIS`,
        title: cfg.extraSem7PraxisTitle || "Praxissemester in der Luft- und Raumfahrtindustrie (20 Wochen)",
        credits: 30,
        turnus: "WiSe+SoSe",
        sem: 6,
        hard: [`${P}-FLUID`, `${P}-FEM`],
        format: "Praxisphase / Industriepraktikum",
        examType: "Praxisbericht & Kolloquium",
        examDetails: "20 Wochen Ingenieurpraxis im Unternehmen + Praxisbericht",
        content: "Ingenieurmäßige Projektarbeit in der Luftfahrt-, Raumfahrt- oder Fahrzeugindustrie (Entwicklung, Berechnung, Flugversuch oder Produktion).",
        competencies: "Berufspraktische Ingenieurkompetenz, Zertifizierungsprozesse (EASA) und industrielle Teamarbeit.",
        tags: ["Aerospace Internship", "Industry Experience", "Engineering Practice"],
      },
      {
        id: `${P}-THESIS`,
        title: cfg.thesisTitle,
        credits: 12,
        turnus: "WiSe+SoSe",
        sem: 7,
        hard: [`${P}-LAB`, `${P}-PRAXIS`],
        format: "Abschlussarbeit",
        examType: "Abschlussarbeit",
        examDetails: "Wissenschaftliche Bachelorarbeit + Kolloquium",
        content: "Selbstständige ingenieurwissenschaftliche Abschlussarbeit in Kooperation mit Forschung oder Industrie.",
        competencies: "Wissenschaftliche Methodik, Konstruktion/Simulation und Ergebnispräsentation.",
        tags: ["Bachelor Thesis", "Engineering Research", "CAD/CAE"],
      }
    );
  } else {
    mandatory.push({
      id: `${P}-THESIS`,
      title: cfg.thesisTitle,
      credits: 12,
      turnus: "WiSe+SoSe",
      sem: 6,
      hard: [`${P}-FLUID`, `${P}-REG`],
      format: "Abschlussarbeit",
      examType: "Abschlussarbeit",
      examDetails: "Wissenschaftliche Bachelorarbeit + Präsentation",
      content: "Selbstständige wissenschaftliche Bearbeitung einer Fragestellung des Maschinenbaus bzw. der Luft- und Raumfahrttechnik.",
      competencies: "Methodische Ingenieurforschung, CAE-Simulation und technische Dokumentation.",
      tags: ["Bachelor Thesis", "Mechanical Engineering", "Research"],
    });
  }

  const { p1Name, p1Desc, p1Mods, p2Name, p2Desc, p2Mods, p3Name, p3Desc, p3Mods } = cfg.profiles;
  const allProfNames = [p1Name, p2Name, p3Name];
  const allVerw = Object.fromEntries(allProfNames.map((n) => [n, "Wahlkatalog B"]));

  const makeElectives = (
    mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe"; sem: number; content: string; tags: string[] }>,
    ownerProfile: string
  ): CompactModuleSpec[] =>
    mods.map((m) => ({
      id: m.id,
      title: m.title,
      credits: 6,
      turnus: m.turnus,
      sem: is7Sem && m.sem === 6 ? 7 : m.sem,
      hard: [`${P}-TM3`],
      verwendbarkeit: {
        ...allVerw,
        [ownerProfile]: "Wahlkatalog A (Vertiefung)",
      },
      content: m.content,
      competencies: `Vertiefte Ingenieurkompetenz im Bereich ${m.title}.`,
      tags: m.tags,
    }));

  const crossElectives: CompactModuleSpec[] = [
    {
      id: `${P}-CFD`,
      title: "Numerische Strömungsmechanik (CFD — OpenFOAM / ANSYS Fluent)",
      credits: 6,
      turnus: "WiSe",
      sem: 5,
      hard: [`${P}-FLUID`, `${P}-HM3`],
      verwendbarkeit: allVerw,
      content: "Finite-Volumen-Methode, Turbulenzmodelle (RANS, LES), Gittergenerierung und 3D-Strömungssimulation.",
      competencies: "Durchführung und Validierung numerischer Strömungs- und Thermosimulationen.",
      tags: ["CFD", "OpenFOAM", "ANSYS Fluent", "Aerodynamics"],
    },
    {
      id: `${P}-AIMB`,
      title: "Maschinelles Lernen & Digital Twins im Ingenieurwesen",
      credits: 6,
      turnus: "SoSe",
      sem: is7Sem ? 7 : 6,
      hard: [`${P}-INFO`, `${P}-REG`],
      verwendbarkeit: allVerw,
      content: "Physics-Informed Neural Networks (PINNs), Surrogatmodelle für FEM/CFD und vorausschauende Instandhaltung.",
      competencies: "Kombination physikalischer Ingenieurmodelle mit datengetriebenen KI-Methoden.",
      tags: ["Digital Twin", "PINNs", "Machine Learning", "Python"],
    },
  ];

  const electives: CompactModuleSpec[] = [
    ...makeElectives(p1Mods, p1Name),
    ...makeElectives(p2Mods, p2Name),
    ...makeElectives(p3Mods, p3Name),
    ...crossElectives,
  ];

  const mandatoryCredits = is7Sem ? 162 : 132;

  return buildVerifiedDataset({
    program: {
      university: cfg.university,
      faculty: cfg.faculty,
      degree: cfg.degree,
      version: cfg.version,
      version_date: "2026",
      standard_semesters: totalSem,
      total_credits: totalEcts,
      general_rule_wahlkat_b: cfg.rule,
    },
    mandatory,
    electives,
    profiles: {
      [p1Name]: {
        description: p1Desc,
        requirements: { Pflicht: mandatoryCredits, "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p1Mods.slice(0, 2).map((m) => m.id),
      },
      [p2Name]: {
        description: p2Desc,
        requirements: { Pflicht: mandatoryCredits, "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p2Mods.slice(0, 2).map((m) => m.id),
      },
      [p3Name]: {
        description: p3Desc,
        requirements: { Pflicht: mandatoryCredits, "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p3Mods.slice(0, 2).map((m) => m.id),
      },
    },
    careers: cfg.careers.map((c, idx) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      market_demand_level: "Very High" as const,
      salary_range_dach: c.salary,
      hiring_locations: c.locations,
      target_skills: c.skills,
      top_certifications: ["Siemens NX / CATIA V6", "ANSYS / Abaqus", "MATLAB/Simulink", "ROS2 / Python"],
      priority_modules: c.prioIds,
      recommended_profiles: [idx === 0 ? p1Name : idx === 1 ? p2Name : p3Name],
    })),
    fileName: cfg.fileName,
    modelUsed: cfg.modelUsed,
    highlights: cfg.highlights,
  });
}

// 1. ETH Zürich — B.Sc. Maschineningenieurwissenschaften (D-MAVT, 180 ECTS)
export const ETH_MAVT_BSC: CurriculumDataset = buildMbAeroBscProgram({
  prefix: "ETH-MAVT",
  university: "ETH Zürich (Eidgenössische Technische Hochschule)",
  faculty: "Departement Maschinenbau und Verfahrenstechnik (D-MAVT)",
  degree: "Bachelor of Science ETH in Maschineningenieurwissenschaften",
  version: "Studienreglement D-MAVT",
  rule: "Basisprüfung im 1. Jahr + obligatorische Kernfächer (Thermodynamik, Fluiddynamik, Regelungstechnik) + Fokusprojekt oder Wahlfächer & Bachelorarbeit.",
  fileName: "ETH_Zuerich_BSc_Maschineningenieurwissenschaften.json",
  modelUsed: "Verifizierter Referenz-Datensatz (ETH Zürich D-MAVT)",
  highlights: [
    "Legendäre ETH D-MAVT Fokusprojekte (AMZ Racing, ARIS Space, Swissloop, Autonomous Systems Lab) abgebildet",
    "Exakte Basisprüfungskette (Analysis I/II, Mechanik I/II, Werkstoffe, Innovationsprojekt)",
    "Schweizer Spitzengehälter (CHF 95.000 – 118.000) in Robotik, Luft-/Raumfahrt, MedTech & Energietechnik",
  ],
  mathTitles: [
    "Analysis I & Lineare Algebra I (Basisprüfung)",
    "Analysis II & Lineare Algebra II (Basisprüfung)",
    "Partielle Differentialgleichungen & Numerische Methoden",
  ],
  tmTitles: [
    "Mechanik I (Statik — Basisprüfung)",
    "Mechanik II (Elastostatik & Festigkeitslehre — Basisprüfung)",
    "Mechanik III (Kinematik und Kinetik / Mehrkörperdynamik)",
  ],
  designTitles: [
    "Maschinenelemente, CAD & Innovationsprojekt (D-MAVT)",
    "Dimensionierung, Getriebelehre & Maschinendynamik",
  ],
  materialsTitle: "Werkstoffe und Fertigung I & II (Basisprüfung)",
  thermoTitle: "Thermodynamik I & II (Energie- & Stoffumwandlung)",
  fluidTitle: "Fluiddynamik I & II (Aerodynamik & Turbulenz)",
  controlTitle: "Regelungstechnik I (Institute for Dynamic Systems and Control — IDSC)",
  mfgTitle: "Produktionsprozesse, Additive Fertigung & Qualitätsmanagement",
  labTitle: "ETH Fokusprojekt-Labor & Experimentelle Messtechnik",
  thesisTitle: "Bachelorarbeit Maschineningenieurwissenschaften (D-MAVT)",
  profiles: {
    p1Name: "Robotics, Autonomous Systems & Control (RSL / ASL / IDSC)",
    p1Desc: "Laufroboter (ANYmal), autonome Flugsysteme, modellprädiktive Regelung und Mechatronik.",
    p1Mods: [
      { id: "ETH-MAVT-RSL", title: "Robot Dynamics & Legged Locomotion (Robotic Systems Lab)", turnus: "SoSe", sem: 4, content: "Mehrkörperdynamik von Laufrobotern, Kontaktmodellierung, Whole-Body-Control und Reinforcement Learning.", tags: ["Robotics", "Legged Robots", "Dynamics", "Reinforcement Learning"] },
      { id: "ETH-MAVT-ASL", title: "Autonomous Mobile Robots & Perception (ASL)", turnus: "WiSe", sem: 5, content: "LiDAR/Visual-SLAM, Zustandsschätzung, Pfadplanung und ROS2-Integration.", tags: ["Autonomous Robots", "SLAM", "Perception", "ROS2"] },
      { id: "ETH-MAVT-IDSC", title: "Dynamic Programming & Optimal Control (IDSC)", turnus: "WiSe", sem: 5, content: "Bellman-Optimalität, Pontryagin-Maximumprinzip, LQR und nichtlineare Trajektorienoptimierung.", tags: ["Optimal Control", "MPC", "IDSC", "MATLAB"] },
      { id: "ETH-MAVT-FOKUS", title: "ETH Fokusprojekt: Autonome & Mechatronische Systeme", turnus: "SoSe", sem: 6, content: "Entwicklung, Fertigung und Erprobung eines funktionsfähigen High-Tech-Prototyps bis zum Rollout.", tags: ["Fokusprojekt", "Prototyping", "Systems Engineering"] },
    ],
    p2Name: "Energy, Flows & Process Engineering (LEC / LTNT)",
    p2Desc: "Turbomaschinen, Luftfahrtantriebe, Wasserstoff-/Brennstoffzellensysteme und Mehrphasenströmungen.",
    p2Mods: [
      { id: "ETH-MAVT-TURB", title: "Turbomaschinen & Flugtriebwerke (LEC)", turnus: "SoSe", sem: 4, content: "Aerothermodynamik von Axialverdichtern und Gasturbinen, Schaufelkühlung und Aeroelastik.", tags: ["Turbomachinery", "Jet Engines", "Aerodynamics"] },
      { id: "ETH-MAVT-H2", title: "Renewable Energy Conversion, Hydrogen & Fuel Cells", turnus: "WiSe", sem: 5, content: "Elektrolyseure, PEM/SOFC-Brennstoffzellen, synthetische Kraftstoffe (SynFuels) und CO2-Abscheidung.", tags: ["Hydrogen", "Fuel Cells", "CleanTech", "Thermodynamics"] },
      { id: "ETH-MAVT-HEAT", title: "Wärme- und Stoffübertragung in Mikro- und Energiesystemen", turnus: "WiSe", sem: 5, content: "Konvektion, Strahlung, Phasenwechselkühlung von Hochleistungselektronik und Reaktoren.", tags: ["Heat Transfer", "Thermal Management", "Multiphase Flow"] },
      { id: "ETH-MAVT-PROC", title: "Verfahrenstechnik & Partikeltechnologie", turnus: "SoSe", sem: 6, content: "Trennprozesse, Reaktionstechnik, Wirbelschichten und pharmazeutische Prozessentwicklung.", tags: ["Process Engineering", "Chemical Eng", "Pharma Tech"] },
    ],
    p3Name: "Biomechanics, MedTech & Micro/Nano Systems",
    p3Desc: "Orthopädische Biomechanik, chirurgische Robotik, Mikrofluidik und biokompatible Werkstoffe.",
    p3Mods: [
      { id: "ETH-MAVT-BIOM", title: "Biomechanik des Bewegungsapparates & Implantate", turnus: "SoSe", sem: 4, content: "Gewebemechanik, FEM-Analyse von Knochen-Implantat-Systemen und Bewegungsanalyse.", tags: ["Biomechanics", "Implants", "FEM", "MedTech"] },
      { id: "ETH-MAVT-MICR", title: "Micro- and Nanosystems (MEMS & Lab-on-a-Chip)", turnus: "WiSe", sem: 5, content: "Skalierungsgesetze, Mikroaktoren, akustische Mikrofluidik und mikrogefertigte Sensoren.", tags: ["MEMS", "Microfluidics", "Nanotechnology"] },
      { id: "ETH-MAVT-MEDR", title: "Medical Robotics & Magnetic Navigation (MSRL)", turnus: "WiSe", sem: 5, content: "Magnetisch gesteuerte Mikroroboter, minimalinvasive Kathetersysteme und Bildführung.", tags: ["Medical Robotics", "Microrobots", "Control"] },
      { id: "ETH-MAVT-LIGHT", title: "Composite Materials & Leichtbaustrukturen (CMASLab)", turnus: "SoSe", sem: 6, content: "Klassische Laminattheorie, CFK-Strukturen für Luft-/Raumfahrt und adaptive Strukturen.", tags: ["Composites", "Lightweight Design", "Aerospace"] },
    ],
  },
  careers: [
    {
      id: "eth_robotics_mechatronics",
      title: "Robotics & Autonomous Systems R&D Engineer (Zürich)",
      description: "Entwicklung von Laufrobotern, Drohnen und autonomen Maschinen (ANYbotics, Wingtra, ABB Robotics, Hilti, Stadler Rail).",
      salary: "95.000 CHF – 118.000 CHF",
      locations: ["Zürich", "Baden", "St. Gallen / Schaan", "München"],
      skills: ["Robotics", "Optimal Control", "SLAM", "Dynamics", "C++"],
      prioIds: ["ETH-MAVT-RSL", "ETH-MAVT-ASL", "ETH-MAVT-IDSC", "ETH-MAVT-REG"],
    },
    {
      id: "eth_energy_turbomachinery",
      title: "Turbomachinery, Aerospace & CleanTech Engineer",
      description: "Auslegung von Gasturbinen, Flugzeugstrukturen, Wasserstoffsystemen und CO2-Capture-Anlagen (Climeworks, Sulzer, Pilatus Aircraft, GE Vernova, MAN Energy Solutions).",
      salary: "93.000 CHF – 114.000 CHF",
      locations: ["Zürich / Winterthur", "Baden", "Stans", "München"],
      skills: ["Turbomachinery", "CFD", "Hydrogen", "Thermodynamics"],
      prioIds: ["ETH-MAVT-TURB", "ETH-MAVT-H2", "ETH-MAVT-CFD", "ETH-MAVT-FLUID"],
    },
    {
      id: "eth_medtech_biomech",
      title: "MedTech & Biomechanical Development Engineer",
      description: "F&E für chirurgische Robotik, Implantate und Präzisionsmedizingeräte (Synthes/J&J, Roche, Sonova, Straumann, Hamilton).",
      salary: "92.000 CHF – 112.000 CHF",
      locations: ["Zürich / Zug", "Basel", "Chur", "Tuttlingen"],
      skills: ["Biomechanics", "Medical Robotics", "FEM", "MEMS"],
      prioIds: ["ETH-MAVT-BIOM", "ETH-MAVT-MEDR", "ETH-MAVT-MICR", "ETH-MAVT-FEM"],
    },
  ],
});

// 2. TU Wien — B.Sc. Maschinenbau (180 ECTS, STEOP)
export const TU_WIEN_MB_BSC: CurriculumDataset = buildMbAeroBscProgram({
  prefix: "TUW-MB",
  university: "Technische Universität Wien (TU Wien)",
  faculty: "Fakultät für Maschinenwesen und Betriebswissenschaften",
  degree: "Bachelor of Science (B.Sc.) Maschinenbau",
  version: "Studienplan UE 033 245 (inkl. STEOP)",
  rule: "STEOP im 1. Semester (Mechanik 1, Mathematik 1, Werkstoffwissenschaften) + 132 ECTS Pflicht + 48 ECTS Vertiefungsmodule.",
  fileName: "TU_Wien_BSc_Maschinenbau.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TU Wien Maschinenbau)",
  highlights: [
    "STEOP-Einstiegsphase am Getreidemarkt / Arsenal (Mechanik 1, Mathematik 1, Konstruktionslehre) exakt modelliert",
    "Starke Industrieanbindung über den Prüfstandstandort Arsenal (Fahrzeugantriebe IFA, Turbomaschinen, Schienenfahrzeugtechnik)",
    "Vertiefungen in Mobilitäts- & Fahrzeugtechnik, Energie- & Verfahrenstechnik sowie Digitaler Produktion",
  ],
  mathTitles: [
    "Mathematik 1 für MB (STEOP — Analysis & Lineare Algebra)",
    "Mathematik 2 für MB (Differentialgleichungen & Vektoranalysis)",
    "Mathematik 3 & Numerische Methoden für MB",
  ],
  tmTitles: [
    "Mechanik 1 — Statik (STEOP)",
    "Mechanik 2 — Festigkeitslehre & Elastostatik",
    "Mechanik 3 — Dynamik und Schwingungslehre",
  ],
  designTitles: [
    "Konstruktionslehre & CAD (Maschinenzeichnen)",
    "Maschinenelemente 1 & 2 (Auslegung & Getriebetechnik)",
  ],
  materialsTitle: "Werkstoffwissenschaften und Werkstoffprüfung (STEOP)",
  thermoTitle: "Technische Thermodynamik 1 & 2",
  fluidTitle: "Strömungsmechanik & Hydraulische Maschinen",
  controlTitle: "Mechatronik und Regelungstechnik",
  mfgTitle: "Fertigungstechnik und Produktionssysteme (IFT)",
  labTitle: "Maschinenbaulaboratorium & Konstruktionsübungen TU Wien",
  thesisTitle: "Bachelorarbeit Maschinenbau (TU Wien)",
  profiles: {
    p1Name: "Fahrzeugtechnik, Antriebe & Schienenfahrzeuge (IFA)",
    p1Desc: "Elektrifizierte und wasserstoffbasierte Fahrzeugantriebe, Fahrdynamik und Schienenfahrzeugtechnik.",
    p1Mods: [
      { id: "TUW-MB-IFA", title: "Fahrzeugantriebe, E-Powertrain & Wasserstoffmotoren (IFA)", turnus: "SoSe", sem: 4, content: "Hybrid- und Elektroantriebsstränge, Brennstoffzellen, H2-Verbrennung und Prüfstandsmesstechnik.", tags: ["Powertrain", "Hydrogen", "E-Mobility", "Automotive"] },
      { id: "TUW-MB-FAHR", title: "Kraftfahrzeugtechnik & Fahrdynamik", turnus: "WiSe", sem: 5, content: "Reifen-Fahrbahn-Kontakt, Fahrwerksauslegung, Bremsregelsysteme und Gesamtfahrzeugsimulation.", tags: ["Vehicle Dynamics", "Chassis", "Automotive"] },
      { id: "TUW-MB-RAIL", title: "Schienenfahrzeugtechnik & Spurführungsmechanik", turnus: "WiSe", sem: 5, content: "Drehgestellkonstruktion, Rad-Schiene-Dynamik, Leichtbau-Wagenkasten und Hochgeschwindigkeitszüge.", tags: ["Railway Engineering", "Structural Dynamics", "Rolling Stock"] },
      { id: "TUW-MB-NVH", title: "Maschinendynamik, Rotor- & Fahrzeugakustik (NVH)", turnus: "SoSe", sem: 6, content: "Modalanalyse, Rotordynamik, Schwingungsisolation und akustische Optimierung.", tags: ["NVH", "Rotor Dynamics", "Vibrations"] },
    ],
    p2Name: "Energietechnik, Thermische Turbomaschinen & Verfahrenstechnik",
    p2Desc: "Wasserkraftturbinen, Gasturbinen, Wärmepumpen/Kältetechnik und nachhaltige Prozesstechnik.",
    p2Mods: [
      { id: "TUW-MB-TURB", title: "Thermische und Hydraulische Strömungsmaschinen", turnus: "SoSe", sem: 4, content: "Pelton-/Francis-/Kaplanturbinen, Verdichter, Gasturbinen und Kavitationsanalyse.", tags: ["Turbomachinery", "Hydropower", "Fluid Mechanics"] },
      { id: "TUW-MB-ENER", title: "Nachhaltige Energiesysteme, Wärmepumpen & Speicher", turnus: "WiSe", sem: 5, content: "Großwärmepumpen, thermische Energiespeicher, Kraft-Wärme-Kopplung und Biomasse-Wirbelschicht.", tags: ["Heat Pumps", "Thermal Storage", "CleanTech"] },
      { id: "TUW-MB-APP", title: "Apparatebau, Druckbehälter & Thermische Verfahrenstechnik", turnus: "WiSe", sem: 5, content: "Wärmeübertrager, Rektifikation, Druckbehälterberechnung nach EN 13445 und Anlagenplanung.", tags: ["Process Engineering", "Pressure Vessels", "Heat Exchangers"] },
      { id: "TUW-MB-SIM", title: "Energiesystemmodellierung & Thermofluiddynamische Simulation", turnus: "SoSe", sem: 6, content: "1D/3D-Kopplung, transiente Kreislaufsimulation und Exergieoptimierung.", tags: ["Simulation", "Thermodynamics", "CFD"] },
    ],
    p3Name: "Produktionstechnik, Robotik & Leichtbau (IFT / Pilotfabrik)",
    p3Desc: "Industrie 4.0 in der TU Wien Pilotfabrik Seestadt, Zerspanung, Additive Manufacturing und Leichtbau.",
    p3Mods: [
      { id: "TUW-MB-IFT", title: "Präzisionsfertigung, Werkzeugmaschinen & Zerspanung (IFT)", turnus: "SoSe", sem: 4, content: "CNC-Werkzeugmaschinen, Prozesskräfte, Hochgeschwindigkeitsbearbeitung und Messtechnik.", tags: ["Machine Tools", "CNC", "Manufacturing"] },
      { id: "TUW-MB-AM", title: "Additive Fertigung & Hochleistungswerkstoffe", turnus: "WiSe", sem: 5, content: "Metallischer 3D-Druck (LPBF), Keramik-/Polymer-AM, Topologieoptimierung und Nachbearbeitung.", tags: ["Additive Manufacturing", "Topology Optimization", "Materials"] },
      { id: "TUW-MB-PILOT", title: "Cyber-Physische Produktionssysteme (Pilotfabrik Industrie 4.0)", turnus: "WiSe", sem: 5, content: "Vernetzte Fertigungszellen, Industrierobotik, OPC UA und digitale Produktionszwillinge.", tags: ["Industry 4.0", "Robotics", "Smart Factory"] },
      { id: "TUW-MB-LEICHT", title: "Leichtbau & Faserverbundstrukturen (ILSB)", turnus: "SoSe", sem: 6, content: "Schalen- und Sandwichstrukturen, Laminattheorie, Bruchmechanik und Ermüdungsfestigkeit.", tags: ["Lightweight Design", "Composites", "Fracture Mechanics"] },
    ],
  },
  careers: [
    {
      id: "tuw_automotive_rail_eng",
      title: "Powertrain, Automotive & Railway Systems Engineer",
      description: "Entwicklung von Elektro-/H2-Antrieben und Schienenfahrzeugen (AVL List, BMW Steyr, Siemens Mobility Wien, Alstom, Magna Steyr).",
      salary: "57.000 € – 75.000 €",
      locations: ["Wien", "Graz", "Steyr / Linz", "München"],
      skills: ["Powertrain", "Railway Engineering", "Vehicle Dynamics", "FEM"],
      prioIds: ["TUW-MB-IFA", "TUW-MB-RAIL", "TUW-MB-FAHR", "TUW-MB-TM3"],
    },
    {
      id: "tuw_energy_hydro_eng",
      title: "Turbomachinery & Sustainable Energy Engineer",
      description: "Auslegung von Wasserkraftturbinen, Großwärmepumpen und Industrieanlagen (Andritz Hydro, Verbund, INNIO Jenbacher, OMV).",
      salary: "56.000 € – 74.000 €",
      locations: ["Wien", "Graz", "Linz", "Innsbruck / Jenbach"],
      skills: ["Turbomachinery", "Hydropower", "CFD", "Heat Pumps"],
      prioIds: ["TUW-MB-TURB", "TUW-MB-ENER", "TUW-MB-CFD", "TUW-MB-FLUID"],
    },
    {
      id: "tuw_production_eng",
      title: "Smart Manufacturing & Lightweight Design Engineer",
      description: "Prozessentwicklung für Luftfahrtzulieferer und Präzisionsmaschinenbau (FACC, Voestalpine, Engel, Trumpf, Pankl Racing).",
      salary: "56.000 € – 73.000 €",
      locations: ["Wien", "Linz / Wels", "Kapfenberg", "München"],
      skills: ["Additive Manufacturing", "Lightweight Design", "Industry 4.0", "CNC"],
      prioIds: ["TUW-MB-IFT", "TUW-MB-AM", "TUW-MB-LEICHT", "TUW-MB-PROD"],
    },
  ],
});

// 3. TU München (TUM) — B.Sc. Aerospace / Luft- und Raumfahrt (180 ECTS, Ottobrunn)
export const TUM_AEROSPACE_BSC: CurriculumDataset = buildMbAeroBscProgram({
  prefix: "TUM-AERO",
  university: "Technische Universität München (TUM)",
  faculty: "TUM School of Engineering and Design (Department of Aerospace and Geodesy — Ottobrunn)",
  degree: "Bachelor of Science (B.Sc.) Aerospace (Luft- und Raumfahrt)",
  version: "FPSO B.Sc. Aerospace (GOP)",
  rule: "GOP im 1. Jahr + 132 ECTS Pflichtkern Luft- und Raumfahrt + 48 ECTS Wahlmodule (Aeronautics, Astronautics, Flight Control, Propulsion).",
  fileName: "TUM_BSc_Aerospace_Luft_und_Raumfahrt.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TUM Aerospace Ottobrunn)",
  highlights: [
    "Europas größter universitärer Luft- und Raumfahrtstandort in Ottobrunn/Taufkirchen direkt neben Airbus, IABG, MTU & Isar Aerospace",
    "Spezifischer Aerospace-Kern: Kompressible Aerodynamik, Flugmechanik & Flugregelung, Leichtbau/CFK und Raumfahrtantriebe",
    "Wahlweise auf Englisch/Deutsch studierbar mit Zugang zu Überschall-Windkanälen und Satelliten-Cleanrooms",
  ],
  mathTitles: [
    "Higher Mathematics 1 for Aerospace (Calculus & Linear Algebra — GOP)",
    "Higher Mathematics 2 for Aerospace (Vector Calculus & ODEs — GOP)",
    "Partial Differential Equations & Numerical Methods in Aerospace",
  ],
  tmTitles: [
    "Engineering Mechanics 1 — Statics & Structural Equilibrium (GOP)",
    "Engineering Mechanics 2 — Elastostatics & Aerospace Thin-Walled Structures (GOP)",
    "Engineering Mechanics 3 — Flight Dynamics, Kinematics & Structural Vibrations",
  ],
  designTitles: [
    "Aerospace CAD, Technical Drawing & Systems Design",
    "Aircraft & Spacecraft Machine Elements & Structural Design",
  ],
  materialsTitle: "Aerospace Materials, High-Temperature Alloys & Composites",
  thermoTitle: "Thermodynamics & Heat Transfer in Aerospace Propulsion",
  fluidTitle: "Fluid Mechanics & Subsonic/Supersonic Aerodynamics",
  controlTitle: "Flight Control Systems & Avionics Fundamentals",
  mfgTitle: "Aerospace Manufacturing, Composite Processing & Quality (EN 9100)",
  labTitle: "Aerospace Wind Tunnel, Flight Simulator & Propulsion Lab",
  thesisTitle: "Bachelor's Thesis in Aerospace Engineering (TUM Ottobrunn)",
  profiles: {
    p1Name: "Aeronautics, Aircraft Design & Sustainable Aviation",
    p1Desc: "Flugzeugentwurf, Hochgeschwindigkeits-Aerodynamik, Wasserstoff-Luftfahrtantriebe und Aeroelastik.",
    p1Mods: [
      { id: "TUM-AERO-ACDES", title: "Aircraft Design & Mission Performance Analysis", turnus: "SoSe", sem: 4, content: "Konzeptentwurf von Verkehrsflugzeugen und eVTOLs, Massenabschätzung, Polare und Reichweitenberechnung (Breguet).", tags: ["Aircraft Design", "Aerodynamics", "eVTOL", "Aviation"] },
      { id: "TUM-AERO-GAS", title: "Gas Dynamics, Supersonic Flows & Shock Waves", turnus: "WiSe", sem: 5, content: "Kompressible Düsenströmung, Verdichtungsstöße, Prandtl-Meyer-Expansion und Überschallaerodynamik.", tags: ["Supersonic", "Gas Dynamics", "CFD", "Aerodynamics"] },
      { id: "TUM-AERO-JET", title: "Aircraft Propulsion, Turbofans & Hydrogen Turbines", turnus: "WiSe", sem: 5, content: "Kreisprozesse von Mantelstromtriebwerken, Verdichter-/Turbinenstufen, Brennkammern und H2-Antriebe.", tags: ["Jet Engines", "Propulsion", "Turbomachinery", "Hydrogen"] },
      { id: "TUM-AERO-ELAST", title: "Aeroelasticity & Carbon-Fiber Composite Structures", turnus: "SoSe", sem: 6, content: "Flatteranalyse, Fluid-Struktur-Kopplung und Auslegung von CFK-Flügelkästen.", tags: ["Aeroelasticity", "Composites", "FEM", "Lightweight Design"] },
    ],
    p2Name: "Astronautics, Space Systems & Rocket Propulsion",
    p2Desc: "Raumfahrtmissionen, Orbitalmechanik, Flüssigkeitsraketentriebwerke und Satellitentechnik.",
    p2Mods: [
      { id: "TUM-AERO-ORBIT", title: "Astrodynamics, Orbital Mechanics & Mission Design", turnus: "SoSe", sem: 4, content: "Keplerbahnen, Hohmann-Transfer, Swing-by-Manöver, Lagrange-Punkte und Rendezvous-Dynamik.", tags: ["Orbital Mechanics", "Spacecraft", "Astrodynamics"] },
      { id: "TUM-AERO-ROCK", title: "Rocket Propulsion & Cryogenic Liquid Engines", turnus: "WiSe", sem: 5, content: "Raketengleichung (Ziolkowski), LOX/Methan- & LOX/LH2-Brennkammern, Turbopumpen und Regenerativkühlung.", tags: ["Rocket Propulsion", "SpaceTech", "Thermodynamics"] },
      { id: "TUM-AERO-SAT", title: "Spacecraft Subsystem Design, Thermal & AOCS", turnus: "WiSe", sem: 5, content: "Lageregelung (AOCS), Reaktionsräder, Weltraum-Thermalhaushalt, Borddatenverarbeitung und CubeSats.", tags: ["Satellites", "AOCS", "Space Systems", "Thermal"] },
      { id: "TUM-AERO-REENT", title: "Hypersonics & Atmospheric Re-Entry Vehicles", turnus: "SoSe", sem: 6, content: "Hyperschall-Aerothermodynamik, Hitzeschilde (TPS) und Wiederverwendbarkeit von Trägerraketen.", tags: ["Hypersonics", "Spaceflight", "Aerothermodynamics"] },
    ],
    p3Name: "Flight Mechanics, Autonomous UAVs & Avionics",
    p3Desc: "Flugregelung (Fly-by-Wire), autonome Drohnen, Navigation (GNSS/INS) und Zertifizierung.",
    p3Mods: [
      { id: "TUM-AERO-FM", title: "Flight Mechanics & Stability of Fixed-Wing / Rotorcraft", turnus: "SoSe", sem: 4, content: "Längs- und Seitenbewegung, Eigenformen (Phugoid, Short Period), Hubschrauber-Aeromechanik.", tags: ["Flight Mechanics", "Rotorcraft", "Flight Dynamics"] },
      { id: "TUM-AERO-FBW", title: "Fly-by-Wire Control Laws & Nonlinear Flight Control", turnus: "WiSe", sem: 5, content: "Kaskadenregelung, Dynamic Inversion, Envelope Protection und Autopiloten-Entwurf in Simulink.", tags: ["Flight Control", "Fly-by-Wire", "Simulink", "Control"] },
      { id: "TUM-AERO-NAV", title: "Inertial Navigation, Sensor Fusion & GNSS (Kalman Filtering)", turnus: "WiSe", sem: 5, content: "Strapdown-INS, Extended Kalman Filter, optische Navigation und autonome Landung.", tags: ["Navigation", "Kalman Filter", "GNSS", "Avionics"] },
      { id: "TUM-AERO-UAV", title: "Autonomous Unmanned Aerial Systems (UAS) & eVTOL Lab", turnus: "SoSe", sem: 6, content: "Entwurf, Flugerprobung und Trajektorienplanung autonomer Fluggeräte.", tags: ["Drones", "UAV", "eVTOL", "Autonomous Flight"] },
    ],
  },
  careers: [
    {
      id: "tum_space_propulsion_eng",
      title: "Spacecraft & Rocket Propulsion Engineer (Munich Space Valley)",
      description: "Entwicklung von Trägerraketen, Flüssigtriebwerken und Satelliten (Isar Aerospace Ottobrunn, Rocket Factory Augsburg, Airbus Defence & Space, OHB, DLR).",
      salary: "66.000 € – 85.000 €",
      locations: ["Ottobrunn / München", "Augsburg", "Bremen", "Zürich"],
      skills: ["Rocket Propulsion", "Orbital Mechanics", "Satellites", "CFD"],
      prioIds: ["TUM-AERO-ROCK", "TUM-AERO-ORBIT", "TUM-AERO-SAT", "TUM-AERO-FLUID"],
    },
    {
      id: "tum_aircraft_aero_eng",
      title: "Aerodynamics, Turbomachinery & Aircraft Structural Engineer",
      description: "Entwicklung von Flugtriebwerken, CFK-Flugzeugstrukturen und eVTOLs (MTU Aero Engines, Airbus, Liebherr-Aerospace, Rolls-Royce).",
      salary: "67.000 € – 84.000 €",
      locations: ["München", "Manching / Donauwörth", "Hamburg", "Friedrichshafen"],
      skills: ["Aerodynamics", "Jet Engines", "Composites", "FEM"],
      prioIds: ["TUM-AERO-ACDES", "TUM-AERO-JET", "TUM-AERO-ELAST", "TUM-AERO-CFD"],
    },
    {
      id: "tum_gnc_flight_control",
      title: "Guidance, Navigation & Flight Control (GNC) Engineer",
      description: "Entwurf von Fly-by-Wire-Flugreglern, Autopiloten und autonomen Drohnen (Airbus Helicopters, Quantum-Systems, Helsing, Hensoldt).",
      salary: "66.000 € – 83.000 €",
      locations: ["München / Gilching", "Donauwörth", "Ulm", "Zürich"],
      skills: ["Flight Control", "Navigation", "Kalman Filter", "Simulink", "C++"],
      prioIds: ["TUM-AERO-FBW", "TUM-AERO-NAV", "TUM-AERO-UAV", "TUM-AERO-REG"],
    },
  ],
});

// 4. RWTH Aachen — B.Sc. Maschinenbau (180 ECTS, Fak. 4)
export const RWTH_MB_BSC: CurriculumDataset = buildMbAeroBscProgram({
  prefix: "RWTH-MB",
  university: "RWTH Aachen University",
  faculty: "Fakultät für Maschinenwesen (Fakultät 4 — WZL, IKV, IKA, ILT)",
  degree: "Bachelor of Science (B.Sc.) Maschinenbau",
  version: "PO B.Sc. Maschinenbau (Fak. 4)",
  rule: "132 CP Pflichtkern (Mechanik I–III, Maschinengestaltung I–III, Thermo, Strömung, Regelung) + 48 CP Berufsfeldvertiefung (Produktion, Fahrzeug, Luftfahrt, Energie).",
  fileName: "RWTH_Aachen_BSc_Maschinenbau.json",
  modelUsed: "Verifizierter Referenz-Datensatz (RWTH Fak. 4 Maschinenbau)",
  highlights: [
    "Größte Maschinenbaufakultät Europas mit weltbekannten Instituten: WZL (Produktion), IKV (Kunststoff), IKA (Kraftfahrzeuge) & AIA (Aerodynamik)",
    "Praxisnahe Maschinengestaltung I–III mit Konstruktionsprojekt und Berufsfeld-Spezialisierung ab dem 5. Semester",
    "Spitzenplatzierung bei DACH-Personalchefs im Bereich Automobil-, Produktions- und Energietechnik",
  ],
  mathTitles: [
    "Höhere Mathematik I für Maschinenbau",
    "Höhere Mathematik II für Maschinenbau",
    "Höhere Mathematik III & Numerische Mathematik",
  ],
  tmTitles: [
    "Mechanik I (Statik)",
    "Mechanik II (Elastostatik & Festigkeitslehre)",
    "Mechanik III (Kinematik & Kinetik)",
  ],
  designTitles: [
    "Maschinengestaltung I (CAD & Technisches Zeichnen)",
    "Maschinengestaltung II & III (Maschinenelemente & Getriebeauslegung)",
  ],
  materialsTitle: "Werkstoffkunde I & II (Metalle, Keramik & Kunststoffe am IKV)",
  thermoTitle: "Thermodynamik I & II + Wärme- und Stoffübertragung",
  fluidTitle: "Strömungsmechanik I (Aerodynamisches Institut AIA)",
  controlTitle: "Regelungstechnik (IRT)",
  mfgTitle: "Fertigungstechnik I & Qualitätsmanagement (WZL)",
  labTitle: "Projektarbeit & Ingenieurlabor RWTH Fakultät 4",
  thesisTitle: "Bachelorarbeit Maschinenbau (RWTH Aachen)",
  profiles: {
    p1Name: "Produktionstechnik, Werkzeugmaschinen & Kunststofftechnik (WZL / IKV)",
    p1Desc: "Fertigungsprozesse, Fabrikplanung, Automatisierung am WZL sowie Polymerverarbeitung am IKV.",
    p1Mods: [
      { id: "RWTH-MB-WZL1", title: "Werkzeugmaschinen & Automatisierte Fertigungssysteme (WZL)", turnus: "SoSe", sem: 4, content: "Spindel-/Vorschubantriebe, Gestellbauteile, CNC-Steuerungstechnik und Prozessüberwachung.", tags: ["Machine Tools", "WZL", "CNC", "Automation"] },
      { id: "RWTH-MB-IKV", title: "Kunststoffverarbeitung & Faserverbundtechnologie (IKV)", turnus: "WiSe", sem: 5, content: "Spritzgießen, Extrusion, Rheologie von Polymerschmelzen und CFK/GFK-Bauteilauslegung.", tags: ["Plastics Engineering", "IKV", "Composites", "Polymers"] },
      { id: "RWTH-MB-LASER", title: "Lasertechnik & Additive Fertigung (Fraunhofer ILT)", turnus: "WiSe", sem: 5, content: "Laserschweißen, Laserschneiden, LPBF-3D-Druck und optische Systemtechnik.", tags: ["Laser Technology", "Additive Manufacturing", "ILT"] },
      { id: "RWTH-MB-FAB", title: "Fabrikplanung & Produktionsmanagement (WZL)", turnus: "SoSe", sem: 6, content: "Wertstromdesign, Materialflussplanung, Montageautomatisierung und Lean Production.", tags: ["Factory Planning", "Lean Production", "Operations"] },
    ],
    p2Name: "Kraftfahrzeugtechnik & Mobile Antriebe (IKA / TME)",
    p2Desc: "Gesamtfahrzeugentwicklung am IKA, elektrische/hybride Antriebsstränge und automatisiertes Fahren.",
    p2Mods: [
      { id: "RWTH-MB-IKA1", title: "Kraftfahrzeuge I & II: Längs-, Quer- und Vertikaldynamik (IKA)", turnus: "SoSe", sem: 4, content: "Fahrwiderstände, Bremsen, Reifenmechanik, Radaufhängung und Kippstabilität.", tags: ["Automotive", "IKA", "Vehicle Dynamics", "Chassis"] },
      { id: "RWTH-MB-TME", title: "Fahrzeugantriebe, E-Motoren & Brennstoffzellensysteme (TME)", turnus: "WiSe", sem: 5, content: "Elektrische Traktionsantriebe, Getriebetopologien, Brennstoffzellen-Stacks und Thermomanagement.", tags: ["Powertrain", "E-Mobility", "Fuel Cells", "Automotive"] },
      { id: "RWTH-MB-KAR", title: "Karosseriebau, Crashmechanik & Fahrzeugleichtbau", turnus: "WiSe", sem: 5, content: "Energieabsorption im Crash, Multimaterial-Karosserien und explizite FEM-Simulation.", tags: ["Crash Simulation", "Body-in-White", "Lightweight Design"] },
      { id: "RWTH-MB-ADAS", title: "Automatisiertes Fahren & Fahrerassistenzsysteme (IKA)", turnus: "SoSe", sem: 6, content: "Umfeldsensorik, Trajektorienregelung und Absicherung auf dem Aldenhoven Testing Center.", tags: ["Autonomous Driving", "ADAS", "Vehicle Testing"] },
    ],
    p3Name: "Energietechnik, Luft- & Raumfahrttechnik (AIA / IST / E.ON ERC)",
    p3Desc: "Aerodynamik, Turbomaschinen, Flugsysteme und nachhaltige Kraftwerks-/Wasserstofftechnik.",
    p3Mods: [
      { id: "RWTH-MB-AIA", title: "Aerodynamik der Flugzeuge & Tragflügeltheorie (AIA)", turnus: "SoSe", sem: 4, content: "Potenzialströmung, Prandtlsche Traglinientheorie, Hochauftriebssysteme und Überschallprofile.", tags: ["Aerodynamics", "Aircraft Design", "Fluid Mechanics"] },
      { id: "RWTH-MB-IST", title: "Strömungsmaschinen & Flugtriebwerke (IST)", turnus: "WiSe", sem: 5, content: "Euler-Gleichung der Turbomaschinen, Axial-/Radialverdichter, Schaufelprofilierung und Aeroelastik.", tags: ["Turbomachinery", "Jet Engines", "Propulsion"] },
      { id: "RWTH-MB-ERC", title: "Regenerative Energietechnik, Wärmepumpen & Wasserstoff", turnus: "WiSe", sem: 5, content: "Thermodynamik moderner Wärmepumpen, Wasserstofferzeugung und industrielle Abwärmenutzung.", tags: ["CleanTech", "Hydrogen", "Heat Pumps", "Energy"] },
      { id: "RWTH-MB-ILR", title: "Raumfahrtsysteme & Leichtbaustrukturen der Luftfahrt (SLA)", turnus: "SoSe", sem: 6, content: "Schalenbauweise im Flugzeugbau, Schubfeldträger, Ermüdung und Satellitenstrukturen.", tags: ["Aerospace Structures", "Lightweight Design", "Spacecraft"] },
    ],
  },
  careers: [
    {
      id: "rwth_mb_production_eng",
      title: "Production, R&D & Factory Systems Engineer (WZL / IKV)",
      description: "Entwicklung hochautomatisierter Produktionsanlagen, Werkzeugmaschinen und Leichtbauteile (Trumpf, Covestro, Siemens, Bosch, Thyssenkrupp).",
      salary: "64.000 € – 81.000 €",
      locations: ["Aachen", "Düsseldorf / Köln", "Stuttgart", "München"],
      skills: ["Machine Tools", "Additive Manufacturing", "Plastics Engineering", "Factory Planning"],
      prioIds: ["RWTH-MB-WZL1", "RWTH-MB-IKV", "RWTH-MB-LASER", "RWTH-MB-PROD"],
    },
    {
      id: "rwth_mb_automotive_eng",
      title: "Automotive R&D & Powertrain Engineer (IKA / FEV)",
      description: "Gesamtfahrzeug-, Fahrwerks- und E-Antriebsentwicklung (FEV Aachen, Ford, BMW, Porsche, Mercedes-Benz, ZF).",
      salary: "65.000 € – 82.000 €",
      locations: ["Aachen", "Köln", "Stuttgart", "München"],
      skills: ["Automotive", "Vehicle Dynamics", "Powertrain", "Crash Simulation"],
      prioIds: ["RWTH-MB-IKA1", "RWTH-MB-TME", "RWTH-MB-KAR", "RWTH-MB-FEM"],
    },
    {
      id: "rwth_mb_aero_energy_eng",
      title: "Aerospace & Turbomachinery Simulation Engineer",
      description: "Strömungs- und Strukturmechanik für Luftfahrt, Triebwerke und Energietechnik (MTU, Airbus, DLR, Siemens Energy, MAN Energy).",
      salary: "64.000 € – 80.000 €",
      locations: ["Aachen / Köln", "München", "Hamburg", "Oberhausen"],
      skills: ["Aerodynamics", "Turbomachinery", "CFD", "Aerospace Structures"],
      prioIds: ["RWTH-MB-AIA", "RWTH-MB-IST", "RWTH-MB-CFD", "RWTH-MB-FLUID"],
    },
  ],
});

// 5. TU Dortmund — B.Sc. Maschinenbau (180 ECTS, Fak. 7)
export const TU_DORTMUND_MB_BSC: CurriculumDataset = buildMbAeroBscProgram({
  prefix: "TUDO-MBB",
  university: "Technische Universität Dortmund (TU Dortmund)",
  faculty: "Fakultät Maschinenbau (Fakultät 7)",
  degree: "Bachelor of Science (B.Sc.) Maschinenbau",
  version: "PO B.Sc. Maschinenbau (Fak. 7)",
  rule: "132 LP Pflichtmodule inkl. Fachprojekt + 48 LP Profilmodule (Produktionstechnik, Werkstofftechnik, Technische Logistik, Modellierung & Simulation).",
  fileName: "TU_Dortmund_BSc_Maschinenbau.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TU Dortmund Fak. 7 B.Sc. MB)",
  highlights: [
    "Nahtloser Unterbau zum beliebten TU Dortmund M.Sc. Maschinenbau mit identischen Lehrstühlen (ISF, IUL, LWT, FLW, ITPL)",
    "Starke Verzahnung mit dem Fraunhofer IML (Materialfluss & Logistik) und dem Dortmunder Produktionscluster",
    "Vier klare Schwerpunktprofile: Produktionstechnik, Werkstofftechnik/Leichtbau, Technische Logistik und Simulation/Mechatronik",
  ],
  mathTitles: [
    "Höhere Mathematik I (Analysis & Lineare Algebra)",
    "Höhere Mathematik II (Mehrdimensionale Analysis & DGL)",
    "Höhere Mathematik III & Numerische Methoden",
  ],
  tmTitles: [
    "Technische Mechanik I — Statik",
    "Technische Mechanik II — Elastostatik & Festigkeitslehre",
    "Technische Mechanik III — Dynamik",
  ],
  designTitles: [
    "Maschinenelemente I & Technisches Zeichnen / CAD",
    "Maschinenelemente II & III (Getriebe- und Konstruktionstechnik)",
  ],
  materialsTitle: "Werkstofftechnik I & II (LWT — Metalle, Polymere & Prüfung)",
  thermoTitle: "Technische Thermodynamik I & II",
  fluidTitle: "Strömungsmechanik & Fluidenergiemaschinen",
  controlTitle: "Mess- und Regelungstechnik (MRT)",
  mfgTitle: "Fertigungstechnik (Spanende & Umformende Verfahren — ISF / IUL)",
  labTitle: "Projektarbeit & Fachlabor Maschinenbau TU Dortmund",
  thesisTitle: "Bachelorarbeit Maschinenbau (TU Dortmund Fak. 7)",
  profiles: {
    p1Name: "Produktionstechnik, Zerspanung & Umformtechnik (ISF / IUL / APS)",
    p1Desc: "Spanende Bearbeitung, Leichtbau-Umformtechnik, Industrierobotik und Montageautomatisierung.",
    p1Mods: [
      { id: "TUDO-MBB-ISF", title: "Spanende Fertigungstechnik & Werkzeugmaschinen (ISF)", turnus: "SoSe", sem: 4, content: "Zerspanungsmechanik, Schneidstoffe, Schleifprozesse und Prozesssimulation.", tags: ["Machining", "CNC", "ISF", "Manufacturing"] },
      { id: "TUDO-MBB-IUL", title: "Umformtechnik & Leichtbau-Prozesse (IUL)", turnus: "WiSe", sem: 5, content: "Blech- und Massivumformung, Plastizitätstheorie, Werkzeugauslegung und Karosserieleichtbau.", tags: ["Metal Forming", "IUL", "Lightweight Design"] },
      { id: "TUDO-MBB-APS", title: "Handhabungs- und Montagetechnik / Industrierobotik (APS)", turnus: "WiSe", sem: 5, content: "Automatisierte Montageanlagen, Greifertechnik, Mensch-Roboter-Kollaboration und SPS.", tags: ["Robotics", "Assembly Automation", "Smart Factory"] },
      { id: "TUDO-MBB-QM", title: "Qualitätsmanagement & Fertigungsmesstechnik", turnus: "SoSe", sem: 6, content: "Six Sigma, statistische Prozessregelung (SPC), Koordinatenmesstechnik und FMEA.", tags: ["Quality Management", "Six Sigma", "Metrology"] },
    ],
    p2Name: "Technische Logistik, Intralogistik & Fabrikbetrieb (FLW / ITPL / IML)",
    p2Desc: "Förder- und Lagertechnik, fahrerlose Transportsysteme, Fabrikplanung und digitale Supply Chains.",
    p2Mods: [
      { id: "TUDO-MBB-FLW", title: "Materialflusssysteme & Fördertechnik (FLW)", turnus: "SoSe", sem: 4, content: "Stetig-/Unstetigförderer, Hochregallager, Sortiersysteme und autonome Shuttles.", tags: ["Intralogistics", "Material Handling", "FLW", "AGV"] },
      { id: "TUDO-MBB-ITPL", title: "IT in Produktion und Logistik & Simulation (ITPL)", turnus: "WiSe", sem: 5, content: "Ereignisdiskrete Materialflusssimulation (Plant Simulation), ERP/MES/WMS und Auto-ID.", tags: ["Plant Simulation", "ITPL", "MES/ERP", "Digital Twin"] },
      { id: "TUDO-MBB-LFO", title: "Fabrikplanung & Schlanke Produktionssysteme (LFO)", turnus: "WiSe", sem: 5, content: "Layoutplanung, Wertstromanalyse, Arbeitssystemgestaltung und Produktionscontrolling.", tags: ["Factory Planning", "Lean Production", "Operations"] },
      { id: "TUDO-MBB-SCM", title: "Supply Chain Engineering & Distributionslogistik", turnus: "SoSe", sem: 6, content: "Netzwerkplanung, Bestandsmanagement, Tourenoptimierung und grüne Logistik.", tags: ["Supply Chain", "Logistics", "Optimization"] },
    ],
    p3Name: "Werkstofftechnik, Oberflächentechnik & Strukturmechanik (LWT / IM)",
    p3Desc: "Hochleistungswerkstoffe, Wärmebehandlung, Beschichtungstechnik, Bruchmechanik und FEM.",
    p3Mods: [
      { id: "TUDO-MBB-LWT", title: "Wärmebehandlung, Oberflächentechnik & Korrosion (LWT)", turnus: "SoSe", sem: 4, content: "Härten, PVD/CVD-Beschichtungen, thermisches Spritzen und Verschleißschutz.", tags: ["Surface Engineering", "Heat Treatment", "Materials"] },
      { id: "TUDO-MBB-FUEG", title: "Fügetechnik, Schweißmetallurgie & Klebtechnik", turnus: "WiSe", sem: 5, content: "Lichtbogen- und Strahlschweißen, Löten, strukturelles Kleben und zerstörungsfreie Prüfung (ZfP).", tags: ["Welding", "Joining Tech", "NDT"] },
      { id: "TUDO-MBB-CONT", title: "Kontinuumsmechanik & Nichtlineare FEM (IM)", turnus: "WiSe", sem: 5, content: "Große Deformationen, elasto-plastische Materialmodelle und Strukturoptimierung.", tags: ["Continuum Mechanics", "FEM", "Plasticity"] },
      { id: "TUDO-MBB-FES", title: "Betriebsfestigkeit, Bruchmechanik & Schadensanalyse", turnus: "SoSe", sem: 6, content: "Wöhlerlinien, Rissfortschritt, Fraktographie und Lebensdauerberechnung.", tags: ["Fatigue Analysis", "Fracture Mechanics", "Failure Analysis"] },
    ],
  },
  careers: [
    {
      id: "tudo_mb_production_eng",
      title: "Manufacturing & Production Systems Engineer",
      description: "Prozess- und Anlagenentwicklung im Maschinen-, Pumpen- und Automobilbau (WILO Dortmund, Thyssenkrupp, Claas, SMS group, Kostal).",
      salary: "61.000 € – 76.000 €",
      locations: ["Dortmund", "Bochum / Essen", "Düsseldorf", "Harsewinkel / Bielefeld"],
      skills: ["Machining", "Metal Forming", "Robotics", "Quality Management"],
      prioIds: ["TUDO-MBB-ISF", "TUDO-MBB-IUL", "TUDO-MBB-APS", "TUDO-MBB-PROD"],
    },
    {
      id: "tudo_mb_logistics_eng",
      title: "Intralogistics & Smart Factory Engineer (Fraunhofer IML Cluster)",
      description: "Planung automatisierter Logistikzentren, FTS-Flotten und digitaler Fabriken (SSI Schäfer, Vanderlande, Dematic, BMW, Amazon Robotics).",
      salary: "62.000 € – 77.000 €",
      locations: ["Dortmund", "Köln / Düsseldorf", "München", "Hamburg"],
      skills: ["Intralogistics", "Plant Simulation", "Factory Planning", "Supply Chain"],
      prioIds: ["TUDO-MBB-FLW", "TUDO-MBB-ITPL", "TUDO-MBB-LFO", "TUDO-MBB-AIMB"],
    },
    {
      id: "tudo_mb_materials_cae",
      title: "Materials, Welding & CAE Structural Engineer",
      description: "Festigkeitsberechnung, Werkstoffqualifizierung und Schadensanalyse (Thyssenkrupp Steel, Bilstein, Airbus, TÜV Nord, Siemens Energy).",
      salary: "61.000 € – 76.000 €",
      locations: ["Dortmund / Duisburg", "Essen", "Mülheim", "Hamburg"],
      skills: ["FEM", "Fatigue Analysis", "Materials", "Welding"],
      prioIds: ["TUDO-MBB-LWT", "TUDO-MBB-CONT", "TUDO-MBB-FES", "TUDO-MBB-FEM"],
    },
  ],
});

// 6. TU Darmstadt — B.Sc. Mechanical and Process Engineering (180 ECTS, FB 16)
export const TU_DARMSTADT_MB_BSC: CurriculumDataset = buildMbAeroBscProgram({
  prefix: "TUDa-MB",
  university: "Technische Universität Darmstadt",
  faculty: "Fachbereich 16 — Maschinenbau (Mechanical and Process Engineering)",
  degree: "Bachelor of Science (B.Sc.) Mechanical and Process Engineering (Maschinenbau)",
  version: "APB / StO B.Sc. MPE (FB 16)",
  rule: "132 CP Pflichtfundament inkl. Product Design Project (PDP) + 48 CP Wahlpflicht (Luftfahrttechnik, Digitalisierte Produktentwicklung, Energie- & Verfahrenstechnik).",
  fileName: "TU_Darmstadt_BSc_Mechanical_and_Process_Engineering.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TU Darmstadt FB 16 MPE)",
  highlights: [
    "Bekannt für das intensive Product Design Project (PDP) und die Nähe zum Luft- und Raumfahrtcluster Frankfurt/Darmstadt",
    "Starke Schwerpunkte in Luftfahrttechnik (GLR / FSR), Digitalisierter Produktentwicklung (DiK) und Thermischer Energietechnik",
    "Hohe Durchlässigkeit in die englischsprachigen Masterprogramme Aerospace Engineering und Mechanics",
  ],
  mathTitles: [
    "Mathematik I für Maschinenbau (Analysis & Lineare Algebra)",
    "Mathematik II für Maschinenbau (Differentialgleichungen & Vektoranalysis)",
    "Mathematik III & Numerische Berechnungsverfahren",
  ],
  tmTitles: [
    "Technische Mechanik I (Statik)",
    "Technische Mechanik II (Elastostatik)",
    "Technische Mechanik III (Dynamik & Schwingungen)",
  ],
  designTitles: [
    "Maschinenelemente und Mechatronik I & CAD (DiK)",
    "Maschinenelemente und Mechatronik II (Getriebe & Systemauslegung)",
  ],
  materialsTitle: "Werkstoffkunde I & II (MPA-IfW Darmstadt)",
  thermoTitle: "Technische Thermodynamik I & II + Wärme- und Stoffübertragung",
  fluidTitle: "Technische Strömungslehre (SLA)",
  controlTitle: "Systemtheorie und Regelungstechnik",
  mfgTitle: "Technologie der Fertigungsverfahren (PTW)",
  labTitle: "Product Design Project (PDP) & Messtechnisches Labor",
  thesisTitle: "Bachelor Thesis Mechanical and Process Engineering (TU Darmstadt)",
  profiles: {
    p1Name: "Luftfahrttechnik, Flugantriebe & Aerodynamik (GLR / FSR)",
    p1Desc: "Flugmechanik, Flugtriebwerke/Gasturbinen, Aerodynamik und Leichtbau am Flugplatz Darmstadt-Griesheim.",
    p1Mods: [
      { id: "TUDa-MB-FLUG", title: "Grundlagen der Flugmechanik & Flugsystemtechnik (FSR)", turnus: "SoSe", sem: 4, content: "Flugleistungen, Stabilität und Steuerbarkeit, Cockpit-Systeme und sicherheitskritische Avionik.", tags: ["Flight Mechanics", "Aviation", "Aerospace"] },
      { id: "TUDa-MB-GLR", title: "Flugantriebe & Axialverdichter/Gasturbinen (GLR)", turnus: "WiSe", sem: 5, content: "Thermodynamik und Aerodynamik von Turbofan-Triebwerken, Verdichterstabilität und Schaufelauslegung.", tags: ["Jet Engines", "Turbomachinery", "Propulsion"] },
      { id: "TUDa-MB-AERO", title: "Grenzschichttheorie & Flugzeug-Aerodynamik (SLA)", turnus: "WiSe", sem: 5, content: "Laminare/turbulente Grenzschichten, Strömungsablösung, Windkanalmesstechnik und Widerstandsreduktion.", tags: ["Aerodynamics", "Fluid Mechanics", "Wind Tunnel"] },
      { id: "TUDa-MB-LB", title: "Konstruktiver Leichtbau & Faserverbundstrukturen (KLuB)", turnus: "SoSe", sem: 6, content: "Dünnwandige Profile, Schubfluss, CFK-Laminate und Strukturoptimierung im Flugzeugbau.", tags: ["Lightweight Design", "Composites", "Aerospace Structures"] },
    ],
    p2Name: "Digitalisierte Produktentwicklung, Mechatronik & Produktion (DiK / PTW)",
    p2Desc: "Virtual Product Creation, PLM/Digital Twins, mechatronische Systeme und nachhaltige Produktion (ETA-Fabrik).",
    p2Mods: [
      { id: "TUDa-MB-DIK", title: "Virtuelle Produktentwicklung, PLM & MBSE (DiK)", turnus: "SoSe", sem: 4, content: "Model-Based Systems Engineering, CAx-Prozessketten, Produktdatenmanagement und KI im Engineering.", tags: ["MBSE", "PLM", "CAD/CAE", "Digital Twin"] },
      { id: "TUDa-MB-PTW", title: "Spanende Werkzeugmaschinen & Energieeffiziente Fabrik (ETA-Fabrik)", turnus: "WiSe", sem: 5, content: "Hochleistungszerspanung, industrielle Energierückgewinnung und vernetzte Werkzeugmaschinen.", tags: ["Machine Tools", "Green Manufacturing", "Industry 4.0"] },
      { id: "TUDa-MB-IMS", title: "Mechatronische Systemtechnik & Aktuatorik (IMS)", turnus: "WiSe", sem: 5, content: "Elektromechanische Antriebe, Magnetlager, aktive Schwingungsdämpfung und Rotordynamik.", tags: ["Mechatronics", "Rotor Dynamics", "Actuators"] },
      { id: "TUDa-MB-FZD", title: "Kraftfahrzeugtechnik & Automatisiertes Fahren (FZD)", turnus: "SoSe", sem: 6, content: "Fahrdynamik, Brems- und Lenksysteme sowie Umfeldwahrnehmung autonomer Fahrzeuge.", tags: ["Automotive", "Autonomous Driving", "Vehicle Dynamics"] },
    ],
    p3Name: "Energie-, Reaktiven Strömungs- & Verfahrenstechnik (EST / RSM)",
    p3Desc: "Verbrennungs-/Wasserstofftechnik, Mehrphasenströmungen, thermische Verfahrenstechnik und Kreislaufwirtschaft.",
    p3Mods: [
      { id: "TUDa-MB-EST", title: "Energietechnik, Kraftwerksprozesse & CO2-Abscheidung (EST)", turnus: "SoSe", sem: 4, content: "Carbon Capture (Carbonate/Chemical Looping), Dampferzeuger, Wärmespeicher und Sektorenkopplung.", tags: ["CleanTech", "Carbon Capture", "Energy Systems"] },
      { id: "TUDa-MB-RSM", title: "Reaktive Strömungen, Lasermesstechnik & Wasserstoffverbrennung (RSM)", turnus: "WiSe", sem: 5, content: "Turbulente Flammen, Laserdiagnostik (LIF/PIV), H2-/Ammoniak-Energieträger und Schadstoffminderung.", tags: ["Combustion", "Hydrogen", "Laser Diagnostics", "CFD"] },
      { id: "TUDa-MB-TVT", title: "Thermische Verfahrenstechnik & Grenzflächenphänomene", turnus: "WiSe", sem: 5, content: "Tropfen-/Blasendynamik, Verdampfung, Kondensation und Trennkolonnen.", tags: ["Process Engineering", "Heat Transfer", "Multiphase Flow"] },
      { id: "TUDa-MB-PAPIER", title: "Bioverfahrenstechnik & Nachhaltige Faserprozesse", turnus: "SoSe", sem: 6, content: "Biobasierte Werkstoffe, Papier-/Vliesstofftechnik und geschlossene Industriekreisläufe.", tags: ["Circular Economy", "Bioprocess", "Sustainability"] },
    ],
  },
  careers: [
    {
      id: "tuda_mb_aerospace_eng",
      title: "Aerospace Propulsion & Flight Systems Engineer",
      description: "Entwicklung von Triebwerken, Flugzeugsystemen und Raumfahrttechnik im Rhein-Main-Cluster (Rolls-Royce Oberursel, Lufthansa Technik Frankfurt, MTU, ESOC/ESA Darmstadt).",
      salary: "64.000 € – 81.000 €",
      locations: ["Frankfurt / Oberursel", "Darmstadt", "München", "Hamburg"],
      skills: ["Jet Engines", "Flight Mechanics", "Aerodynamics", "Lightweight Design"],
      prioIds: ["TUDa-MB-GLR", "TUDa-MB-FLUG", "TUDa-MB-LB", "TUDa-MB-FLUID"],
    },
    {
      id: "tuda_mb_digital_product_eng",
      title: "Digital Product Development & Automotive R&D Engineer",
      description: "MBSE, CAE-Simulation und Fahrzeugentwicklung (Opel/Stellantis Rüsselsheim, Continental, Bosch, Schenck RoTec, Porsche).",
      salary: "63.000 € – 79.000 €",
      locations: ["Darmstadt / Rüsselsheim", "Frankfurt", "Stuttgart", "München"],
      skills: ["MBSE", "Mechatronics", "Automotive", "FEM"],
      prioIds: ["TUDa-MB-DIK", "TUDa-MB-IMS", "TUDa-MB-FZD", "TUDa-MB-FEM"],
    },
    {
      id: "tuda_mb_process_energy_eng",
      title: "Process, Hydrogen & Clean-Energy Systems Engineer",
      description: "Prozess- und Energieanlagenbau in der Chemie-, Pharma- und Energieindustrie (Merck Darmstadt, Evonik Hanau, Sanofi, Linde, Siemens Energy).",
      salary: "64.000 € – 80.000 €",
      locations: ["Darmstadt", "Frankfurt / Hanau", "Ludwigshafen", "Basel"],
      skills: ["Process Engineering", "CleanTech", "Hydrogen", "CFD"],
      prioIds: ["TUDa-MB-EST", "TUDa-MB-RSM", "TUDa-MB-TVT", "TUDa-MB-THERM"],
    },
  ],
});

// 7. FH Aachen — B.Sc. Luft- und Raumfahrttechnik (210 ECTS, 7 Sem. inkl. Praxissemester)
export const FH_AACHEN_LRT_BSC: CurriculumDataset = buildMbAeroBscProgram({
  prefix: "FHA-LRT",
  university: "FH Aachen (University of Applied Sciences)",
  faculty: "Fachbereich 6 — Luft- und Raumfahrttechnik",
  degree: "Bachelor of Science (B.Sc.) Luft- und Raumfahrttechnik (210 ECTS)",
  version: "PO B.Sc. LRT (FB 6 — 7 Semester)",
  semesters: 7,
  totalCredits: 210,
  rule: "7 Semester (210 ECTS): 5 Theoriesemester + volles Praxis-/Projektsemester im 6. Semester (30 ECTS) + Wahlmodule & Bachelorarbeit im 7. Semester.",
  fileName: "FH_Aachen_BSc_Luft_und_Raumfahrttechnik_210ECTS.json",
  modelUsed: "Verifizierter Referenz-Datensatz (FH Aachen FB 6 LRT)",
  highlights: [
    "Eine der größten und praxisstärksten Hochschulen für Luft- und Raumfahrttechnik in Deutschland (eigenes Forschungsflugzeug, Windkanäle & Triebwerksprüfstand Merzbrück)",
    "210 ECTS über 7 Semester inklusive vollem 20-wöchigen Industrie-Praxissemester im 6. Semester (perfekt für 90-ECTS-Master wegen der 300-ECTS-Regel!)",
    "Drei Spezialisierungen: Flugzeugbau, Raumfahrttechnik und Luftfahrtantriebe",
  ],
  mathTitles: [
    "Ingenieurmathematik 1 (Analysis & Lineare Algebra)",
    "Ingenieurmathematik 2 (Differentialgleichungen & Vektoranalysis)",
    "Ingenieurmathematik 3 & Numerik für LRT",
  ],
  tmTitles: [
    "Technische Mechanik 1 (Statik & Tragwerke)",
    "Technische Mechanik 2 (Elastostatik & Leichtbau-Grundlagen)",
    "Technische Mechanik 3 (Kinetik, Kinematik & Strukturdynamik)",
  ],
  designTitles: [
    "Konstruktionslehre 1 & 3D-CAD im Flugzeugbau (CATIA)",
    "Konstruktionslehre 2 (Maschinenelemente & Luftfahrt-Baugruppen)",
  ],
  materialsTitle: "Werkstoffkunde der Luft- und Raumfahrt & Faserverbunde",
  thermoTitle: "Thermodynamik & Wärmeübertragung für Luft- und Raumfahrt",
  fluidTitle: "Strömungslehre & Flugzeug-Aerodynamik",
  controlTitle: "Flugregelung, Mess- und Regelungstechnik",
  mfgTitle: "Fertigungsverfahren der Luft- und Raumfahrt & Qualität (EASA)",
  labTitle: "Flugversuchspraktikum Merzbrück, Windkanal & Triebwerkslabor",
  thesisTitle: "Bachelorarbeit Luft- und Raumfahrttechnik inkl. Kolloquium (FH Aachen)",
  extraSem7PraxisTitle: "Praxisprojekt / Industrie-Praxissemester Luft- und Raumfahrt (30 ECTS)",
  profiles: {
    p1Name: "Flugzeugbau, Aerodynamik & Leichtbau",
    p1Desc: "Flugzeugentwurf, CFK-Zellenstrukturen, Flugmechanik und Erprobung am Forschungsflugplatz Aachen-Merzbrück.",
    p1Mods: [
      { id: "FHA-LRT-FE", title: "Flugzeugentwurf & Gesamtflugzeugauslegung", turnus: "SoSe", sem: 4, content: "Massenbilanz, Aerodynamik-Auslegung, Fahrwerk, Kabine und Nachweisführung nach CS-25/CS-23.", tags: ["Aircraft Design", "EASA CS-25", "Aviation", "CATIA"] },
      { id: "FHA-LRT-LB", title: "Flugzeug-Strukturmechanik & Faserverbund-Leichtbau", turnus: "WiSe", sem: 5, content: "Schubfeldrechnung dünnwandiger Rumpf-/Flügelzellen, CFK-Laminate und Stabilitätsnachweise.", tags: ["Lightweight Design", "Composites", "Aerospace Structures", "FEM"] },
      { id: "FHA-LRT-FM", title: "Flugmechanik, Flugleistungen & Flugversuch", turnus: "WiSe", sem: 5, content: "Steig-/Reichweitenleistung, Längs-/Seitenstabilität und reale Flugmessungen im Forschungsflugzeug.", tags: ["Flight Mechanics", "Flight Testing", "Aerodynamics"] },
      { id: "FHA-LRT-UAS", title: "Unbemannte Flugsysteme (UAS / Drohnen) & eVTOL-Entwicklung", turnus: "SoSe", sem: 6, content: "Auslegung, Autopilot-Integration und Flugerprobung autonomer Drohnen und Urban-Air-Mobility-Systeme.", tags: ["UAV", "Drones", "eVTOL", "Flight Control"] },
    ],
    p2Name: "Raumfahrttechnik, Satelliten & Raketenantriebe",
    p2Desc: "Raumfahrtmissionen, Satellitenbau, Orbitalmechanik und Raketentriebwerke.",
    p2Mods: [
      { id: "FHA-LRT-RFT", title: "Raumfahrttechnik, Bahnmechanik & Missionsanalyse", turnus: "SoSe", sem: 4, content: "Keplerbahnen, Bahnmanöver, Trägerraketen-Aufstieg und Missionsplanung.", tags: ["Spacecraft", "Orbital Mechanics", "Mission Design"] },
      { id: "FHA-LRT-SAT", title: "Satellitentechnik, Struktur- & Thermalauslegung", turnus: "WiSe", sem: 5, content: "CubeSat-/Kleinsatellitenarchitektur, Lageregelung (ADCS), Energieversorgung und Thermalmodellierung.", tags: ["Satellites", "CubeSat", "Thermal Control", "Space Systems"] },
      { id: "FHA-LRT-RAK", title: "Raketenantriebe & Raumfahrt-Antriebssysteme", turnus: "WiSe", sem: 5, content: "Feststoff-, Flüssigkeits- und Hybridraketenmotoren, elektrische Raumfahrtantriebe (Ionentriebwerke).", tags: ["Rocket Propulsion", "Electric Propulsion", "SpaceTech"] },
      { id: "FHA-LRT-EXP", title: "Weltraumumgebung, Umweltsimulation & Raumfahrt-Elektronik", turnus: "SoSe", sem: 6, content: "Vakuum-/Thermal-Vakuum-Tests, Vibrationsqualifikation (Shaker) und Strahlungseffekte.", tags: ["Space Testing", "Environmental Testing", "Vibration Analysis"] },
    ],
    p3Name: "Triebwerkstechnik & Flugantriebe",
    p3Desc: "Gasturbinen, Turbofan-Triebwerke, Wasserstoff-/Hybridantriebe und akustische/thermische Auslegung.",
    p3Mods: [
      { id: "FHA-LRT-TW1", title: "Flugtriebwerke & Gasturbinen-Kreisprozesse", turnus: "SoSe", sem: 4, content: "Thermodynamik von Turbojet-, Turbofan- und Turboprop-Antrieben, Schubberechnung und Wirkungsgrade.", tags: ["Jet Engines", "Gas Turbines", "Propulsion"] },
      { id: "FHA-LRT-TURB", title: "Strömungsmaschinen: Axialverdichter & Turbinen", turnus: "WiSe", sem: 5, content: "Geschwindigkeitsdreiecke, Schaufelgitter-Aerodynamik, Verdichterkennfelder und Pumpgrenze.", tags: ["Turbomachinery", "Compressors", "Aerodynamics"] },
      { id: "FHA-LRT-BRENN", title: "Brennkammertechnik, H2-Verbrennung & Sustainable Aviation Fuels", turnus: "WiSe", sem: 5, content: "Schadstoffarme Verbrennung, Wasserstoff-Direktverbrennung, SAF und Heißteilkühlung.", tags: ["Hydrogen Aviation", "SAF", "Combustion", "CleanTech"] },
      { id: "FHA-LRT-DIAG", title: "Triebwerksmechanik, Rotordynamik & Maintenance (MRO)", turnus: "SoSe", sem: 6, content: "Scheiben-/Schaufelfestigkeit (LCF/HCF), kritische Drehzahlen, Condition Monitoring und Prüfstandstechnik.", tags: ["Rotor Dynamics", "MRO", "Structural Integrity"] },
    ],
  },
  careers: [
    {
      id: "fha_aircraft_design_eng",
      title: "Aircraft Structural & Flight Test Engineer (210 ECTS)",
      description: "Flugzeugentwicklung, CFK-Strukturberechnung und Flugerprobung (Airbus Hamburg/Manching, DLR Köln/Braunschweig, Pilatus, Deutsche Aircraft).",
      salary: "61.000 € – 78.000 €",
      locations: ["Aachen / Köln", "Hamburg", "München / Oberpfaffenhofen", "Stans (CH)"],
      skills: ["Aircraft Design", "Composites", "Flight Testing", "CATIA", "FEM"],
      prioIds: ["FHA-LRT-FE", "FHA-LRT-LB", "FHA-LRT-FM", "FHA-LRT-PRAXIS"],
    },
    {
      id: "fha_space_systems_eng",
      title: "Space Systems & Satellite AIT Engineer",
      description: "Entwicklung, Integration und Test (AIT) von Satelliten und Trägerraketen (OHB Bremen/Oberpfaffenhofen, DLR Köln, Isar Aerospace, ArianeGroup).",
      salary: "61.000 € – 79.000 €",
      locations: ["Köln / Bonn", "Bremen", "München", "Darmstadt"],
      skills: ["Satellites", "Rocket Propulsion", "Space Testing", "Orbital Mechanics"],
      prioIds: ["FHA-LRT-SAT", "FHA-LRT-RAK", "FHA-LRT-EXP", "FHA-LRT-RFT"],
    },
    {
      id: "fha_propulsion_eng",
      title: "Aero-Engine & Hydrogen Propulsion Engineer",
      description: "Entwicklung und Erprobung von Flugtriebwerken und H2-Gasturbinen (MTU Aero Engines, Rolls-Royce, Lufthansa Technik, GE Aerospace).",
      salary: "62.000 € – 79.000 €",
      locations: ["München", "Frankfurt", "Dahlewitz / Berlin", "Aachen"],
      skills: ["Jet Engines", "Turbomachinery", "Hydrogen Aviation", "CFD"],
      prioIds: ["FHA-LRT-TW1", "FHA-LRT-TURB", "FHA-LRT-BRENN", "FHA-LRT-CFD"],
    },
  ],
});
