// Auto-generated Dataset: specialized_masters_expansion_programs.ts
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
    // Sem 1: 3 modules x 10 ECTS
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

    // Sem 2: 3 modules x 10 ECTS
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

    // Sem 3: 3 modules x 10 ECTS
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

    // Sem 4: Master Thesis (30 ECTS)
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
    // Sem 1: 4 modules
    mandatory.push(
      { id: `${prefix}-M1`, title: spec.coreTitles[0] || "Mathematik für Ingenieure I", credits: 8, turnus: "WiSe", sem: 1, content: "Lineare Algebra und Analysis I.", competencies: "Mathematische Basiskompetenz.", tags: ["Mathematik"] },
      { id: `${prefix}-M2`, title: spec.coreTitles[1] || "Grundlagen der Informatik & Programmierung I", credits: 8, turnus: "WiSe", sem: 1, content: "Strukturierte Programmierung und Algorithmen.", competencies: "Programmieren in C/C++/Java.", tags: ["Programmierung"] },
      { id: `${prefix}-M3`, title: spec.coreTitles[2] || "Technische Systemgrundlagen & Elektrotechnik", credits: 7, turnus: "WiSe", sem: 1, content: "Schaltungstechnik und physikalische Grundlagen.", competencies: "Verständnis elektrotechnischer Komponenten.", tags: ["Elektrotechnik"] },
      { id: `${prefix}-M4`, title: spec.coreTitles[3] || "Ingenieurmethoden & Wissenschaftliches Arbeiten", credits: 7, turnus: "WiSe", sem: 1, content: "Projektarbeit, Recherche und Präsentation.", competencies: "Wissenschaftliche Methodik.", tags: ["Methoden"] }
    );

    // Sem 2: 4 modules
    mandatory.push(
      { id: `${prefix}-M5`, title: spec.coreTitles[4] || "Mathematik für Ingenieure II", credits: 8, turnus: "SoSe", sem: 2, rec: [`${prefix}-M1`], content: "Mehrdimensionale Analysis und Differentialgleichungen.", competencies: "Höhere Ingenieurmathematik.", tags: ["Mathematik"] },
      { id: `${prefix}-M6`, title: spec.coreTitles[5] || "Objektorientierte Softwareentwicklung & Algorithmen", credits: 8, turnus: "SoSe", sem: 2, rec: [`${prefix}-M2`], content: "OOP, Entwurfsmuster und Datenstrukturen.", competencies: "Objektorientierter Entwurf.", tags: ["Softwaretechnik"] },
      { id: `${prefix}-M7`, title: spec.coreTitles[6] || "Messtechnik, Sensorik & Laborpraktikum", credits: 7, turnus: "SoSe", sem: 2, content: "Sensoren, Messdatenerfassung und Auswertung.", competencies: "Praktisches Messen und Kalibrieren.", tags: ["Sensorik"] },
      { id: `${prefix}-M8`, title: spec.coreTitles[7] || "Fachspezifische Grundlagen I", credits: 7, turnus: "SoSe", sem: 2, content: "Einführung in die Fachspezialisierung.", competencies: "Anwendungswissen.", tags: ["Fachgrundlagen"] }
    );

    // Sem 3: 4 modules
    mandatory.push(
      { id: `${prefix}-M9`, title: spec.specTitles[0] || "Regelungstechnik & Signale", credits: 8, turnus: "WiSe", sem: 3, rec: [`${prefix}-M5`], content: "Regelkreise, Frequenzbereich und Stabilität.", competencies: "Reglerentwurf und Simulation.", tags: ["Regelungstechnik"] },
      { id: `${prefix}-M10`, title: spec.specTitles[1] || "Datenbanksysteme & Cloud", credits: 8, turnus: "WiSe", sem: 3, rec: [`${prefix}-M6`], content: "SQL, NoSQL und Cloudspeicher.", competencies: "Datenbankdesign.", tags: ["Datenbanken"] },
      { id: `${prefix}-M11`, title: spec.specTitles[2] || "Fachspezifische Kernvertiefung I", credits: 7, turnus: "WiSe", sem: 3, content: "Kernmodule des Fachgebiets.", competencies: "Vertieftes Fachwissen.", tags: ["Vertiefung"] },
      { id: `${prefix}-M12`, title: spec.specTitles[3] || "Statistik & Qualitätsmanagement", credits: 7, turnus: "WiSe", sem: 3, content: "Statistische Prozesslenkung und Zuverlässigkeit.", competencies: "Qualitätssicherung.", tags: ["Qualität"] }
    );

    // Sem 4: 4 modules
    mandatory.push(
      { id: `${prefix}-M13`, title: spec.specTitles[4] || "Embedded Systems & Hardware-Software-Entwurf", credits: 8, turnus: "SoSe", sem: 4, rec: [`${prefix}-M9`], content: "Mikrocontroller, RTOS und Bussysteme.", competencies: "Embedded Programmierung.", tags: ["Embedded"] },
      { id: `${prefix}-M14`, title: spec.specTitles[5] || "Software Engineering & Teamprojekt", credits: 8, turnus: "SoSe", sem: 4, rec: [`${prefix}-M10`], content: "Industrielle Softwareprojekte im Team.", competencies: "Agiles Projektmanagement.", tags: ["Softwaretechnik"] },
      { id: `${prefix}-M15`, title: spec.specTitles[6] || "Fachspezifische Kernvertiefung II", credits: 7, turnus: "SoSe", sem: 4, content: "Fortgeschrittene Fachanwendungen.", competencies: "Praxiskompetenz.", tags: ["Vertiefung"] },
      { id: `${prefix}-M16`, title: spec.specTitles[7] || "Wirtschafts- & Rechtskunde für Ingenieure", credits: 7, turnus: "SoSe", sem: 4, content: "Kostenrechnung, Arbeitsrecht und Patentrecht.", competencies: "Wirtschaftliche Bewertung.", tags: ["Wirtschaft"] }
    );

    // Sem 5: Praxissemester (30 ECTS)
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

    // Sem 6: 4 modules
    mandatory.push(
      { id: `${prefix}-M17`, title: "Schwerpunkt-Wahlmodul A", credits: 8, turnus: "SoSe", sem: 6, rec: [`${prefix}-PRAXIS`], content: "Vertiefung in modernsten Technologietrends.", competencies: "Spezialisierte Fachkompetenz.", tags: ["Wahlpflicht"] },
      { id: `${prefix}-M18`, title: "Schwerpunkt-Wahlmodul B", credits: 8, turnus: "SoSe", sem: 6, content: "Erweiterung der beruflichen Qualifikation.", competencies: "Analyse komplexer Systeme.", tags: ["Wahlpflicht"] },
      { id: `${prefix}-M19`, title: "Interdisziplinäres Studienprojekt", credits: 7, turnus: "SoSe", sem: 6, content: "Forschungsorientierte Projektarbeit.", competencies: "Wissenschaftliche Ausarbeitung.", tags: ["Projekt"] },
      { id: `${prefix}-M20`, title: "Technologie- & Innovationsmanagement", credits: 7, turnus: "SoSe", sem: 6, content: "Innovationsprozesse und Technologietransfer.", competencies: "Produktinnovation.", tags: ["Innovation"] }
    );

    // Sem 7: Bachelorarbeit & Kolloquium (30 ECTS)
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
    // Sem 1: 3 modules x 10 ECTS or 4 modules
    mandatory.push(
      { id: `${prefix}-M1`, title: spec.coreTitles[0] || "Mathematische Grundlagen & Lineare Algebra", credits: 9, turnus: "WiSe", sem: 1, content: "Lineare Vektorräume, Matrizen und analytische Basiskonzepte.", competencies: "Formale Modellierung und mathematische Exaktheit.", tags: ["Mathematik", "Grundlagen"] },
      { id: `${prefix}-M2`, title: spec.coreTitles[1] || "Grundlagen der Informatik & Programmierung I", credits: 9, turnus: "WiSe", sem: 1, content: "Syntax, Kontrollstrukturen, Algorithmen und Datentypen.", competencies: "Souveränes Erstellen strukturierter Computerprogramme.", tags: ["Programmierung", "Informatik"] },
      { id: `${prefix}-M3`, title: spec.coreTitles[2] || "Technische Grundlagen & Systemarchitektur", credits: 6, turnus: "WiSe", sem: 1, content: "Rechnerarchitektur, Schaltwerke und Speicherhierarchien.", competencies: "Verständnis der Hardware-Software-Schnittstelle.", tags: ["Systeme", "Hardware"] },
      { id: `${prefix}-M4`, title: spec.coreTitles[3] || "Einführung in das Fachgebiet & Wissenschaftliches Arbeiten", credits: 6, turnus: "WiSe", sem: 1, content: "Einführung in die Kerndisziplinen und Methoden.", competencies: "Methodische Exaktheit und professionelles Arbeiten.", tags: ["Methoden"] }
    );

    // Sem 2: 4 modules
    mandatory.push(
      { id: `${prefix}-M5`, title: spec.coreTitles[4] || "Analysis & Höhere Mathematik II", credits: 9, turnus: "SoSe", sem: 2, rec: [`${prefix}-M1`], content: "Differential- und Integralrechnung, Vektoranalysis und Reihen.", competencies: "Analytische Problemlösungskompetenz.", tags: ["Mathematik", "Analysis"] },
      { id: `${prefix}-M6`, title: spec.coreTitles[5] || "Objektorientierte Modellierung & Algorithmen II", credits: 9, turnus: "SoSe", sem: 2, rec: [`${prefix}-M2`], content: "OOP, Entwurfsmuster, Vererbung und Datenstrukturen.", competencies: "Modulare Softwarearchitektur.", tags: ["Programmierung", "OOP"] },
      { id: `${prefix}-M7`, title: spec.coreTitles[6] || "Theoretische Fundierung & Formale Methoden", credits: 6, turnus: "SoSe", sem: 2, content: "Automaten, Formale Sprachen und Berechenbarkeit.", competencies: "Theoretische Einordnung von Rechenmodellen.", tags: ["Theorie"] },
      { id: `${prefix}-M8`, title: spec.coreTitles[7] || "Fachspezifische Grundlagen II", credits: 6, turnus: "SoSe", sem: 2, content: "Anwendungsorientierte Vertiefung des Fachgebiets.", competencies: "Anwendungswissen.", tags: ["Fachgrundlagen"] }
    );

    // Sem 3: 4 modules
    mandatory.push(
      { id: `${prefix}-M9`, title: spec.specTitles[0] || "Algorithmen, Komplexität & Optimierung", credits: 9, turnus: "WiSe", sem: 3, rec: [`${prefix}-M6`], content: "Entwurf und Analyse effizienter Algorithmen.", competencies: "Algorithmische Effizienzoptimierung.", tags: ["Algorithmen"] },
      { id: `${prefix}-M10`, title: spec.specTitles[1] || "Datenbanksysteme & Informationsmanagement", credits: 9, turnus: "WiSe", sem: 3, rec: [`${prefix}-M2`], content: "Relationales Datenmodell, SQL, Indexe und Transaktionen.", competencies: "Professioneller Datenbankentwurf.", tags: ["Datenbanken"] },
      { id: `${prefix}-M11`, title: spec.specTitles[2] || "Systemsoftware & Verteilte Systeme", credits: 6, turnus: "WiSe", sem: 3, rec: [`${prefix}-M3`], content: "Betriebssysteme, Prozesse, Threads und Netzwerke.", competencies: "Entwurf verteilter Systemkomponenten.", tags: ["Systeme", "Netzwerke"] },
      { id: `${prefix}-M12`, title: spec.specTitles[3] || "Statistik, Datenanalyse & Stochastik", credits: 6, turnus: "WiSe", sem: 3, rec: [`${prefix}-M5`], content: "Wahrscheinlichkeitsräume, Hypothesentests und Regression.", competencies: "Statistische Validierung von Datenmodellen.", tags: ["Statistik"] }
    );

    // Sem 4: 4 modules
    mandatory.push(
      { id: `${prefix}-M13`, title: spec.specTitles[4] || "Software Engineering & Großprojekte", credits: 9, turnus: "SoSe", sem: 4, rec: [`${prefix}-M6`], content: "Vorgehensmodelle, CI/CD, Git-Workflows und Softwaretesting.", competencies: "Agiles Arbeiten im kollaborativen Softwareteam.", tags: ["Softwaretechnik"] },
      { id: `${prefix}-M14`, title: spec.specTitles[5] || "Fachvertiefung & Wahlkatalog A", credits: 9, turnus: "SoSe", sem: 4, content: "Spezialisierte Fachmodule im Anwendungsfeld.", competencies: "Fachliche Domänenkompetenz.", tags: ["Vertiefung"] },
      { id: `${prefix}-M15`, title: spec.specTitles[6] || "IT-Sicherheit, Kryptographie & Datenschutz", credits: 6, turnus: "SoSe", sem: 4, rec: [`${prefix}-M11`], content: "Symmetrische/Asymmetrische Kryptographie und Protokolle.", competencies: "Sicherheitsarchitekturen und Risikoanalyse.", tags: ["Sicherheit"] },
      { id: `${prefix}-M16`, title: spec.specTitles[7] || "Praktikum / Teambasiertes Softwareprojekt", credits: 6, turnus: "SoSe", sem: 4, content: "Praxisprojekt mit industriellen Entwicklungsstandards.", competencies: "Teamarbeit und Dokumentation.", tags: ["Praxis"] }
    );

    // Sem 5: 4 modules
    mandatory.push(
      { id: `${prefix}-M17`, title: "Vertiefungsrichtung I (Kernfach)", credits: 9, turnus: "WiSe", sem: 5, rec: [`${prefix}-M13`], content: "Fokussierte Ausrichtung auf moderne Schlüsseltechnologien.", competencies: "Fortgeschrittene Problemlösungskompetenz.", tags: ["Vertiefung"] },
      { id: `${prefix}-M18`, title: "Vertiefungsrichtung II (Kernfach)", credits: 9, turnus: "WiSe", sem: 5, content: "Ergänzende Kerntechnologien und Systementwurf.", competencies: "Interdisziplinäre Problemlösung.", tags: ["Vertiefung"] },
      { id: `${prefix}-M19`, title: "Bachelor-Seminar & Wissenschaftliches Vortragen", credits: 6, turnus: "WiSe", sem: 5, content: "Recherche und Präsentation aktueller wissenschaftlicher Paper.", competencies: "Wissenschaftliches Diskutieren und Vortragen.", tags: ["Seminar"] },
      { id: `${prefix}-M20`, title: "Freier Wahlbereich / Überfachliche Kompetenzen", credits: 6, turnus: "WiSe", sem: 5, content: "Sprachen, Wirtschaft, Ethik oder Nebenfachmodule.", competencies: "Überfachliche Sozial- und Handlungskompetenz.", tags: ["Wahl"] }
    );

    // Sem 6: Bachelorarbeit & Kolloquium (15 ECTS) + 2 Vertiefungen (15 ECTS)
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

