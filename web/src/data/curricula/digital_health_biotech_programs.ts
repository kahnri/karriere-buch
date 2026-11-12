// Auto-generated Dataset: digital_health_biotech_programs.ts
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

export const UNI_LUEBECK_MEDINF_BSC = createProgramDataset({
  "constName": "UNI_LUEBECK_MEDINF_BSC",
  "prefix": "LUEB-MEDINF",
  "university": "Universität zu Lübeck",
  "faculty": "Sektion Informatik / Technik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniLuebeck_BSc_Medizinische_Informatik.pdf",
  "highlights": [
    "Medizinische Bildverarbeitung",
    "Klinische Informationssysteme",
    "Bioinformatik"
  ],
  "coreTitles": [
    "Mathematik I für Medien- und Medizininformatik",
    "Einführung in die Programmierung",
    "Anatomie und Physiologie I",
    "Grundlagen der Medizinischen Informatik",
    "Lineare Algebra und Diskrete Strukturen",
    "Algorithmen und Datenstrukturen",
    "Anatomie und Physiologie II",
    "Medizinische Terminologie & Biosignalverarbeitung"
  ],
  "specTitles": [
    "Klinische Informationssysteme (KIS)",
    "Bildverarbeitung in der Medizin",
    "Statistik und Biometrie",
    "Software Engineering für Medizinsysteme",
    "Regulatorische Anforderungen & Medizingeräterecht",
    "Telemedizin und Vernetzung",
    "Biosignalverarbeitung Labor",
    "IT-Sicherheit im Gesundheitswesen"
  ],
  "careers": [
    {
      "title": "Medical Software Engineer",
      "desc": "Entwicklung von Software für KIS und Medizingeräte.",
      "sal": "58.000 € – 80.000 €",
      "skills": [
        "DICOM",
        "HL7",
        "Java/C++",
        "Clinical Data"
      ]
    }
  ]
});

export const UNI_LUEBECK_MEDTECH_BSC = createProgramDataset({
  "constName": "UNI_LUEBECK_MEDTECH_BSC",
  "prefix": "LUEB-MEDTECH",
  "university": "Universität zu Lübeck",
  "faculty": "Sektion Informatik / Technik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniLuebeck_BSc_Biomedizintechnik.pdf",
  "highlights": [
    "Bildgebende Systeme",
    "Biomechanik",
    "Sensorik & Biosignale"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Physik für Biomedizintechnik I",
    "Grundlagen der Elektrotechnik I",
    "Einführung in die Biomedizintechnik",
    "Mathematik für Ingenieure II",
    "Physik und Biophysik II",
    "Grundlagen der Elektrotechnik II",
    "Anatomie und Physiologie"
  ],
  "specTitles": [
    "Biomedizinische Messtechnik",
    "Signale und Systeme in der Medizin",
    "Medizinische Bildgebung (MRT, CT, Ultraschall)",
    "Biomechanik und Biomaterialien",
    "Mikrosystemtechnik & Sensorik",
    "MDR & Medizingerätezulassung",
    "Labor Biomedizintechnik",
    "Rehabilitationstechnik & Prothetik"
  ],
  "careers": [
    {
      "title": "Biomedical Systems Engineer",
      "desc": "Entwicklung und Zulassung bildgebender Medizingeräte.",
      "sal": "60.000 € – 84.000 €",
      "skills": [
        "MRT/CT Hardware",
        "Sensorik",
        "MDR",
        "Signalverarbeitung"
      ]
    }
  ]
});

export const UNI_TUEBINGEN_MEDINF_BSC = createProgramDataset({
  "constName": "UNI_TUEBINGEN_MEDINF_BSC",
  "prefix": "TUEB-MEDINF",
  "university": "Eberhard Karls Universität Tübingen",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniTuebingen_BSc_Medizininformatik.pdf",
  "highlights": [
    "KI in der Medizin",
    "Genomdaten-Analyse",
    "Klinische Epidemiologie"
  ],
  "coreTitles": [
    "Informatik I: Algorithmen",
    "Mathematik für Informatiker I",
    "Einführung in die Medizin",
    "Biologische Grundlagen für Informatiker",
    "Informatik II: Datenstrukturen",
    "Mathematik für Informatiker II",
    "Medizinische Dokumentation & Terminologie",
    "Physiologie & Pathologie Grundlagen"
  ],
  "specTitles": [
    "Maschinelles Lernen in der Medizin",
    "Medizinische Bildanalyse",
    "Biometrie & Epidemiologie",
    "Klinische Entscheidungsunterstützung (CDSS)",
    "FHIR & Interoperabilität",
    "Softwareprojekt Medizinische Informatik",
    "Datenschutz & Ethik in Digital Health",
    "Molekulare Bioinformatik"
  ],
  "careers": [
    {
      "title": "Clinical AI Specialist",
      "desc": "Machine Learning Algorithmen für Diagnostik und Bildanalyse.",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "PyTorch",
        "Medical Imaging",
        "FHIR",
        "Bioinformatik"
      ]
    }
  ]
});

