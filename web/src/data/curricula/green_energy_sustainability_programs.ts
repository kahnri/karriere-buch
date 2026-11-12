// Auto-generated Dataset: green_energy_sustainability_programs.ts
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

export const TUM_ERNEUERBARE_ENERGIE_BSC = createProgramDataset({
  "constName": "TUM_ERNEUERBARE_ENERGIE_BSC",
  "prefix": "TUM-EE",
  "university": "Technische Universität München",
  "faculty": "TUM School of Engineering and Design",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUM_BSc_Erneuerbare_Energien.pdf",
  "highlights": [
    "Photovoltaik",
    "Windkraft",
    "Smart Grids"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Thermodynamik I",
    "Physikalische Grundlagen",
    "Einführung Erneuerbare Energien",
    "Höhere Mathematik II",
    "Strömungsmechanik",
    "Elektrotechnik Grundlagen",
    "Werkstoffe der Energietechnik"
  ],
  "specTitles": [
    "Photovoltaische Systeme",
    "Windenergieanlagen",
    "Elektrische Netze & Speicher",
    "Energiewirtschaft & Recht",
    "Wasserstofftechnologie",
    "Thermodynamik II",
    "Leistungselektronik",
    "Projektierung Erneuerbare Energien"
  ],
  "careers": [
    {
      "title": "Renewable Energy Engineer",
      "desc": "Planung und Bau von Großanlagen für Solar- und Windenergie.",
      "sal": "60.000 € – 85.000 €",
      "skills": [
        "Photovoltaik",
        "Windenergie",
        "Netzanschluss"
      ]
    }
  ]
});

export const RWTH_UMWELTINGENIEUR_BSC = createProgramDataset({
  "constName": "RWTH_UMWELTINGENIEUR_BSC",
  "prefix": "RWTH-UI",
  "university": "RWTH Aachen University",
  "faculty": "Fakultät für Bauingenieurwesen",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "RWTH_BSc_Umweltingenieurwissenschaften.pdf",
  "highlights": [
    "Siedlungswasser",
    "Geotechnik",
    "Hydrologie"
  ],
  "coreTitles": [
    "Mathematik I",
    "Mechanik I (Statik)",
    "Chemie für Umweltingenieure",
    "Einführung Umweltwissenschaften",
    "Mathematik II",
    "Mechanik II (Elastostatik)",
    "Hydraulik & Strömung",
    "Geologie & Boden"
  ],
  "specTitles": [
    "Siedlungswasserwirtschaft",
    "Geotechnik & Grundbau",
    "Hydrologie & Wasserbau",
    "Umweltanalytik",
    "Abfall- & Kreislaufwirtschaft",
    "Klimaresiliente Stadtplanung",
    "GIS im Umweltwesen",
    "Umweltlabor"
  ],
  "careers": [
    {
      "title": "Environmental Systems Engineer",
      "desc": "Infrastruktur- und Wassermanagement für nachhaltige Städte.",
      "sal": "58.000 € – 80.000 €",
      "skills": [
        "Wasserwirtschaft",
        "Geotechnik",
        "GIS"
      ]
    }
  ]
});

export const KIT_BIO_CHEMIEING_BSC = createProgramDataset({
  "constName": "KIT_BIO_CHEMIEING_BSC",
  "prefix": "KIT-CIW",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "Fakultät für Chemieingenieurwesen und Verfahrenstechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "KIT_BSc_Chemieingenieurwesen_VT.pdf",
  "highlights": [
    "Reaktionstechnik",
    "Thermodynamik",
    "Bioverfahrenstechnik"
  ],
  "coreTitles": [
    "Höhere Mathematik I",
    "Allgemeine & Anorganische Chemie",
    "Physik für Ingenieure",
    "Einführung Verfahrenstechnik",
    "Höhere Mathematik II",
    "Organische Chemie",
    "Thermodynamik I",
    "Mechanische Verfahrenstechnik"
  ],
  "specTitles": [
    "Chemische Reaktionstechnik",
    "Thermische Verfahrenstechnik",
    "Bioverfahrenstechnik",
    "Trennprozesse",
    "Transportphänomene",
    "Strömungsmechanik",
    "Prozessautomatisierung",
    "Verfahrenstechnisches Labor"
  ],
  "careers": [
    {
      "title": "Process & Chemical Engineer",
      "desc": "Entwicklung und Skalierung chemischer und biotechnologischer Prozesse.",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "Reaktionstechnik",
        "Thermodynamik",
        "Bioverfahren"
      ]
    }
  ]
});

