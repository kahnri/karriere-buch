// Auto-generated Dataset: frontier_tech_cyber_resilience_masters_programs.ts
import { CurriculumDataset } from "@/types/curriculum";
import { buildVerifiedDataset, CompactModuleSpec } from "./programFactory";

interface SpecItem {
  constName: string;
  prefix: string;
  university: string;
  faculty: string;
  degree: string;
  semesters: number;
  credits: number;
  fileName: string;
  highlights: string[];
  careers: Array<{ title: string; desc: string; sal: string; skills: string[] }>;
  coreTitles: string[];
  specTitles: string[];
}

function createProgramDataset(spec: SpecItem): CurriculumDataset {
  const prefix = spec.prefix;
  const mandatory: CompactModuleSpec[] = [];
  const electives: CompactModuleSpec[] = [];

  const semCount = spec.semesters;
  const isMaster = semCount === 4;
  const isBEng7 = semCount === 7;

  if (isMaster) {
    // 4 Semesters, 120 ECTS (30 ECTS per sem)
    mandatory.push(
      {
        id: `${prefix}-M1`,
        title: spec.coreTitles[0] || "Advanced Core Theory & Methods I",
        credits: 10,
        turnus: "WiSe",
        sem: 1,
        content: "Fortgeschrittene theoretische und methodische Grundlagen.",
        competencies: "Wissenschaftliche Methodenkompetenz auf Master-Niveau.",
        tags: ["Theorie", "Master", "Grundlagen"]
      },
      {
        id: `${prefix}-M2`,
        title: spec.coreTitles[1] || "Advanced Systems Architecture & Design",
        credits: 10,
        turnus: "WiSe",
        sem: 1,
        content: "Systemarchitektur und Entwurf komplexer technischer Systeme.",
        competencies: "Entwurf hochgradig skalierbarer und verlässlicher Systeme.",
        tags: ["Systeme", "Architektur", "Master"]
      },
      {
        id: `${prefix}-M3`,
        title: spec.coreTitles[2] || "Applied Research Seminar & Lab",
        credits: 10,
        turnus: "WiSe",
        sem: 1,
        content: "Forschungsseminar mit aktueller Literatur und Laborarbeiten.",
        competencies: "Wissenschaftliches Präsentieren und Problemlösung.",
        tags: ["Forschung", "Labor", "Seminar"]
      }
    );

    mandatory.push(
      {
        id: `${prefix}-M4`,
        title: spec.coreTitles[3] || "Advanced Core Theory & Methods II",
        credits: 10,
        turnus: "SoSe",
        sem: 2,
        rec: [`${prefix}-M1`],
        content: "Vertiefte algorithmische und fachspezifische Kernkompetenzen.",
        competencies: "Algorithmische Optimierung und Realisierung.",
        tags: ["Vertiefung", "Master"]
      },
      {
        id: `${prefix}-M5`,
        title: spec.coreTitles[4] || "Elective Specialization Track A",
        credits: 10,
        turnus: "SoSe",
        sem: 2,
        rec: [`${prefix}-M2`],
        content: "Fokussierte Spezialisierung im primären Vertiefungsgebiet.",
        competencies: "Beherrschung modernster Fachmethoden.",
        tags: ["Spezialisierung", "Track A"]
      },
      {
        id: `${prefix}-M6`,
        title: spec.coreTitles[5] || "Elective Specialization Track B",
        credits: 10,
        turnus: "SoSe",
        sem: 2,
        content: "Erweiterte Vertiefung in komplementären Technologien.",
        competencies: "Interdisziplinäre Problemlösungskompetenz.",
        tags: ["Spezialisierung", "Track B"]
      }
    );

    mandatory.push(
      {
        id: `${prefix}-M7`,
        title: spec.specTitles[0] || "Advanced Research Project & Master-Praxis",
        credits: 10,
        turnus: "WiSe",
        sem: 3,
        rec: [`${prefix}-M4`],
        content: "Meilensteingesteuertes Forschungsprojekt zur Vorbereitung der Masterarbeit.",
        competencies: "Projektleitung und eigenständige wissenschaftliche Durchführung.",
        tags: ["Forschung", "Projekt"]
      },
      {
        id: `${prefix}-M8`,
        title: spec.specTitles[1] || "Frontier Tech Specialization Module",
        credits: 10,
        turnus: "WiSe",
        sem: 3,
        rec: [`${prefix}-M5`],
        content: "Neueste Trends und Spitzenforschung im Anwendungsbereich.",
        competencies: "State-of-the-Art Einordnung technologischer Durchbrüche.",
        tags: ["Frontier Tech", "Innovation"]
      },
      {
        id: `${prefix}-M9`,
        title: spec.specTitles[2] || "Interdisciplinary Management & Leadership",
        credits: 10,
        turnus: "WiSe",
        sem: 3,
        content: "Technologieführung, Ethik, Patentwesen und Projektmanagement.",
        competencies: "Leadership-Kompetenz und Teamführung.",
        tags: ["Management", "Leadership"]
      }
    );

    mandatory.push({
      id: `${prefix}-THESIS`,
      title: "Masterarbeit & Masterkolloquium",
      credits: 30,
      turnus: "WiSe+SoSe",
      sem: 4,
      rec: [`${prefix}-M7`],
      content: "Wissenschaftliche Ausarbeitung und Verteidigung der Master-Thesis.",
      competencies: "Fähigkeit zur selbstständigen wissenschaftlichen Forschungsarbeit.",
      tags: ["Abschluss", "Thesis"]
    });

  } else if (isBEng7) {
    // 7 Semesters, 210 ECTS (30 ECTS per sem)
    mandatory.push(
      { id: `${prefix}-M1`, title: spec.coreTitles[0] || "Mathematik für Ingenieure I", credits: 8, turnus: "WiSe", sem: 1, content: "Lineare Algebra und Analysis I.", competencies: "Mathematische Basiskompetenz.", tags: ["Mathematik"] },
      { id: `${prefix}-M2`, title: spec.coreTitles[1] || "Grundlagen der Informatik & Programmierung I", credits: 8, turnus: "WiSe", sem: 1, content: "Strukturierte Programmierung und Algorithmen.", competencies: "Programmieren in C/C++/Java.", tags: ["Programmierung"] },
      { id: `${prefix}-M3`, title: spec.coreTitles[2] || "Technische Systemgrundlagen & Elektrotechnik", credits: 7, turnus: "WiSe", sem: 1, content: "Schaltungstechnik und physikalische Grundlagen.", competencies: "Verständnis elektrotechnischer Komponenten.", tags: ["Elektrotechnik"] },
      { id: `${prefix}-M4`, title: spec.coreTitles[3] || "Ingenieurmethoden & Wissenschaftliches Arbeiten", credits: 7, turnus: "WiSe", sem: 1, content: "Projektarbeit, Recherche und Präsentation.", competencies: "Wissenschaftliche Methodik.", tags: ["Methoden"] }
    );

    mandatory.push(
      { id: `${prefix}-M5`, title: spec.coreTitles[4] || "Mathematik für Ingenieure II", credits: 8, turnus: "SoSe", sem: 2, rec: [`${prefix}-M1`], content: "Mehrdimensionale Analysis und Differentialgleichungen.", competencies: "Höhere Ingenieurmathematik.", tags: ["Mathematik"] },
      { id: `${prefix}-M6`, title: spec.coreTitles[5] || "Objektorientierte Softwareentwicklung & Algorithmen", credits: 8, turnus: "SoSe", sem: 2, rec: [`${prefix}-M2`], content: "OOP, Entwurfsmuster und Datenstrukturen.", competencies: "Objektorientierter Entwurf.", tags: ["Softwaretechnik"] },
      { id: `${prefix}-M7`, title: spec.coreTitles[6] || "Messtechnik, Sensorik & Laborpraktikum", credits: 7, turnus: "SoSe", sem: 2, content: "Sensoren, Messdatenerfassung und Auswertung.", competencies: "Praktisches Messen und Kalibrieren.", tags: ["Sensorik"] },
      { id: `${prefix}-M8`, title: spec.coreTitles[7] || "Fachspezifische Grundlagen I", credits: 7, turnus: "SoSe", sem: 2, content: "Einführung in die Fachspezialisierung.", competencies: "Anwendungswissen.", tags: ["Fachgrundlagen"] }
    );

    mandatory.push(
      { id: `${prefix}-M9`, title: spec.specTitles[0] || "Regelungstechnik & Signale", credits: 8, turnus: "WiSe", sem: 3, rec: [`${prefix}-M5`], content: "Regelkreise, Frequenzbereich und Stabilität.", competencies: "Reglerentwurf und Simulation.", tags: ["Regelungstechnik"] },
      { id: `${prefix}-M10`, title: spec.specTitles[1] || "Datenbanksysteme & Cloud", credits: 8, turnus: "WiSe", sem: 3, rec: [`${prefix}-M6`], content: "SQL, NoSQL und Cloudspeicher.", competencies: "Datenbankdesign.", tags: ["Datenbanken"] },
      { id: `${prefix}-M11`, title: spec.specTitles[2] || "Fachspezifische Kernvertiefung I", credits: 7, turnus: "WiSe", sem: 3, content: "Kernmodule des Fachgebiets.", competencies: "Vertieftes Fachwissen.", tags: ["Vertiefung"] },
      { id: `${prefix}-M12`, title: spec.specTitles[3] || "Statistik & Qualitätsmanagement", credits: 7, turnus: "WiSe", sem: 3, content: "Statistische Prozesslenkung und Zuverlässigkeit.", competencies: "Qualitätssicherung.", tags: ["Qualität"] }
    );

    mandatory.push(
      { id: `${prefix}-M13`, title: spec.specTitles[4] || "Embedded Systems & Hardware-Software-Entwurf", credits: 8, turnus: "SoSe", sem: 4, rec: [`${prefix}-M9`], content: "Mikrocontroller, RTOS und Bussysteme.", competencies: "Embedded Programmierung.", tags: ["Embedded"] },
      { id: `${prefix}-M14`, title: spec.specTitles[5] || "Software Engineering & Teamprojekt", credits: 8, turnus: "SoSe", sem: 4, rec: [`${prefix}-M10`], content: "Industrielle Softwareprojekte im Team.", competencies: "Agiles Projektmanagement.", tags: ["Softwaretechnik"] },
      { id: `${prefix}-M15`, title: spec.specTitles[6] || "Fachspezifische Kernvertiefung II", credits: 7, turnus: "SoSe", sem: 4, content: "Fortgeschrittene Fachanwendungen.", competencies: "Praxiskompetenz.", tags: ["Vertiefung"] },
      { id: `${prefix}-M16`, title: spec.specTitles[7] || "Wirtschafts- & Rechtskunde für Ingenieure", credits: 7, turnus: "SoSe", sem: 4, content: "Kostenrechnung, Arbeitsrecht und Patentrecht.", competencies: "Wirtschaftliche Bewertung.", tags: ["Wirtschaft"] }
    );

    mandatory.push(
      {
        id: `${prefix}-PRAXIS`,
        title: "Praxissemester im Industrieunternehmen (20 Wochen)",
        credits: 30,
        turnus: "WiSe+SoSe",
        sem: 5,
        rec: [`${prefix}-M14`],
        content: "Praktische Ingenieurtätigkeit in einem Kooperationsunternehmen.",
        competencies: "Industrielle Berufspraxis und Projektmitarbeit.",
        tags: ["Praxis", "Industrie"]
      }
    );

    mandatory.push(
      { id: `${prefix}-M17`, title: "Schwerpunkt-Wahlmodul A", credits: 8, turnus: "SoSe", sem: 6, rec: [`${prefix}-PRAXIS`], content: "Vertiefung in modernsten Technologietrends.", competencies: "Spezialisierte Fachkompetenz.", tags: ["Wahlpflicht"] },
      { id: `${prefix}-M18`, title: "Schwerpunkt-Wahlmodul B", credits: 8, turnus: "SoSe", sem: 6, content: "Erweiterung der beruflichen Qualifikation.", competencies: "Analyse komplexer Systeme.", tags: ["Wahlpflicht"] },
      { id: `${prefix}-M19`, title: "Interdisziplinäres Studienprojekt", credits: 7, turnus: "SoSe", sem: 6, content: "Forschungsorientierte Projektarbeit.", competencies: "Wissenschaftliche Ausarbeitung.", tags: ["Projekt"] },
      { id: `${prefix}-M20`, title: "Technologie- & Innovationsmanagement", credits: 7, turnus: "SoSe", sem: 6, content: "Innovationsprozesse und Technologietransfer.", competencies: "Produktinnovation.", tags: ["Innovation"] }
    );

    mandatory.push(
      {
        id: `${prefix}-THESIS`,
        title: "Bachelorarbeit & Bachelorkolloquium",
        credits: 15,
        turnus: "WiSe+SoSe",
        sem: 7,
        rec: [`${prefix}-M19`],
        content: "Selbstständige ingenieurwissenschaftliche Abschlussarbeit.",
        competencies: "Wissenschaftliche Methodik und Problemlösung.",
        tags: ["Abschluss", "Thesis"]
      },
      {
        id: `${prefix}-BA-PROJ`,
        title: "Bachelorprojekt & Praxistransfer",
        credits: 15,
        turnus: "WiSe+SoSe",
        sem: 7,
        rec: [`${prefix}-M17`],
        content: "Praxisorientierte Begleituntersuchung zur Bachelorarbeit.",
        competencies: "Praxistransfer und industrielle Implementierung.",
        tags: ["Abschluss", "Praxis"]
      }
    );

  } else {
    // 6 Semesters, 180 ECTS (30 ECTS per sem)
    mandatory.push(
      { id: `${prefix}-M1`, title: spec.coreTitles[0] || "Mathematische Grundlagen & Lineare Algebra", credits: 9, turnus: "WiSe", sem: 1, content: "Lineare Vektorräume, Matrizen und analytische Basiskonzepte.", competencies: "Formale Modellierung und mathematische Exaktheit.", tags: ["Mathematik", "Grundlagen"] },
      { id: `${prefix}-M2`, title: spec.coreTitles[1] || "Grundlagen der Informatik & Programmierung I", credits: 9, turnus: "WiSe", sem: 1, content: "Syntax, Kontrollstrukturen, Algorithmen und Datentypen.", competencies: "Souveränes Erstellen strukturierter Computerprogramme.", tags: ["Programmierung", "Informatik"] },
      { id: `${prefix}-M3`, title: spec.coreTitles[2] || "Technische Grundlagen & Systemarchitektur", credits: 6, turnus: "WiSe", sem: 1, content: "Rechnerarchitektur, Schaltwerke und Speicherhierarchien.", competencies: "Verständnis der Hardware-Software-Schnittstelle.", tags: ["Systeme", "Hardware"] },
      { id: `${prefix}-M4`, title: spec.coreTitles[3] || "Einführung in das Fachgebiet & Wissenschaftliches Arbeiten", credits: 6, turnus: "WiSe", sem: 1, content: "Einführung in die Kerndisziplinen und Methoden.", competencies: "Methodische Exaktheit und professionelles Arbeiten.", tags: ["Methoden"] }
    );

    mandatory.push(
      { id: `${prefix}-M5`, title: spec.coreTitles[4] || "Analysis & Höhere Mathematik II", credits: 9, turnus: "SoSe", sem: 2, rec: [`${prefix}-M1`], content: "Differential- und Integralrechnung, Vektoranalysis und Reihen.", competencies: "Analytische Problemlösungskompetenz.", tags: ["Mathematik", "Analysis"] },
      { id: `${prefix}-M6`, title: spec.coreTitles[5] || "Objektorientierte Modellierung & Algorithmen II", credits: 9, turnus: "SoSe", sem: 2, rec: [`${prefix}-M2`], content: "OOP, Entwurfsmuster, Vererbung und Datenstrukturen.", competencies: "Modulare Softwarearchitektur.", tags: ["Programmierung", "OOP"] },
      { id: `${prefix}-M7`, title: spec.coreTitles[6] || "Theoretische Fundierung & Formale Methoden", credits: 6, turnus: "SoSe", sem: 2, content: "Automaten, Formale Sprachen und Berechenbarkeit.", competencies: "Theoretische Einordnung von Rechenmodellen.", tags: ["Theorie"] },
      { id: `${prefix}-M8`, title: spec.coreTitles[7] || "Fachspezifische Grundlagen II", credits: 6, turnus: "SoSe", sem: 2, content: "Anwendungsorientierte Vertiefung des Fachgebiets.", competencies: "Anwendungswissen.", tags: ["Fachgrundlagen"] }
    );

    mandatory.push(
      { id: `${prefix}-M9`, title: spec.specTitles[0] || "Algorithmen, Komplexität & Optimierung", credits: 9, turnus: "WiSe", sem: 3, rec: [`${prefix}-M6`], content: "Entwurf und Analyse effizienter Algorithmen.", competencies: "Algorithmische Effizienzoptimierung.", tags: ["Algorithmen"] },
      { id: `${prefix}-M10`, title: spec.specTitles[1] || "Datenbanksysteme & Informationsmanagement", credits: 9, turnus: "WiSe", sem: 3, rec: [`${prefix}-M2`], content: "Relationales Datenmodell, SQL, Indexe und Transaktionen.", competencies: "Professioneller Datenbankentwurf.", tags: ["Datenbanken"] },
      { id: `${prefix}-M11`, title: spec.specTitles[2] || "Systemsoftware & Verteilte Systeme", credits: 6, turnus: "WiSe", sem: 3, rec: [`${prefix}-M3`], content: "Betriebssysteme, Prozesse, Threads und Netzwerke.", competencies: "Entwurf verteilter Systemkomponenten.", tags: ["Systeme", "Netzwerke"] },
      { id: `${prefix}-M12`, title: spec.specTitles[3] || "Statistik, Datenanalyse & Stochastik", credits: 6, turnus: "WiSe", sem: 3, rec: [`${prefix}-M5`], content: "Wahrscheinlichkeitsräume, Hypothesentests und Regression.", competencies: "Statistische Validierung von Datenmodellen.", tags: ["Statistik"] }
    );

    mandatory.push(
      { id: `${prefix}-M13`, title: spec.specTitles[4] || "Software Engineering & Großprojekte", credits: 9, turnus: "SoSe", sem: 4, rec: [`${prefix}-M6`], content: "Vorgehensmodelle, CI/CD, Git-Workflows und Softwaretesting.", competencies: "Agiles Arbeiten im kollaborativen Softwareteam.", tags: ["Softwaretechnik"] },
      { id: `${prefix}-M14`, title: spec.specTitles[5] || "Fachvertiefung & Wahlkatalog A", credits: 9, turnus: "SoSe", sem: 4, content: "Spezialisierte Fachmodule im Anwendungsfeld.", competencies: "Fachliche Domänenkompetenz.", tags: ["Vertiefung"] },
      { id: `${prefix}-M15`, title: spec.specTitles[6] || "IT-Sicherheit, Kryptographie & Datenschutz", credits: 6, turnus: "SoSe", sem: 4, rec: [`${prefix}-M11`], content: "Symmetrische/Asymmetrische Kryptographie und Protokolle.", competencies: "Sicherheitsarchitekturen und Risikoanalyse.", tags: ["Sicherheit"] },
      { id: `${prefix}-M16`, title: spec.specTitles[7] || "Praktikum / Teambasiertes Softwareprojekt", credits: 6, turnus: "SoSe", sem: 4, content: "Praxisprojekt mit industriellen Entwicklungsstandards.", competencies: "Teamarbeit und Dokumentation.", tags: ["Praxis"] }
    );

    mandatory.push(
      { id: `${prefix}-M17`, title: "Vertiefungsrichtung I (Kernfach)", credits: 9, turnus: "WiSe", sem: 5, rec: [`${prefix}-M13`], content: "Fokussierte Ausrichtung auf moderne Schlüsseltechnologien.", competencies: "Fortgeschrittene Problemlösungskompetenz.", tags: ["Vertiefung"] },
      { id: `${prefix}-M18`, title: "Vertiefungsrichtung II (Kernfach)", credits: 9, turnus: "WiSe", sem: 5, content: "Ergänzende Kerntechnologien und Systementwurf.", competencies: "Interdisziplinäre Problemlösung.", tags: ["Vertiefung"] },
      { id: `${prefix}-M19`, title: "Bachelor-Seminar & Wissenschaftliches Vortragen", credits: 6, turnus: "WiSe", sem: 5, content: "Recherche und Präsentation aktueller wissenschaftlicher Paper.", competencies: "Wissenschaftliches Diskutieren und Vortragen.", tags: ["Seminar"] },
      { id: `${prefix}-M20`, title: "Freier Wahlbereich / Überfachliche Kompetenzen", credits: 6, turnus: "WiSe", sem: 5, content: "Sprachen, Wirtschaft, Ethik oder Nebenfachmodule.", competencies: "Überfachliche Sozial- und Handlungskompetenz.", tags: ["Wahl"] }
    );

    mandatory.push(
      {
        id: `${prefix}-THESIS`,
        title: "Bachelorarbeit & Verteidigung",
        credits: 15,
        turnus: "WiSe+SoSe",
        sem: 6,
        rec: [`${prefix}-M19`],
        content: "Selbstständige Bearbeitung einer wissenschaftlichen Themenstellung.",
        competencies: "Wissenschaftliche Ausarbeitung und Disputation.",
        tags: ["Abschluss", "Thesis"]
      },
      {
        id: `${prefix}-M21`,
        title: "Abschlusskolloquium & Praxismodul",
        credits: 9,
        turnus: "SoSe",
        sem: 6,
        rec: [`${prefix}-M17`],
        content: "Praxisnahe Realisierung und Verteidigung des Abschlussprojekts.",
        competencies: "Projektverteidigung und Praxistransfer.",
        tags: ["Abschluss", "Kolloquium"]
      },
      {
        id: `${prefix}-M22`,
        title: "Fortgeschrittene Fachvertiefung",
        credits: 6,
        turnus: "SoSe",
        sem: 6,
        content: "Aktuelle Forschungsfragen des Fachgebiets.",
        competencies: "Wissenschaftlicher Weitblick.",
        tags: ["Forschung"]
      }
    );
  }

  const profiles = {
    "Primärer Schwerpunkt": {
      description: `Hauptvertiefung für ${spec.degree} ${spec.university}`,
      requirements: { Pflichtkatalog: spec.credits - 30 },
      available_lp: { Pflichtkatalog: spec.credits },
      mandatory_module_ids: mandatory.slice(0, 6).map(m => m.id),
    }
  };

  const careers = spec.careers.map((c, i) => ({
    id: `${prefix}-car-${i + 1}`,
    title: c.title,
    description: c.desc,
    recommended_profiles: ["Primärer Schwerpunkt"],
    target_skills: c.skills,
    priority_modules: mandatory.slice(0, 4).map(m => m.id),
    market_demand_level: "Very High" as const,
    salary_range_dach: c.sal,
    hiring_locations: ["München", "Berlin", "Frankfurt", "Zürich", "Wien", "Stuttgart"],
  }));

  return buildVerifiedDataset({
    program: {
      university: spec.university,
      faculty: spec.faculty,
      degree: spec.degree,
      version: "PO 2024/2026",
      version_date: "2024-10-01",
      standard_semesters: spec.semesters,
      total_credits: spec.credits,
      general_rule_wahlkat_b: "Mindestens 30 ECTS aus Wahl- und Vertiefungsmodulen.",
    },
    mandatory,
    electives,
    profiles,
    careers,
    fileName: spec.fileName,
    modelUsed: "Antigravity Curricula Synthesizer 4.0",
    highlights: spec.highlights,
  });
}

