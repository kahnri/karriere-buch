// Auto-generated Dataset: aerospace_automotive_logistics_programs.ts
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

export const UNI_STUTTGART_AERO_BSC = createProgramDataset({
  "constName": "UNI_STUTTGART_AERO_BSC",
  "prefix": "UST-AERO",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät Luft- und Raumfahrttechnik und Geodäsie",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniStuttgart_BSc_Luft_und_Raumfahrttechnik.pdf",
  "highlights": [
    "Stuttgarter Flugzeugbau",
    "Aerodynamik & Windkanäle",
    "Raumfahrtsysteme"
  ],
  "coreTitles": [
    "Höhere Mathematik I",
    "Technische Mechanik I (Statik)",
    "Werkstoffkunde für Luft- und Raumfahrt",
    "Einführung in die Luft- und Raumfahrttechnik",
    "Höhere Mathematik II",
    "Technische Mechanik II (Elastostatik)",
    "Thermodynamik I",
    "Grundlagen der Elektrotechnik"
  ],
  "specTitles": [
    "Aerodynamik I (Unterturbulente Strömungen)",
    "Flugmechanik & Flugregelung",
    "Flugzeugentwurf und Konstruktion",
    "Raumfahrtsysteme & Raketenantriebe",
    "Leichtbau und Faserverbundwerkstoffe",
    "Flugversuch und Windkanalpraktikum",
    "Strukturdynamik und Aeroelastizität",
    "Numerische Strömungsmechanik (CFD)"
  ],
  "careers": [
    {
      "title": "Aerospace Systems Engineer",
      "desc": "Entwicklung und Auslegung von Flugzeug- und Satellitensystemen.",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "Aerodynamik",
        "CFD",
        "Flugmechanik",
        "Leichtbau"
      ]
    }
  ]
});

export const UNI_STUTTGART_MOBILITY_MSC = createProgramDataset({
  "constName": "UNI_STUTTGART_MOBILITY_MSC",
  "prefix": "UST-EMOB",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät für Energie-, Verfahrens- und Biotechnik / Maschinenbau",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniStuttgart_MSc_Elektromobilitaet.pdf",
  "highlights": [
    "Stuttgart Automotive Region",
    "Batterietechnologie",
    "Autonome Fahrsysteme"
  ],
  "coreTitles": [
    "Elektrische Antriebe und Leistungselektronik für EVs",
    "Batteriesystemtechnik & Batteriemanagement (BMS)",
    "Sensordatenfusion und Umgebungswahrnehmung",
    "Bahnplanung und Trajektorienregelung",
    "Fahrzeugdynamik und vernetzte Mobilität",
    "Sicherheit und Zuverlässigkeit autonomer Systeme (ISO 26262)"
  ],
  "specTitles": [
    "Forschungs- und Industrieprojekt Autonomes Fahren",
    "Machine Learning für Fahrerassistenzsysteme",
    "Technologiemanagement & Transformationsökonomie"
  ],
  "careers": [
    {
      "title": "Autonomous Driving Software Engineer",
      "desc": "Entwicklung von Perception- und Bahnplanungsalgorithmen für ADAS Level 3/4.",
      "sal": "68.000 € – 96.000 €",
      "skills": [
        "ROS2",
        "Sensor Fusion",
        "Kalman-Filter",
        "C++"
      ]
    }
  ]
});

export const TUM_MOBILITY_SYS_BSC = createProgramDataset({
  "constName": "TUM_MOBILITY_SYS_BSC",
  "prefix": "TUM-IMS",
  "university": "Technische Universität München",
  "faculty": "TUM School of Engineering and Design",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUM_BSc_Intelligent_Mobility_Systems.pdf",
  "highlights": [
    "TUM Mobility Hub",
    "V2X Kommunikation",
    "Nachhaltige Verkehrssysteme"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Physik und Mechanik mobiler Systeme",
    "Grundlagen der Informatik & Algorithmen",
    "Einführung in Mobilitätssysteme",
    "Mathematik für Ingenieure II",
    "Elektronik & Sensortechnik",
    "Systemdynamik & Modellbildung",
    "Verkehrsökonometrie & Statistik"
  ],
  "specTitles": [
    "Vernetzte Fahrzeuge & V2X-Kommunikation",
    "Flottensteuerung & On-Demand-Mobilität",
    "Verkehrssimulation mit SUMO & MATSim",
    "Infrastruktur für Elektromobilität & Ladezyklen",
    "Autonome Transportsysteme",
    "TUM Mobility Innovation Project",
    "Recht und Ethik autonomer Transportsysteme",
    "Sensorik und Perzeption für Mobilität"
  ],
  "careers": [
    {
      "title": "Intelligent Mobility Architect",
      "desc": "Entwurf und Simulation vernetzter städtischer Verkehrssysteme und Flotten.",
      "sal": "64.000 € – 90.000 €",
      "skills": [
        "V2X",
        "SUMO/MATSim",
        "Python",
        "Mobility Data"
      ]
    }
  ]
});

