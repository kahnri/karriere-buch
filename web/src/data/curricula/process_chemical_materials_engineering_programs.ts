// Auto-generated Dataset: process_chemical_materials_engineering_programs.ts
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

export const KIT_CIW_BSC: CurriculumDataset = createProgramDataset({
  "constName": "KIT_CIW_BSC",
  "prefix": "KIT-CIW",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "KIT-Fakultät für Chemieingenieurwesen und Verfahrenstechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "KIT_BSc_Chemieingenieurwesen_Verfahrenstechnik.pdf",
  "highlights": [
    "Karlsruher CIW-Exzellenz",
    "Reaktions- und Trenntechnik",
    "Thermodynamik"
  ],
  "careers": [
    {
      "title": "Verfahrensingenieur Chemie- & Pharmaindustrie",
      "desc": "Auslegung thermischer Trennapparate, Rektifikationskolonnen und Rohrleitungsnetze.",
      "sal": "56.000 € – 76.000 €",
      "skills": [
        "Aspen Plus",
        "Thermodynamik",
        "Reaktionstechnik",
        "Strömungsmechanik"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik I (CIW)",
    "Allgemeine und Anorganische Chemie",
    "Technische Mechanik I",
    "Höhere Mathematik II (CIW)",
    "Organische Chemie für Ingenieure",
    "Thermodynamik I (KIT CIW)",
    "Physikalische Chemie für Verfahrenstechniker",
    "Thermodynamik II",
    "Strömungsmechanik I",
    "Mechanische Verfahrenstechnik (Partikel)",
    "Thermische Verfahrenstechnik I (Trennverfahren)",
    "Chemische Reaktionstechnik I",
    "Chemische Prozesskunde und Apparatebau",
    "Mess- und Regelungstechnik in Chemieanlagen",
    "Sicherheits- und Umwelttechnik"
  ],
  "specTitles": [
    "Verfahrenstechnisches Laborpraktikum",
    "Prozesssimulation mit Aspen Plus",
    "Bachelorarbeit KIT Chemieingenieurwesen"
  ],
  "cat": {
    "slug": "kit-chemieingenieurwesen-verfahrenstechnik-bsc",
    "shortLabel": "KIT • B.Sc. Chemieingenieurwesen",
    "universityShort": "KIT Karlsruhe",
    "degreeShort": "B.Sc. Chemieingenieurwesen",
    "badge": "KIT CIW • 180 ECTS",
    "city": "Karlsruhe",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "kit-karlsruhe-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "KIT-Fakultät für CIW, Thermodynamik, Reaktions- und Trenntechnik, Aspen Plus",
    "highlightsTr": "KIT Kimya Mühendisliği ve Proses Teknolojisi, Termodinamik ve Ayırma",
    "highlightsEn": "KIT CIW Faculty, Chemical Reaction Eng., Thermal Separation & Thermodynamics"
  }
});

export const KIT_CIW_MSC: CurriculumDataset = createProgramDataset({
  "constName": "KIT_CIW_MSC",
  "prefix": "KIT-CIW-MSC",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "KIT-Fakultät für Chemieingenieurwesen und Verfahrenstechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "KIT_MSc_Chemieingenieurwesen_Verfahrenstechnik.pdf",
  "highlights": [
    "Karlsruher Spitzenforschung",
    "Heterogene Katalyse",
    "Wasserstoff-Technologien"
  ],
  "careers": [
    {
      "title": "Senior Process & Hydrogen Technology Engineer",
      "desc": "Entwicklung großskaliger Elektrolyseure und Syntheseanlagen für Power-to-X.",
      "sal": "66.000 € – 90.000 €",
      "skills": [
        "Power-to-X",
        "Heterogene Katalyse",
        "Scale-up",
        "CFD-Modellierung"
      ]
    }
  ],
  "coreTitles": [
    "Angewandte Molekulare Thermodynamik",
    "Heterogene Katalyse und Mikroreaktionstechnik",
    "Fortgeschrittene Mehrphasen-Strömungsmechanik",
    "Scale-Up und Apparateauslegung",
    "Grüne Wasserstoff- und Power-to-X-Prozesse",
    "Digitale Prozessoptimierung und Maschinelles Lernen"
  ],
  "specTitles": [
    "Großes CIW-Forschungsprojekt",
    "Prozessentwicklungs-Seminar",
    "Masterarbeit KIT Chemieingenieurwesen"
  ],
  "cat": {
    "slug": "kit-chemieingenieurwesen-verfahrenstechnik-msc",
    "shortLabel": "KIT • M.Sc. Chemieingenieurwesen",
    "universityShort": "KIT Karlsruhe",
    "degreeShort": "M.Sc. Chemieingenieurwesen",
    "badge": "KIT Exzellenz • 120 ECTS",
    "city": "Karlsruhe",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "kit-karlsruhe-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Heterogene Katalyse, Power-to-X, Mikroreaktionstechnik & digitale Prozessoptimierung",
    "highlightsTr": "Heterojen Kataliz, Power-to-X, Mikroreaktörler ve Proses Optimizasyonu",
    "highlightsEn": "Heterogeneous Catalysis, Power-to-X, Microreaction Eng. & Process Optimization"
  }
});

export const TU_DORTMUND_BCI_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DORTMUND_BCI_BSC",
  "prefix": "TUDO-BCI",
  "university": "TU Dortmund",
  "faculty": "Fakultät Bio- und Chemieingenieurwesen",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUDortmund_BSc_Bio_Chemieingenieurwesen.pdf",
  "highlights": [
    "Größte BCI-Fakultät Europas",
    "Dortmunder Datenbank (DDB)",
    "Bioprozess-Engineering"
  ],
  "careers": [
    {
      "title": "Bioprozess- & Chemieingenieur",
      "desc": "Entwicklung enzymatischer Fermentationsprozesse und Aufreinigung (Downstream Processing).",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Fermentation",
        "Downstream Processing",
        "Thermodynamik",
        "Bioreaktoren"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik I (BCI)",
    "Allgemeine Chemie und Stöchiometrie",
    "Technische Mechanik (Statik & Festigkeit)",
    "Höhere Mathematik II (BCI)",
    "Biochemie und Mikrobiologie",
    "Thermodynamik I (BCI)",
    "Physikalische Chemie",
    "Thermodynamik II (Phasengleichgewichte)",
    "Fluidverfahrenstechnik (Strömungslehre)",
    "Thermische Trennverfahren (Fluid-Phasen)",
    "Bioprozesstechnik und Bioreaktoren",
    "Chemische und Biochemische Reaktionstechnik",
    "Feststoffverfahrenstechnik",
    "Prozessautomatisierung und Dynamik",
    "Anlagenplanung und Sicherheitstechnik"
  ],
  "specTitles": [
    "BCI-Laborpraktikum (Fermentation & Trennung)",
    "Rechnergestützte Prozesssimulation",
    "Bachelorarbeit TU Dortmund BCI"
  ],
  "cat": {
    "slug": "tu-dortmund-bio-chemieingenieurwesen-bsc",
    "shortLabel": "TU Dortmund • B.Sc. Bio- & Chemieing.",
    "universityShort": "TU Dortmund",
    "degreeShort": "B.Sc. Bio- & Chemieing.",
    "badge": "Größte BCI-Fakultät • 180 ECTS",
    "city": "Dortmund",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-dortmund-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Größte BCI-Fakultät Europas, Dortmunder Datenbank (DDB), Fermentation & Trenntechnik",
    "highlightsTr": "Avrupa'nın En Büyük Biyo ve Kimya Mühendisliği Fakültesi, DDB Veritabanı",
    "highlightsEn": "Europe Largest BCI Faculty, Dortmund Data Bank (DDB), Bioprocess Engineering"
  }
});

export const TU_DORTMUND_BCI_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DORTMUND_BCI_MSC",
  "prefix": "TUDO-BCI-MSC",
  "university": "TU Dortmund",
  "faculty": "Fakultät Bio- und Chemieingenieurwesen",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUDortmund_MSc_Bio_Chemieingenieurwesen.pdf",
  "highlights": [
    "Dortmunder Exzellenz",
    "Industrielle Biotechnologie",
    "Kontinuierliche Prozesse"
  ],
  "careers": [
    {
      "title": "Head of Downstream & Process Development",
      "desc": "Leitung der verfahrenstechnischen Skalierung biopharmazeutischer Produkte.",
      "sal": "67.000 € – 92.000 €",
      "skills": [
        "Downstream Processing",
        "Chromatographie",
        "GMP",
        "Scale-Up"
      ]
    }
  ],
  "coreTitles": [
    "Molekulare Thermodynamik und Phasengleichgewichte",
    "Fortgeschrittene Bioreaktionstechnik und Zellkulturtechnik",
    "Kontinuierliche Kristallisation und Aufreinigung",
    "Dynamische Modellierung und modellbasierte Regelung",
    "Downstream Processing für Biopharmazeutika",
    "Nachhaltige Kreislaufprozesse in der Chemie"
  ],
  "specTitles": [
    "BCI-Forschungsmodul (Pilotanlage)",
    "Fortgeschrittenes Prozesssimulations-Projekt",
    "Masterarbeit TU Dortmund BCI"
  ],
  "cat": {
    "slug": "tu-dortmund-bio-chemieingenieurwesen-msc",
    "shortLabel": "TU Dortmund • M.Sc. Bio- & Chemieing.",
    "universityShort": "TU Dortmund",
    "degreeShort": "M.Sc. Bio- & Chemieing.",
    "badge": "TU Dortmund Master • 120 ECTS",
    "city": "Dortmund",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-dortmund-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Zellkulturtechnik, Downstream Processing, Molekulare Thermodynamik & GMP",
    "highlightsTr": "Hücre Kültürü, İleri Ayrıştırma, Moleküler Termodinamik ve GMP Standartları",
    "highlightsEn": "Cell Culture Tech, Downstream Processing, Molecular Thermodynamics & GMP"
  }
});

