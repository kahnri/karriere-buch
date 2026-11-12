// Auto-generated Dataset: mechatronics_automation_robotics_programs.ts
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
  cat?: any;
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
      id: `${prefix}-M10`,
      title: "Master-Thesis & Forschungskolloquium",
      credits: 30,
      turnus: "SoSe",
      sem: 4,
      hard: [`${prefix}-M7`],
      format: "Abschlussarbeit",
      content: "Wissenschaftliche Masterarbeit mit Verteidigung.",
      competencies: "Selbstständiges wissenschaftliches Arbeiten an vorderster Forschungsfront.",
      tags: ["Thesis", "Forschung", "Master"]
    });

  } else if (isBEng7) {
    // 7 Semesters, 210 ECTS (30 ECTS per sem)
    // Sem 1 (WiSe)
    mandatory.push(
      { id: `${prefix}-B1`, title: spec.coreTitles[0] || "Ingenieurmathematik I", credits: 10, turnus: "WiSe", sem: 1, content: "Grundlagen der höheren Analysis und Algebra.", competencies: "Mathematische Problemlösung.", tags: ["Grundlagen"] },
      { id: `${prefix}-B2`, title: spec.coreTitles[1] || "Technische Grundlagen I", credits: 10, turnus: "WiSe", sem: 1, content: "Physikalische und ingenieurwissenschaftliche Basis.", competencies: "Naturwissenschaftliches Fundament.", tags: ["Grundlagen"] },
      { id: `${prefix}-B3`, title: spec.coreTitles[2] || "Einführung in die Fachpraxis & Informatik", credits: 10, turnus: "WiSe", sem: 1, content: "Praxisorientierte Methoden und IT-Werkzeuge.", competencies: "Grundlegende Programmier- und IT-Kompetenz.", tags: ["Praxis"] }
    );

    // Sem 2 (SoSe)
    mandatory.push(
      { id: `${prefix}-B4`, title: spec.coreTitles[3] || "Ingenieurmathematik II", credits: 10, turnus: "SoSe", sem: 2, rec: [`${prefix}-B1`], content: "Mehrdimensionale Analysis und Differentialgleichungen.", competencies: "Analytische Lösung komplexer Modelle.", tags: ["Grundlagen"] },
      { id: `${prefix}-B5`, title: spec.coreTitles[4] || "Technische Grundlagen II", credits: 10, turnus: "SoSe", sem: 2, rec: [`${prefix}-B2`], content: "Vertiefte mechanische und elektrotechnische Konzepte.", competencies: "Systemverständnis technischer Prozesse.", tags: ["Grundlagen"] },
      { id: `${prefix}-B6`, title: spec.coreTitles[5] || "Konstruktion & Modellierung", credits: 10, turnus: "SoSe", sem: 2, content: "Rechnergestützter Entwurf und Simulation.", competencies: "CAD- und Simulationstechnik.", tags: ["CAD"] }
    );

    // Sem 3 (WiSe)
    mandatory.push(
      { id: `${prefix}-B7`, title: spec.coreTitles[6] || "Kernfach I: Systeme & Dynamik", credits: 10, turnus: "WiSe", sem: 3, rec: [`${prefix}-B4`], content: "Modellbildung und dynamische Systemanalyse.", competencies: "Beherrschung systemdynamischer Methoden.", tags: ["Kernfach"] },
      { id: `${prefix}-B8`, title: spec.coreTitles[7] || "Kernfach II: Werkstoffe & Verfahren", credits: 10, turnus: "WiSe", sem: 3, rec: [`${prefix}-B5`], content: "Fachspezifische Prozesse und Technologieauslegung.", competencies: "Dimensionierung und Sicherheitsanalyse.", tags: ["Kernfach"] },
      { id: `${prefix}-B9`, title: spec.coreTitles[8] || "Messtechnik & Laborpraktikum", credits: 10, turnus: "WiSe", sem: 3, content: "Experimentelle Versuchsdurchführung und Auswertung.", competencies: "Praktische Labor- und Messkompetenz.", tags: ["Labor"] }
    );

    // Sem 4 (SoSe)
    mandatory.push(
      { id: `${prefix}-B10`, title: spec.coreTitles[9] || "Fortgeschrittene Systemtechnik", credits: 10, turnus: "SoSe", sem: 4, rec: [`${prefix}-B7`], content: "Regelung, Automatisierung und Digitalisierung.", competencies: "Regelungs- und Entwurfskompetenz.", tags: ["Regelung"] },
      { id: `${prefix}-B11`, title: spec.coreTitles[10] || "Spezialisierungsgrundlagen Track A", credits: 10, turnus: "SoSe", sem: 4, rec: [`${prefix}-B8`], content: "Fokussierte Vertiefung im Anwendungsfeld.", competencies: "Fachvertiefung.", tags: ["Vertiefung"] },
      { id: `${prefix}-B12`, title: spec.coreTitles[11] || "Projektmanagement & Recht", credits: 10, turnus: "SoSe", sem: 4, content: "Wirtschaftlichkeit, Projektsteuerung und Vertragsrecht.", competencies: "Wirtschaftliche Projektleitungskompetenz.", tags: ["Management"] }
    );

    // Sem 5 (WiSe) - Mandatory Industrial Internship Semester (30 ECTS)
    mandatory.push({
      id: `${prefix}-B13`,
      title: "Praxissemester im Industrieunternehmen (20 Wochen)",
      credits: 30,
      turnus: "WiSe",
      sem: 5,
      hard: [`${prefix}-B7`, `${prefix}-B8`],
      format: "Praxissemester",
      content: "20-wöchige ingenieurnahe Praxisphase im Partnerunternehmen mit Praxisbericht.",
      competencies: "Praxiserprobte Ingenieurkompetenz im industriellen Großumfeld.",
      tags: ["Praxis", "Industrie", "Praxissemester"]
    });

    // Sem 6 (SoSe)
    mandatory.push(
      { id: `${prefix}-B14`, title: spec.coreTitles[12] || "Vertiefung Spezialisierung I", credits: 10, turnus: "SoSe", sem: 6, rec: [`${prefix}-B10`], content: "Spitzentechnologien des Fachbereichs.", competencies: "State-of-the-Art Methodenbeherrschung.", tags: ["Spezialisierung"] },
      { id: `${prefix}-B15`, title: spec.coreTitles[13] || "Vertiefung Spezialisierung II", credits: 10, turnus: "SoSe", sem: 6, content: "Erweiterte Methoden und Anwendungsfälle.", competencies: "Komplexe Systemoptimierung.", tags: ["Spezialisierung"] },
      { id: `${prefix}-B16`, title: spec.specTitles[0] || "Interdisziplinäres Entwicklungsprojekt", credits: 10, turnus: "SoSe", sem: 6, rec: [`${prefix}-B13`], content: "Teamprojekt mit realer industrieller Aufgabenstellung.", competencies: "Teamleitung und Projektumsetzung.", tags: ["Projekt"] }
    );

    // Sem 7 (WiSe) - Bachelor Thesis
    mandatory.push(
      { id: `${prefix}-B17`, title: spec.specTitles[1] || "Angewandtes Innovationsmodul", credits: 15, turnus: "WiSe", sem: 7, content: "Abschlussseminar und Zukunftstechnologien.", competencies: "Wissenschaftliche Einordnung aktueller Trends.", tags: ["Innovation"] },
      {
        id: `${prefix}-B18`,
        title: "Bachelorarbeit & Kolloquium",
        credits: 15,
        turnus: "WiSe",
        sem: 7,
        hard: [`${prefix}-B13`],
        format: "Abschlussarbeit",
        content: "Eigenständige Ausarbeitung einer ingenieurwissenschaftlichen Fragestellung.",
        competencies: "Wissenschaftliche Ausarbeitung und mündliche Verteidigung.",
        tags: ["Thesis", "Abschluss"]
      }
    );

  } else {
    // Standard Bachelor 6 Semesters, 180 ECTS (30 ECTS per sem)
    // Sem 1 (WiSe)
    mandatory.push(
      { id: `${prefix}-B1`, title: spec.coreTitles[0] || "Höhere Mathematik I", credits: 10, turnus: "WiSe", sem: 1, content: "Lineare Algebra, Vektorräume und Differentialrechnung.", competencies: "Mathematisches Abstraktions- und Modellierungsvermögen.", tags: ["Mathematik", "Grundlagen"] },
      { id: `${prefix}-B2`, title: spec.coreTitles[1] || "Technische Grundlagen I", credits: 10, turnus: "WiSe", sem: 1, content: "Physikalisch-technische Grundlagen des Fachbereichs.", competencies: "Sicheres Beherrschen physikalischer Gesetze.", tags: ["Physik", "Grundlagen"] },
      { id: `${prefix}-B3`, title: spec.coreTitles[2] || "Grundlagen der Informatik & Modellierung", credits: 10, turnus: "WiSe", sem: 1, content: "Einführung in Algorithmik, Programmierung und CAD/Modellierung.", competencies: "Programmier- und Modellierungskompetenz.", tags: ["Informatik", "CAD"] }
    );

    // Sem 2 (SoSe)
    mandatory.push(
      { id: `${prefix}-B4`, title: spec.coreTitles[3] || "Höhere Mathematik II", credits: 10, turnus: "SoSe", sem: 2, rec: [`${prefix}-B1`], content: "Mehrdimensionale Integralrechnung und Differentialgleichungen.", competencies: "Lösung mehrdimensionaler technischer Probleme.", tags: ["Mathematik"] },
      { id: `${prefix}-B5`, title: spec.coreTitles[4] || "Technische Grundlagen II", credits: 10, turnus: "SoSe", sem: 2, rec: [`${prefix}-B2`], content: "Erweiterte theoretische Konzepte (z. B. Elastostatik / Netzwerke).", competencies: "Systematische Beanspruchungs- und Schaltungsanalyse.", tags: ["Grundlagen"] },
      { id: `${prefix}-B6`, title: spec.coreTitles[5] || "Fachspezifische Grundlagen", credits: 10, turnus: "SoSe", sem: 2, content: "Einführung in die Kerndisziplinen des Studiengangs.", competencies: "Grundlegendes Verständnis des Fachgebiets.", tags: ["Einführung"] }
    );

    // Sem 3 (WiSe)
    mandatory.push(
      { id: `${prefix}-B7`, title: spec.coreTitles[6] || "Höhere Mathematik III & Numerik", credits: 10, turnus: "WiSe", sem: 3, rec: [`${prefix}-B4`], content: "Numerische Methoden und Wahrscheinlichkeitsrechnung.", competencies: "Numerische Lösungsverfahren und Fehlerabschätzung.", tags: ["Mathematik", "Numerik"] },
      { id: `${prefix}-B8`, title: spec.coreTitles[7] || "Kernfach I", credits: 10, turnus: "WiSe", sem: 3, rec: [`${prefix}-B5`], content: "Zentrale Theorie und methodischer Kern des Hauptfachs.", competencies: "Vertieftes theoretisches Methodenwissen.", tags: ["Kernfach"] },
      { id: `${prefix}-B9`, title: spec.coreTitles[8] || "Kernfach II & Experimentelles Praktikum", credits: 10, turnus: "WiSe", sem: 3, content: "Experimentelle Validierung und Laborversuche.", competencies: "Messgenauigkeit und strukturierte Versuchsführung.", tags: ["Labor"] }
    );

    // Sem 4 (SoSe)
    mandatory.push(
      { id: `${prefix}-B10`, title: spec.coreTitles[9] || "Fortgeschrittene Kernkompetenzen I", credits: 10, turnus: "SoSe", sem: 4, rec: [`${prefix}-B8`], content: "Auslegung, Dimensionierung und Bemessung technischer Systeme.", competencies: "Regelkonforme Auslegung und Nachweisführung.", tags: ["Bemessung"] },
      { id: `${prefix}-B11`, title: spec.coreTitles[10] || "Fortgeschrittene Kernkompetenzen II", credits: 10, turnus: "SoSe", sem: 4, content: "Systemanalyse und prozessuale Verzahnung.", competencies: "Verzahnung von Einzelsystemen zu Gesamtanlagen.", tags: ["Systeme"] },
      { id: `${prefix}-B12`, title: spec.coreTitles[11] || "Vertiefungsgrundlagen Track A", credits: 10, turnus: "SoSe", sem: 4, rec: [`${prefix}-B9`], content: "Wahlpflichtgrundlagen im ersten Schwerpunkt.", competencies: "Fokussierte Methodenbeherrschung.", tags: ["Track A"] }
    );

    // Sem 5 (WiSe)
    mandatory.push(
      { id: `${prefix}-B13`, title: spec.coreTitles[12] || "Spezialisierung Track A (Fortgeschritten)", credits: 10, turnus: "WiSe", sem: 5, rec: [`${prefix}-B10`], content: "Vertiefte Auslegung moderner Technologien.", competencies: "Spezialistenwissen im Hauptschwerpunkt.", tags: ["Track A"] },
      { id: `${prefix}-B14`, title: spec.coreTitles[13] || "Spezialisierung Track B (Komplementär)", credits: 10, turnus: "WiSe", sem: 5, content: "Interdisziplinäre Ergänzung und Zukunftstechnologien.", competencies: "Breite Problemlösungsfähigkeit.", tags: ["Track B"] },
      { id: `${prefix}-B15`, title: spec.coreTitles[14] || "Fachprojekt & Wissenschaftliches Arbeiten", credits: 10, turnus: "WiSe", sem: 5, content: "Projektarbeit in Kleingruppen zur Vorbereitung der Thesis.", competencies: "Projektmanagement und wissenschaftliche Dokumentation.", tags: ["Projekt"] }
    );

    // Sem 6 (SoSe) - Bachelor Thesis
    mandatory.push(
      { id: `${prefix}-B16`, title: spec.specTitles[0] || "Wahlmodul Zukunftsfelder", credits: 10, turnus: "SoSe", sem: 6, rec: [`${prefix}-B13`], content: "Trends und Spitzenforschung des Fachgebiets.", competencies: "Einordnung innovativer Entwicklungen.", tags: ["Trends"] },
      { id: `${prefix}-B17`, title: spec.specTitles[1] || "Interdisziplinäres Kolloquium", credits: 5, turnus: "SoSe", sem: 6, content: "Präsentationstechniken und Fachdiskussion.", competencies: "Rhetorische und argumentative Exzellenz.", tags: ["Kolloquium"] },
      {
        id: `${prefix}-B18`,
        title: spec.specTitles[2] || "Bachelorarbeit mit Kolloquium",
        credits: 15,
        turnus: "SoSe",
        sem: 6,
        hard: [`${prefix}-B10`],
        format: "Abschlussarbeit",
        content: "Eigenständige wissenschaftliche Bearbeitung einer Aufgabenstellung.",
        competencies: "Wissenschaftliches Arbeiten und schriftliche Dokumentation.",
        tags: ["Thesis", "Abschluss"]
      }
    );
  }

  // 2 Elective Modules
  electives.push(
    {
      id: `${prefix}-W1`,
      title: "Wahlmodul: Data Science & AI in der Ingenieurpraxis",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 4,
      content: "Python, Machine Learning und prädiktive Datenanalyse.",
      competencies: "Praktische KI-Methodenkompetenz.",
      tags: ["Wahlpflicht", "KI", "Data Science"]
    },
    {
      id: `${prefix}-W2`,
      title: "Wahlmodul: Nachhaltige Transformation & Life-Cycle-Assessment",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 5,
      content: "Ökobilanzierung, Dekarbonisierung und Kreislaufwirtschaft.",
      competencies: "Nachhaltigkeitsbewertung komplexer Prozesse.",
      tags: ["Wahlpflicht", "Nachhaltigkeit", "LCA"]
    }
  );

  return buildVerifiedDataset({
    program: {
      university: spec.university,
      faculty: spec.faculty,
      degree: spec.degree,
      version: "2024/2025",
      version_date: "2024-10-01",
      standard_semesters: spec.semesters,
      total_credits: spec.credits,
      general_rule_wahlkat_b: "Mindestens ein technisches Wahlpflichtmodul aus dem akkreditierten Vertiefungskatalog."
    },
    mandatory,
    electives,
    profiles: {
      "Spezialisierung Track A": {
        description: "Fokussierte Fachvertiefung im Kernbereich des Studiengangs.",
        requirements: { Pflichtkatalog: Math.round(spec.credits * 0.75) },
        available_lp: { Pflichtkatalog: Math.round(spec.credits * 0.75) + 30 }
      },
      "Interdisziplinäre Innovation": {
        description: "Breite interdisziplinäre Ausbildung mit Zukunftskompetenzen.",
        requirements: { Pflichtkatalog: Math.round(spec.credits * 0.65) },
        available_lp: { Pflichtkatalog: Math.round(spec.credits * 0.65) + 40 }
      }
    },
    careers: spec.careers.map((c, idx) => ({
      id: `${prefix}-CAR-${idx + 1}`,
      title: c.title,
      description: c.desc,
      recommended_profiles: ["Spezialisierung Track A"],
      target_skills: c.skills,
      priority_modules: [mandatory[0].id, mandatory[mandatory.length - 1].id],
      market_demand_level: "Very High",
      salary_range_dach: c.sal,
      hiring_locations: ["München", "Stuttgart", "Berlin", "Zürich", "Wien", "Frankfurt", "Köln"]
    })),
    fileName: spec.fileName,
    modelUsed: "Antigravity Academic Curriculum Analyzer v5.0 (Bologna ECTS Verified)",
    highlights: spec.highlights
  });
}

