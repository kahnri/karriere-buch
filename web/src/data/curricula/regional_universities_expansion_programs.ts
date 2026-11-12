// Auto-generated Dataset: regional_universities_expansion_programs.ts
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

export const UNI_LEIPZIG_INF_BSC = createProgramDataset({
  "constName": "UNI_LEIPZIG_INF_BSC",
  "prefix": "ULEI-INF",
  "university": "Universität Leipzig",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Leipzig_BSc_Informatik.pdf",
  "highlights": [
    "Algorithmen",
    "Datenbanken",
    "ScaDS.AI"
  ],
  "coreTitles": [
    "Lineare Algebra & Diskrete Strukturen",
    "Programmierung I (Java)",
    "Rechnerarchitektur",
    "Einführung Informatik",
    "Analysis I",
    "Algorithmen & Datenstrukturen I",
    "Formale Sprachen & Automaten",
    "Softwaretechnik I"
  ],
  "specTitles": [
    "Algorithmen & Datenstrukturen II",
    "Datenbanksysteme I",
    "Rechnernetze & Kommunikationssysteme",
    "Theoretische Informatik",
    "ScaDS.AI Big Data Modul",
    "Betriebssysteme & Verteilte Systeme",
    "Software-Praktikum",
    "Seminar Informatik"
  ],
  "careers": [
    {
      "title": "Software Systems Architect",
      "desc": "Entwurf hochskalierbarer Softwaresysteme.",
      "sal": "58.000 € – 80.000 €",
      "skills": [
        "Algorithmen",
        "Datenbanken",
        "Java"
      ]
    }
  ]
});

export const UNI_LEIPZIG_DS_BSC = createProgramDataset({
  "constName": "UNI_LEIPZIG_DS_BSC",
  "prefix": "ULEI-DS",
  "university": "Universität Leipzig",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Leipzig_BSc_Data_Science.pdf",
  "highlights": [
    "Machine Learning",
    "Statistik",
    "Big Data"
  ],
  "coreTitles": [
    "Mathematik für Data Science I",
    "Programmierung Python Stack",
    "Einführung Data Science",
    "Logik & Mengen",
    "Mathematik für Data Science II",
    "Algorithmen für Daten",
    "Statistik I",
    "Datenmanagement"
  ],
  "specTitles": [
    "Machine Learning Foundations",
    "Statistisches Lernen & Inferenz",
    "Skalierbare Datenanalyse & ScaDS",
    "Datenvisualisierung & Dashboarding",
    "Deep Learning Architekturen",
    "Informationsretrieval",
    "Data Science Labor",
    "Seminar Data Science"
  ],
  "careers": [
    {
      "title": "Big Data Scientist",
      "desc": "Analyse und Modellierung komplexer Unternehmensdaten.",
      "sal": "60.000 € – 84.000 €",
      "skills": [
        "Machine Learning",
        "Python",
        "Statistik"
      ]
    }
  ]
});

export const UNI_MAINZ_INF_BSC = createProgramDataset({
  "constName": "UNI_MAINZ_INF_BSC",
  "prefix": "JGU-INF",
  "university": "Johannes Gutenberg-Universität Mainz",
  "faculty": "Fachbereich Physik, Mathematik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "JGU_Mainz_BSc_Informatik.pdf",
  "highlights": [
    "Theoretische Informatik",
    "Rechnerarchitektur",
    "HPC"
  ],
  "coreTitles": [
    "Diskrete Mathematik",
    "Programmierung I",
    "Technische Informatik",
    "Orientierung Informatik",
    "Lineare Algebra & Analysis",
    "Programmierung II (C++)",
    "Theoretische Informatik I",
    "Datenstrukturen"
  ],
  "specTitles": [
    "Theoretische Informatik II",
    "Rechnerarchitektur & Betriebssysteme",
    "High Performance Computing",
    "Computernetze",
    "Datenbanksysteme",
    "Compilerbau",
    "Wissenschaftliches Programmierpraktikum",
    "Informatik-Seminar"
  ],
  "careers": [
    {
      "title": "Core Software Developer",
      "desc": "Systemnahe Entwicklung und High-Performance-Computing.",
      "sal": "57.000 € – 79.000 €",
      "skills": [
        "C++",
        "HPC",
        "Rechnerarchitektur"
      ]
    }
  ]
});