export const FAU_MEDTECH_DIGITAL_BSC = createProgramDataset({
  "constName": "FAU_MEDTECH_DIGITAL_BSC",
  "prefix": "FAU-MEDDIG",
  "university": "Friedrich-Alexander-Universität Erlangen-Nürnberg",
  "faculty": "Technische Fakultät",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FAU_BSc_Medizintechnik.pdf",
  "highlights": [
    "Medical Valley Erlangen",
    "Digitale Sensorik",
    "Medizinische Bildverarbeitung"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Grundlagen der Elektrotechnik I",
    "Einführung in die Medizintechnik",
    "Anatomie und Physiologie",
    "Mathematik für Ingenieure II",
    "Grundlagen der Elektrotechnik II",
    "Algorithmen und Programmierung",
    "Signale und Systeme I"
  ],
  "specTitles": [
    "Mustererkennung in der Medizin",
    "Medizinische Bildgebungssysteme",
    "Biosignale & Sensorik",
    "Biomedizinische Werkstoffe & Prothetik",
    "Embedded Medical Systems",
    "Digital Health Applications",
    "Praktikum Medizintechnik (Medical Valley)",
    "Klinische Studien & Zulassung"
  ],
  "careers": [
    {
      "title": "Medical Valley Engineer",
      "desc": "Hardware- und Softwareentwicklung im Healthcare Hub Erlangen.",
      "sal": "60.000 € – 85.000 €",
      "skills": [
        "Siemens Healthineers Eco",
        "Sensoren",
        "C++",
        "Digital Health"
      ]
    }
  ]
});

export const RWTH_BIOMED_ENG_BSC = createProgramDataset({
  "constName": "RWTH_BIOMED_ENG_BSC",
  "prefix": "RWTH-BIOMED",
  "university": "RWTH Aachen University",
  "faculty": "Fakultät für Maschinenwesen / Elektrotechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "RWTH_BSc_Biomedical_Engineering.pdf",
  "highlights": [
    "Künstliche Organe",
    "Biomechanik",
    "Klinische Gerätetechnik"
  ],
  "coreTitles": [
    "Höhere Mathematik I",
    "Mechanik I (Statik & Festigkeitslehre)",
    "Elektrotechnik für Biomediziner",
    "Einführung Biomedical Engineering",
    "Höhere Mathematik II",
    "Mechanik II (Dynamik)",
    "Thermodynamik I",
    "Zell- und Molekularbiologie für Ingenieure"
  ],
  "specTitles": [
    "Künstliche Organe & Implantate",
    "Bioströmungsmechanik",
    "Biosensorik & Bioelektronik",
    "Biomaterialien und Biokompatibilität",
    "Medizinische Messtechnik Labor",
    "Rehabilitationsrobotik",
    "Numerische Methoden der Biomechanik",
    "Regulatorische Zulassung & MPG"
  ],
  "careers": [
    {
      "title": "Biomedical Implant Developer",
      "desc": "Entwicklung kardiovaskulärer Implantate und Dialyse-Systeme.",
      "sal": "62.000 € – 86.000 €",
      "skills": [
        "CAD/CFD",
        "Biokompatibilität",
        "Biomechanik",
        "FEM"
      ]
    }
  ]
});

export const TUM_MOLEKULARE_BIOTECH_BSC = createProgramDataset({
  "constName": "TUM_MOLEKULARE_BIOTECH_BSC",
  "prefix": "TUM-MBIOT",
  "university": "Technische Universität München",
  "faculty": "TUM School of Life Sciences",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUM_BSc_Molekulare_Biotechnologie.pdf",
  "highlights": [
    "Bioprozesstechnik",
    "Synthetische Biologie",
    "Protein Engineering"
  ],
  "coreTitles": [
    "Allgemeine und Anorganische Chemie",
    "Mathematik für Life Sciences",
    "Grundlagen der Biochemie",
    "Zellbiologie",
    "Organische Chemie I",
    "Physikalische Chemie",
    "Mikrobiologie",
    "Genetik und Molekularbiologie"
  ],
  "specTitles": [
    "Bioprozesstechnik I",
    "Protein Engineering & Moleküldesign",
    "Bioanalytik & Chromatographie",
    "Synthetische Biologie",
    "Bioinformatik & Sequenzanalyse",
    "Fermentationstechnologie Labor",
    "Zellkulturtechnik",
    "Gentechnikrecht & Biosicherheit"
  ],
  "careers": [
    {
      "title": "Biotech Process Scientist",
      "desc": "Entwicklung biotechnologischer Produktionsverfahren für Therapeutika.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Fermentation",
        "Proteinreinigung",
        "HPLC",
        "Genomik"
      ]
    }
  ]
});