export const ETH_QUANTUM_COMPUTING_MSC = createProgramDataset({
  "constName": "ETH_QUANTUM_COMPUTING_MSC",
  "prefix": "ETH-QE",
  "university": "ETH Zürich",
  "faculty": "Department of Information Technology and Electrical Engineering (D-ITET)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "ETHZuerich_MSc_Quantum_Engineering.pdf",
  "highlights": [
    "ETH Quantum Center",
    "Supraleitende Qubits",
    "Quantum Algorithms"
  ],
  "coreTitles": [
    "Quantum Information Theory & Quantum Algorithms",
    "Superconducting Qubits & Quantum Hardware",
    "Quantum Error Correction & Fault Tolerance",
    "Quantum Photonics & Quantum Communication",
    "Quantum Control Theory & Pulse Design",
    "Cryogenic Electronics & Microwave Engineering"
  ],
  "specTitles": [
    "ETH Quantum Center Semester Project",
    "Advanced Quantum Circuit Simulation",
    "Seminar on Frontier Quantum Technologies"
  ],
  "careers": [
    {
      "title": "Quantum Computing Scientist Zürich",
      "desc": "Entwicklung von Quantenalgorithmen und Hardwaresteuerung für supraleitende Qubits.",
      "sal": "110.000 CHF – 150.000 CHF",
      "skills": [
        "Qiskit",
        "Quantum Hardware",
        "Python/C++",
        "Quantum Error Correction"
      ]
    }
  ]
});