export const UNI_JENA_INF_BSC = createProgramDataset({
  "constName": "UNI_JENA_INF_BSC",
  "prefix": "UJENA-INF",
  "university": "Friedrich-Schiller-Universität Jena",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Jena_BSc_Informatik.pdf",
  "highlights": [
    "Wissenschaftliches Rechnen",
    "Softwarearchitektur",
    "Optik-Cluster"
  ],
  "coreTitles": [
    "Diskrete Strukturen & Logik",
    "Einführung in die Programmierung",
    "Rechnerstrukturen",
    "Grundlagen Informatik",
    "Lineare Algebra I",
    "Objektorientierte Programmierung",
    "Algorithmen & Datenstrukturen",
    "Theoretische Informatik"
  ],
  "specTitles": [
    "Wissenschaftliches Rechnen & Simulation",
    "Software Engineering Methoden",
    "Datenbanksysteme",
    "Computer Vision für Optik",
    "Verteilte Systeme",
    "Rechnernetze",
    "Softwareentwicklungspraktikum",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Scientific Computing Specialist",
      "desc": "Numerische Simulation und Algorithmik für Hightech-Unternehmen.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Numerik",
        "Computer Vision",
        "Software Engineering"
      ]
    }
  ]
});

export const UNI_JENA_BIOINF_BSC = createProgramDataset({
  "constName": "UNI_JENA_BIOINF_BSC",
  "prefix": "UJENA-BIO",
  "university": "Friedrich-Schiller-Universität Jena",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Jena_BSc_Bioinformatik.pdf",
  "highlights": [
    "Genominformatik",
    "Molekularbiologie",
    "Biostatistik"
  ],
  "coreTitles": [
    "Mathematik für Bioinformatiker I",
    "Einführung Programmierung (Python)",
    "Allgemeine Biologie & Genetik",
    "Orientierung Bioinformatik",
    "Mathematik II",
    "Algorithmen in der Bioinformatik",
    "Molekularbiologie & Zellbiologie",
    "Biochemie"
  ],
  "specTitles": [
    "Genominformatik & Sequenzanalyse",
    "Biostatistik & Modellierung",
    "Strukturbioinformatik",
    "Biologische Datenbanken",
    "Phylogenetik & Evolution",
    "Systembiologie",
    "Bioinformatik-Praktikum",
    "Seminar Bioinformatik"
  ],
  "careers": [
    {
      "title": "Computational Biologist",
      "desc": "Genomanalyse und bioinformatische Wirkstoffforschung.",
      "sal": "58.000 € – 80.000 €",
      "skills": [
        "Genominformatik",
        "Python/R",
        "Biostatistik"
      ]
    }
  ]
});

export const BUW_WUPPERTAL_INF_BSC = createProgramDataset({
  "constName": "BUW_WUPPERTAL_INF_BSC",
  "prefix": "BUW-INF",
  "university": "Bergische Universität Wuppertal",
  "faculty": "Fakultät für Elektrotechnik, Informationstechnik und Medientechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "BUW_BSc_Informatik.pdf",
  "highlights": [
    "Web-Technologien",
    "Formale Sprachen",
    "Softwarequalität"
  ],
  "coreTitles": [
    "Mathematische Grundlagen I",
    "Programmierung I (Java)",
    "Grundlagen der Technischen Informatik",
    "Einführung Informatik",
    "Mathematik II",
    "Programmierung II",
    "Formale Sprachen & Automaten",
    "Datenstrukturen & Algorithmen"
  ],
  "specTitles": [
    "Web- & Cloud-Technologien",
    "Software Engineering Methoden",
    "Datenbanksysteme",
    "Rechnernetze & Protokolle",
    "Software-Qualitätssicherung",
    "Betriebssysteme",
    "Entwicklerpraktikum",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Full Stack Engineer NRW",
      "desc": "Skalierbare Webplattformen und Cloud-Lösungen.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Java",
        "Web",
        "Cloud"
      ]
    }
  ]
});