export const TUM_FINTECH_MSC = createProgramDataset({
  "constName": "TUM_FINTECH_MSC",
  "prefix": "TUM-FIM",
  "university": "Technische Universität München",
  "faculty": "TUM School of Computation, Information and Technology",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUM_MSc_Finance_Information_Management.pdf",
  "highlights": [
    "Quantitative Finance",
    "FinTech",
    "Blockchain"
  ],
  "coreTitles": [
    "Quantitative Finance & Asset Pricing",
    "Financial Information Systems",
    "Stochastic Calculus & Derivatives",
    "Machine Learning in Financial Markets",
    "Blockchain & Decentralized Finance",
    "Risk Management & Financial Regulation"
  ],
  "specTitles": [
    "Algorithmic Trading & High Frequency Data",
    "Computational Financial Engineering",
    "FinTech Venture Lab"
  ],
  "careers": [
    {
      "title": "Quantitative FinTech Architect",
      "desc": "Entwicklung quantitativer Finanzmodelle und Trading-Systeme.",
      "sal": "75.000 € – 110.000 €",
      "skills": [
        "Quantitative Finance",
        "Machine Learning",
        "FinTech"
      ]
    }
  ]
});

export const TUM_MAT_SCIENCE_MSC = createProgramDataset({
  "constName": "TUM_MAT_SCIENCE_MSC",
  "prefix": "TUM-MSE",
  "university": "Technische Universität München",
  "faculty": "TUM School of Engineering and Design",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUM_MSc_Materials_Science_Engineering.pdf",
  "highlights": [
    "Nanomaterials",
    "Quantum Materials",
    "Simulation"
  ],
  "coreTitles": [
    "Advanced Functional Materials",
    "Computational Materials Modeling",
    "Quantum & Electronic Materials",
    "Nanostructures & Interfaces",
    "Material Analytics & Spectroscopy",
    "Thermodynamics of Advanced Alloys"
  ],
  "specTitles": [
    "Materials Simulation & High Performance Computing",
    "Advanced Polymers & Biomaterials",
    "Master Research Project"
  ],
  "careers": [
    {
      "title": "Materials Research Scientist",
      "desc": "Entwicklung neuartiger Werkstoffe für Energie und Quantentechnologie.",
      "sal": "70.000 € – 95.000 €",
      "skills": [
        "Nanomaterials",
        "Simulation",
        "Analytics"
      ]
    }
  ]
});