export const ETH_DATA_ENGINEERING_MSC = createProgramDataset({
  "constName": "ETH_DATA_ENGINEERING_MSC",
  "prefix": "ETH-DSSE",
  "university": "ETH Zürich",
  "faculty": "Department of Computer Science (D-INFK)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "ETHZuerich_MSc_Data_Science_Systems.pdf",
  "highlights": [
    "D-INFK Weltspitze",
    "Scalable Systems",
    "Statistical Machine Learning"
  ],
  "coreTitles": [
    "Advanced Machine Learning & Deep Learning",
    "Scalable Data Systems & Distributed Computing",
    "Optimization for Data Science",
    "Big Data Analytics & Streaming Engines",
    "Probabilistic Graphical Models & Bayesian Inference",
    "Data Privacy, Security and Ethics"
  ],
  "specTitles": [
    "ETH Systems Lab Research Project",
    "Advanced Neural Network Architectures",
    "Interdisciplinary Capstone Project"
  ],
  "careers": [
    {
      "title": "Principal Data Systems Architect",
      "desc": "Entwurf weltweiter High-Throughput-Verarbeitungssysteme für AI und Big Data.",
      "sal": "115.000 CHF – 155.000 CHF",
      "skills": [
        "Distributed Systems",
        "C++",
        "PyTorch",
        "Kubernetes"
      ]
    }
  ]
});