export const RWTH_MOBILITAET_LOGISTIK_BSC = createProgramDataset({
  "constName": "RWTH_MOBILITAET_LOGISTIK_BSC",
  "prefix": "RWTH-MOB",
  "university": "RWTH Aachen University",
  "faculty": "Fakultät für Bauingenieurwesen / Verkehrswissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "RWTH_BSc_Mobilitaet_und_Verkehrswesen.pdf",
  "highlights": [
    "Aachener Verkehrswissenschaften",
    "Intermodale Transportsysteme",
    "Bahn- und Straßenverkehr"
  ],
  "coreTitles": [
    "Höhere Mathematik I",
    "Technische Mechanik I",
    "Einführung in das Verkehrswesen",
    "Geodäsie und Geoinformationssysteme",
    "Höhere Mathematik II",
    "Technische Mechanik II",
    "Betriebswirtschaftslehre im Verkehr",
    "Grundlagen der Elektrotechnik"
  ],
  "specTitles": [
    "Straßenentwurf und Verkehrssicherheit",
    "Eisenbahnbetrieb und Bahntechnik",
    "Öffentlicher Personennahverkehr (ÖPNV) Konzeption",
    "Verkehrsmodellierung mit VISUM",
    "Flughafen- und Luftverkehrsplanung",
    "Logistikketten und Güterverkehr",
    "Interdisziplinäres Verkehrsprojekt RWTH",
    "Umweltauswirkungen des Verkehrs"
  ],
  "careers": [
    {
      "title": "Transportation Planning Engineer",
      "desc": "Planung und Optimierung von Nahverkehrs- und Fernverkehrsnetzen.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "VISUM/VISSIM",
        "Verkehrsplanung",
        "Bahntechnik",
        "ÖPNV"
      ]
    }
  ]
});

export const TU_BRAUNSCHWEIG_AERO_BSC = createProgramDataset({
  "constName": "TU_BRAUNSCHWEIG_AERO_BSC",
  "prefix": "TUBS-AERO",
  "university": "Technische Universität Braunschweig",
  "faculty": "Fakultät für Maschinenbau",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUBraunschweig_BSc_Luft_und_Raumfahrt.pdf",
  "highlights": [
    "Forschungsflughafen Braunschweig",
    "DLR & LBA Partnerschaft",
    "Flugmesstechnik"
  ],
  "coreTitles": [
    "Lineare Algebra und Analysis I",
    "Mechanik I (Statik)",
    "Konstruktionslehre I (CAD)",
    "Einführung in die Luftfahrt",
    "Lineare Algebra und Analysis II",
    "Mechanik II (Kinetik)",
    "Thermodynamik & Wärmeübertragung",
    "Werkstofftechnik der Luftfahrt"
  ],
  "specTitles": [
    "Aerodynamik der Flugzeuge",
    "Flugführung und Avionik",
    "Flugantriebe & Turbomaschinen",
    "Leichtbau und Faserverbundstrukturen",
    "Flugmechanik & Flugregelung",
    "Praktikum Forschungsflughafen Braunschweig",
    "Satellitentechnik & Orbitmechanik",
    "Flugzeugsysteme und Bordnetze"
  ],
  "careers": [
    {
      "title": "Flight Test Engineer",
      "desc": "Planung und Durchführung experimenteller Flugtests und Zertifizierungen.",
      "sal": "60.000 € – 86.000 €",
      "skills": [
        "Flugmesstechnik",
        "DLR Kooperation",
        "Matlab",
        "Aeroelastik"
      ]
    }
  ]
});

export const TU_BRAUNSCHWEIG_MOBILITAET_BSC = createProgramDataset({
  "constName": "TU_BRAUNSCHWEIG_MOBILITAET_BSC",
  "prefix": "TUBS-MOB",
  "university": "Technische Universität Braunschweig",
  "faculty": "Fakultät Architektur, Bauingenieurwesen und Umweltwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUBraunschweig_BSc_Mobilitaet_Verkehr.pdf",
  "highlights": [
    "Schienenverkehrsforschung (IfEV)",
    "Intelligente Transportsysteme",
    "Verkehrsökologie"
  ],
  "coreTitles": [
    "Mathematik I für Verkehrsingenieure",
    "Grundlagen des Verkehrswesens",
    "Statik und Tragwerkslehre",
    "Informatik im Ingenieurwesen",
    "Mathematik II für Verkehrsingenieure",
    "Dynamik und Kinematik",
    "Grundlagen der Wirtschaftswissenschaften",
    "Verkehrs- und Stadtplanung Grundlagen"
  ],
  "specTitles": [
    "Bahnbetrieb und Schieneninfrastruktur",
    "Straßenverkehrstechnik und Telematik",
    "Konzepte der Verkehrswende & Mikromobilität",
    "Verkehrssimulation und Algorithmen",
    "Güterverkehr und multimodale Logistik",
    "Studienprojekt Mobilitätssysteme",
    "Umwelt- und Lärmschutz im Verkehr",
    "Automatisierter Bahnbetrieb (ATO/ETCS)"
  ],
  "careers": [
    {
      "title": "Railway & Transport Systems Planner",
      "desc": "Projektierung von Eisenbahnkorridoren und Fahrplankonzepten.",
      "sal": "57.000 € – 80.000 €",
      "skills": [
        "Eisenbahnwesen",
        "Fahrplankonstruktion",
        "Verkehrswende",
        "GIS"
      ]
    }
  ]
});