export const RWTH_AUTONOMOUS_VEHICLES_MSC = createProgramDataset({
  "constName": "RWTH_AUTONOMOUS_VEHICLES_MSC",
  "prefix": "RWTH-AUTO",
  "university": "RWTH Aachen University",
  "faculty": "Fakultät für Maschinenwesen",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "RWTH_MSc_Automotive_Engineering.pdf",
  "highlights": [
    "Autonomes Fahren",
    "Fahrdynamik",
    "ISO 26262"
  ],
  "coreTitles": [
    "Automatisiertes & Vernetztes Fahren",
    "Fahrzeugdynamik & Fahrwerk",
    "Antriebsstrang-Elektrifizierung",
    "Fahrzeugsicherheit & Sensorfusion",
    "Echtzeitsysteme im Fahrzeug (AUTOSAR)",
    "Fahrzeug-Aerodynamik & Thermomanagement"
  ],
  "specTitles": [
    "Sensorfusion LiDAR/Radar/Kamera",
    "Regelung autonomer Fahrzeugflotten",
    "Industrieprojekt Automotive"
  ],
  "careers": [
    {
      "title": "Autonomous Drive Systems Architect",
      "desc": "Entwicklung von Perception- und Planungssoftware für autonome Fahrzeuge.",
      "sal": "72.000 € – 100.000 €",
      "skills": [
        "Sensorfusion",
        "AUTOSAR",
        "ISO 26262"
      ]
    }
  ]
});