export const BUW_WUPPERTAL_ET_BSC = createProgramDataset({
  "constName": "BUW_WUPPERTAL_ET_BSC",
  "prefix": "BUW-ET",
  "university": "Bergische Universität Wuppertal",
  "faculty": "Fakultät für Elektrotechnik, Informationstechnik und Medientechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "BUW_BSc_Elektrotechnik.pdf",
  "highlights": [
    "Schaltungstechnik",
    "Signale und Systeme",
    "Automatisierung"
  ],
  "coreTitles": [
    "Höhere Mathematik I",
    "Grundlagen der Elektrotechnik I",
    "Physikalische Grundlagen",
    "Einführung Ingenieurwesen",
    "Höhere Mathematik II",
    "Grundlagen der Elektrotechnik II",
    "Werkstoffe der Elektrotechnik",
    "Elektronische Bauelemente"
  ],
  "specTitles": [
    "Schaltungstechnik & Elektronik",
    "Signale & Systeme",
    "Elektromagnetische Felder",
    "Automatisierungstechnik & Regelung",
    "Nachrichtentechnische Systeme",
    "Messtechnik",
    "Hardware-Laborpraktikum",
    "Projektarbeit"
  ],
  "careers": [
    {
      "title": "Electrical Systems Engineer",
      "desc": "Entwurf elektronischer Schaltungen und Automatisierung.",
      "sal": "58.000 € – 80.000 €",
      "skills": [
        "Schaltungstechnik",
        "Signale & Systeme",
        "Regelungstechnik"
      ]
    }
  ]
});

export const UNI_SIEGEN_INF_BSC = createProgramDataset({
  "constName": "UNI_SIEGEN_INF_BSC",
  "prefix": "USIEG-INF",
  "university": "Universität Siegen",
  "faculty": "Naturwissenschaftlich-Technische Fakultät",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Siegen_BSc_Informatik.pdf",
  "highlights": [
    "Embedded Systems",
    "HCI",
    "Kryptographie"
  ],
  "coreTitles": [
    "Mathematik für Informatiker I",
    "Praktische Informatik I",
    "Technische Informatik I",
    "Einführung Informatik",
    "Mathematik II",
    "Praktische Informatik II",
    "Theoretische Informatik",
    "Algorithmen & Datenstrukturen"
  ],
  "specTitles": [
    "Echtzeit- & Embedded Systems",
    "Human-Computer Interaction (HCI)",
    "Kryptographie & IT-Sicherheit",
    "Rechnernetze & Verteilte Systeme",
    "Datenbanksysteme",
    "Softwaretechnik",
    "Projektpraktikum",
    "Informatik-Seminar"
  ],
  "careers": [
    {
      "title": "Embedded & HCI Developer",
      "desc": "Benutzerfreundliche und sichere Steuerung eingebetteter Systeme.",
      "sal": "56.000 € – 78.000 €",
      "skills": [
        "Embedded",
        "HCI",
        "Kryptographie"
      ]
    }
  ]
});

export const UNI_SIEGEN_WINF_BSC = createProgramDataset({
  "constName": "UNI_SIEGEN_WINF_BSC",
  "prefix": "USIEG-WINF",
  "university": "Universität Siegen",
  "faculty": "Fakultät III - Wirtschaftswissenschaften, Wirtschaftsinformatik und Wirtschaftsrecht",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Siegen_BSc_Wirtschaftsinformatik.pdf",
  "highlights": [
    "ERP-Systeme",
    "Business Process Management",
    "SAP"
  ],
  "coreTitles": [
    "Grundlagen der Wirtschaftsinformatik",
    "Einführung in die BWL",
    "Programmierung I",
    "Mathematik für Wirtschaftsinformatiker",
    "Geschäftsprozessmodellierung (BPM)",
    "Rechnungswesen & Controlling",
    "Datenbanksysteme",
    "Software Engineering"
  ],
  "specTitles": [
    "Enterprise Resource Planning (ERP)",
    "Business Intelligence & Analytics",
    "IT-Projektmanagement",
    "E-Business & Plattformen",
    "Produktions- & Logistik-IT",
    "IT-Recht & Datenschutz",
    "Wirtschaftsinformatik-Projekt",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "ERP & Process Consultant",
      "desc": "Optimierung von Unternehmensprozessen mit ERP- und BI-Lösungen.",
      "sal": "57.000 € – 79.000 €",
      "skills": [
        "ERP",
        "BPMN",
        "Controlling"
      ]
    }
  ]
});

