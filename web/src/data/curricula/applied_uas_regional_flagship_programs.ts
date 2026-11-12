// Auto-generated Dataset: applied_uas_regional_flagship_programs.ts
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

export const FH_MUENSTER_INF_BSC = createProgramDataset({
  "constName": "FH_MUENSTER_INF_BSC",
  "prefix": "FHM-INF",
  "university": "FH Münster",
  "faculty": "Fachbereich Elektrotechnik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "FH_Muenster_BSc_Informatik.pdf",
  "highlights": [
    "Mobile Apps",
    "Cloud",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik I",
    "Programmierung I",
    "Rechnerarchitektur",
    "Wissenschaftliches Arbeiten",
    "Mathematik II",
    "Programmierung II",
    "Datenstrukturen",
    "Elektrotechnik Basis"
  ],
  "specTitles": [
    "Softwarearchitektur & Entwurfsmuster",
    "Datenbanksysteme & SQL",
    "Mobile & Cloud Applications",
    "Rechnernetze & Sicherheit",
    "DevOps & CI/CD",
    "Webtechnologien",
    "Laborprojekt",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "Software Systems Developer",
      "desc": "Entwicklung praxiserprobter Unternehmenssoftware.",
      "sal": "54.000 € – 75.000 €",
      "skills": [
        "Java",
        "Cloud",
        "Mobile"
      ]
    }
  ]
});

export const FH_MUENSTER_ET_BENG = createProgramDataset({
  "constName": "FH_MUENSTER_ET_BENG",
  "prefix": "FHM-ET",
  "university": "FH Münster",
  "faculty": "Fachbereich Elektrotechnik und Informatik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "FH_Muenster_BEng_Elektrotechnik.pdf",
  "highlights": [
    "Schaltungstechnik",
    "Elektrische Antriebe",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik I",
    "Elektrotechnik I",
    "Informatik I",
    "Konstruktionsgrundlagen",
    "Mathematik II",
    "Elektrotechnik II",
    "Messtechnik",
    "Werkstoffe"
  ],
  "specTitles": [
    "Elektronische Schaltungen",
    "Elektrische Antriebe",
    "Automatisierungstechnik",
    "Signale & Systeme",
    "Mikrocontroller",
    "Leistungselektronik",
    "Laborprojekt",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "Electrical Systems Engineer",
      "desc": "Elektrische Antriebe und Schaltungsentwicklung.",
      "sal": "56.000 € – 78.000 €",
      "skills": [
        "Schaltungstechnik",
        "Antriebe",
        "Messtechnik"
      ]
    }
  ]
});

export const FH_MUENSTER_BIOMED_BENG = createProgramDataset({
  "constName": "FH_MUENSTER_BIOMED_BENG",
  "prefix": "FHM-BM",
  "university": "FH Münster",
  "faculty": "Fachbereich Physikingenieurwesen",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "FH_Muenster_BEng_Biomedizinische_Technik.pdf",
  "highlights": [
    "Biosignale",
    "MDR Regulierung",
    "Bildgebung"
  ],
  "coreTitles": [
    "Mathematik I",
    "Physik I",
    "Anatomie & Physiologie",
    "Einführung Medizintechnik",
    "Mathematik II",
    "Physik II",
    "Elektrotechnik I",
    "Chemie & Werkstoffe"
  ],
  "specTitles": [
    "Biosignalverarbeitung & EKG",
    "Bildgebende Systeme (MRT/CT)",
    "Medizinproduktesicherheit & MDR",
    "Medizinische Messtechnik",
    "Biokompatible Werkstoffe",
    "Krankenhaus-IT & DICOM",
    "Medizintechnik-Labor",
    "Fachprojekt"
  ],
  "careers": [
    {
      "title": "Medical Device Systems Specialist",
      "desc": "Zulassung und Entwicklung sicherer Medizinprodukte.",
      "sal": "57.000 € – 79.000 €",
      "skills": [
        "MDR",
        "Biosignale",
        "MRT/CT"
      ]
    }
  ]
});