export const RWTH_WERKSTOFFINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "RWTH_WERKSTOFFINGENIEURWESEN_BSC",
  "prefix": "RWTH-WST",
  "university": "RWTH Aachen",
  "faculty": "Fachgruppe für Materialwissenschaft und Werkstofftechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "RWTHAachen_BSc_Werkstoffingenieurwesen.pdf",
  "highlights": [
    "Aachener Metallurgie-Tradition",
    "High-Tech-Legierungen",
    "Werkstoffprüfung"
  ],
  "careers": [
    {
      "title": "Werkstoffentwickler Metallurgie & Batterie",
      "desc": "Entwicklung hochfester Stähle, Leichtmetalle und Kathodenwerkstoffe für Batteriezellen.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Metallographie",
        "REM/EDX",
        "Wärmebehandlung",
        "Werkstoffprüfung"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Werkstoffingenieure",
    "Kristallographie und Festkörperchemie",
    "Technische Mechanik I",
    "Mathematik II für Werkstoffingenieure",
    "Thermodynamik der Werkstoffe",
    "Technische Mechanik II (Elastostatik)",
    "Physikalische Chemie der Metalle",
    "Gefügeausbildung und Phasenlehre",
    "Grundlagen der Werkstoffprüfung",
    "Metallische Werkstoffe und Eisenhüttenkunde",
    "Nichteisenmetalle und Leichtbaulegierungen",
    "Keramische und anorganische Werkstoffe",
    "Polymere und Verbundwerkstoffe",
    "Ur- und Umformtechnik von Werkstoffen",
    "Korrosion und Oberflächentechnik"
  ],
  "specTitles": [
    "Werkstoffanalytisches Praktikum (REM, Röntgen)",
    "Simulation werkstoffkundlicher Prozesse",
    "Bachelorarbeit RWTH Werkstoffingenieurwesen"
  ],
  "cat": {
    "slug": "rwth-werkstoffingenieurwesen-bsc",
    "shortLabel": "RWTH Aachen • B.Sc. Werkstoffingenieurwesen",
    "universityShort": "RWTH Aachen",
    "degreeShort": "B.Sc. Werkstoffing.",
    "badge": "RWTH Metallurgie • 180 ECTS",
    "city": "Aachen",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "rwth-aachen-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Aachener Eisenhüttentradition, Phasenlehre, Leichtbaulegierungen & Batteriematerialien",
    "highlightsTr": "RWTH Metalurji Geleneği, Faz Dönüşümleri, Hafif Alaşımlar ve Pil Malzemeleri",
    "highlightsEn": "RWTH Metallurgy Heritage, Phase Transformations, Alloys & Battery Materials"
  }
});

export const RWTH_WERKSTOFFINGENIEURWESEN_MSC: CurriculumDataset = createProgramDataset({
  "constName": "RWTH_WERKSTOFFINGENIEURWESEN_MSC",
  "prefix": "RWTH-WST-MSC",
  "university": "RWTH Aachen",
  "faculty": "Fachgruppe für Materialwissenschaft und Werkstofftechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "RWTHAachen_MSc_Materials_Engineering.pdf",
  "highlights": [
    "Computational Materials Science",
    "Additive Fertigung",
    "Dekarbonisierung Stahl"
  ],
  "careers": [
    {
      "title": "R&D Principal Materials Scientist",
      "desc": "Entwicklung pulvermetallurgischer Legierungen für additive Fertigung und Luftfahrt.",
      "sal": "66.000 € – 89.000 €",
      "skills": [
        "Additive Fertigung",
        "CALPHAD",
        "Hochtemperaturwerkstoffe",
        "Laser-PBF"
      ]
    }
  ],
  "coreTitles": [
    "Computational Materials Science und Phasendiagramme (CALPHAD)",
    "Werkstoffe für die additive Fertigung (3D-Druck)",
    "Dekarbonisierung der Metallerzeugung (Grüner Stahl)",
    "Hochtemperaturwerkstoffe und Superlegierungen",
    "Elektronenmikroskopie und Nanostrukturanalyse",
    "Bruchmechanik und Lebensdaueranalyse"
  ],
  "specTitles": [
    "Forschungsprojekt Werkstofftechnik RWTH",
    "Seminar Frontier Materials",
    "Masterarbeit RWTH Materials Engineering"
  ],
  "cat": {
    "slug": "rwth-materials-engineering-msc",
    "shortLabel": "RWTH Aachen • M.Sc. Materials Engineering",
    "universityShort": "RWTH Aachen",
    "degreeShort": "M.Sc. Materials Eng.",
    "badge": "RWTH Master • 120 ECTS",
    "city": "Aachen",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "rwth-aachen-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "CALPHAD-Simulation, 3D-Druck Metallpulver, Grüner Stahl & Superlegierungen",
    "highlightsTr": "CALPHAD Simülasyonu, 3D Metal Yazıcılar, Yeşil Çelik ve Süper Alaşımlar",
    "highlightsEn": "CALPHAD Modeling, Metal Additive Manufacturing, Green Steel & Superalloys"
  }
});