export const TU_BERLIN_ENERGIE_BSC = createProgramDataset({
  "constName": "TU_BERLIN_ENERGIE_BSC",
  "prefix": "TUB-EVT",
  "university": "Technische Universität Berlin",
  "faculty": "Fakultät III - Prozesswissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUB_BSc_Energie_Verfahrenstechnik.pdf",
  "highlights": [
    "Energiewandlung",
    "Wärmeübertragung",
    "Turbomaschinen"
  ],
  "coreTitles": [
    "Lineare Algebra & Analysis I",
    "Thermodynamik I",
    "Physik",
    "Einführung Energietechnik",
    "Analysis II für Ingenieure",
    "Thermodynamik II",
    "Konstruktionsgrundlagen",
    "Werkstoffkunde"
  ],
  "specTitles": [
    "Wärme- & Stoffübertragung",
    "Strömungsmechanik",
    "Energiewandlungssysteme",
    "Turbomaschinen",
    "Verbrennungsprozesse",
    "Erneuerbare Energietechnologien",
    "Elektrische Antriebe",
    "Energielabor"
  ],
  "careers": [
    {
      "title": "Energy Systems Planner",
      "desc": "Planung und Optimierung moderner Kraftwerks- und Energiesysteme.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Thermodynamik",
        "Wärmeübertragung",
        "Turbinen"
      ]
    }
  ]
});

export const TU_DARMSTADT_UMWELTING_BSC = createProgramDataset({
  "constName": "TU_DARMSTADT_UMWELTING_BSC",
  "prefix": "TUD-UIW",
  "university": "Technische Universität Darmstadt",
  "faculty": "Fachbereich Bau- und Umweltingenieurwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUD_BSc_Umweltingenieurwissenschaften.pdf",
  "highlights": [
    "Kreislaufwirtschaft",
    "Klimaresilienz",
    "Abfalltechnik"
  ],
  "coreTitles": [
    "Mathematik I",
    "Technische Mechanik I",
    "Umweltchemie & Biologie",
    "Orientierung Umweltingenieur",
    "Mathematik II",
    "Technische Mechanik II",
    "Hydraulik",
    "Baustoffe & Werkstoffe"
  ],
  "specTitles": [
    "Kreislaufwirtschaft & Recycling",
    "Siedlungswasserwirtschaft",
    "Klimaresiliente Infrastruktur",
    "Umweltmesstechnik",
    "Geotechnik",
    "Abfallverwertung",
    "Statik & Tragwerke",
    "Projekt Umweltplanung"
  ],
  "careers": [
    {
      "title": "Circular Infrastructure Engineer",
      "desc": "Nachhaltiges Ressourcenmanagement und Infrastrukturbau.",
      "sal": "57.000 € – 79.000 €",
      "skills": [
        "Kreislaufwirtschaft",
        "Wasserbau",
        "Klimaschutz"
      ]
    }
  ]
});

export const TU_DRESDEN_WASSER_BSC = createProgramDataset({
  "constName": "TU_DRESDEN_WASSER_BSC",
  "prefix": "TUDD-WW",
  "university": "Technische Universität Dresden",
  "faculty": "Fakultät Umweltwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUDD_BSc_Wasserwirtschaft.pdf",
  "highlights": [
    "Hydromechanik",
    "Flussbau",
    "Grundwasser"
  ],
  "coreTitles": [
    "Mathematik für Umweltwissenschaften I",
    "Hydromechanik I",
    "Meteorologie & Klimatologie",
    "Einführung Wasserwirtschaft",
    "Mathematik II",
    "Hydromechanik II",
    "Hydrogeologie",
    "Wasserchemie"
  ],
  "specTitles": [
    "Flussgebietsmanagement & Hochwasserschutz",
    "Siedlungswasserwirtschaft",
    "Grundwassermodellierung",
    "Gewässerökologie",
    "Wasseraufbereitung",
    "Talsperrenbau",
    "Hydro-Informatik",
    "Feldmesspraktikum"
  ],
  "careers": [
    {
      "title": "Hydro Science Specialist",
      "desc": "Wassermanagement, Hochwasserschutz und Renaturierung.",
      "sal": "56.000 € – 78.000 €",
      "skills": [
        "Hydrologie",
        "Hochwasserschutz",
        "Grundwassermodellierung"
      ]
    }
  ]
});