export const RWTH_PRODUCTION_SYS_MSC = createProgramDataset({
  "constName": "RWTH_PRODUCTION_SYS_MSC",
  "prefix": "RWTH-PSE",
  "university": "RWTH Aachen University",
  "faculty": "Fakultät für Maschinenwesen",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "RWTH_MSc_Production_Systems.pdf",
  "highlights": [
    "Smart Factory",
    "Industrial IoT",
    "Lasertechnik"
  ],
  "coreTitles": [
    "Smart Factory & Industrial IoT",
    "Additive Fertigungsverfahren",
    "Produktionslogistik & Supply Chain",
    "Laserbasierte Produktionstechnik",
    "Qualitätsmanagement Industrie 4.0",
    "Digitale Fabrik & Fabrikplanung"
  ],
  "specTitles": [
    "Digitaler Zwilling & Produktionssimulation",
    "Robotik in der flexiblen Fertigung",
    "Industrielles Forschungsprojekt"
  ],
  "careers": [
    {
      "title": "Smart Factory Director",
      "desc": "Transformation klassischer Produktionswerke in vernetzte Smart Factories.",
      "sal": "72.000 € – 98.000 €",
      "skills": [
        "Smart Factory",
        "Industrial IoT",
        "Digitaler Zwilling"
      ]
    }
  ]
});

export const KIT_FINANCIAL_ENG_MSC = createProgramDataset({
  "constName": "KIT_FINANCIAL_ENG_MSC",
  "prefix": "KIT-FE",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "Fakultät für Wirtschaftswissenschaften",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "KIT_MSc_Financial_Engineering.pdf",
  "highlights": [
    "Stochastische Analysis",
    "Algorithmic Trading",
    "Portfolio Optimierung"
  ],
  "coreTitles": [
    "Stochastische Finanzmodelle",
    "Maschinelles Lernen im Handel",
    "Finanzmarkttheorie & Regulierung",
    "Numerische Methoden in Finance",
    "Portfolio- & Risikomanagement",
    "Derivatebewertung & Zinsmodelle"
  ],
  "specTitles": [
    "High Performance Algorithmic Trading",
    "Finanzökonometrie",
    "Master-Finanzlabor"
  ],
  "careers": [
    {
      "title": "Financial Risk Specialist",
      "desc": "Entwicklung stochastischer Risikomodelle für globale Kapitalmärkte.",
      "sal": "72.000 € – 105.000 €",
      "skills": [
        "Stochastik",
        "Algorithmic Trading",
        "Python/C++"
      ]
    }
  ]
});

export const KIT_MECHATRONICS_MSC = createProgramDataset({
  "constName": "KIT_MECHATRONICS_MSC",
  "prefix": "KIT-MIT",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "Fakultät für Maschinenbau",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "KIT_MSc_Mechatronik_Informationstechnik.pdf",
  "highlights": [
    "Nichtlineare Regelung",
    "Mikrosysteme",
    "Signalverarbeitung"
  ],
  "coreTitles": [
    "Nichtlineare & Optimale Regelung",
    "Mikrosystemtechnik & Sensorik",
    "Echtzeit-Signalverarbeitung",
    "Mechatronischer Systementwurf",
    "Robotik & Bewegungsführung",
    "Modellbildung dynamischer Systeme"
  ],
  "specTitles": [
    "Fahrzeugmechatronik & Aktuatoren",
    "Optoelektronische Sensorsysteme",
    "Mechatronik-Forschungsprojekt"
  ],
  "careers": [
    {
      "title": "Robotics & Motion Control Lead",
      "desc": "Regelung komplexer mechatronischer Mehrkörpersysteme.",
      "sal": "70.000 € – 95.000 €",
      "skills": [
        "Regelungstechnik",
        "Mikrosysteme",
        "Signalverarbeitung"
      ]
    }
  ]
});