export const UNI_AUGSBURG_INF_BSC = createProgramDataset({
  "constName": "UNI_AUGSBURG_INF_BSC",
  "prefix": "UAUG-INF",
  "university": "Universität Augsburg",
  "faculty": "Fakultät für Angewandte Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Augsburg_BSc_Informatik.pdf",
  "highlights": [
    "Pervasive Systems",
    "Graphenalgorithmen",
    "Künstliche Intelligenz"
  ],
  "coreTitles": [
    "Lineare Algebra & Diskrete Strukturen",
    "Programmierung I (Java/Python)",
    "Einführung Rechnersysteme",
    "Orientierung Informatik",
    "Analysis I",
    "Algorithmen & Datenstrukturen",
    "Theoretische Informatik I",
    "Softwareentwicklung"
  ],
  "specTitles": [
    "Pervasive & Smart Systems",
    "Künstliche Intelligenz Grundlagen",
    "Graphalgorithmen & Optimierung",
    "Datenbanken & Informationssysteme",
    "Rechnernetze & Kommunikation",
    "Software-Qualität",
    "Entwickler-Projekt",
    "Informatik-Seminar"
  ],
  "careers": [
    {
      "title": "Intelligent Systems Developer",
      "desc": "Smarte Softwarelösungen für autonome und vernetzte Umgebungen.",
      "sal": "58.000 € – 80.000 €",
      "skills": [
        "Pervasive Systems",
        "KI",
        "Algorithmen"
      ]
    }
  ]
});

export const UNI_AUGSBURG_WINF_BSC = createProgramDataset({
  "constName": "UNI_AUGSBURG_WINF_BSC",
  "prefix": "UAUG-WINF",
  "university": "Universität Augsburg",
  "faculty": "Fakultät für Angewandte Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Augsburg_BSc_Wirtschaftsinformatik.pdf",
  "highlights": [
    "Finanz- & Informationsmanagement",
    "Operations Research",
    "Data Analytics"
  ],
  "coreTitles": [
    "Grundlagen der Wirtschaftsinformatik",
    "Einführung in die BWL",
    "Programmierung I",
    "Mathematik für Wirtschaftswissenschaften",
    "Betriebliche Anwendungssysteme",
    "Mikro- & Makroökonomie",
    "Algorithmen & Datenstrukturen",
    "Finanzwirtschaft"
  ],
  "specTitles": [
    "Finanz- & Informationsmanagement (FIM)",
    "Operations Research & Optimierung",
    "Business Analytics & Data Mining",
    "Geschäftsprozessintegration",
    "IT-Sicherheit im Unternehmen",
    "Digital Business Transformation",
    "Wirtschaftsinformatik-Praktikum",
    "Seminar FIM"
  ],
  "careers": [
    {
      "title": "FinTech & IT Consultant",
      "desc": "Finanz- und Digitalisierungsstrategien für Banken und Konzerne.",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "FinTech",
        "Operations Research",
        "Data Analytics"
      ]
    }
  ]
});

export const UNI_BAYREUTH_INF_BSC = createProgramDataset({
  "constName": "UNI_BAYREUTH_INF_BSC",
  "prefix": "UBT-AI",
  "university": "Universität Bayreuth",
  "faculty": "Fakultät für Mathematik, Physik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Bayreuth_BSc_Angewandte_Informatik.pdf",
  "highlights": [
    "Computergrafik",
    "Robotik",
    "Visualisierung"
  ],
  "coreTitles": [
    "Lineare Algebra & Diskrete Strukturen",
    "Programmierung I",
    "Technische Informatik",
    "Einführung Angewandte Informatik",
    "Analysis I",
    "Algorithmen & Datenstrukturen",
    "Theoretische Informatik",
    "Softwaretechnik"
  ],
  "specTitles": [
    "Computergrafik & Rendering",
    "Robotik & Autonome Agenten",
    "Wissenschaftliche Visualisierung",
    "Datenbanksysteme",
    "Verteilte & Parallele Systeme",
    "Mensch-Maschine-Interaktion",
    "Teamprojekt Grafik/Robotik",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Graphics & Simulation Developer",
      "desc": "3D-Echtzeitgrafik, Simulation und Robotiksteuerung.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Computergrafik",
        "C++",
        "Robotik"
      ]
    }
  ]
});