export const FH_DORTMUND_INF_BSC = createProgramDataset({
  "constName": "FH_DORTMUND_INF_BSC",
  "prefix": "FHD-AI",
  "university": "FH Dortmund",
  "faculty": "Fachbereich Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FH_Dortmund_BSc_Angewandte_Informatik.pdf",
  "highlights": [
    "Full Stack",
    "Cloud",
    "DevOps"
  ],
  "coreTitles": [
    "Mathematik I",
    "Praktische Informatik I",
    "Technische Informatik",
    "Einführung Informatik",
    "Mathematik II",
    "Praktische Informatik II",
    "Datenstrukturen",
    "Webentwicklung"
  ],
  "specTitles": [
    "Cloud & DevOps",
    "Software Engineering Methoden",
    "Datenbanksysteme",
    "Rechnernetze",
    "IT-Sicherheit",
    "Agile Entwicklung",
    "Softwareprojekt",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Full Stack Engineer",
      "desc": "Entwicklung agiler Web- und Cloud-Anwendungen.",
      "sal": "55.000 € – 76.000 €",
      "skills": [
        "Full Stack",
        "DevOps",
        "TypeScript"
      ]
    }
  ]
});

export const TH_ASCHAFFENBURG_SE_BSC = createProgramDataset({
  "constName": "TH_ASCHAFFENBURG_SE_BSC",
  "prefix": "THA-SD",
  "university": "TH Aschaffenburg",
  "faculty": "Fakultät Ingenieurwissenschaften und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "TH_Aschaffenburg_BSc_Software_Design.pdf",
  "highlights": [
    "Design Patterns",
    "UX Engineering",
    "Rhein-Main IT"
  ],
  "coreTitles": [
    "Mathematik I",
    "Software Design I",
    "Technische Informatik",
    "Gestaltungsgrundlagen",
    "Mathematik II",
    "Software Design II (OOP)",
    "Webentwicklung",
    "Datenstrukturen"
  ],
  "specTitles": [
    "Software Design Patterns",
    "UX Engineering & Prototyping",
    "Clean Code & Refactoring",
    "Microservice Architectures",
    "Agile Entwicklung & Scrum",
    "Testautomatisierung",
    "Praxisprojekt",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "UI/UX Software Designer",
      "desc": "Gestaltung robuster und benutzerfreundlicher Softwarearchitekturen.",
      "sal": "56.000 € – 78.000 €",
      "skills": [
        "Design Patterns",
        "UX",
        "Clean Code"
      ]
    }
  ]
});

export const TH_ROSENHEIM_AI_BSC = createProgramDataset({
  "constName": "TH_ROSENHEIM_AI_BSC",
  "prefix": "THRO-AKI",
  "university": "TH Rosenheim",
  "faculty": "Fakultät für Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "TH_Rosenheim_BSc_Angewandte_KI.pdf",
  "highlights": [
    "Industrielle KI",
    "Computer Vision",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik I für KI",
    "Programmieren I (Python)",
    "Rechnerarchitektur",
    "Einführung KI",
    "Mathematik II",
    "Programmieren II",
    "Statistik für Data Science",
    "Algorithmen & Daten"
  ],
  "specTitles": [
    "Künstliche Intelligenz in der Produktion",
    "Computer Vision & Robotik",
    "Deep Learning Grundlagen",
    "Cloud & Edge AI",
    "Sensordatenverarbeitung",
    "Industrielle Datennetze",
    "KI-Praxisprojekt",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "Applied AI Engineer",
      "desc": "Praktischer Einsatz von KI-Modellen in Industrie und Produktion.",
      "sal": "58.000 € – 80.000 €",
      "skills": [
        "Computer Vision",
        "Deep Learning",
        "Python"
      ]
    }
  ]
});