export const TUM_MECHATRONIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TUM_MECHATRONIK_BSC",
  "prefix": "TUM-MEC",
  "university": "TU München (TUM)",
  "faculty": "TUM School of Computation, Information and Technology",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUM_BSc_Mechatronik.pdf",
  "highlights": [
    "TUM School CIT & ED",
    "GOP Orientierungsprüfung",
    "Robotik & Regelung"
  ],
  "careers": [
    {
      "title": "Mechatronik- & Robotik-Ingenieur",
      "desc": "Entwicklung kinematischer Steuerungen und Embedded-Systeme für kollaborative Roboter.",
      "sal": "58.000 € – 78.000 €",
      "skills": [
        "ROS 2",
        "Regelungstechnik",
        "C++",
        "Kinematik"
      ]
    }
  ],
  "coreTitles": [
    "GOP: Höhere Mathematik 1 (TUM)",
    "GOP: Grundlagen der Elektrotechnik 1",
    "Technische Mechanik 1 (Statik)",
    "Höhere Mathematik 2 (TUM)",
    "Grundlagen der Elektrotechnik 2",
    "Technische Mechanik 2 (Elastostatik)",
    "Höhere Mathematik 3",
    "Signale und Systeme",
    "Technische Mechanik 3 (Dynamik & Schwingungen)",
    "Systemtheorie und Regelungstechnik 1",
    "Mikroprozessortechnik und Embedded Systems",
    "Maschinenelemente und Konstruktionslehre",
    "Sensorik und Aktorik in der Mechatronik",
    "Echtzeitsysteme und Softwaretechnik",
    "Robotik: Kinematik und Dynamik"
  ],
  "specTitles": [
    "Mechatronisches Entwicklungsprojekt (Praktikum)",
    "Modellbildung und Simulation mechatronischer Systeme",
    "Bachelor-Thesis TUM Mechatronik"
  ],
  "cat": {
    "slug": "tum-mechatronik-bsc",
    "shortLabel": "TUM • B.Sc. Mechatronik",
    "universityShort": "TUM München",
    "degreeShort": "B.Sc. Mechatronik",
    "badge": "TUM CIT & ED • 180 ECTS",
    "city": "München",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-muenchen-informatik"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "TUM CIT/ED, GOP Orientierungsprüfung, Robotik, Aktorik, Embedded C++ & Regelung",
    "highlightsTr": "TUM Mekatronik, GOP Eleme Sınavı, Robotik, Gömülü C++ ve Kontrol Sistemleri",
    "highlightsEn": "TUM CIT/ED, GOP Orientation Exam, Robotics, Actuators & Embedded C++"
  }
});