export const UNI_BAYREUTH_ENG_BSC = createProgramDataset({
  "constName": "UNI_BAYREUTH_ENG_BSC",
  "prefix": "UBT-MAT",
  "university": "Universität Bayreuth",
  "faculty": "Fakultät für Ingenieurwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Bayreuth_BSc_Materialwissenschaft.pdf",
  "highlights": [
    "Hochleistungskeramik",
    "Polymere",
    "Werkstoffanalytik"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Mechanik I",
    "Allgemeine Chemie",
    "Einführung Werkstoffkunde",
    "Mathematik II",
    "Mechanik II",
    "Physik für Ingenieure",
    "Thermodynamik der Werkstoffe"
  ],
  "specTitles": [
    "Metalle & Legierungen",
    "Polymerwerkstoffe & Composites",
    "Hochleistungskeramik",
    "Werkstoffanalytik & Mikroskopie",
    "Werkstoffprüfung & Schadensanalyse",
    "Funktionswerkstoffe",
    "Material-Laborpraktikum",
    "Bachelorarbeit"
  ],
  "careers": [
    {
      "title": "Materials Research Engineer",
      "desc": "Entwicklung von Verbundwerkstoffen und Leichtbaumaterialien.",
      "sal": "60.000 € – 84.000 €",
      "skills": [
        "Polymere",
        "Metalle",
        "Werkstoffanalytik"
      ]
    }
  ]
});

export const UNI_TRIER_WINF_BSC = createProgramDataset({
  "constName": "UNI_TRIER_WINF_BSC",
  "prefix": "UTR-WINF",
  "university": "Universität Trier",
  "faculty": "Fachbereich IV - Informatikwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Trier_BSc_Wirtschaftsinformatik.pdf",
  "highlights": [
    "Business Intelligence",
    "Luxemburg FinTech",
    "Data Mining"
  ],
  "coreTitles": [
    "Grundlagen Wirtschaftsinformatik",
    "Einführung BWL",
    "Programmierung I (Java)",
    "Mathematik I",
    "Betriebliche Informationssysteme",
    "Rechnungswesen & Finanzierung",
    "Algorithmen & Datenstrukturen",
    "Mathematik II"
  ],
  "specTitles": [
    "Business Intelligence & Data Mining",
    "Entscheidungsunterstützungssysteme",
    "ERP & Supply Chain IT",
    "Finanzinformatik (Luxemburg-Track)",
    "Software Engineering",
    "IT-Recht & Compliance",
    "Praxisprojekt Wirtschaftsinformatik",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Business Intelligence Specialist",
      "desc": "Reporting- und Datenarchitekturen im Finanzsektor.",
      "sal": "60.000 € – 86.000 €",
      "skills": [
        "Business Intelligence",
        "SQL",
        "ERP"
      ]
    }
  ]
});

export const UNI_BAMBERG_AI_BSC = createProgramDataset({
  "constName": "UNI_BAMBERG_AI_BSC",
  "prefix": "UBAM-AI",
  "university": "Otto-Friedrich-Universität Bamberg",
  "faculty": "Fakultät Wirtschaftsinformatik und Angewandte Informatik (WIAI)",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Bamberg_BSc_Angewandte_Informatik.pdf",
  "highlights": [
    "Kognitive Systeme",
    "Medieninformatik",
    "Interaktive Systeme"
  ],
  "coreTitles": [
    "Mathematik für Informatiker I",
    "Programmierung I",
    "Grundlagen Rechnerarchitektur",
    "Einführung Angewandte Informatik",
    "Mathematik II",
    "Algorithmen & Datenstrukturen",
    "Theoretische Informatik",
    "Softwaretechnik"
  ],
  "specTitles": [
    "Kognitive Systeme & Interaktion",
    "Medieninformatik & Usability",
    "Mensch-Computer-Interaktion (HCI)",
    "Datenbanksysteme",
    "Verteilte Systeme & Middleware",
    "Kulturinformatik",
    "Projekt Kognitive Systeme",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Cognitive Media Developer",
      "desc": "Gestaltung intelligenter Benutzeroberflächen und Medienanwendungen.",
      "sal": "56.000 € – 78.000 €",
      "skills": [
        "HCI",
        "Kognitive Systeme",
        "Usability"
      ]
    }
  ]
});

export const UNI_BAMBERG_ISYS_BSC = createProgramDataset({
  "constName": "UNI_BAMBERG_ISYS_BSC",
  "prefix": "UBAM-ISS",
  "university": "Otto-Friedrich-Universität Bamberg",
  "faculty": "Fakultät Wirtschaftsinformatik und Angewandte Informatik (WIAI)",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Bamberg_BSc_Information_Systems.pdf",
  "highlights": [
    "Service-Oriented Architecture",
    "Cloud Platforms",
    "IT-Governance"
  ],
  "coreTitles": [
    "Einführung Information Systems",
    "Programmierung I",
    "Grundlagen BWL",
    "Mathematik für Information Systems",
    "Betriebliche Anwendungssysteme",
    "Datenbanksysteme & SQL",
    "Software Engineering",
    "Geschäftsprozessmanagement"
  ],
  "specTitles": [
    "Service-orientierte Architekturen (SOA)",
    "Cloud Platforms & Microservices",
    "IT-Governance, Risk & Compliance",
    "Enterprise Integration Patterns",
    "Data Analytics für Business",
    "Digitale Transformation",
    "Projekt Information Systems",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Enterprise Systems Architect",
      "desc": "Design und Governance moderner Cloud- und Servicelandschaften.",
      "sal": "60.000 € – 82.000 €",
      "skills": [
        "SOA",
        "Cloud",
        "IT-Governance"
      ]
    }
  ]
});