export const TU_BERLIN_AEROSPACE_BSC = createProgramDataset({
  "constName": "TU_BERLIN_AEROSPACE_BSC",
  "prefix": "TUB-AERO",
  "university": "Technische Universität Berlin",
  "faculty": "Fakultät Verkehrs- und Maschinensysteme",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUBerlin_BSc_Luft_und_Raumfahrttechnik.pdf",
  "highlights": [
    "TU Berlin Kleinsatelliten (BEESAT)",
    "Fluiddynamik",
    "Raumfahrtantriebe"
  ],
  "coreTitles": [
    "Lineare Algebra & Analysis I",
    "Mechanik I (Statik)",
    "Werkstofftechnik I",
    "Einführung in die Luft- und Raumfahrttechnik",
    "Analysis II",
    "Mechanik II (Kinetik & Schwingungen)",
    "Thermodynamik I",
    "Konstruktionslehre & CAD"
  ],
  "specTitles": [
    "Aerodynamik & Grenzschichttheorie",
    "Flugzeugentwurf und Missionsanalyse",
    "Raumfahrtsysteme & Kleinsatelliten (BEESAT)",
    "Luftfahrtantriebe (Gasturbinen)",
    "Strukturmechanik des Leichtbaus",
    "Praktikum Flugzeugsysteme & Raumfahrtlabor",
    "Flugmechanik & Regelsysteme",
    "Raumfahrtmissionen & Wiedereintritt"
  ],
  "careers": [
    {
      "title": "Satellite Operations Engineer",
      "desc": "Bau, Test und Missionsbetrieb von CubeSats und Kleinsatelliten.",
      "sal": "60.000 € – 85.000 €",
      "skills": [
        "CubeSat",
        "Orbital Mechanics",
        "Python/C++",
        "Thermal Analysis"
      ]
    }
  ]
});

export const FH_AACHEN_AERO_BENG = createProgramDataset({
  "constName": "FH_AACHEN_AERO_BENG",
  "prefix": "FHA-AERO",
  "university": "FH Aachen University of Applied Sciences",
  "faculty": "Fachbereich Luft- und Raumfahrttechnik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "FHAachen_BEng_Luft_und_Raumfahrttechnik.pdf",
  "highlights": [
    "Flugplatz Merzbrück Forschungszentrum",
    "Flugzeugbaupraxis",
    "Windkanalversuche"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Physik und Technische Mechanik I",
    "Werkstoffe der Luftfahrt",
    "Einführung in den Flugzeugbau",
    "Mathematik für Ingenieure II",
    "Technische Mechanik II (Festigkeit)",
    "Elektrotechnik und Avionik Grundlagen",
    "Informatik und Programmierung"
  ],
  "specTitles": [
    "Aerodynamik und Flugleistungen",
    "Flugzeugstrukturen und Leichtbau",
    "Triebwerkstechnik und Antriebe",
    "Flugregelung und Autopiloten",
    "Konstruktion im Flugzeugbau mit CATIA",
    "Flugmess- und Windkanalpraktikum Merzbrück",
    "EASA-Vorschriften & Zulassung",
    "Satellitentechnik und Weltraumumgebung"
  ],
  "careers": [
    {
      "title": "Aviation Manufacturing Engineer",
      "desc": "Fertigungs- und Zulassungsingenieur in Flugzeug- und Triebwerksunternehmen.",
      "sal": "57.000 € – 80.000 €",
      "skills": [
        "Flugzeugbau",
        "Composite Production",
        "CATIA V5",
        "EASA Part 21"
      ]
    }
  ]
});

export const FH_AACHEN_FAHRZEUG_BENG = createProgramDataset({
  "constName": "FH_AACHEN_FAHRZEUG_BENG",
  "prefix": "FHA-FAHR",
  "university": "FH Aachen University of Applied Sciences",
  "faculty": "Fachbereich Luft- und Raumfahrttechnik / Maschinenbau",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "FHAachen_BEng_Fahrzeugtechnik.pdf",
  "highlights": [
    "Aldenhoven Testing Center Kooperation",
    "Elektroantriebe",
    "Fahrwerktechnik"
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Technische Mechanik I",
    "Grundlagen der Elektrotechnik I",
    "Einführung in die Kraftfahrzeugtechnik",
    "Ingenieurmathematik II",
    "Technische Mechanik II",
    "Thermodynamik & Strömung",
    "CAD & Konstruktionselemente"
  ],
  "specTitles": [
    "Elektrische Fahrzeugantriebe & Batterien",
    "Fahrwerktechnik und Fahrdynamik",
    "Leistungselektronik & Inverter",
    "Fahrzeugsicherheit und Crashanalyse",
    "Thermomanagement im Elektrofahrzeug",
    "Prüfstandspraktikum Fahrzeugantriebe",
    "Autonomes Fahren & Fahrerassistenz",
    "Qualitätsmanagement Automotive (IATF 16949)"
  ],
  "careers": [
    {
      "title": "Automotive Drivetrain Engineer",
      "desc": "Auslegung elektrischer und hybrider Antriebsstränge für PKW und Nutzfahrzeuge.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "E-Achsen",
        "Inverter",
        "Matlab/Simulink",
        "Fahrprüfstand"
      ]
    }
  ]
});

export const TH_INGOLSTADT_AERO_BSC = createProgramDataset({
  "constName": "TH_INGOLSTADT_AERO_BSC",
  "prefix": "THI-AERO",
  "university": "Technische Hochschule Ingolstadt",
  "faculty": "Fakultät Maschinenbau",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "THIngolstadt_BSc_Aeronautical_Space.pdf",
  "highlights": [
    "Airbus Defence & Space Manching Nähe",
    "Urban Air Mobility Hub",
    "Englischsprachige Tracks"
  ],
  "coreTitles": [
    "Mathematics for Aerospace I",
    "Engineering Mechanics I",
    "Materials Science for Aerospace",
    "Introduction to Aeronautics",
    "Mathematics for Aerospace II",
    "Engineering Mechanics II",
    "Thermodynamics & Heat Transfer",
    "Electrical Engineering & Avionics"
  ],
  "specTitles": [
    "Aerodynamics & Flight Mechanics",
    "Urban Air Mobility & eVTOL Design",
    "Spacecraft Propulsion & Orbital Dynamics",
    "Aircraft Structures & Lightweight Design",
    "Flight Control Systems & Autopilots",
    "Aerospace Design Project Manching",
    "Space Operations & Systems Engineering",
    "Airworthiness & Aviation Law"
  ],
  "careers": [
    {
      "title": "UAV & Urban Air Mobility Developer",
      "desc": "Konstruktion und Erprobung autonomer Drohnen und Flugtaxis.",
      "sal": "60.000 € – 85.000 €",
      "skills": [
        "eVTOL",
        "Flight Controller",
        "Aerodynamik",
        "ArduPilot"
      ]
    }
  ]
});