export const HEIDELBERG_MEDINF_BSC = createProgramDataset({
  "constName": "HEIDELBERG_MEDINF_BSC",
  "prefix": "HD-MEDINF",
  "university": "Universität Heidelberg / Hochschule Heilbronn",
  "faculty": "Medizinische Fakultät / Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "Heidelberg_BSc_Medizinische_Informatik.pdf",
  "highlights": [
    "Ältestes Medizininformatik-Programm",
    "Universitätsklinikum Heidelberg",
    "eHealth"
  ],
  "coreTitles": [
    "Mathematik I",
    "Einführung in die Medizinische Informatik",
    "Programmierung I (Java)",
    "Medizinische Terminologie & Anatomie",
    "Mathematik II",
    "Datenstrukturen und Algorithmen",
    "Physiologie & Pathophysiologie",
    "Rechnerarchitektur und Betriebssysteme"
  ],
  "specTitles": [
    "Krankenhausinformationssysteme (KIS)",
    "Biostatistik und Klinische Studien",
    "Datenbanken im Gesundheitswesen",
    "Medizinische Signal- und Bildverarbeitung",
    "Telematikinfrastruktur & Interoperabilität",
    "Software-Engineering-Praktikum",
    "Datensicherheit im Krankenhaus",
    "Künstliche Intelligenz in der Diagnostik"
  ],
  "careers": [
    {
      "title": "Healthcare IT Consultant",
      "desc": "Strategische Digitalisierung von Großkliniken und Verbünden.",
      "sal": "60.000 € – 85.000 €",
      "skills": [
        "KIS-Architektur",
        "Telematikinfrastruktur",
        "Interoperabilität",
        "ITIL"
      ]
    }
  ]
});

export const UNI_BIELEFELD_BIOINFORMATIK_BSC = createProgramDataset({
  "constName": "UNI_BIELEFELD_BIOINFORMATIK_BSC",
  "prefix": "BIE-BIOINF",
  "university": "Universität Bielefeld",
  "faculty": "Technische Fakultät",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniBielefeld_BSc_Bioinformatik.pdf",
  "highlights": [
    "Next-Generation Sequencing",
    "Algorithmen auf Sequenzen",
    "Centrum für Biotechnologie CeBiTec"
  ],
  "coreTitles": [
    "Mathematik für Bioinformatiker I",
    "Algorithmen und Datenstrukturen",
    "Grundlagen der Molekularbiologie",
    "Einführung in die Bioinformatik",
    "Mathematik für Bioinformatiker II",
    "Objektorientierte Programmierung",
    "Genetik und Genomik",
    "Statistik und Stochastik"
  ],
  "specTitles": [
    "Algorithmen auf Sequenzen",
    "Genominformatik & NGS-Datenanalyse",
    "Strukturbioinformatik & Proteinstruktur",
    "Datenbanken in den Lebenswissenschaften",
    "Machine Learning für Genomdaten",
    "CeBiTec Sequenzierpraktikum",
    "Systembiologie & Netzwerkanalyse",
    "Wissenschaftliche Programmierung mit Python/R"
  ],
  "careers": [
    {
      "title": "Bioinformatics Pipeline Engineer",
      "desc": "Entwicklung von NGS-Pipelines für Genomanalysen in Klinik und Pharma.",
      "sal": "58.000 € – 83.000 €",
      "skills": [
        "Python",
        "R",
        "NGS/RNA-Seq",
        "Snakemake",
        "Bioinformatik"
      ]
    }
  ]
});

export const UNI_MUENSTER_BIOMED_BSC = createProgramDataset({
  "constName": "UNI_MUENSTER_BIOMED_BSC",
  "prefix": "MS-BIOMED",
  "university": "Universität Münster",
  "faculty": "Medizinische Fakultät / Physik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniMuenster_BSc_Biomedizinische_Technologie.pdf",
  "highlights": [
    "Molekulare Bildgebung",
    "Nanotechnologie",
    "Zelluläre Biophysik"
  ],
  "coreTitles": [
    "Physik für Lebenswissenschaften I",
    "Mathematische Methoden I",
    "Zellbiologische Grundlagen",
    "Chemie für Mediziner",
    "Physik für Lebenswissenschaften II",
    "Mathematische Methoden II",
    "Anatomie und Physiologie",
    "Grundlagen der Messtechnik"
  ],
  "specTitles": [
    "Molekulare Bildgebung (PET/SPECT)",
    "Biophysikalische Messtechnik",
    "Nanobiotechnologie & Nanomedizin",
    "Optische Verfahren in der Medizin",
    "Bildanalyse und Rekonstruktion",
    "Biomaterialien & Biokompatibilität",
    "Praktikum Biomedizinische Bildgebung",
    "Strahlenbiologie & Dosimetrie"
  ],
  "careers": [
    {
      "title": "Molecular Imaging Specialist",
      "desc": "Entwicklung neuartiger bildgebender Verfahren und Tracer-Technologien.",
      "sal": "59.000 € – 82.000 €",
      "skills": [
        "PET/SPECT",
        "Fluoreszenzmikroskopie",
        "Biophysik",
        "Optik"
      ]
    }
  ]
});