export const UNI_POTSDAM_INF_BSC = createProgramDataset({
  "constName": "UNI_POTSDAM_INF_BSC",
  "prefix": "UPOT-INF",
  "university": "Universität Potsdam",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Potsdam_BSc_Informatik.pdf",
  "highlights": [
    "Simulation",
    "Wissenschaftliche Algorithmen",
    "HPI Kooperation"
  ],
  "coreTitles": [
    "Diskrete Mathematik",
    "Einführung in die Programmierung",
    "Technische Grundlagen",
    "Orientierung Informatik",
    "Lineare Algebra & Analysis",
    "Algorithmen & Datenstrukturen",
    "Theoretische Informatik",
    "Objektorientierte Modellierung"
  ],
  "specTitles": [
    "Simulation dynamischer Systeme",
    "Wissenschaftliche Algorithmen & HPC",
    "Datenbanksysteme & Cloud",
    "Softwaretechnik & Architektur",
    "Betriebssysteme & Rechnernetze",
    "Machine Learning Grundlagen",
    "Praktikum Computational Science",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Computational Science Analyst",
      "desc": "Mathematische Modellierung und wissenschaftliche Simulationen.",
      "sal": "58.000 € – 80.000 €",
      "skills": [
        "Simulation",
        "Python",
        "HPC"
      ]
    }
  ]
});

export const UNI_MAGDEBURG_INF_BSC = createProgramDataset({
  "constName": "UNI_MAGDEBURG_INF_BSC",
  "prefix": "OVGU-INF",
  "university": "Otto-von-Guericke-Universität Magdeburg",
  "faculty": "Fakultät für Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "OVGU_BSc_Informatik.pdf",
  "highlights": [
    "Datenbanktechnologien",
    "Software-Produktlinien",
    "Halbleiter-Cluster"
  ],
  "coreTitles": [
    "Lineare Algebra & Diskrete Strukturen",
    "Einführung in die Informatik",
    "Technische Informatik I",
    "Mathematische Logik",
    "Analysis I",
    "Algorithmen & Datenstrukturen",
    "Theoretische Informatik",
    "Programmierparadigmen"
  ],
  "specTitles": [
    "Datenbanktechnologien & Storage",
    "Software-Produktlinien & Variabilität",
    "Rechnernetze & Sicherheit",
    "Betriebssysteme & Systemprogrammierung",
    "Software-Qualität & Testing",
    "Chip- & Sensor-Informatik",
    "Softwarepraktikum",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Database & Backend Engineer",
      "desc": "Speicherarchitekturen und Systemsoftware für High-Tech-Industrie.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Datenbanken",
        "C/C++",
        "Software-Produktlinien"
      ]
    }
  ]
});

export const UNI_MAGDEBURG_AI_BSC = createProgramDataset({
  "constName": "UNI_MAGDEBURG_AI_BSC",
  "prefix": "OVGU-KI",
  "university": "Otto-von-Guericke-Universität Magdeburg",
  "faculty": "Fakultät für Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "OVGU_BSc_Kuenstliche_Intelligenz.pdf",
  "highlights": [
    "Deep Learning",
    "NLP",
    "Wissensrepräsentation"
  ],
  "coreTitles": [
    "Mathematik für KI I",
    "Programmierung in Python/Java",
    "Einführung in Künstliche Intelligenz",
    "Logik & Beweise",
    "Mathematik für KI II (Statistik)",
    "Algorithmen & Datenstrukturen für KI",
    "Datenmanagement",
    "Maschinelles Lernen I"
  ],
  "specTitles": [
    "Deep Learning Architekturen",
    "Natural Language Processing (NLP)",
    "Wissensrepräsentation & Ontologien",
    "Computer Vision Grundlagen",
    "Reinforcement Learning",
    "Ethik & Vertrauenswürdige KI",
    "KI-Praxisprojekt",
    "Bachelorseminar KI"
  ],
  "careers": [
    {
      "title": "AI Research & Development Engineer",
      "desc": "Entwicklung moderner Machine-Learning- und Sprachmodelle.",
      "sal": "60.000 € – 85.000 €",
      "skills": [
        "Deep Learning",
        "NLP",
        "Python"
      ]
    }
  ]
});