export const UNI_STUTTGART_ERNEUERBARE_BSC = createProgramDataset({
  "constName": "UNI_STUTTGART_ERNEUERBARE_BSC",
  "prefix": "USTG-EE",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät Energie-, Verfahrens- und Biotechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Stuttgart_BSc_Erneuerbare_Energien.pdf",
  "highlights": [
    "Windkraft",
    "Wasserstoff",
    "Energiespeicher"
  ],
  "coreTitles": [
    "Höhere Mathematik I",
    "Technische Mechanik I",
    "Thermodynamik I",
    "Einführung Erneuerbare Energien",
    "Höhere Mathematik II",
    "Technische Mechanik II",
    "Strömungsmechanik",
    "Elektrotechnik I"
  ],
  "specTitles": [
    "Windenergieanlagen & Aerodynamik",
    "Wasserstoff- & Brennstoffzellentechnik",
    "Photovoltaik & Solarthermie",
    "Elektrische Energiespeicher",
    "Kraftwerkstechnik & Netze",
    "Wärmeübertragung",
    "Regenerative Energiesysteme",
    "Fachpraktikum"
  ],
  "careers": [
    {
      "title": "Clean Energy Technologist",
      "desc": "Entwicklung von Windkraft- und Wasserstoffsystemen.",
      "sal": "60.000 € – 84.000 €",
      "skills": [
        "Windenergie",
        "Wasserstoff",
        "Brennstoffzellen"
      ]
    }
  ]
});

export const UNI_KASSEL_UMWELTING_BSC = createProgramDataset({
  "constName": "UNI_KASSEL_UMWELTING_BSC",
  "prefix": "KAS-UI",
  "university": "Universität Kassel",
  "faculty": "Fachbereich Bauingenieur- und Umweltingenieurwesen",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Uni_Kassel_BSc_Umweltingenieurwesen.pdf",
  "highlights": [
    "Dezentrale Energien",
    "Bauphysik",
    "Ökologie"
  ],
  "coreTitles": [
    "Mathematik I",
    "Mechanik I",
    "Umweltökologie & Biologie",
    "Einführung Umweltingenieurwesen",
    "Mathematik II",
    "Mechanik II",
    "Bauphysik & Akustik",
    "Hydraulik"
  ],
  "specTitles": [
    "Dezentrale Energiewandlung",
    "Siedlungswasserbau",
    "Ressourceneffizienz",
    "Umweltrecht & Planung",
    "Geotechnik",
    "Sanierungstechnik",
    "Nachhaltiges Bauen",
    "Laborprojekt"
  ],
  "careers": [
    {
      "title": "Sustainable Tech Consultant",
      "desc": "Ökologische Gebäude- und Infrastrukturberatung.",
      "sal": "55.000 € – 76.000 €",
      "skills": [
        "Dezentrale Energien",
        "Bauphysik",
        "Ökologie"
      ]
    }
  ]
});

export const TU_FREIBERG_GEOING_BSC = createProgramDataset({
  "constName": "TU_FREIBERG_GEOING_BSC",
  "prefix": "TUBAF-GEO",
  "university": "TU Bergakademie Freiberg",
  "faculty": "Fakultät für Geowissenschaften, Geotechnik und Bergbau",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUBAF_BSc_Geoengineering_Bergbau.pdf",
  "highlights": [
    "Tiefbohrtechnik",
    "Rohstoffaufbereitung",
    "Geotechnik"
  ],
  "coreTitles": [
    "Höhere Mathematik I",
    "Technische Mechanik I",
    "Allgemeine Geologie",
    "Einführung Bergbau",
    "Höhere Mathematik II",
    "Technische Mechanik II",
    "Mineralogie & Lagerstätten",
    "Strömungsmechanik"
  ],
  "specTitles": [
    "Tiefbohr- & Gewinnungstechnik",
    "Mineralische Aufbereitung",
    "Boden- & Felsmechanik",
    "Markscheidewesen & GIS",
    "Tunnelbau & Hohlraumgeotechnik",
    "Sprengtechnik",
    "Umweltgeotechnik",
    "Grubenpraktikum"
  ],
  "careers": [
    {
      "title": "Mining & Geotechnical Engineer",
      "desc": "Sicherung kritischer Rohstoffe und Geotechnik.",
      "sal": "62.000 € – 90.000 €",
      "skills": [
        "Tiefbohrtechnik",
        "Aufbereitung",
        "Felsmechanik"
      ]
    }
  ]
});

