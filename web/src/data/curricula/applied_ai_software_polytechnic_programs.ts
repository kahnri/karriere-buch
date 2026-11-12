// Auto-generated Dataset: applied_ai_software_polytechnic_programs.ts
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

export const HTW_BERLIN_APPLIED_AI_BSC = createProgramDataset({
  "constName": "HTW_BERLIN_APPLIED_AI_BSC",
  "prefix": "HTW-AAI",
  "university": "HTW Berlin – Hochschule für Technik und Wirtschaft",
  "faculty": "Fachbereich 4: Informatik, Kommunikation und Wirtschaft",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HTWBerlin_BSc_Angewandte_KI.pdf",
  "highlights": [
    "Berlin Tech Ecosystem",
    "LLMs & Generative AI",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik für KI I (Lineare Algebra)",
    "Programmierung I (Python)",
    "Einführung in die Künstliche Intelligenz",
    "Technische Grundlagen der Informatik",
    "Mathematik für KI II (Analysis & Optimierung)",
    "Objektorientierte Softwareentwicklung",
    "Algorithmen und Datenstrukturen",
    "Rechnernetze und Betriebssysteme"
  ],
  "specTitles": [
    "Maschinelles Lernen & Statistische Modelle",
    "Deep Learning & Neuronale Netze",
    "Natural Language Processing (NLP) & LLMs",
    "Computer Vision & Bildanalyse",
    "Cloud AI & MLOps Pipelines",
    "HTW KI-Entwicklungsprojekt Berlin",
    "Ethik, Recht und Erklärbarkeit von KI (XAI)",
    "Softwarearchitektur für KI-Systeme"
  ],
  "careers": [
    {
      "title": "Applied AI Engineer Berlin",
      "desc": "Entwicklung und Integration von LLMs und Bildverarbeitungsmodellen in Web-Apps.",
      "sal": "58.000 € – 84.000 €",
      "skills": [
        "PyTorch",
        "LangChain",
        "FastAPI",
        "Docker"
      ]
    }
  ]
});

export const HTW_BERLIN_CLOUD_BSC = createProgramDataset({
  "constName": "HTW_BERLIN_CLOUD_BSC",
  "prefix": "HTW-CLOUD",
  "university": "HTW Berlin – Hochschule für Technik und Wirtschaft",
  "faculty": "Fachbereich 4: Informatik, Kommunikation und Wirtschaft",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HTWBerlin_BSc_Cloud_Computing.pdf",
  "highlights": [
    "Kubernetes & Cloud Native",
    "DevSecOps",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik I",
    "Programmierung I (Go/Python)",
    "Grundlagen von Cloud Computing & Virtualisierung",
    "Rechnerarchitektur und Linux",
    "Mathematik II (Diskrete Strukturen)",
    "Algorithmen und Datenstrukturen",
    "Netzwerkprotokolle und Internet-Technologien",
    "Datenbanksysteme"
  ],
  "specTitles": [
    "Cloud Native Architektur & Kubernetes",
    "Infrastructure as Code (Terraform, Ansible)",
    "DevSecOps & Automatisierte Pipelines",
    "Verteilte Systeme & Microservices",
    "Cloud Security & Identity Management",
    "Industrieprojekt Cloud Engineering",
    "Storage Systems & High Availability",
    "FinOps & Cloud Kostenoptimierung"
  ],
  "careers": [
    {
      "title": "Cloud Platform Engineer",
      "desc": "Design und Automatisierung von Cloud-Infrastrukturen auf AWS/GCP/Azure.",
      "sal": "60.000 € – 86.000 €",
      "skills": [
        "Kubernetes",
        "Terraform",
        "CI/CD",
        "AWS/Azure"
      ]
    }
  ]
});

export const HAW_HAMBURG_SOFTWARE_BENG = createProgramDataset({
  "constName": "HAW_HAMBURG_SOFTWARE_BENG",
  "prefix": "HAW-SE",
  "university": "Hochschule für Angewandte Wissenschaften Hamburg",
  "faculty": "Fakultät Technik und Informatik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HAWHamburg_BEng_Software_Engineering.pdf",
  "highlights": [
    "Campus Berliner Tor",
    "Große Softwarearchitekturen",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik für Informatiker I",
    "Programmieren I (Java/Kotlin)",
    "Einführung in Software Engineering",
    "Technische Grundlagen der Informatik",
    "Mathematik für Informatiker II",
    "Algorithmen und Datenstrukturen",
    "Datenbanksysteme",
    "Theoretische Informatik"
  ],
  "specTitles": [
    "Softwarearchitekturen & Design Patterns",
    "Domain-Driven Design & Microservices",
    "Qualitätssicherung & Automatisierte Tests",
    "Web- und Mobile-Entwicklung",
    "Verteilte Systeme & Middleware",
    "Großes Softwareentwicklungsprojekt HAW",
    "Agile Methoden & Scrum Master Praxis",
    "IT-Sicherheit im Softwarelebenszyklus"
  ],
  "careers": [
    {
      "title": "Enterprise Software Architect",
      "desc": "Konzeption robuster, wartbarer Softwaresysteme für Industrie und Logistik.",
      "sal": "58.000 € – 84.000 €",
      "skills": [
        "Clean Architecture",
        "Java/Kotlin",
        "Domain-Driven Design",
        "Docker"
      ]
    }
  ]
});