export const TH_ROSENHEIM_MECH_BENG = createProgramDataset({
  "constName": "TH_ROSENHEIM_MECH_BENG",
  "prefix": "THRO-MEC",
  "university": "TH Rosenheim",
  "faculty": "Fakultät für Ingenieurwissenschaften",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "TH_Rosenheim_BEng_Mechatronik.pdf",
  "highlights": [
    "Sensorik",
    "Regelung",
    "CAD-Konstruktion"
  ],
  "coreTitles": [
    "Mathematik I",
    "Technische Mechanik I",
    "Elektrotechnik I",
    "Konstruktionsgrundlagen",
    "Mathematik II",
    "Technische Mechanik II",
    "Elektrotechnik II",
    "CAD SolidWorks"
  ],
  "specTitles": [
    "Sensorik & Aktorik",
    "Regelungstechnik & SPS",
    "Mechatronische Systeme",
    "Eingebettete Systeme",
    "Robotik & Handhabung",
    "Leistungselektronik",
    "Mechatronik-Labor",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "Mechatronic Systems Developer",
      "desc": "Automatisierungs- und Mechatroniklösungen für Maschinenbauer.",
      "sal": "57.000 € – 79.000 €",
      "skills": [
        "SPS",
        "Regelung",
        "CAD"
      ]
    }
  ]
});

export const TH_DEGGENDORF_CYBER_BSC = createProgramDataset({
  "constName": "TH_DEGGENDORF_CYBER_BSC",
  "prefix": "THD-CYB",
  "university": "TH Deggendorf",
  "faculty": "Fakultät Angewandte Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "TH_Deggendorf_BSc_Cyber_Security.pdf",
  "highlights": [
    "Ethical Hacking",
    "Forensik",
    "Sichere Netze"
  ],
  "coreTitles": [
    "Mathematik I",
    "Informatik I",
    "Rechnernetze",
    "Einführung IT-Sicherheit",
    "Mathematik II",
    "Informatik II (C/C++)",
    "Betriebssysteme",
    "Kryptographie Grundlagen"
  ],
  "specTitles": [
    "Offensive Security & Pen-Testing",
    "Digitale Forensik & Incident Response",
    "Sichere Rechnernetze & Firewalls",
    "Cloud Security",
    "Malware Analyse",
    "Security Management ISO 27001",
    "Security-Labor",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "Penetration Tester / SOC Analyst",
      "desc": "Abwehr von Cyberbedrohungen und Sicherheitsaudits.",
      "sal": "60.000 € – 84.000 €",
      "skills": [
        "Pen-Testing",
        "Forensik",
        "ISO 27001"
      ]
    }
  ]
});

export const TH_DEGGENDORF_AI_BSC = createProgramDataset({
  "constName": "TH_DEGGENDORF_AI_BSC",
  "prefix": "THD-AI",
  "university": "TH Deggendorf",
  "faculty": "Fakultät Angewandte Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "TH_Deggendorf_BSc_Artificial_Intelligence.pdf",
  "highlights": [
    "Deep Learning",
    "TensorFlow",
    "Computer Vision"
  ],
  "coreTitles": [
    "Mathematik für KI I",
    "Programmierung I",
    "Datenstrukturen",
    "Einführung KI",
    "Mathematik II",
    "Programmierung II",
    "Wahrscheinlichkeitsrechnung",
    "Rechnerarchitektur"
  ],
  "specTitles": [
    "Neuronale Netze & Deep Learning",
    "Computer Vision & Bildverarbeitung",
    "KI auf Embedded Devices",
    "NLP & Textverarbeitung",
    "Reinforcement Learning",
    "Big Data Technologien",
    "KI-Projekt",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "AI Application Specialist",
      "desc": "Entwicklung moderner KI-Lösungen auf Endgeräten.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "TensorFlow",
        "Deep Learning",
        "Embedded AI"
      ]
    }
  ]
});

export const TH_INGOLSTADT_AI_BSC = createProgramDataset({
  "constName": "TH_INGOLSTADT_AI_BSC",
  "prefix": "THI-AI",
  "university": "Technische Hochschule Ingolstadt",
  "faculty": "Fakultät für Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "THI_BSc_Kuenstliche_Intelligenz.pdf",
  "highlights": [
    "Autonomes Fahren",
    "Audi Kooperation",
    "Reinforcement Learning"
  ],
  "coreTitles": [
    "Mathematik für KI I",
    "Programmieren I (Python/C++)",
    "Einführung KI",
    "Logik & diskrete Strukturen",
    "Mathematik II",
    "Programmieren II",
    "Statistik & Optimierung",
    "Algorithmen & Datenstrukturen"
  ],
  "specTitles": [
    "Autonome Systeme & Robotik",
    "Reinforcement & Deep Learning",
    "Fahrzeug-Sensordatenverarbeitung",
    "Computer Vision für Autonomie",
    "Sicherheitskritische KI-Systeme",
    "Edge AI & Hardware",
    "KI-Praxisprojekt Automotive",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "Automotive AI Engineer",
      "desc": "Algorithmen für automatisierte Fahrzeugsysteme und Sensorik.",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "Autonomes Fahren",
        "ROS2",
        "Deep Learning"
      ]
    }
  ]
});