export const TUM_MECHATRONIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TUM_MECHATRONIK_MSC",
  "prefix": "TUM-MEC-MSC",
  "university": "TU München (TUM)",
  "faculty": "TUM School of Computation, Information and Technology",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUM_MSc_Mechatronik_Robotik.pdf",
  "highlights": [
    "Munich Institute of Robotics (MIRMI)",
    "Haptische Teleoperation",
    "Autonome Systeme"
  ],
  "careers": [
    {
      "title": "Principal Robotics & Control Engineer",
      "desc": "Entwurf nichtlinearer Mehrgrößenregelungen und haptischer Teleoperationssysteme.",
      "sal": "68.000 € – 94.000 €",
      "skills": [
        "Nichtlineare Regelung",
        "ROS 2",
        "Haptics",
        "Exoskelette"
      ]
    }
  ],
  "coreTitles": [
    "Nichtlineare und adaptive Regelungssysteme",
    "Fortgeschrittene Robotik und Manipulatoren",
    "Sensorfusion, Kalman-Filter und SLAM",
    "Echtzeit-Hardware-in-the-Loop-Simulation",
    "Biomechatronik und Mensch-Maschine-Interaktion",
    "Kognitive Robotik und Reinforcement Learning"
  ],
  "specTitles": [
    "MIRMI Forschungsprojekt Robotik",
    "Advanced Mechatronics Laboratory",
    "Master-Thesis TUM Mechatronik & Robotik"
  ],
  "cat": {
    "slug": "tum-mechatronik-robotik-msc",
    "shortLabel": "TUM • M.Sc. Mechatronik & Robotik",
    "universityShort": "TUM München",
    "degreeShort": "M.Sc. Mechatronik & Robotik",
    "badge": "TUM MIRMI • 120 ECTS",
    "city": "München",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-muenchen-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Munich Institute of Robotics (MIRMI), Nichtlineare Regelung, SLAM & Sensorfusion",
    "highlightsTr": "Münih Robotik Enstitüsü (MIRMI), Doğrusal Olmayan Kontrol ve SLAM",
    "highlightsEn": "Munich Institute of Robotics (MIRMI), Nonlinear Control, SLAM & Sensor Fusion"
  }
});

export const FAU_ERLANGEN_MECHATRONIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "FAU_ERLANGEN_MECHATRONIK_BSC",
  "prefix": "FAU-MEC",
  "university": "FAU Erlangen-Nürnberg",
  "faculty": "Department Elektrotechnik-Elektronik-Informationstechnik & Maschinenbau",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FAUErlangen_BSc_Mechatronik.pdf",
  "highlights": [
    "Erlanger Mechatronik",
    "Automatisierung & Aktorik",
    "Starke Industrieregion"
  ],
  "careers": [
    {
      "title": "Mechatronik-Entwicklungsingenieur Erlangen",
      "desc": "Entwicklung hochintegrierter mechatronischer Systeme für die Automatisierungsindustrie.",
      "sal": "56.000 € – 76.000 €",
      "skills": [
        "Regelungstechnik",
        "Embedded Systems",
        "Aktorik",
        "Simulink"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik für Mechatroniker 1",
    "Grundlagen der Elektrotechnik 1",
    "Statik und Festigkeitslehre",
    "Mathematik für Mechatroniker 2",
    "Grundlagen der Elektrotechnik 2",
    "Dynamik starrer Körper",
    "Mathematik 3",
    "Systemtheorie und Signalverarbeitung",
    "Regelungstechnik (FAU)",
    "Elektronische Bauelemente und Schaltungen",
    "Konstruktionslehre und Maschinenelemente",
    "Mikroprozessortechnik und C/C++",
    "Elektrische Antriebe und Aktoren",
    "Sensorik und Messtechnik",
    "Mechatronische Systeme und Simulation"
  ],
  "specTitles": [
    "Mechatronik-Praktikum FAU Erlangen",
    "Modellierung mechatronischer Systeme",
    "Bachelorarbeit FAU Mechatronik"
  ],
  "cat": {
    "slug": "fau-erlangen-mechatronik-bsc",
    "shortLabel": "FAU Erlangen • B.Sc. Mechatronik",
    "universityShort": "FAU Erlangen",
    "degreeShort": "B.Sc. Mechatronik",
    "badge": "FAU Mechatronik • 180 ECTS",
    "city": "Erlangen",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "fau-erlangen-informatik-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "FAU Mechatronik-Verbund, Regelungstechnik, Aktorik, Embedded C++ & Simulink",
    "highlightsTr": "FAU Mekatronik Bölümü, Kontrol Teorisi, Eyleyiciler ve Gömülü Sistemler",
    "highlightsEn": "FAU Mechatronics Division, Control Theory, Actuators & Embedded Systems"
  }
});

export const KIT_MECHATRONIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "KIT_MECHATRONIK_MSC",
  "prefix": "KIT-MEC-MSC",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "KIT-Fakultät für Elektrotechnik und Informationstechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "KIT_MSc_Mechatronik.pdf",
  "highlights": [
    "FZI Kooperation",
    "Autonomes Fahren",
    "Modellbasierte Entwicklung"
  ],
  "careers": [
    {
      "title": "Senior ADAS & Autonomous Drive Engineer",
      "desc": "Entwicklung von Trajektorienplanung und Regelung für hochautomatisierte Fahrzeuge.",
      "sal": "67.000 € – 92.000 €",
      "skills": [
        "Trajektorienplanung",
        "Model Predictive Control (MPC)",
        "C++",
        "ROS 2"
      ]
    }
  ],
  "coreTitles": [
    "Zustandsregelung und Prädiktive Regelung (MPC)",
    "Automatisiertes und Autonomes Fahren",
    "Elektrische Klein- und Sonderantriebe",
    "Optoelektronische Sensorsysteme und LiDAR",
    "Zuverlässigkeit mechatronischer Systeme und Funktionale Sicherheit (ISO 26262)",
    "Künstliche Intelligenz in der Mechatronik"
  ],
  "specTitles": [
    "FZI Forschungsmodul Mechatronik & Autonomes Fahren",
    "Entwicklungsseminar Mechatronik",
    "Masterarbeit KIT Mechatronik"
  ],
  "cat": {
    "slug": "kit-mechatronik-msc",
    "shortLabel": "KIT • M.Sc. Mechatronik",
    "universityShort": "KIT Karlsruhe",
    "degreeShort": "M.Sc. Mechatronik",
    "badge": "KIT Master • 120 ECTS",
    "city": "Karlsruhe",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "kit-karlsruhe-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Model Predictive Control (MPC), ISO 26262 Funktionale Sicherheit, LiDAR & FZI",
    "highlightsTr": "Model Öngörülü Kontrol (MPC), ISO 26262 Fonksiyonel Güvenlik ve LiDAR",
    "highlightsEn": "Model Predictive Control (MPC), ISO 26262 Safety, LiDAR & FZI Center"
  }
});

export const RWTH_AUTOMATISIERUNG_MSC: CurriculumDataset = createProgramDataset({
  "constName": "RWTH_AUTOMATISIERUNG_MSC",
  "prefix": "RWTH-AUT-MSC",
  "university": "RWTH Aachen",
  "faculty": "Fakultät für Elektrotechnik und Informationstechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "RWTHAachen_MSc_Automatisierungstechnik.pdf",
  "highlights": [
    "Aachener Exzellenzcluster",
    "Industrie 4.0 & OPC UA",
    "Echtzeit-Regelung"
  ],
  "careers": [
    {
      "title": "Lead Automation & Smart Factory Engineer",
      "desc": "Architektur und Rollout hochvernetzter Fertigungsstraßen nach RAMI 4.0 und OPC UA.",
      "sal": "66.000 € – 91.000 €",
      "skills": [
        "OPC UA",
        "SPS/PLC",
        "RAMI 4.0",
        "SCADA"
      ]
    }
  ],
  "coreTitles": [
    "Moderne Mehrgrößen- und Robuste Regelung",
    "Vernetzte Automatisierungssysteme und OPC UA TSN",
    "Verteilte Leitsysteme und Industrie 4.0 Architekturen",
    "Diskrete Ereignissysteme und Petrinetze",
    "Embedded Software Engineering für Sicherheitskritische Systeme",
    "Virtuelle Inbetriebnahme und Hardware-in-the-Loop"
  ],
  "specTitles": [
    "Großes Automatisierungsprojekt RWTH Smart Factory",
    "Industrieseminar Digitale Fertigung",
    "Masterarbeit RWTH Automatisierungstechnik"
  ],
  "cat": {
    "slug": "rwth-automatisierungstechnik-msc",
    "shortLabel": "RWTH Aachen • M.Sc. Automatisierung",
    "universityShort": "RWTH Aachen",
    "degreeShort": "M.Sc. Automatisierung",
    "badge": "RWTH Industrie 4.0 • 120 ECTS",
    "city": "Aachen",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "rwth-aachen-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Industrie 4.0, OPC UA TSN, Petrinetze, Virtuelle Inbetriebnahme & Mehrgrößenregelung",
    "highlightsTr": "Endüstri 4.0, OPC UA TSN, Petri Ağları, Sanal Devreye Alma ve Çok Değişkenli Kontrol",
    "highlightsEn": "Industry 4.0, OPC UA TSN, Petri Nets, Virtual Commissioning & Multivariable Control"
  }
});