export const HS_ESSLINGEN_FAHRZEUG_BENG = createProgramDataset({
  "constName": "HS_ESSLINGEN_FAHRZEUG_BENG",
  "prefix": "HSE-FAHR",
  "university": "Hochschule Esslingen",
  "faculty": "Fakultät Fahrzeugtechnik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HSEsslingen_BEng_Fahrzeugtechnik.pdf",
  "highlights": [
    "Traditionsstandort Fahrzeugbau",
    "Mercedes-Benz & Porsche Kooperation",
    "Rennteam"
  ],
  "coreTitles": [
    "Mathematik für Fahrzeugingenieure I",
    "Technische Mechanik I",
    "Physik und Werkstoffe",
    "Einführung in das Automobil",
    "Mathematik für Fahrzeugingenieure II",
    "Technische Mechanik II",
    "Elektrotechnik und Elektronik",
    "Maschinenelemente & CAD"
  ],
  "specTitles": [
    "Elektrische Fahrzeugantriebe & Speicher",
    "Fahrwerktechnik und Lenksysteme",
    "Thermisches Management im Automobil",
    "Sensorsysteme & ADAS",
    "Fahrzeugversuch & Akustik (NVH)",
    "Industrieprojekt Fahrzeugtechnik Esslingen",
    "Funktionale Sicherheit im KFZ (ISO 26262)",
    "Karosseriebau & Leichtbauwerkstoffe"
  ],
  "careers": [
    {
      "title": "Automotive Development Specialist",
      "desc": "Entwicklung und Validierung von Fahrwerks- und E-Antriebskomponenten.",
      "sal": "60.000 € – 86.000 €",
      "skills": [
        "Fahrwerk",
        "E-Mobilität",
        "CATIA",
        "Simulink"
      ]
    }
  ]
});

export const TU_DARMSTADT_LOGISTIK_BSC = createProgramDataset({
  "constName": "TU_DARMSTADT_LOGISTIK_BSC",
  "prefix": "TUD-LOG",
  "university": "Technische Universität Darmstadt",
  "faculty": "Rechts- und Wirtschaftswissenschaften / Maschinenbau",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUDarmstadt_BSc_WING_Logistik.pdf",
  "highlights": [
    "Darmstädter Supply Chain Excellence",
    "Logistiknetzwerke",
    "Operations Research"
  ],
  "coreTitles": [
    "Mathematik für Wirtschaftswissenschaftler I",
    "Buchführung und Bilanzen",
    "Grundlagen des Maschinenbaus I",
    "Einführung in das Wirtschaftsingenieurwesen",
    "Mathematik für Wirtschaftswissenschaftler II",
    "Kosten- und Leistungsrechnung",
    "Grundlagen des Maschinenbaus II",
    "Mikro- und Makroökonomie"
  ],
  "specTitles": [
    "Supply Chain Management & Netzwerkauslegung",
    "Operations Research & Lineare Optimierung",
    "Materialflusssysteme & Lagerlogistik",
    "Produktionsplanung und Steuerung (PPS)",
    "Digitale Logistik & SAP S/4HANA",
    "Interdisziplinäres Projektstudium WING",
    "Verkehrslogistik und multimodale Korridore",
    "Nachhaltiges Supply Chain Management"
  ],
  "careers": [
    {
      "title": "Global Supply Chain Architect",
      "desc": "Modellierung und Optimierung weltweiter Lieferketten und Distributionszentren.",
      "sal": "60.000 € – 86.000 €",
      "skills": [
        "Operations Research",
        "Supply Chain Design",
        "SAP S/4HANA",
        "Python"
      ]
    }
  ]
});

export const TU_DRESDEN_VERKEHR_BSC = createProgramDataset({
  "constName": "TU_DRESDEN_VERKEHR_BSC",
  "prefix": "TUDD-VERK",
  "university": "Technische Universität Dresden",
  "faculty": "Fakultät Verkehrswissenschaften Friedrich List",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUDresden_BSc_Verkehrsingenieurwesen.pdf",
  "highlights": [
    "Fakultät Friedrich List (einzigartig in DACH)",
    "Integrierte Verkehrssysteme",
    "Eisenbahnbetriebslabor"
  ],
  "coreTitles": [
    "Mathematik für Verkehrsingenieure I",
    "Grundlagen der Verkehrswissenschaften",
    "Physik und Technische Mechanik I",
    "Einführung in die Verkehrswirtschaft",
    "Mathematik für Verkehrsingenieure II",
    "Technische Mechanik II",
    "Grundlagen der Elektrotechnik & Informationstechnik",
    "Verkehrsökologie und Mobilitätsverhalten"
  ],
  "specTitles": [
    "Verkehrsplanung und Verkehrstechnik",
    "Eisenbahnsicherungstechnik und Zugbeeinflussung",
    "Eisenbahnbetriebslabor Dresden (EBL)",
    "Telematik im Straßenverkehr",
    "Logistik und Güterverkehrssysteme",
    "Interdisziplinäres Verkehrsprojekt",
    "Luftverkehrssysteme und Flugsicherung",
    "Nachhaltige Stadt- und Verkehrsgestaltung"
  ],
  "careers": [
    {
      "title": "Traffic Telematics Engineer",
      "desc": "Planung und Betrieb intelligenter Verkehrsleitsysteme auf Straße und Schiene.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Verkehrstelematik",
        "Eisenbahnbetrieb",
        "VISUM",
        "Verkehrsleitrechner"
      ]
    }
  ]
});