export const TH_INGOLSTADT_CLOUD_BSC = createProgramDataset({
  "constName": "TH_INGOLSTADT_CLOUD_BSC",
  "prefix": "THI-CLOUD",
  "university": "Technische Hochschule Ingolstadt",
  "faculty": "Fakultät für Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "THI_BSc_Cloud_Applications.pdf",
  "highlights": [
    "Cloud Native",
    "DevOps",
    "Infrastructure as Code"
  ],
  "coreTitles": [
    "Mathematik I",
    "Programmieren I (Java/Go)",
    "Rechnerarchitektur & OS",
    "Einführung Cloud",
    "Mathematik II",
    "Programmieren II",
    "Rechnernetze",
    "Datenstrukturen"
  ],
  "specTitles": [
    "Cloud Native Software Architecture",
    "Infrastructure as Code (Terraform)",
    "DevOps & Continuous Integration",
    "Microservices & Kubernetes",
    "Cloud Security & Compliance",
    "Serverless Computing",
    "Cloud-Projekt",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "Cloud Solutions Architect",
      "desc": "Entwurf hochskalierbarer Cloud-Infrastrukturen und Plattformen.",
      "sal": "62.000 € – 86.000 €",
      "skills": [
        "Kubernetes",
        "Terraform",
        "Go"
      ]
    }
  ]
});

export const OTH_AMBERG_WEIDEN_KI_BENG = createProgramDataset({
  "constName": "OTH_AMBERG_WEIDEN_KI_BENG",
  "prefix": "OTH-KI",
  "university": "OTH Amberg-Weiden",
  "faculty": "Fakultät Elektrotechnik, Medien und Informatik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "OTH_BEng_Kuenstliche_Intelligenz.pdf",
  "highlights": [
    "Smart Factory",
    "Condition Monitoring",
    "Industrielle Daten"
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Grundlagen Informatik & C",
    "Elektrotechnik I",
    "Einführung KI",
    "Ingenieurmathematik II",
    "OOP mit Python",
    "Sensortechnik",
    "Digitaltechnik"
  ],
  "specTitles": [
    "KI in der Produktion",
    "Condition Monitoring & Predictive Maintenance",
    "Industrielle Datenkommunikation",
    "Deep Learning Anwendungen",
    "Bildverarbeitung in der Fertigung",
    "Automatisierung & SPS",
    "KI-Projekt",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "Industrial AI Integrator",
      "desc": "Integration von KI-Algorithmen in Fertigungsstraßen und Maschinen.",
      "sal": "56.000 € – 78.000 €",
      "skills": [
        "Predictive Maintenance",
        "SPS",
        "Python"
      ]
    }
  ]
});

export const OTH_AMBERG_WEIDEN_MED_BENG = createProgramDataset({
  "constName": "OTH_AMBERG_WEIDEN_MED_BENG",
  "prefix": "OTH-MED",
  "university": "OTH Amberg-Weiden",
  "faculty": "Fakultät Wirtschaftsingenieurwesen und Gesundheit",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "OTH_BEng_Medizintechnik.pdf",
  "highlights": [
    "Medizingeräte",
    "Sensoren",
    "MDR Sicherheit"
  ],
  "coreTitles": [
    "Mathematik I",
    "Physik für Ingenieure",
    "Anatomie & Physiologie",
    "Einführung Medizintechnik",
    "Mathematik II",
    "Elektrotechnik",
    "Technische Mechanik",
    "Werkstoffe"
  ],
  "specTitles": [
    "Medizinische Gerätetechnik",
    "Biomedizinische Sensorik",
    "Medizinproduktesicherheit & MDR",
    "Bildgebende Verfahren",
    "Signalverarbeitung",
    "Klinische IT",
    "Medizintechnik-Labor",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "Clinical Technology Engineer",
      "desc": "Betreuung und Entwicklung hochmoderner Medizintechnik im Klinikumfeld.",
      "sal": "55.000 € – 77.000 €",
      "skills": [
        "MDR",
        "Medizingeräte",
        "Sensorik"
      ]
    }
  ]
});