export const MEDUNI_WIEN_MEDINF_MSC = createProgramDataset({
  "constName": "MEDUNI_WIEN_MEDINF_MSC",
  "prefix": "MUW-MEDINF",
  "university": "Medizinische Universität Wien",
  "faculty": "Zentrum für Medizinische Statistik & Informatik (CeMSIIS)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "MedUniWien_MSc_Medical_Informatics.pdf",
  "highlights": [
    "AKH Wien Kooperation",
    "Clinical Decision Support",
    "Medical Data Science"
  ],
  "coreTitles": [
    "Advanced Medical Knowledge Engineering",
    "Biomedical Data Mining & Machine Learning",
    "Clinical Decision Support Systems",
    "Statistical Genetics & Personalized Medicine",
    "Healthcare Interoperability Standards (HL7 FHIR)",
    "Deep Learning in Medical Imaging"
  ],
  "specTitles": [
    "AKH Clinical Research Project",
    "Advanced Bioinformatics & Proteomics",
    "Ethical, Legal and Social Aspects of Health AI"
  ],
  "careers": [
    {
      "title": "Head of Clinical Data Science",
      "desc": "Leitung datengetriebener klinischer Forschung und KI-Implementierung.",
      "sal": "68.000 € – 96.000 €",
      "skills": [
        "Clinical AI",
        "CeMSIIS Framework",
        "OMOP CDM",
        "R/Python"
      ]
    }
  ]
});

export const MEDUNI_GRAZ_HEALTH_MSC = createProgramDataset({
  "constName": "MEDUNI_GRAZ_HEALTH_MSC",
  "prefix": "MUG-DHEALTH",
  "university": "Medizinische Universität Graz",
  "faculty": "Institut für Medizinische Informatik & Statistik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "MedUniGraz_MSc_Digital_Health.pdf",
  "highlights": [
    "Telemedizinische Netzwerke",
    "Digital Health Applications (DiGA)",
    "Biobanking"
  ],
  "coreTitles": [
    "Telemedicine & Remote Patient Monitoring",
    "Digital Health Application Design & Regulation",
    "Biobank Informatics & Big Data",
    "Machine Learning in Precision Health",
    "Clinical Trials for Digital Interventions",
    "Health Technology Assessment (HTA)"
  ],
  "specTitles": [
    "Digital Health Innovation Project",
    "Wearable Sensors & Edge AI in Healthcare",
    "Leadership in Healthcare Digitization"
  ],
  "careers": [
    {
      "title": "Digital Health Solution Architect",
      "desc": "Entwicklung und Evaluation telemedizinischer Versorgungskonzepte.",
      "sal": "65.000 € – 92.000 €",
      "skills": [
        "Telemonitoring",
        "DiGA Zulassung",
        "Data Privacy",
        "mHealth"
      ]
    }
  ]
});

export const UNI_BASEL_BIOMED_BSC = createProgramDataset({
  "constName": "UNI_BASEL_BIOMED_BSC",
  "prefix": "BS-BIOMED",
  "university": "Universität Basel",
  "faculty": "Medizinische & Philosophisch-Naturwissenschaftliche Fakultät",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniBasel_BSc_Biomedical_Engineering.pdf",
  "highlights": [
    "Pharma & Life Science Hub Basel",
    "Biomaterialien",
    "Biomedizinische Optik"
  ],
  "coreTitles": [
    "Mathematik I für Ingenieure",
    "Physik für Life Sciences I",
    "Grundlagen der Programmierung",
    "Zellbiologie und Anatomie",
    "Mathematik II für Ingenieure",
    "Physik für Life Sciences II",
    "Schaltungstechnik und Elektronik",
    "Biochemie und Molekularbiologie"
  ],
  "specTitles": [
    "Biomedizinische Signalverarbeitung",
    "Biomaterialien und regenerative Medizin",
    "Medizinische Optik und Lasertechnik",
    "Biomechanik des Bewegungsapparats",
    "Sensoren und Aktoren im Körper",
    "Praktikum Biomedical Engineering Basel",
    "Medizingeräte-Regulierung Schweiz & EU",
    "Klinische Diagnostiksysteme"
  ],
  "careers": [
    {
      "title": "Biomedical Research Scientist Basel",
      "desc": "Entwicklung innovativer medizintechnischer Geräte im Basel Life Science Hub.",
      "sal": "95.000 CHF – 130.000 CHF",
      "skills": [
        "Medical Optics",
        "Biomaterials",
        "Python/MATLAB",
        "Sensors"
      ]
    }
  ]
});

export const UNI_BERN_BIOMED_MSC = createProgramDataset({
  "constName": "UNI_BERN_BIOMED_MSC",
  "prefix": "BE-BIOMED",
  "university": "Universität Bern",
  "faculty": "ARTORG Center for Biomedical Engineering Research",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniBern_MSc_Biomedical_Engineering.pdf",
  "highlights": [
    "ARTORG Center Spitzenforschung",
    "Kardiovaskuläre Systeme",
    "Computer-Assisted Surgery"
  ],
  "coreTitles": [
    "Biological Principles for Biomedical Engineers",
    "Biomedical Instrumentation & Biosensors",
    "Advanced Biomechanics & Finite Element Modeling",
    "Image-Guided Therapy & Surgical Robotics",
    "Cardiovascular Engineering & Artificial Organs",
    "Regulatory Affairs & Clinical Evaluation"
  ],
  "specTitles": [
    "ARTORG Research Internship & Master Project",
    "Artificial Intelligence in Medical Technology",
    "Entrepreneurship in MedTech Startups"
  ],
  "careers": [
    {
      "title": "Surgical Robotics Engineer",
      "desc": "Entwicklung bildgestützter Operationssysteme und chirurgischer Robotik.",
      "sal": "98.000 CHF – 135.000 CHF",
      "skills": [
        "Image Guided Surgery",
        "Robotics",
        "ROS",
        "Medical Devices"
      ]
    }
  ]
});