export const TU_BRAUNSCHWEIG_UMWELTING_BSC = createProgramDataset({
  "constName": "TU_BRAUNSCHWEIG_UMWELTING_BSC",
  "prefix": "TUBS-UI",
  "university": "Technische Universität Braunschweig",
  "faculty": "Fakultät Architektur, Bauingenieurwesen und Umweltwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TU_Braunschweig_BSc_Umweltingenieurwesen.pdf",
  "highlights": [
    "Gewässergüte",
    "Schadstofftransport",
    "Bauanlytik"
  ],
  "coreTitles": [
    "Mathematik I für Bau- und Umweltingenieure",
    "Statik I",
    "Chemie für Ingenieure",
    "Einführung Umweltwesen",
    "Mathematik II",
    "Statik II",
    "Hydraulik & Hydrologie",
    "Bauphysik"
  ],
  "specTitles": [
    "Gewässergüte & Ökologie",
    "Schadstofftransport & Modellierung",
    "Siedlungsentwässerung",
    "Geotechnik im Umweltbereich",
    "Bauen im Bestand & Ökobilanz",
    "GIS & Umweltinformationssysteme",
    "Wasserbau",
    "Umweltprojekt"
  ],
  "careers": [
    {
      "title": "Eco-Infrastructure Project Leader",
      "desc": "Leitung umweltrelevanter Großprojekte im Wasser- und Tiefbau.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Gewässergüte",
        "Statik",
        "GIS"
      ]
    }
  ]
});

export const LUH_HANNOVER_ENERGIE_BSC = createProgramDataset({
  "constName": "LUH_HANNOVER_ENERGIE_BSC",
  "prefix": "LUH-ET",
  "university": "Leibniz Universität Hannover",
  "faculty": "Fakultät für Maschinenbau",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "LUH_BSc_Energietechnik.pdf",
  "highlights": [
    "Hochspannung",
    "Elektrische Antriebe",
    "Thermische Kraftprozesse"
  ],
  "coreTitles": [
    "Mathematik I für Ingenieure",
    "Thermodynamik I",
    "Technische Mechanik I",
    "Einführung Energietechnik",
    "Mathematik II",
    "Thermodynamik II",
    "Elektrotechnik I",
    "Werkstoffkunde"
  ],
  "specTitles": [
    "Hochspannungstechnik",
    "Elektrische Antriebe & Maschinen",
    "Thermische Kraftprozesse & Turbomaschinen",
    "Wärmepumpen & Kältetechnik",
    "Energiewirtschaft & Netzregelung",
    "Regenerative Energiesysteme",
    "Regelungstechnik",
    "Energielabor"
  ],
  "careers": [
    {
      "title": "Power Grid Integration Engineer",
      "desc": "Integration von Wind- und Solaranlagen in das Hochspannungsnetz.",
      "sal": "60.000 € – 86.000 €",
      "skills": [
        "Hochspannung",
        "Netzregelung",
        "Thermodynamik"
      ]
    }
  ]
});

export const FAU_ENERGIE_BSC = createProgramDataset({
  "constName": "FAU_ENERGIE_BSC",
  "prefix": "FAU-ENG",
  "university": "FAU Erlangen-Nürnberg",
  "faculty": "Technische Fakultät",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FAU_BSc_Energietechnik.pdf",
  "highlights": [
    "Brennstoffzellen",
    "Batteriespeicher",
    "Regelungstechnik"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Statik & Festigkeitslehre",
    "Thermodynamik I",
    "Grundlagen Energietechnik",
    "Mathematik II",
    "Dynamik",
    "Elektrotechnik",
    "Strömungsmechanik"
  ],
  "specTitles": [
    "Brennstoffzellen & Batterien",
    "Energie- & Stoffbilanzen",
    "Werkstoffe der Energietechnik",
    "Regelungssysteme der Energieübertragung",
    "Solartechnik & Speicher",
    "Verbrennung & Emissionen",
    "Energiewirtschaft",
    "Labor Energietechnik"
  ],
  "careers": [
    {
      "title": "Thermal & Renewable Systems Engineer",
      "desc": "Entwicklung von Brennstoffzellen- und Batteriespeichersystemen.",
      "sal": "60.000 € – 85.000 €",
      "skills": [
        "Brennstoffzellen",
        "Batteriespeicher",
        "Strömung"
      ]
    }
  ]
});

export const BOKU_WIEN_UMWELT_BSC = createProgramDataset({
  "constName": "BOKU_WIEN_UMWELT_BSC",
  "prefix": "BOKU-UBRM",
  "university": "Universität für Bodenkultur Wien",
  "faculty": "Department für Wirtschafts- und Sozialwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "BOKU_BSc_UBRM.pdf",
  "highlights": [
    "Bioökonomie",
    "Umweltrecht",
    "Ökologische Modellierung"
  ],
  "coreTitles": [
    "Mathematik & Statistik",
    "Allgemeine Ökologie",
    "Einführung Bioökonomie",
    "Umweltchemie",
    "Angewandte Statistik",
    "Umweltrecht & Politik",
    "Bodenkunde & Geologie",
    "Grundlagen BWL"
  ],
  "specTitles": [
    "Ökologische Modellierung",
    "Bioressourcen & Kreislaufwirtschaft",
    "Klimaresilienz & Agrarökologie",
    "Ressourcen- & Umweltökonomie",
    "Nachhaltigkeitsbewertung (LCA)",
    "Projektmanagement Umwelt",
    "Landschaftsplanung",
    "Bachelorseminar"
  ],
  "careers": [
    {
      "title": "Bio-Resource Strategy Analyst",
      "desc": "ESG-Strategien und biobasierte Kreislaufwirtschaft.",
      "sal": "55.000 € – 78.000 €",
      "skills": [
        "Bioökonomie",
        "LCA",
        "Umweltrecht"
      ]
    }
  ]
});