export const FAU_MATERIALWISSENSCHAFT_BSC: CurriculumDataset = createProgramDataset({
  "constName": "FAU_MATERIALWISSENSCHAFT_BSC",
  "prefix": "FAU-MAT",
  "university": "FAU Erlangen-Nürnberg",
  "faculty": "Technische Fakultät - Department Werkstoffwissenschaften (WW)",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FAU_BSc_Materialwissenschaft.pdf",
  "highlights": [
    "Department WW Weltruhm",
    "Halbleiter- & Funktionswerkstoffe",
    "Biomaterialien"
  ],
  "careers": [
    {
      "title": "Halbleiter- & Halbleitermaterial-Ingenieur",
      "desc": "Charakterisierung und Optimierung von Silizium- und GaN-Wafern für die Leistungselektronik.",
      "sal": "56.000 € – 76.000 €",
      "skills": [
        "Halbleiterphysik",
        "Dünnschichttechnik",
        "Cleanroom",
        "GaN/SiC"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Werkstoffwissenschaftler",
    "Allgemeine und Anorganische Chemie",
    "Experimentalphysik I (Mechanik & Thermodynamik)",
    "Mathematik II für Werkstoffwissenschaftler",
    "Kristallchemie und Festkörperstruktur",
    "Experimentalphysik II (Elektrodynamik & Optik)",
    "Thermodynamik und Kinetik von Materialien",
    "Mechanische Eigenschaften der Werkstoffe",
    "Materialien der Elektronik und Energietechnik",
    "Metalle und Phasenlehre (WW1)",
    "Glas und Keramik (WW3)",
    "Polymere und Biomaterialien (WW4)",
    "Halbleiterwerkstoffe und Nanotechnologie (WW6)",
    "Werkstoffcharakterisierung (Röntgen & Mikroskopie)",
    "Oberflächen- und Grenzflächentechnik"
  ],
  "specTitles": [
    "Reinraum- und Laborpraktikum Materialwissenschaft",
    "Projektstudie Funktionsmaterialien",
    "Bachelorarbeit FAU Werkstoffwissenschaften"
  ],
  "cat": {
    "slug": "fau-materialwissenschaft-werkstofftechnik-bsc",
    "shortLabel": "FAU Erlangen • B.Sc. Materialwissenschaft",
    "universityShort": "FAU Erlangen",
    "degreeShort": "B.Sc. Materialwissenschaft",
    "badge": "Department WW Erlangen • 180 ECTS",
    "city": "Erlangen",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "fau-erlangen-informatik-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Erlanger Department WW, Halbleiter & GaN, Keramik, Biomaterialien & Nanotech",
    "highlightsTr": "Erlangen Malzeme Bilimi Bölümü, Yarı İletkenler, Biyo Malzemeler ve Seramik",
    "highlightsEn": "FAU Dept. Materials Science (WW), GaN/SiC Semiconductors, Biomaterials"
  }
});

export const FAU_MATERIALWISSENSCHAFT_MSC: CurriculumDataset = createProgramDataset({
  "constName": "FAU_MATERIALWISSENSCHAFT_MSC",
  "prefix": "FAU-MAT-MSC",
  "university": "FAU Erlangen-Nürnberg",
  "faculty": "Technische Fakultät - Department Werkstoffwissenschaften (WW)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "FAU_MSc_Materials_Science_Engineering.pdf",
  "highlights": [
    "Global Top-Rank Materials",
    "Halbleiter-Zentrum Nürnberg",
    "Photovoltaik-Forschung"
  ],
  "careers": [
    {
      "title": "Principal Semiconductor Materials Engineer",
      "desc": "Entwicklung neuartiger Perowskit-Tandemsolarzellen und SiC-Leistungshalbleiter.",
      "sal": "67.000 € – 91.000 €",
      "skills": [
        "Perowskit",
        "SiC",
        "Wafer Processing",
        "Nanostrukturierung"
      ]
    }
  ],
  "coreTitles": [
    "Quantum Mechanics for Materials Scientists",
    "Advanced Semiconductor Physics and Devices",
    "Functional Nanomaterials and Self-Assembly",
    "Defect Chemistry and Solid State Ionics",
    "High-Resolution Transmission Electron Microscopy (HR-TEM)",
    "Solar Cells and Energy Harvesting Materials"
  ],
  "specTitles": [
    "Department WW Cleanroom Research Project",
    "Advanced Characterization Lab",
    "Master Thesis FAU Materials Science"
  ],
  "cat": {
    "slug": "fau-materials-science-engineering-msc",
    "shortLabel": "FAU Erlangen • M.Sc. Materials Science",
    "universityShort": "FAU Erlangen",
    "degreeShort": "M.Sc. Materials Science",
    "badge": "FAU WW Master • 120 ECTS",
    "city": "Erlangen",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "fau-erlangen-informatik-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Halbleiter-Leistungsbauelemente (SiC/GaN), HR-TEM, Tandemsolarzellen & Quantenmaterialien",
    "highlightsTr": "Güç Yarı İletkenleri (SiC/GaN), Yüksek Çözünürlüklü TEM ve Güneş Hücreleri",
    "highlightsEn": "Power Semiconductors (SiC/GaN), HR-TEM, Perovskite Tandem Solar Cells"
  }
});

export const FAU_CBI_BSC: CurriculumDataset = createProgramDataset({
  "constName": "FAU_CBI_BSC",
  "prefix": "FAU-CBI",
  "university": "FAU Erlangen-Nürnberg",
  "faculty": "Department Chemie- und Bioingenieurwesen (CBI)",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FAU_BSc_Chemie_Bioingenieurwesen.pdf",
  "highlights": [
    "Erlanger CBI-Verbund",
    "Thermodynamik & LOHC",
    "Partikeltechnik"
  ],
  "careers": [
    {
      "title": "Verfahrensingenieur Wasserstoff & LOHC",
      "desc": "Skalierung flüssiger organischer Wasserstoffträger (LOHC) und Hydrierungsreaktoren.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "LOHC",
        "Wasserstoffspeicherung",
        "Reaktionstechnik",
        "Aspen"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I (FAU CBI)",
    "Allgemeine und Anorganische Chemie",
    "Statik und Festigkeitslehre",
    "Mathematik II (FAU CBI)",
    "Organische Chemie für Ingenieure",
    "Thermodynamik I (CBI)",
    "Physikalische Chemie",
    "Thermodynamik II (Reale Mischungen)",
    "Strömungsmechanik (CBI)",
    "Partikeltechnologie und Schüttguttechnik",
    "Thermische Verfahrenstechnik (Destillation & Extraktion)",
    "Chemische Reaktionstechnik",
    "Biochemie und Enzymtechnologie",
    "Prozessautomatisierung und Messtechnik",
    "Sicherheits- und Umwelttechnik"
  ],
  "specTitles": [
    "CBI-Technikumspraktikum",
    "Rechnergestützter Prozessentwurf",
    "Bachelorarbeit FAU Chemie- und Bioingenieurwesen"
  ],
  "cat": {
    "slug": "fau-chemie-bioingenieurwesen-bsc",
    "shortLabel": "FAU Erlangen • B.Sc. Chemie- & Bioing.",
    "universityShort": "FAU Erlangen",
    "degreeShort": "B.Sc. Chemie- & Bioing.",
    "badge": "LOHC-Pionier • 180 ECTS",
    "city": "Erlangen",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "fau-erlangen-informatik-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "LOHC Wasserstoffträger-Pionier, Partikeltechnik, Thermodynamik & Bioverfahren",
    "highlightsTr": "LOHC Hidrojen Taşıyıcı Öncüsü, Parçacık Teknolojisi ve Termodinamik",
    "highlightsEn": "LOHC Hydrogen Carrier Pioneer, Particle Technology & Bioprocess Eng."
  }
});

export const TUM_CHEMICAL_ENGINEERING_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TUM_CHEMICAL_ENGINEERING_BSC",
  "prefix": "TUM-CE",
  "university": "TU München (TUM)",
  "faculty": "TUM School of Engineering and Design",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUM_BSc_Chemical_Engineering.pdf",
  "highlights": [
    "TUM School ED & Nat",
    "Garching Forschungszentrum",
    "Synthese & Scale-up"
  ],
  "careers": [
    {
      "title": "Process Development Engineer Chemieanlagen",
      "desc": "Entwicklung nachhaltiger chemischer Herstellverfahren und katalytischer Reaktoren.",
      "sal": "57.000 € – 77.000 €",
      "skills": [
        "Reaktionstechnik",
        "Thermodynamik",
        "Process Design",
        "Python"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik 1 für Chemieingenieure",
    "Allgemeine und Anorganische Chemie (TUM)",
    "Technische Mechanik 1",
    "Höhere Mathematik 2 für Chemieingenieure",
    "Organische Chemie und Kinetik",
    "Thermodynamik 1 (TUM)",
    "Physikalische Chemie (Phasengleichgewichte)",
    "Thermodynamik 2 (Mehrstoffsysteme)",
    "Fluidmechanik in der Verfahrenstechnik",
    "Mechanische Trennverfahren und Partikel",
    "Thermische Trennverfahren (TUM)",
    "Chemische Reaktionstechnik und Katalyse",
    "Werkstoffe der chemischen Industrie",
    "Prozessleittechnik und Regelung",
    "Sicherheit und Anlagentechnik"
  ],
  "specTitles": [
    "Laborpraktikum Technische Chemie Garching",
    "Prozessmodellierung und digitale Zwillinge",
    "Bachelor-Thesis TUM Chemical Engineering"
  ],
  "cat": {
    "slug": "tum-chemical-engineering-bsc",
    "shortLabel": "TUM • B.Sc. Chemical Engineering",
    "universityShort": "TUM München",
    "degreeShort": "B.Sc. Chemical Engineering",
    "badge": "TUM Garching • 180 ECTS",
    "city": "München",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-muenchen-informatik"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "TUM Campus Garching, Reaktionstechnik & Katalyse, Trennverfahren & digitale Zwillinge",
    "highlightsTr": "TUM Garching Kampüsü, Kimyasal Reaksiyon ve Kataliz, Dijital İkizler",
    "highlightsEn": "TUM Garching Campus, Reaction Eng. & Catalysis, Separation & Digital Twins"
  }
});

export const TUM_CHEMICAL_ENGINEERING_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TUM_CHEMICAL_ENGINEERING_MSC",
  "prefix": "TUM-CE-MSC",
  "university": "TU München (TUM)",
  "faculty": "TUM School of Engineering and Design",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUM_MSc_Chemical_Engineering.pdf",
  "highlights": [
    "TUM Exzellenz",
    "Molekulare Simulation",
    "Elektrochemische Prozesse"
  ],
  "careers": [
    {
      "title": "Lead Engineer Electrochemical Energy Systems",
      "desc": "Entwicklung von CO2-Abscheidungstechnologien (DAC) und Hochtemperatur-Brennstoffzellen.",
      "sal": "68.000 € – 93.000 €",
      "skills": [
        "Elektrochemie",
        "Direct Air Capture",
        "CFD",
        "Brennstoffzellen"
      ]
    }
  ],
  "coreTitles": [
    "Molekulare Thermodynamik und Molekulardynamik",
    "Elektrochemische Reaktionstechnik und Brennstoffzellen",
    "Direct Air Capture (DAC) und CO2-Nutzung (CCU)",
    "Multiskalen-Modellierung chemischer Reaktoren",
    "Fortgeschrittene Membrantrennverfahren",
    "Circular Economy in der chemischen Wertschöpfung"
  ],
  "specTitles": [
    "TUM Garching Forschungsprojekt Chemical Engineering",
    "Advanced Process Modeling Lab",
    "Master-Thesis TUM Chemical Engineering"
  ],
  "cat": {
    "slug": "tum-chemical-engineering-msc",
    "shortLabel": "TUM • M.Sc. Chemical Engineering",
    "universityShort": "TUM München",
    "degreeShort": "M.Sc. Chemical Engineering",
    "badge": "TUM Master • 120 ECTS",
    "city": "München",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-muenchen-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Elektrochemische Reaktoren, Direct Air Capture (DAC), CCU & molekulare Simulation",
    "highlightsTr": "Elektrokimyasal Reaktörler, Doğrudan Hava Yakalama (DAC) ve Moleküler Simülasyon",
    "highlightsEn": "Electrochemical Reactors, Direct Air Capture (DAC), CCU & Molecular Dynamics"
  }
});

export const TU_BERLIN_VERFAHRENSTECHNIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_BERLIN_VERFAHRENSTECHNIK_BSC",
  "prefix": "TUB-EVT",
  "university": "TU Berlin",
  "faculty": "Fakultät III Prozesswissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUBerlin_BSc_Energie_Verfahrenstechnik.pdf",
  "highlights": [
    "Fakultät III Prozesswissenschaften",
    "Kältetechnik",
    "Thermische Prozesse"
  ],
  "careers": [
    {
      "title": "Verfahrensingenieur Energiewende & Wärme",
      "desc": "Planung von Großwärmepumpen, Kältekreisläufen und thermischen Speichersystemen.",
      "sal": "54.000 € – 73.000 €",
      "skills": [
        "Großwärmepumpen",
        "Kältetechnik",
        "Thermodynamik",
        "EES"
      ]
    }
  ],
  "coreTitles": [
    "Lineare Algebra und Analysis I (TUB)",
    "Allgemeine Chemie und Stoffdaten",
    "Mechanik I (Statik)",
    "Analysis II und Differentialgleichungen",
    "Thermodynamik I (TUB)",
    "Mechanik II (Elastostatik)",
    "Thermodynamik II (Kreisprozesse & Kälte)",
    "Strömungsmechanik (TUB)",
    "Wärme- und Stoffübertragung",
    "Thermische Trennverfahren",
    "Mechanische Verfahrenstechnik",
    "Reaktionstechnik und Verbrennung",
    "Mess- und Regelungstechnik",
    "Energiewandlung und Kraftwerkstechnik",
    "Anlagensicherheit und Umweltschutz"
  ],
  "specTitles": [
    "Laborprojekt Prozesswissenschaften Berlin",
    "Energie- und Stoffstromanalyse",
    "Bachelorarbeit TU Berlin Verfahrenstechnik"
  ],
  "cat": {
    "slug": "tu-berlin-energie-verfahrenstechnik-bsc",
    "shortLabel": "TU Berlin • B.Sc. Energie- & Verfahrenstechnik",
    "universityShort": "TU Berlin",
    "degreeShort": "B.Sc. Energie- & Verfahrenst.",
    "badge": "TU Berlin Fak III • 180 ECTS",
    "city": "Berlin",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-berlin-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Fakultät III Prozesswissenschaften, Kälte- und Klimatechnik, Großwärmepumpen & Thermodynamik",
    "highlightsTr": "TU Berlin Proses Bilimleri Fakültesi, Soğutma ve Büyük Isı Pompaları",
    "highlightsEn": "Faculty III Process Sciences, Refrigeration, Industrial Heat Pumps & Thermodynamics"
  }
});