export const FH_ERFURT_AI_BSC = createProgramDataset({
  "constName": "FH_ERFURT_AI_BSC",
  "prefix": "FHE-AI",
  "university": "FH Erfurt",
  "faculty": "Fachbereich Angewandte Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FH_Erfurt_BSc_Angewandte_Informatik.pdf",
  "highlights": [
    "Webentwicklung",
    "Datenbanken",
    "Netzwerktechnik"
  ],
  "coreTitles": [
    "Mathematik I",
    "Programmierung I",
    "Technische Informatik",
    "Einführung Informatik",
    "Mathematik II",
    "Programmierung II",
    "Datenstrukturen",
    "Theoretische Grundlagen"
  ],
  "specTitles": [
    "Anwendungsentwicklung & Web",
    "Datenbankdesign & SQL",
    "Netzwerke & Administration",
    "Software Engineering",
    "IT-Sicherheit",
    "Mobile Anwendungen",
    "Teamprojekt",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Application Developer",
      "desc": "Entwicklung maßgeschneiderter Softwareanwendungen für den Mittelstand.",
      "sal": "52.000 € – 73.000 €",
      "skills": [
        "Java",
        "SQL",
        "Web"
      ]
    }
  ]
});

export const HS_MAINZ_WINF_BSC = createProgramDataset({
  "constName": "HS_MAINZ_WINF_BSC",
  "prefix": "HSM-WINF",
  "university": "Hochschule Mainz",
  "faculty": "Fachbereich Wirtschaft",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HS_Mainz_BSc_Wirtschaftsinformatik.pdf",
  "highlights": [
    "Business Process Engineering",
    "Digitale Modelle",
    "Praxissemester"
  ],
  "coreTitles": [
    "Wirtschaftsmathematik",
    "Einführung Wirtschaftsinformatik",
    "Grundlagen BWL",
    "Programmierung I",
    "Statistik",
    "Geschäftsprozessmanagement",
    "Rechnungswesen",
    "Programmierung II"
  ],
  "specTitles": [
    "Business Process Engineering",
    "Digitale Geschäftsmodelle",
    "Betriebliche Informationssysteme & ERP",
    "Data Analytics für Wirtschaft",
    "IT-Projektmanagement",
    "IT-Sicherheit & Recht",
    "Praxisprojekt",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "Digital Product Manager",
      "desc": "Konzeption und Steuerung digitaler Geschäftsprozesse.",
      "sal": "56.000 € – 78.000 €",
      "skills": [
        "BPMN",
        "Agile",
        "ERP"
      ]
    }
  ]
});

export const HS_MAINZ_MEDIENINF_BSC = createProgramDataset({
  "constName": "HS_MAINZ_MEDIENINF_BSC",
  "prefix": "HSM-MED",
  "university": "Hochschule Mainz",
  "faculty": "Fachbereich Technik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HS_Mainz_BSc_Medieninformatik.pdf",
  "highlights": [
    "Computergrafik",
    "Interaktive Medien",
    "Praxisphase"
  ],
  "coreTitles": [
    "Mathematik für Medien I",
    "Programmieren I",
    "Gestaltungsgrundlagen",
    "Einführung Medieninformatik",
    "Mathematik II",
    "Programmieren II",
    "Audiovisuelle Medien",
    "Datenstrukturen"
  ],
  "specTitles": [
    "Interaktive Mediengestaltung",
    "Echtzeit-Computergrafik & 3D",
    "Web & Mobile Media Applications",
    "Game Engines & Interaktion",
    "UX Design & Usability",
    "Medientechnische Systeme",
    "Medienprojekt",
    "Vertiefung"
  ],
  "careers": [
    {
      "title": "Interactive Media Developer",
      "desc": "Realisierung innovativer 3D- und Web-Media-Anwendungen.",
      "sal": "54.000 € – 75.000 €",
      "skills": [
        "3D-Grafik",
        "UX Design",
        "Game Engines"
      ]
    }
  ]
});