export const EPFL_LIFE_SCIENCES_BSC = createProgramDataset({
  "constName": "EPFL_LIFE_SCIENCES_BSC",
  "prefix": "EPFL-LSE",
  "university": "EPFL Lausanne",
  "faculty": "School of Life Sciences (SV)",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "EPFL_BSc_Life_Sciences_Engineering.pdf",
  "highlights": [
    "World-Class EPFL Campus",
    "Computational Biology",
    "Bio-Nanotechnologie"
  ],
  "coreTitles": [
    "Analyse I et II pour Ingénieurs",
    "Physique Générale I et II",
    "Chimie Générale & Organique",
    "Biologie Cellulaire et Moléculaire",
    "Algèbre Linéaire",
    "Programmation Avancée (Python & C++)",
    "Probabilités et Statistique",
    "Biophysique Quantitative"
  ],
  "specTitles": [
    "Biologie Computationnelle & Bioinformatique",
    "Génie Génétique et Synthétique",
    "Biomatériaux et Nanotechnologie",
    "Signaux et Systèmes Biomédicaux",
    "Neuro-ingénierie & Neurosciences",
    "Projet de Laboratoire en Sciences de la Vie",
    "Imagerie Biomédicale et Optique",
    "Modélisation des Systèmes Biologiques"
  ],
  "careers": [
    {
      "title": "Life Science Data Engineer Suisse",
      "desc": "Bioinformatische und systembiologische Analysen in führenden Forschungslaboren.",
      "sal": "96.000 CHF – 135.000 CHF",
      "skills": [
        "Python",
        "Systems Biology",
        "Next-Gen Sequencing",
        "Machine Learning"
      ]
    }
  ]
});

export const FH_CAMPUS_WIEN_HEALTH_BSC = createProgramDataset({
  "constName": "FH_CAMPUS_WIEN_HEALTH_BSC",
  "prefix": "FHCW-HAE",
  "university": "FH Campus Wien",
  "faculty": "Department Technik & Health Tech",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHCampusWien_BSc_Health_Assisting_Engineering.pdf",
  "highlights": [
    "AAL (Active & Assisted Living)",
    "Sensornetzwerke im Pflegebereich",
    "Rehatechnik"
  ],
  "coreTitles": [
    "Angewandte Mathematik I",
    "Grundlagen der Elektrotechnik",
    "Programmieren in C/Python",
    "Medizinische und pflegerische Grundlagen",
    "Angewandte Mathematik II",
    "Elektronik & Schaltungstechnik",
    "Anatomie und Physiologie",
    "Signalverarbeitung und Sensorik"
  ],
  "specTitles": [
    "Ambient Assisted Living (AAL) Systeme",
    "Smart Home & IoT im Gesundheitswesen",
    "Rehabilitations- und Assistenzsysteme",
    "Benutzerzentriertes Design & Ergonomie",
    "Medizinische Messtechnik",
    "Praxisprojekt AAL Wien",
    "Sicherheit & Datenschutz in der Pflege",
    "Telecare und vernetzte Gesundheit"
  ],
  "careers": [
    {
      "title": "Assistive Healthcare Engineer",
      "desc": "Entwicklung assistierender Technologien für Pflege und Rehabilitation.",
      "sal": "50.000 € – 70.000 €",
      "skills": [
        "AAL Standards",
        "IoT Healthcare",
        "Sensorik",
        "Barrierefreiheit"
      ]
    }
  ]
});

export const HAW_HAMBURG_BIOMED_BENG = createProgramDataset({
  "constName": "HAW_HAMBURG_BIOMED_BENG",
  "prefix": "HAW-BME",
  "university": "Hochschule für Angewandte Wissenschaften Hamburg",
  "faculty": "Fakultät Life Sciences",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HAWHamburg_BEng_Medizintechnik.pdf",
  "highlights": [
    "Life Science Campus Bergedorf",
    "Praxissemester Medizingeräteindustrie",
    "Klinische Messtechnik"
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Physikalische Grundlagen",
    "Elektrotechnik I",
    "Einführung in die Medizintechnik",
    "Ingenieurmathematik II",
    "Elektrotechnik II & Elektronik",
    "Anatomie und Physiologie",
    "Informatik und Programmierung"
  ],
  "specTitles": [
    "Biomedizinische Messtechnik",
    "Signal- und Bildverarbeitung in der Medizin",
    "Medizinische Gerätetechnik (Beatmung & Monitoring)",
    "Bildgebende Systeme (Röntgen & Sonographie)",
    "Krankenhaus-Infrastruktur & Sicherheit",
    "Mikrocontroller in Medizingeräten",
    "Qualitätsmanagement & Regulatory Affairs",
    "Medizinisches Entwicklungsprojekt"
  ],
  "careers": [
    {
      "title": "Clinical Engineering Professional",
      "desc": "Planung, Inbetriebnahme und Instandhaltung komplexer Medizingeräteparks.",
      "sal": "55.000 € – 78.000 €",
      "skills": [
        "MPG",
        "Krankenhaustechnik",
        "Ultraschall/Röntgen",
        "Qualitätsmanagement"
      ]
    }
  ]
});