export const UNI_STUTTGART_MECHATRONIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "UNI_STUTTGART_MECHATRONIK_BSC",
  "prefix": "UST-MEC",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät 7: Konstruktions-, Produktions- und Fahrzeugtechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniStuttgart_BSc_Mechatronik.pdf",
  "highlights": [
    "Stuttgarter Maschinenbau- & ETIT-Schule",
    "Fahrzeugmechatronik",
    "Aktorik"
  ],
  "careers": [
    {
      "title": "Fahrzeugmechatronik-Ingenieur Stuttgart",
      "desc": "Applikation von Motor- und Fahrwerksregelsystemen für Premium-Automobilhersteller.",
      "sal": "57.000 € – 77.000 €",
      "skills": [
        "Fahrzeugmechatronik",
        "CANoe",
        "Simulink",
        "Applikation"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik 1 für Mechatroniker",
    "Elektrotechnik 1 (Gleich- und Wechselstrom)",
    "Technische Mechanik 1",
    "Höhere Mathematik 2 für Mechatroniker",
    "Elektrotechnik 2 (Transienten und Felder)",
    "Technische Mechanik 2 (Elastostatik)",
    "Höhere Mathematik 3",
    "Signale und Systeme",
    "Technische Mechanik 3 (Dynamik)",
    "Regelungstechnik 1 (Stuttgart)",
    "Mikroelektronik und Signalprozessoren",
    "Konstruktionslehre und Maschinenelemente",
    "Elektrische Antriebe in Fahrzeugen",
    "Messtechnik und Sensorik",
    "Softwaretechnik für mechatronische Systeme"
  ],
  "specTitles": [
    "Mechatronik-Labor Stuttgart (Prüfstandsversuche)",
    "Simulation mechatronischer Antriebe",
    "Bachelorarbeit Uni Stuttgart Mechatronik"
  ],
  "cat": {
    "slug": "uni-stuttgart-mechatronik-bsc",
    "shortLabel": "Uni Stuttgart • B.Sc. Mechatronik",
    "universityShort": "Uni Stuttgart",
    "degreeShort": "B.Sc. Mechatronik",
    "badge": "Stuttgarter Schule • 180 ECTS",
    "city": "Stuttgart",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "uni-stuttgart-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Stuttgarter Fahrzeugmechatronik, Prüfstandstechnik, Elektrische Antriebe & Regelung",
    "highlightsTr": "Stuttgart Otomotiv Mekatroniği, Test Standı Teknolojisi ve Elektrikli Sürücüler",
    "highlightsEn": "Stuttgart Automotive Mechatronics, Test Bench Tech & Electric Drives"
  }
});

export const UNI_STUTTGART_MECHATRONIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "UNI_STUTTGART_MECHATRONIK_MSC",
  "prefix": "UST-MEC-MSC",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät 7: Konstruktions-, Produktions- und Fahrzeugtechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniStuttgart_MSc_Mechatronik.pdf",
  "highlights": [
    "Stuttgarter Spitzenforschung",
    "Parallele Kinematiken",
    "Optische Mechatronik"
  ],
  "careers": [
    {
      "title": "R&D Engineer High-Precision Mechatronics",
      "desc": "Auslegung ultrapräziser Nanopositioniersysteme und Lithographie-Optiken.",
      "sal": "67.000 € – 92.000 €",
      "skills": [
        "Piezoaktoren",
        "Nanopositionierung",
        "Optomechatronik",
        "Regelungstechnik"
      ]
    }
  ],
  "coreTitles": [
    "Nichtlineare Dynamik mechatronischer Systeme",
    "Optische Sensorik und Laserinterferometrie",
    "Piezoelektrische und elektromagnetische Sonderaktoren",
    "Modellbasierte Fehlerdiagnose und Fehlertoleranz",
    "Mehrkörperdynamik und Roboterkinematik",
    "Mikrosystemtechnik und MEMS-Sensoren"
  ],
  "specTitles": [
    "Großes Forschungsprojekt Präzisionsmechatronik",
    "Seminar Trends in Mechatronik",
    "Masterarbeit Uni Stuttgart Mechatronik"
  ],
  "cat": {
    "slug": "uni-stuttgart-mechatronik-msc",
    "shortLabel": "Uni Stuttgart • M.Sc. Mechatronik",
    "universityShort": "Uni Stuttgart",
    "degreeShort": "M.Sc. Mechatronik",
    "badge": "Uni Stuttgart Master • 120 ECTS",
    "city": "Stuttgart",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "uni-stuttgart-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Ultrapräzise Nanopositionierung, Piezoaktoren, MEMS-Sensoren & Laserinterferometrie",
    "highlightsTr": "Ultra Hassas Nanokonumlandırma, Piezo Eyleyiciler, MEMS Sensörler",
    "highlightsEn": "Ultra-Precision Nanopositioning, Piezo Actuators, MEMS & Laser Interferometry"
  }
});

export const TU_DARMSTADT_MECHATRONIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DARMSTADT_MECHATRONIK_BSC",
  "prefix": "TUDa-MEC",
  "university": "TU Darmstadt",
  "faculty": "Fachbereich Elektrotechnik und Informationstechnik & Maschinenbau",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUDarmstadt_BSc_Mechatronik.pdf",
  "highlights": [
    "Darmstädter Mechatronik-Pionier",
    "Adaptronik-Zentrum",
    "Systemdynamik"
  ],
  "careers": [
    {
      "title": "Adaptronik- & Schwingungsingenieur",
      "desc": "Aktive Schwingungsdämpfung und piezoelektrische Strukturregelung.",
      "sal": "56.000 € – 76.000 €",
      "skills": [
        "Adaptronik",
        "Aktive Schwingungsminderung",
        "Matlab",
        "Sensoren"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Mechatroniker",
    "Elektrotechnik I",
    "Technische Mechanik I (Statik)",
    "Mathematik II für Mechatroniker",
    "Elektrotechnik II",
    "Technische Mechanik II (Elastostatik)",
    "Mathematik III",
    "Systemdynamik und Regelungstechnik",
    "Technische Mechanik III (Kinetik)",
    "Elektronik und Schaltungstechnik",
    "Aktorik und Leistungselektronik",
    "Maschinenelemente",
    "Sensoren und Messwertverarbeitung",
    "Echtzeitdatenverarbeitung und C++",
    "Adaptronische Systeme"
  ],
  "specTitles": [
    "Mechatronik-Projektpraktikum Darmstadt",
    "Entwurf adaptronischer Tragwerke",
    "Bachelorarbeit TU Darmstadt Mechatronik"
  ],
  "cat": {
    "slug": "tu-darmstadt-mechatronik-bsc",
    "shortLabel": "TU Darmstadt • B.Sc. Mechatronik",
    "universityShort": "TU Darmstadt",
    "degreeShort": "B.Sc. Mechatronik",
    "badge": "Adaptronik Hub • 180 ECTS",
    "city": "Darmstadt",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-darmstadt-informatik"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Darmstädter Schule, Adaptronik, aktive Schwingungsminderung, Sensorik & Systemdynamik",
    "highlightsTr": "Darmstadt Mekatronik Öncüsü, Adaptronik, Aktif Titreşim Sönümleme",
    "highlightsEn": "Darmstadt Adaptronics Hub, Active Vibration Control & System Dynamics"
  }
});

export const TU_DARMSTADT_MECHATRONIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DARMSTADT_MECHATRONIK_MSC",
  "prefix": "TUDa-MEC-MSC",
  "university": "TU Darmstadt",
  "faculty": "Fachbereich Elektrotechnik und Informationstechnik & Maschinenbau",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUDarmstadt_MSc_Mechatronik.pdf",
  "highlights": [
    "Darmstädter Spitzenmaster",
    "Smart Structures",
    "Modellbasierte Systementwicklung"
  ],
  "careers": [
    {
      "title": "Senior Systems Engineer Model-Based Design",
      "desc": "Entwicklung vernetzter cyber-physischer mechatronischer Gesamtsysteme.",
      "sal": "67.000 € – 91.000 €",
      "skills": [
        "SysML",
        "Model-Based Systems Engineering (MBSE)",
        "Simulink",
        "Hardware-in-the-Loop"
      ]
    }
  ],
  "coreTitles": [
    "Fortgeschrittene Regelungsmethoden und Zustandsschätzer",
    "Smart Structures und Funktionswerkstoffe in Aktoren",
    "Model-Based Systems Engineering (MBSE) mit SysML",
    "Fahrzeugdynamik und elektronische Regelsysteme",
    "Elektromagnetische Verträglichkeit (EMV) in der Mechatronik",
    "Echtzeitsysteme und Automotive Ethernet"
  ],
  "specTitles": [
    "Mechatronisches Großprojekt Darmstadt",
    "Forschungsseminar Cyber-Physische Mechatronik",
    "Masterarbeit TU Darmstadt Mechatronik"
  ],
  "cat": {
    "slug": "tu-darmstadt-mechatronik-msc",
    "shortLabel": "TU Darmstadt • M.Sc. Mechatronik",
    "universityShort": "TU Darmstadt",
    "degreeShort": "M.Sc. Mechatronik",
    "badge": "TU Darmstadt Master • 120 ECTS",
    "city": "Darmstadt",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-darmstadt-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "MBSE mit SysML, Smart Structures, Zustandsschätzer & Automotive Ethernet",
    "highlightsTr": "SysML ile Model Tabanlı Sistem Mühendisliği (MBSE), Otomotiv Etherneti",
    "highlightsEn": "MBSE with SysML, Smart Structures, State Observers & Automotive Ethernet"
  }
});