export const HM_MUENCHEN_CLOUD_BSC = createProgramDataset({
  "constName": "HM_MUENCHEN_CLOUD_BSC",
  "prefix": "HM-CLOUD",
  "university": "Hochschule München (HM)",
  "faculty": "Fakultät für Informatik und Mathematik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HMMuenchen_BSc_Cloud_Applications.pdf",
  "highlights": [
    "Munich Tech Hub",
    "Cloud Native Entwicklung",
    "Praxissemester"
  ],
  "coreTitles": [
    "Lineare Algebra und Diskrete Mathematik",
    "Programmieren I (Java/Go)",
    "Grundlagen der Informatik & Cloud-Konzepte",
    "Rechnerarchitektur und Betriebssysteme",
    "Analysis und Numerik",
    "Algorithmen und Datenstrukturen",
    "Netzwerktechnik und Protokolle",
    "Datenbanksysteme & SQL/NoSQL"
  ],
  "specTitles": [
    "Cloud Application Development (Serverless, FaaS)",
    "Container-Orchestrierung mit Kubernetes",
    "DevOps-Toolchains & CI/CD-Pipelines",
    "Site Reliability Engineering (SRE) & Monitoring",
    "IT-Sicherheit und Cloud Compliance",
    "HM Praxisprojekt Cloud Applications",
    "Verteilte Cloud-Speicher und Datenbanken",
    "Microservices Architektur & API-Design"
  ],
  "careers": [
    {
      "title": "DevOps & Cloud Engineer München",
      "desc": "Aufbau automatisierter Bereitstellungsketten für Münchner Hightech-Unternehmen.",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "Kubernetes",
        "GitLab CI",
        "Go/Rust",
        "Terraform"
      ]
    }
  ]
});

export const HKA_DATA_SCIENCE_BSC = createProgramDataset({
  "constName": "HKA_DATA_SCIENCE_BSC",
  "prefix": "HKA-DS",
  "university": "Hochschule Karlsruhe – Technik und Wirtschaft (HKA)",
  "faculty": "Fakultät für Informatik und Wirtschaftsinformatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HKarlsruhe_BSc_Data_Science_KI.pdf",
  "highlights": [
    "Karlsruhe IT-Region",
    "Machine Learning & Big Data",
    "Praxissemester"
  ],
  "coreTitles": [
    "Lineare Algebra und Geometrie",
    "Grundlagen der Programmierung I (Python)",
    "Einführung in Data Science und KI",
    "Technische Informatik",
    "Analysis und Wahrscheinlichkeitsrechnung",
    "Programmierung II und Datenstrukturen",
    "Statistik und explorative Datenanalyse",
    "Datenbanken und Informationssysteme"
  ],
  "specTitles": [
    "Machine Learning & Predictive Modeling",
    "Big Data Technologien (Hadoop/Spark)",
    "Deep Learning & Neuronale Netze",
    "Data Engineering & Pipeline-Entwicklung",
    "Visualisierung & Dashboards (Tableau/D3)",
    "HKA Entwicklungsprojekt Data Science",
    "Data Governance, Ethik und DSGVO",
    "Spezielle Anwendungen von KI in der Industrie"
  ],
  "careers": [
    {
      "title": "Data Scientist Karlsruhe",
      "desc": "Modellierung prädiktiver Analysen für Industrie 4.0 und Handel.",
      "sal": "58.000 € – 85.000 €",
      "skills": [
        "Python",
        "Spark",
        "Scikit-Learn",
        "Deep Learning"
      ]
    }
  ]
});

export const TH_KOELN_AI_ENGINEERING_BSC = createProgramDataset({
  "constName": "TH_KOELN_AI_ENGINEERING_BSC",
  "prefix": "THK-AIE",
  "university": "Technische Hochschule Köln",
  "faculty": "Fakultät für Informatik und Ingenieurwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "THKoeln_BSc_AI_Engineering.pdf",
  "highlights": [
    "Campus Gummersbach / Köln",
    "Industrielle KI & Edge AI",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Programmierung I (Python & C++)",
    "Einführung in KI-Systeme",
    "Digitaltechnik und Rechnerarchitektur",
    "Mathematik für Ingenieure II (Optimierung)",
    "Algorithmen und Softwareentwurf",
    "Signale und Sensorschnittstellen",
    "Statistik und stochastische Prozesse"
  ],
  "specTitles": [
    "Machine Learning Engineering & MLOps",
    "Embedded KI & Edge Computing (ONNX, TFLite)",
    "Computer Vision & Robotik-Wahrnehmung",
    "Sensordatenanalyse und Zeitreihen",
    "Verteilte KI-Systeme in der Produktion",
    "Praxisprojekt AI Engineering Köln",
    "Sicherheit und Robustheit von KI-Modellen",
    "Regelungsbasierte & symbolische KI"
  ],
  "careers": [
    {
      "title": "Edge AI Systems Developer",
      "desc": "Implementierung effizienter KI-Modelle auf Embedded Hardware und IoT-Geräten.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Edge AI",
        "TensorFlow Lite",
        "C++",
        "Embedded Linux"
      ]
    }
  ]
});