export const TH_ULM_MEDTECH_BENG = createProgramDataset({
  "constName": "TH_ULM_MEDTECH_BENG",
  "prefix": "THU-MEDTECH",
  "university": "Technische Hochschule Ulm",
  "faculty": "Fakultät Mechatronik und Medizintechnik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "THUlm_BEng_Medizintechnik.pdf",
  "highlights": [
    "MedTech Cluster Ulm/Tuttlingen",
    "Sensorik & Biosignale",
    "Industriekooperationen"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Physik und Biophysik",
    "Grundlagen der Elektrotechnik I",
    "Einführung in die Medizintechnik",
    "Mathematik für Ingenieure II",
    "Elektronik & Messtechnik",
    "Biologie und Anatomie für Ingenieure",
    "Informatik und Programmierung"
  ],
  "specTitles": [
    "Medizinische Sensorik & Signalverarbeitung",
    "Biokompatible Werkstoffe & Fertigung",
    "Mikrocomputertechnik in Medizinanwendungen",
    "Klinische Optik & Laseranwendungen",
    "Rechtliche Rahmenbedingungen & MDR",
    "Teamprojekt Medizintechnik Ulm",
    "Entwicklung medizintechnischer Schaltungen",
    "Qualitätssicherung & Validierung"
  ],
  "careers": [
    {
      "title": "Medical Sensor Developer",
      "desc": "Entwicklung hochpräziser Sensoren für OP- und Intensivmonitoring.",
      "sal": "56.000 € – 80.000 €",
      "skills": [
        "Biosensoren",
        "Optoelektronik",
        "Schaltungstechnik",
        "LabVIEW/C"
      ]
    }
  ]
});

export const OTH_REGENSBURG_MEDINF_BSC = createProgramDataset({
  "constName": "OTH_REGENSBURG_MEDINF_BSC",
  "prefix": "OTHR-MEDINF",
  "university": "Ostbayerische Technische Hochschule Regensburg",
  "faculty": "Fakultät Informatik und Mathematik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "OTHRegensburg_BSc_Medizinische_Informatik.pdf",
  "highlights": [
    "Biopark Regensburg",
    "Praxissemester in Health IT",
    "Klinische Softwaresysteme"
  ],
  "coreTitles": [
    "Mathematik für Informatiker I",
    "Programmierung I (Java/C#)",
    "Einführung in die Medizinische Informatik",
    "Medizinische Grundlagen & Terminologie",
    "Mathematik für Informatiker II",
    "Algorithmen und Datenstrukturen",
    "Anatomie und Physiologie",
    "Datenbanksysteme I"
  ],
  "specTitles": [
    "Klinische Arbeitsplatzsysteme",
    "Medizinische Bild- und Signalverarbeitung",
    "Interoperabilität & Healthcare APIs",
    "IT-Sicherheit im Gesundheitswesen",
    "Statistik und Epidemiologie",
    "Software Engineering im MedTech-Kontext",
    "Projektstudium Digital Health",
    "Regulatory Compliance in Medical Software"
  ],
  "careers": [
    {
      "title": "Healthcare Software Architect",
      "desc": "Entwurf cloudbasierter Klinik- und Praxisverwaltungssysteme.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Cloud Architecture",
        "Spring Boot",
        "FHIR/HL7",
        "PostgreSQL"
      ]
    }
  ]
});

export const HS_MANNHEIM_BIOTECH_BSC = createProgramDataset({
  "constName": "HS_MANNHEIM_BIOTECH_BSC",
  "prefix": "HSMA-BIOT",
  "university": "Hochschule Mannheim",
  "faculty": "Fakultät für Biotechnologie",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HSMannheim_BSc_Biotechnologie.pdf",
  "highlights": [
    "Metropolregion Rhein-Neckar",
    "Industriekooperationen mit Roche & BASF",
    "Laborintensiv"
  ],
  "coreTitles": [
    "Mathematik und Physik I",
    "Allgemeine und Anorganische Chemie",
    "Biologie und Mikrobiologie",
    "Einführung in die Biotechnologie",
    "Mathematik und Physik II",
    "Organische Chemie",
    "Grundlagen der Biochemie",
    "Informatik und Bioinformatik I"
  ],
  "specTitles": [
    "Bioprozesstechnik und Fermentation",
    "Molekularbiologische Methoden & Gentechnik",
    "Bioanalytik & Instrumentalanalytik",
    "Bioinformatik & Sequenzanalyse II",
    "Zellkulturtechnik im Labor",
    "GMP und Qualitätsmanagement",
    "Industrieprojekt Biotechnologie",
    "Downstream Processing"
  ],
  "careers": [
    {
      "title": "Bioprocess Development Engineer",
      "desc": "Entwicklung und Skalierung von Bioprozessen für monoklonale Antikörper.",
      "sal": "56.000 € – 80.000 €",
      "skills": [
        "Fermentation",
        "GMP",
        "Bioanalytik",
        "Bioreaktoren"
      ]
    }
  ]
});