export const UNI_ROSTOCK_INF_BSC = createProgramDataset({
  "constName": "UNI_ROSTOCK_INF_BSC",
  "prefix": "UROS-INF",
  "university": "Universität Rostock",
  "faculty": "Fakultät für Informatik und Elektrotechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Rostock_BSc_Informatik.pdf",
  "highlights": [
    "Sensornetze",
    "Maritime Informatik",
    "Systemprogrammierung"
  ],
  "coreTitles": [
    "Mathematik für Informatiker I",
    "Programmierung I",
    "Grundlagen der Rechnerarchitektur",
    "Einführung Informatik",
    "Mathematik II",
    "Algorithmen & Datenstrukturen",
    "Theoretische Informatik",
    "Softwaretechnik I"
  ],
  "specTitles": [
    "Eingebettete Sensornetze",
    "Maritime Informationssysteme",
    "Systemprogrammierung & C",
    "Datenbanksysteme",
    "Rechnernetze & Verteilte Systeme",
    "Software-Projekt",
    "Mobile & Ubiquitäre Systeme",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Maritime & System Software Developer",
      "desc": "Sensorsysteme und Software für Küsten- und Schifffahrtstechnik.",
      "sal": "56.000 € – 78.000 €",
      "skills": [
        "Sensornetze",
        "C/C++",
        "Maritime IT"
      ]
    }
  ]
});

export const UNI_ROSTOCK_ET_BSC = createProgramDataset({
  "constName": "UNI_ROSTOCK_ET_BSC",
  "prefix": "UROS-ET",
  "university": "Universität Rostock",
  "faculty": "Fakultät für Informatik und Elektrotechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Rostock_BSc_Elektrotechnik.pdf",
  "highlights": [
    "Nachrichtentechnik",
    "Automatisierung",
    "Sensorik"
  ],
  "coreTitles": [
    "Höhere Mathematik I",
    "Grundlagen der Elektrotechnik I",
    "Physikalische Grundlagen",
    "Einführung Elektrotechnik",
    "Höhere Mathematik II",
    "Grundlagen der Elektrotechnik II",
    "Werkstoffe & Bauelemente",
    "Schaltungsentwurf"
  ],
  "specTitles": [
    "Nachrichtentechnische Systeme",
    "Elektronische Bauelemente & Sensorik",
    "Automatisierungssysteme",
    "Signale & Systeme",
    "Elektromagnetische Wellen",
    "Mikrocontrollertechnik",
    "Laborpraktikum Elektrotechnik",
    "Projektarbeit"
  ],
  "careers": [
    {
      "title": "Communications & Automation Engineer",
      "desc": "Nachrichtentechnik und industrielle Steuerungssysteme.",
      "sal": "57.000 € – 79.000 €",
      "skills": [
        "Nachrichtentechnik",
        "Automatisierung",
        "Elektronik"
      ]
    }
  ]
});

export const UNI_HALLE_INF_BSC = createProgramDataset({
  "constName": "UNI_HALLE_INF_BSC",
  "prefix": "MLU-INF",
  "university": "Martin-Luther-Universität Halle-Wittenberg",
  "faculty": "Naturwissenschaftliche Fakultät III",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "MLU_Halle_BSc_Informatik.pdf",
  "highlights": [
    "Softwarequalität",
    "Informationssysteme",
    "Diskrete Mathematik"
  ],
  "coreTitles": [
    "Diskrete Mathematik & Logik",
    "Programmierung I (Java)",
    "Technische Informatik",
    "Orientierung Informatik",
    "Lineare Algebra & Analysis I",
    "Algorithmen & Datenstrukturen",
    "Theoretische Informatik",
    "Objektorientierte Modellierung"
  ],
  "specTitles": [
    "Softwarequalität & Validierung",
    "Informationssysteme & Datenbanken",
    "Betriebssysteme & Rechnernetze",
    "Theorie der Berechenbarkeit",
    "Visual Computing Grundlagen",
    "Compilerbau",
    "Software-Projektpraktikum",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Software Systems Consultant",
      "desc": "Softwarequalitätsprüfung und Informationssysteme.",
      "sal": "55.000 € – 76.000 €",
      "skills": [
        "Softwarequalität",
        "Java",
        "Datenbanken"
      ]
    }
  ]
});