export const MONTANUNI_LEOBEN_ROHSTOFF_BSC = createProgramDataset({
  "constName": "MONTANUNI_LEOBEN_ROHSTOFF_BSC",
  "prefix": "MUL-RAW",
  "university": "Montanuniversität Leoben",
  "faculty": "Department Mineral Resources & Petroleum Engineering",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Montanuni_BSc_Rohstoffingenieurwesen.pdf",
  "highlights": [
    "Kritische Rohstoffe",
    "Lithiumextraktion",
    "Aufbereitung"
  ],
  "coreTitles": [
    "Analysis & Lineare Algebra I",
    "Mechanik I",
    "Allgemeine & Analytische Chemie",
    "Einführung Rohstoffwesen",
    "Analysis II",
    "Mechanik II",
    "Geologie & Mineralogie",
    "Thermodynamik"
  ],
  "specTitles": [
    "Gewinnung mineralischer Rohstoffe",
    "Mineralische Aufbereitungstechnik",
    "Kritische Rohstoffe & Batteriemineralien",
    "Deponietechnik & Altlastensanierung",
    "Geostatistik & Rohstoffbewertung",
    "Tiefbohrtechnik",
    "Bergbau-Sicherheit & Recht",
    "Praxis Leoben"
  ],
  "careers": [
    {
      "title": "Raw Materials Mining Consultant",
      "desc": "Rohstoffsicherung und umweltschonende Extraktion von Batteriemetallen.",
      "sal": "65.000 € – 95.000 €",
      "skills": [
        "Kritische Rohstoffe",
        "Lithium",
        "Aufbereitung"
      ]
    }
  ]
});

export const ETH_ZUERICH_UMWELTING_BSC = createProgramDataset({
  "constName": "ETH_ZUERICH_UMWELTING_BSC",
  "prefix": "ETH-UIW",
  "university": "ETH Zürich",
  "faculty": "Departement Bau, Umwelt und Geomatik (D-BAUG)",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "ETH_BSc_Umweltingenieurwissenschaften.pdf",
  "highlights": [
    "Hydraulik",
    "Luftreinhaltung",
    "Siedlungsökologie"
  ],
  "coreTitles": [
    "Analysis I",
    "Lineare Algebra",
    "Umweltchemie & Mikrobiologie",
    "Einführung Umweltingenieur",
    "Analysis II",
    "Mechanik I",
    "Hydraulik & Hydrologie I",
    "Physik I"
  ],
  "specTitles": [
    "Hydraulik & Hydrologie II",
    "Luftreinhaltung & Klimamodelle",
    "Siedlungsökologie & Wasserbau",
    "Systemanalyse & Umweltinformatik",
    "Geotechnik & Bodenmechanik",
    "Abfallwirtschaft & Stoffflüsse",
    "Umwelt-Risikoanalyse",
    "Interdisziplinäres Projekt"
  ],
  "careers": [
    {
      "title": "Environmental Systems Architect",
      "desc": "Modellierung urbaner Wasser- und Klimasysteme.",
      "sal": "105.000 CHF – 135.000 CHF",
      "skills": [
        "Hydraulik",
        "Klimamodellierung",
        "Systemanalyse"
      ]
    }
  ]
});

export const EPFL_ENVIRONNEMENT_BSC = createProgramDataset({
  "constName": "EPFL_ENVIRONNEMENT_BSC",
  "prefix": "EPFL-ENV",
  "university": "EPFL Lausanne",
  "faculty": "School of Architecture, Civil and Environmental Engineering",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "EPFL_BSc_Sciences_Environnement.pdf",
  "highlights": [
    "Fluid Mechanics",
    "Remote Sensing",
    "Ecology Modeling"
  ],
  "coreTitles": [
    "Analyse I",
    "Algèbre linéaire",
    "Chimie générale",
    "Introduction sciences environnement",
    "Analyse II",
    "Physique générale I",
    "Mécanique des fluides I",
    "Biologie pour ingénieurs"
  ],
  "specTitles": [
    "Environmental Fluid Mechanics",
    "Chemical Processes in Water",
    "Remote Sensing & Satellite GIS",
    "Numerical Methods in Ecology",
    "Air Pollution Dynamics",
    "Soil and Water Remediation",
    "Environmental Data Science",
    "Projet d'ingénierie"
  ],
  "careers": [
    {
      "title": "Climate Data & Environmental Engineer",
      "desc": "Satellitengestützte Klimaanalyse und Umwelttechnik.",
      "sal": "105.000 CHF – 135.000 CHF",
      "skills": [
        "Fluid Mechanics",
        "Remote Sensing",
        "Data Science"
      ]
    }
  ]
});