export const HS_OFFENBURG_MEDINF_BSC = createProgramDataset({
  "constName": "HS_OFFENBURG_MEDINF_BSC",
  "prefix": "HSO-MEDINF",
  "university": "Hochschule Offenburg",
  "faculty": "Fakultät Elektrotechnik, Medizintechnik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HSOffenburg_BSc_Medizintechnische_Informatik.pdf",
  "highlights": [
    "Black Forest Medical Valley",
    "Vernetzte Medizinsysteme",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik I für Informatiker",
    "Programmieren I in C++",
    "Grundlagen der Medizintechnik",
    "Anatomische und physiologische Grundlagen",
    "Mathematik II für Informatiker",
    "Programmieren II und Algorithmen",
    "Elektrotechnik & Messtechnik",
    "Datenbanksysteme Grundlagen"
  ],
  "specTitles": [
    "Signal- und Bildverarbeitung in der Medizin",
    "Embedded Systems für Medizinprodukte",
    "Medizinische Softwareentwicklung & MDR",
    "Netzwerke und Telemedizin",
    "Mensch-Maschine-Interaktion in der Medizin",
    "Medizinisches Teamprojekt",
    "Datenschutz & IT-Sicherheit in Kliniken",
    "Künstliche Intelligenz für Biosignale"
  ],
  "careers": [
    {
      "title": "Embedded Health Developer",
      "desc": "Entwicklung sicherer Firmware für tragbare und implantierte Medizingeräte.",
      "sal": "55.000 € – 78.000 €",
      "skills": [
        "Embedded C/C++",
        "RTOS",
        "Bluetooth LE",
        "ISO 13485"
      ]
    }
  ]
});

export const HS_FULDA_HEALTH_DATA_BSC = createProgramDataset({
  "constName": "HS_FULDA_HEALTH_DATA_BSC",
  "prefix": "HSF-DHEALTH",
  "university": "Hochschule Fulda",
  "faculty": "Fachbereich Angewandte Informatik & Pflege/Gesundheit",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HSFulda_BSc_Digital_Health.pdf",
  "highlights": [
    "Interdisziplinär Informatik & Gesundheit",
    "Public Health Data",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematische Grundlagen I",
    "Programmierung I mit Python",
    "Einführung in Digital Health & Gesundheitssystem",
    "Wissenschaftliches Arbeiten & Gesundheitsethik",
    "Mathematische Grundlagen II",
    "Algorithmen und Datenstrukturen",
    "Gesundheitsökonomie und Epidemiologie",
    "Datenmanagement & Datenbanken"
  ],
  "specTitles": [
    "Data Science und maschinelles Lernen in Health",
    "Gesundheitsdatenstandards (FHIR, HL7, LOINC)",
    "Digitale Versorgungsanwendungen (DiGA) Konzeption",
    "Klinische Informationssysteme & Telematik",
    "Statistische Versorgungsforschung",
    "Praxisprojekt Digital Health Fulda",
    "Datenschutz & Informationssicherheit im Gesundheitswesen",
    "Visualisierung medizinischer Daten"
  ],
  "careers": [
    {
      "title": "Healthcare Data Analyst",
      "desc": "Auswertung von Krankenkassen- und Abrechnungsdaten für Versorgungsforschung.",
      "sal": "54.000 € – 76.000 €",
      "skills": [
        "Python",
        "SQL",
        "Public Health",
        "PowerBI/Tableau"
      ]
    }
  ]
});

export const FH_TECHNIKUM_WIEN_MEDTECH_BSC = createProgramDataset({
  "constName": "FH_TECHNIKUM_WIEN_MEDTECH_BSC",
  "prefix": "FHTW-BME",
  "university": "FH Technikum Wien",
  "faculty": "Department Life Science Engineering",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHTechnikumWien_BSc_Biomedical_Engineering.pdf",
  "highlights": [
    "Österreichs größte FH für Technik",
    "Biosignalverarbeitung",
    "Prothetik & Reha"
  ],
  "coreTitles": [
    "Mathematik für Techniker I",
    "Grundlagen der Elektrotechnik I",
    "Informatik und Programmierung",
    "Biologie und Anatomie des Menschen",
    "Mathematik für Techniker II",
    "Grundlagen der Elektrotechnik II",
    "Physiologie für Ingenieure",
    "Signale und Systeme"
  ],
  "specTitles": [
    "Biosignalanalyse und Messtechnik",
    "Medizinische Bildgebung & Ultraschall",
    "Rehabilitationstechnik & Aktoren",
    "Mikrocontroller in Medizingeräten",
    "Biokompatible Werkstoffe & Konstruktion",
    "Projektarbeit Biomedical Engineering",
    "Medizinproduktegesetz & Risikomanagement",
    "Künstliche Organe & Implantate"
  ],
  "careers": [
    {
      "title": "Biomedical Systems Engineer Wien",
      "desc": "Entwicklung innovativer medizintechnischer Geräte und Biosensoren.",
      "sal": "52.000 € – 75.000 €",
      "skills": [
        "Biosignale",
        "C/C++",
        "PCB Design",
        "MDR"
      ]
    }
  ]
});