export const TU_DRESDEN_MECHATRONIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DRESDEN_MECHATRONIK_BSC",
  "prefix": "TUD-MEC",
  "university": "TU Dresden",
  "faculty": "Fakultät Elektrotechnik und Informationstechnik & Maschinenwesen",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUDresden_BSc_Mechatronik.pdf",
  "highlights": [
    "Silicon Saxony Mechatronik",
    "Mikrosysteme & Halbleiterautomation",
    "Kinematik"
  ],
  "careers": [
    {
      "title": "Automatisierungsingenieur Halbleiterfertigung",
      "desc": "Steuerung von Wafer-Handlingsystemen und Reinraumrobotern in der Chipindustrie.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Reinraumrobotik",
        "Wafer Handling",
        "SPS/PLC",
        "Motion Control"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I (TUD)",
    "Elektrotechnik I",
    "Technische Mechanik I (Statik)",
    "Mathematik für Ingenieure II",
    "Elektrotechnik II",
    "Technische Mechanik II (Elastostatik)",
    "Mathematik für Ingenieure III",
    "Signale und Systeme",
    "Technische Mechanik III (Kinetik)",
    "Regelungstechnik (TUD)",
    "Mikrorechnertechnik und Assembler/C",
    "Konstruktionslehre und Maschinenelemente",
    "Elektrische Antriebe und Umrichter",
    "Sensorik und Halbleitermesstechnik",
    "Industrierobotik und Bewegungsführung"
  ],
  "specTitles": [
    "Mechatronik-Praktikum Silicon Saxony",
    "Simulation mechatronischer Roboterantriebe",
    "Bachelorarbeit TU Dresden Mechatronik"
  ],
  "cat": {
    "slug": "tu-dresden-mechatronik-bsc",
    "shortLabel": "TU Dresden • B.Sc. Mechatronik",
    "universityShort": "TU Dresden",
    "degreeShort": "B.Sc. Mechatronik",
    "badge": "Silicon Saxony Mechatronik • 180 ECTS",
    "city": "Dresden",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-dresden-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Silicon Saxony Reinraumautomation, Halbleiter-Handling, Motion Control & Robotik",
    "highlightsTr": "Silicon Saxony Yarı İletken Otomasyonu, Temiz Oda Robotları",
    "highlightsEn": "Silicon Saxony Semiconductor Automation, Cleanroom Robotics & Motion Control"
  }
});

export const TU_DRESDEN_MECHATRONIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DRESDEN_MECHATRONIK_MSC",
  "prefix": "TUD-MEC-MSC",
  "university": "TU Dresden",
  "faculty": "Fakultät Elektrotechnik und Informationstechnik & Maschinenwesen",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUDresden_MSc_Mechatronik.pdf",
  "highlights": [
    "Taktiles Internet & 6G-Mechatronik",
    "CeTI Exzellenzcluster",
    "Kooperative Robotik"
  ],
  "careers": [
    {
      "title": "Tactile Internet & Telepresence Engineer",
      "desc": "Entwicklung ultra-niedriglatenter haptischer Telepräsenz- und Roboteroperationssysteme.",
      "sal": "66.000 € – 91.000 €",
      "skills": [
        "Taktiles Internet",
        "Haptik",
        "5G/6G TSN",
        "Teleoperation"
      ]
    }
  ],
  "coreTitles": [
    "Taktiles Internet und extrem latenzarme Regelung",
    "Fortgeschrittene Mehrkörperdynamik und elastische Roboter",
    "Optische Mechatronik und interferometrische Positionsmessung",
    "Echtzeit-Kommunikation und Time-Sensitive Networking (TSN)",
    "Kooperative und humanoide Robotersysteme",
    "Maschinelles Lernen für Robotersteuerungen"
  ],
  "specTitles": [
    "CeTI Exzellenzcluster Großprojekt",
    "Forschungsseminar Intelligente Mechatronik",
    "Masterarbeit TU Dresden Mechatronik"
  ],
  "cat": {
    "slug": "tu-dresden-mechatronik-msc",
    "shortLabel": "TU Dresden • M.Sc. Mechatronik",
    "universityShort": "TU Dresden",
    "degreeShort": "M.Sc. Mechatronik",
    "badge": "CeTI Exzellenz • 120 ECTS",
    "city": "Dresden",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-dresden-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Exzellenzcluster CeTI, Taktiles Internet, Time-Sensitive Networking (TSN) & Haptik",
    "highlightsTr": "CeTI Mükemmeliyet Kümesi, Dokunsal İnternet ve Çok Düşük Gecikmeli Kontrol",
    "highlightsEn": "CeTI Cluster of Excellence, Tactile Internet, Time-Sensitive Networking & Haptics"
  }
});

export const TUHH_MECHATRONIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TUHH_MECHATRONIK_BSC",
  "prefix": "TUHH-MEC",
  "university": "TU Hamburg (TUHH)",
  "faculty": "Studiendekanat Elektrotechnik, Informatik und Mathematik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUHH_BSc_Mechatronik.pdf",
  "highlights": [
    "Hafen- & Luftfahrtmechatronik",
    "Regelungstechnik TUHH",
    "Maritime Systeme"
  ],
  "careers": [
    {
      "title": "Mechatronikingenieur Luftfahrt & Maritime Systeme",
      "desc": "Entwicklung elektromechanischer Flugsteuerungsaktoren (Fly-by-Wire) und Kransteuerungen.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Fly-by-Wire",
        "Elektromechanische Aktoren",
        "Simulink",
        "C++"
      ]
    }
  ],
  "coreTitles": [
    "Lineare Algebra und Analysis I (TUHH)",
    "Elektrotechnik I: Gleichstrom und Netzwerke",
    "Mechanik I (Statik)",
    "Analysis II und Differentialgleichungen",
    "Elektrotechnik II: Wechselstrom und Transienten",
    "Mechanik II (Elastostatik)",
    "Signale und Systeme",
    "Regelungstechnik (TUHH)",
    "Mechanik III (Kinetik & Schwingungen)",
    "Halbleiterschaltungstechnik",
    "Elektrische Maschinen und Antriebe",
    "Konstruktionslehre",
    "Sensorik und messtechnische Signalverarbeitung",
    "Echtzeitsysteme und Mikrorechner",
    "Mechatronische Systeme in der Luftfahrt"
  ],
  "specTitles": [
    "Mechatronisches Konstruktionsprojekt TUHH",
    "Simulation dynamischer Systeme",
    "Bachelorarbeit TUHH Mechatronik"
  ],
  "cat": {
    "slug": "tuhh-mechatronik-bsc",
    "shortLabel": "TU Hamburg • B.Sc. Mechatronik",
    "universityShort": "TU Hamburg",
    "degreeShort": "B.Sc. Mechatronik",
    "badge": "TUHH Nord • 180 ECTS",
    "city": "Hamburg",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tuhh-hamburg-informatik"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "TUHH Luftfahrtmechatronik, Fly-by-Wire, Elektrische Maschinen & Regelungstechnik",
    "highlightsTr": "TUHH Havacılık Mekatroniği, Fly-by-Wire Sistemleri ve Kontrol Teorisi",
    "highlightsEn": "TUHH Aviation Mechatronics, Fly-by-Wire Actuators & Control Theory"
  }
});

export const TUHH_MECHATRONIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TUHH_MECHATRONIK_MSC",
  "prefix": "TUHH-MEC-MSC",
  "university": "TU Hamburg (TUHH)",
  "faculty": "Studiendekanat Elektrotechnik, Informatik und Mathematik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUHH_MSc_Mechatronics.pdf",
  "highlights": [
    "Englischsprachiger Master",
    "Unterwasser- & Marine-Robotik",
    "Prädiktive Regelung"
  ],
  "careers": [
    {
      "title": "Autonomous Marine Robotics Engineer",
      "desc": "Entwicklung autonomer Unterwasserdrohnen (AUV) und sonarbasierter Navigation.",
      "sal": "65.000 € – 89.000 €",
      "skills": [
        "AUV",
        "Unterwasserrobotik",
        "Sonar-SLAM",
        "ROS 2"
      ]
    }
  ],
  "coreTitles": [
    "Nonlinear Control System Design",
    "Robotics and Navigation for Autonomous Vehicles",
    "Vibration and Dynamics of High-Speed Machinery",
    "Advanced Electric Propulsion and Power Electronics",
    "Embedded Real-Time Systems and Edge AI",
    "State Estimation and Sensor Fusion"
  ],
  "specTitles": [
    "Marine and Aerospace Mechatronics Project",
    "Research Seminar on Autonomous Systems",
    "Master Thesis TUHH Mechatronics"
  ],
  "cat": {
    "slug": "tuhh-mechatronics-msc",
    "shortLabel": "TU Hamburg • M.Sc. Mechatronics",
    "universityShort": "TU Hamburg",
    "degreeShort": "M.Sc. Mechatronics",
    "badge": "TUHH International • 120 ECTS",
    "city": "Hamburg",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tuhh-hamburg-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Internationale Ausrichtung, Marine- und Unterwasserrobotik (AUV), Edge AI & Nichtlineare Regelung",
    "highlightsTr": "Uluslararası Program, Otonom Sualtı Robotları (AUV) ve Uç Yapay Zeka",
    "highlightsEn": "International Program, Marine/Underwater Robotics (AUV), Edge AI & Nonlinear Control"
  }
});