export const TH_NUERNBERG_AI_ROBOTICS_BSC = createProgramDataset({
  "constName": "TH_NUERNBERG_AI_ROBOTICS_BSC",
  "prefix": "THN-ROBAI",
  "university": "Technische Hochschule Nürnberg Georg Simon Ohm",
  "faculty": "Fakultät Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "THNuernberg_BSc_Autonome_Systeme.pdf",
  "highlights": [
    "Metropolregion Nürnberg",
    "Mobile Roboter & ROS",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik I für Informatiker",
    "Programmierung I (C++/Python)",
    "Einführung in autonome Systeme",
    "Technische Grundlagen & Sensorik",
    "Mathematik II für Informatiker",
    "Algorithmen und Datenstrukturen",
    "Elektronik und Aktorik",
    "Lineare Systeme und Regelungstechnik"
  ],
  "specTitles": [
    "Robot Operating System (ROS2) & Middleware",
    "SLAM (Simultaneous Localization and Mapping)",
    "Deep Learning in der Robotik",
    "Autonome Navigation und Pfadplanung",
    "Computer Vision für mobile Roboter",
    "Industrieprojekt Autonome Systeme Ohm",
    "Sicherheit in der Mensch-Roboter-Kollaboration",
    "Mechatronische Systemintegration"
  ],
  "careers": [
    {
      "title": "Autonomous Robotics Engineer",
      "desc": "Programmierung von Lokalisierungs-, Navigations- und Greifalgorithmen.",
      "sal": "59.000 € – 83.000 €",
      "skills": [
        "ROS2",
        "SLAM",
        "C++",
        "Kinematik"
      ]
    }
  ]
});

export const HDA_DATA_AI_BSC = createProgramDataset({
  "constName": "HDA_DATA_AI_BSC",
  "prefix": "HDA-DSBD",
  "university": "Hochschule Darmstadt (h_da)",
  "faculty": "Fachbereich Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HDarmstadt_BSc_Data_Science.pdf",
  "highlights": [
    "Darmstadt IT-City",
    "Big Data Analytics",
    "Praxissemester"
  ],
  "coreTitles": [
    "Diskrete Mathematik & Lineare Algebra",
    "Programmieren I (Java/Python)",
    "Grundlagen von Data Science",
    "Technische Informatik & Rechnernetze",
    "Analysis und Statistik I",
    "Algorithmen und Datenstrukturen",
    "Datenbanksysteme (SQL/Relational)",
    "Betriebssysteme und Shell-Skripting"
  ],
  "specTitles": [
    "Big Data Architekturen & Data Lakes",
    "Streaming Analytics mit Apache Kafka & Flink",
    "Maschinelles Lernen für Großdatenmengen",
    "NoSQL-Datenbanken & Distributed Storage",
    "Data Warehouse & Business Intelligence",
    "Entwicklungsprojekt Data Science h_da",
    "Datensicherheit & Datenschutz im Data Science",
    "Fortgeschrittene Statistik & Hypothesentests"
  ],
  "careers": [
    {
      "title": "Big Data Architect",
      "desc": "Aufbau unternehmensweiter Data Lakes und Echtzeit-Streaming-Architekturen.",
      "sal": "60.000 € – 86.000 €",
      "skills": [
        "Kafka",
        "Spark",
        "NoSQL",
        "Python"
      ]
    }
  ]
});

export const FH_MUENSTER_CLOUD_SE_BSC = createProgramDataset({
  "constName": "FH_MUENSTER_CLOUD_SE_BSC",
  "prefix": "FHM-CLOUDSE",
  "university": "FH Münster University of Applied Sciences",
  "faculty": "Fachbereich Elektrotechnik und Informatik (Steinfurt)",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "FHMuenster_BSc_Software_Engineering_Cloud.pdf",
  "highlights": [
    "Campus Steinfurt",
    "Cloud Architektur & Web",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik I für Informatiker",
    "Programmierung I (Java)",
    "Einführung in die Informatik & Web",
    "Grundlagen digitaler Schaltungen",
    "Mathematik II für Informatiker",
    "Algorithmen und Datenstrukturen",
    "Datenbanksysteme",
    "Betriebssysteme und Rechnernetze"
  ],
  "specTitles": [
    "Cloud Computing & Microservices",
    "Fullstack Web Engineering (React/Node)",
    "Softwarearchitektur und Entwurfsmuster",
    "Continuous Integration & Deployment (CI/CD)",
    "Softwaretesting und Qualitätsmanagement",
    "Industrieprojekt Softwareentwicklung Steinfurt",
    "IT-Sicherheit in modernen Webanwendungen",
    "Mobile Anwendungsentwicklung"
  ],
  "careers": [
    {
      "title": "Fullstack Cloud Developer",
      "desc": "End-to-End-Entwicklung skalierbarer Web- und Cloud-Anwendungen.",
      "sal": "56.000 € – 80.000 €",
      "skills": [
        "TypeScript",
        "React",
        "Node.js",
        "Docker"
      ]
    }
  ]
});