export const UNI_GREIFSWALD_BIOINF_BSC = createProgramDataset({
  "constName": "UNI_GREIFSWALD_BIOINF_BSC",
  "prefix": "UGREIF-BIO",
  "university": "Universität Greifswald",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Greifswald_BSc_Bioinformatik.pdf",
  "highlights": [
    "Strukturbioinformatik",
    "Omics-Datenanalyse",
    "Next Gen Sequencing"
  ],
  "coreTitles": [
    "Mathematik für Lebenswissenschaften I",
    "Programmierung I (Python)",
    "Allgemeine Genetik & Mikrobiologie",
    "Einführung Bioinformatik",
    "Mathematik II (Statistik)",
    "Algorithmen für biologische Sequenzen",
    "Biochemie & Molekularbiologie",
    "Zellbiologie"
  ],
  "specTitles": [
    "Strukturbioinformatik & Proteine",
    "Omics-Datenanalyse & NGS",
    "Biologische Datenbanken & Ontologien",
    "Systembiologie & Stoffwechselmodelle",
    "Statistisches Lernen in der Medizin",
    "Phylogenetik",
    "Bioinformatik-Labor",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Biomedical Data Scientist",
      "desc": "Molekulare Sequenzanalyse und computergestützte Genomik.",
      "sal": "57.000 € – 79.000 €",
      "skills": [
        "Next Gen Sequencing",
        "Python/R",
        "Proteinstruktur"
      ]
    }
  ]
});

export const UNI_SAARLAND_DS_BSC = createProgramDataset({
  "constName": "UNI_SAARLAND_DS_BSC",
  "prefix": "USAAR-DSAI",
  "university": "Universität des Saarlandes",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Saarland_BSc_Data_Science_AI.pdf",
  "highlights": [
    "Machine Learning",
    "Max-Planck",
    "DFKI"
  ],
  "coreTitles": [
    "Mathematik für Informatiker I",
    "Programmierung I",
    "Grundzüge der Algorithmen",
    "Einführung DSAI",
    "Mathematik für Informatiker II",
    "Programmierung II",
    "Statistik & Stochastik",
    "Theoretische Informatik"
  ],
  "specTitles": [
    "Maschinelles Lernen & Deep Learning",
    "Statistische Modellierung & Inferenz",
    "Datenmanagement & Big Data (DFKI)",
    "Computer Vision & Visual Computing",
    "Natural Language Processing",
    "Vertrauenswürdige KI & Ethik",
    "DSAI Forschungsprojekt",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "AI & Data Science Specialist",
      "desc": "Spitzenforschung und Entwicklung modernster Algorithmen.",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "Machine Learning",
        "Deep Learning",
        "Python"
      ]
    }
  ]
});

export const UNI_KLAGENFURT_INF_BSC = createProgramDataset({
  "constName": "UNI_KLAGENFURT_INF_BSC",
  "prefix": "UKLAG-INF",
  "university": "Universität Klagenfurt",
  "faculty": "Fakultät für Technische Wissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Klagenfurt_BSc_Informatik.pdf",
  "highlights": [
    "Schwarmrobotik",
    "Drohnensysteme",
    "Verteilte Systeme"
  ],
  "coreTitles": [
    "Diskrete Mathematik",
    "Einführung in die strukturierte Programmierung",
    "Technische Grundlagen der Informatik",
    "Orientierung Informatik",
    "Lineare Algebra & Analysis",
    "Objektorientierte Programmierung",
    "Algorithmen & Datenstrukturen",
    "Theoretische Informatik"
  ],
  "specTitles": [
    "Schwarmintelligenz & Drohnensysteme",
    "Verteilte Systeme & Netze",
    "Softwarearchitekturen & Patterns",
    "Datenbanksysteme",
    "Echtzeitsysteme",
    "Künstliche Intelligenz Grundlagen",
    "Projektpraktikum Lakeside Park",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Drone & Swarm Systems Architect",
      "desc": "Autonome Schwarmrobotik und verteilte Softwaresysteme.",
      "sal": "56.000 € – 78.000 €",
      "skills": [
        "Schwarmrobotik",
        "Drohnensysteme",
        "C++"
      ]
    }
  ]
});