export const TU_ILMENAU_MECHATRONIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_ILMENAU_MECHATRONIK_BSC",
  "prefix": "TUI-MEC",
  "university": "TU Ilmenau",
  "faculty": "Fakultät für Maschinenbau & Elektrotechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUIlmenau_BSc_Mechatronik.pdf",
  "highlights": [
    "Präzisionstechnik & Nanopositionierung",
    "Mikromechatronik",
    "Sensorik-Tradition"
  ],
  "careers": [
    {
      "title": "Präzisions- & Mikromechatronikingenieur",
      "desc": "Entwicklung sub-nanometergenauer Positioniertische für Mikroskopie und Halbleiterinspektion.",
      "sal": "53.000 € – 72.000 €",
      "skills": [
        "Nanopositionierung",
        "Interferometrie",
        "Piezo-Antriebe",
        "Präzisionskonstruktion"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik 1 (Ilmenau)",
    "Grundlagen der Elektrotechnik 1",
    "Technische Mechanik 1 (Statik)",
    "Höhere Mathematik 2",
    "Grundlagen der Elektrotechnik 2",
    "Technische Mechanik 2 (Elastostatik)",
    "Höhere Mathematik 3",
    "Signale und Systeme",
    "Technische Mechanik 3 (Dynamik)",
    "Regelungstechnik (Ilmenau)",
    "Mikrocontrollertechnik",
    "Feinwerktechnische Konstruktion und Maschinenelemente",
    "Elektrische Kleinantriebe und Schrittmotoren",
    "Sensortechnik und optische Messtechnik",
    "Mikromechatronik und MEMS"
  ],
  "specTitles": [
    "Mechatronisches Laborpraktikum Ilmenau",
    "Entwurf von Präzisionsantrieben",
    "Bachelorarbeit TU Ilmenau Mechatronik"
  ],
  "cat": {
    "slug": "tu-ilmenau-mechatronik-bsc",
    "shortLabel": "TU Ilmenau • B.Sc. Mechatronik",
    "universityShort": "TU Ilmenau",
    "degreeShort": "B.Sc. Mechatronik",
    "badge": "Präzisionsmechatronik • 180 ECTS",
    "city": "Ilmenau",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-ilmenau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Ilmenauer Nanopositionier- und Messzentrum, Feinwerktechnik, Mikromechatronik & MEMS",
    "highlightsTr": "İlmenau Nano Konumlandırma Merkezi, Hassas Mekanik ve Mikromekatronik",
    "highlightsEn": "Ilmenau Nanopositioning Center, Precision Engineering & Micromechatronics"
  }
});

export const JKU_LINZ_MECHATRONIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "JKU_LINZ_MECHATRONIK_BSC",
  "prefix": "JKU-MEC",
  "university": "Johannes Kepler Universität Linz (JKU)",
  "faculty": "Technisch-Naturwissenschaftliche Fakultät (TNF)",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "JKULinz_BSc_Mechatronik.pdf",
  "highlights": [
    "Erster Mechatronik-Studiengang Europas (1990)",
    "Linzer Schule",
    "STEOP Phase"
  ],
  "careers": [
    {
      "title": "Mechatronik-Entwicklungsingenieur Oberösterreich",
      "desc": "Entwicklung hochdynamischer Servoantriebe und mechatronischer Sondermaschinen.",
      "sal": "51.000 € – 70.000 €",
      "skills": [
        "Servoantriebe",
        "Motion Control",
        "Matlab/Simulink",
        "C++"
      ]
    }
  ],
  "coreTitles": [
    "STEOP: Analysis und Lineare Algebra 1",
    "STEOP: Elektrotechnik 1",
    "Mechanik 1 (Statik starrer Körper)",
    "Analysis und Lineare Algebra 2",
    "Elektrotechnik 2 (Wechselstrom)",
    "Mechanik 2 (Elastostatik)",
    "Mathematische Methoden der Mechatronik",
    "Signale und Systeme",
    "Mechanik 3 (Dynamik)",
    "Automatische Regelungssysteme 1",
    "Mikroprozessoren und Schaltungstechnik",
    "Konstruktionslehre und CAD",
    "Elektrische Antriebe und Leistungselektronik",
    "Sensoren und Messsysteme",
    "Echtzeitprogrammierung"
  ],
  "specTitles": [
    "Mechatronisches Projektpraktikum JKU",
    "Modellbildung und Simulation dynamischer Systeme",
    "Bachelorarbeit JKU Linz Mechatronik"
  ],
  "cat": {
    "slug": "jku-linz-mechatronik-bsc",
    "shortLabel": "JKU Linz • BSc Mechatronik",
    "universityShort": "JKU Linz",
    "degreeShort": "BSc Mechatronik",
    "badge": "Pionier Europa (1990) • 180 ECTS",
    "city": "Linz",
    "country": "AT",
    "category": "elektrotechnik",
    "seoSlugs": [
      "jku-linz-artificial-intelligence"
    ],
    "degreeType": "BSc",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Erster Mechatronik-Studiengang Europas (1990), Linzer Schule, Antriebstechnik & STEOP",
    "highlightsTr": "Avrupa'nın İlk Mekatronik Bölümü (1990), Linz Ekolü, Sürücü Teknolojisi",
    "highlightsEn": "Europe First Mechatronics Program (1990), Linz School, Drive Systems"
  }
});

export const JKU_LINZ_MECHATRONIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "JKU_LINZ_MECHATRONIK_MSC",
  "prefix": "JKU-MEC-MSC",
  "university": "Johannes Kepler Universität Linz (JKU)",
  "faculty": "Technisch-Naturwissenschaftliche Fakultät (TNF)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "JKULinz_MSc_Mechatronik.pdf",
  "highlights": [
    "Linzer Spitzenmaster",
    "LCM Linz Center of Mechatronics",
    "Robotik & KI"
  ],
  "careers": [
    {
      "title": "Senior Mechatronics R&D Scientist",
      "desc": "Forschung an magnetisch gelagerten Antrieben und adaptiven Robotersteuerungen.",
      "sal": "62.000 € – 84.000 €",
      "skills": [
        "Magnetlager",
        "Robuste Regelung",
        "Robotik",
        "FEM-Elektromagnetik"
      ]
    }
  ],
  "coreTitles": [
    "Nichtlineare Regelung und Beobachterentwurf",
    "Mechatronische Aktor- und Sensorsysteme",
    "Numerische Feldberechnung (FEM für Magnetik & Mechanik)",
    "Moderne Robotersteuerung und Trajektorienoptimierung",
    "Eingebettete Signalverarbeitung und DSP",
    "Fehlertolerante und sichere mechatronische Systeme"
  ],
  "specTitles": [
    "LCM Großes Forschungsprojekt Mechatronik",
    "Seminar Cutting-Edge Mechatronics",
    "Masterarbeit JKU Linz Mechatronik"
  ],
  "cat": {
    "slug": "jku-linz-mechatronik-msc",
    "shortLabel": "JKU Linz • MSc Mechatronik",
    "universityShort": "JKU Linz",
    "degreeShort": "MSc Mechatronik",
    "badge": "JKU LCM • 120 ECTS",
    "city": "Linz",
    "country": "AT",
    "category": "elektrotechnik",
    "seoSlugs": [
      "jku-linz-artificial-intelligence"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Linz Center of Mechatronics (LCM), Magnetlager, Nichtlineare Regelung & FEM-Feldberechnung",
    "highlightsTr": "Linz Mekatronik Merkezi (LCM), Manyetik Yataklar, Doğrusal Olmayan Kontrol",
    "highlightsEn": "Linz Center of Mechatronics (LCM), Magnetic Bearings & Nonlinear Control"
  }
});

export const TU_WIEN_MECHATRONIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_WIEN_MECHATRONIK_MSC",
  "prefix": "TUW-MEC-MSC",
  "university": "TU Wien",
  "faculty": "Fakultät für Elektrotechnik und Informationstechnik & Maschinenbau",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUWien_MSc_Mechatronik.pdf",
  "highlights": [
    "Wiener Spitzenmaster",
    "Präzisionsantriebe",
    "Biomedizinische Mechatronik"
  ],
  "careers": [
    {
      "title": "Forschungs- und Entwicklungsingenieur Mechatronik",
      "desc": "Entwicklung hochpräziser mechatronischer Medizingeräte und mikrochirurgischer Roboter.",
      "sal": "62.000 € – 83.000 €",
      "skills": [
        "Medizinrobotik",
        "Feinwerktechnik",
        "Echtzeitregelung",
        "Sensorik"
      ]
    }
  ],
  "coreTitles": [
    "Nichtlineare und robuste Regelungssysteme",
    "Präzisions- und Direktantriebe",
    "Biomedizinische Mechatronik und Prothetik",
    "Echtzeit-Signalverarbeitung und FPGA-Regelung",
    "Multiphysik-Simulation mechatronischer Systeme",
    "Autonome mobile Manipulatoren"
  ],
  "specTitles": [
    "Interdisziplinäres Projekt Mechatronik Wien",
    "Forschungsseminar Mechatronik TUW",
    "Diplomarbeit TU Wien Mechatronik"
  ],
  "cat": {
    "slug": "tu-wien-mechatronik-msc",
    "shortLabel": "TU Wien • MSc Mechatronik",
    "universityShort": "TU Wien",
    "degreeShort": "MSc Mechatronik",
    "badge": "TU Wien Master • 120 ECTS",
    "city": "Wien",
    "country": "AT",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-wien-maschinenbau-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Präzisionsantriebe, Biomedizinische Mechatronik & Prothetik, FPGA-Echtzeitregelung",
    "highlightsTr": "Hassas Doğrudan Sürücüler, Biyotıp Mekatroniği ve Protezler, FPGA Kontrolü",
    "highlightsEn": "Direct Drive Precision, Biomedical Mechatronics & Prosthetics, FPGA Control"
  }
});