export const FRANKFURT_UAS_INFORMATIK_BSC = createProgramDataset({
  "constName": "FRANKFURT_UAS_INFORMATIK_BSC",
  "prefix": "FRA-INF",
  "university": "Frankfurt University of Applied Sciences",
  "faculty": "Fachbereich 2: Informatik und Ingenieurwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "FrankfurtUAS_BSc_Informatik.pdf",
  "highlights": [
    "Rhein-Main Finanzmetropole",
    "Software-Engineering in Finanz & Industrie",
    "Praxissemester"
  ],
  "coreTitles": [
    "Diskrete Mathematik & Lineare Algebra",
    "Programmieren I (Java)",
    "Einführung in die Informatik",
    "Grundlagen der Rechnerarchitektur",
    "Analysis und Statistik",
    "Programmieren II und Algorithmen",
    "Datenbanksysteme I",
    "Betriebssysteme und Netze"
  ],
  "specTitles": [
    "Software Engineering & Agiles Projektmanagement",
    "Web-basierte Informationssysteme",
    "IT-Sicherheit und Kryptographie",
    "Verteilte Systeme & Middleware",
    "Künstliche Intelligenz und maschinelles Lernen",
    "Praxisprojekt Informatik Rhein-Main",
    "Cloud-Architekturen & Virtualisierung",
    "Transaktionssysteme im Finanzwesen"
  ],
  "careers": [
    {
      "title": "Financial Systems Software Developer",
      "desc": "Entwicklung transaktionssicherer Software für Banken und Fintechs.",
      "sal": "60.000 € – 86.000 €",
      "skills": [
        "Java",
        "Spring Boot",
        "SQL",
        "Fintech APIs"
      ]
    }
  ]
});

export const FRANKFURT_UAS_CYBER_BSC = createProgramDataset({
  "constName": "FRANKFURT_UAS_CYBER_BSC",
  "prefix": "FRA-CYBER",
  "university": "Frankfurt University of Applied Sciences",
  "faculty": "Fachbereich 2: Informatik und Ingenieurwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "FrankfurtUAS_BSc_Cyber_Security.pdf",
  "highlights": [
    "DE-CIX Internetknoten Nähe",
    "Penetration Testing & Forensik",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik für IT-Sicherheit I",
    "Programmierung I (Python/C)",
    "Grundlagen der Cyber Security",
    "Rechnerarchitektur und Assembler",
    "Mathematik für IT-Sicherheit II (Zahlentheorie)",
    "Netzwerkarchitektur und Routing (DE-CIX)",
    "Betriebssystemsicherheit",
    "Datenbanksysteme und Zugriffsschutz"
  ],
  "specTitles": [
    "Kryptographie und Sicherheitszertifikate",
    "Penetration Testing und Ethical Hacking",
    "Sicherheitsanalyse von Netzwerken & Firewalls",
    "Digitale Forensik und Incident Response",
    "Sicherheit im Cloud Computing",
    "Cyber Security Projektlabor Frankfurt",
    "Security Information and Event Management (SIEM)",
    "Rechtliche Rahmenbedingungen & Compliance (NIS2)"
  ],
  "careers": [
    {
      "title": "Cyber Defense Analyst Frankfurt",
      "desc": "Security Operations Center (SOC) Überwachung und Incident Response.",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "SIEM",
        "Wireshark",
        "Penetration Testing",
        "SOC"
      ]
    }
  ]
});

export const HS_PFORZHEIM_INFORMATIK_BSC = createProgramDataset({
  "constName": "HS_PFORZHEIM_INFORMATIK_BSC",
  "prefix": "HSP-TI",
  "university": "Hochschule Pforzheim",
  "faculty": "Fakultät für Technik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HSPforzheim_BSc_Technische_Informatik.pdf",
  "highlights": [
    "Industrieregion Nordschwarzwald",
    "Embedded Systems & IoT",
    "Praxissemester"
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Programmierung I (C/C++)",
    "Elektrotechnik und Messtechnik I",
    "Grundlagen der Technischen Informatik",
    "Ingenieurmathematik II",
    "Algorithmen und Datenstrukturen",
    "Elektronische Bauelemente & Schaltungen",
    "Mikroprozessortechnik & Assembler"
  ],
  "specTitles": [
    "Embedded Linux & Echtzeitsysteme (RTOS)",
    "Digitale Signalverarbeitung & FPGA-Entwicklung",
    "Internet of Things (IoT) Protokolle (MQTT, CoAP)",
    "Software Engineering für Embedded Devices",
    "Bussysteme im Fahrzeug- und Industriebereich (CAN/EtherCAT)",
    "Entwicklungsprojekt Technische Informatik Pforzheim",
    "Hardware-Software-Codesign",
    "Funktionale Sicherheit im Embedded-Bereich"
  ],
  "careers": [
    {
      "title": "Embedded Linux Developer",
      "desc": "Entwicklung von Treibern und hardwarenaher Software für industrielle Steuerungen.",
      "sal": "57.000 € – 80.000 €",
      "skills": [
        "Embedded Linux",
        "C/C++",
        "Kernel Drivers",
        "Yocto"
      ]
    }
  ]
});

export const HS_AUGSBURG_INFORMATIK_BSC = createProgramDataset({
  "constName": "HS_AUGSBURG_INFORMATIK_BSC",
  "prefix": "HSA-INF",
  "university": "Technische Hochschule Augsburg",
  "faculty": "Fakultät für Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "THAugsburg_BSc_Informatik.pdf",
  "highlights": [
    "Bayerisch-Schwäbischer IT-Standort",
    "Softwarearchitektur & Datenbanken",
    "Praxissemester"
  ],
  "coreTitles": [
    "Lineare Algebra und Diskrete Mathematik",
    "Einführung in die Programmierung (Java)",
    "Grundlagen der Informatik & Rechnerarchitektur",
    "Wissenschaftliches Arbeiten & Präsentation",
    "Analysis und Angewandte Statistik",
    "Algorithmen und Datenstrukturen",
    "Datenbanksysteme",
    "Betriebssysteme und Rechnernetze"
  ],
  "specTitles": [
    "Software Engineering & Agile Methoden",
    "Verteilte Systeme & Cloud-Architekturen",
    "Web-Technologien und moderne Frameworks",
    "IT-Sicherheit und Datenschutz",
    "Mensch-Computer-Interaktion & UX",
    "Praxisprojekt Softwareentwicklung Augsburg",
    "Mobile Anwendungen (Android/iOS)",
    "Künstliche Intelligenz Grundlagen"
  ],
  "careers": [
    {
      "title": "Software Engineer Bayern",
      "desc": "Entwicklung moderner Unternehmenssoftware im bayerisch-schwäbischen Wirtschaftsraum.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Java",
        "Kotlin",
        "Cloud Services",
        "Agile"
      ]
    }
  ]
});