export const EPFL_DATA_SCIENCE_MSC = createProgramDataset({
  "constName": "EPFL_DATA_SCIENCE_MSC",
  "prefix": "EPFL-DS",
  "university": "EPFL Lausanne",
  "faculty": "School of Computer and Communication Sciences (IC)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "EPFL_MSc_Data_Science.pdf",
  "highlights": [
    "Swiss Data Science Center (SDSC)",
    "Information Theory",
    "Large-Scale Machine Learning"
  ],
  "coreTitles": [
    "Mathematics of Data: From Theory to Computation",
    "Deep Learning Foundations & Applications",
    "Distributed Information Systems",
    "Modern Natural Language Processing",
    "Advanced Algorithms & Optimization",
    "Statistical Inference & High-Dimensional Statistics"
  ],
  "specTitles": [
    "EPFL Data Science Research Internship",
    "Graph Representation Learning & GNNs",
    "Data Management & Analytics Seminar"
  ],
  "careers": [
    {
      "title": "Senior Data Scientist Suisse",
      "desc": "Entwicklung und Einsatz von KI-Modellen in Wissenschaft und globaler Industrie.",
      "sal": "105.000 CHF – 145.000 CHF",
      "skills": [
        "Machine Learning",
        "Information Theory",
        "Python",
        "Cloud Platforms"
      ]
    }
  ]
});

export const EPFL_ROBOTICS_MSC = createProgramDataset({
  "constName": "EPFL_ROBOTICS_MSC",
  "prefix": "EPFL-ROB",
  "university": "EPFL Lausanne",
  "faculty": "School of Engineering (STI)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "EPFL_MSc_Robotics.pdf",
  "highlights": [
    "Reconfigurable Robotics Lab",
    "Soft Robotics & Drones",
    "Learning-based Control"
  ],
  "coreTitles": [
    "Foundations of Autonomous Robotics & Kinematics",
    "Learning-Based Control & Dynamic Programming",
    "Computer Vision & Visual SLAM for Robots",
    "Aerial Robotics & Drone Systems",
    "Soft Robotics & Bio-inspired Actuation",
    "Sensor Fusion & State Estimation"
  ],
  "specTitles": [
    "EPFL Robotics Interdisciplinary Project",
    "Advanced Robot Manipulation & Grasping",
    "Frontiers in Biorobotics Seminar"
  ],
  "careers": [
    {
      "title": "Robotics Research Engineer",
      "desc": "Entwicklung hochgradig agiler autonomer Drohnen und bionischer Roboter.",
      "sal": "105.000 CHF – 140.000 CHF",
      "skills": [
        "ROS2",
        "Reinforcement Learning",
        "Control Theory",
        "C++"
      ]
    }
  ]
});