export const UNI_BREMEN_AERO_BSC = createProgramDataset({
  "constName": "UNI_BREMEN_AERO_BSC",
  "prefix": "BREM-AERO",
  "university": "Universität Bremen",
  "faculty": "Fachbereich Produktionstechnik / Luft- und Raumfahrt",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniBremen_BSc_Space_Engineering.pdf",
  "highlights": [
    "ZARM Fallturm Bremen",
    "Luft- und Raumfahrtstadt Bremen (Ariane)",
    "Schwerelosigkeitsforschung"
  ],
  "coreTitles": [
    "Mathematik I für Ingenieure",
    "Technische Mechanik I",
    "Werkstofftechnik I",
    "Einführung in die Raumfahrttechnik",
    "Mathematik II für Ingenieure",
    "Technische Mechanik II",
    "Thermodynamik I",
    "Elektrotechnik und Elektronik"
  ],
  "specTitles": [
    "Raumfahrtdynamik und Missionsplanung",
    "Aerodynamik und Flugmechanik",
    "ZARM Fallturm-Experimente & Mikrogravitation",
    "Strukturberechnung von Raumfahrzeugen",
    "Satellitensysteme und Nutzlastintegration",
    "Projektarbeit Raumfahrttechnik Bremen",
    "Raketenantriebe & Verbrennung",
    "Thermalkontrolle in Raumfahrzeugen"
  ],
  "careers": [
    {
      "title": "Space Mission Systems Engineer",
      "desc": "Entwicklung und Integration von Satelliten- und Nutzlastmodulen.",
      "sal": "62.000 € – 88.000 €",
      "skills": [
        "ArianeGroup Ecosystem",
        "Fallturm-Versuche",
        "Orbitaldynamik",
        "CAD"
      ]
    }
  ]
});

export const UNI_BREMEN_LOGISTIK_BSC = createProgramDataset({
  "constName": "UNI_BREMEN_LOGISTIK_BSC",
  "prefix": "BREM-PRODLOG",
  "university": "Universität Bremen",
  "faculty": "Fachbereich Produktionstechnik - Maschinenbau & Verfahrenstechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniBremen_BSc_Produktionstechnik_Logistik.pdf",
  "highlights": [
    "BIBA Bremer Institut für Produktion und Logistik",
    "Maritime Logistik & Häfen",
    "Fertigungsautomatisierung"
  ],
  "coreTitles": [
    "Mathematik I",
    "Mechanik I",
    "Grundlagen der Fertigungstechnik",
    "Einführung in Logistik und Produktion",
    "Mathematik II",
    "Mechanik II",
    "Werkstoffwissenschaften",
    "Betriebswirtschaftliche Grundlagen"
  ],
  "specTitles": [
    "Fabrikplanung und Fertigungsautomatisierung",
    "Maritime Logistik und Hafentechnologien",
    "Logistiknetzwerke & Supply Chain Design",
    "Materialflusssimulation (BIBA)",
    "Qualitätsmanagement & Six Sigma",
    "Projektstudium Produktionstechnik",
    "Industrierobotik in der Produktion",
    "Nachhaltige Produktionssysteme & Kreislaufwirtschaft"
  ],
  "careers": [
    {
      "title": "Maritime Logistics & Port Engineer",
      "desc": "Steuerung und Digitalisierung automatisierter Containerterminals und Umschlaganlagen.",
      "sal": "58.000 € – 82.000 €",
      "skills": [
        "Port Logistics",
        "Automatisierung",
        "Simio/AnyLogic",
        "SAP"
      ]
    }
  ]
});

export const FH_JOANNEUM_AERO_BSC = createProgramDataset({
  "constName": "FH_JOANNEUM_AERO_BSC",
  "prefix": "FHJ-AVIA",
  "university": "FH Joanneum Graz",
  "faculty": "Department Angewandte Informatik & Mobilität",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHJoanneum_BSc_Luftfahrt_Aviation.pdf",
  "highlights": [
    "Flugsimulator Graz",
    "Aerospace Cluster Styria",
    "Flugbetriebstechnik"
  ],
  "coreTitles": [
    "Mathematik für Luftfahrt I",
    "Grundlagen der Mechanik I",
    "Elektrotechnik und Elektronik",
    "Einführung in die Luftfahrt",
    "Mathematik für Luftfahrt II",
    "Grundlagen der Mechanik II",
    "Thermodynamik & Aerodynamik Grundlagen",
    "Informatik für Luftfahrtsysteme"
  ],
  "specTitles": [
    "Flugzeugsysteme und Bordnetze",
    "Aerodynamik und Flugmechanik",
    "Flugantriebe und Triebwerkswartung",
    "Avionik- und Flugsicherungssysteme",
    "Luftrecht und Zertifizierung (EASA Part 21/145)",
    "Praxisprojekt im Flugsimulatorlabor",
    "Wartung und Instandhaltung (MRO)",
    "Human Factors und Flugsicherheit"
  ],
  "careers": [
    {
      "title": "Aviation Operations Specialist",
      "desc": "Wartungsmanagement und Flugbetriebsüberwachung bei Airlines und MROs.",
      "sal": "52.000 € – 75.000 €",
      "skills": [
        "MRO",
        "EASA Part M/145",
        "Flight Simulation",
        "Avionik"
      ]
    }
  ]
});