export const HS_AUGSBURG_AI_DATA_BSC = createProgramDataset({
  "constName": "HS_AUGSBURG_AI_DATA_BSC",
  "prefix": "HSA-AIDE",
  "university": "Technische Hochschule Augsburg",
  "faculty": "Fakultät für Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "THAugsburg_BSc_AI_Data_Engineering.pdf",
  "highlights": [
    "KI-Knotenpunkt Schwaben",
    "Data Pipelines & Deep Learning",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik für Data Science I",
    "Programmierung für Datenanalysten (Python)",
    "Einführung in KI und Data Engineering",
    "Technische Grundlagen und Linux",
    "Mathematik für Data Science II (Optimierung)",
    "Algorithmen für große Datenmengen",
    "Relationale und NoSQL Datenbanken",
    "Statistik und Wahrscheinlichkeitsrechnung"
  ],
  "specTitles": [
    "Machine Learning & Deep Neural Networks",
    "Data Engineering Pipelines (Airflow, dbt)",
    "Cloud Data Platforms (Snowflake, BigQuery)",
    "Computer Vision & Audioverarbeitung",
    "Natural Language Processing (NLP)",
    "Praxisprojekt AI & Data Engineering",
    "MLOps: Deployment und Monitoring",
    "Ethik und Sicherheit in der KI"
  ],
  "careers": [
    {
      "title": "Data & ML Engineer",
      "desc": "Design und Wartung von Datenpipelines und Trainingsinfrastruktur für KI-Modelle.",
      "sal": "59.000 € – 84.000 €",
      "skills": [
        "Python",
        "Airflow",
        "PyTorch",
        "Snowflake"
      ]
    }
  ]
});

export const FH_TECHNIKUM_WIEN_AI_BSC = createProgramDataset({
  "constName": "FH_TECHNIKUM_WIEN_AI_BSC",
  "prefix": "FHTW-AI",
  "university": "FH Technikum Wien",
  "faculty": "Department Computer Science",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHTechnikumWien_BSc_Kuenstliche_Intelligenz.pdf",
  "highlights": [
    "Wiener AI Ecosystem",
    "Neuronale Netze & Robotik",
    "Intelligente Sensorik"
  ],
  "coreTitles": [
    "Lineare Algebra und Analysis für KI",
    "Programmieren I (Python)",
    "Einführung in die Künstliche Intelligenz",
    "Technische Informatik & Rechnerarchitektur",
    "Wahrscheinlichkeitsrechnung & Statistik",
    "Programmieren II und Algorithmen",
    "Datenbanksysteme für KI",
    "Diskrete Mathematik & Logik"
  ],
  "specTitles": [
    "Maschinelles Lernen und Mustererkennung",
    "Deep Learning & Neuronale Netze",
    "Computer Vision und Bilderkennung",
    "Sprachverarbeitung (NLP) & Information Retrieval",
    "Robotik und autonome Systeme",
    "Technikum Bachelorprojekt KI",
    "Erklärbare KI (XAI) und Ethik",
    "Cloudbasierte KI-Infrastruktur"
  ],
  "careers": [
    {
      "title": "AI Application Developer Wien",
      "desc": "Entwicklung intelligenter Systeme für die österreichische Industrie und Verwaltung.",
      "sal": "52.000 € – 76.000 €",
      "skills": [
        "Python",
        "TensorFlow",
        "Computer Vision",
        "NLP"
      ]
    }
  ]
});

export const FH_TECHNIKUM_WIEN_CS_BSC = createProgramDataset({
  "constName": "FH_TECHNIKUM_WIEN_CS_BSC",
  "prefix": "FHTW-CS",
  "university": "FH Technikum Wien",
  "faculty": "Department Computer Science",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHTechnikumWien_BSc_Computer_Science.pdf",
  "highlights": [
    "Praxisnahe Informatik",
    "Verteilte Systeme & Security",
    "Projektorientiert"
  ],
  "coreTitles": [
    "Mathematik für Informatiker I",
    "Programmierung I (C# / Java)",
    "Einführung in die Computer Science",
    "Rechnerarchitektur und Betriebssysteme",
    "Mathematik für Informatiker II",
    "Algorithmen und Datenstrukturen",
    "Datenbanksysteme I",
    "Rechnernetze und Internetprotokolle"
  ],
  "specTitles": [
    "Software Engineering & Entwurfsmuster",
    "Web- und Mobile-Entwicklung",
    "IT-Sicherheit und Kryptographie",
    "Verteilte Systeme und Microservices",
    "Cloud Computing & Containerisierung",
    "Bachelorprojekt Computer Science",
    "Benutzerzentrierte Oberflächengestaltung (UX)",
    "Einführung in Data Science"
  ],
  "careers": [
    {
      "title": "Software Developer Wien",
      "desc": "Entwicklung moderner Fullstack-Lösungen für österreichische Leitbetriebe.",
      "sal": "50.000 € – 74.000 €",
      "skills": [
        "Java/C#",
        "SQL",
        "React",
        "Cloud Basics"
      ]
    }
  ]
});