export const FH_JOANNEUM_SW_BSC = createProgramDataset({
  "constName": "FH_JOANNEUM_SW_BSC",
  "prefix": "FHJ-SWD",
  "university": "FH Joanneum",
  "faculty": "Department Angewandte Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FH_Joanneum_BSc_Software_Design.pdf",
  "highlights": [
    "Cloud Native",
    "DevOps",
    ".NET"
  ],
  "coreTitles": [
    "Mathematik für Informatiker I",
    "Softwareentwicklung I (C#)",
    "Rechnerarchitektur",
    "Einführung Software Design",
    "Mathematik II",
    "Softwareentwicklung II",
    "Datenstrukturen",
    "Algorithmen"
  ],
  "specTitles": [
    "Cloud Architecture & Services",
    "Software Design Patterns",
    "DevOps & Continuous Delivery",
    "Datenbanken & Datenmodellierung",
    "Web Application Development",
    "IT-Sicherheit",
    "Software-Projektarbeit",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Cloud Native Software Engineer",
      "desc": "Microservices und Continuous Integration mit modernem Cloud-Stack.",
      "sal": "55.000 € – 78.000 €",
      "skills": [
        "Cloud",
        "DevOps",
        "C# / .NET"
      ]
    }
  ]
});

export const FH_ST_POELTEN_CYBER_BSC = createProgramDataset({
  "constName": "FH_ST_POELTEN_CYBER_BSC",
  "prefix": "FHSTP-CYB",
  "university": "FH St. Pölten",
  "faculty": "Department Informatik und Security",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FH_St_Poelten_BSc_IT_Security.pdf",
  "highlights": [
    "ISO 27001",
    "Penetration Testing",
    "Kryptographie"
  ],
  "coreTitles": [
    "Mathematik für IT-Security I",
    "Programmieren I",
    "Netzwerktechnik I",
    "Einführung IT-Sicherheit",
    "Mathematik II",
    "Programmieren II",
    "Netzwerktechnik II",
    "Betriebssysteme"
  ],
  "specTitles": [
    "Netzwerk- & Systemsicherheit",
    "Sicherheitsmanagement & ISO 27001",
    "Angewandte Kryptographie",
    "Penetration Testing & Exploit Analysis",
    "Digitale Forensik",
    "Web Application Security",
    "Security-Projekt",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "IT Security Consultant",
      "desc": "Prüfung und Härtung unternehmenskritischer Netzwerke und Daten.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Pen-Testing",
        "ISO 27001",
        "Kryptographie"
      ]
    }
  ]
});

export const FH_ST_POELTEN_DATA_BSC = createProgramDataset({
  "constName": "FH_ST_POELTEN_DATA_BSC",
  "prefix": "FHSTP-DS",
  "university": "FH St. Pölten",
  "faculty": "Department Informatik und Security",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FH_St_Poelten_BSc_Data_Science.pdf",
  "highlights": [
    "Data Science",
    "Machine Learning",
    "Business Analytics"
  ],
  "coreTitles": [
    "Mathematik & Statistik I",
    "Programmierung (Python/R)",
    "Datenstrukturen",
    "Einführung Data Science",
    "Mathematik & Statistik II",
    "Datenbanken & SQL",
    "Algorithmen für Daten",
    "Grundlagen BWL"
  ],
  "specTitles": [
    "Data Science & Machine Learning",
    "Business Analytics & Visualisierung",
    "Big Data & Datenerfassung",
    "Deep Learning Architekturen",
    "Data Governance & Ethik",
    "Predictive Analytics",
    "Data-Projekt",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Data & Business Analyst",
      "desc": "Auswertung großer Datenbestände für strategische Unternehmensentscheidungen.",
      "sal": "56.000 € – 78.000 €",
      "skills": [
        "Machine Learning",
        "Python",
        "SQL"
      ]
    }
  ]
});