export const TU_BERLIN_VERFAHRENSTECHNIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_BERLIN_VERFAHRENSTECHNIK_MSC",
  "prefix": "TUB-VT-MSC",
  "university": "TU Berlin",
  "faculty": "Fakultät III Prozesswissenschaften",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUBerlin_MSc_Verfahrenstechnik.pdf",
  "highlights": [
    "Fortgeschrittene Thermodynamik",
    "Synthesegas & Wasserstoff",
    "Membrantechnik"
  ],
  "careers": [
    {
      "title": "Senior Prozessingenieur Dekarbonisierung",
      "desc": "Entwicklung fossilfreier chemischer Produktionsketten und industrieller Abwärmenutzung.",
      "sal": "65.000 € – 88.000 €",
      "skills": [
        "Dekarbonisierung",
        "Pinch-Analyse",
        "Aspen",
        "Reaktorauslegung"
      ]
    }
  ],
  "coreTitles": [
    "Nichtgleichgewichts-Thermodynamik",
    "Moderne Membrantrennverfahren und Pervaporation",
    "Synthesegas- und Wasserstofferzeugung",
    "Mehrphasen-Strömungssimulation (CFD) in Apparaten",
    "Pinch-Analyse und Prozessintegration",
    "Modellgestützte Versuchsplanung (DoE)"
  ],
  "specTitles": [
    "Forschungsprojekt Fakultät III Prozesswissenschaften",
    "Seminar Industrie-Dekarbonisierung",
    "Masterarbeit TU Berlin Verfahrenstechnik"
  ],
  "cat": {
    "slug": "tu-berlin-verfahrenstechnik-msc",
    "shortLabel": "TU Berlin • M.Sc. Verfahrenstechnik",
    "universityShort": "TU Berlin",
    "degreeShort": "M.Sc. Verfahrenstechnik",
    "badge": "TU Berlin Master • 120 ECTS",
    "city": "Berlin",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-berlin-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Nichtgleichgewichts-Thermodynamik, Membrantrenntechnik, Pinch-Analyse & Wasserstoff",
    "highlightsTr": "Denge Dışı Termodinamik, Membran Ayrıştırma ve Pinch Analizi",
    "highlightsEn": "Non-Equilibrium Thermodynamics, Membrane Separation, Pinch Analysis & H2"
  }
});