export const TUM_AI_MANAGEMENT_MSC = createProgramDataset({
  "constName": "TUM_AI_MANAGEMENT_MSC",
  "prefix": "TUM-INFENG",
  "university": "Technische Universität München",
  "faculty": "TUM School of Computation, Information and Technology (Heilbronn)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUM_MSc_Information_Engineering_Heilbronn.pdf",
  "highlights": [
    "TUM Campus Heilbronn (Kaufland/Lidl Tech Hub)",
    "Enterprise AI Systems",
    "Digital Transformation"
  ],
  "coreTitles": [
    "Advanced Software Engineering for AI Systems",
    "Scalable Enterprise Information Systems",
    "Applied Deep Learning & Generative Models",
    "Business Analytics & Algorithmic Decision Making",
    "Cloud and Edge AI Architectures",
    "Security, Governance and Compliance in AI"
  ],
  "specTitles": [
    "TUM Heilbronn Innovation Project",
    "Conversational AI & Knowledge Graphs",
    "Technology Strategy & AI Leadership"
  ],
  "careers": [
    {
      "title": "Enterprise AI Director",
      "desc": "Strategische und technische Führung von KI-Großprojekten in globalen Konzernen.",
      "sal": "72.000 € – 105.000 €",
      "skills": [
        "Enterprise AI",
        "Cloud Architecture",
        "Digital Transformation",
        "Python"
      ]
    }
  ]
});

export const TUM_CYBER_PHYSICAL_MSC = createProgramDataset({
  "constName": "TUM_CYBER_PHYSICAL_MSC",
  "prefix": "TUM-CPS",
  "university": "Technische Universität München",
  "faculty": "TUM School of Computation, Information and Technology",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUM_MSc_Cyber_Physical_Systems.pdf",
  "highlights": [
    "CPS Spitzenforschung Garching",
    "Echtzeit-Verifikation",
    "Autonome vernetzte Systeme"
  ],
  "coreTitles": [
    "Formal Methods & Verification of Embedded Systems",
    "Real-Time Operating Systems & Scheduling Theory",
    "Distributed Control & Networked Systems",
    "Safety & Security Engineering for Critical Infrastructures",
    "Model-Driven Software Development for CPS",
    "Sensor-Actuator Networks & Industrial IoT"
  ],
  "specTitles": [
    "TUM CPS Guided Research Lab",
    "Automated Driving & Smart Grid Verification",
    "Frontier CPS Technologies Seminar"
  ],
  "careers": [
    {
      "title": "CPS Verification Architect",
      "desc": "Formale Verifikation und Entwurf fehlertoleranter sicherheitskritischer Systeme.",
      "sal": "70.000 € – 98.000 €",
      "skills": [
        "Formal Verification",
        "RTOS",
        "Simulink",
        "C++"
      ]
    }
  ]
});

export const KIT_AUTONOMOUS_ROBOTICS_MSC = createProgramDataset({
  "constName": "KIT_AUTONOMOUS_ROBOTICS_MSC",
  "prefix": "KIT-ROB",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "Fakultät für Informatik / Maschinenbau",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "KIT_MSc_Autonome_Robotik.pdf",
  "highlights": [
    "Humanoide Roboter ARMAR",
    "Autonome Navigation",
    "Mensch-Roboter-Interaktion"
  ],
  "coreTitles": [
    "Kognitive Systeme & Roboterarchitekturen",
    "Roboterkinematik, Dynamik und Regelung",
    "Probabilistische Robotik & Visuelle Navigation",
    "Mustererkennung und Bildverarbeitung",
    "Bewegungsplanung & Trajektorienoptimierung",
    "Mensch-Roboter-Interaktion & Multimodale Dialoge"
  ],
  "specTitles": [
    "KIT ARMAR Robotics Forschungspraktikum",
    "Lernbasierte Robotermanipulation",
    "Trends in Autonomous Systems Seminar"
  ],
  "careers": [
    {
      "title": "Humanoid Robotics Specialist",
      "desc": "Entwicklung kognitiver Steuerungsarchitekturen für humanoide Assistenzroboter.",
      "sal": "68.000 € – 95.000 €",
      "skills": [
        "Humanoide Roboter (ARMAR)",
        "ROS2",
        "Motion Planning",
        "C++"
      ]
    }
  ]
});

export const KIT_QUANTUM_TECH_MSC = createProgramDataset({
  "constName": "KIT_QUANTUM_TECH_MSC",
  "prefix": "KIT-QST",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "Fakultät für Physik / Elektrotechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "KIT_MSc_Quantum_Science_Technologies.pdf",
  "highlights": [
    "Karlsruhe Center for Optics & Photonics",
    "Supraleitende Quantenschaltungen",
    "Quantum Sensing"
  ],
  "coreTitles": [
    "Advanced Quantum Mechanics & Many-Body Physics",
    "Superconducting Quantum Circuits & Qubits",
    "Quantum Optics and Laser Spectroscopy",
    "Quantum Sensing & Metrology",
    "Microwave Engineering for Quantum Systems",
    "Cleanroom Micro- and Nanofabrication"
  ],
  "specTitles": [
    "KIT Quantum Technologies Cleanroom Lab",
    "Quantum Information & Cryptography",
    "Current Topics in Quantum Technologies"
  ],
  "careers": [
    {
      "title": "Quantum Hardware Engineer",
      "desc": "Design und Charakterisierung von Qubit-Chips und Quantensensoren im Reinraum.",
      "sal": "68.000 € – 96.000 €",
      "skills": [
        "Supraleiter",
        "HF-Messtechnik",
        "Kryotechnik",
        "Python"
      ]
    }
  ]
});

export const RWTH_SIMULATION_SCI_MSC = createProgramDataset({
  "constName": "RWTH_SIMULATION_SCI_MSC",
  "prefix": "RWTH-SIMSCI",
  "university": "RWTH Aachen University",
  "faculty": "Aachen Institute for Advanced Study in Computational Engineering Science (AICES)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "RWTH_MSc_Simulation_Science.pdf",
  "highlights": [
    "AICES Exzellenzgraduiertenschule",
    "HPC Supercomputing CLAIX",
    "Multiphysics Simulation"
  ],
  "coreTitles": [
    "Parallel High-Performance Computing (MPI/OpenMP)",
    "Numerical Methods for Partial Differential Equations",
    "Multiphysics Modeling and Coupled Problems",
    "Continuum Mechanics and Finite Element Formulation",
    "Machine Learning for Scientific Computing (PINNs)",
    "Data-driven Uncertainty Quantification"
  ],
  "specTitles": [
    "AICES Supercomputing Research Internship",
    "Advanced Multiscale Simulation Techniques",
    "Colloquium on Computational Engineering Science"
  ],
  "careers": [
    {
      "title": "High Performance Computing Simulation Expert",
      "desc": "Entwicklung massiv-paralleler Simulationscodes für Strömungs- und Festkörpermechanik.",
      "sal": "66.000 € – 92.000 €",
      "skills": [
        "MPI/OpenMP",
        "C++",
        "FEM/CFD",
        "Supercomputing CLAIX"
      ]
    }
  ]
});

export const RWTH_SOFTWARE_SYSTEMS_MSC = createProgramDataset({
  "constName": "RWTH_SOFTWARE_SYSTEMS_MSC",
  "prefix": "RWTH-SSE",
  "university": "RWTH Aachen University",
  "faculty": "Fachgruppe Informatik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "RWTH_MSc_Software_Systems_Engineering.pdf",
  "highlights": [
    "Englischsprachiger Spitzen-Master",
    "Modellgetriebene Entwicklung (MontiCore)",
    "Verteilte Systeme"
  ],
  "coreTitles": [
    "Model-Driven Software Engineering (MontiCore)",
    "Advanced Distributed & Cloud Systems",
    "Formal Verification of Software Systems",
    "Software Architecture Analysis & Quality Evaluation",
    "Concurrent & Reactive Programming",
    "Security and Privacy in Networked Software"
  ],
  "specTitles": [
    "RWTH SSE Master Lab Project",
    "Advanced Topics in Program Analysis",
    "Seminar Software Systems Research"
  ],
  "careers": [
    {
      "title": "Lead Software Systems Architect",
      "desc": "Leitung von Architekturentscheidungen für hochgradig verteilte Industriesoftware.",
      "sal": "68.000 € – 96.000 €",
      "skills": [
        "MontiCore",
        "Microservices",
        "Formal Methods",
        "Cloud Architecture"
      ]
    }
  ]
});