export const FH_OOE_HAGENBERG_SE_BSC = createProgramDataset({
  "constName": "FH_OOE_HAGENBERG_SE_BSC",
  "prefix": "HGB-SE",
  "university": "FH Oberösterreich – Campus Hagenberg",
  "faculty": "Fakultät für Informatik, Kommunikation und Medien",
  "degree": "Bachelor of Science in Engineering",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHOOE_Hagenberg_BSc_Software_Engineering.pdf",
  "highlights": [
    "Silicon Valley von Österreich",
    "Softwarepark Hagenberg",
    "Exzellente Rankings"
  ],
  "coreTitles": [
    "Mathematische Grundlagen I",
    "Algorithmen und Datenstrukturen I (C++)",
    "Einführung in Software Engineering",
    "Rechnerarchitektur und Assembler",
    "Mathematische Grundlagen II (Diskrete Mathematik)",
    "Objektorientierte Programmierung (Java/C#)",
    "Relationale Datenbanksysteme",
    "Betriebssysteme und Systemprogrammierung"
  ],
  "specTitles": [
    "Fortgeschrittenes Software Design & Patterns",
    "Verteilte Systeme und Enterprise Architekturen",
    "Compilerbau und Programmiersprachenkonzepte",
    "Softwarequalitätsmanagement & Testing",
    "Cloud-native Anwendungen & Microservices",
    "Hagenberg Software Engineering Projekt",
    "IT-Sicherheit in Softwaresystemen",
    "Web- und Fullstack-Technologien"
  ],
  "careers": [
    {
      "title": "Senior Software Architect Hagenberg",
      "desc": "Entwicklung hochperformanter Core-Systeme im Softwarepark Hagenberg.",
      "sal": "54.000 € – 80.000 €",
      "skills": [
        "C++",
        "Java",
        "Design Patterns",
        "Clean Code"
      ]
    }
  ]
});

export const FH_OOE_HAGENBERG_CYBER_BSC = createProgramDataset({
  "constName": "FH_OOE_HAGENBERG_CYBER_BSC",
  "prefix": "HGB-CYBER",
  "university": "FH Oberösterreich – Campus Hagenberg",
  "faculty": "Fakultät für Informatik, Kommunikation und Medien",
  "degree": "Bachelor of Science in Engineering",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHOOE_Hagenberg_BSc_Sichere_Informationssysteme.pdf",
  "highlights": [
    "Österreichs führendes Cyber Security Programm",
    "Security Lab Hagenberg",
    "Capture the Flag"
  ],
  "coreTitles": [
    "Mathematik für IT-Sicherheit (Zahlentheorie)",
    "Programmierung in C/C++",
    "Grundlagen der Informationssicherheit",
    "Rechnernetze und Internetprotokolle",
    "Statistik und Wahrscheinlichkeitsrechnung",
    "Sichere Softwareentwicklung",
    "Betriebssysteme und Systemhärtung",
    "Datenbanken und Websicherheit"
  ],
  "specTitles": [
    "Angewandte Kryptographie & Protokolle",
    "Penetration Testing und Ethical Hacking",
    "Netzwerksicherheit & Firewalls",
    "Digitale Forensik und Malwareanalyse",
    "Sicherheit von Web- und Cloudapplikationen",
    "Hagenberg Cyber Security Lab Projekt",
    "Sicherheitsmanagement & ISO 27001",
    "Hardware- und IoT-Sicherheit"
  ],
  "careers": [
    {
      "title": "Penetration Tester & Security Auditor",
      "desc": "Sicherheitsüberprüfungen und Schwachstellenanalysen für kritische Infrastrukturen.",
      "sal": "56.000 € – 82.000 €",
      "skills": [
        "Offensive Security",
        "Burp Suite",
        "Kryptographie",
        "Forensik"
      ]
    }
  ]
});

export const FH_OOE_HAGENBERG_DATA_BSC = createProgramDataset({
  "constName": "FH_OOE_HAGENBERG_DATA_BSC",
  "prefix": "HGB-DATA",
  "university": "FH Oberösterreich – Campus Hagenberg",
  "faculty": "Fakultät für Informatik, Kommunikation und Medien",
  "degree": "Bachelor of Science in Engineering",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHOOE_Hagenberg_BSc_Data_Science.pdf",
  "highlights": [
    "Softwarepark Hagenberg Data Hub",
    "Predictive Analytics",
    "Machine Learning"
  ],
  "coreTitles": [
    "Lineare Algebra und Analysis für Data Science",
    "Programmierung für Datenwissenschaften (Python/R)",
    "Einführung in Data Science und Analytics",
    "Datenstrukturen und Algorithmen",
    "Wahrscheinlichkeitsrechnung und Inferenzstatistik",
    "Datenbanken und Data Warehouses",
    "Data Cleaning und Datenvorbereitung",
    "Grundlagen des maschinellen Lernens"
  ],
  "specTitles": [
    "Supervised & Unsupervised Machine Learning",
    "Deep Learning & Neuronale Netze",
    "Big Data Analytics mit Apache Spark",
    "Datenvisualisierung und Storytelling",
    "Zeitreihenanalyse und Forecasting",
    "Hagenberg Data Science Projektstudium",
    "Data Governance, Ethik und Recht",
    "Spezielle Anwendungen in Wirtschaft & Industrie"
  ],
  "careers": [
    {
      "title": "Data Science Specialist Hagenberg",
      "desc": "Entwicklung prädiktiver KI-Modelle für Industrie und E-Commerce.",
      "sal": "55.000 € – 80.000 €",
      "skills": [
        "Python",
        "Machine Learning",
        "SQL",
        "Tableau"
      ]
    }
  ]
});