export const FH_JOANNEUM_AUTOMOTIVE_BSC = createProgramDataset({
  "constName": "FH_JOANNEUM_AUTOMOTIVE_BSC",
  "prefix": "FHJ-AUTO",
  "university": "FH Joanneum Graz",
  "faculty": "Department Angewandte Informatik & Mobilität",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FHJoanneum_BSc_Fahrzeugtechnik.pdf",
  "highlights": [
    "ACstyria Autocluster",
    "Formula Student Team joanneum racing",
    "Magna Steyr & AVL Nähe"
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Technische Mechanik I",
    "Physik und Werkstoffe",
    "Grundlagen des Kraftfahrzeugs",
    "Ingenieurmathematik II",
    "Technische Mechanik II",
    "Elektrotechnik im KFZ",
    "Maschinenelemente & CAD"
  ],
  "specTitles": [
    "Fahrwerk und Fahrdynamikregelung",
    "Elektrifizierte Antriebsstränge & Hybridtechnik",
    "Verbrennungskraftmaschinen & Thermomanagement",
    "Fahrzeugsicherheit und Insassenschutz",
    "Prüfstandstechnik und Messtechnik (AVL)",
    "joanneum racing Projektstudium",
    "Elektronik- und Vernetzungsarchitekturen",
    "Produktionsprozesse im Automobilbau"
  ],
  "careers": [
    {
      "title": "Automotive Testing Engineer",
      "desc": "Prüfstands- und Validierungsingenieur bei Magna Steyr oder AVL Graz.",
      "sal": "54.000 € – 78.000 €",
      "skills": [
        "AVL Puma",
        "Fahrdynamik",
        "E-Antrieb",
        "CANoe"
      ]
    }
  ]
});

export const ZHAW_AVIATION_BSC = createProgramDataset({
  "constName": "ZHAW_AVIATION_BSC",
  "prefix": "ZHAW-AVIA",
  "university": "ZHAW Zürcher Hochschule für Angewandte Wissenschaften",
  "faculty": "Centre for Aviation (ZAV) / School of Engineering",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "ZHAW_BSc_Aviatik.pdf",
  "highlights": [
    "ZAV Centre for Aviation",
    "Kooperation mit Flughafen Zürich & Swiss",
    "Flugbetrieb und Technik"
  ],
  "coreTitles": [
    "Analysis und Lineare Algebra I",
    "Mechanik und Thermodynamik",
    "Grundlagen der Aviatik",
    "Elektrotechnik und Signalverarbeitung",
    "Analysis und Lineare Algebra II",
    "Dynamik und Strömungslehre",
    "Informatik und Programmierung",
    "Werkstoffe und Fertigung in der Aviatik"
  ],
  "specTitles": [
    "Flugzeugsysteme und Flugmechanik",
    "Air Traffic Management & Flugsicherung",
    "Flughafenbetrieb und Flughafenplanung",
    "Flugantriebe und Triebwerkswartung",
    "Aviation Safety & Human Factors",
    "ZHAW Aviatik-Projekt am Flughafen Zürich",
    "Schweizer und internationales Luftfahrtrecht (BAZL/EASA)",
    "Nachhaltige Luftfahrt & SAF-Treibstoffe"
  ],
  "careers": [
    {
      "title": "Aviation Safety & Operations Analyst Schweiz",
      "desc": "Flugbetriebsleitung und Sicherheitsaudits bei Airlines und Flughäfen.",
      "sal": "95.000 CHF – 130.000 CHF",
      "skills": [
        "Safety Management Systems",
        "Air Traffic Management",
        "Flight Data Monitoring",
        "EASA/FOCA"
      ]
    }
  ]
});

export const ZHAW_MOBILITY_BSC = createProgramDataset({
  "constName": "ZHAW_MOBILITY_BSC",
  "prefix": "ZHAW-MOB",
  "university": "ZHAW Zürcher Hochschule für Angewandte Wissenschaften",
  "faculty": "School of Engineering",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "ZHAW_BSc_Verkehrssysteme.pdf",
  "highlights": [
    "Schweizer Taktfahrplan & SBB Kooperation",
    "Intermodale Mobilität",
    "Verkehrstelematik"
  ],
  "coreTitles": [
    "Mathematik I für Verkehrswissenschaften",
    "Einführung in Verkehrssysteme",
    "Grundlagen der Volkswirtschaftslehre",
    "Physik und Technische Grundlagen",
    "Mathematik II für Verkehrswissenschaften",
    "Statistik und Datenanalyse",
    "Informatik und Programmierung",
    "Städtische und regionale Raumplanung"
  ],
  "specTitles": [
    "Bahnbetrieb und Bahnsystemtechnik (SBB-Standard)",
    "Integrierte Taktfahrpläne und Netzgestaltung",
    "Telematik und intelligentes Verkehrsmanagement",
    "Intermodale Personen- und Gütermobilität",
    "Verkehrsökonomie und Finanzierung von Verkehrsbauten",
    "Praxisprojekt Verkehrssysteme Schweiz",
    "Nachhaltige Mobilitätskonzepte & Mikromobilität",
    "Sicherheit und Betriebsabwicklung"
  ],
  "careers": [
    {
      "title": "Mobility Systems Planner Schweiz",
      "desc": "Entwicklung und Fahrplankonzeption für Schweizer Bahn- und Verkehrsnetze.",
      "sal": "92.000 CHF – 125.000 CHF",
      "skills": [
        "Taktfahrplan",
        "SBB Standards",
        "GIS",
        "Verkehrsökonometrie"
      ]
    }
  ]
});