export const HS_OSNABRUECK_ENERGIE_BENG = createProgramDataset({
  "constName": "HS_OSNABRUECK_ENERGIE_BENG",
  "prefix": "HSO-EE",
  "university": "Hochschule Osnabrück",
  "faculty": "Fakultät Ingenieurwissenschaften und Informatik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HS_Osnabrueck_BEng_Erneuerbare_Energien.pdf",
  "highlights": [
    "Windpark-Projektierung",
    "PV-Dimensionierung",
    "Netzanschluss"
  ],
  "coreTitles": [
    "Mathematik I",
    "Physikalische Grundlagen",
    "Gleichstromtechnik",
    "Einführung Erneuerbare Energien",
    "Mathematik II",
    "Wechselstromtechnik",
    "Konstruktion & CAD",
    "Werkstoffkunde"
  ],
  "specTitles": [
    "Windenergieanlagen & Aerodynamik",
    "Solarsysteme & PV-Dimensionierung",
    "Projektierung & Genehmigung",
    "Netzanschlussprüfung & Mittelspannung",
    "Elektrische Antriebe",
    "Wärmepumpensysteme",
    "Speicherinspektion",
    "Ingenieurprojekt"
  ],
  "careers": [
    {
      "title": "Wind & PV Project Manager",
      "desc": "Bau und Genehmigung großer Freiflächen-Solarparks und Windräder.",
      "sal": "55.000 € – 76.000 €",
      "skills": [
        "Windpark",
        "PV-Planung",
        "Netzanschluss"
      ]
    }
  ]
});

export const TH_INGOLSTADT_ELEKTROMOBILITAET_BENG = createProgramDataset({
  "constName": "TH_INGOLSTADT_ELEKTROMOBILITAET_BENG",
  "prefix": "THI-EMOB",
  "university": "Technische Hochschule Ingolstadt",
  "faculty": "Fakultät Elektro- und Informationstechnik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "THI_BEng_Elektromobilitaet_Autonomes_Fahren.pdf",
  "highlights": [
    "Batteriemanagement",
    "Traktionsumrichter",
    "Sensorfusion"
  ],
  "coreTitles": [
    "Mathematik I",
    "Gleichstrom & Elektronik I",
    "Informatik & C-Programmierung",
    "Grundlagen Fahrzeugtechnik",
    "Mathematik II",
    "Wechselstromtechnik & Signale",
    "C++ / OOP",
    "Fahrzeugdynamik"
  ],
  "specTitles": [
    "Batterietechnologie & BMS",
    "Leistungselektronik Antriebe",
    "Sensordatenfusion Automotive",
    "Regelung von E-Fahrzeugen",
    "Autonomes Fahren Grundlagen",
    "CAN/Automotive Ethernet",
    "Fahrzeugsicherheit ISO 26262",
    "Labor Elektromobilität"
  ],
  "careers": [
    {
      "title": "EV Powertrain & Battery Engineer",
      "desc": "Entwicklung von Traktionsbatterien und Invertern für Elektrofahrzeuge.",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "BMS",
        "Inverter",
        "ISO 26262"
      ]
    }
  ]
});

export const HS_DARMSTADT_UMWELTING_BENG = createProgramDataset({
  "constName": "HS_DARMSTADT_UMWELTING_BENG",
  "prefix": "HDA-UIW",
  "university": "Hochschule Darmstadt",
  "faculty": "Fachbereich Bau- und Umweltingenieurwesen",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "h_da_BEng_Umweltingenieurwesen.pdf",
  "highlights": [
    "Kommunaler Klimaschutz",
    "Altlasten",
    "Gewässerrenaturierung"
  ],
  "coreTitles": [
    "Mathematik I",
    "Technische Mechanik I",
    "Chemie & Ökologie",
    "Einführung Umweltingenieur",
    "Mathematik II",
    "Technische Mechanik II",
    "Hydraulik",
    "Bodenmechanik"
  ],
  "specTitles": [
    "Kommunale Klimaschutzkonzepte",
    "Altlasten & Bodenschutz",
    "Gewässerbau & Renaturierung",
    "Siedlungswasserwirtschaft",
    "Baubetrieb & Umweltrecht",
    "GIS & Geländemodellierung",
    "Abfallverwertung",
    "Projekt Umwelt"
  ],
  "careers": [
    {
      "title": "Municipal Environmental Engineer",
      "desc": "Städtischer Klimaschutz und Renaturierungsmaßnahmen.",
      "sal": "54.000 € – 75.000 €",
      "skills": [
        "Klimaschutz",
        "Altlasten",
        "Wasserbau"
      ]
    }
  ]
});