export const UNI_STUTTGART_VERFAHRENSTECHNIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "UNI_STUTTGART_VERFAHRENSTECHNIK_BSC",
  "prefix": "UST-VT",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät 4: Energie-, Verfahrens- und Biotechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniStuttgart_BSc_Verfahrenstechnik.pdf",
  "highlights": [
    "Stuttgarter Verfahrenstradition",
    "Bioverfahrenstechnik",
    "Thermodynamik"
  ],
  "careers": [
    {
      "title": "Projektingenieur Anlagen- und Apparatebau",
      "desc": "Auslegung und Konstruktion von Rührwerksbehältern, Wärmetauschern und Kolonnen.",
      "sal": "55.000 € – 74.000 €",
      "skills": [
        "Apparatebau",
        "Wärmeübertrager",
        "CAD/Inventor",
        "Thermodynamik"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik 1 für Verfahrenstechniker",
    "Allgemeine und Anorganische Chemie",
    "Technische Mechanik 1",
    "Höhere Mathematik 2 für Verfahrenstechniker",
    "Organische Chemie",
    "Technische Thermodynamik 1",
    "Physikalische Chemie",
    "Technische Thermodynamik 2",
    "Strömungsmechanik",
    "Mechanische Verfahrenstechnik",
    "Thermische Verfahrenstechnik",
    "Chemische Reaktionstechnik",
    "Biochemie und Bioverfahrenstechnik",
    "Mess- und Regelungstechnik in der VT",
    "Apparate- und Anlagentechnik"
  ],
  "specTitles": [
    "Verfahrenstechnisches Praktikum Stuttgart",
    "Rechnerunterstützte Prozessauslegung",
    "Bachelorarbeit Uni Stuttgart Verfahrenstechnik"
  ],
  "cat": {
    "slug": "uni-stuttgart-verfahrenstechnik-bsc",
    "shortLabel": "Uni Stuttgart • B.Sc. Verfahrenstechnik",
    "universityShort": "Uni Stuttgart",
    "degreeShort": "B.Sc. Verfahrenstechnik",
    "badge": "Stuttgarter VT • 180 ECTS",
    "city": "Stuttgart",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "uni-stuttgart-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Fakultät 4 Energie- und Verfahrenstechnik, Apparatebau, Thermodynamik & Bioverfahren",
    "highlightsTr": "Stuttgart Proses ve Biyo Mühendislik, Isı Eşanjörleri ve Termodinamik",
    "highlightsEn": "Faculty 4 Energy & Process Eng., Equipment Design & Bioprocesses"
  }
});

export const TU_FREIBERG_WERKSTOFFWISSENSCHAFT_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_FREIBERG_WERKSTOFFWISSENSCHAFT_BSC",
  "prefix": "TUBAF-WST",
  "university": "TU Bergakademie Freiberg",
  "faculty": "Fakultät für Werkstoffwissenschaft und Werkstofftechnologie",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUFreiberg_BSc_Werkstoffwissenschaft.pdf",
  "highlights": [
    "Älteste Montanuniversität der Welt",
    "Rohstoff- & Metallurgiefokus",
    "Hochleistungskeramik"
  ],
  "careers": [
    {
      "title": "Gießerei- und Metallurgieingenieur",
      "desc": "Optimierung von Schmelzprozessen, Gusslegierungen und Stranggießverfahren.",
      "sal": "53.000 € – 72.000 €",
      "skills": [
        "Gießereitechnik",
        "Schmelzmetallurgie",
        "Gefügeoptimierung",
        "Qualitätsmanagement"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik I (Freiberg)",
    "Kristallographie und Mineralogie",
    "Technische Mechanik I",
    "Höhere Mathematik II (Freiberg)",
    "Werkstoffchemie und Thermodynamik",
    "Technische Mechanik II",
    "Physikalische Grundlagen der Werkstoffkunde",
    "Gefüge- und Konstitutionslehre",
    "Mechanische Werkstoffprüfung",
    "Metallische Werkstoffe und Schmelzmetallurgie",
    "Formgebungs- und Umformtechnik",
    "Nichtmetallisch-anorganische Werkstoffe und Glas",
    "Halbleitermaterialien und Solarwafer",
    "Korrosion und Schichttechnik",
    "Recycling und Kreislaufmetallurgie"
  ],
  "specTitles": [
    "Laborpraktikum Schmelze & Guss Freiberg",
    "Werkstoffanalytisches Projekt",
    "Bachelorarbeit TU Bergakademie Freiberg"
  ],
  "cat": {
    "slug": "tu-freiberg-werkstoffwissenschaft-werkstofftechnologie-bsc",
    "shortLabel": "TU Freiberg • B.Sc. Werkstoffwissenschaft",
    "universityShort": "TU Freiberg",
    "degreeShort": "B.Sc. Werkstoffwiss.",
    "badge": "Montan-Pionier 1765 • 180 ECTS",
    "city": "Freiberg",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-freiberg"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Älteste Montanuni der Welt (1765), Schmelzmetallurgie, Gießereitechnik & Halbleitermaterialien",
    "highlightsTr": "Dünyanın En Eski Madencilik Üniversitesi (1765), Metalurji ve Döküm Teknolojisi",
    "highlightsEn": "World Oldest Mining/Metallurgy University (1765), Smelting & Foundry Tech"
  }
});

export const TU_CLAUSTHAL_VERFAHRENSTECHNIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_CLAUSTHAL_VERFAHRENSTECHNIK_BSC",
  "prefix": "TUC-VT",
  "university": "TU Clausthal",
  "faculty": "Fakultät für Energie- und Wirtschaftswissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUClausthal_BSc_Verfahrenstechnik.pdf",
  "highlights": [
    "Harzer Rohstofftradition",
    "Batterie-Recycling (Cutec)",
    "Kreislaufprozesse"
  ],
  "careers": [
    {
      "title": "Ingenieur für Batterie-Recycling & Hydrometallurgie",
      "desc": "Rückgewinnung von Lithium, Kobalt und Nickel aus Altbatterien.",
      "sal": "54.000 € – 73.000 €",
      "skills": [
        "Hydrometallurgie",
        "Batterierecycling",
        "Laugung",
        "Prozessauslegung"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Ingenieure (Clausthal)",
    "Allgemeine Chemie und Stöchiometrie",
    "Technische Mechanik I",
    "Mathematik II für Ingenieure",
    "Organische Chemie",
    "Technische Thermodynamik I",
    "Physikalische Chemie",
    "Technische Thermodynamik II",
    "Fluidmechanik",
    "Mechanische Aufbereitung und Recycling",
    "Thermische Trennverfahren",
    "Chemische Reaktionstechnik",
    "Hydrometallurgie und Extraktion",
    "Prozessmesstechnik und Automation",
    "Sicherheit und Anlagentechnik"
  ],
  "specTitles": [
    "Technikumspraktikum Aufbereitung & Recycling (Cutec)",
    "Prozesssimulationspraktikum",
    "Bachelorarbeit TU Clausthal Verfahrenstechnik"
  ],
  "cat": {
    "slug": "tu-clausthal-verfahrenstechnik-bsc",
    "shortLabel": "TU Clausthal • B.Sc. Verfahrenstechnik",
    "universityShort": "TU Clausthal",
    "degreeShort": "B.Sc. Verfahrenstechnik",
    "badge": "Batterie-Recycling Hub • 180 ECTS",
    "city": "Clausthal-Zellerfeld",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-clausthal"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Cutec-Forschungszentrum, Batterie-Recycling, Hydrometallurgie & mechanische Aufbereitung",
    "highlightsTr": "Cutec Araştırma Merkezi, Batarya Geri Dönüşümü ve Hidrometalurji",
    "highlightsEn": "Cutec Research Center, Battery Recycling, Hydrometallurgy & Separation"
  }
});