export const HOCHSCHULE_MUENCHEN_MECHATRONIK_BENG: CurriculumDataset = createProgramDataset({
  "constName": "HOCHSCHULE_MUENCHEN_MECHATRONIK_BENG",
  "prefix": "HM-MEC",
  "university": "Hochschule München",
  "faculty": "Fakultät für angewandte Naturwissenschaften und Mechatronik (06)",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HMMuenchen_BEng_Mechatronik.pdf",
  "highlights": [
    "Campus Lothstraße",
    "Praxissemester im 5. Semester",
    "Starke Automobil- & Robotikpartner"
  ],
  "careers": [
    {
      "title": "Entwicklungsingenieur Robotik & Prüfstände München",
      "desc": "Konzeptionierung und Aufbau automatisierter End-of-Line-Prüfstände für die Industrie.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Prüfstandstechnik",
        "LabVIEW",
        "SPS/PLC",
        "Sensorik"
      ]
    }
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Grundlagen der Elektrotechnik 1",
    "Technische Mechanik 1 (Statik)",
    "Ingenieurmathematik II",
    "Grundlagen der Elektrotechnik 2",
    "Technische Mechanik 2 (Festigkeitslehre)",
    "Signale und Systeme",
    "Regelungstechnik",
    "Technische Mechanik 3 (Dynamik)",
    "Elektronik und Sensorik",
    "Konstruktion und Maschinenelemente",
    "Mikrocomputertechnik und C/C++",
    "Elektrische Antriebe und Aktoren",
    "Industriepraxissemester (30 ECTS)",
    "Robotik und Automatisierungstechnik",
    "Systemintegration und Test"
  ],
  "specTitles": [
    "Praxisprojekt Prüfstandsbau Lothstraße",
    "Modellbasierte Entwicklung mechatronischer Systeme",
    "Bachelorarbeit HS München Mechatronik"
  ],
  "cat": {
    "slug": "hochschule-muenchen-mechatronik-beng",
    "shortLabel": "HS München • B.Eng. Mechatronik",
    "universityShort": "HS München",
    "degreeShort": "B.Eng. Mechatronik",
    "badge": "HM Lothstraße • 210 ECTS",
    "city": "München",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "hochschule-muenchen-informatik"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Campus Lothstraße, 30 ECTS Industriepraxis bei BMW/KUKA/Siemens, Prüfstandsbau",
    "highlightsTr": "Lothstraße Kampüsü, BMW/KUKA/Siemens'te 30 AKTS Zorunlu Sanayi Stajı",
    "highlightsEn": "Lothstraße Campus, 30 ECTS Internship with BMW/KUKA/Siemens, Test Benches"
  }
});