export const HM_MUENCHEN_RENEWABLE_BENG = createProgramDataset({
  "constName": "HM_MUENCHEN_RENEWABLE_BENG",
  "prefix": "HM-REGEN",
  "university": "Hochschule München",
  "faculty": "Fakultät für Maschinenbau, Fahrzeugtechnik, Flugzeugtechnik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HM_BEng_Regenerative_Energien.pdf",
  "highlights": [
    "Smart Grids",
    "Sektorkopplung",
    "Bioenergie"
  ],
  "coreTitles": [
    "Mathematik I",
    "Technische Mechanik I",
    "Physik für Ingenieure",
    "Einführung Regenerative Energien",
    "Mathematik II",
    "Mechanik II",
    "Thermodynamik I",
    "Elektrotechnik I"
  ],
  "specTitles": [
    "Sektorkopplung & Wärmenetze",
    "Smart Grid Architekturen",
    "Bioenergie & Geothermie",
    "Photovoltaik & Windturbinen",
    "Wirtschaftlichkeit der Energiewende",
    "Wärmepumpensysteme",
    "Speichertechnik",
    "Labor Energie"
  ],
  "careers": [
    {
      "title": "Smart Energy Grid Manager",
      "desc": "Intelligente Vernetzung von Strom-, Wärme- und Gassystemen.",
      "sal": "58.000 € – 80.000 €",
      "skills": [
        "Smart Grid",
        "Sektorkopplung",
        "Wärmenetze"
      ]
    }
  ]
});

export const TH_KOELN_ERNEUERBARE_BENG = createProgramDataset({
  "constName": "TH_KOELN_ERNEUERBARE_BENG",
  "prefix": "THK-EE",
  "university": "TH Köln",
  "faculty": "Fakultät für Anlagen-, Energie- und Maschinensysteme",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "THK_BEng_Erneuerbare_Energien.pdf",
  "highlights": [
    "Großbatteriespeicher",
    "PV-Systeme",
    "Turbinentechnik"
  ],
  "coreTitles": [
    "Mathematik I",
    "Mechanik I",
    "Elektrotechnik I",
    "Grundlagen regenerative Energie",
    "Mathematik II",
    "Mechanik II",
    "Thermodynamik I",
    "Elektronik"
  ],
  "specTitles": [
    "Solarsysteme & Photovoltaik",
    "Großbatteriespeicher",
    "Turbinentechnik & Wasserkraft",
    "Messtechnik & Sensorik",
    "Energieeffizienz Industrie",
    "Netzsimulation",
    "Kältetechnik",
    "Ingenieurprojekt"
  ],
  "careers": [
    {
      "title": "Renewables Design Engineer",
      "desc": "Design und Realisierung von Speicher- und Photovoltaikkraftwerken.",
      "sal": "56.000 € – 78.000 €",
      "skills": [
        "Photovoltaik",
        "Batteriespeicher",
        "Simulation"
      ]
    }
  ]
});

export const HTW_BERLIN_RENEWABLE_BENG = createProgramDataset({
  "constName": "HTW_BERLIN_RENEWABLE_BENG",
  "prefix": "HTW-RE",
  "university": "HTW Berlin",
  "faculty": "Fachbereich 1 - Energie und Information",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HTW_Berlin_BEng_Regenerative_Energien.pdf",
  "highlights": [
    "Gebäudeintegrierte PV",
    "Speicherinspektion",
    "Netzrückwirkungen"
  ],
  "coreTitles": [
    "Mathematik I",
    "Physik",
    "Elektrotechnik I",
    "Einführung Regenerative Energien",
    "Mathematik II",
    "Elektrotechnik II",
    "Thermodynamik",
    "Werkstoffe"
  ],
  "specTitles": [
    "BIPV Gebäudeintegration",
    "Speicherinspektionsverfahren",
    "Elektrochemische Wandler",
    "Netzrückwirkungen & Netzstabilität",
    "Solarsimulation",
    "Windenergie",
    "Energie-Monitoring",
    "Fachprojekt"
  ],
  "careers": [
    {
      "title": "Photovoltaic Systems Specialist",
      "desc": "Entwicklung gebäudeintegrierter Photovoltaik und Speichersysteme.",
      "sal": "55.000 € – 77.000 €",
      "skills": [
        "BIPV",
        "Speicher",
        "Netzstabilität"
      ]
    }
  ]
});

