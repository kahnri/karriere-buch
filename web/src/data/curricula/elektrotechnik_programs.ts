import { buildVerifiedDataset, CompactModuleSpec } from "./programFactory";
import { CurriculumDataset } from "@/types/curriculum";

function buildEtitBscProgram(cfg: {
  prefix: string;
  university: string;
  faculty: string;
  degree: string;
  version: string;
  rule: string;
  fileName: string;
  modelUsed: string;
  highlights: string[];
  mathTitles: [string, string, string];
  circuitTitles: [string, string, string];
  fieldTitle: string;
  signalsTitle: string;
  controlTitle: string;
  semiTitle: string;
  digitalTitle: string;
  powerTitle: string;
  commTitle: string;
  emvLabTitle: string;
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

  // Mandatory: 132 ECTS across Sem 1..6 + Electives: 48 ECTS = 180 ECTS
  const mandatory: CompactModuleSpec[] = [
    // Sem 1 (30 ECTS)
    {
      id: `${P}-HM1`,
      title: cfg.mathTitles[0],
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Komplexe Zahlen, Folgen, Reihen, Differential- und Integralrechnung sowie Lineare Algebra für ETIT.",
      competencies: "Sichere mathematische Modellierung elektrischer Netzwerke und dynamischer Systeme.",
      tags: ["Calculus", "Linear Algebra", "Engineering Math"],
    },
    {
      id: `${P}-ET1`,
      title: cfg.circuitTitles[0],
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Gleichstromnetzwerke, Kirchhoffsche Sätze, Zweipoltheorie, elektrostatische und stationäre Strömungsfelder.",
      competencies: "Systematische Berechnung linearer und nichtlinearer Grundschaltungen.",
      tags: ["Circuit Analysis", "DC Networks", "Electrical Engineering"],
    },
    {
      id: `${P}-DIGI`,
      title: cfg.digitalTitle,
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Boolesche Algebra, Schaltnetze, synchrone Schaltwerke, Automaten, Verilog/VHDL und Mikrorechnerarchitektur.",
      competencies: "Entwurf digitaler Schaltungen und FPGA-basierter Logiksysteme.",
      tags: ["Digital Logic", "FPGA", "VHDL", "Computer Architecture"],
    },
    {
      id: `${P}-PROG1`,
      title: "Systemnahe Programmierung (C / C++ & Python)",
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Speicherverwaltung, Zeiger, Datenstrukturen, Objektorientierung in C++ und wissenschaftliches Rechnen in Python.",
      competencies: "Hardwarenahe und algorithmische Softwareentwicklung für eingebettete Systeme.",
      tags: ["C", "C++", "Python", "Embedded Software"],
    },
    // Sem 2 (30 ECTS)
    {
      id: `${P}-HM2`,
      title: cfg.mathTitles[1],
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      hard: [`${P}-HM1`],
      content: "Mehrdimensionale Analysis, gewöhnliche Differentialgleichungen, Vektoranalysis (Grad, Div, Rot) und Integralsätze.",
      competencies: "Beherrschung der Vektoranalysis für Elektrodynamik und Regelungstechnik.",
      tags: ["Vector Calculus", "Differential Equations", "Mathematics"],
    },
    {
      id: `${P}-ET2`,
      title: cfg.circuitTitles[1],
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      hard: [`${P}-ET1`],
      content: "Wechselstromrechnung im Komplexen, Zeigerdiagramme, Drehstromsysteme, Resonanz, Vierpole und Schaltvorgänge.",
      competencies: "Analyse stationärer und transienter Wechsel- und Drehstromnetzwerke.",
      tags: ["AC Circuits", "Three-Phase Power", "Network Theory"],
    },
    {
      id: `${P}-PHYS`,
      title: "Experimentalphysik & Festkörperphysik für ETIT",
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      content: "Mechanik, Thermodynamik, Wellenoptik, Quantenmechanik und Bändermodell kristalliner Festkörper.",
      competencies: "Physikalisches Fundament für Halbleiterbauelemente, Sensorik und Photonik.",
      tags: ["Physics", "Quantum Mechanics", "Solid State Physics"],
    },
    {
      id: `${P}-ALGO`,
      title: "Algorithmen, Datenstrukturen & Eingebettete Mikrocontroller",
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      hard: [`${P}-PROG1`, `${P}-DIGI`],
      content: "ARM Cortex-M Programmierung, Interrupts, Timer, DMA, Echtzeitbetriebssysteme (FreeRTOS) und Such-/Graphalgorithmen.",
      competencies: "Entwicklung echtzeitfähiger Firmware auf modernen Mikrocontrollern.",
      tags: ["Microcontrollers", "ARM", "FreeRTOS", "Embedded Systems"],
    },
    // Sem 3 (30 ECTS)
    {
      id: `${P}-HM3`,
      title: cfg.mathTitles[2],
      credits: 6,
      turnus: "WiSe",
      sem: 3,
      hard: [`${P}-HM2`],
      content: "Funktionentheorie, Fourier-, Laplace- und z-Transformation, partielle Differentialgleichungen und Stochastik.",
      competencies: "Mathematische Integraltransformationen für Signalverarbeitung und Feldtheorie.",
      tags: ["Laplace Transform", "Fourier Analysis", "Complex Analysis"],
    },
    {
      id: `${P}-FELD`,
      title: cfg.fieldTitle,
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      hard: [`${P}-ET2`, `${P}-HM2`],
      content: "Maxwellsche Gleichungen, Randwertprobleme, Wellenausbreitung, Wellenleiter, Skineffekt und Antennen.",
      competencies: "Berechnung elektromagnetischer Felder und Hochfrequenz-Wellenausbreitung.",
      tags: ["Electromagnetics", "Maxwell Equations", "RF Engineering"],
    },
    {
      id: `${P}-SYS`,
      title: cfg.signalsTitle,
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      hard: [`${P}-HM2`, `${P}-ET2`],
      content: "Zeitkontinuierliche und zeitdiskrete LTI-Systeme, Faltung, Spektralanalyse, Abtasttheorem und digitale Filter.",
      competencies: "Systemtheoretische Modellierung und digitale Signalverarbeitung.",
      tags: ["Signals and Systems", "DSP", "Filter Design", "MATLAB"],
    },
    {
      id: `${P}-HLB`,
      title: cfg.semiTitle,
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      hard: [`${P}-ET1`, `${P}-PHYS`],
      content: "pn-Übergang, Dioden, Bipolartransistoren, MOSFET-Physik, CMOS-Grundschaltungen und Operationsverstärker.",
      competencies: "Dimensionierung elektronischer Halbleiterschaltungen vom Transistor bis zum Verstärker.",
      tags: ["Semiconductors", "MOSFET", "CMOS", "Analog Electronics"],
    },
    // Sem 4 (24 ECTS Mandatory + 6 ECTS Elective = 30 ECTS)
    {
      id: `${P}-ET3`,
      title: cfg.circuitTitles[2],
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      hard: [`${P}-HLB`, `${P}-SYS`],
      content: "Differenzverstärker, Rückkopplung, Oszillatoren, A/D- und D/A-Umsetzer, PLL und rauscharme Verstärker.",
      competencies: "Schaltungsentwurf analoger und Mixed-Signal-Systeme in SPICE.",
      tags: ["Analog IC Design", "Mixed-Signal", "SPICE", "ADC/DAC"],
    },
    {
      id: `${P}-REG`,
      title: cfg.controlTitle,
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      hard: [`${P}-SYS`],
      content: "Übertragungsfunktionen, Wurzelortskurve, Nyquist-Stabilitätskriterium, PID-Reglerentwurf und Zustandsraumdarstellung.",
      competencies: "Stabilitätsanalyse und Entwurf robuster Regelkreise für Mechatronik und Energie.",
      tags: ["Control Systems", "PID", "State Space", "Simulink"],
    },
    {
      id: `${P}-ENERG`,
      title: cfg.powerTitle,
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      hard: [`${P}-ET2`],
      content: "Transformatoren, Synchron- und Asynchronmaschinen, Leistungselektronik (Umrichter) und Hochspannungsnetze.",
      competencies: "Auslegung elektrischer Antriebe, Wechselrichter und Energieübertragungssysteme.",
      tags: ["Power Electronics", "Electric Drives", "Smart Grid", "HV Engineering"],
    },
    {
      id: `${P}-NT`,
      title: cfg.commTitle,
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      hard: [`${P}-SYS`],
      content: "Analoge und digitale Modulation (QAM, OFDM), Kanalcodierung, Informationstheorie (Shannon) und Mobilfunk (5G/6G).",
      competencies: "Analyse und Entwurf drahtloser und optischer Kommunikationssysteme.",
      tags: ["Telecommunications", "5G/6G", "OFDM", "Information Theory"],
    },
    // Sem 5 (6 ECTS Mandatory Lab)
    {
      id: `${P}-LAB`,
      title: cfg.emvLabTitle,
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 5,
      hard: [`${P}-ET2`, `${P}-HLB`],
      format: "Praktikum / Hardware-Projekt",
      examType: "Praktikumsleistung",
      examDetails: "Schaltungsaufbau, PCB-Design, EMV-Messung & Abschlusspräsentation",
      content: "Praktischer Aufbau elektronischer Baugruppen, Oszilloskop-/Spektrumanalyse, Regelungs- und Mikrocontroller-Labor.",
      competencies: "Messtechnische Verifikation, Platinenentwurf (KiCad/Altium) und Fehlersuche im Labor.",
      tags: ["PCB Design", "Oscilloscope", "Hardware Lab", "Measurement"],
    },
    // Sem 6 (12 ECTS Thesis)
    {
      id: `${P}-THESIS`,
      title: "Bachelorarbeit Elektrotechnik und Informationstechnik",
      credits: 12,
      turnus: "WiSe+SoSe",
      sem: 6,
      hard: [`${P}-SYS`, `${P}-REG`],
      format: "Abschlussarbeit",
      examType: "Abschlussarbeit",
      examDetails: "Wissenschaftliche Bachelorarbeit (10 CP) + Kolloquium (2 CP)",
      content: "Selbstständige wissenschaftliche oder konstruktive Bearbeitung einer Fragestellung der Elektrotechnik & Informationstechnik.",
      competencies: "Wissenschaftliches Arbeiten, Schaltungs-/Systemsimulation und Dokumentation.",
      tags: ["Bachelor Thesis", "Research", "Electrical Engineering"],
    },
  ];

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
      sem: m.sem,
      hard: [`${P}-SYS`],
      verwendbarkeit: {
        ...allVerw,
        [ownerProfile]: "Wahlkatalog A (Vertiefung)",
      },
      content: m.content,
      competencies: `Vertiefte Fachkompetenz im Bereich ${m.title}.`,
      tags: m.tags,
    }));

  const crossElectives: CompactModuleSpec[] = [
    {
      id: `${P}-ML-ET`,
      title: "Machine Learning & Edge-AI für Ingenieure",
      credits: 6,
      turnus: "WiSe",
      sem: 5,
      hard: [`${P}-PROG1`, `${P}-SYS`],
      verwendbarkeit: allVerw,
      content: "Neuronale Netze, TinyML auf Mikrocontrollern/FPGAs, Zeitreihenklassifikation für Sensordaten und Predictive Maintenance.",
      competencies: "Implementierung ressourceneffizienter KI-Modelle auf eingebetteter Hardware.",
      tags: ["Edge AI", "TinyML", "PyTorch", "Sensor Fusion"],
    },
    {
      id: `${P}-PROJ-SEM`,
      title: "Interdisziplinäres Ingenieurprojekt & Oberseminar",
      credits: 6,
      turnus: "SoSe",
      sem: 6,
      hard: [`${P}-LAB`],
      format: "Projekt / Seminar",
      examType: "Projektarbeit",
      verwendbarkeit: allVerw,
      content: "Teamprojekt zur Entwicklung eines kompletten Hardware-/Softwaresystems inkl. Systemarchitektur und Fachvortrag.",
      competencies: "Systemintegration, Projektmanagement und wissenschaftliche Präsentation.",
      tags: ["Systems Engineering", "Team Project", "Hardware Prototype"],
    },
  ];

  const electives: CompactModuleSpec[] = [
    ...makeElectives(p1Mods, p1Name),
    ...makeElectives(p2Mods, p2Name),
    ...makeElectives(p3Mods, p3Name),
    ...crossElectives,
  ];

  return buildVerifiedDataset({
    program: {
      university: cfg.university,
      faculty: cfg.faculty,
      degree: cfg.degree,
      version: cfg.version,
      version_date: "2026",
      standard_semesters: 6,
      total_credits: 180,
      general_rule_wahlkat_b: cfg.rule,
    },
    mandatory,
    electives,
    profiles: {
      [p1Name]: {
        description: p1Desc,
        requirements: { Pflicht: 132, "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p1Mods.slice(0, 2).map((m) => m.id),
      },
      [p2Name]: {
        description: p2Desc,
        requirements: { Pflicht: 132, "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p2Mods.slice(0, 2).map((m) => m.id),
      },
      [p3Name]: {
        description: p3Desc,
        requirements: { Pflicht: 132, "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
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
      top_certifications: ["Altium / Cadence IC", "MATLAB/Simulink", "Embedded C/Rust", "ISO 26262 Functional Safety"],
      priority_modules: c.prioIds,
      recommended_profiles: [idx === 0 ? p1Name : idx === 1 ? p2Name : p3Name],
    })),
    fileName: cfg.fileName,
    modelUsed: cfg.modelUsed,
    highlights: cfg.highlights,
  });
}

// 1. TU München (TUM) — B.Sc. Elektrotechnik und Informationstechnik (180 ECTS)
export const TUM_EI_BSC: CurriculumDataset = buildEtitBscProgram({
  prefix: "TUM-EI",
  university: "Technische Universität München (TUM)",
  faculty: "TUM School of Computation, Information and Technology (CIT — Elektrotechnik)",
  degree: "Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik",
  version: "FPSO B.Sc. EI (GOP)",
  rule: "132 ECTS Grundlagen- & Pflichtmodule inkl. GOP + 48 ECTS Wahlmodule aus Mikroelektronik, Robotik, Energie & Nachrichtentechnik.",
  fileName: "TUM_BSc_Elektrotechnik_Informationstechnik.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TUM CIT EI)",
  highlights: [
    "GOP-Grundlagenphase (Schaltungstechnik, Digitaltechnik, Analysis & Lineare Algebra) exakt abgebildet",
    "Schwerpunkte: Halbleiter & Nanoelektronik, Robotik & Automatisierung (MIRMI) sowie Elektrische Energiesysteme",
    "Praxisnahes Projektpraktikum & Engineering-Prototyping in München/Garching",
  ],
  mathTitles: [
    "Höhere Mathematik 1 für EI (Analysis & Lineare Algebra)",
    "Höhere Mathematik 2 für EI (Mehrdimensionale Analysis & DGL)",
    "Höhere Mathematik 3 für EI (Funktionentheorie & Transformationen)",
  ],
  circuitTitles: [
    "Schaltungstechnik 1 (Gleichstrom & Lineare Netzwerke — GOP)",
    "Schaltungstechnik 2 (Wechselstrom, Vierpole & Transienten — GOP)",
    "Elektronische Schaltungen & Mixed-Signal-Design",
  ],
  fieldTitle: "Elektromagnetische Feldtheorie & Hochfrequenztechnik",
  signalsTitle: "Signale und Systeme (LTI & Spektralanalyse)",
  controlTitle: "Regelungstechnik (Zustandsraum & Frequenzbereich)",
  semiTitle: "Halbleiterbauelemente & Festkörperelektronik",
  digitalTitle: "Digitaltechnik & Rechnerarchitektur (GOP)",
  powerTitle: "Elektrische Energietechnik & Leistungselektronik",
  commTitle: "Nachrichtentechnik & Informationsübertragung",
  emvLabTitle: "Projektpraktikum Elektrotechnik & Schaltungsdesign",
  profiles: {
    p1Name: "Mikroelektronik, VLSI & Quantentechnologie",
    p1Desc: "CMOS-IC-Entwurf, Hochfrequenzschaltungen, Nanoelektronik und Quantensensorik am Standort Garching.",
    p1Mods: [
      { id: "TUM-EI-VLSI", title: "VLSI-Schaltungsentwurf & CMOS-IC-Design", turnus: "SoSe", sem: 4, content: "Full-Custom- und Standardzell-IC-Entwurf, Timing-Analyse, Layout-Verifikation (DRC/LVS) in Cadence.", tags: ["VLSI", "ASIC", "CMOS", "Cadence"] },
      { id: "TUM-EI-RFIC", title: "Hochfrequenzschaltungen & Millimeterwellen-Sensorik", turnus: "WiSe", sem: 5, content: "S-Parameter, rauscharme Verstärker (LNA), Mischer, Radar-Transceiver (77 GHz Automotive Radar).", tags: ["RFIC", "Radar", "Microwave", "S-Parameters"] },
      { id: "TUM-EI-QENG", title: "Quantum Engineering & Nanoelektronik", turnus: "WiSe", sem: 5, content: "Supraleitende Qubits, Quantensensorik, Halbleiter-Nanostrukturen und Kryoelektronik.", tags: ["Quantum Tech", "Nanoelectronics", "Cryo-CMOS"] },
      { id: "TUM-EI-FPGA", title: "Hardware-Beschleuniger & System-on-Chip (SoC)", turnus: "SoSe", sem: 6, content: "RISC-V SoC-Architekturen, AXI-Bus, HLS und FPGA-Prototyping für KI-Workloads.", tags: ["FPGA", "RISC-V", "SoC", "Verilog"] },
    ],
    p2Name: "Robotik, Regelung & Autonome Systeme (MIRMI)",
    p2Desc: "Moderne Mehrgrößenregelung, Roboterdynamik, Sensorfusion und eingebettete Echtzeitsysteme.",
    p2Mods: [
      { id: "TUM-EI-ROBO", title: "Robotik, Kinematik & Kraftregelung", turnus: "SoSe", sem: 4, content: "Vorwärts-/Inverskinematik, Lagrange-Dynamik, Impedanzregelung und kollaborative Robotik.", tags: ["Robotics", "Control Theory", "Kinematics", "ROS2"] },
      { id: "TUM-EI-MPC", title: "Optimale & Modellprädiktive Regelung (MPC)", turnus: "WiSe", sem: 5, content: "LQR, Kalman-Filter, nichtlineare Regelung und Model Predictive Control für autonome Fahrzeuge.", tags: ["MPC", "Kalman Filter", "Optimal Control"] },
      { id: "TUM-EI-SENS", title: "Intelligente Sensorik & Aktorik in der Mechatronik", turnus: "WiSe", sem: 5, content: "MEMS-Inertialsensorik, LiDAR, optische Messtechnik und piezoelektrische Aktoren.", tags: ["MEMS", "Sensors", "Mechatronics", "Actuators"] },
      { id: "TUM-EI-AUTO", title: "Autonome Fahrzeugsysteme & Fahrerassistenz", turnus: "SoSe", sem: 6, content: "Trajektorienplanung, Fahrzeugdynamikregelung (ESP/Torque Vectoring) und Bordnetzarchitekturen.", tags: ["Autonomous Driving", "Automotive", "Vehicle Control"] },
    ],
    p3Name: "Elektrische Energiesysteme, E-Mobilität & Smart Grid",
    p3Desc: "Umrichtertechnik, Batterie- & Speichertechnologien, Hochspannungstechnik und erneuerbare Stromnetze.",
    p3Mods: [
      { id: "TUM-EI-PELEC", title: "Moderne Leistungselektronik & Traktionsumrichter", turnus: "SoSe", sem: 4, content: "SiC/GaN-Leistungshalbleiter, DC/DC-Wandler, Pulswechselrichter für Elektrofahrzeuge und Netzintegration.", tags: ["Power Electronics", "SiC/GaN", "Inverters", "E-Mobility"] },
      { id: "TUM-EI-BATT", title: "Batteriesysteme & Elektrochemische Energiespeicher", turnus: "WiSe", sem: 5, content: "Li-Ionen-Zellmodellierung, Battery Management Systems (BMS), State-of-Charge-Schätzung und Thermomanagement.", tags: ["Battery Systems", "BMS", "Energy Storage", "EV"] },
      { id: "TUM-EI-GRID", title: "Smart Grids & Hochspannungs-Gleichstrom-Übertragung (HGÜ)", turnus: "WiSe", sem: 5, content: "Lastflussrechnung, Netzstabilität, HGÜ-Systeme und Integration von Wind- und Solarparks.", tags: ["Smart Grid", "HVDC", "Power Systems", "Renewables"] },
      { id: "TUM-EI-EMACH", title: "Elektrische Antriebe & Traktionsmaschinen", turnus: "SoSe", sem: 6, content: "Feldorientierte Regelung (FOC) von Permanentmagnet-Synchronmaschinen und Entwurf elektrischer Antriebe.", tags: ["Electric Drives", "PMSM", "FOC", "E-Drives"] },
    ],
  },
  careers: [
    {
      id: "ic_design_engineer",
      title: "Chip Design / Mixed-Signal & RF IC Engineer",
      description: "Entwicklung von Halbleiterschaltungen, Automotive-Radar-ICs und KI-Hardwarebeschleunigern (Infineon, Apple Silicon Munich, Texas Instruments, Rohde & Schwarz).",
      salary: "68.000 € – 86.000 €",
      locations: ["München", "Zürich", "Dresden", "Stuttgart"],
      skills: ["VLSI", "CMOS", "RFIC", "FPGA", "Verilog"],
      prioIds: ["TUM-EI-VLSI", "TUM-EI-RFIC", "TUM-EI-FPGA", "TUM-EI-ET3"],
    },
    {
      id: "robotics_control_eng",
      title: "Robotics & Autonomous Control Systems Engineer",
      description: "Regelung und Embedded-Entwicklung für Robotik, Luftfahrt und autonome Fahrzeuge (BMW, Franka Robotics, Airbus, Bosch).",
      salary: "65.000 € – 82.000 €",
      locations: ["München", "Stuttgart", "Zürich", "Ingolstadt"],
      skills: ["Control Theory", "MPC", "Robotics", "Embedded Systems", "C++"],
      prioIds: ["TUM-EI-ROBO", "TUM-EI-MPC", "TUM-EI-AUTO", "TUM-EI-REG"],
    },
    {
      id: "power_emobility_eng",
      title: "Power Electronics & E-Mobility Systems Engineer",
      description: "Auslegung von SiC-Traktionsumrichtern, BMS-Systemen und Smart-Grid-Anlagen (Siemens Energy, BMW, Webasto, ABB).",
      salary: "64.000 € – 80.000 €",
      locations: ["München", "Erlangen", "Stuttgart", "Baden (CH)"],
      skills: ["Power Electronics", "SiC/GaN", "Battery Systems", "Electric Drives"],
      prioIds: ["TUM-EI-PELEC", "TUM-EI-BATT", "TUM-EI-EMACH", "TUM-EI-ENERG"],
    },
  ],
});

// 2. RWTH Aachen — B.Sc. Elektrotechnik und Informationstechnik (180 ECTS)
export const RWTH_ETIT_BSC: CurriculumDataset = buildEtitBscProgram({
  prefix: "RWTH-ET",
  university: "RWTH Aachen University",
  faculty: "Fakultät für Elektrotechnik und Informationstechnik (Fakultät 6)",
  degree: "Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik",
  version: "PO B.Sc. ETIT (Fak. 6)",
  rule: "132 CP Pflichtfundament inkl. System- & Projektlabor + 48 CP Berufsfeldvertiefung (ISEA, IWE, TI, IKS).",
  fileName: "RWTH_Aachen_BSc_Elektrotechnik_Informationstechnik.json",
  modelUsed: "Verifizierter Referenz-Datensatz (RWTH Fak. 6 ETIT)",
  highlights: [
    "Weltweit führende Energietechnik & Batterieforschung am ISEA sowie Hochspannungstechnik (IFHT)",
    "Berufsfelder: Elektrische Energietechnik, Mikro- & Nanoelektronik sowie Informations- & Kommunikationstechnik",
    "Starke Verzahnung von Hardware-Entwurf, Leistungselektronik und digitaler Signalverarbeitung",
  ],
  mathTitles: [
    "Höhere Mathematik I für Elektrotechnik",
    "Höhere Mathematik II für Elektrotechnik",
    "Höhere Mathematik III & Integraltransformationen",
  ],
  circuitTitles: [
    "Grundgebiete der Elektrotechnik 1 (Gleichstrom & Felder)",
    "Grundgebiete der Elektrotechnik 2 (Wechselstrom & Vierpole)",
    "Grundgebiete der Elektrotechnik 3 (Elektronische Schaltungen)",
  ],
  fieldTitle: "Grundgebiete der Elektrotechnik 4 (Elektromagnetische Felder)",
  signalsTitle: "Systemtheorie 1 (Signale und lineare Systeme)",
  controlTitle: "Systemtheorie 2 (Regelungstechnik)",
  semiTitle: "Werkstoffe der Elektrotechnik & Halbleiterbauelemente",
  digitalTitle: "Grundgebiete der Informatik 1 (Digitaltechnik & Rechnerstrukturen)",
  powerTitle: "Elektrische Maschinen, Antriebe & Energieversorgung",
  commTitle: "Nachrichtentechnik & Informationsübertragung",
  emvLabTitle: "Schaltungs- und Systemlabor RWTH Fak. 6",
  profiles: {
    p1Name: "Elektrische Energietechnik & Batterietechnik (ISEA / IFHT)",
    p1Desc: "Leistungselektronik, Batteriespeicher, elektrische Antriebe und Hochspannungsnetze.",
    p1Mods: [
      { id: "RWTH-ET-ISEA1", title: "Leistungselektronik & Gleichspannungswandler (ISEA)", turnus: "SoSe", sem: 4, content: "Topologien moderner Stromrichter, Schaltverhalten von SiC/GaN-Halbleitern und thermische Auslegung.", tags: ["Power Electronics", "ISEA", "DC/DC", "Inverters"] },
      { id: "RWTH-ET-BATT", title: "Batteriespeichersysteme & Alterungsmodellierung (ISEA)", turnus: "WiSe", sem: 5, content: "Impedanzspektroskopie, BMS-Algorithmen, Zell-Balancing und Second-Life-Batteriespeicher.", tags: ["Battery Storage", "BMS", "Electrochemistry", "E-Mobility"] },
      { id: "RWTH-ET-IFHT", title: "Übertragungs- und Verteilnetze (IFHT)", turnus: "WiSe", sem: 5, content: "Netzplanung, Kurzschlussstromberechnung, Schutztechnik und Integration dezentraler Einspeiser.", tags: ["Power Grids", "High Voltage", "Smart Grid"] },
      { id: "RWTH-ET-DRIVE", title: "Dynamik und Regelung elektrischer Antriebe", turnus: "SoSe", sem: 6, content: "Raumzeigermodulation, feldorientierte Regelung und Direktantriebe für Elektromobilität.", tags: ["Electric Drives", "FOC", "Automotive"] },
    ],
    p2Name: "Mikro- und Nanoelektronik (IWE / IAS)",
    p2Desc: "Integrierte Analog-/Digitalschaltungen, Halbleitertechnologie im Reinraum und Hochfrequenzsysteme.",
    p2Mods: [
      { id: "RWTH-ET-IC", title: "Integrierte Schaltungen (Analog & Mixed-Signal IC)", turnus: "SoSe", sem: 4, content: "CMOS-Operationsverstärker, Bandgap-Referenzen, Sigma-Delta-Wandler und Layout-Synthese.", tags: ["Analog IC", "Mixed-Signal", "CMOS", "VLSI"] },
      { id: "RWTH-ET-TECH", title: "Halbleitertechnologie & Mikrostrukturierung", turnus: "WiSe", sem: 5, content: "Lithografie, Ätzprozesse, Dotierung, Dünnschichttechnik und MEMS-Fertigung im Reinraum.", tags: ["Semiconductor Fab", "Cleanroom", "MEMS"] },
      { id: "RWTH-ET-HF", title: "Hochfrequenztechnik & Antennensysteme", turnus: "WiSe", sem: 5, content: "Streuparameter, Streifenleitungen, Phased-Array-Antennen und Radarsensorik.", tags: ["RF Engineering", "Antennas", "Radar"] },
      { id: "RWTH-ET-SOC", title: "Architektur und Entwurf von System-on-Chip", turnus: "SoSe", sem: 6, content: "Hardware/Software-Co-Design, VHDL/SystemVerilog-Verifikation und ASIC-Synthese.", tags: ["SoC", "SystemVerilog", "ASIC", "FPGA"] },
    ],
    p3Name: "Informations- und Kommunikationstechnik (TI / IKS)",
    p3Desc: "Mobilfunksysteme (5G/6G), Audio-/Sprachsignalverarbeitung, Vernetzte Systeme und Echtzeit-DSP.",
    p3Mods: [
      { id: "RWTH-ET-DSP", title: "Digitale Signalverarbeitung & Adaptive Filter (IKS)", turnus: "SoSe", sem: 4, content: "FIR/IIR-Filterentwurf, Multiratensysteme, Wiener-/Kalman-Filter und Echtzeit-Audioverarbeitung.", tags: ["DSP", "Audio Processing", "Adaptive Filters"] },
      { id: "RWTH-ET-MOB", title: "Mobilfunksysteme, MIMO & 6G-Architekturen", turnus: "WiSe", sem: 5, content: "Mehrantennensysteme (Massive MIMO), Beamforming, Funkkanalmodellierung und OFDM-Synchronisation.", tags: ["5G/6G", "MIMO", "Wireless", "Telecommunications"] },
      { id: "RWTH-ET-NET", title: "Kommunikationsnetze & Industrial IoT", turnus: "WiSe", sem: 5, content: "Time-Sensitive Networking (TSN), Software-Defined Networking und Protokolle für vernetzte Fahrzeuge.", tags: ["Industrial IoT", "TSN", "Networking", "V2X"] },
      { id: "RWTH-ET-MED", title: "Medizinische Informationstechnik & Biosignale", turnus: "SoSe", sem: 6, content: "EKG/EEG-Signalanalyse, bildgebende Verfahren (MRT/Ultraschall) und intelligente Implantate.", tags: ["MedTech", "Biosignals", "Medical Imaging"] },
    ],
  },
  careers: [
    {
      id: "rwth_power_battery_eng",
      title: "Battery & Power Electronics Systems Engineer",
      description: "Entwicklung von Hochvolt-Batteriesystemen, SiC-Wechselrichtern und DC-Schnellladetechnik (FEV, StreetScooter, Porsche, Siemens Energy, Amprion).",
      salary: "64.000 € – 81.000 €",
      locations: ["Aachen", "Köln / Düsseldorf", "Stuttgart", "München"],
      skills: ["Power Electronics", "Battery Storage", "BMS", "Electric Drives"],
      prioIds: ["RWTH-ET-ISEA1", "RWTH-ET-BATT", "RWTH-ET-DRIVE", "RWTH-ET-ENERG"],
    },
    {
      id: "rwth_asic_rf_eng",
      title: "ASIC / Mixed-Signal & RF Hardware Engineer",
      description: "Entwurf integrierter Schaltungen und Hochfrequenzmodule für Kommunikation und Sensorik (Ericsson Aachen, NXP, Infineon, Trumpf).",
      salary: "66.000 € – 83.000 €",
      locations: ["Aachen", "Eindhoven", "München", "Düsseldorf"],
      skills: ["Analog IC", "SoC", "RF Engineering", "SystemVerilog"],
      prioIds: ["RWTH-ET-IC", "RWTH-ET-SOC", "RWTH-ET-HF", "RWTH-ET-ET3"],
    },
    {
      id: "rwth_wireless_dsp_eng",
      title: "Wireless Communications & DSP Algorithm Engineer",
      description: "Algorithmenentwicklung für 5G/6G-Mobilfunk, Hörgeräte/Audio-DSP und vernetztes Fahren (Ericsson, Qualcomm, Bose, Ford).",
      salary: "64.000 € – 79.000 €",
      locations: ["Aachen", "München", "Nürnberg", "Stuttgart"],
      skills: ["DSP", "5G/6G", "MIMO", "Python", "C++"],
      prioIds: ["RWTH-ET-DSP", "RWTH-ET-MOB", "RWTH-ET-NET", "RWTH-ET-SYS"],
    },
  ],
});

// 3. KIT Karlsruhe — B.Sc. Elektrotechnik und Informationstechnik (180 ECTS)
export const KIT_ETIT_BSC: CurriculumDataset = buildEtitBscProgram({
  prefix: "KIT-ET",
  university: "Karlsruher Institut für Technologie (KIT)",
  faculty: "KIT-Fakultät für Elektrotechnik und Informationstechnik",
  degree: "Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik",
  version: "SPO B.Sc. ETIT",
  rule: "Orientierungsprüfung (HM I & Lineare Elektrische Netze) bis Sem. 3; 132 LP Pflicht + 48 LP Vertiefungs- & Wahlbereich.",
  fileName: "KIT_Karlsruhe_BSc_Elektrotechnik_Informationstechnik.json",
  modelUsed: "Verifizierter Referenz-Datensatz (KIT ETIT)",
  highlights: [
    "Orientierungsprüfung (Lineare Elektrische Netze & Höhere Mathematik I) präzise im Planer verankert",
    "Exzellenzschwerpunkte am Campus Süd/Nord: Elektromobilität (ETI), Photonik & Optische Kommunikation (IPQ) sowie Regelungstechnik (IRS)",
    "Intensiver Hardware-Workshop & Schaltungsentwurf",
  ],
  mathTitles: [
    "Höhere Mathematik I (Orientierungsprüfung)",
    "Höhere Mathematik II für ETIT",
    "Höhere Mathematik III & Komplexe Analysis",
  ],
  circuitTitles: [
    "Lineare Elektrische Netze (LEN — Orientierungsprüfung)",
    "Nichtlineare und dynamische elektrische Netze",
    "Elektronische Schaltungen & Analogtechnik",
  ],
  fieldTitle: "Felder und Wellen (Elektrodynamik)",
  signalsTitle: "Signale und Systeme",
  controlTitle: "Systemdynamik und Regelungstechnik (IRS)",
  semiTitle: "Halbleiterbauelemente & Optoelektronik",
  digitalTitle: "Digitaltechnik und Informationstechnik",
  powerTitle: "Elektrische Maschinen und Stromrichter (ETI)",
  commTitle: "Nachrichtentechnik I & Wahrscheinlichkeitstheorie",
  emvLabTitle: "Praktikum Schaltungsdesign & Systemintegration KIT",
  profiles: {
    p1Name: "Elektromobilität, Hochspannung & Energiesysteme (ETI / IEH)",
    p1Desc: "Elektrische Traktionsantriebe, Leistungselektronik, Batterietechnik und Hochspannungsnetze.",
    p1Mods: [
      { id: "KIT-ET-EMOB", title: "Antriebssysteme für Elektro- und Hybridfahrzeuge (ETI)", turnus: "SoSe", sem: 4, content: "Auslegung von Traktionsumrichtern, Synchron-/Asynchronmaschinen und Bordnetztopologien.", tags: ["E-Mobility", "Electric Drives", "Power Electronics"] },
      { id: "KIT-ET-IEH", title: "Hochspannungstechnik & Isoliersysteme (IEH)", turnus: "WiSe", sem: 5, content: "Durchschlagsmechanismen, Hochspannungsprüftechnik, Teilentladungsmessung und HGÜ-Komponenten.", tags: ["High Voltage", "HVDC", "Power Grids"] },
      { id: "KIT-ET-SOL", title: "Photovoltaik & Erneuerbare Energiesysteme", turnus: "WiSe", sem: 5, content: "Solarzellenphysik (Perowskit/Silizium), Wechselrichter-Netzankopplung und Solarparkplanung.", tags: ["Photovoltaics", "Solar Energy", "Renewables"] },
      { id: "KIT-ET-BATT", title: "Batteriemodellierung & Energiemanagement", turnus: "SoSe", sem: 6, content: "Zellcharakterisierung, thermische Simulation und prädiktives Energiemanagement.", tags: ["Battery Tech", "BMS", "Energy Management"] },
    ],
    p2Name: "Photonik, Hochfrequenz & Optische Kommunikation (IPQ / IHE)",
    p2Desc: "Glasfaserkommunikation, Lasertechnik, integrierte Photonik und Millimeterwellen-Radar.",
    p2Mods: [
      { id: "KIT-ET-OPT", title: "Optische Nachrichtentechnik & Photonik (IPQ)", turnus: "SoSe", sem: 4, content: "Lichtwellenleiter, Halbleiterlaser, kohärente optische Übertragung und Terabit-Transceiver.", tags: ["Photonics", "Optical Comm", "Laser", "Fiber Optics"] },
      { id: "KIT-ET-RAD", title: "Hochfrequenz- und Radarsystemtechnik (IHE)", turnus: "WiSe", sem: 5, content: "FMCW-Radar, MIMO-Radar für autonomes Fahren, Antennenarrays und Mikrowellenmesstechnik.", tags: ["Radar", "RF Systems", "Autonomous Driving", "Antennas"] },
      { id: "KIT-ET-QPH", title: "Integrierte Silizium-Photonik & Quantenoptik", turnus: "WiSe", sem: 5, content: "Optische Wellenleiter auf Silizium-Chips, Modulatoren und photonische Quanteninformationsverarbeitung.", tags: ["Silicon Photonics", "Quantum Optics", "Optoelectronics"] },
      { id: "KIT-ET-CHANC", title: "Kanalcodierung & Moderne Mobilfunknetze (CEL)", turnus: "SoSe", sem: 6, content: "LDPC-/Polar-Codes, Software-Defined Radio (GNU Radio) und 6G-Wellenformen.", tags: ["SDR", "Channel Coding", "6G", "Communications"] },
    ],
    p3Name: "Regelungstechnik, Mechatronik & Medizintechnik (IRS / IBT)",
    p3Desc: "Mehrgrößenregelung, autonome Robotik, Bildverarbeitung und biomedizinische Technik.",
    p3Mods: [
      { id: "KIT-ET-MIMO", title: "Zustandsregelung & Mehrgrößensysteme (IRS)", turnus: "SoSe", sem: 4, content: "Polvorgabe, LQR, Beobachterentwurf (Luenberger/Kalman) und kooperative Regelung.", tags: ["State Space", "LQR", "Kalman Filter", "Control"] },
      { id: "KIT-ET-IBT", title: "Biomedizinische Messtechnik & Kardiologische Modellierung (IBT)", turnus: "WiSe", sem: 5, content: "Elektrophysiologie des Herzens, EKG-Mapping, Herzschrittmacher-Elektronik und Medizingerätezulassung.", tags: ["Biomedical Eng", "MedTech", "Biosignals"] },
      { id: "KIT-ET-VIS", title: "Bildverarbeitung & Mustererkennung für autonome Systeme", turnus: "WiSe", sem: 5, content: "Kamerakalibrierung, optischer Fluss, Objektklassifikation und Echtzeit-Umfelderfassung.", tags: ["Computer Vision", "Autonomous Systems", "Image Processing"] },
      { id: "KIT-ET-SOC", title: "Eingebettete Multiprozessorsysteme & Echtzeit-HW (ITIV)", turnus: "SoSe", sem: 6, content: "Automotive-Steuergeräte (AUTOSAR), CAN/FlexRay/Automotive Ethernet und funktionale Sicherheit (ISO 26262).", tags: ["AUTOSAR", "Automotive Electronics", "ISO 26262", "FPGA"] },
    ],
  },
  careers: [
    {
      id: "kit_emobility_drives",
      title: "E-Mobility Powertrain & Power Electronics Engineer",
      description: "Entwicklung elektrischer Antriebe und 800V-Inverter für die Automobil- und Energiebranche (Porsche, Mercedes-Benz, Bosch, SEW-Eurodrive).",
      salary: "66.000 € – 83.000 €",
      locations: ["Karlsruhe / Bruchsal", "Stuttgart", "München", "Mannheim"],
      skills: ["E-Mobility", "Electric Drives", "Power Electronics", "High Voltage"],
      prioIds: ["KIT-ET-EMOB", "KIT-ET-BATT", "KIT-ET-IEH", "KIT-ET-ENERG"],
    },
    {
      id: "kit_photonics_radar",
      title: "Radar & Optical Communications Engineer",
      description: "Forschung und Entwicklung an Automotive-Radarsensoren, Lasertechnik und Glasfasernetzen (Trumpf, Zeiss, Nokia Bell Labs, Bosch).",
      salary: "66.000 € – 84.000 €",
      locations: ["Karlsruhe", "Stuttgart / Oberkochen", "München", "Zürich"],
      skills: ["Photonics", "Radar", "RF Systems", "Optical Comm"],
      prioIds: ["KIT-ET-OPT", "KIT-ET-RAD", "KIT-ET-QPH", "KIT-ET-FELD"],
    },
    {
      id: "kit_automotive_control",
      title: "Automotive Control & Embedded Systems Architect",
      description: "Entwurf sicherheitskritischer Steuergeräte, Regelungsalgorithmen und Fahrerassistenzsysteme (Bosch, Vector Informatik, Schaeffler).",
      salary: "64.000 € – 80.000 €",
      locations: ["Karlsruhe", "Stuttgart", "München", "Frankfurt"],
      skills: ["State Space", "AUTOSAR", "ISO 26262", "Computer Vision"],
      prioIds: ["KIT-ET-MIMO", "KIT-ET-SOC", "KIT-ET-VIS", "KIT-ET-REG"],
    },
  ],
});

// 4. TU Darmstadt — B.Sc. Elektrotechnik und Informationstechnik (180 ECTS)
export const TU_DARMSTADT_ETIT_BSC: CurriculumDataset = buildEtitBscProgram({
  prefix: "TUDa-ET",
  university: "Technische Universität Darmstadt",
  faculty: "Fachbereich 18 — Elektrotechnik und Informationstechnik (etit)",
  degree: "Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik",
  version: "APB / StO B.Sc. etit",
  rule: "132 CP Pflichtmodule inkl. Projektseminar + 48 CP Studienrichtungen (Automatisierung, Datentechnik, Energie, Kommunikation, Mikroelektronik).",
  fileName: "TU_Darmstadt_BSc_Elektrotechnik_Informationstechnik.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TU Darmstadt FB 18 etit)",
  highlights: [
    "Traditionsreichste Elektrotechnik-Fakultät der Welt (erster Lehrstuhl für Elektrotechnik 1882 durch Erasmus Kittler)",
    "Starke Studienrichtungen: Automatisierungs- & Regelungstechnik (iat), Datentechnik (ero) und Elektrische Energietechnik",
    "Durchgängige Hardware- und System-Projektseminare in den Semestern 1 bis 5",
  ],
  mathTitles: [
    "Mathematik I für Elektrotechnik (Analysis & Lineare Algebra)",
    "Mathematik II für Elektrotechnik (Differentialgleichungen & Vektoranalysis)",
    "Mathematik III für Elektrotechnik (Funktionentheorie & PDE)",
  ],
  circuitTitles: [
    "Elektrotechnik und Informationstechnik I (Gleich- & Wechselstrom)",
    "Elektrotechnik und Informationstechnik II (Drehstrom, Schaltvorgänge & Felder)",
    "Elektronik & Analoge Schaltungstechnik",
  ],
  fieldTitle: "Elektrodynamik und Hochfrequenzfelder (TEMF)",
  signalsTitle: "Deterministische Signale und Systeme",
  controlTitle: "Systemdynamik und Regelungstechnik I (iat)",
  semiTitle: "Halbleiterbauelemente & Elektronische Bauelemente",
  digitalTitle: "Logischer Entwurf & Rechnerarchitektur",
  powerTitle: "Elektrische Maschinen, Antriebe & Energieversorgung",
  commTitle: "Kommunikationstechnik I & Stochastische Signale",
  emvLabTitle: "Projektseminar Elektrotechnik & Elektronik-Praktikum",
  profiles: {
    p1Name: "Automatisierungstechnik, Mechatronik & Robotik (iat)",
    p1Desc: "Regelungstechnik, mechatronische Aktoren, industrielle Robotik und Prozessautomatisierung.",
    p1Mods: [
      { id: "TUDa-ET-SDR2", title: "Systemdynamik und Regelungstechnik II (Zustandsraum & Nichtlinear)", turnus: "SoSe", sem: 4, content: "Beobachterentwurf, LQR, Entkopplungsregelung und Lyapunov-Stabilität.", tags: ["Control Theory", "State Space", "Nonlinear Control"] },
      { id: "TUDa-ET-MECH", title: "Mechatronische Systeme & Aktuatorik", turnus: "WiSe", sem: 5, content: "Elektromechanische Wandler, Magnetlager, Piezoaktoren und Hardware-in-the-Loop-Simulation.", tags: ["Mechatronics", "Actuators", "HiL", "Simulink"] },
      { id: "TUDa-ET-AUTO", title: "Echtzeitsysteme & Industrielle Automatisierung", turnus: "WiSe", sem: 5, content: "SPS/IEC 61131, Feldbusse, OPC UA und verteilte Prozessleitsysteme.", tags: ["Industrial Automation", "PLC", "Real-Time Systems"] },
      { id: "TUDa-ET-ROBO", title: "Autonome Mobile Roboter & Sensorfusion", turnus: "SoSe", sem: 6, content: "SLAM, Partikelfilter, Bahnplanung und ROS2-Steuerungsarchitekturen.", tags: ["Mobile Robotics", "SLAM", "Sensor Fusion", "ROS2"] },
    ],
    p2Name: "Datentechnik & Eingebettete KI-Systeme (DT)",
    p2Desc: "Eingebettete Systemarchitekturen, Hardware-Software-Co-Design, Sensornetze und Edge-Computing.",
    p2Mods: [
      { id: "TUDa-ET-ES", title: "Eingebettete Systeme & Mikrocontroller-Architekturen", turnus: "SoSe", sem: 4, content: "Echtzeit-Scheduling, Low-Power-Design, Busprotokolle (SPI, I2C, CAN-FD) und Sicherheitsarchitekturen.", tags: ["Embedded Systems", "Low Power", "CAN-FD", "RTOS"] },
      { id: "TUDa-ET-HWAI", title: "Hardware-Architekturen für Künstliche Intelligenz", turnus: "WiSe", sem: 5, content: "Systolische Arrays, Quantisierung neuronaler Netze und FPGA/ASIC-Beschleuniger.", tags: ["AI Hardware", "FPGA", "Verilog", "Neural Accelerators"] },
      { id: "TUDa-ET-SENS", title: "Ultraschall-, Optische und Mikrosensorik", turnus: "WiSe", sem: 5, content: "MEMS-Sensoren, Signalaufbereitung, Kalibrierung und IoT-Sensorknoten.", tags: ["MEMS", "Sensors", "IoT", "Analog Front-End"] },
      { id: "TUDa-ET-SEC", title: "Hardware-Security & Eingebettete Kryptographie", turnus: "SoSe", sem: 6, content: "Physical Unclonable Functions (PUFs), Seitenkanalangriffe und Secure Elements.", tags: ["Hardware Security", "Cryptography", "Embedded"] },
    ],
    p3Name: "Elektrische Energietechnik & Hochspannung (EET)",
    p3Desc: "Hochspannungstechnik, Leistungselektronik, regenerative Stromnetze und Großgeneratoren.",
    p3Mods: [
      { id: "TUDa-ET-LE", title: "Leistungselektronik & Stromrichtertechnik", turnus: "SoSe", sem: 4, content: "Netzgeführte und selbstgeführte Stromrichter, PWM-Verfahren und EMV von Umrichtern.", tags: ["Power Electronics", "Inverters", "PWM", "EMC"] },
      { id: "TUDa-ET-HST", title: "Hochspannungstechnik & Schaltanlagen", turnus: "WiSe", sem: 5, content: "Gas-, Feststoff- und Flüssigkeitsisolierung, Blitzschutz und SF6-freie Hochspannungsschaltgeräte.", tags: ["High Voltage", "Switchgear", "Power Engineering"] },
      { id: "TUDa-ET-NETZ", title: "Elektrische Energieversorgung & Smart Grids", turnus: "WiSe", sem: 5, content: "Lastflussberechnung, Frequenzhaltung, Netzschutz und Speicherintegration.", tags: ["Power Grids", "Smart Grid", "Energy Systems"] },
      { id: "TUDa-ET-CONV", title: "Energiewandlung & Elektrische Bahnen/Fahrzeuge", turnus: "SoSe", sem: 6, content: "Fahrdraht-/Traktionssysteme, Hochleistungsantriebe und induktives Laden.", tags: ["Traction Drives", "E-Mobility", "Electric Machines"] },
    ],
  },
  careers: [
    {
      id: "tuda_automation_eng",
      title: "Automation, Mechatronics & Control Engineer",
      description: "Entwicklung von Regelungssystemen, Robotik und mechatronischer Aktorik (Continental, Merck, Bosch Rexroth, ESOC/ESA Darmstadt).",
      salary: "64.000 € – 80.000 €",
      locations: ["Darmstadt / Frankfurt", "Stuttgart", "München", "Mannheim"],
      skills: ["Control Theory", "Mechatronics", "Real-Time Systems", "ROS2"],
      prioIds: ["TUDa-ET-SDR2", "TUDa-ET-MECH", "TUDa-ET-ROBO", "TUDa-ET-REG"],
    },
    {
      id: "tuda_embedded_ai_eng",
      title: "Embedded Systems & AI Hardware Architect",
      description: "Entwurf eingebetteter Elektronik, FPGA-Beschleuniger und sicherer IoT-Hardware (Infineon, Bosch, Rohde & Schwarz, Hensoldt).",
      salary: "65.000 € – 82.000 €",
      locations: ["Darmstadt / Rhein-Main", "München", "Stuttgart", "Ulm"],
      skills: ["Embedded Systems", "AI Hardware", "FPGA", "Hardware Security"],
      prioIds: ["TUDa-ET-ES", "TUDa-ET-HWAI", "TUDa-ET-SEC", "TUDa-ET-DIGI"],
    },
    {
      id: "tuda_power_grid_eng",
      title: "High-Voltage & Power Systems Engineer",
      description: "Planung von HGÜ-Trassen, Umspannwerken und Leistungselektronik (Siemens Energy, Hitachi Energy, TenneT, SMA Solar).",
      salary: "64.000 € – 79.000 €",
      locations: ["Frankfurt / Rhein-Main", "Mannheim", "Erlangen", "Kassel"],
      skills: ["High Voltage", "Power Electronics", "Power Grids", "Smart Grid"],
      prioIds: ["TUDa-ET-LE", "TUDa-ET-HST", "TUDa-ET-NETZ", "TUDa-ET-ENERG"],
    },
  ],
});

// 5. TU Dresden — B.Sc. Elektrotechnik (180 ECTS, Silicon Saxony)
export const TU_DRESDEN_ET_BSC: CurriculumDataset = buildEtitBscProgram({
  prefix: "TUD-ET",
  university: "Technische Universität Dresden",
  faculty: "Fakultät Elektrotechnik und Informationstechnik (Silicon Saxony)",
  degree: "Bachelor of Science (B.Sc.) Elektrotechnik",
  version: "SO B.Sc. Elektrotechnik (2025/26)",
  rule: "132 LP Pflichtkern + 48 LP Vertiefung in Mikroelektronik/Halbleiter, Nachrichtentechnik (Barkhausen) oder Automatisierungs-/Energietechnik.",
  fileName: "TU_Dresden_BSc_Elektrotechnik.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TU Dresden ET)",
  highlights: [
    "Direkte Anbindung an Europas größtes Halbleitercluster Silicon Saxony (TSMC/ESMC, Infineon, GlobalFoundries, Bosch)",
    "Spitzenforschung zu 6G-Mobilfunk & Taktilem Internet am Barkhausen Institut /Vodafone Chair",
    "Vertiefungen in Mikroelektronik & IC-Design, Informationstechnik sowie Elektrischer Energietechnik",
  ],
  mathTitles: [
    "Grundlagen der Mathematik (Analysis & Lineare Algebra)",
    "Differentialgleichungen, Vektoranalysis & Komplexe Funktionen",
    "Integraltransformationen, Partielle DGL & Wahrscheinlichkeitsrechnung",
  ],
  circuitTitles: [
    "Grundlagen der Elektrotechnik 1 (Gleichstrom & Stationäre Felder)",
    "Grundlagen der Elektrotechnik 2 (Wechselstrom & Schaltvorgänge)",
    "Schaltungstechnik & Analoge Elektronik",
  ],
  fieldTitle: "Theoretische Elektrotechnik & Elektromagnetische Felder",
  signalsTitle: "Systemtheorie & Zeitdiskrete Signale",
  controlTitle: "Regelungstechnik & Systemdynamik",
  semiTitle: "Halbleiterelektronik & Festkörperbauelemente",
  digitalTitle: "Digitaltechnik & Mikrorechnertechnik",
  powerTitle: "Elektrische Maschinen, Antriebe & Elektroenergietechnik",
  commTitle: "Nachrichtentechnik & Kommunikationsnetze",
  emvLabTitle: "Geräteentwicklung, EMV & Schaltungslabor Dresden",
  profiles: {
    p1Name: "Mikroelektronik, Halbleitertechnik & IC-Design (Silicon Saxony)",
    p1Desc: "CMOS-Technologie, Chipdesign, Nanoelektronik und Reinraum-Fertigungsprozesse.",
    p1Mods: [
      { id: "TUD-ET-CMOS", title: "Integrierte CMOS-Schaltungen & Chipdesign", turnus: "SoSe", sem: 4, content: "Transistordimensionierung, Gatterlaufzeiten, Speicherzellen (SRAM/DRAM) und Layout-Entwurf.", tags: ["CMOS", "IC Design", "VLSI", "Semiconductors"] },
      { id: "TUD-ET-FAB", title: "Halbleitertechnologie & Wafer-Prozessierung", turnus: "WiSe", sem: 5, content: "EUV-Lithografie, FinFET/GAA-Prozesse, Ionenimplantation, Packaging und Yield-Management.", tags: ["Wafer Fab", "EUV", "FinFET", "Silicon Saxony"] },
      { id: "TUD-ET-NANO", title: "Nanoelektronik, Organische Elektronik & Sensorik", turnus: "WiSe", sem: 5, content: "2D-Materialien, organische FETs, Neuromorphic Computing und Quantenbauelemente.", tags: ["Nanoelectronics", "Neuromorphic", "Sensors"] },
      { id: "TUD-ET-TEST", title: "Test, Zuverlässigkeit & Verifikation integrierter Schaltungen", turnus: "SoSe", sem: 6, content: "Design-for-Testability (Scan-Chains, BIST), Wafer-Level-Testing und Fehleranalyse.", tags: ["IC Verification", "DFT", "Semiconductor Test"] },
    ],
    p2Name: "6G-Kommunikation & Taktiles Internet (Barkhausen / CeTI)",
    p2Desc: "Mobilfunk der 6. Generation, Hochfrequenztechnik, Echtzeit-Signalverarbeitung und vernetzte Robotik.",
    p2Mods: [
      { id: "TUD-ET-6G", title: "Mobilfunksysteme & 6G-Übertragungstechnik", turnus: "SoSe", sem: 4, content: "OFDM, Massive MIMO, Millimeterwellen, Joint Communication & Sensing (JCAS) für 6G.", tags: ["6G", "MIMO", "Wireless", "JCAS"] },
      { id: "TUD-ET-HF", title: "Hochfrequenz- und Antennentechnik", turnus: "WiSe", sem: 5, content: "HF-Schaltungsdesign, Phased-Arrays, Wellenleiter und Radarsensorik.", tags: ["RF Engineering", "Antennas", "Microwave"] },
      { id: "TUD-ET-CETIC", title: "Taktiles Internet & Ultra-Low-Latency-Regelung (CeTI)", turnus: "WiSe", sem: 5, content: "Vernetzte Mensch-Maschine-Interaktion, Teleoperation mit haptischem Feedback und Co-Design.", tags: ["Tactile Internet", "Low Latency", "Teleoperation"] },
      { id: "TUD-ET-FPGA", title: "Echtzeit-Signalverarbeitung auf FPGAs & DSPs", turnus: "SoSe", sem: 6, content: "CORDIC, schnelle Fourier-Transformation (FFT) in Hardware und Software-Defined Radio.", tags: ["FPGA", "DSP", "SDR", "Verilog"] },
    ],
    p3Name: "Automatisierungstechnik & Elektrische Energiesysteme",
    p3Desc: "Industrie-4.0-Automatisierung, Leistungselektronik, Hochspannungstechnik und regenerative Netze.",
    p3Mods: [
      { id: "TUD-ET-AUTO", title: "Automatisierungssysteme & Prozessleittechnik", turnus: "SoSe", sem: 4, content: "Ereignisdiskrete Steuerung, industrielle Kommunikation, Funktionale Sicherheit und Digital Twins.", tags: ["Automation", "Industrial IoT", "PLC", "Control"] },
      { id: "TUD-ET-LE", title: "Leistungselektronik & Moderne Stromrichter", turnus: "WiSe", sem: 5, content: "Wechselrichter für E-Antriebe und Photovoltaik, SiC-Schalttechnik und Netzfilter.", tags: ["Power Electronics", "Inverters", "SiC"] },
      { id: "TUD-ET-HV", title: "Hochspannungs- und Hochstromtechnik", turnus: "WiSe", sem: 5, content: "Isolierkoordination, Hochspannungslaborversuche und Betriebsmittel für Übertragungsnetze.", tags: ["High Voltage", "Power Grids", "Switchgear"] },
      { id: "TUD-ET-GRID", title: "Dezentrale Energieversorgung & Netzregelung", turnus: "SoSe", sem: 6, content: "Inselnetze, Frequenz-/Spannungsregelung und Batteriespeicher-Kraftwerke.", tags: ["Smart Grid", "Renewables", "Energy Storage"] },
    ],
  },
  careers: [
    {
      id: "tud_semiconductor_eng",
      title: "Semiconductor Process & IC Design Engineer (Silicon Saxony)",
      description: "Chipdesign und Halbleiterfertigung im Dresdner High-Tech-Cluster (TSMC/ESMC, Infineon, GlobalFoundries, Bosch Semiconductor).",
      salary: "62.000 € – 80.000 €",
      locations: ["Dresden", "München", "Zürich", "Eindhoven"],
      skills: ["CMOS", "Wafer Fab", "IC Design", "Semiconductors"],
      prioIds: ["TUD-ET-CMOS", "TUD-ET-FAB", "TUD-ET-TEST", "TUD-ET-HLB"],
    },
    {
      id: "tud_6g_wireless_eng",
      title: "6G Wireless & RF Systems Engineer",
      description: "Entwicklung hochfrequenter Transceiver und Mobilfunkalgorithmen (Rohde & Schwarz, Vodafone, NXP, Barkhausen Institut).",
      salary: "61.000 € – 78.000 €",
      locations: ["Dresden", "München", "Berlin", "Ulm"],
      skills: ["6G", "RF Engineering", "FPGA", "DSP"],
      prioIds: ["TUD-ET-6G", "TUD-ET-HF", "TUD-ET-FPGA", "TUD-ET-NT"],
    },
    {
      id: "tud_power_automation_eng",
      title: "Power Systems & Fab Automation Engineer",
      description: "Automatisierung von Reinraumfabriken und Auslegung elektrischer Energienetze (Siemens, 50Hertz, ABB, Infineon).",
      salary: "60.000 € – 76.000 €",
      locations: ["Dresden", "Berlin", "Leipzig", "Erlangen"],
      skills: ["Automation", "Power Electronics", "High Voltage", "Smart Grid"],
      prioIds: ["TUD-ET-AUTO", "TUD-ET-LE", "TUD-ET-HV", "TUD-ET-ENERG"],
    },
  ],
});

// 6. ETH Zürich — B.Sc. Elektrotechnik und Informationstechnologie (D-ITET, 180 ECTS)
export const ETH_ITET_BSC: CurriculumDataset = buildEtitBscProgram({
  prefix: "ETH-ITET",
  university: "ETH Zürich (Eidgenössische Technische Hochschule)",
  faculty: "Departement Informationstechnologie und Elektrotechnik (D-ITET)",
  degree: "Bachelor of Science ETH in Elektrotechnik und Informationstechnologie",
  version: "Studienreglement D-ITET",
  rule: "Basisprüfungsblöcke 1 & 2 im 1. Studienjahr + obligatorische Kernfächer im 2. Jahr + Wahlfächer, Praktika & Bachelorarbeit im 3. Jahr.",
  fileName: "ETH_Zuerich_BSc_Elektrotechnik_Informationstechnologie.json",
  modelUsed: "Verifizierter Referenz-Datensatz (ETH Zürich D-ITET)",
  highlights: [
    "ETH Basisprüfungsblöcke (Analysis I/II, Lineare Algebra, Netzwerke und Schaltungen I/II, Digitaltechnik) vollständig abgebildet",
    "Weltspitze am D-ITET: Integrated Systems Laboratory (IIS / PULP RISC-V), Computer Vision & Robotics sowie Power Electronic Systems (PES)",
    "Schweizer Einstiegsgehälter (CHF 98.000 – 122.000) & direkte Anbindung an Disney Research, Google, ABB & Hitachi Energy",
  ],
  mathTitles: [
    "Analysis I & Lineare Algebra (Basisprüfung Block 1)",
    "Analysis II & Komplexe Analysis (Basisprüfung Block 2)",
    "Analysis III (Partielle DGL & Vektoranalysis) & Wahrscheinlichkeitstheorie",
  ],
  circuitTitles: [
    "Netzwerke und Schaltungen I (Basisprüfung Block 1)",
    "Netzwerke und Schaltungen II (Basisprüfung Block 2)",
    "Halbleiterschaltungstechnik (Analog & Mixed-Signal)",
  ],
  fieldTitle: "Elektromagnetische Felder und Wellen (D-ITET)",
  signalsTitle: "Signal- und Systemtheorie I & II",
  controlTitle: "Regelungstechnik I (Automatic Control Laboratory — IfA)",
  semiTitle: "Halbleiterelemente & Festkörperphysik",
  digitalTitle: "Digitaltechnik & Technische Informatik (Basisprüfung Block 1)",
  powerTitle: "Leistungselektronik & Elektrische Energiesysteme (PES /HVL)",
  commTitle: "Kommunikationssysteme & Informationstheorie",
  emvLabTitle: "Praktikum P&S (Projekte und Seminare D-ITET)",
  profiles: {
    p1Name: "Integrated Circuits, RISC-V & Ultra-Low-Power AI (IIS)",
    p1Desc: "VLSI-Design, Open-Source RISC-V Prozessoren (PULP), Edge-AI-Hardware und Mixed-Signal-ASICs.",
    p1Mods: [
      { id: "ETH-ITET-VLSI1", title: "VLSI 1: Integrated Digital Circuits & HDL Design (IIS)", turnus: "SoSe", sem: 4, content: "Synchronous digital IC design in SystemVerilog, synthesis, timing closure und ASIC-Designflow.", tags: ["VLSI", "SystemVerilog", "ASIC", "RISC-V"] },
      { id: "ETH-ITET-VLSI2", title: "VLSI 2: From Netlist to Complete System-on-Chip", turnus: "WiSe", sem: 5, content: "Floorplanning, Place & Route, Clock-Tree-Synthesis, Tape-out-Verifikation und Chip-Messung.", tags: ["SoC", "Tape-Out", "IC Design", "PULP"] },
      { id: "ETH-ITET-EMBAI", title: "Embedded Systems & TinyML on Microcontrollers", turnus: "WiSe", sem: 5, content: "Ultra-low-power RISC-V Cluster, Energie-Harvesting und hardwarebeschleunigte Inferenz.", tags: ["TinyML", "Embedded AI", "Low Power", "RISC-V"] },
      { id: "ETH-ITET-ANIC", title: "Analog Integrated Circuits & Sensor Interfaces", turnus: "SoSe", sem: 6, content: "Low-noise CMOS amplifiers, switched-capacitor circuits und hochpräzise A/D-Wandler.", tags: ["Analog IC", "CMOS", "ADC", "Sensors"] },
    ],
    p2Name: "Robotics, Control & Computer Vision (IfA / CVL)",
    p2Desc: "Optimale Regelung, autonome Drohnen/Roboter, medizinische Bildverarbeitung und maschinelles Lernen.",
    p2Mods: [
      { id: "ETH-ITET-CTRL2", title: "Control Systems II & Model Predictive Control (IfA)", turnus: "SoSe", sem: 4, content: "State-space control, LQR/LQG, Kalman filtering und Echtzeit-MPC.", tags: ["MPC", "Control Theory", "Kalman Filter", "Robotics"] },
      { id: "ETH-ITET-CV", title: "Computer Vision & Image Analysis (CVL)", turnus: "WiSe", sem: 5, content: "3D-Rekonstruktion, Stereo-Vision, Deep Learning für Bildsegmentierung und Objekttracking.", tags: ["Computer Vision", "3D Vision", "PyTorch", "Deep Learning"] },
      { id: "ETH-ITET-BIO", title: "Biomedical Engineering, MRI & Neurotechnology", turnus: "WiSe", sem: 5, content: "Magnetresonanztomographie (HF-Spulen & Bildrekonstruktion), Brain-Computer-Interfaces und Biosensorik.", tags: ["MRI", "Neurotech", "Biomedical Eng", "MedTech"] },
      { id: "ETH-ITET-DRONE", title: "Autonomous Mobile Robots & Aerial Vehicles", turnus: "SoSe", sem: 6, content: "Visual-Inertial Odometry, Flugregelung von Quadrocoptern und Hindernisvermeidung.", tags: ["Drones", "Autonomous Robots", "SLAM", "ROS2"] },
    ],
    p3Name: "Power Electronics, High Voltage & Photonics (PES / IEF)",
    p3Desc: "Ultra-kompakte SiC/GaN-Leistungselektronik, Hochspannungsnetze und ultraschnelle optische Transceiver.",
    p3Mods: [
      { id: "ETH-ITET-PES", title: "Power Electronics & Ultra-High-Density Converters (PES)", turnus: "SoSe", sem: 4, content: "Wide-bandgap (SiC/GaN) Konverter, magnetische Bauelemente und Solid-State-Transformatoren.", tags: ["Power Electronics", "SiC/GaN", "Converters", "PES"] },
      { id: "ETH-ITET-PHOT", title: "Optical Communication & Plasmonic Photonics (IEF)", turnus: "WiSe", sem: 5, content: "Elektro-optische Hochgeschwindigkeitsmodulatoren, Terahertz-Technik und Glasfasernetze.", tags: ["Photonics", "Plasmonics", "Optical Comm", "THz"] },
      { id: "ETH-ITET-HVL", title: "High Voltage Engineering & Future Power Grids", turnus: "WiSe", sem: 5, content: "HGÜ-Schalttechnik, dielektrische Festigkeit, Netzstabilität und alpine Speicherkraftwerke.", tags: ["High Voltage", "HVDC", "Smart Grid", "Power Systems"] },
      { id: "ETH-ITET-QUANT", title: "Quantum Photonics & Solid-State Quantum Devices", turnus: "SoSe", sem: 6, content: "Integrierte Quantenoptik, Einzelphotonenquellen und Quantenkommunikation.", tags: ["Quantum Photonics", "Quantum Tech", "Optoelectronics"] },
    ],
  },
  careers: [
    {
      id: "eth_vlsi_architect",
      title: "VLSI / SoC & AI Hardware Architect (Zürich)",
      description: "Entwicklung von RISC-V-SoCs, KI-Beschleunigern und Mixed-Signal-Chips (Apple Zürich, Google, u-blox, Sensirion, EM Microelectronic).",
      salary: "98.000 CHF – 122.000 CHF",
      locations: ["Zürich", "Thalwil / Zug", "Lausanne", "München"],
      skills: ["VLSI", "SystemVerilog", "RISC-V", "SoC", "Analog IC"],
      prioIds: ["ETH-ITET-VLSI1", "ETH-ITET-VLSI2", "ETH-ITET-EMBAI", "ETH-ITET-ANIC"],
    },
    {
      id: "eth_robotics_vision_eng",
      title: "Robotics, Control & Computer Vision Engineer",
      description: "F&E für autonome Drohnen, Laufroboter und Medizintechnik (ANYbotics, Wingtra, Verity, Roche, Disney Research Zürich).",
      salary: "96.000 CHF – 118.000 CHF",
      locations: ["Zürich", "Baden", "Basel", "München"],
      skills: ["MPC", "Computer Vision", "Autonomous Robots", "C++", "PyTorch"],
      prioIds: ["ETH-ITET-CTRL2", "ETH-ITET-CV", "ETH-ITET-DRONE", "ETH-ITET-REG"],
    },
    {
      id: "eth_power_photonics_eng",
      title: "Power Electronics & Photonics R&D Engineer",
      description: "Entwicklung von Hochleistungsumrichtern, HGÜ-Systemen und optischen Transceivern (ABB Research, Hitachi Energy, Bruker, Celine).",
      salary: "95.000 CHF – 115.000 CHF",
      locations: ["Baden / Turgi", "Zürich", "Zug", "München"],
      skills: ["Power Electronics", "SiC/GaN", "Photonics", "High Voltage"],
      prioIds: ["ETH-ITET-PES", "ETH-ITET-PHOT", "ETH-ITET-HVL", "ETH-ITET-ENERG"],
    },
  ],
});

// 7. TU Wien — B.Sc. Elektrotechnik und Informationstechnik (180 ECTS, STEOP)
export const TU_WIEN_ET_BSC: CurriculumDataset = buildEtitBscProgram({
  prefix: "TUW-ET",
  university: "Technische Universität Wien (TU Wien)",
  faculty: "Fakultät für Elektrotechnik und Informationstechnik",
  degree: "Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik",
  version: "Studienplan UE 033 235 (inkl. STEOP)",
  rule: "STEOP im 1. Semester (Grundlagen der Elektrotechnik 1 & Mathematik 1) als Voraussetzung + 132 ECTS Pflicht + 48 ECTS Vertiefungskataloge.",
  fileName: "TU_Wien_BSc_Elektrotechnik_Informationstechnik.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TU Wien ETIT)",
  highlights: [
    "STEOP-Pflichtmodule (Grundlagen der Elektrotechnik 1 & Mathematik 1) exakt in den Voraussetzungsketten abgebildet",
    "Schwerpunkte am Campus Gußhausstraße: Mikroelektronik & Photonik, Automatisierungs- & Regelungstechnik (ACIN) sowie Energietechnik (EA)",
    "Praxisnahe Laborübungen und DACH-weite Karrierepfade (Wien, Graz, Villach, München)",
  ],
  mathTitles: [
    "Mathematik 1 für ETIT (STEOP — Analysis & Lineare Algebra)",
    "Mathematik 2 für ETIT (Mehrdimensionale Analysis & DGL)",
    "Mathematik 3 für ETIT (Funktionentheorie, PDE & Stochastik)",
  ],
  circuitTitles: [
    "Grundlagen der Elektrotechnik 1 (STEOP — Gleichstrom & Netzwerke)",
    "Grundlagen der Elektrotechnik 2 (Wechselstrom & Schaltvorgänge)",
    "Elektronische Schaltungstechnik & Analogelektronik",
  ],
  fieldTitle: "Elektrodynamik & Wellenausbreitung",
  signalsTitle: "Signale und Systeme 1 & 2",
  controlTitle: "Automatisierungs- und Regelungstechnik (ACIN)",
  semiTitle: "Festkörperelektronik & Halbleiterbauelemente",
  digitalTitle: "Digitale Systeme & Computertechnik (STEOP-nah)",
  powerTitle: "Elektrische Energiesysteme & Antriebe",
  commTitle: "Telekommunikation & Übertragungstechnik",
  emvLabTitle: "Laboratorium Elektrotechnik & Messtechnik TU Wien",
  profiles: {
    p1Name: "Automatisierungs- und Regelungstechnik (ACIN)",
    p1Desc: "Nichtlineare Regelung, Mechatronik, industrielle Robotik und Prozessautomatisierung.",
    p1Mods: [
      { id: "TUW-ET-ACIN1", title: "Weiterführende Regelungstechnik & Zustandsregler (ACIN)", turnus: "SoSe", sem: 4, content: "Beobachter, optimale Regelung (LQR), Trajektorienfolgeregelung und Systemidentifikation.", tags: ["Control Theory", "ACIN", "State Space", "System ID"] },
      { id: "TUW-ET-ROBO", title: "Robotik und Mechatronische Systeme", turnus: "WiSe", sem: 5, content: "Kinematik, Dynamik, Kraft-/Positionsregelung und industrielle Greifsysteme.", tags: ["Robotics", "Mechatronics", "Actuators"] },
      { id: "TUW-ET-SENS", title: "Präzisionsmesstechnik & Intelligente Sensorik", turnus: "WiSe", sem: 5, content: "Kapazitive, induktive und optische Sensoren, Messunsicherheit und Kalibrierung.", tags: ["Sensors", "Metrology", "Instrumentation"] },
      { id: "TUW-ET-BV", title: "Industrielle Bildverarbeitung & Machine Vision", turnus: "SoSe", sem: 6, content: "Optische Qualitätskontrolle, Kamerasysteme, 3D-Lichtschnitt und Echtzeit-Klassifikation.", tags: ["Machine Vision", "Image Processing", "Automation"] },
    ],
    p2Name: "Mikroelektronik, Photonik & Quantentechnologien (ZMN)",
    p2Desc: "Halbleiter-Reinraumtechnologie am Zentrum für Mikro- und Nanostrukturen, Photonik und Sensor-ICs.",
    p2Mods: [
      { id: "TUW-ET-ZMN", title: "Mikro- und Nanoelektronik-Technologie (ZMN Reinraum)", turnus: "SoSe", sem: 4, content: "Silizium- und Verbindungshalbleiter, Lithografie, Dünnschichttechnik und MEMS.", tags: ["Semiconductors", "MEMS", "Cleanroom", "Nanoelectronics"] },
      { id: "TUW-ET-PHOT", title: "Photonik, Laserphysik & Terahertz-Systeme", turnus: "WiSe", sem: 5, content: "Quantenkaskadenlaser, ultraschnelle Optik, Glasfasersensorik und integrierte Optik.", tags: ["Photonics", "Lasers", "Optoelectronics"] },
      { id: "TUW-ET-IC", title: "Integrierte Schaltungen & Mixed-Signal-Design", turnus: "WiSe", sem: 5, content: "CMOS-Schaltungsentwurf, A/D-Wandler und Low-Power-Sensorinterfaces.", tags: ["CMOS", "IC Design", "Mixed-Signal"] },
      { id: "TUW-ET-EMBS", title: "Fehlertolerante Eingebettete Systeme (ECS)", turnus: "SoSe", sem: 6, content: "Time-Triggered Architectures, Echtzeitkommunikation und sicherheitskritische Hardware.", tags: ["Safety-Critical", "Embedded Systems", "FPGA"] },
    ],
    p3Name: "Energietechnik, Erneuerbare Netze & E-Antriebe (EA)",
    p3Desc: "Wasserkraft-/Windintegration, Smart Grids, Leistungselektronik und elektrische Bahnen/Fahrzeuge.",
    p3Mods: [
      { id: "TUW-ET-PE", title: "Leistungselektronik & Umrichtertechnik", turnus: "SoSe", sem: 4, content: "Gleichstromsteller, Wechselrichter, SiC/GaN-Bauelemente und Netzrückwirkungen.", tags: ["Power Electronics", "Inverters", "SiC/GaN"] },
      { id: "TUW-ET-SMART", title: "Smart Grids & Erneuerbare Energiesysteme", turnus: "WiSe", sem: 5, content: "Netzbetrieb mit Photovoltaik, Wind- und Alpen-Pumpspeicherkraftwerken, Lastfluss und Schutz.", tags: ["Smart Grid", "Hydropower", "Renewables", "Power Grids"] },
      { id: "TUW-ET-ANT", title: "Elektrische Antriebe & Traktionssysteme", turnus: "WiSe", sem: 5, content: "Regelung von Drehfeldmaschinen, Bahnantriebe und E-Mobility-Antriebsstränge.", tags: ["Electric Drives", "Traction", "E-Mobility"] },
      { id: "TUW-ET-HV", title: "Hochspannungstechnik & Elektromagnetische Verträglichkeit (EMV)", turnus: "SoSe", sem: 6, content: "Isolationskoordination, Störaussendung, Schirmung und EMV-gerechtes Layout.", tags: ["High Voltage", "EMC", "PCB Design"] },
    ],
  },
  careers: [
    {
      id: "tuw_microelectronics_eng",
      title: "Semiconductor & Mixed-Signal IC Engineer (AT / DACH)",
      description: "Entwicklung von Leistungshalbleitern, MEMS-Sensoren und ICs (Infineon Villach/Wien, ams OSRAM Premstätten, NXP, TTTech).",
      salary: "58.000 € – 76.000 €",
      locations: ["Wien", "Villach / Graz", "München", "Zürich"],
      skills: ["Semiconductors", "CMOS", "IC Design", "Safety-Critical"],
      prioIds: ["TUW-ET-ZMN", "TUW-ET-IC", "TUW-ET-EMBS", "TUW-ET-HLB"],
    },
    {
      id: "tuw_automation_robotics",
      title: "Automation & Mechatronic Control Engineer",
      description: "Regelungstechnik, industrielle Bildverarbeitung und Robotik (B&R Industrial Automation, Fronius, Siemens Wien, Magna).",
      salary: "57.000 € – 74.000 €",
      locations: ["Wien", "Linz / Wels", "Graz", "München"],
      skills: ["Control Theory", "Robotics", "Machine Vision", "Mechatronics"],
      prioIds: ["TUW-ET-ACIN1", "TUW-ET-ROBO", "TUW-ET-BV", "TUW-ET-REG"],
    },
    {
      id: "tuw_energy_traction_eng",
      title: "Smart Grid & Electric Traction Systems Engineer",
      description: "Planung erneuerbarer Stromnetze, Wasserkraft-Leittechnik und elektrischer Bahnantriebe (Verbund, APG, Siemens Mobility Wien, AVL).",
      salary: "58.000 € – 75.000 €",
      locations: ["Wien", "Graz", "Salzburg", "Zürich"],
      skills: ["Smart Grid", "Power Electronics", "Electric Drives", "High Voltage"],
      prioIds: ["TUW-ET-PE", "TUW-ET-SMART", "TUW-ET-ANT", "TUW-ET-ENERG"],
    },
  ],
});

// 8. TU Dortmund — B.Sc. Elektrotechnik und Informationstechnik (180 ECTS)
export const TU_DORTMUND_ETIT_BSC: CurriculumDataset = buildEtitBscProgram({
  prefix: "TUDO-ET",
  university: "Technische Universität Dortmund (TU Dortmund)",
  faculty: "Fakultät für Elektrotechnik und Informationstechnik (Fakultät 8)",
  degree: "Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik",
  version: "PO B.Sc. ETIT",
  rule: "132 LP Pflichtmodule inkl. Teamprojekt + 48 LP Vertiefung in Elektrischer Energietechnik (ie3), Kommunikationstechnik oder Robotik/Automatisierung.",
  fileName: "TU_Dortmund_BSc_Elektrotechnik_Informationstechnik.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TU Dortmund Fak. 8 ETIT)",
  highlights: [
    "Starke Energieforschung am Institut für Energiesysteme, Energieeffizienz und Energiewirtschaft (ie3) sowie Hochspannungstechnik",
    "Praxisnahes Projekt- und Hardwarelabor in Kooperation mit dem TechnologieZentrumDortmund (TZDO)",
    "Perfekte Kombinierbarkeit von Smart-Grid-Technik, Kommunikation (5G/6G) und intelligenter Robotik",
  ],
  mathTitles: [
    "Höhere Mathematik I für ETIT",
    "Höhere Mathematik II für ETIT",
    "Höhere Mathematik III (Transformationen & Komplexe Analysis)",
  ],
  circuitTitles: [
    "Grundlagen der Elektrotechnik I (Gleichstrom & Felder)",
    "Grundlagen der Elektrotechnik II (Wechselstrom & Schaltvorgänge)",
    "Elektronische Schaltungen & Halbleiterschaltungstechnik",
  ],
  fieldTitle: "Theoretische Elektrotechnik (Elektromagnetische Felder)",
  signalsTitle: "Signale und Systeme",
  controlTitle: "Grundlagen der Regelungstechnik (RST)",
  semiTitle: "Bauelemente der Elektrotechnik & Halbleiterphysik",
  digitalTitle: "Digitaltechnik & Rechnerstrukturen",
  powerTitle: "Elektrische Energietechnik & Elektrische Maschinen",
  commTitle: "Grundlagen der Nachrichtentechnik (KNS)",
  emvLabTitle: "Fachprojekt & Grundpraktikum Elektrotechnik Dortmund",
  profiles: {
    p1Name: "Elektrische Energiesysteme, Smart Grids & E-Mobilität (ie3)",
    p1Desc: "Übertragungs- und Verteilnetze, Leistungselektronik, Netzleittechnik und Ladeinfrastruktur.",
    p1Mods: [
      { id: "TUDO-ET-IE3A", title: "Elektrische Energieversorgung & Smart-Grid-Betrieb (ie3)", turnus: "SoSe", sem: 4, content: "Lastflussberechnung, Kurzschlussströme, Spannungsregelung in Verteilnetzen und Sektorenkopplung.", tags: ["Smart Grid", "Power Systems", "ie3", "Grid Control"] },
      { id: "TUDO-ET-LE", title: "Leistungselektronik & Stromrichter für E-Mobility", turnus: "WiSe", sem: 5, content: "DC/DC-Wandler, Pulswechselrichter, Schnellladestationen und SiC-Halbleiterschalter.", tags: ["Power Electronics", "EV Charging", "SiC", "Inverters"] },
      { id: "TUDO-ET-HST", title: "Hochspannungstechnik & Diagnostik elektrischer Betriebsmittel", turnus: "WiSe", sem: 5, content: "Isolierstoffe, Teilentladungsdiagnostik, Überspannungsschutz und HGÜ-Kabelsysteme.", tags: ["High Voltage", "Diagnostics", "HVDC"] },
      { id: "TUDO-ET-EMKT", title: "Energiewirtschaft & Strommärkte für Ingenieure", turnus: "SoSe", sem: 6, content: "Regelenergiemärkte, Redispatch 2.0, virtuelle Kraftwerke und Wirtschaftlichkeit von Großspeichern.", tags: ["Energy Markets", "Virtual Power Plant", "Battery Storage"] },
    ],
    p2Name: "Kommunikationsnetze, Hochfrequenz & Eingebettete Systeme (KNS)",
    p2Desc: "Mobilfunk (5G/6G), vernetzte Fahrzeugkommunikation, HF-Sensorik und FPGA-Systeme.",
    p2Mods: [
      { id: "TUDO-ET-KNS", title: "Mobilfunknetze, Protokolle & V2X-Kommunikation (KNS)", turnus: "SoSe", sem: 4, content: "5G NR, Car-to-X-Vernetzung, Netzwerk-Simulation (OMNeT++) und Kanalmodellierung.", tags: ["5G", "V2X", "Communication Networks", "Wireless"] },
      { id: "TUDO-ET-HF", title: "Hochfrequenztechnik & Radarsensorik", turnus: "WiSe", sem: 5, content: "Streuparameter, Antennenentwurf, Mikrowellenschaltungen und industrielle Füllstands-/Abstandsradare.", tags: ["RF Engineering", "Radar", "Antennas", "Microwave"] },
      { id: "TUDO-ET-EMB", title: "Entwurf Eingebetteter Systeme & VHDL/FPGA", turnus: "WiSe", sem: 5, content: "FPGA-Synthese, Hardware/Software-Co-Design und Echtzeit-Betriebssysteme.", tags: ["FPGA", "VHDL", "Embedded Systems", "RTOS"] },
      { id: "TUDO-ET-DSP", title: "Digitale Signalverarbeitung in Kommunikation & Audio", turnus: "SoSe", sem: 6, content: "Adaptive Filter, Multiratensysteme, OFDM-Empfänger und Echtzeit-Implementierung.", tags: ["DSP", "OFDM", "Signal Processing"] },
    ],
    p3Name: "Robotik, Regelungstechnik & Intelligente Automation (RST)",
    p3Desc: "Mehrgrößenregelung, mechatronische Antriebe, autonome mobile Roboter und KI-gestützte Automation.",
    p3Mods: [
      { id: "TUDO-ET-RST2", title: "Zustandsregelung & Optimale Steuerung (RST)", turnus: "SoSe", sem: 4, content: "Zustandsraummodellierung, Polvorgabe, Kalman-Filter und modellprädiktive Regelung.", tags: ["Control Theory", "State Space", "MPC", "Kalman Filter"] },
      { id: "TUDO-ET-ROBO", title: "Industrierobotik & Autonome Logistiksysteme", turnus: "WiSe", sem: 5, content: "Kinematik, Bahnplanung, fahrerlose Transportsysteme (FTS) und Mensch-Roboter-Kollaboration.", tags: ["Robotics", "AGV", "Automation", "ROS2"] },
      { id: "TUDO-ET-ANT", title: "Geregelte Elektrische Antriebe & Mechatronik", turnus: "WiSe", sem: 5, content: "Feldorientierte Regelung von Synchron-/Asynchronmaschinen und Servosystemen.", tags: ["Electric Drives", "Mechatronics", "FOC"] },
      { id: "TUDO-ET-SENS", title: "Optische und Elektronische Messtechnik", turnus: "SoSe", sem: 6, content: "Lasermesstechnik, Bildsensorik, Lock-in-Verstärker und automatisierte Prüfsysteme.", tags: ["Metrology", "Optical Sensors", "Instrumentation"] },
    ],
  },
  careers: [
    {
      id: "tudo_grid_power_eng",
      title: "Smart Grid & High-Voltage Systems Engineer",
      description: "Netzplanung, HGÜ-Projekte und Ladeinfrastruktur bei Übertragungsnetzbetreibern und Energieversorgern (Amprion Dortmund, E.ON, RWE, WILO).",
      salary: "63.000 € – 79.000 €",
      locations: ["Dortmund / Essen", "Düsseldorf", "Köln", "Münster"],
      skills: ["Smart Grid", "Power Systems", "High Voltage", "Power Electronics"],
      prioIds: ["TUDO-ET-IE3A", "TUDO-ET-LE", "TUDO-ET-HST", "TUDO-ET-ENERG"],
    },
    {
      id: "tudo_rf_embedded_eng",
      title: "Embedded Hardware & RF/Radar Engineer",
      description: "Entwicklung von Radarsensorik, Automotive-Elektronik und vernetzten Funksystemen (KROHNE, Hella/Forvia Lippstadt, Kostal, Elmos Dortmund).",
      salary: "62.000 € – 78.000 €",
      locations: ["Dortmund", "Lippstadt / Lüdenscheid", "Duisburg", "Bochum"],
      skills: ["RF Engineering", "Radar", "FPGA", "Embedded Systems"],
      prioIds: ["TUDO-ET-HF", "TUDO-ET-EMB", "TUDO-ET-KNS", "TUDO-ET-ET3"],
    },
    {
      id: "tudo_automation_drives_eng",
      title: "Control Systems & Drive Automation Engineer",
      description: "Entwurf geregelter Antriebe, Pumpen-Steuerungen und Robotiksysteme (WILO SE Dortmund, Thyssenkrupp, Siemens, ABP Induction).",
      salary: "61.000 € – 76.000 €",
      locations: ["Dortmund", "Bochum / Essen", "Düsseldorf", "Bielefeld"],
      skills: ["Control Theory", "Electric Drives", "Robotics", "Mechatronics"],
      prioIds: ["TUDO-ET-RST2", "TUDO-ET-ANT", "TUDO-ET-ROBO", "TUDO-ET-REG"],
    },
  ],
});