export const FH_KAERNTEN_SYS_BSC = createProgramDataset({
  "constName": "FH_KAERNTEN_SYS_BSC",
  "prefix": "FHK-SYS",
  "university": "FH Kärnten",
  "faculty": "Engineering & IT",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FH_Kaernten_BSc_Systems_Engineering.pdf",
  "highlights": [
    "Mikrocontroller",
    "IoT",
    "Sensornetze"
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Programmieren I (C)",
    "Grundlagen Elektrotechnik",
    "Einführung Systems Engineering",
    "Ingenieurmathematik II",
    "Programmieren II",
    "Elektronik",
    "Physikalische Grundlagen"
  ],
  "specTitles": [
    "Mikrocontrollertechnik & C",
    "Drahtlose Sensornetze & IoT",
    "Hardware-Software-Codesign",
    "Signale & Systeme",
    "Echtzeitsysteme",
    "Regelungstechnik",
    "Laborprojekt",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "IoT & Embedded Systems Engineer",
      "desc": "Vernetzte Sensoren und Mikrocontroller-Applikationen.",
      "sal": "55.000 € – 76.000 €",
      "skills": [
        "Mikrocontroller",
        "C",
        "IoT"
      ]
    }
  ]
});

export const FH_VORARLBERG_INF_BSC = createProgramDataset({
  "constName": "FH_VORARLBERG_INF_BSC",
  "prefix": "FHV-INF",
  "university": "FH Vorarlberg",
  "faculty": "Fachbereich Technik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FH_Vorarlberg_BSc_Informatik.pdf",
  "highlights": [
    "Cloud Development",
    "Softwarearchitektur",
    "Bodensee-Tech"
  ],
  "coreTitles": [
    "Mathematik I",
    "Programmieren I",
    "Rechnerstrukturen",
    "Einführung Informatik",
    "Mathematik II",
    "Programmieren II",
    "Datenstrukturen",
    "Theoretische Informatik"
  ],
  "specTitles": [
    "Softwarearchitektur & Patterns",
    "Web- & Cloud-Entwicklung",
    "Datenbanksysteme & Modellierung",
    "Rechnernetze & Sicherheit",
    "Verteilte Systeme",
    "Software-Qualität",
    "Entwicklerprojekt",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Software Architect",
      "desc": "Strukturierung komplexer Unternehmenssoftwarelösungen.",
      "sal": "58.000 € – 80.000 €",
      "skills": [
        "Softwarearchitektur",
        "Cloud",
        "Java/C#"
      ]
    }
  ]
});

export const OST_INFORMATIK_BSC = createProgramDataset({
  "constName": "OST_INFORMATIK_BSC",
  "prefix": "OST-INF",
  "university": "OST Ostschweizer Fachhochschule",
  "faculty": "Departement Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "OST_BSc_Informatik.pdf",
  "highlights": [
    "Softwarepraxis",
    "Cloud",
    "Zürichsee"
  ],
  "coreTitles": [
    "Diskrete Mathematik & Lineare Algebra",
    "Software-Entwicklung I",
    "Systemarchitektur I",
    "Einführung Informatik",
    "Analysis I",
    "Software-Entwicklung II",
    "Algorithmen & Datenstrukturen",
    "Theoretische Informatik"
  ],
  "specTitles": [
    "Software Entwicklungspraxis & Clean Code",
    "Systemarchitekturen & Betriebssysteme",
    "Netzwerke & Verteilte Systeme",
    "Datenbanksysteme & Cloud",
    "IT-Sicherheit & Kryptographie",
    "Web Engineering",
    "Semester-Projektarbeit",
    "Bachelorarbeit"
  ],
  "careers": [
    {
      "title": "Applied Computer Scientist",
      "desc": "Professionelle Softwareentwicklung in Industrie und Tech.",
      "sal": "105.000 CHF – 135.000 CHF",
      "skills": [
        "Software Engineering",
        "Cloud",
        "Java/C#"
      ]
    }
  ]
});