export const TU_WIEN_VERFAHRENSTECHNIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_WIEN_VERFAHRENSTECHNIK_BSC",
  "prefix": "TUW-VT",
  "university": "TU Wien",
  "faculty": "Fakultät für Technische Chemie",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUWien_BSc_Verfahrenstechnik.pdf",
  "highlights": [
    "STEOP Phase",
    "Synthesegas & Wirbelschicht (Hofbauer-Verfahren)",
    "Bioökonomie"
  ],
  "careers": [
    {
      "title": "Verfahrensingenieur Wirbelschicht- & Gastechnik",
      "desc": "Auslegung thermochemischer Biomassevergasungsanlagen und Syntheseanlagen.",
      "sal": "51.000 € – 69.000 €",
      "skills": [
        "Wirbelschicht",
        "Vergasung",
        "Thermodynamik",
        "Bioenergy"
      ]
    }
  ],
  "coreTitles": [
    "STEOP: Mathematik 1 für Verfahrenstechniker",
    "STEOP: Allgemeine Chemie",
    "Mechanik 1",
    "Mathematik 2 für Verfahrenstechniker",
    "Organische Chemie",
    "Thermodynamik 1 (TU Wien)",
    "Physikalische Chemie",
    "Thermodynamik 2 (Mehrphasensysteme)",
    "Strömungsmechanik",
    "Thermische Verfahrenstechnik (Destillation & Rektifikation)",
    "Mechanische Verfahrenstechnik und Wirbelschichten",
    "Chemische Reaktionstechnik",
    "Biochemie und Biotechnologie",
    "Mess- und Regelungstechnik",
    "Apparatebau und Sicherheit"
  ],
  "specTitles": [
    "Verfahrenstechnisches Laborpraktikum Getreidemarkt",
    "Prozesssimulation und Modellierung",
    "Bachelorarbeit TU Wien Verfahrenstechnik"
  ],
  "cat": {
    "slug": "tu-wien-verfahrenstechnik-bsc",
    "shortLabel": "TU Wien • BSc Verfahrenstechnik",
    "universityShort": "TU Wien",
    "degreeShort": "BSc Verfahrenstechnik",
    "badge": "STEOP • Wirbelschicht Hub • 180 ECTS",
    "city": "Wien",
    "country": "AT",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-wien-maschinenbau-informatik"
    ],
    "degreeType": "BSc",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "STEOP Orientierung, Wiener Wirbelschicht-Vergasung, Trenntechnik & Bioökonomie",
    "highlightsTr": "STEOP Eleme Aşaması, Viyana Akışkan Yataklı Gazlaştırma ve Proses Mühendisliği",
    "highlightsEn": "STEOP Orientation, Vienna Fluidized Bed Gasification, Separation Tech"
  }
});

export const TU_WIEN_VERFAHRENSTECHNIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_WIEN_VERFAHRENSTECHNIK_MSC",
  "prefix": "TUW-VT-MSC",
  "university": "TU Wien",
  "faculty": "Fakultät für Technische Chemie",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUWien_MSc_Verfahrenstechnik.pdf",
  "highlights": [
    "Wiener Spitzenmaster",
    "Thermochemische Konversion",
    "Klimaneutrale Synthesen"
  ],
  "careers": [
    {
      "title": "Senior Gasification & Synfuel Engineer",
      "desc": "Entwicklung von Fischer-Tropsch-Synthesen für nachhaltige Flugkraftstoffe (e-SAF).",
      "sal": "63.000 € – 85.000 €",
      "skills": [
        "e-SAF",
        "Fischer-Tropsch",
        "Wirbelschicht",
        "Scale-up"
      ]
    }
  ],
  "coreTitles": [
    "Fortgeschrittene Thermodynamik und Kinetik",
    "Wirbelschichttechnik und Zweibett-Vergasung",
    "e-Fuels und synthetische Kraftstoffe (SAF)",
    "Industrielle Kristallisation und Trennprozesse",
    "CFD-Modellierung reaktiver Strömungen",
    "Kreislaufwirtschaft und CO2-Recycling"
  ],
  "specTitles": [
    "Großes Forschungsprojekt Campus Getreidemarkt",
    "Seminar Zukunftsfähige Energiesysteme",
    "Diplomarbeit TU Wien Verfahrenstechnik"
  ],
  "cat": {
    "slug": "tu-wien-verfahrenstechnik-msc",
    "shortLabel": "TU Wien • MSc Verfahrenstechnik",
    "universityShort": "TU Wien",
    "degreeShort": "MSc Verfahrenstechnik",
    "badge": "TU Wien Master • 120 ECTS",
    "city": "Wien",
    "country": "AT",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-wien-maschinenbau-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Zweibett-Wirbelschicht, e-SAF Sustainable Aviation Fuels & CFD-Simulation",
    "highlightsTr": "İki Yataklı Akışkan Yatak, Sürdürülebilir Havacılık Yakıtları (e-SAF)",
    "highlightsEn": "Dual Fluidized Bed Tech, e-SAF Aviation Fuels & Reactive CFD"
  }
});

export const TU_GRAZ_VERFAHRENSTECHNIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_GRAZ_VERFAHRENSTECHNIK_BSC",
  "prefix": "TUG-VT",
  "university": "TU Graz",
  "faculty": "Fakultät für Technische Chemie, Verfahrenstechnik und Biotechnologie",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUGraz_BSc_Verfahrenstechnik.pdf",
  "highlights": [
    "Grazer Bioraffinerie-Schwerpunkt",
    "Papier- und Zellstofftechnik",
    "STEOP Phase"
  ],
  "careers": [
    {
      "title": "Bioraffinerie- & Prozessingenieur",
      "desc": "Umwandlung lignozellulosehaltiger Biomasse in biobasierte Chemikalien und Fasern.",
      "sal": "50.000 € – 68.000 €",
      "skills": [
        "Bioraffinerie",
        "Zellstofftechnik",
        "Bio-based Polymers",
        "Thermodynamik"
      ]
    }
  ],
  "coreTitles": [
    "STEOP: Höhere Mathematik 1 (TU Graz)",
    "STEOP: Allgemeine Chemie",
    "Mechanik 1",
    "Höhere Mathematik 2 (TU Graz)",
    "Organische Chemie",
    "Thermodynamik 1 (TU Graz)",
    "Physikalische Chemie",
    "Thermodynamik 2",
    "Strömungsmechanik",
    "Thermische Trennverfahren (Destillation & Extraktion)",
    "Partikel- und Schüttguttechnik",
    "Chemische Reaktionstechnik",
    "Bioprozess- und Zellstofftechnik",
    "Automatisierung verfahrenstechnischer Systeme",
    "Sicherheits- und Umwelttechnik"
  ],
  "specTitles": [
    "Laborpraktikum Bioraffinerie und Trenntechnik Graz",
    "Prozesssimulation mit CHEMCAD/Aspen",
    "Bachelorarbeit TU Graz Verfahrenstechnik"
  ],
  "cat": {
    "slug": "tu-graz-verfahrenstechnik-bsc",
    "shortLabel": "TU Graz • BSc Verfahrenstechnik",
    "universityShort": "TU Graz",
    "degreeShort": "BSc Verfahrenstechnik",
    "badge": "Bioraffinerie Hub • 180 ECTS",
    "city": "Graz",
    "country": "AT",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-graz-informatik"
    ],
    "degreeType": "BSc",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Grazer Bioraffinerie-Zentrum, Zellstoff- & Fasertechnik, Thermodynamik & STEOP",
    "highlightsTr": "Graz Biyorafineri Merkezi, Selüloz ve Lif Teknolojisi, Termodinamik",
    "highlightsEn": "Graz Biorefinery Center, Pulp & Fiber Tech, Thermodynamics & STEOP"
  }
});