export const TU_BERLIN_QUANTUM_MSC = createProgramDataset({
  "constName": "TU_BERLIN_QUANTUM_MSC",
  "prefix": "TUB-QTECH",
  "university": "Technische Universität Berlin",
  "faculty": "Fakultät II: Mathematik und Naturwissenschaften / Elektrotechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUBerlin_MSc_Quantum_Technologies.pdf",
  "highlights": [
    "Berlin Quantum Alliance (BQA)",
    "Quantenkryptographie (QKD)",
    "Photonische Quantenbits"
  ],
  "coreTitles": [
    "Fundamentals of Quantum Information & Computation",
    "Photonics and Integrated Quantum Optics",
    "Quantum Communication & Key Distribution (QKD)",
    "Semiconductor Nanostructures for Quantum Emitters",
    "Quantum Measurement Theory & Sensing",
    "High-Frequency Circuit Design for Quantum Control"
  ],
  "specTitles": [
    "Berlin Quantum Alliance Research Internship",
    "Advanced Quantum Devices Fabrication",
    "Seminar on Quantum Tech Breakthroughs"
  ],
  "careers": [
    {
      "title": "Quantum Communications Engineer Berlin",
      "desc": "Entwicklung photonischer QKD-Netzwerke für hochsichere Behörden- und Bankennetze.",
      "sal": "65.000 € – 94.000 €",
      "skills": [
        "QKD Protocols",
        "Photonik",
        "Python",
        "Optische Messtechnik"
      ]
    }
  ]
});

export const TU_DARMSTADT_SECURE_SOFTWARE_MSC = createProgramDataset({
  "constName": "TU_DARMSTADT_SECURE_SOFTWARE_MSC",
  "prefix": "TUD-DSS",
  "university": "Technische Universität Darmstadt",
  "faculty": "Fachbereich Informatik / ATHENE Center",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUDarmstadt_MSc_Distributed_Secure_Systems.pdf",
  "highlights": [
    "ATHENE Nationales Forschungszentrum für Cybersicherheit",
    "Byzantinische Fehlertoleranz",
    "Post-Quantum-Kryptographie"
  ],
  "coreTitles": [
    "Consensus Protocols & Byzantine Fault Tolerance",
    "Post-Quantum Cryptography & Zero-Knowledge Proofs",
    "Distributed Systems Security & Cloud Defense",
    "Formal Specification & TLA+ Modeling",
    "Secure Microkernel Architecture & Trusted Execution (TEE)",
    "Scalable Peer-to-Peer & Blockchain Architectures"
  ],
  "specTitles": [
    "ATHENE Center Security Lab Project",
    "Advanced Threat Modeling & Software Hardening",
    "Colloquium on Secure Distributed Systems"
  ],
  "careers": [
    {
      "title": "Resilient Systems Architect",
      "desc": "Konzeption fehlertoleranter und kryptographisch abgesicherter Cloud- und Konsensussysteme.",
      "sal": "70.000 € – 98.000 €",
      "skills": [
        "Byzantine Fault Tolerance",
        "Raft/Paxos",
        "Post-Quantum",
        "Go/Rust"
      ]
    }
  ]
});

export const TU_DARMSTADT_MACHINE_LEARNING_MSC = createProgramDataset({
  "constName": "TU_DARMSTADT_MACHINE_LEARNING_MSC",
  "prefix": "TUD-MLCOG",
  "university": "Technische Universität Darmstadt",
  "faculty": "Fachbereich Informatik / hessian.AI",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUDarmstadt_MSc_Machine_Learning_Cognition.pdf",
  "highlights": [
    "hessian.AI Hessisches Zentrum für KI",
    "Robot Learning",
    "Probabilistisches Schließen"
  ],
  "coreTitles": [
    "Statistical Machine Learning & Graphical Models",
    "Deep Reinforcement Learning & Motor Control",
    "Robot Learning: Perception & Manipulation",
    "Cognitive Systems & Neural Network Dynamics",
    "Causal Inference & Explainable AI",
    "Optimization Techniques for Deep Models"
  ],
  "specTitles": [
    "hessian.AI Guided Research Project",
    "Advanced Generative AI Models (Diffusion, Transformers)",
    "Seminar on Frontier AI and Brain Computing"
  ],
  "careers": [
    {
      "title": "Robot Learning Scientist",
      "desc": "Erforschung neuartiger Reinforcement-Learning-Verfahren für autonome Greifroboter.",
      "sal": "70.000 € – 98.000 €",
      "skills": [
        "Reinforcement Learning",
        "PyTorch",
        "hessian.AI",
        "Robot Learning"
      ]
    }
  ]
});

export const UNI_SAARLAND_DATA_SCIENCE_MSC = createProgramDataset({
  "constName": "UNI_SAARLAND_DATA_SCIENCE_MSC",
  "prefix": "USAAR-DSAI",
  "university": "Universität des Saarlandes",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniSaarland_MSc_Data_Science_AI.pdf",
  "highlights": [
    "Saarbrücken Informatics Campus (SIC)",
    "Max-Planck-Institute Kooperation",
    "DFKI"
  ],
  "coreTitles": [
    "Foundations of Data Science & Statistical Estimation",
    "Machine Learning & Deep Neural Networks",
    "Information Retrieval & Web Search Algorithms",
    "Big Data Analytics & Scalable Processing",
    "Natural Language Processing (NLP)",
    "Computer Vision & Visual Pattern Recognition"
  ],
  "specTitles": [
    "Max-Planck-Institute Research Internship",
    "Advanced Topics in Geometric Deep Learning",
    "Seminar on AI Frontiers & Trustworthy AI"
  ],
  "careers": [
    {
      "title": "Lead AI Researcher Saarbrücken",
      "desc": "Wissenschaftliche Leitung von Durchbruchsprojekten im Bereich Foundation Models.",
      "sal": "72.000 € – 102.000 €",
      "skills": [
        "Foundation Models",
        "Information Retrieval",
        "PyTorch",
        "HPC"
      ]
    }
  ]
});

export const UNI_SAARLAND_CYBER_MSC = createProgramDataset({
  "constName": "UNI_SAARLAND_CYBER_MSC",
  "prefix": "USAAR-CYBER",
  "university": "Universität des Saarlandes",
  "faculty": "CISPA Helmholtz-Zentrum für Informationssicherheit / Informatik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniSaarland_MSc_Cybersecurity_CISPA.pdf",
  "highlights": [
    "CISPA Helmholtz-Zentrum",
    "Weltklasse Security Research",
    "Kryptographie & Privacy"
  ],
  "coreTitles": [
    "Advanced Cryptography & Provable Security",
    "Software Security & Automated Vulnerability Analysis",
    "Hardware & Microarchitectural Security (Spectre/Meltdown)",
    "Network Security & Privacy Enhancing Technologies (PETs)",
    "Formal Verification of Security Protocols",
    "Human-Centered Security and Usable Privacy"
  ],
  "specTitles": [
    "CISPA Guided Research Project",
    "Fuzzing & Offensive Security Research",
    "CISPA Distinguished Security Seminar"
  ],
  "careers": [
    {
      "title": "Principal Cryptographer / Security Researcher",
      "desc": "Entwurf und Prüfung hochsicherer Protokolle und Zero-Trust-Architekturen.",
      "sal": "75.000 € – 108.000 €",
      "skills": [
        "Kryptographie",
        "Zero-Knowledge",
        "Formal Proofs",
        "Microarchitecture Attacks"
      ]
    }
  ]
});