export const TU_BERLIN_INNOVATION_MSC = createProgramDataset({
  "constName": "TU_BERLIN_INNOVATION_MSC",
  "prefix": "TUB-IME",
  "university": "Technische Universität Berlin",
  "faculty": "Fakultät VII - Wirtschaft und Management",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUB_MSc_Innovation_Management.pdf",
  "highlights": [
    "Technology Entrepreneurship",
    "IP-Recht",
    "Venture Capital"
  ],
  "coreTitles": [
    "Technology Entrepreneurship & Startups",
    "Digital Business Models & Platforms",
    "IP & IT-Recht in der Praxis",
    "Innovationsstrategie & Scouting",
    "Venture Capital & Corporate Finance",
    "Technologietransfer & Patentwesen"
  ],
  "specTitles": [
    "Klimaschutz-Innovationen",
    "Corporate Venturing & Inkubatoren",
    "Venture Lab Projekt"
  ],
  "careers": [
    {
      "title": "Tech Venture Leader / VP Innovation",
      "desc": "Strategische Führung von Technologie-Startups und Inkubatoren.",
      "sal": "75.000 € – 110.000 €",
      "skills": [
        "Entrepreneurship",
        "IP-Recht",
        "Venture Capital"
      ]
    }
  ]
});

export const TU_BERLIN_SUSTAINABLE_ENG_MSC = createProgramDataset({
  "constName": "TU_BERLIN_SUSTAINABLE_ENG_MSC",
  "prefix": "TUB-SMM",
  "university": "Technische Universität Berlin",
  "faculty": "Fakultät V - Verkehrs- und Maschinensysteme",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUB_MSc_Sustainable_Mobility.pdf",
  "highlights": [
    "Urban Transit",
    "Mobility Data Science",
    "Dekarbonisierung"
  ],
  "coreTitles": [
    "Urban Mobility Systems & Planning",
    "Mobility Data Science & Analytics",
    "Sustainable Transportation Policy",
    "Electrification & Fleet Infrastructure",
    "Verkehrsnachfragemodellierung",
    "Nachhaltige Logistikketten"
  ],
  "specTitles": [
    "MaaS - Mobility as a Service Konzepte",
    "Autonome Flotten in Ballungsräumen",
    "Mobilitätsprojekt Berlin"
  ],
  "careers": [
    {
      "title": "Sustainable Mobility Director",
      "desc": "Dekarbonisierung und Digitalisierung urbaner Mobilitätsnetze.",
      "sal": "70.000 € – 96.000 €",
      "skills": [
        "Urban Transit",
        "Data Science",
        "Mobility Policy"
      ]
    }
  ]
});

export const TU_DARMSTADT_INTERNET_MSC = createProgramDataset({
  "constName": "TU_DARMSTADT_INTERNET_MSC",
  "prefix": "TUD-IWS",
  "university": "Technische Universität Darmstadt",
  "faculty": "Fachbereich Informatik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUD_MSc_Internet_Web_based_Systems.pdf",
  "highlights": [
    "P2P Systems",
    "Semantic Web",
    "Edge Computing"
  ],
  "coreTitles": [
    "Next Generation Web Protocols",
    "Semantic Data & Knowledge Graphs",
    "P2P & Decentralized Systems",
    "Web Security & Privacy",
    "Cloud & Edge Infrastructure",
    "Mobile & Ubiquitous Networking"
  ],
  "specTitles": [
    "Distributed Ledger & Smart Contracts",
    "Semantic Reasoning im Web",
    "Forschungspraktikum Web Systems"
  ],
  "careers": [
    {
      "title": "Principal Web Systems Architect",
      "desc": "Architektur dezentraler und semantischer Websysteme.",
      "sal": "75.000 € – 105.000 €",
      "skills": [
        "Semantic Web",
        "P2P",
        "Web Security"
      ]
    }
  ]
});

export const TU_DRESDEN_DISTRIBUTED_MSC = createProgramDataset({
  "constName": "TU_DRESDEN_DISTRIBUTED_MSC",
  "prefix": "TUDD-DSE",
  "university": "Technische Universität Dresden",
  "faculty": "Fakultät Informatik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUDD_MSc_Distributed_Systems_Engineering.pdf",
  "highlights": [
    "Distributed Consensus",
    "Fault Tolerance",
    "Cloud Platforms"
  ],
  "coreTitles": [
    "Distributed Algorithms & Consensus",
    "Fault Tolerance & High Availability",
    "Cloud Computing Platforms & OS",
    "Real-Time Distributed Middleware",
    "Scalable Data Storage Systems",
    "Network Security in Distributed Systems"
  ],
  "specTitles": [
    "Byzantine Fault Tolerant Systems",
    "Event-Driven Stream Processing",
    "DSE Advanced Lab"
  ],
  "careers": [
    {
      "title": "Distributed Systems Principal Engineer",
      "desc": "Design fehlertoleranter und hochverfügbarer Cloud- und Streaming-Infrastrukturen.",
      "sal": "76.000 € – 110.000 €",
      "skills": [
        "Consensus",
        "Fault Tolerance",
        "Cloud Systems"
      ]
    }
  ]
});

export const UNI_STUTTGART_AUTONOMOUS_MSC = createProgramDataset({
  "constName": "UNI_STUTTGART_AUTONOMOUS_MSC",
  "prefix": "USTG-AS",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät Informatik, Elektrotechnik und Informationstechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "Uni_Stuttgart_MSc_Autonome_Systeme.pdf",
  "highlights": [
    "Robot SLAM",
    "Kognitive Vision",
    "Trajektorienplanung"
  ],
  "coreTitles": [
    "Robot SLAM & Localization",
    "Trajektorienplanung & Optimal Control",
    "Kognitive Robotik & Computer Vision",
    "Systemintegration Autonomie",
    "Maschinelles Lernen für Robotik",
    "Multi-Roboter-Systeme & Schwarm"
  ],
  "specTitles": [
    "Autonome Mobile Manipulatoren",
    "Sensorfusion für autonome Fahrzeuge",
    "Autonomie-Forschungsprojekt"
  ],
  "careers": [
    {
      "title": "Robotics Perception & Control Lead",
      "desc": "Entwicklung autonomer mobiler Roboter und Navigationssysteme.",
      "sal": "74.000 € – 102.000 €",
      "skills": [
        "SLAM",
        "Control",
        "Computer Vision"
      ]
    }
  ]
});