export const HPI_DIGITAL_HEALTH_BSC = createProgramDataset({
  "constName": "HPI_DIGITAL_HEALTH_BSC",
  "prefix": "HPI-DHEALTH",
  "university": "Hasso-Plattner-Institut / Universität Potsdam",
  "faculty": "Digital Engineering Fakultät",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "HPI_BSc_Digital_Health.pdf",
  "highlights": [
    "HPI Exzellenz-Informatik",
    "Klinische Datenplattformen",
    "Design Thinking in Healthcare"
  ],
  "coreTitles": [
    "Mathematik für IT-Systems-Engineering I",
    "Einführung in die Programmierung",
    "Grundlagen digitaler Gesundheitssysteme",
    "Wissenschaftliches Arbeiten & Ethik",
    "Mathematik für IT-Systems-Engineering II",
    "Datenstrukturen und Algorithmen",
    "Grundlagen der Medizin & Physiologie",
    "Datenbanksysteme"
  ],
  "specTitles": [
    "Interoperabilität & Gesundheitsdatennetze",
    "Software Engineering für Health Applications",
    "Maschinelles Lernen für Gesundheitsdaten",
    "Design Thinking im Gesundheitswesen",
    "Datenschutz & Cybersecurity in der Medizin",
    "Bachelorprojekt Digital Health HPI",
    "Klinische Studien & Evidenzbasierung",
    "Cloud Infrastructure for Genomic Data"
  ],
  "careers": [
    {
      "title": "Digital Health Engineer",
      "desc": "Entwicklung hochskalierbarer Cloud-Plattformen für das Gesundheitswesen.",
      "sal": "65.000 € – 95.000 €",
      "skills": [
        "Cloud Architecture",
        "Python/Rust",
        "FHIR",
        "Design Thinking"
      ]
    }
  ]
});

export const ZHAW_BIOMED_BSC = createProgramDataset({
  "constName": "ZHAW_BIOMED_BSC",
  "prefix": "ZHAW-BME",
  "university": "ZHAW Zürcher Hochschule für Angewandte Wissenschaften",
  "faculty": "School of Engineering",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "ZHAW_BSc_Biomedical_Engineering.pdf",
  "highlights": [
    "Zürich MedTech Hub",
    "Biosignalverarbeitung",
    "Medizinische Robotik"
  ],
  "coreTitles": [
    "Analysis und Lineare Algebra I",
    "Physik für Ingenieure I",
    "Programmierung I",
    "Grundlagen der Biomedizin",
    "Analysis und Lineare Algebra II",
    "Physik für Ingenieure II",
    "Schaltungstechnik und Elektronik",
    "Biomechanik und Anatomie"
  ],
  "specTitles": [
    "Biosignalanalyse und Sensorsysteme",
    "Medizinische Bildverarbeitung und Optik",
    "Regelungstechnik und Robotik in der Medizin",
    "Medizinische Softwareentwicklung",
    "Embedded Systems für Healthcare",
    "ZHAW Entwicklungsprojekt MedTech",
    "Schweizer Medizinalrecht und MDR",
    "Biomaterialien und Implantate"
  ],
  "careers": [
    {
      "title": "MedTech Systems Developer Schweiz",
      "desc": "Entwicklung modernster Medizintechnik für Schweizer MedTech-Konzerne.",
      "sal": "95.000 CHF – 130.000 CHF",
      "skills": [
        "Signal Processing",
        "Embedded C++",
        "MedTech Regulation",
        "Sensors"
      ]
    }
  ]
});

export const OST_MEDTECH_BSC = createProgramDataset({
  "constName": "OST_MEDTECH_BSC",
  "prefix": "OST-MED",
  "university": "OST – Ostschweizer Fachhochschule",
  "faculty": "Departement Technik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "OST_BSc_Medizintechnik.pdf",
  "highlights": [
    "Campus Buchs / Rapperswil",
    "Präzisionsmesstechnik",
    "Micro-Engineering"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Physikalische Grundlagen I",
    "Informatik und Programmierung I",
    "Einführung in die Medizintechnik",
    "Mathematik für Ingenieure II",
    "Physikalische Grundlagen II",
    "Elektrotechnik und Messtechnik",
    "Biologie und Anatomie"
  ],
  "specTitles": [
    "Präzisions- und Mikromechanik für MedTech",
    "Medizinische Sensorik & Optik",
    "Konstruktion und CAD für Implantate",
    "Biokompatible Oberflächen & Werkstoffe",
    "Signalverarbeitung im medizinischen Umfeld",
    "Praxisprojekt Medizintechnik OST",
    "Qualitäts- und Risikomanagement ISO 13485",
    "Mechatronische Systeme im OP"
  ],
  "careers": [
    {
      "title": "Precision MedTech Engineer",
      "desc": "Entwicklung mikromechanischer und optischer Komponenten für Medizingeräte.",
      "sal": "92.000 CHF – 125.000 CHF",
      "skills": [
        "Mikrosystemtechnik",
        "Präzisionsmechanik",
        "CAD",
        "ISO 13485"
      ]
    }
  ]
});