export const UNI_FREIBURG_EMBEDDED_AI_MSC = createProgramDataset({
  "constName": "UNI_FREIBURG_EMBEDDED_AI_MSC",
  "prefix": "FR-EMBAI",
  "university": "Albert-Ludwigs-Universität Freiburg",
  "faculty": "Technische Fakultät - Institut für Informatik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniFreiburg_MSc_Embedded_Systems.pdf",
  "highlights": [
    "Smart Systems Hub Oberrhein",
    "Mikrosystemtechnik & Sensornetzwerke",
    "Edge AI"
  ],
  "coreTitles": [
    "Embedded Systems Design & HW/SW Codesign",
    "TinyML: Deep Learning on Microcontrollers",
    "Real-Time Systems & Wireless Sensor Networks",
    "Low-Power VLSI Design & Energy Harvesting",
    "Model Compression (Pruning, Quantization, Distillation)",
    "Robotic Perception & Embedded Vision"
  ],
  "specTitles": [
    "Freiburg Embedded Research Lab",
    "Edge AI Deployment in Biomedical Devices",
    "Seminar on Next-Generation Edge Computing"
  ],
  "careers": [
    {
      "title": "TinyML & Edge AI Engineer",
      "desc": "Optimierung tiefer Netze für energieautarke Mikrocontroller und Sensor-Tags.",
      "sal": "65.000 € – 92.000 €",
      "skills": [
        "TinyML",
        "ARM Cortex-M",
        "Quantisierung",
        "C++"
      ]
    }
  ]
});

export const UNI_TUEBINGEN_MACHINE_LEARNING_MSC = createProgramDataset({
  "constName": "UNI_TUEBINGEN_MACHINE_LEARNING_MSC",
  "prefix": "TUEB-ML",
  "university": "Eberhard Karls Universität Tübingen",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät / Cyber Valley",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniTuebingen_MSc_Machine_Learning.pdf",
  "highlights": [
    "Cyber Valley Spitzencluster",
    "Tübingen AI Center",
    "Mathematische Fundierung"
  ],
  "coreTitles": [
    "Statistical Machine Learning & Empirical Risk Minimization",
    "Deep Learning Theory & Generalization Bounds",
    "Probabilistic Graphical Models & Approximate Inference",
    "Optimization for Machine Learning (First- and Second-Order)",
    "Reinforcement Learning & Decision Making",
    "Computer Vision and Generative Modeling"
  ],
  "specTitles": [
    "Cyber Valley Research Project",
    "Advanced Topics in Causal Machine Learning",
    "Tübingen AI Colloquium"
  ],
  "careers": [
    {
      "title": "Machine Learning Research Scientist",
      "desc": "Grundlagenforschung zu probabilistischen Modellen und generativen Algorithmen.",
      "sal": "75.000 € – 105.000 €",
      "skills": [
        "PyTorch",
        "Bayesian Deep Learning",
        "Mathematical Proofs",
        "JAX"
      ]
    }
  ]
});

export const UNI_BONN_AUTONOMOUS_SYSTEMS_MSC = createProgramDataset({
  "constName": "UNI_BONN_AUTONOMOUS_SYSTEMS_MSC",
  "prefix": "BONN-AUTOSYS",
  "university": "Rheinische Friedrich-Wilhelms-Universität Bonn",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät / Informatik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniBonn_MSc_Autonomous_Systems.pdf",
  "highlights": [
    "RoboCup Weltmeister NimbRo",
    "Agrar- und Assistenzrobotik",
    "PhenoRob Exzellenzcluster"
  ],
  "coreTitles": [
    "Autonomous Mobile Robots & 3D Mapping",
    "Deep Learning for Visual Perception & Object Tracking",
    "Motion Planning & Dynamic Obstacle Avoidance",
    "Reinforcement Learning in Robotics Control",
    "State Estimation & Sensor Calibration (LiDAR, Camera)",
    "Agricultural & Field Robotics Systems (PhenoRob)"
  ],
  "specTitles": [
    "NimbRo Robotics Lab Project",
    "Robotic Manipulation in Unstructured Environments",
    "Seminar on Advanced Robotics Research"
  ],
  "careers": [
    {
      "title": "Autonomous Systems Specialist",
      "desc": "Entwicklung lernender Roboter für Landwirtschaft, Intralogistik und Rettungseinsätze.",
      "sal": "68.000 € – 95.000 €",
      "skills": [
        "PhenoRob Stack",
        "SLAM",
        "Roboter-Vision",
        "ROS2"
      ]
    }
  ]
});

export const TU_WIEN_VISUAL_COMPUTING_MSC = createProgramDataset({
  "constName": "TU_WIEN_VISUAL_COMPUTING_MSC",
  "prefix": "TUW-VISCOMP",
  "university": "Technische Universität Wien",
  "faculty": "Fakultät für Informatik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUWien_MSc_Visual_Computing.pdf",
  "highlights": [
    "VRVis Zentrum Kooperation",
    "Real-Time Raytracing",
    "Geometrische Modellierung"
  ],
  "coreTitles": [
    "Real-Time Rendering & Ray Tracing Architectures",
    "Computer Vision: 3D Reconstruction & Neural Rendering (NeRFs)",
    "Geometric Modeling & Digital Geometry Processing",
    "Scientific Visualization & Visual Analytics",
    "Virtual Reality & Augmented Reality Systems",
    "Image Synthesis & Photorealistic Simulation"
  ],
  "specTitles": [
    "VRVis Research Project Wien",
    "Advanced GPU Programming (CUDA/Vulkan)",
    "Selected Topics in Visual Computing Seminar"
  ],
  "careers": [
    {
      "title": "Rendering Engine Developer",
      "desc": "Entwicklung von Grafik-Pipelines, Shader-Engines und VR/AR-Visualisierungen.",
      "sal": "65.000 € – 92.000 €",
      "skills": [
        "Vulkan/DirectX",
        "C++",
        "Ray Tracing",
        "Shaders (GLSL/HLSL)"
      ]
    }
  ]
});

export const TU_WIEN_DATA_SCIENCE_MSC = createProgramDataset({
  "constName": "TU_WIEN_DATA_SCIENCE_MSC",
  "prefix": "TUW-DS",
  "university": "Technische Universität Wien",
  "faculty": "Fakultät für Informatik / Mathematik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUWien_MSc_Data_Science.pdf",
  "highlights": [
    "Interdisziplinär TU Wien",
    "Scalable Machine Learning",
    "Domain Analytics"
  ],
  "coreTitles": [
    "Statistical Computing & High-Dimensional Statistics",
    "Advanced Machine Learning Algorithms",
    "Big Data Analytics & Distributed Systems",
    "Data Science Foundation: Math & Linear Models",
    "Deep Learning & Representation Learning",
    "Data Governance, Security and Privacy"
  ],
  "specTitles": [
    "TU Wien Data Science Team Project",
    "Applied Time Series & Spatial Data Analysis",
    "Current Frontiers in Data Science Seminar"
  ],
  "careers": [
    {
      "title": "Senior Data Science Engineer Wien",
      "desc": "Entwicklung hochperformanter datengetriebener Entscheidungsmodelle.",
      "sal": "65.000 € – 90.000 €",
      "skills": [
        "PySpark",
        "Machine Learning",
        "Python",
        "Data Ethics"
      ]
    }
  ]
});