export const UNI_STUTTGART_INFO_TECH_MSC = createProgramDataset({
  "constName": "UNI_STUTTGART_INFO_TECH_MSC",
  "prefix": "USTG-INFO",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät Informatik, Elektrotechnik und Informationstechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "Uni_Stuttgart_MSc_INFOTECH.pdf",
  "highlights": [
    "5G/6G Networks",
    "Signal Processing",
    "Embedded HW/SW"
  ],
  "coreTitles": [
    "Advanced Communication Systems (5G/6G)",
    "Digital Signal Processing Hardware",
    "Embedded Hardware-Software Systems",
    "Information Theory & Channel Coding",
    "Microwave & RF Systems",
    "Computer Networks & Protocols"
  ],
  "specTitles": [
    "FPGA Design & Acceleration",
    "Wireless Sensor Networks & IoT",
    "INFOTECH Research Lab"
  ],
  "careers": [
    {
      "title": "Telecom & Embedded Systems Architect",
      "desc": "Entwicklung hochperformanter Kommunikationshardware und HF-Systeme.",
      "sal": "72.000 € – 98.000 €",
      "skills": [
        "5G/6G",
        "Signal Processing",
        "FPGA"
      ]
    }
  ]
});

export const FAU_AI_HEALTH_MSC = createProgramDataset({
  "constName": "FAU_AI_HEALTH_MSC",
  "prefix": "FAU-AIH",
  "university": "FAU Erlangen-Nürnberg",
  "faculty": "Technische Fakultät",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "FAU_MSc_AI_Biomedical_Engineering.pdf",
  "highlights": [
    "Medical Deep Learning",
    "Clinical Decision Support",
    "Biosignal AI"
  ],
  "coreTitles": [
    "Deep Learning in Medical Imaging",
    "Clinical Decision Support Systems",
    "Biosignal Processing & Wearables",
    "Ethical AI & Medical Regulations",
    "Medical Data Management (DICOM/PACS)",
    "Pattern Recognition in Healthcare"
  ],
  "specTitles": [
    "Federated Learning in Medicine",
    "Generative AI for Pathology",
    "Medical AI Lab"
  ],
  "careers": [
    {
      "title": "Medical AI Research Scientist",
      "desc": "Entwicklung diagnostischer KI-Systeme für Radiologie und Kardiologie.",
      "sal": "72.000 € – 102.000 €",
      "skills": [
        "Medical Imaging",
        "Deep Learning",
        "Clinical Data"
      ]
    }
  ]
});

export const UNI_FREIBURG_NEURO_MSC = createProgramDataset({
  "constName": "UNI_FREIBURG_NEURO_MSC",
  "prefix": "UFR-NEURO",
  "university": "Universität Freiburg",
  "faculty": "Fakultät für Biologie / Technische Fakultät",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "Uni_Freiburg_MSc_Neuroscience_Neurotechnology.pdf",
  "highlights": [
    "Brain-Computer Interfaces",
    "Neural Recording",
    "Neurochips"
  ],
  "coreTitles": [
    "Brain-Computer Interfaces (BCI)",
    "Neural Recording & Signal Simulation",
    "Optogenetics & Neurochips",
    "Quantitative Neurobiology & Modeling",
    "Biomedical Microtechnology",
    "Computational Neuroscience"
  ],
  "specTitles": [
    "Neural Prosthetics & Stimulation",
    "Sensory Processing in Cortex",
    "Neurotech Lab Project"
  ],
  "careers": [
    {
      "title": "Brain-Computer Interface Engineer",
      "desc": "Entwicklung neuronaler Implantate und bioelektronischer Schnittstellen.",
      "sal": "70.000 € – 98.000 €",
      "skills": [
        "BCI",
        "Electrophysiology",
        "Neurochips"
      ]
    }
  ]
});

export const UNI_BONN_COMPUTER_VISION_MSC = createProgramDataset({
  "constName": "UNI_BONN_COMPUTER_VISION_MSC",
  "prefix": "UBONN-CV",
  "university": "Universität Bonn",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "Uni_Bonn_MSc_Computer_Vision.pdf",
  "highlights": [
    "3D Reconstruction",
    "Generative Models",
    "NeRFs"
  ],
  "coreTitles": [
    "3D Computer Vision & Geometry",
    "Generative Vision Models & Diffusion",
    "Video Analytics & Action Recognition",
    "Advanced Numerical Optimization",
    "Deep Learning for Scene Understanding",
    "Visual Computing & Graphics"
  ],
  "specTitles": [
    "Neural Radiance Fields (NeRFs) & 3D Gaussian Splatting",
    "Visual Tracking & SLAM",
    "Computer Vision Lab Bonn"
  ],
  "careers": [
    {
      "title": "Computer Vision Staff Scientist",
      "desc": "3D-Szenenrekonstruktion und generative Bildsynthese.",
      "sal": "78.000 € – 112.000 €",
      "skills": [
        "Computer Vision",
        "3D Reconstruction",
        "Diffusion Models"
      ]
    }
  ]
});

export const UNI_KOELN_COMP_BIO_MSC = createProgramDataset({
  "constName": "UNI_KOELN_COMP_BIO_MSC",
  "prefix": "UKOELN-CB",
  "university": "Universität zu Köln",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "Uni_Koeln_MSc_Computational_Biology.pdf",
  "highlights": [
    "Single Cell Omics",
    "AlphaFold",
    "Genetics ML"
  ],
  "coreTitles": [
    "Single Cell & Spatial Omics",
    "Protein Structure Prediction (AlphaFold)",
    "Machine Learning in Genetics",
    "Biological Network Modeling & Dynamics",
    "Genomic Sequence Analytics",
    "Biostatistical Modeling in Oncology"
  ],
  "specTitles": [
    "Deep Learning for Drug Target Discovery",
    "Evolutionary Genomics",
    "Computational Biology Research Lab"
  ],
  "careers": [
    {
      "title": "Bioinformatics Research Lead",
      "desc": "KI-gestützte Wirkstoff- und Proteinstrukturentdeckung in der Pharmazeutik.",
      "sal": "72.000 € – 105.000 €",
      "skills": [
        "Single Cell",
        "AlphaFold",
        "Machine Learning"
      ]
    }
  ]
});