export const OST_SYSTEMS_BSC = createProgramDataset({
  "constName": "OST_SYSTEMS_BSC",
  "prefix": "OST-SYS",
  "university": "OST Ostschweizer Fachhochschule",
  "faculty": "Departement Technik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "OST_BSc_Systemtechnik.pdf",
  "highlights": [
    "Robotik",
    "Embedded Hardware",
    "Automation"
  ],
  "coreTitles": [
    "Analysis I",
    "Lineare Algebra",
    "Physik I",
    "Einführung Systemtechnik",
    "Analysis II",
    "Mechanik I",
    "Elektrotechnik I",
    "Werkstofftechnik"
  ],
  "specTitles": [
    "Regelungstechnik & Robotik",
    "Elektronik & Embedded Hardware",
    "Mechanik & Konstruktion (CAD)",
    "Systemmodellierung & Sensorik",
    "Signalverarbeitung",
    "Automatisierungstechnik",
    "System-Projektarbeit",
    "Bachelorarbeit"
  ],
  "careers": [
    {
      "title": "Mechatronics & Robotics Engineer",
      "desc": "Entwicklung hochpräziser mechatronischer Roboter und Sensorsysteme.",
      "sal": "105.000 CHF – 132.000 CHF",
      "skills": [
        "Robotik",
        "Regelung",
        "Embedded Hardware"
      ]
    }
  ]
});

export const BFH_INFORMATIK_BSC = createProgramDataset({
  "constName": "BFH_INFORMATIK_BSC",
  "prefix": "BFH-INF",
  "university": "Berner Fachhochschule",
  "faculty": "Departement Technik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "BFH_BSc_Informatik.pdf",
  "highlights": [
    "Enterprise Systems",
    "Web APIs",
    "Cyber Security"
  ],
  "coreTitles": [
    "Diskrete Mathematik",
    "Programmierung I",
    "Computersysteme I",
    "Einführung Informatik",
    "Analysis I",
    "Programmierung II",
    "Algorithmen & Datenstrukturen",
    "Theoretische Informatik"
  ],
  "specTitles": [
    "Enterprise Software Systeme",
    "Web-Technologien & REST-APIs",
    "Rechnernetze & Cyber Security",
    "Datenbanken & Data Management",
    "Software Architecture Patterns",
    "Mobile & Cloud Computing",
    "Informatik-Projektarbeit",
    "Bachelorarbeit"
  ],
  "careers": [
    {
      "title": "Software Systems Engineer",
      "desc": "Entwicklung sicherer und robuster Unternehmenssoftware in der Schweiz.",
      "sal": "106.000 CHF – 135.000 CHF",
      "skills": [
        "Enterprise Systems",
        "APIs",
        "Security"
      ]
    }
  ]
});

export const BFH_CYBER_BSC = createProgramDataset({
  "constName": "BFH_CYBER_BSC",
  "prefix": "BFH-CYB",
  "university": "Berner Fachhochschule",
  "faculty": "Departement Technik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "BFH_BSc_Cyber_Security.pdf",
  "highlights": [
    "Threat Intel",
    "Forensics",
    "Kryptographie"
  ],
  "coreTitles": [
    "Mathematik für Security I",
    "Programmieren I (Python/C)",
    "Netzwerkgrundlagen",
    "Einführung Cyber Security",
    "Mathematik II",
    "Programmieren II",
    "Betriebssysteme & Kernel",
    "Kryptographie Basis"
  ],
  "specTitles": [
    "Incident Response & Digitale Forensik",
    "Sichere Software & Secure Coding",
    "Netzwerksicherheit & Firewalls",
    "Moderne Kryptographische Verfahren",
    "Penetration Testing & Ethical Hacking",
    "Security Governance & Risk",
    "Cyber Defense Labor",
    "Bachelorarbeit"
  ],
  "careers": [
    {
      "title": "Cyber Defense Engineer",
      "desc": "Verteidigung kritischer Infrastrukturen gegen Cyberangriffe.",
      "sal": "108.000 CHF – 138.000 CHF",
      "skills": [
        "Forensik",
        "Secure Coding",
        "Kryptographie"
      ]
    }
  ]
});