export const MONTANUNI_LEOBEN_WERKSTOFF_BSC: CurriculumDataset = createProgramDataset({
  "constName": "MONTANUNI_LEOBEN_WERKSTOFF_BSC",
  "prefix": "MUL-WST",
  "university": "Montanuniversität Leoben",
  "faculty": "Department Werkstoffwissenschaft",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "MULeoben_BSc_Werkstoffwissenschaft.pdf",
  "highlights": [
    "Leobener Montantradition",
    "Metalle, Polymere, Keramik",
    "Erich-Schmid-Institut"
  ],
  "careers": [
    {
      "title": "Werkstoffingenieur Leoben",
      "desc": "Gefüge- und Schadensanalyse von Hochleistungswerkstoffen für Schiene, Luftfahrt und Tunnelbau.",
      "sal": "52.000 € – 70.000 €",
      "skills": [
        "Schadensanalyse",
        "Gefügeoptimierung",
        "Bruchmechanik",
        "Metallographie"
      ]
    }
  ],
  "coreTitles": [
    "STEOP: Höhere Mathematik 1",
    "STEOP: Physik I & Mechanik",
    "Allgemeine und Anorganische Chemie",
    "Höhere Mathematik 2",
    "Mechanik der Werkstoffe (Elastizität & Plastizität)",
    "Thermodynamik der Materialien",
    "Kristallographie und Beugungsmethoden",
    "Phasendiagramme und Phasenumwandlungen",
    "Mechanische Werkstoffprüfung und Härteprüfung",
    "Metallische Hochleistungswerkstoffe",
    "Polymerwerkstoffe und Kunststoffprüfung",
    "Struktur- und Funktionskeramik",
    "Elektronenmikroskopie und Gefügeanalyse",
    "Umform- und Wärmebehandlungstechnik",
    "Werkstoffrecycling und Nachhaltigkeit"
  ],
  "specTitles": [
    "Praktikum Materialcharakterisierung Leoben",
    "Projekt Schadensfallanalyse",
    "Bachelorarbeit Montanuni Leoben Werkstoffwissenschaft"
  ],
  "cat": {
    "slug": "montanuni-leoben-werkstoffwissenschaft-bsc",
    "shortLabel": "Montanuni Leoben • BSc Werkstoffwissenschaft",
    "universityShort": "Montanuni Leoben",
    "degreeShort": "BSc Werkstoffwissenschaft",
    "badge": "Leobener Tradition • 180 ECTS",
    "city": "Leoben",
    "country": "AT",
    "category": "maschinenbau",
    "seoSlugs": [
      "montanuni-leoben"
    ],
    "degreeType": "BSc",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Erich-Schmid-Institut, Montantradition, Schadensanalyse, Metalle, Keramik & Kunststoffe",
    "highlightsTr": "Leoben Madencilik Geleneği, Hasar Analizi, Metaller ve Seramikler",
    "highlightsEn": "Erich Schmid Institute, Failure Analysis, Metals, Ceramics & Polymers"
  }
});

export const ETH_MATERIALWISSENSCHAFT_BSC: CurriculumDataset = createProgramDataset({
  "constName": "ETH_MATERIALWISSENSCHAFT_BSC",
  "prefix": "ETH-MAT",
  "university": "ETH Zürich",
  "faculty": "Departement Materialwissenschaft (D-MATL)",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "ETHZuerich_BSc_Materialwissenschaft.pdf",
  "highlights": [
    "D-MATL Weltspitze",
    "Basisprüfung Block 1+2",
    "Quanten- & Nanomaterialien"
  ],
  "careers": [
    {
      "title": "Nanomaterials & Quantum Tech Scientist Zürich",
      "desc": "Synthese zweidimensionaler Werkstoffe (Graphen, MXene) und supraleitender Dünnschichten.",
      "sal": "95.000 CHF – 125.000 CHF",
      "skills": [
        "2D Materials",
        "Thin-Film Deposition",
        "AFM/STM",
        "Quantum Transport"
      ]
    }
  ],
  "coreTitles": [
    "Basisprüfung: Analysis I & II (D-MATL)",
    "Basisprüfung: Allgemeine Chemie und Physik",
    "Informatik und Programmieren für Materialwissenschaftler",
    "Lineare Algebra und Numerik",
    "Mechanik der Werkstoffe und Kontinuum",
    "Thermodynamik der Materialien",
    "Kristallographie und Beugungslehre",
    "Kinetik und Phasenumwandlungen",
    "Materialien der Elektronik und Photonik",
    "Metalle und Phasenlehre",
    "Polymere und Kolloidchemie",
    "Keramische Funktionswerkstoffe",
    "Biomaterialien und regenerative Medizin",
    "Charakterisierungsmethoden (TEM, AFM, Röntgen)",
    "Nachhaltige Materialien und Lebenszyklus"
  ],
  "specTitles": [
    "D-MATL Laborprojekt Nanomaterialien",
    "Computational Materials Science Lab ETH",
    "Bachelor-Arbeit ETH Materialwissenschaft"
  ],
  "cat": {
    "slug": "eth-materialwissenschaft-bsc",
    "shortLabel": "ETH Zürich • BSc Materialwissenschaft",
    "universityShort": "ETH Zürich",
    "degreeShort": "BSc Materialwissenschaft",
    "badge": "ETH D-MATL • 180 ECTS",
    "city": "Zürich",
    "country": "CH",
    "category": "maschinenbau",
    "seoSlugs": [
      "eth-zuerich-informatik"
    ],
    "degreeType": "BSc",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "ETH Basisprüfung, Global Top-Rank Materials, Nanomaterialien, 2D-Werkstoffe & D-MATL",
    "highlightsTr": "ETH Temel Eleme Sınavı, Dünya Zirvesi Malzeme Bilimi, 2D Malzemeler",
    "highlightsEn": "ETH Basisprüfung, Global Top-Rank Materials, 2D Materials & Nanotechnology"
  }
});