export const HS_KEMPTEN_FAHRZEUG_BENG = createProgramDataset({
  "constName": "HS_KEMPTEN_FAHRZEUG_BENG",
  "prefix": "HSK-FAHR",
  "university": "Hochschule Kempten",
  "faculty": "Fakultät Maschinenbau",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HSKempten_BEng_Fahrzeugtechnik.pdf",
  "highlights": [
    "Allgäu Automotive & ABT Sportsline Nähe",
    "Fahrzeugsicherheit & Sensorik",
    "Praxissemester"
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Physik und Technische Mechanik I",
    "Werkstofftechnik",
    "Einführung in die Fahrzeugtechnik",
    "Ingenieurmathematik II",
    "Technische Mechanik II (Festigkeitslehre)",
    "Elektrotechnik und Elektronik",
    "Maschinenelemente & CAD I"
  ],
  "specTitles": [
    "Fahrwerktechnik und Radaufhängungen",
    "Elektrische Antriebe und Batterietechnik",
    "Fahrzeugaerodynamik und Karosserie",
    "Fahrdynamik und Regelsysteme (ESP/ABS)",
    "Motor- und Antriebsprüfstände",
    "Industrieprojekt Fahrzeugtechnik Kempten",
    "Sicherheitssysteme und Fahrerassistenz",
    "Automobilproduktion und Logistik"
  ],
  "careers": [
    {
      "title": "Chassis & Dynamics Engineer",
      "desc": "Abstimmung von Fahrwerk, Dämpfung und Lenkung für sportliche Fahrzeuge.",
      "sal": "55.000 € – 78.000 €",
      "skills": [
        "Fahrwerksabstimmung",
        "Fahrdynamik",
        "CAD",
        "Messtechnik"
      ]
    }
  ]
});

export const HS_LANDSHUT_AUTOMOTIVE_BENG = createProgramDataset({
  "constName": "HS_LANDSHUT_AUTOMOTIVE_BENG",
  "prefix": "HSL-AUTO",
  "university": "Hochschule Landshut",
  "faculty": "Fakultät Maschinen- und Bauwesen",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HSLandshut_BEng_Automobil_Nutzfahrzeuge.pdf",
  "highlights": [
    "BMW Werk Dingolfing Partnerschaft",
    "Nutzfahrzeugtechnik & Schwermaschinen",
    "Leichtbau"
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I",
    "Technische Mechanik I",
    "Werkstoffwissenschaften",
    "Einführung in Kraft- und Nutzfahrzeuge",
    "Mathematik für Ingenieure II",
    "Technische Mechanik II",
    "Elektrotechnik und Messtechnik",
    "Konstruktionsgrundlagen & CAD"
  ],
  "specTitles": [
    "Nutzfahrzeugtechnik und Fahrwerkskonzepte",
    "Elektrische und brennstoffzellenbasierte Antriebe",
    "Hydraulik und Pneumatik im Nutzfahrzeug",
    "Leichtbau und Festigkeitsnachweise (FEM)",
    "Fahrdynamik schwerer Nutzfahrzeuge",
    "Entwicklungsprojekt Dingolfing Kooperation",
    "Elektronische Steuerungssysteme und CAN-Bus",
    "Erprobung und Prüfstandstechnik"
  ],
  "careers": [
    {
      "title": "Commercial Vehicle Engineer",
      "desc": "Konstruktion und Erprobung von LKW-Chassis und elektrischen Schwerlastantrieben.",
      "sal": "56.000 € – 80.000 €",
      "skills": [
        "Nutzfahrzeuge",
        "Schwerlast E-Antrieb",
        "Hydraulik",
        "CAD"
      ]
    }
  ]
});

export const HS_PFORZHEIM_LOGISTIK_BSC = createProgramDataset({
  "constName": "HS_PFORZHEIM_LOGISTIK_BSC",
  "prefix": "HSP-SCLOG",
  "university": "Hochschule Pforzheim",
  "faculty": "Fakultät für Wirtschaft und Recht",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "HSPforzheim_BSc_Supply_Chain_Logistik.pdf",
  "highlights": [
    "AACSB-akkreditierte Business School",
    "Digital Twin in Supply Chains",
    "Praxissemester"
  ],
  "coreTitles": [
    "Mathematik und Statistik I",
    "Grundlagen der BWL",
    "Einführung in Supply Chain Management",
    "Wirtschaftsinformatik & IT-Systeme",
    "Mathematik und Statistik II",
    "Kostenrechnung & Controlling",
    "Grundlagen der Logistik",
    "Unternehmensrecht & Transportrecht"
  ],
  "specTitles": [
    "Supply Chain Planning & SAP IBP",
    "Digital Logistics & Supply Chain Control Towers",
    "Transportlogistik und Tourenplanung",
    "Bestandsmanagement und Dispositionsverfahren",
    "Operations Research in der Logistik",
    "Praxisprojekt Supply Chain Pforzheim",
    "Nachhaltige Logistik & Green Supply Chains",
    "Globale Beschaffung und Lieferantenmanagement"
  ],
  "careers": [
    {
      "title": "Digital Supply Chain Consultant",
      "desc": "Optimierung und End-to-End-Transparenz globaler Lieferkettennetzwerke.",
      "sal": "57.000 € – 80.000 €",
      "skills": [
        "Digital Twin",
        "Supply Chain Control Tower",
        "SAP IBP",
        "Python"
      ]
    }
  ]
});