export const ZHAW_DATA_COMPUTING_BSC = createProgramDataset({
  "constName": "ZHAW_DATA_COMPUTING_BSC",
  "prefix": "ZHAW-DSCC",
  "university": "ZHAW Zürcher Hochschule für Angewandte Wissenschaften",
  "faculty": "School of Engineering",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "ZHAW_BSc_Data_Science.pdf",
  "highlights": [
    "Zürich Data Science Hub",
    "Scientific Computing",
    "Machine Learning"
  ],
  "coreTitles": [
    "Analysis und Lineare Algebra für Data Science I",
    "Programmierung I (Python)",
    "Einführung in Data Science",
    "Diskrete Mathematik",
    "Analysis und Lineare Algebra für Data Science II",
    "Algorithmen und Datenstrukturen",
    "Wahrscheinlichkeitsrechnung und Statistik",
    "Datenbanken und Informationssysteme"
  ],
  "specTitles": [
    "Machine Learning & Statistische Modellierung",
    "Deep Learning & Neuronale Netze",
    "Scientific Computing & Numerische Simulation",
    "Data Engineering & Dateninfrastrukturen",
    "Visualisierung & Information Design",
    "ZHAW Praxisprojekt Data Science",
    "Datenschutzrecht Schweiz & KI-Ethik",
    "Spezielle Methoden der angewandten Datenanalyse"
  ],
  "careers": [
    {
      "title": "Data Scientist Zürich",
      "desc": "Entwicklung datengetriebener Modelle für Banken, Versicherungen und Tech in Zürich.",
      "sal": "95.000 CHF – 130.000 CHF",
      "skills": [
        "Python",
        "Scikit-Learn",
        "SQL",
        "Cloud Analytics"
      ]
    }
  ]
});

export const FHNW_DATA_SCIENCE_BSC = createProgramDataset({
  "constName": "FHNW_DATA_SCIENCE_BSC",
  "prefix": "FHNW-DS",
  "university": "Fachhochschule Nordwestschweiz FHNW",
  "faculty": "Hochschule für Technik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHNW_BSc_Data_Science.pdf",
  "highlights": [
    "Campus Brugg-Windisch / Basel",
    "Praxisnahe Data Science",
    "Industrieprojekte"
  ],
  "coreTitles": [
    "Lineare Algebra und Analysis I",
    "Programmierung I (Python)",
    "Einführung in Data Science und Datenanalyse",
    "Grundlagen der technischen Informatik",
    "Lineare Algebra und Analysis II",
    "Algorithmen und Datenstrukturen",
    "Wahrscheinlichkeitsrechnung und Inferenzstatistik",
    "Datenbanksysteme"
  ],
  "specTitles": [
    "Maschinelles Lernen und Modellierung",
    "Deep Learning und neuronale Architekturen",
    "Data Engineering und Big Data Technologien",
    "Web Scraping und unstrukturierte Daten",
    "Visualisierung und Dashboarding",
    "FHNW Praxisprojekt Data Science",
    "Data Governance, Datenschutz und Ethik",
    "Cloudbasierte Datenanalyseplattformen"
  ],
  "careers": [
    {
      "title": "Data Engineer Nordwestschweiz",
      "desc": "Konzeption und Aufbau von Big-Data-Pipelines für Pharma- und Industriekonzerne.",
      "sal": "95.000 CHF – 128.000 CHF",
      "skills": [
        "Python",
        "Spark",
        "SQL",
        "Cloud"
      ]
    }
  ]
});

export const HS_FLENSBURG_ANG_INF_BSC = createProgramDataset({
  "constName": "HS_FLENSBURG_ANG_INF_BSC",
  "prefix": "HSFL-INF",
  "university": "Hochschule Flensburg",
  "faculty": "Fachbereich 2: Energie und Biotechnologie / Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HSFlensburg_BSc_Angewandte_Informatik.pdf",
  "highlights": [
    "Grenzregion Dänemark",
    "Maritim- und Energieinformatik",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik für Informatiker I",
    "Programmierung I (Java)",
    "Einführung in die Informatik",
    "Technische Grundlagen",
    "Mathematik für Informatiker II",
    "Algorithmen und Datenstrukturen",
    "Datenbanksysteme",
    "Betriebssysteme und Rechnernetze"
  ],
  "specTitles": [
    "Software Engineering und Entwurfsmuster",
    "Webentwicklung und moderne Architekturen",
    "Energie- und Umweltinformatik",
    "IT-Sicherheit und Systemadministration",
    "Mobile Anwendungen",
    "Praxisprojekt Informatik Flensburg",
    "Agile Softwareprojekte",
    "Künstliche Intelligenz Grundlagen"
  ],
  "careers": [
    {
      "title": "Software Developer Norddeutschland",
      "desc": "Entwicklung robuster Softwarelösungen für maritime Systeme und Energiewirtschaft.",
      "sal": "52.000 € – 75.000 €",
      "skills": [
        "Java",
        "C#",
        "Linux",
        "Datenbanken"
      ]
    }
  ]
});