export const ETH_MATERIALWISSENSCHAFT_MSC: CurriculumDataset = createProgramDataset({
  "constName": "ETH_MATERIALWISSENSCHAFT_MSC",
  "prefix": "ETH-MAT-MSC",
  "university": "ETH Zürich",
  "faculty": "Departement Materialwissenschaft (D-MATL)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "ETHZuerich_MSc_Materials_Science.pdf",
  "highlights": [
    "D-MATL Master",
    "Supraleiter & Quantenmaterialien",
    "Advanced Functional Materials"
  ],
  "careers": [
    {
      "title": "Principal Materials Research Scientist",
      "desc": "Pionierarbeit an topologischen Isolatoren, Spintronik-Werkstoffen und Quantenpunkten.",
      "sal": "112.000 CHF – 150.000 CHF",
      "skills": [
        "Spintronics",
        "Quantum Materials",
        "MBE Epitaxy",
        "Synchrotron-Messungen"
      ]
    }
  ],
  "coreTitles": [
    "Quantum Physics of Functional Materials",
    "Advanced Characterization using Synchrotrons & Neutrons",
    "Micro- and Nanotechnology for Materials",
    "Polymer Physics and Soft Matter Dynamics",
    "Defects, Diffusion, and Solid-State Kinetics",
    "Computational Design of Materials via Machine Learning"
  ],
  "specTitles": [
    "D-MATL Independent Research Project",
    "Seminar on Cutting-Edge Materials",
    "Master Thesis ETH Materials Science"
  ],
  "cat": {
    "slug": "eth-materials-science-msc",
    "shortLabel": "ETH Zürich • MSc Materials Science",
    "universityShort": "ETH Zürich",
    "degreeShort": "MSc Materials Science",
    "badge": "ETH Weltspitze • 120 ECTS",
    "city": "Zürich",
    "country": "CH",
    "category": "maschinenbau",
    "seoSlugs": [
      "eth-zuerich-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Synchrotron- & Neutronenstrahlung, Spintronik, ML-Materialdesign & Quantenwerkstoffe",
    "highlightsTr": "Sinkrotron ve Nötron Işınımı, Spintronik, Makine Öğrenmesi ile Malzeme Tasarımı",
    "highlightsEn": "Synchrotron Analytics, Spintronics, Machine Learning Material Design"
  }
});

export const TH_KOELN_TECHNISCHE_CHEMIE_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TH_KOELN_TECHNISCHE_CHEMIE_BSC",
  "prefix": "THK-TC",
  "university": "TH Köln",
  "faculty": "Fakultät für Angewandte Naturwissenschaften (Campus Leverkusen)",
  "degree": "Bachelor of Science",
  "semesters": 7,
  "credits": 210,
  "fileName": "THKoeln_BSc_Technische_Chemie.pdf",
  "highlights": [
    "Chempark Leverkusen Campus",
    "Praxissemester im 5. Semester",
    "Industrieanbindung"
  ],
  "careers": [
    {
      "title": "Chemisch-Technischer Betriebsleiter",
      "desc": "Sicherstellung des kontinuierlichen Betriebs großtechnischer Polymerisationsreaktoren.",
      "sal": "53.000 € – 72.000 €",
      "skills": [
        "Chempark-Praxis",
        "Reaktionsführung",
        "GMP/SOP",
        "Analytik"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik 1 für Chemiker",
    "Allgemeine und Anorganische Chemie",
    "Physik für Naturwissenschaftler",
    "Mathematik 2 für Chemiker",
    "Organische Chemie 1",
    "Physikalische Chemie 1 (Thermodynamik)",
    "Instrumentelle Analytik (GC, HPLC, Spektroskopie)",
    "Organische Chemie 2 und Synthese",
    "Physikalische Chemie 2 (Kinetik & Grenzflächen)",
    "Technische Chemie 1 (Grundoperationen)",
    "Chemische Reaktionstechnik und Scale-up",
    "Industrielles Praxissemester im Chempark (30 ECTS)",
    "Polymerchemie und Kunststofftechnik",
    "Verfahrenstechnik und Apparatebau",
    "Arbeitssicherheit und Qualitätsmanagement (GMP)"
  ],
  "specTitles": [
    "Technikumsprojekt Chempark Leverkusen",
    "Spezielle Kapitel der Technischen Chemie",
    "Bachelor-Thesis Technische Chemie TH Köln"
  ],
  "cat": {
    "slug": "th-koeln-technische-chemie-bsc",
    "shortLabel": "TH Köln • B.Sc. Technische Chemie",
    "universityShort": "TH Köln",
    "degreeShort": "B.Sc. Technische Chemie",
    "badge": "Chempark Leverkusen • 210 ECTS",
    "city": "Köln",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "th-koeln-informatik"
    ],
    "degreeType": "B.Sc.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Campus Leverkusen am Chempark, 30 ECTS Praxissemester bei Bayer/Covestro/Lanxess",
    "highlightsTr": "Chempark Leverkusen Kampüsü, 30 AKTS Kimya Sanayi Stajı",
    "highlightsEn": "Chempark Leverkusen Campus, 30 ECTS Industry Practice with Bayer/Covestro"
  }
});

export const HOCHSCHULE_MANNHEIM_VERFAHRENSTECHNIK_BENG: CurriculumDataset = createProgramDataset({
  "constName": "HOCHSCHULE_MANNHEIM_VERFAHRENSTECHNIK_BENG",
  "prefix": "HSMA-VT",
  "university": "Hochschule Mannheim",
  "faculty": "Fakultät für Verfahrens- und Chemietechnik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HSMannheim_BEng_Verfahrenstechnik.pdf",
  "highlights": [
    "Metropolregion Rhein-Neckar (BASF)",
    "Praxissemester im 5. Semester",
    "Starke Prozessindustrie"
  ],
  "careers": [
    {
      "title": "Produktionsingenieur chemische Großanlagen",
      "desc": "Prozessüberwachung und Optimierung in der chemischen Großproduktion Rhein-Neckar.",
      "sal": "54.000 € – 73.000 €",
      "skills": [
        "Prozessoptimierung",
        "Anlagenbetrieb",
        "DCS/Leitsysteme",
        "Sicherheitstechnik"
      ]
    }
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Allgemeine und Anorganische Chemie",
    "Technische Mechanik (Statik)",
    "Ingenieurmathematik II",
    "Organische Chemie",
    "Thermodynamik I",
    "Physikalische Chemie",
    "Thermodynamik II",
    "Strömungsmechanik",
    "Mechanische und Thermische Verfahrenstechnik",
    "Chemische Reaktionstechnik",
    "Industriepraxissemester (30 ECTS)",
    "Prozessmesstechnik und Leitsysteme",
    "Apparatebau und Anlagensicherheit",
    "Umwelt- und Kreislauftechnik"
  ],
  "specTitles": [
    "Technikumsprojekt Rhein-Neckar",
    "Prozesssimulation im Chemieanlagenbau",
    "Bachelor-Thesis HS Mannheim Verfahrenstechnik"
  ],
  "cat": {
    "slug": "hochschule-mannheim-verfahrenstechnik-beng",
    "shortLabel": "HS Mannheim • B.Eng. Verfahrenstechnik",
    "universityShort": "HS Mannheim",
    "degreeShort": "B.Eng. Verfahrenstechnik",
    "badge": "Rhein-Neckar BASF Hub • 210 ECTS",
    "city": "Mannheim",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "hs-mannheim"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Metropolregion Rhein-Neckar, BASF-Partnerschaft, 30 ECTS Industriepraxis",
    "highlightsTr": "Rhein-Neckar Kimya Bölgesi, BASF Ortaklığı, 30 AKTS Sanayi Stajı",
    "highlightsEn": "Rhine-Neckar Chemical Hub, BASF Ties, 30 ECTS Mandatory Internship"
  }
});

export const TU_DRESDEN_VERFAHRENSTECHNIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DRESDEN_VERFAHRENSTECHNIK_BSC",
  "prefix": "TUD-VT",
  "university": "TU Dresden",
  "faculty": "Fakultät Maschinenwesen - Institut für Verfahrenstechnik und Umwelttechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUDresden_BSc_Verfahrenstechnik.pdf",
  "highlights": [
    "Dresdner Verfahrenstradition",
    "Lebensmittel- & Holztechnik",
    "Bioökonomie"
  ],
  "careers": [
    {
      "title": "Verfahrensingenieur Lebensmittel- & Naturstofftechnik",
      "desc": "Entwicklung hygienischer Produktionsanlagen für die Lebensmittel- und Kosmetikindustrie.",
      "sal": "53.000 € – 71.000 €",
      "skills": [
        "Hygienic Design",
        "Lebensmittelverfahrenstechnik",
        "Extrusion",
        "Trocknung"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Verfahrenstechniker",
    "Allgemeine Chemie und Werkstoffe",
    "Statik starrer Körper",
    "Mathematik II für Verfahrenstechniker",
    "Organische Chemie und Naturstoffe",
    "Technische Thermodynamik I",
    "Physikalische Chemie",
    "Technische Thermodynamik II",
    "Strömungsmechanik",
    "Mechanische Verfahrenstechnik und Dispergierung",
    "Thermische Verfahrenstechnik und Trocknung",
    "Bio- und Naturstofftechnik",
    "Chemische Reaktionstechnik",
    "Mess- und Regelungstechnik",
    "Apparate- und Anlagengestaltung (Hygienic Design)"
  ],
  "specTitles": [
    "Laborpraktikum Naturstoff- und Lebensmitteltechnik",
    "Rechnergestützte Prozessanalyse",
    "Bachelorarbeit TU Dresden Verfahrenstechnik"
  ],
  "cat": {
    "slug": "tu-dresden-verfahrenstechnik-naturstofftechnik-bsc",
    "shortLabel": "TU Dresden • B.Sc. Verfahrenstechnik",
    "universityShort": "TU Dresden",
    "degreeShort": "B.Sc. Verfahrenstechnik",
    "badge": "Naturstofftechnik • 180 ECTS",
    "city": "Dresden",
    "country": "DE",
    "category": "maschinenbau",
    "seoSlugs": [
      "tu-dresden-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Naturstoff- und Lebensmitteltechnik, Hygienic Design, Trocknung & Thermodynamik",
    "highlightsTr": "Doğal Malzemeler ve Gıda Proses Teknolojisi, Hijyenik Tasarım",
    "highlightsEn": "Natural Materials & Food Process Eng., Hygienic Design & Drying"
  }
});