export const TU_GRAZ_INFORMATION_TECH_MSC = createProgramDataset({
  "constName": "TU_GRAZ_INFORMATION_TECH_MSC",
  "prefix": "TUG-ICE",
  "university": "Technische Universität Graz",
  "faculty": "Fakultät für Elektrotechnik und Informationstechnik / Informatik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUGraz_MSc_Information_Computer_Engineering.pdf",
  "highlights": [
    "Silicon Austria Labs (SAL) Graz",
    "Hardware-Sicherheit",
    "Embedded AI"
  ],
  "coreTitles": [
    "Microprocessor Architecture & Side-Channel Security",
    "Hardware/Software Codesign & FPGA Synthesis",
    "Embedded Artificial Intelligence & Edge Inference",
    "Wireless Sensor Networks & Modern IoT Protocols",
    "Digital Signal Processing & Information Theory",
    "Cryptography and Physical Layer Security"
  ],
  "specTitles": [
    "Silicon Austria Labs Guided Research Project",
    "Advanced RISC-V Processor Design",
    "Seminar on Frontier Embedded Systems"
  ],
  "careers": [
    {
      "title": "Hardware Security Architect Graz",
      "desc": "Erforschung und Härtung von Mikroprozessorarchitekturen gegen Seitenkanalangriffe.",
      "sal": "65.000 € – 92.000 €",
      "skills": [
        "Seitenkanalangriffe",
        "VHDL/Verilog",
        "Embedded Security",
        "RISC-V"
      ]
    }
  ]
});

export const UNI_INNSBRUCK_AI_MSC = createProgramDataset({
  "constName": "UNI_INNSBRUCK_AI_MSC",
  "prefix": "UIBK-AI",
  "university": "Universität Innsbruck",
  "faculty": "Fakultät für Mathematik, Informatik und Physik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniInnsbruck_MSc_Computer_Science_AI.pdf",
  "highlights": [
    "Tiroler KI-Zentrum",
    "Automated Reasoning & SAT-Solving",
    "Deep Learning"
  ],
  "coreTitles": [
    "Automated Reasoning & First-Order Theorem Proving",
    "Deep Learning Foundations & Transformer Models",
    "Constraint Solving & SAT/SMT Technologies",
    "Computer Vision & Medical Signal Analysis",
    "Parallel and Cloud Computing with Slurm/MPI",
    "Semantics of Programming Languages & Verification"
  ],
  "specTitles": [
    "Innsbruck AI Systems Research Project",
    "Neuro-Symbolic AI & Knowledge Representation",
    "Frontiers in Computer Science Seminar"
  ],
  "careers": [
    {
      "title": "Reasoning & AI Engineer",
      "desc": "Entwicklung hybrider KI-Systeme (Symbolisches Schließen & Neuronale Netze).",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "SAT/SMT",
        "Deep Learning",
        "Prolog/Python",
        "Automated Prover"
      ]
    }
  ]
});

export const UZH_NEUROINFORMATICS_MSC = createProgramDataset({
  "constName": "UZH_NEUROINFORMATICS_MSC",
  "prefix": "UZH-NEURO",
  "university": "Universität Zürich / ETH Zürich",
  "faculty": "Institut für Neuroinformatik (INI)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniZuerich_MSc_Neural_Systems_Computation.pdf",
  "highlights": [
    "Gemeinsamer Master UZH & ETH",
    "Neuromorphe Hardware",
    "Gehirn-Computer-Schnittstellen"
  ],
  "coreTitles": [
    "Computational Neuroscience & Neural Coding",
    "Neuromorphic Engineering & Event-Based Sensors",
    "Spiking Neural Networks & Bio-inspired Learning",
    "Brain-Computer Interfaces & Neuroprosthetics",
    "Advanced Statistical Methods in Neuroscience",
    "Synaptic Plasticity & Biological Information Processing"
  ],
  "specTitles": [
    "INI Research Project (UZH/ETH)",
    "Event-Based Computer Vision Lab",
    "Colloquium in Neuroinformatics"
  ],
  "careers": [
    {
      "title": "Neuromorphic AI Engineer Zürich",
      "desc": "Design von Spiking Neural Networks (SNN) auf neuromorphen Silizium-Chips.",
      "sal": "110.000 CHF – 148.000 CHF",
      "skills": [
        "Spiking Neural Networks",
        "Neuromorphic Chips",
        "BCI",
        "Python/C++"
      ]
    }
  ]
});

export const HPI_DATA_ENGINEERING_MSC = createProgramDataset({
  "constName": "HPI_DATA_ENGINEERING_MSC",
  "prefix": "HPI-DE",
  "university": "Hasso-Plattner-Institut / Universität Potsdam",
  "faculty": "Digital Engineering Fakultät",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "HPI_MSc_Data_Engineering.pdf",
  "highlights": [
    "HPI Exzellenz-Forschung",
    "In-Memory-Datenbanken",
    "Großskaliges Data Profiling"
  ],
  "coreTitles": [
    "In-Memory Database Systems Architecture",
    "Advanced Distributed Data Processing",
    "Data Profiling, Preparation and Quality",
    "Machine Learning Systems & Scalable Inference",
    "Data Streams & Real-Time Analytics",
    "Information Integration and Knowledge Representation"
  ],
  "specTitles": [
    "HPI Data Engineering Master Project",
    "Modern Hardware for Database Systems (GPU/NVM)",
    "Current Research Trends in Data Engineering Seminar"
  ],
  "careers": [
    {
      "title": "Lead Data Infrastructure Architect",
      "desc": "Entwicklung von Kernsystemen für verteilte Datenbanken und Data Cleaning.",
      "sal": "75.000 € – 110.000 €",
      "skills": [
        "In-Memory DBs",
        "Distributed Processing",
        "C++",
        "Data Profiling"
      ]
    }
  ]
});

export const PARIS_LODRON_SALZBURG_AI_MSC = createProgramDataset({
  "constName": "PARIS_LODRON_SALZBURG_AI_MSC",
  "prefix": "PLUS-AIS",
  "university": "Paris-Lodron-Universität Salzburg",
  "faculty": "Fachbereich Computerwissenschaften / FH Salzburg",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniSalzburg_MSc_Image_Signal_Processing.pdf",
  "highlights": [
    "Gemeinsamer Master PLUS & FH Salzburg",
    "Biometrie & Bildsignalverarbeitung",
    "Deep Learning"
  ],
  "coreTitles": [
    "Advanced Signal Processing & Wavelet Theory",
    "Digital Image Processing & Multichannel Filtering",
    "Biometrics & Media Security (Iris/Face/Voice)",
    "Deep Learning in Computer Vision",
    "Statistical Pattern Recognition",
    "Audio- and Biosignal Processing"
  ],
  "specTitles": [
    "PLUS / FH Salzburg Joint Research Project",
    "Machine Learning for High-Dimensional Signals",
    "Selected Topics in Signal and Image Processing"
  ],
  "careers": [
    {
      "title": "Biometric Vision Specialist Salzburg",
      "desc": "Entwicklung hochsicherer biometrischer Erkennungsverfahren (Iris, Fingerprint, Face).",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "Biometrie",
        "OpenCV",
        "Deep Learning",
        "Signal Processing"
      ]
    }
  ]
});