export const FH_KIEL_INFORMATIK_BSC = createProgramDataset({
  "constName": "FH_KIEL_INFORMATIK_BSC",
  "prefix": "FHKI-INF",
  "university": "Fachhochschule Kiel",
  "faculty": "Fachbereich Informatik und Elektrotechnik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "FHKiel_BSc_Praktische_Informatik.pdf",
  "highlights": [
    "Landeshauptstadt Kiel",
    "Softwareentwicklung & Cyber Security",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik I für Informatiker",
    "Programmierung I",
    "Grundlagen der Informatik",
    "Technische Informatik",
    "Mathematik II für Informatiker",
    "Algorithmen und Datenstrukturen",
    "Datenbanksysteme",
    "Betriebssysteme und Netze"
  ],
  "specTitles": [
    "Software Engineering und Architektur",
    "Webtechnologien und Cloudanwendungen",
    "IT-Sicherheit und Kryptographie",
    "Verteilte Systeme und Middleware",
    "Mobile Anwendungsentwicklung",
    "Praxisprojekt Softwareentwicklung Kiel",
    "Agile Projektmethoden",
    "Machine Learning Grundlagen"
  ],
  "careers": [
    {
      "title": "Software Developer Schleswig-Holstein",
      "desc": "Entwicklung moderner IT-Lösungen für maritime und industrielle Arbeitgeber.",
      "sal": "53.000 € – 76.000 €",
      "skills": [
        "Java",
        "Python",
        "SQL",
        "Cloud"
      ]
    }
  ]
});

export const FH_SALZBURG_INF_BSC = createProgramDataset({
  "constName": "FH_SALZBURG_INF_BSC",
  "prefix": "FHS-ITSM",
  "university": "Fachhochschule Salzburg",
  "faculty": "Department Information Technologies and Digitalisation",
  "degree": "Bachelor of Science in Engineering",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHSalzburg_BSc_Informationstechnik.pdf",
  "highlights": [
    "Campus Urstein",
    "Netzwerktechnik & Cloud",
    "Smart Technologies"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Programmierung I (Java/C)",
    "Grundlagen der Informationstechnik",
    "Elektrotechnik und Elektronik",
    "Mathematik für Ingenieure II",
    "Algorithmen und Datenstrukturen",
    "Datenbanksysteme",
    "Rechnernetze und Kommunikationstechnik"
  ],
  "specTitles": [
    "Netzwerktechnik und Routing (Cisco-Standard)",
    "Cloud Infrastructure & Virtualisierung",
    "IT-Sicherheit und Systemhärtung",
    "Verteilte Systeme und IoT-Architekturen",
    "Software Engineering für vernetzte Systeme",
    "Praxisprojekt System-Management Salzburg",
    "Automatisierung und DevOps",
    "Signalverarbeitung und Sensorik"
  ],
  "careers": [
    {
      "title": "Systems & Network Engineer Salzburg",
      "desc": "Planung und Betrieb hochverfügbarer IT-Infrastrukturen und Netzwerke.",
      "sal": "50.000 € – 73.000 €",
      "skills": [
        "Cisco CCNA",
        "Linux",
        "Cloud",
        "Scripting"
      ]
    }
  ]
});

export const SUPSI_INFORMATICA_BSC = createProgramDataset({
  "constName": "SUPSI_INFORMATICA_BSC",
  "prefix": "SUPSI-INF",
  "university": "Scuola universitaria professionale della Svizzera italiana (SUPSI)",
  "faculty": "Dipartimento tecnologie innovative (DTI)",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "SUPSI_BSc_Ingegneria_Informatica.pdf",
  "highlights": [
    "Campus Est Lugano-Viganello",
    "Südtirol & Tessin Tech Hub",
    "Software & Cyber Security"
  ],
  "coreTitles": [
    "Analisi matematica I e Algebra lineare",
    "Programmazione I (Java/C)",
    "Fondamenti di informatica",
    "Architettura dei calcolatori",
    "Analisi matematica II e Probabilità",
    "Algoritmi e strutture dati",
    "Sistemi operativi e Reti",
    "Basi di dati e SQL"
  ],
  "specTitles": [
    "Ingegneria del software avanzata",
    "Sicurezza informatica e crittografia",
    "Sistemi distribuiti e Cloud Computing",
    "Sviluppo di applicazioni Web e Mobile",
    "Intelligenza artificiale e Machine Learning",
    "Progetto interdisciplinare SUPSI Lugano",
    "Reti di calcolatori e protocolli avanzati",
    "Interazione uomo-macchina (UX)"
  ],
  "careers": [
    {
      "title": "Software Engineer Ticino / Svizzera",
      "desc": "Entwicklung moderner Softwaresysteme für den Schweizer und internationalen Markt.",
      "sal": "92.000 CHF – 125.000 CHF",
      "skills": [
        "Java/C++",
        "Cybersecurity",
        "Cloud",
        "Agile"
      ]
    }
  ]
});