export const ZHAW_ENERGY_BSC = createProgramDataset({
  "constName": "ZHAW_ENERGY_BSC",
  "prefix": "ZHAW-EUT",
  "university": "ZHAW Zürcher Hochschule für Angewandte Wissenschaften",
  "faculty": "School of Engineering",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "ZHAW_BSc_Energie_Umwelttechnik.pdf",
  "highlights": [
    "Industrielle Dekarbonisierung",
    "Thermische Netze",
    "Umweltanalytik"
  ],
  "coreTitles": [
    "Analysis & Lineare Algebra I",
    "Physik I",
    "Informatik & Programmieren",
    "Einführung Energie & Umwelt",
    "Analysis II",
    "Physik II",
    "Thermodynamik I",
    "Elektrotechnik"
  ],
  "specTitles": [
    "Dekarbonisierung Industrie",
    "Thermische Netzwerke & Fernwärme",
    "Energiewandlung & Speicherung",
    "Nachhaltigkeitsanalytik & LCA",
    "Photovoltaik-Grossanlagen",
    "Smart Energy Systems",
    "Umweltmonitoring",
    "Projektarbeit"
  ],
  "careers": [
    {
      "title": "Cleantech Solution Developer",
      "desc": "Dekarbonisierungsstrategien für Schweizer Industrie- und Energieversorger.",
      "sal": "105.000 CHF – 132.000 CHF",
      "skills": [
        "Dekarbonisierung",
        "Fernwärme",
        "LCA"
      ]
    }
  ]
});

export const FH_JOANNEUM_GREEN_BSC = createProgramDataset({
  "constName": "FH_JOANNEUM_GREEN_BSC",
  "prefix": "FHJ-NLM",
  "university": "FH Joanneum",
  "faculty": "Department Angewandte Bio- und Lebensmittelwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHJ_BSc_Nachhaltiges_Lebensmittelmanagement.pdf",
  "highlights": [
    "Bioverfahren",
    "Kreislaufwirtschaft",
    "Bioanalytik"
  ],
  "coreTitles": [
    "Mathematik & Datenanalyse",
    "Allgemeine Chemie",
    "Biologische Grundlagen",
    "Einführung Nachhaltigkeit",
    "Statistik",
    "Organische Chemie & Biochemie",
    "Physikalische Grundlagen",
    "Mikrobiologie"
  ],
  "specTitles": [
    "Bioverfahren & Fermentation",
    "Kreislaufwirtschaft Food & Feed",
    "Qualitäts- & Umweltmanagement (HACCP)",
    "Bioanalytik & Instrumentelle Analytik",
    "Lebensmittelverfahrenstechnik",
    "Ressourceneffizienz",
    "Supply Chain Sustainability",
    "Praxisprojekt"
  ],
  "careers": [
    {
      "title": "Bio-Process & Food Waste Specialist",
      "desc": "Zirkuläre Wertschöpfung und Fermentationstechnik.",
      "sal": "52.000 € – 74.000 €",
      "skills": [
        "Bioverfahren",
        "Fermentation",
        "HACCP"
      ]
    }
  ]
});

export const OST_ENERGIE_BSC = createProgramDataset({
  "constName": "OST_ENERGIE_BSC",
  "prefix": "OST-EEU",
  "university": "OST Ostschweizer Fachhochschule",
  "faculty": "Departement Technik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "OST_BSc_Erneuerbare_Energien_Umwelttechnik.pdf",
  "highlights": [
    "Alpine PV",
    "Kleinwasserkraft",
    "Thermische Speicher"
  ],
  "coreTitles": [
    "Analysis I",
    "Lineare Algebra",
    "Physik I",
    "Einführung Erneuerbare Energien",
    "Analysis II",
    "Physik II",
    "Thermodynamik",
    "Elektrotechnik I"
  ],
  "specTitles": [
    "Alpine Photovoltaik & Schnee-Lasten",
    "Kleinwasserkraft & Pumpspeicher",
    "Thermische Netze & Saisonale Speicher",
    "Mess- und Regelungstechnik",
    "Klimamodellierung Alpenraum",
    "Netzintegration Ostschweiz",
    "Umweltverträglichkeitsprüfung",
    "Bachelorprojekt"
  ],
  "careers": [
    {
      "title": "Alpine Energy Systems Engineer",
      "desc": "Planung alpiner Solaranlagen und Wasserkraftspeicher.",
      "sal": "104.000 CHF – 130.000 CHF",
      "skills": [
        "Alpine PV",
        "Wasserkraft",
        "Regelungstechnik"
      ]
    }
  ]
});