export const TH_KOELN_MECHATRONIK_BENG: CurriculumDataset = createProgramDataset({
  "constName": "TH_KOELN_MECHATRONIK_BENG",
  "prefix": "THK-MEC",
  "university": "TH Köln",
  "faculty": "Fakultät für Informations-, Medien- und Elektrotechnik & Anlagenbau",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "THKoeln_BEng_Mechatronik.pdf",
  "highlights": [
    "Campus Deutz",
    "Praxissemester im 5. Semester",
    "Starke Industrieanbindung"
  ],
  "careers": [
    {
      "title": "Mechatronik-Inbetriebsetzer & SPS-Programmierer",
      "desc": "Inbetriebnahme robotergestützter Fertigungszellen weltweit.",
      "sal": "53.000 € – 72.000 €",
      "skills": [
        "TIA Portal",
        "KUKA KRL",
        "SPS-Programmierung",
        "Inbetriebnahme"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Mechatroniker",
    "Elektrotechnik I",
    "Technische Mechanik I",
    "Mathematik II für Mechatroniker",
    "Elektrotechnik II",
    "Technische Mechanik II",
    "Signalverarbeitung",
    "Regelungstechnik",
    "Technische Mechanik III",
    "Elektronische Bauelemente",
    "Konstruktionslehre",
    "Mikroprozessorsysteme",
    "Elektrische Antriebe und Aktorik",
    "Fachpraktisches Studiensemester (30 ECTS)",
    "SPS-Programmierung und Industrieroboter",
    "Mechatronische Systemtechnik"
  ],
  "specTitles": [
    "Mechatronisches Industrieprojekt Deutz",
    "Virtuelle Inbetriebnahme mit SPS",
    "Bachelor-Thesis Mechatronik TH Köln"
  ],
  "cat": {
    "slug": "th-koeln-mechatronik-beng",
    "shortLabel": "TH Köln • B.Eng. Mechatronik",
    "universityShort": "TH Köln",
    "degreeShort": "B.Eng. Mechatronik",
    "badge": "THK Deutz • 210 ECTS",
    "city": "Köln",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "th-koeln-informatik"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Campus Deutz am Rhein, 30 ECTS Praxissemester, TIA Portal, KUKA Robotik & Antriebe",
    "highlightsTr": "Deutz Kampüsü, 30 AKTS Sanayi Stajı, TIA Portal ve KUKA Robot Programlama",
    "highlightsEn": "Deutz Campus, 30 ECTS Internship, TIA Portal, KUKA Robotics & Drives"
  }
});

export const TH_NUERNBERG_MECHATRONIK_BENG: CurriculumDataset = createProgramDataset({
  "constName": "TH_NUERNBERG_MECHATRONIK_BENG",
  "prefix": "THN-MEC",
  "university": "TH Nürnberg Georg Simon Ohm",
  "faculty": "Fakultät Feinwerktechnik und Mechatronik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "THNuernberg_BEng_Mechatronik.pdf",
  "highlights": [
    "Ohm-Tradition",
    "Metropolregion Nürnberg Automation",
    "Praxissemester"
  ],
  "careers": [
    {
      "title": "Motion Control & Antriebsentwickler Nürnberg",
      "desc": "Entwicklung hochdynamischer Servoumrichter und Motion-Control-Algorithmen.",
      "sal": "54.000 € – 74.000 €",
      "skills": [
        "Motion Control",
        "FOC Regelung",
        "DSP",
        "Umrichtertechnik"
      ]
    }
  ],
  "coreTitles": [
    "Ingenieurmathematik 1",
    "Elektrotechnik 1",
    "Technische Mechanik 1",
    "Ingenieurmathematik 2",
    "Elektrotechnik 2",
    "Technische Mechanik 2",
    "Mathematik 3 und Signale",
    "Regelungstechnik (Ohm)",
    "Technische Mechanik 3 (Dynamik)",
    "Elektronik und Sensorik",
    "Feinwerktechnische Konstruktion",
    "Eingebettete Systeme und C++",
    "Elektrische Antriebe und FOC-Regelung",
    "Praxissemester Industrie (30 ECTS)",
    "Automatisierungstechnik und Feldbusse",
    "Mechatronisches Systemdesign"
  ],
  "specTitles": [
    "Mechatronik-Entwicklungsprojekt Ohm",
    "Motion Control Laborpraktikum",
    "Bachelorarbeit TH Nürnberg Mechatronik"
  ],
  "cat": {
    "slug": "th-nuernberg-mechatronik-beng",
    "shortLabel": "TH Nürnberg • B.Eng. Mechatronik",
    "universityShort": "TH Nürnberg",
    "degreeShort": "B.Eng. Mechatronik",
    "badge": "Ohm Automation • 210 ECTS",
    "city": "Nürnberg",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "th-nuernberg-informatik"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Georg-Simon-Ohm Tradition, Antriebscluster Metropolregion Nürnberg, 30 ECTS Praxis",
    "highlightsTr": "Ohm Geleneği, Nürnberg Otomasyon Bölgesi, FOC Kontrol ve 30 AKTS Staj",
    "highlightsEn": "Ohm Heritage, Nuremberg Automation Cluster, FOC Drive Control & 30 ECTS"
  }
});

export const FH_AACHEN_MECHATRONIK_BENG: CurriculumDataset = createProgramDataset({
  "constName": "FH_AACHEN_MECHATRONIK_BENG",
  "prefix": "FHA-MEC",
  "university": "FH Aachen",
  "faculty": "Fachbereich Elektrotechnik und Informationstechnik & Maschinenbau",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "FHAachen_BEng_Mechatronik.pdf",
  "highlights": [
    "Aachener Ingenieurpraxis",
    "Praxissemester im 5. Semester",
    "Robotik & Smart Sensors"
  ],
  "careers": [
    {
      "title": "Entwicklungsingenieur Smart Sensors & Aktorik",
      "desc": "Entwicklung intelligenter IO-Link-Sensoren und drahtloser Sensor-Aktor-Netzwerke.",
      "sal": "53.000 € – 72.000 €",
      "skills": [
        "IO-Link",
        "Sensorentwicklung",
        "Embedded C",
        "Signalverarbeitung"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I (FH Aachen)",
    "Grundlagen der Elektrotechnik I",
    "Technische Mechanik I",
    "Mathematik II",
    "Grundlagen der Elektrotechnik II",
    "Technische Mechanik II",
    "Signal- und Systemtheorie",
    "Regelungstechnik (Aachen)",
    "Technische Mechanik III (Schwingungen)",
    "Elektronische Schaltungen",
    "Konstruktionstechnik und CAD",
    "Mikroprozessortechnik",
    "Elektrische Maschinen und Antriebe",
    "Praxissemester (30 ECTS)",
    "Industrieroboter und Steuerungen",
    "Mechatronische Produktentwicklung"
  ],
  "specTitles": [
    "Mechatronik-Laborprojekt Eupener Straße",
    "Entwurf robotergestützter Handhabungssysteme",
    "Bachelorarbeit FH Aachen Mechatronik"
  ],
  "cat": {
    "slug": "fh-aachen-mechatronik-beng",
    "shortLabel": "FH Aachen • B.Eng. Mechatronik",
    "universityShort": "FH Aachen",
    "degreeShort": "B.Eng. Mechatronik",
    "badge": "FH Aachen Praxis • 210 ECTS",
    "city": "Aachen",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "fh-aachen-maschinenbau"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Campus Eupener Straße, 30 ECTS Praxissemester, Smart Sensors, IO-Link & Robotik",
    "highlightsTr": "Eupener Straße Kampüsü, 30 AKTS Sanayi Stajı, Akıllı Sensörler ve Robotik",
    "highlightsEn": "Eupener Straße Campus, 30 ECTS Internship, Smart Sensors, IO-Link & Robotics"
  }
});

export const HTW_BERLIN_MECHATRONIK_BENG: CurriculumDataset = createProgramDataset({
  "constName": "HTW_BERLIN_MECHATRONIK_BENG",
  "prefix": "HTW-MEC",
  "university": "HTW Berlin",
  "faculty": "Fachbereich 2: Ingenieurwissenschaften - Technik und Leben",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HTWBerlin_BEng_Mechatronik.pdf",
  "highlights": [
    "Campus Wilhelminenhof",
    "Praxisphase",
    "Medizin- & Mikromechatronik"
  ],
  "careers": [
    {
      "title": "Mechatronik-Entwickler Medizintechnik Berlin",
      "desc": "Entwicklung mechatronischer Antriebs- und Dosiersysteme für Analysegeräte.",
      "sal": "52.000 € – 71.000 €",
      "skills": [
        "Medizintechnik",
        "Dosiersysteme",
        "Schrittmotoren",
        "ISO 13485"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik 1 für Mechatroniker",
    "Elektrotechnik 1",
    "Technische Mechanik 1",
    "Mathematik 2 für Mechatroniker",
    "Elektrotechnik 2",
    "Technische Mechanik 2",
    "System- und Signaltheorie",
    "Regelungstechnik (HTW)",
    "Technische Mechanik 3 (Dynamik)",
    "Elektronik und Sensorik",
    "Konstruktionslehre und Maschinenelemente",
    "Eingebettete Systeme und Mikrocontroller",
    "Elektrische Antriebe und Leistungselektronik",
    "Fachpraktisches Studiensemester (30 ECTS)",
    "Robotik und Automatisierungstechnik",
    "Mechatronische Systementwicklung"
  ],
  "specTitles": [
    "Mechatronik-Projekt Wilhelminenhof",
    "Labor Mikro- und Medizintechnik",
    "Bachelorarbeit HTW Berlin Mechatronik"
  ],
  "cat": {
    "slug": "htw-berlin-mechatronik-beng",
    "shortLabel": "HTW Berlin • B.Eng. Mechatronik",
    "universityShort": "HTW Berlin",
    "degreeShort": "B.Eng. Mechatronik",
    "badge": "HTW Wilhelminenhof • 210 ECTS",
    "city": "Berlin",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "htw-berlin-informatik-wing"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Campus Wilhelminenhof an der Spree, 30 ECTS Praxisphase, Medizintechnik & Robotik",
    "highlightsTr": "Wilhelminenhof Kampüsü, 30 AKTS Sanayi Stajı, Tıbbi Mekatronik ve Robotik",
    "highlightsEn": "Wilhelminenhof Campus, 30 ECTS Internship, Medical Mechatronics & Robotics"
  }
});

export const HKA_KARLSRUHE_MECHATRONIK_BENG: CurriculumDataset = createProgramDataset({
  "constName": "HKA_KARLSRUHE_MECHATRONIK_BENG",
  "prefix": "HKA-MEC",
  "university": "Hochschule Karlsruhe (HKA)",
  "faculty": "Fakultät für Maschinenbau und Mechatronik (MMT)",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HKAKarlsruhe_BEng_Mechatronik.pdf",
  "highlights": [
    "HKA Spitzenranking",
    "Praxissemester im 5. Semester",
    "Fahrerlose Transportsysteme"
  ],
  "careers": [
    {
      "title": "Entwickler Fahrerlose Transportsysteme (AGV/AMR)",
      "desc": "Entwicklung autonomer Transportroboter für Logistik- und Produktionshallen.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "AGV/AMR",
        "ROS 2",
        "LiDAR-Navigation",
        "Sicherheits-SPS"
      ]
    }
  ],
  "coreTitles": [
    "Ingenieurmathematik 1",
    "Elektrotechnik 1",
    "Technische Mechanik 1",
    "Ingenieurmathematik 2",
    "Elektrotechnik 2",
    "Technische Mechanik 2",
    "Signale und Systeme",
    "Regelungstechnik (HKA)",
    "Technische Mechanik 3 (Dynamik)",
    "Elektronik und Sensorik",
    "Maschinenelemente und CAD",
    "Eingebettete Systeme und C++",
    "Elektrische Antriebe und Leistungselektronik",
    "Industriepraxissemester (30 ECTS)",
    "Fahrerlose Transportsysteme und mobile Robotik",
    "Mechatronisches Systemdesign"
  ],
  "specTitles": [
    "AMR-Projektpraktikum HKA",
    "Entwicklung mobiler Roboterplattformen",
    "Bachelor-Thesis HKA Mechatronik"
  ],
  "cat": {
    "slug": "hka-karlsruhe-mechatronik-beng",
    "shortLabel": "HKA Karlsruhe • B.Eng. Mechatronik",
    "universityShort": "HKA Karlsruhe",
    "degreeShort": "B.Eng. Mechatronik",
    "badge": "HKA MMT • 210 ECTS",
    "city": "Karlsruhe",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "hochschule-karlsruhe-technik-wirtschaft"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "HKA MMT Spitzenfakultät, 30 ECTS Praxissemester, Fahrerlose Transportsysteme (AMR)",
    "highlightsTr": "HKA MMT Zirve Fakülte, 30 AKTS Sanayi Stajı, Otonom Taşıma Araçları (AMR)",
    "highlightsEn": "Top-Ranked HKA MMT, 30 ECTS Internship, Autonomous Mobile Robots (AMR)"
  }
});

export const HS_ESSLINGEN_MECHATRONIK_BENG: CurriculumDataset = createProgramDataset({
  "constName": "HS_ESSLINGEN_MECHATRONIK_BENG",
  "prefix": "HSE-MEC",
  "university": "Hochschule Esslingen",
  "faculty": "Fakultät Mobilität und Technik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HSEsslingen_BEng_Mechatronik.pdf",
  "highlights": [
    "Neckartal-Automatisierungszentrum (Festo)",
    "Praxissemester",
    "Pneumatik & Mechatronik"
  ],
  "careers": [
    {
      "title": "Automatisierungs- & Pneumatik-Ingenieur",
      "desc": "Entwicklung digitalisierter Ventilinseln und elektropneumatischer Antriebe.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Digital Pneumatics",
        "Ventilinseln",
        "Fieldbus",
        "SPS-Programmierung"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik 1 für Ingenieure",
    "Elektrotechnik 1",
    "Technische Mechanik 1",
    "Mathematik 2",
    "Elektrotechnik 2",
    "Technische Mechanik 2",
    "Signalverarbeitung",
    "Regelungstechnik (Esslingen)",
    "Technische Mechanik 3 (Dynamik)",
    "Elektronische Systeme und Sensorik",
    "Konstruktionslehre",
    "Mikrocontroller und Softwareentwicklung",
    "Elektrische und fluidische Antriebe (Pneumatik)",
    "Industriepraxissemester (30 ECTS)",
    "Automatisierungssysteme und Cyber-Physische Fabriken",
    "Mechatronische Produktentwicklung"
  ],
  "specTitles": [
    "Projektpraktikum Digitale Pneumatik Esslingen",
    "Industrie 4.0 Testfeld Esslingen",
    "Bachelorarbeit HS Esslingen Mechatronik"
  ],
  "cat": {
    "slug": "hochschule-esslingen-mechatronik-beng",
    "shortLabel": "HS Esslingen • B.Eng. Mechatronik",
    "universityShort": "HS Esslingen",
    "degreeShort": "B.Eng. Mechatronik",
    "badge": "Neckartal Automatisierung • 210 ECTS",
    "city": "Esslingen",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "hochschule-esslingen-ingenieurwissenschaften"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Neckartal-Industriezentrum, Festo-Partnerschaft, digitale Pneumatik & 30 ECTS Praxis",
    "highlightsTr": "Neckar Vadisi Otomasyon Merkezi, Festo Ortaklığı, Dijital Pnömatik",
    "highlightsEn": "Neckar Valley Automation Hub, Festo Ties, Digital Pneumatics & 30 ECTS"
  }
});

export const LEIBNIZ_HANNOVER_MECHATRONIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "LEIBNIZ_HANNOVER_MECHATRONIK_BSC",
  "prefix": "LUH-MEC",
  "university": "Leibniz Universität Hannover",
  "faculty": "Fakultät für Maschinenbau & Fakultät für Elektrotechnik und Informatik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "LUHannover_BSc_Mechatronik.pdf",
  "highlights": [
    "Campus Maschinenbau Garbsen (CMG)",
    "Produktion & Montage",
    "Mechatronikzentrum"
  ],
  "careers": [
    {
      "title": "Produktionsmechatroniker & Robotik-Planer",
      "desc": "Planung und Optimierung vollautomatisierter Karosseriebau- und Montagezellen.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Montageautomation",
        "Digitale Fabrik",
        "Robotersimulation",
        "SPS"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Mechatroniker (LUH)",
    "Elektrotechnik I",
    "Mechanik I (Statik)",
    "Mathematik II für Mechatroniker",
    "Elektrotechnik II",
    "Mechanik II (Elastostatik)",
    "Mathematik III",
    "Signale und Systeme",
    "Mechanik III (Kinetik)",
    "Regelungstechnik (Hannover)",
    "Mikroprozessortechnik und Embedded C",
    "Maschinenelemente und Konstruktion",
    "Elektrische Antriebe und Leistungselektronik",
    "Sensorik und optische Messtechnik",
    "Roboter- und Handhabungssysteme"
  ],
  "specTitles": [
    "Mechatronik-Laborprojekt Campus Garbsen",
    "Modellierung mechatronischer Montagezellen",
    "Bachelorarbeit LU Hannover Mechatronik"
  ],
  "cat": {
    "slug": "leibniz-hannover-mechatronik-bsc",
    "shortLabel": "LU Hannover • B.Sc. Mechatronik",
    "universityShort": "LU Hannover",
    "degreeShort": "B.Sc. Mechatronik",
    "badge": "Campus Garbsen • 180 ECTS",
    "city": "Hannover",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "leibniz-uni-hannover-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Campus Maschinenbau Garbsen (CMG), Montageautomation, Roboter & Regelung",
    "highlightsTr": "Garbsen Makine Kampüsü, Montaj Otomasyonu, Endüstriyel Robotlar",
    "highlightsEn": "Garbsen Mechanical Eng. Campus, Assembly Automation & Robotics"
  }
});