export const LMU_HUMAN_COMP_MSC = createProgramDataset({
  "constName": "LMU_HUMAN_COMP_MSC",
  "prefix": "LMU-HCI",
  "university": "LMU München",
  "faculty": "Fakultät für Mathematik, Informatik und Statistik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "LMU_MSc_Human_Computer_Interaction.pdf",
  "highlights": [
    "Spatial Computing",
    "XR Engineering",
    "User Research"
  ],
  "coreTitles": [
    "Extended Reality (XR) Engineering",
    "Intelligent User Interfaces & Conversational AI",
    "Empirical Research Methods in HCI",
    "Advanced Interaction Technologies",
    "Spatial Computing & Eye Tracking",
    "Accessibility & Ethics in Design"
  ],
  "specTitles": [
    "Ubiquitous Computing & Ambient Tech",
    "Multimodal Interfaces & Haptics",
    "HCI Studio Project"
  ],
  "careers": [
    {
      "title": "Lead UX Technologist / Product Designer",
      "desc": "Entwicklung bahnbrechender räumlicher und KI-gestützter Interaktion.",
      "sal": "70.000 € – 98.000 €",
      "skills": [
        "XR / AR / VR",
        "Conversational AI",
        "User Research"
      ]
    }
  ]
});

export const TU_WIEN_LOGISTICS_MSC = createProgramDataset({
  "constName": "TU_WIEN_LOGISTICS_MSC",
  "prefix": "TUW-LOG",
  "university": "TU Wien",
  "faculty": "Fakultät für Maschinenwesen und Betriebswissenschaften",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TU_Wien_MSc_Supply_Chain_Logistics.pdf",
  "highlights": [
    "Operations Research",
    "Automated Warehousing",
    "Simulation"
  ],
  "coreTitles": [
    "Logistics Optimization Models",
    "Automated Material Flow Systems",
    "Supply Chain Risk Management",
    "Discrete Event Simulation in Logistics",
    "Sustainable Supply Chain Design",
    "Data Analytics in Transportation"
  ],
  "specTitles": [
    "Autonomous AGV Fleet Management",
    "Logistics IT & Warehouse Management Systems",
    "Logistik-Forschungsprojekt"
  ],
  "careers": [
    {
      "title": "Supply Chain & Operations Director",
      "desc": "Optimierung automatisierter Logistikzentren und Lieferketten.",
      "sal": "70.000 € – 96.000 €",
      "skills": [
        "Operations Research",
        "Simulation",
        "Supply Chain"
      ]
    }
  ]
});

export const TU_WIEN_CYBER_MSC = createProgramDataset({
  "constName": "TU_WIEN_CYBER_MSC",
  "prefix": "TUW-CYB",
  "university": "TU Wien",
  "faculty": "Fakultät für Informatik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TU_Wien_MSc_Cyber_Security.pdf",
  "highlights": [
    "Hardware Security",
    "Post-Quantum",
    "Kernel Security"
  ],
  "coreTitles": [
    "Hardware Trust & Silicon Security",
    "Post-Quantum Cryptography & Protocols",
    "Kernel & Hypervisor Security",
    "Secure Systems Verification",
    "Network Security Architectures",
    "Cryptanalysis & Side Channels"
  ],
  "specTitles": [
    "Trusted Execution Environments (TEE)",
    "Formal Methods in Security",
    "Cyber Security Advanced Lab"
  ],
  "careers": [
    {
      "title": "Hardware Security Specialist",
      "desc": "Sicherheit auf Chipebene und Post-Quanten-Kryptographie.",
      "sal": "75.000 € – 105.000 €",
      "skills": [
        "Hardware Security",
        "Post-Quantum",
        "Kernel"
      ]
    }
  ]
});

export const TU_GRAZ_COMP_SCIENCE_MSC = createProgramDataset({
  "constName": "TU_GRAZ_COMP_SCIENCE_MSC",
  "prefix": "TUG-CS",
  "university": "TU Graz",
  "faculty": "Fakultät für Informatik und Biomedizinische Technik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TU_Graz_MSc_Computer_Science.pdf",
  "highlights": [
    "System Security",
    "HPC",
    "Compiler Construction"
  ],
  "coreTitles": [
    "System Security & Cryptography",
    "Advanced Software Architecture",
    "High Performance Computing & GPU",
    "Compiler Construction & Optimization",
    "Distributed Algorithms",
    "Formal Methods & Verification"
  ],
  "specTitles": [
    "Side-Channel & Hardware Attacks",
    "Scalable Cloud Architecture",
    "Computer Science Research Project"
  ],
  "careers": [
    {
      "title": "Senior System Software Engineer",
      "desc": "Entwicklung hochgradig sicherer und optimierter Kernsoftware.",
      "sal": "72.000 € – 100.000 €",
      "skills": [
        "System Security",
        "HPC",
        "Compiler"
      ]
    }
  ]
});