export const FRANKFURT_UAS_LOGISTIK_BENG = createProgramDataset({
  "constName": "FRANKFURT_UAS_LOGISTIK_BENG",
  "prefix": "FRA-LOGMOB",
  "university": "Frankfurt University of Applied Sciences",
  "faculty": "Fachbereich 1: Architektur, Bauingenieurwesen, Geomatik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "FrankfurtUAS_BEng_Logistik_Mobilitaet.pdf",
  "highlights": [
    "Logistik-Drehscheibe Frankfurt (Flughafen & Hauptbahnhof)",
    "Intermodale Fracht",
    "Praxissemester"
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Physik und Technische Mechanik I",
    "Einführung in die Logistik und das Verkehrswesen",
    "Betriebswirtschaftliche Grundlagen",
    "Ingenieurmathematik II",
    "Technische Mechanik II",
    "Grundlagen des Verkehrs- und Transportwesens",
    "Informatik und ERP-Systeme"
  ],
  "specTitles": [
    "Luftfracht- und Flughafenlogistik (Hub Frankfurt)",
    "Schienen- und Straßengüterverkehr",
    "Lager- und Fördertechnik",
    "Verkehrsmanagement und Mobilitätskonzepte",
    "Supply Chain Risk Management & Resilienz",
    "Praxisprojekt Mobilitätsmanagement Rhein-Main",
    "Zoll-, Außenhandels- und Gefahrgutrecht",
    "Nachhaltige City-Logistik & Letzte Meile"
  ],
  "careers": [
    {
      "title": "Air Cargo & Intermodal Logistics Manager",
      "desc": "Organisation und Optimierung von Frachtflüssen am Flughafen Frankfurt.",
      "sal": "56.000 € – 80.000 €",
      "skills": [
        "Air Cargo",
        "Intermodal Hubs",
        "Lagerplanung",
        "Zollabwicklung"
      ]
    }
  ]
});

export const TU_WIEN_BAHNTECHNIK_MSC = createProgramDataset({
  "constName": "TU_WIEN_BAHNTECHNIK_MSC",
  "prefix": "TUW-BAHN",
  "university": "Technische Universität Wien",
  "faculty": "Fakultät für Maschinenwesen und Betriebswissenschaften",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUWien_MSc_Schienenfahrzeugtechnik.pdf",
  "highlights": [
    "ÖBB & Siemens Mobility Wien Partnerschaft",
    "Rad-Schiene-Dynamik",
    "Schienensystemtechnik"
  ],
  "coreTitles": [
    "Fahrdynamik von Schienenfahrzeugen (Rad-Schiene)",
    "Konstruktion und Leichtbau von Wagenkästen",
    "Elektrische Bahnantriebe und Stromversorgung",
    "Bremstechnik und Zugsicherungssysteme (ETCS)",
    "Strukturdynamik und Akustik von Eisenbahnen",
    "Zulassung und Interoperabilität (TSI, EN-Normen)"
  ],
  "specTitles": [
    "Forschungs- und Industrieprojekt Schienenfahrzeuge Wien",
    "Automatisierter Bahnbetrieb & Digitalsignaltechnik",
    "Lebenszykluskosten und Instandhaltungsmanagement"
  ],
  "careers": [
    {
      "title": "Rolling Stock Systems Engineer",
      "desc": "Entwicklung und Zulassung von Hochgeschwindigkeitszügen und Triebzügen.",
      "sal": "65.000 € – 92.000 €",
      "skills": [
        "Rad-Schiene-Kontakt",
        "EN 14363",
        "Bremssysteme",
        "TSI Zulassung"
      ]
    }
  ]
});

export const EPFL_AEROSPACE_MSC = createProgramDataset({
  "constName": "EPFL_AEROSPACE_MSC",
  "prefix": "EPFL-AERO",
  "university": "EPFL Lausanne",
  "faculty": "School of Engineering (STI)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "EPFL_MSc_Aerospace_Engineering.pdf",
  "highlights": [
    "Space Innovation Hub EPFL",
    "Swiss Space Center",
    "Raumfahrtrobotik & Raketentechnik"
  ],
  "coreTitles": [
    "Advanced Fluid Mechanics & Compressible Flow",
    "Space Mission Design & Satellite Architecture",
    "Space Propulsion Systems & Plasma Propulsion",
    "Aerospace Composite Structures & Finite Elements",
    "Autonomous Flight Control & Space Robotics",
    "Space Environment & Radiation Hardening"
  ],
  "specTitles": [
    "EPFL Swiss Space Center Master Research Project",
    "Frontier Technologies in Space Exploration",
    "Technology Venture & Aerospace Entrepreneurship"
  ],
  "careers": [
    {
      "title": "Advanced Aerospace Architect Suisse",
      "desc": "Systemingenieur für Raumfahrtmissionen und Satellitennutzlasten.",
      "sal": "100.000 CHF – 140.000 CHF",
      "skills": [
        "Space Mission Design",
        "Advanced CFD",
        "Orbital Mechanics",
        "Space Robotics"
      ]
    }
  ]
});