export const JKU_LINZ_ROBOTICS_MSC = createProgramDataset({
  "constName": "JKU_LINZ_ROBOTICS_MSC",
  "prefix": "JKU-ROB",
  "university": "Johannes Kepler Universität Linz",
  "faculty": "Technisch-Naturwissenschaftliche Fakultät",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "JKU_MSc_Robotics.pdf",
  "highlights": [
    "Soft Robotics",
    "Motion Control",
    "ML in Robotics"
  ],
  "coreTitles": [
    "Soft & Bio-inspired Robotics",
    "Robot Dynamics & Nonlinear Control",
    "Machine Learning in Robotics",
    "Sensor Processing & Multi-Sensor Fusion",
    "Industrial Manipulators & Kinematics",
    "Autonomous Mobile Robots"
  ],
  "specTitles": [
    "Deep Reinforcement Learning in Manipulation",
    "Haptic Interaction & Tactile Sensors",
    "Robotics Research Project"
  ],
  "careers": [
    {
      "title": "Robotics Research Engineer",
      "desc": "Entwicklung von feinfühligen Greifern und autonomen Robotern.",
      "sal": "70.000 € – 96.000 €",
      "skills": [
        "Robotics",
        "Reinforcement Learning",
        "Control"
      ]
    }
  ]
});

export const ETH_ZUERICH_COMP_BIOL_MSC = createProgramDataset({
  "constName": "ETH_ZUERICH_COMP_BIOL_MSC",
  "prefix": "ETH-CBB",
  "university": "ETH Zürich",
  "faculty": "Departement Biosysteme (D-BSSE)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "ETH_MSc_Computational_Biology.pdf",
  "highlights": [
    "Systems Biology",
    "Drug Discovery AI",
    "Statistical Genetics"
  ],
  "coreTitles": [
    "Systems Biology & Biological Networks",
    "Statistical Genetics & Complex Traits",
    "AI in Drug Discovery & Molecular Design",
    "High-Throughput Bio Data Analysis",
    "Stochastic Models in Biology",
    "Structural Bioinformatics"
  ],
  "specTitles": [
    "Machine Learning in Personalized Medicine",
    "Computational Cancer Genomics",
    "ETH Lab Project"
  ],
  "careers": [
    {
      "title": "Principal Bioinformatician / Biotech Lead",
      "desc": "Leitung bioinformatischer Pipelineentwicklung in der Biotechnologie.",
      "sal": "115.000 CHF – 150.000 CHF",
      "skills": [
        "Systems Biology",
        "Drug Discovery AI",
        "Genetics"
      ]
    }
  ]
});

export const EPFL_CYBER_MSC = createProgramDataset({
  "constName": "EPFL_CYBER_MSC",
  "prefix": "EPFL-CYB",
  "university": "EPFL Lausanne",
  "faculty": "School of Computer and Communication Sciences",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "EPFL_MSc_Cyber_Security.pdf",
  "highlights": [
    "Zero-Knowledge Proofs",
    "Cryptography",
    "Decentralized Security"
  ],
  "coreTitles": [
    "Modern Cryptography & Zero-Knowledge Proofs",
    "Decentralized Systems & Blockchain Security",
    "Information Security Management & Audit",
    "Foundations of Cyber Security",
    "Operating System Security & Isolation",
    "Privacy-Preserving Technologies"
  ],
  "specTitles": [
    "Applied Cryptographic Protocols",
    "Anonymity Networks & Tor Architecture",
    "EPFL Cyber Security Semester Project"
  ],
  "careers": [
    {
      "title": "Cyber Defense Principal / Cryptographer",
      "desc": "Entwurf hochgradig verschlüsselter und privatsphäreschützender Protokolle.",
      "sal": "115.000 CHF – 150.000 CHF",
      "skills": [
        "Zero-Knowledge",
        "Cryptography",
        "Blockchain Security"
      ]
    }
  ]
});

export const UZH_FINANCIAL_COMP_MSC = createProgramDataset({
  "constName": "UZH_FINANCIAL_COMP_MSC",
  "prefix": "UZH-FC",
  "university": "Universität Zürich",
  "faculty": "Mathematisch-naturwissenschaftliche Fakultät",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UZH_MSc_Financial_Computing.pdf",
  "highlights": [
    "Quantitative Finance",
    "GPU Computing",
    "Asset Pricing ML"
  ],
  "coreTitles": [
    "Quantitative Modeling in Finance",
    "High Performance Financial Computing (GPU)",
    "Machine Learning in Asset Pricing",
    "Financial Risk Systems & Stress Testing",
    "Computational Economics",
    "Stochastic Volatility Models"
  ],
  "specTitles": [
    "Deep Hedging & Reinforcement Learning in Finance",
    "Market Microstructure & Limit Order Books",
    "Financial Computing Lab UZH"
  ],
  "careers": [
    {
      "title": "Quantitative Strategist / Risk Lead",
      "desc": "GPU-beschleunigte Risikomodellierung für Schweizer Großbanken.",
      "sal": "115.000 CHF – 155.000 CHF",
      "skills": [
        "GPU Computing",
        "Quantitative Finance",
        "Machine Learning"
      ]
    }
  ]
});

export const HPI_CYBERSECURITY_MSC = createProgramDataset({
  "constName": "HPI_CYBERSECURITY_MSC",
  "prefix": "HPI-CYB",
  "university": "Hasso-Plattner-Institut (HPI)",
  "faculty": "Digital Engineering Fakultät",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "HPI_MSc_Cybersecurity.pdf",
  "highlights": [
    "Cloud Security",
    "DevSecOps",
    "Threat Hunting"
  ],
  "coreTitles": [
    "Enterprise Security Architecture",
    "Cloud Security & DevSecOps",
    "Security Analytics & Threat Hunting",
    "System-level Security & Kernel Engineering",
    "Identity & Access Governance",
    "Vulnerability Analysis & Reverse Engineering"
  ],
  "specTitles": [
    "Zero Trust Network Architectures",
    "Security for Critical Infrastructures",
    "HPI Cybersecurity Lab"
  ],
  "careers": [
    {
      "title": "Principal Enterprise Security Engineer",
      "desc": "Zero-Trust-Architekturen und DevSecOps für Cloud-Plattformen.",
      "sal": "75.000 € – 110.000 €",
      "skills": [
        "Zero Trust",
        "Cloud Security",
        "DevSecOps"
      ]
    }
  ]
});
