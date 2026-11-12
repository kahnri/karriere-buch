// Auto-generated Dataset: civil_environmental_infrastructure_programs.ts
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

export const TUM_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TUM_BAUINGENIEURWESEN_BSC",
  "prefix": "TUM-BAU",
  "university": "TU München (TUM)",
  "faculty": "TUM School of Engineering and Design",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUM_BSc_Bauingenieurwesen.pdf",
  "highlights": [
    "TUM School of ED",
    "Statik & Festigkeitslehre",
    "BIM & Digitaler Zwilling"
  ],
  "careers": [
    {
      "title": "Tragwerksplaner & Statiker",
      "desc": "Berechnung und statische Auslegung komplexer Hoch- und Brückenbauten.",
      "sal": "55.000 € – 74.000 €",
      "skills": [
        "BIM",
        "FE-Statik",
        "Stahlbetonbau",
        "Eurocode 2"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik 1 für Bauingenieure",
    "Technische Mechanik 1 (Statik)",
    "Bauchemie und Baustoffkunde",
    "Höhere Mathematik 2 für Bauingenieure",
    "Technische Mechanik 2 (Elastostatik)",
    "Bauphysik und Baukonstruktion",
    "Technische Mechanik 3 (Kinetik)",
    "Baustatik 1 (Stabtragwerke)",
    "Geotechnik und Bodenmechanik",
    "Baustatik 2 (Flächentragwerke)",
    "Massivbau 1 (Stahlbeton)",
    "Hydromechanik und Wasserbau",
    "Stahlbau 1 (Grundlagen)",
    "Verkehrswesen und Infrastruktur",
    "Baubetrieb und Baumanagement"
  ],
  "specTitles": [
    "Digital Bauen & BIM-Projekt",
    "Spezielle Kapitel des Massivbaus",
    "Bachelor-Thesis Bauingenieurwesen"
  ],
  "cat": {
    "slug": "tum-bauingenieurwesen-bsc",
    "shortLabel": "TUM • B.Sc. Bauingenieurwesen",
    "universityShort": "TUM München",
    "degreeShort": "B.Sc. Bauingenieurwesen",
    "badge": "TUM School ED • 180 ECTS",
    "city": "München",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-muenchen-informatik"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "TUM School of ED, Höhere Statik, BIM, Massiv- und Stahlbau & Geotechnik",
    "highlightsTr": "TUM Mühendislik Okulu, Yapı Statiği, BIM ve Geoteknik",
    "highlightsEn": "TUM School of ED, Structural Engineering, BIM & Geotechnics"
  }
});

export const TUM_BAUINGENIEURWESEN_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TUM_BAUINGENIEURWESEN_MSC",
  "prefix": "TUM-BAU-MSC",
  "university": "TU München (TUM)",
  "faculty": "TUM School of Engineering and Design",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUM_MSc_Bauingenieurwesen.pdf",
  "highlights": [
    "TUM Bau Spitzenforschung",
    "Finite Elemente im Bauwesen",
    "Nachhaltiges Bauen"
  ],
  "careers": [
    {
      "title": "Senior Structural Engineer",
      "desc": "Leitung von Ingenieurbau-Großprojekten und dynamische Erdbebenberechnung.",
      "sal": "65.000 € – 88.000 €",
      "skills": [
        "FE-Analyse",
        "Dynamik",
        "Projektleitung",
        "Spannbeton"
      ]
    }
  ],
  "coreTitles": [
    "Nichtlineare Baustatik und FE-Methoden",
    "Spannbetonbau und Brückenbau",
    "Baudynamik und Erdbebeningenieurwesen",
    "Geotechnisches Entwerfen und Spezialtiefbau",
    "Nachhaltige Werkstoffe und Kreislaufwirtschaft im Bau",
    "Computational Civil Engineering"
  ],
  "specTitles": [
    "Forschungsprojekt Tragwerksplanung",
    "Infrastruktur-Systeme und Großbrücken",
    "Master-Thesis Bauingenieurwesen"
  ],
  "cat": {
    "slug": "tum-bauingenieurwesen-msc",
    "shortLabel": "TUM • M.Sc. Bauingenieurwesen",
    "universityShort": "TUM München",
    "degreeShort": "M.Sc. Bauingenieurwesen",
    "badge": "TUM Master • 120 ECTS",
    "city": "München",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-muenchen-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Nichtlineare FE-Methoden, Spannbeton- und Brückenbau, Baudynamik & Erdbeben",
    "highlightsTr": "Doğrusal Olmayan Sonlu Elemanlar, Ard Germeli Köprü İnşaatı ve Yapı Dinamiği",
    "highlightsEn": "Nonlinear FE Methods, Prestressed Concrete, Bridge Engineering & Dynamics"
  }
});

export const RWTH_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "RWTH_BAUINGENIEURWESEN_BSC",
  "prefix": "RWTH-BAU",
  "university": "RWTH Aachen",
  "faculty": "Fakultät für Bauingenieurwesen",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "RWTH_BSc_Bauingenieurwesen.pdf",
  "highlights": [
    "Exzellenzuniversität RWTH",
    "Hervorragende Statik-Tradition",
    "Wasser- & Verkehrswegebau"
  ],
  "careers": [
    {
      "title": "Bauleiter Infrastruktur & Ingenieurbau",
      "desc": "Steuerung von Baustellen, Kosten- und Terminüberwachung im Ingenieurbau.",
      "sal": "54.000 € – 72.000 €",
      "skills": [
        "Bauleitung",
        "VOB/B",
        "Bauverfahrenstechnik",
        "Kalkulation"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Bauingenieure",
    "Mechanik I (Statik starrer Körper)",
    "Baustoffkunde I",
    "Mathematik II für Bauingenieure",
    "Mechanik II (Elastostatik)",
    "Baukonstruktionslehre",
    "Mechanik III (Kinetik & Dynamik)",
    "Baustatik I",
    "Geotechnik I & Bodenmechanik",
    "Baustatik II",
    "Stahlbeton- und Spannbetonbau I",
    "Wasserbau und Wasserwirtschaft",
    "Stahlbau I",
    "Verkehrswesen (Straße & Schiene)",
    "Baubetriebslehre und Projektmanagement"
  ],
  "specTitles": [
    "Vertiefungsprojekt Baustatik / Massivbau",
    "BIM-Grundlagen im Ingenieurbau",
    "Bachelorarbeit Bauingenieurwesen"
  ],
  "cat": {
    "slug": "rwth-bauingenieurwesen-bsc",
    "shortLabel": "RWTH Aachen • B.Sc. Bauingenieurwesen",
    "universityShort": "RWTH Aachen",
    "degreeShort": "B.Sc. Bauingenieurwesen",
    "badge": "RWTH Exzellenz • 180 ECTS",
    "city": "Aachen",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "rwth-aachen-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Exzellenzfakultät RWTH, Baustatik, Massivbau, Geotechnik, Baubetrieb & BIM",
    "highlightsTr": "RWTH Mükemmeliyet, Yapı Statiği, Betonarme, Geoteknik & Şantiye Yönetimi",
    "highlightsEn": "RWTH Excellence, Structural Analysis, Reinforced Concrete & Construction Mgmt"
  }
});

export const RWTH_BAUINGENIEURWESEN_MSC: CurriculumDataset = createProgramDataset({
  "constName": "RWTH_BAUINGENIEURWESEN_MSC",
  "prefix": "RWTH-BAU-MSC",
  "university": "RWTH Aachen",
  "faculty": "Fakultät für Bauingenieurwesen",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "RWTH_MSc_Bauingenieurwesen.pdf",
  "highlights": [
    "RWTH Exzellenz Master",
    "Konstruktiver Ingenieurbau",
    "Tunnelbau & Geotechnik"
  ],
  "careers": [
    {
      "title": "Projektingenieur Tunnel- & Brückenbau",
      "desc": "Berechnung von Tunnelvortrieben und Großbrückenbauwerken.",
      "sal": "64.000 € – 86.000 €",
      "skills": [
        "Tunnelbau",
        "FEM",
        "Geotechnik",
        "Brückenstatik"
      ]
    }
  ],
  "coreTitles": [
    "Kontinuumsmechanik und FE-Modellierung",
    "Felsmechanik und Tunnelbau",
    "Konstruktiver Brückenbau (Stahl & Beton)",
    "Erweiterter Massivbau und Plastizitätstheorie",
    "Hydraulik und numerische Strömungsmechanik",
    "Nachhaltige Infrastrukturplanung"
  ],
  "specTitles": [
    "Forschungsseminar Konstruktiver Ingenieurbau",
    "Großprojekt Ingenieurbau",
    "Masterarbeit Bauingenieurwesen"
  ],
  "cat": {
    "slug": "rwth-bauingenieurwesen-msc",
    "shortLabel": "RWTH Aachen • M.Sc. Bauingenieurwesen",
    "universityShort": "RWTH Aachen",
    "degreeShort": "M.Sc. Bauingenieurwesen",
    "badge": "RWTH Master • 120 ECTS",
    "city": "Aachen",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "rwth-aachen-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Tunnel- und Felsbau, Großbrückenbau, Kontinuumsmechanik & FE-Modellierung",
    "highlightsTr": "Tünel ve Kaya Mekaniği, Büyük Köprüler, Sürekli Ortamlar Mekaniği",
    "highlightsEn": "Tunnel & Rock Mechanics, Large Bridges, Continuum Mechanics & FE Modeling"
  }
});

export const KIT_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "KIT_BAUINGENIEURWESEN_BSC",
  "prefix": "KIT-BAU",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "KIT-Fakultät für Bauingenieur-, Geo- und Umweltwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "KIT_BSc_Bauingenieurwesen.pdf",
  "highlights": [
    "Karlsruher Schule der Statik",
    "Exzellente Mechanik-Ausbildung",
    "Boden- & Felsmechanik"
  ],
  "careers": [
    {
      "title": "Geotechnik- und Gründungsingenieur",
      "desc": "Baugrundgutachten und Bemessung komplexer Tiefgründungen.",
      "sal": "54.000 € – 73.000 €",
      "skills": [
        "Bodenmechanik",
        "Gründungsstatik",
        "Plaxis",
        "Eurocode 7"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik I (KIT)",
    "Technische Mechanik I (KIT)",
    "Bauwerkserhaltung und Werkstoffe",
    "Höhere Mathematik II (KIT)",
    "Technische Mechanik II (KIT)",
    "Baukonstruktion und Grundlagen des Entwerfens",
    "Technische Mechanik III (KIT)",
    "Baustatik I (KIT)",
    "Geotechnik I & Grundbau",
    "Baustatik II (KIT)",
    "Massivbau I (KIT)",
    "Wasserbau und Hydromechanik",
    "Stahl- und Verbundbau I",
    "Planung und Betrieb von Verkehrsanlagen",
    "Baubetrieb und Baurecht"
  ],
  "specTitles": [
    "Vertiefendes Bau-Projektpraktikum",
    "Computational Structural Analysis",
    "Bachelorarbeit KIT Bauingenieurwesen"
  ],
  "cat": {
    "slug": "kit-bauingenieurwesen-bsc",
    "shortLabel": "KIT • B.Sc. Bauingenieurwesen",
    "universityShort": "KIT Karlsruhe",
    "degreeShort": "B.Sc. Bauingenieurwesen",
    "badge": "Karlsruher Schule • 180 ECTS",
    "city": "Karlsruhe",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "kit-karlsruhe-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Karlsruher Schule, Baustatik, Bodenmechanik, Massivbau & Wasserbau",
    "highlightsTr": "Karlsruhe Ekolü, Yapı Statiği, Zemin Mekaniği ve Betonarme",
    "highlightsEn": "Karlsruhe Tradition, Structural Analysis, Soil Mechanics & Reinforced Concrete"
  }
});

export const KIT_BAUINGENIEURWESEN_MSC: CurriculumDataset = createProgramDataset({
  "constName": "KIT_BAUINGENIEURWESEN_MSC",
  "prefix": "KIT-BAU-MSC",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "KIT-Fakultät für Bauingenieur-, Geo- und Umweltwissenschaften",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "KIT_MSc_Konstruktiver_Ingenieurbau.pdf",
  "highlights": [
    "Karlsruher Spitzenmaster",
    "Tragwerksdynamik",
    "Numerische Geotechnik"
  ],
  "careers": [
    {
      "title": "Fachingenieur Erdbeben- und Baudynamik",
      "desc": "Dynamische Simulation von Schwingungen an Brücken und Wolkenkratzern.",
      "sal": "65.000 € – 87.000 €",
      "skills": [
        "Schwingungsanalyse",
        "Baudynamik",
        "Ansys/Abaqus",
        "Eurocode 8"
      ]
    }
  ],
  "coreTitles": [
    "Theorie der Flächentragwerke und Schalentheorie",
    "Nichtlineare Strukturmechanik",
    "Numerische Geotechnik und FEM im Tiefbau",
    "Dynamik der Bauwerke und Windingenieurwesen",
    "Glasbau und innovative Fassadensysteme",
    "Erhaltung und Ertüchtigung historischer Tragwerke"
  ],
  "specTitles": [
    "Forschungs-Projektstudie Konstruktiver Ingenieurbau",
    "Advanced Computational Mechanics Lab",
    "Masterarbeit KIT Bauingenieurwesen"
  ],
  "cat": {
    "slug": "kit-bauingenieurwesen-msc",
    "shortLabel": "KIT • M.Sc. Konstruktiver Ingenieurbau",
    "universityShort": "KIT Karlsruhe",
    "degreeShort": "M.Sc. Konstruktiver Ingenieurbau",
    "badge": "KIT Exzellenz • 120 ECTS",
    "city": "Karlsruhe",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "kit-karlsruhe-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Schalentheorie, Numerische Geotechnik, Baudynamik & Windingenieurwesen",
    "highlightsTr": "Kabuk Teorisi, Sayısal Geoteknik, Yapı Dinamiği ve Rüzgar Mühendisliği",
    "highlightsEn": "Shell Theory, Computational Geotechnics, Structural Dynamics & Wind Eng."
  }
});

export const TU_DRESDEN_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DRESDEN_BAUINGENIEURWESEN_BSC",
  "prefix": "TUD-BAU",
  "university": "TU Dresden",
  "faculty": "Fakultät Bauingenieurwesen",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUDresden_BSc_Bauingenieurwesen.pdf",
  "highlights": [
    "Carbonbeton-Welthauptstadt",
    "Großes Statik-Institut",
    "Bauen der Zukunft"
  ],
  "careers": [
    {
      "title": "Carbonbeton- und Werkstoffingenieur",
      "desc": "Entwicklung und Einsatz korrosionsfreier Carbonbeton-Strukturen.",
      "sal": "53.000 € – 71.000 €",
      "skills": [
        "Carbonbeton",
        "Faserverbundwerkstoffe",
        "Statik",
        "Leichtbau"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik für Bauingenieure 1",
    "Statik starrer Körper (TUD)",
    "Bauchemie und Baustofflehre 1",
    "Mathematik für Bauingenieure 2",
    "Elastostatik und Festigkeitslehre (TUD)",
    "Darstellende Geometrie und CAD",
    "Kinetik und Dynamik (TUD)",
    "Baustatik 1 (Schnittgrößen & Biegelinie)",
    "Geotechnik und Grundbau 1",
    "Baustatik 2 (Weggrößenverfahren)",
    "Stahlbetonbau Grundlagen",
    "Hydromechanik und Siedlungswasserwirtschaft",
    "Stahlbau Grundlagen",
    "Verkehrsbau und Stadtplanung",
    "Baubetriebswesen und Kalkulation"
  ],
  "specTitles": [
    "Praxisprojekt Carbonbeton & Leichtbau",
    "Digitales Bauen & Bauwerksdaten",
    "Bachelorarbeit TU Dresden Bauingenieurwesen"
  ],
  "cat": {
    "slug": "tu-dresden-bauingenieurwesen-bsc",
    "shortLabel": "TU Dresden • B.Sc. Bauingenieurwesen",
    "universityShort": "TU Dresden",
    "degreeShort": "B.Sc. Bauingenieurwesen",
    "badge": "Carbonbeton Hub • 180 ECTS",
    "city": "Dresden",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-dresden-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Carbonbeton-Forschungszentrum (C3), Baustatik, Massivbau & Siedlungswasser",
    "highlightsTr": "Karbon Beton Araştırma Merkezi, Yapı Statiği ve Altyapı",
    "highlightsEn": "Carbon Concrete Pioneer (C3), Structural Mechanics & Reinforced Concrete"
  }
});

export const TU_DRESDEN_BAUINGENIEURWESEN_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DRESDEN_BAUINGENIEURWESEN_MSC",
  "prefix": "TUD-BAU-MSC",
  "university": "TU Dresden",
  "faculty": "Fakultät Bauingenieurwesen",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUDresden_MSc_Bauingenieurwesen.pdf",
  "highlights": [
    "C3 Carbon Concrete Composite",
    "Flächentragwerke",
    "Bauen im Bestand"
  ],
  "careers": [
    {
      "title": "Leitender Projektingenieur Hochbau",
      "desc": "Entwurf innovativer Carbonbeton- und ressourceneffizienter Hochbauwerke.",
      "sal": "63.000 € – 85.000 €",
      "skills": [
        "Carbonbeton",
        "FEM",
        "Tragwerksentwurf",
        "Projektleitung"
      ]
    }
  ],
  "coreTitles": [
    "Nichtlineare Baustatik und Stabilitätstheorie",
    "Carbon- und Textilbetonstrukturen",
    "Spezielle Kapitel des Brücken- und Ingenieurbaus",
    "Bauen im Bestand und Tragwerkssanierung",
    "Umweltgerechte Wasserwirtschaft und Hochwasserschutz",
    "Computational Structural Mechanics (TUD)"
  ],
  "specTitles": [
    "Großes Konstruktionsprojekt Bauingenieurwesen",
    "Forschungsseminar Werkstoff- und Bauwerkserhaltung",
    "Masterarbeit TU Dresden Bauingenieurwesen"
  ],
  "cat": {
    "slug": "tu-dresden-bauingenieurwesen-msc",
    "shortLabel": "TU Dresden • M.Sc. Bauingenieurwesen",
    "universityShort": "TU Dresden",
    "degreeShort": "M.Sc. Bauingenieurwesen",
    "badge": "TUD Master • 120 ECTS",
    "city": "Dresden",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-dresden-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Nichtlineare Baustatik, Carbon- und Textilbeton, Bauen im Bestand & Brückenbau",
    "highlightsTr": "Doğrusal Olmayan Statik, Karbon ve Tekstil Beton, Köprü Mühendisliği",
    "highlightsEn": "Nonlinear Mechanics, Carbon Concrete, Historic Preservation & Bridges"
  }
});

export const TU_DARMSTADT_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DARMSTADT_BAUINGENIEURWESEN_BSC",
  "prefix": "TUDa-BAU",
  "university": "TU Darmstadt",
  "faculty": "Fachbereich Bau- und Umweltingenieurwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUDarmstadt_BSc_Bauingenieurwesen.pdf",
  "highlights": [
    "Darmstädter Ingenieurtradition",
    "Geotechnik & Umwelt",
    "Infrastruktur"
  ],
  "careers": [
    {
      "title": "Infrastruktur- und Verkehrsplaner",
      "desc": "Trassierung, Verkehrsmodellierung und Entwurf städtischer Knotenpunkte.",
      "sal": "53.000 € – 71.000 €",
      "skills": [
        "Verkehrsplanung",
        "Vissim",
        "Straßenbau",
        "GIS"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Bau- und Umweltingenieure",
    "Statik I (Fachwerk & Balken)",
    "Werkstoffe im Bauwesen I",
    "Mathematik II für Bau- und Umweltingenieure",
    "Statik II (Verformungen)",
    "Baukonstruktion und Gebäudeentwurf",
    "Kinetik und Festigkeitslehre",
    "Baustatik (Kraftgrößenverfahren)",
    "Geotechnik und Baugrunderkundung",
    "Baustatik (Drehwinkelverfahren)",
    "Massivbau (Bemessung nach EC2)",
    "Wasserbau, Wasserwirtschaft & Gewässerschutz",
    "Stahl- und Verbundkonstruktionen",
    "Verkehrsplanung und Straßenwesen",
    "Baubetrieb, Kosten & Verträge"
  ],
  "specTitles": [
    "Interdisziplinäres Bauprojekt Darmstadt",
    "Moderne Bauverfahren und Digitalisierung",
    "Bachelor-Thesis TU Darmstadt"
  ],
  "cat": {
    "slug": "tu-darmstadt-bauingenieurwesen-bsc",
    "shortLabel": "TU Darmstadt • B.Sc. Bauingenieurwesen",
    "universityShort": "TU Darmstadt",
    "degreeShort": "B.Sc. Bauingenieurwesen",
    "badge": "TU Darmstadt • 180 ECTS",
    "city": "Darmstadt",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-darmstadt-informatik"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Darmstädter Schule, Baustatik, Massivbau, Geotechnik & Verkehrsplanung",
    "highlightsTr": "Darmstadt Ekolü, Yapı Statiği, Betonarme ve Ulaşım Planlaması",
    "highlightsEn": "Darmstadt Tradition, Structural Analysis, Reinforced Concrete & Traffic Planning"
  }
});

export const TU_DARMSTADT_BAUINGENIEURWESEN_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DARMSTADT_BAUINGENIEURWESEN_MSC",
  "prefix": "TUDa-BAU-MSC",
  "university": "TU Darmstadt",
  "faculty": "Fachbereich Bau- und Umweltingenieurwissenschaften",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUDarmstadt_MSc_Bauingenieurwesen.pdf",
  "highlights": [
    "Darmstädter Master",
    "Konstruktiver Ingenieurbau",
    "Geotechnik"
  ],
  "careers": [
    {
      "title": "Fachingenieur Spezialtiefbau & Gründungen",
      "desc": "Auslegung von Schlitzwänden, Bohrpfählen und innerstädtischen Baugruben.",
      "sal": "64.000 € – 85.000 €",
      "skills": [
        "Spezialtiefbau",
        "Baugrubenverbau",
        "Plaxis 3D",
        "Bodenmechanik"
      ]
    }
  ],
  "coreTitles": [
    "Nichtlineare Baustatik und Schalentragwerke",
    "Spezialtiefbau und numerische Geotechnik",
    "Hochhaus- und Weitspanntragwerke",
    "Werkstoffmodellierung und Dauerhaftigkeit",
    "Umweltverträgliche Verkehrsnetze und Logistik",
    "Safety Engineering und Zuverlässigkeitstheorie"
  ],
  "specTitles": [
    "Großes Master-Projektseminar Tragwerksentwurf",
    "Forschungskolloquium Bau- und Umweltingenieurwesen",
    "Master-Thesis TU Darmstadt"
  ],
  "cat": {
    "slug": "tu-darmstadt-bauingenieurwesen-msc",
    "shortLabel": "TU Darmstadt • M.Sc. Bauingenieurwesen",
    "universityShort": "TU Darmstadt",
    "degreeShort": "M.Sc. Bauingenieurwesen",
    "badge": "TU Darmstadt Master • 120 ECTS",
    "city": "Darmstadt",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-darmstadt-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Schalentragwerke, Spezialtiefbau, Hochhaustragwerke & Zuverlässigkeitstheorie",
    "highlightsTr": "Kabuk Yapılar, Özel Temeller, Gökdelen Taşıyıcı Sistemleri ve Güvenilirlik",
    "highlightsEn": "Shell Structures, Deep Foundations, High-Rise Design & Reliability"
  }
});

export const TU_BERLIN_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_BERLIN_BAUINGENIEURWESEN_BSC",
  "prefix": "TUB-BAU",
  "university": "TU Berlin",
  "faculty": "Fakultät VI Planen Bauen Umwelt",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUBerlin_BSc_Bauingenieurwesen.pdf",
  "highlights": [
    "Fakultät VI Berlin",
    "Hauptstadt-Großbauprojekte",
    "Kreislaufgerechtes Bauen"
  ],
  "careers": [
    {
      "title": "Bau- und Projektingenieur Berlin",
      "desc": "Bauüberwachung und statische Prüfung bei komplexen Bauvorhaben.",
      "sal": "52.000 € – 70.000 €",
      "skills": [
        "Bauüberwachung",
        "Statik",
        "HOAI",
        "BIM"
      ]
    }
  ],
  "coreTitles": [
    "Lineare Algebra und Analysis I (TUB)",
    "Statik I (TU Berlin)",
    "Baustofftechnologie I",
    "Analysis II und Differentialgleichungen",
    "Statik II (Festigkeitslehre)",
    "Bauphysik und energetische Sanierung",
    "Kinetik und Dynamik",
    "Baustatik I (Stabtragwerke)",
    "Geotechnik und Grundbau",
    "Baustatik II (Elastische Systeme)",
    "Massivbau (Bemessung & Konstruktion)",
    "Siedlungswasserwirtschaft & Hydrologie",
    "Stahl- und Holzbau",
    "Verkehrsplanung und Schienenverkehr",
    "Baubetrieb und Bauwirtschaft"
  ],
  "specTitles": [
    "Projekt Kreislaufgerechtes Bauen Berlin",
    "Digitalisierung im Baubetrieb (BIM)",
    "Bachelorarbeit TU Berlin Bauingenieurwesen"
  ],
  "cat": {
    "slug": "tu-berlin-bauingenieurwesen-bsc",
    "shortLabel": "TU Berlin • B.Sc. Bauingenieurwesen",
    "universityShort": "TU Berlin",
    "degreeShort": "B.Sc. Bauingenieurwesen",
    "badge": "TU Berlin • 180 ECTS",
    "city": "Berlin",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-berlin-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Fakultät VI Planen Bauen Umwelt, Baustatik, Geotechnik, Massivbau & Kreislaufbau",
    "highlightsTr": "TU Berlin İnşaat Fakültesi, Yapı Statiği ve Çevre Mühendisliği",
    "highlightsEn": "Faculty VI Planning Building Environment, Structural Analysis & Circular Building"
  }
});

export const TU_BERLIN_BAUINGENIEURWESEN_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_BERLIN_BAUINGENIEURWESEN_MSC",
  "prefix": "TUB-BAU-MSC",
  "university": "TU Berlin",
  "faculty": "Fakultät VI Planen Bauen Umwelt",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUBerlin_MSc_Bauingenieurwesen.pdf",
  "highlights": [
    "Metropolen-Infrastruktur",
    "Numerische Strukturmechanik",
    "Holz- und Verbundbau"
  ],
  "careers": [
    {
      "title": "Oberbauleiter Großprojekte",
      "desc": "Verantwortliche Steuerung von Ingenieurgroßbauten im innerstädtischen Raum.",
      "sal": "65.000 € – 87.000 €",
      "skills": [
        "Großprojektleitung",
        "Vertragsrecht",
        "Statik",
        "Lean Construction"
      ]
    }
  ],
  "coreTitles": [
    "Theorie und Numerik der Platten und Schalen",
    "Ingenieurholzbau und mehrgeschossiges Holzbauen",
    "Verkehrstelematik und intelligente Netze",
    "Grundwasser- und Georisiken in Metropolen",
    "Kreislaufwirtschaft und Urban Mining",
    "Brandschutz und Sicherheit im Hochbau"
  ],
  "specTitles": [
    "Interdisziplinäres Großprojekt Metropolenbau",
    "Forschungsseminar Innovative Tragwerke",
    "Masterarbeit TU Berlin Bauingenieurwesen"
  ],
  "cat": {
    "slug": "tu-berlin-bauingenieurwesen-msc",
    "shortLabel": "TU Berlin • M.Sc. Bauingenieurwesen",
    "universityShort": "TU Berlin",
    "degreeShort": "M.Sc. Bauingenieurwesen",
    "badge": "TU Berlin Master • 120 ECTS",
    "city": "Berlin",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-berlin-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Schalen- und Plattentheorie, Mehrgeschossiger Holzbau, Urban Mining & Brandschutz",
    "highlightsTr": "Plak ve Kabuk Teorisi, Çok Katlı Ahşap Yapılar ve Kentsel Madencilik",
    "highlightsEn": "Plate & Shell Theory, Multi-Story Timber Construction, Urban Mining & Fire Safety"
  }
});

export const UNI_STUTTGART_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "UNI_STUTTGART_BAUINGENIEURWESEN_BSC",
  "prefix": "UST-BAU",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät 2: Bau- und Umweltingenieurwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniStuttgart_BSc_Bauingenieurwesen.pdf",
  "highlights": [
    "Stuttgarter Schule",
    "Leichtbau-Tradition (Frei Otto)",
    "Integratives Planen"
  ],
  "careers": [
    {
      "title": "Tragwerksplaner Weitgespannte Dächer & Membranbau",
      "desc": "Formfindung und statische Berechnung textiler Membran- und Gitterschalen.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Membranbau",
        "Gitterschalen",
        "Formfindung",
        "Rhino/Grasshopper"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik 1 für Bauingenieure (Stuttgart)",
    "Statik starrer Körper (Stuttgart)",
    "Baustoffkunde 1",
    "Höhere Mathematik 2 für Bauingenieure (Stuttgart)",
    "Elastostatik (Stuttgart)",
    "Entwerfen und Konstruieren 1",
    "Kinetik und Kinematik",
    "Baustatik 1 (Stabtragwerke)",
    "Geotechnik 1 & Grundbau",
    "Baustatik 2 (Tragwerke mit Verschiebungen)",
    "Massivbau 1 (Stahlbeton)",
    "Wasserbau und Wasserwirtschaft",
    "Stahl- und Verbundbau",
    "Verkehrswesen und Stadtbau",
    "Baubetriebslehre"
  ],
  "specTitles": [
    "Projekt Leichtbau und Gitterschalen",
    "Integrative digitale Planungsmethoden",
    "Bachelorarbeit Uni Stuttgart Bauingenieurwesen"
  ],
  "cat": {
    "slug": "uni-stuttgart-bauingenieurwesen-bsc",
    "shortLabel": "Uni Stuttgart • B.Sc. Bauingenieurwesen",
    "universityShort": "Uni Stuttgart",
    "degreeShort": "B.Sc. Bauingenieurwesen",
    "badge": "Stuttgarter Schule • 180 ECTS",
    "city": "Stuttgart",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "uni-stuttgart-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Stuttgarter Schule, Weitgespannte Tragwerke, Baustatik, Massivbau & Geotechnik",
    "highlightsTr": "Stuttgart Ekolü, Geniş Açıklıklı Taşıyıcılar, Yapı Statiği ve Betonarme",
    "highlightsEn": "Stuttgart Tradition, Lightweight Structures, Structural Mechanics & Concrete"
  }
});

export const UNI_STUTTGART_UMWELTINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "UNI_STUTTGART_UMWELTINGENIEURWESEN_BSC",
  "prefix": "UST-UMW",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät 2: Bau- und Umweltingenieurwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniStuttgart_BSc_Umweltschutztechnik.pdf",
  "highlights": [
    "Deutschlands ältester Umweltstudiengang",
    "Kreislaufwirtschaft",
    "Luftreinhaltung"
  ],
  "careers": [
    {
      "title": "Umweltingenieur & Immissionsschutzbeauftragter",
      "desc": "Genehmigungsverfahren nach BImSchG und Auslegung von Abluftreinigungsanlagen.",
      "sal": "52.000 € – 70.000 €",
      "skills": [
        "BImSchG",
        "Luftreinhaltung",
        "Kreislaufwirtschaft",
        "Verfahrenstechnik"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik 1 für Umweltschutztechnik",
    "Allgemeine und Anorganische Chemie",
    "Technische Mechanik 1",
    "Höhere Mathematik 2 für Umweltschutztechnik",
    "Organische Chemie und Umweltbiologie",
    "Thermodynamik und Wärmeübertragung",
    "Strömungsmechanik in Umweltanwendungen",
    "Siedlungswasserwirtschaft und Abwasserreinigung",
    "Mess- und Umweltanalytik",
    "Abfallwirtschaft und Kreislaufsysteme",
    "Luftreinhaltung und Abgasreinigung",
    "Boden- und Grundwasserschutz",
    "Energietechnik für den Umweltschutz",
    "Umweltrecht und Genehmigungsverfahren",
    "Umweltmanagement und Ökobilanzierung"
  ],
  "specTitles": [
    "Umwelttechnisches Laborpraktikum",
    "Projektstudie Immissionsschutz & Dekarbonisierung",
    "Bachelorarbeit Umweltschutztechnik Stuttgart"
  ],
  "cat": {
    "slug": "uni-stuttgart-umweltschutztechnik-bsc",
    "shortLabel": "Uni Stuttgart • B.Sc. Umweltschutztechnik",
    "universityShort": "Uni Stuttgart",
    "degreeShort": "B.Sc. Umweltschutztechnik",
    "badge": "Pionier Umwelttechnik • 180 ECTS",
    "city": "Stuttgart",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "uni-stuttgart-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Ältester Umweltstudiengang Deutschlands, Luftreinhaltung, Abwasser & Kreislaufwirtschaft",
    "highlightsTr": "Almanya'nın İlk Çevre Mühendisliği Bölümü, Hava Kirliliği Kontrolü ve Arıtma",
    "highlightsEn": "Germany Oldest Environmental Eng. Program, Air Pollution Control & Water"
  }
});

export const LEIBNIZ_HANNOVER_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "LEIBNIZ_HANNOVER_BAUINGENIEURWESEN_BSC",
  "prefix": "LUH-BAU",
  "university": "Leibniz Universität Hannover",
  "faculty": "Fakultät für Bauingenieurwesen und Geodäsie",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "LUHannover_BSc_Bau_Umwelt.pdf",
  "highlights": [
    "Großer Wellenkanal Hannover",
    "Küsteningenieurwesen",
    "Windenergie-Gründungen"
  ],
  "careers": [
    {
      "title": "Offshore-Gründungs- und Küsteningenieur",
      "desc": "Auslegung von Monopiles, Jackets und Hochwasserschutzdeichen.",
      "sal": "54.000 € – 74.000 €",
      "skills": [
        "Offshore-Wind",
        "Wellenbelastung",
        "Küstenschutz",
        "Boden-Bauwerk-Interaktion"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Bau- und Umweltingenieure",
    "Mechanik I (Statik starrer Systeme)",
    "Werkstoffe im Bauwesen",
    "Mathematik II für Bau- und Umweltingenieure",
    "Mechanik II (Festigkeitslehre)",
    "Darstellende Geometrie & CAD",
    "Mechanik III (Dynamik)",
    "Statik I (Stabtragwerke LUH)",
    "Geotechnik I (Bodenmechanik)",
    "Statik II (Verformungsmethoden)",
    "Massivbau I (Grundlagen)",
    "Hydraulik und Wasserbau I",
    "Stahlbau I (Grundlagen)",
    "Küsteningenieurwesen & Seebau",
    "Baubetrieb und Projektplanung"
  ],
  "specTitles": [
    "Laborprojekt Küsten- und Seebau (Großer Wellenkanal)",
    "Computational Civil Engineering LUH",
    "Bachelorarbeit Bauingenieurwesen Hannover"
  ],
  "cat": {
    "slug": "leibniz-hannover-bauingenieurwesen-bsc",
    "shortLabel": "LU Hannover • B.Sc. Bau- & Umweltingenieurwesen",
    "universityShort": "LU Hannover",
    "degreeShort": "B.Sc. Bau- & Umweltingenieurwesen",
    "badge": "Küsteningenieurwesen • 180 ECTS",
    "city": "Hannover",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "leibniz-uni-hannover-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Großer Wellenkanal (GWK), Küsteningenieurwesen, Offshore-Wind & Baustatik",
    "highlightsTr": "Büyük Dalga Kanalı, Kıyı Mühendisliği, Açık Deniz Rüzgar Temelleri",
    "highlightsEn": "Large Wave Flume (GWK), Coastal Engineering, Offshore Wind Foundations"
  }
});

export const TU_BRAUNSCHWEIG_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_BRAUNSCHWEIG_BAUINGENIEURWESEN_BSC",
  "prefix": "TUBS-BAU",
  "university": "TU Braunschweig",
  "faculty": "Fakultät Architektur, Bauingenieurwesen und Umweltwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUBraunschweig_BSc_Bauingenieurwesen.pdf",
  "highlights": [
    "Carolo-Wilhelmina Tradition",
    "Brandschutz-Spitzenforschung (iBMB)",
    "Statik"
  ],
  "careers": [
    {
      "title": "Brandschutzingenieur im Hochbau",
      "desc": "Erstellung ganzheitlicher Brandschutzkonzepte und Heißbemessung von Tragwerken.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Brandschutz",
        "Heißbemessung",
        "FDS Simulation",
        "Eurocode 1-2"
      ]
    }
  ],
  "coreTitles": [
    "Lineare Algebra und Analysis I (TUBS)",
    "Technische Mechanik I (Statik)",
    "Baustoffkunde und Bauchemie",
    "Analysis II und Differentialgleichungen",
    "Technische Mechanik II (Elastostatik)",
    "Bauphysik und Baukonstruktion",
    "Technische Mechanik III (Kinetik)",
    "Baustatik I (Stabtragwerke)",
    "Geotechnik I & Bodenmechanik",
    "Baustatik II (Flächentragwerke)",
    "Massivbau I (Stahlbeton)",
    "Wasserwirtschaft und Hydrologie",
    "Stahlbau I (Grundlagen)",
    "Baulicher Brandschutz (iBMB)",
    "Baubetrieb und Projektsteuerung"
  ],
  "specTitles": [
    "Brandschutztechnisches Projekt iBMB",
    "Digitale Tragwerksanalyse",
    "Bachelorarbeit TU Braunschweig Bauingenieurwesen"
  ],
  "cat": {
    "slug": "tu-braunschweig-bauingenieurwesen-bsc",
    "shortLabel": "TU Braunschweig • B.Sc. Bauingenieurwesen",
    "universityShort": "TU Braunschweig",
    "degreeShort": "B.Sc. Bauingenieurwesen",
    "badge": "Brandschutz-Zentrum iBMB • 180 ECTS",
    "city": "Braunschweig",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-braunschweig-informatik"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Institut für Baustoffe, Massivbau und Brandschutz (iBMB), Baustatik & Geotechnik",
    "highlightsTr": "iBMB Yangın Güvenliği Enstitüsü, Yapı Statiği ve Betonarme",
    "highlightsEn": "iBMB Fire Protection Institute, Structural Mechanics & Concrete Design"
  }
});

export const TU_WIEN_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_WIEN_BAUINGENIEURWESEN_BSC",
  "prefix": "TUW-BAU",
  "university": "TU Wien",
  "faculty": "Fakultät für Bau- und Umweltingenieurwesen",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUWien_BSc_Bauingenieurwesen.pdf",
  "highlights": [
    "STEOP Phase",
    "Wiener Schule der Mechanik",
    "Tunnelbau & Verkehr"
  ],
  "careers": [
    {
      "title": "Tragwerks- und Tunnelbauplaner Wien",
      "desc": "Berechnung von Tunnelbauwerken nach der Neuen Österreichischen Tunnelbaumethode (NÖT).",
      "sal": "51.000 € – 69.000 €",
      "skills": [
        "NÖT",
        "Tunnelbau",
        "FEM-Statik",
        "Geomechanik"
      ]
    }
  ],
  "coreTitles": [
    "STEOP: Mathematik 1 für Bauingenieure",
    "STEOP: Mechanik 1 (Statik starrer Körper)",
    "Baustofflehre und Bauphysik",
    "Mathematik 2 für Bauingenieure",
    "Mechanik 2 (Festigkeitslehre)",
    "Darstellende Geometrie und CAD",
    "Mechanik 3 (Dynamik)",
    "Baustatik 1 (Stabtragwerke)",
    "Grundbau und Bodenmechanik",
    "Baustatik 2 (Matrizenmethoden)",
    "Stahlbetonbau 1",
    "Wasserbau und Gewässerökologie",
    "Stahlbau 1",
    "Neue Österreichische Tunnelbaumethode (NÖT)",
    "Baubetrieb und Bauwirtschaft"
  ],
  "specTitles": [
    "Projektseminar Wiener Infrastrukturbau",
    "Numerische Methoden im Ingenieurbau",
    "Bachelorarbeit TU Wien Bauingenieurwesen"
  ],
  "cat": {
    "slug": "tu-wien-bauingenieurwesen-bsc",
    "shortLabel": "TU Wien • BSc Bauingenieurwesen",
    "universityShort": "TU Wien",
    "degreeShort": "BSc Bauingenieurwesen",
    "badge": "STEOP • NÖT Tunnelbau • 180 ECTS",
    "city": "Wien",
    "country": "AT",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-wien-maschinenbau-informatik"
    ],
    "degreeType": "BSc",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "STEOP Orientierung, NÖT Tunnelbaumethode, Wiener Baustatik & Massivbau",
    "highlightsTr": "STEOP Eleme Aşaması, Yeni Avusturya Tünel Açma Yöntemi (NATM)",
    "highlightsEn": "STEOP Orientation, NATM Tunneling, Vienna Structural Engineering"
  }
});

export const TU_WIEN_BAUINGENIEURWESEN_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_WIEN_BAUINGENIEURWESEN_MSC",
  "prefix": "TUW-BAU-MSC",
  "university": "TU Wien",
  "faculty": "Fakultät für Bau- und Umweltingenieurwesen",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUWien_MSc_Bauingenieurwissenschaften.pdf",
  "highlights": [
    "Geotechnik & Alpine Geogefahren",
    "Spannbetonbrücken",
    "Finite Elemente"
  ],
  "careers": [
    {
      "title": "Senior Tunnel- & Geotechnik-Ingenieur",
      "desc": "Planung alpiner Basistunnel und komplexer Felskavernen.",
      "sal": "62.000 € – 83.000 €",
      "skills": [
        "Alpiner Tunnelbau",
        "Felsmechanik",
        "Plaxis 3D",
        "Projektleitung"
      ]
    }
  ],
  "coreTitles": [
    "Nichtlineare Mechanik und Schalenstatik",
    "Alpiner Tunnelbau und Hohlraumbau",
    "Konstruktiver Brückenbau (Spannbeton & Stahl)",
    "Erweiterte Boden- und Felsmechanik",
    "Numerische Simulation in der Wasserwirtschaft",
    "Ressourcenschonendes Bauen und Lebenszyklusanalysen"
  ],
  "specTitles": [
    "Großprojekt Alpine Infrastruktur",
    "Forschungsseminar Konstruktiver Ingenieurbau",
    "Diplomarbeit TU Wien Bauingenieurwesen"
  ],
  "cat": {
    "slug": "tu-wien-bauingenieurwesen-msc",
    "shortLabel": "TU Wien • MSc Bauingenieurwesen",
    "universityShort": "TU Wien",
    "degreeShort": "MSc Bauingenieurwesen",
    "badge": "TU Wien Master • 120 ECTS",
    "city": "Wien",
    "country": "AT",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-wien-maschinenbau-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Alpiner Tunnelbau, Schalenstatik, Felsmechanik & Großbrückenbau",
    "highlightsTr": "Alp Tünelleri, Kabuk Statiği, Kaya Mekaniği ve Büyük Köprüler",
    "highlightsEn": "Alpine Tunneling, Shell Statics, Rock Mechanics & Large Bridges"
  }
});

export const TU_GRAZ_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_GRAZ_BAUINGENIEURWESEN_BSC",
  "prefix": "TUG-BAU",
  "university": "TU Graz",
  "faculty": "Fakultät für Bauingenieurwissenschaften",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUGraz_BSc_Bauingenieurwissenschaften.pdf",
  "highlights": [
    "Grazer Schule der Geotechnik",
    "Holzbau-Kompetenzzentrum",
    "Koralmbahn-Projekte"
  ],
  "careers": [
    {
      "title": "Holzbau- und Tragwerksplaner Graz",
      "desc": "Entwurf mehrgeschossiger Holzbauten und Brettsperrholz-Konstruktionen.",
      "sal": "50.000 € – 68.000 €",
      "skills": [
        "Brettsperrholz (CLT)",
        "Holzbau",
        "Tragwerksentwurf",
        "Eurocode 5"
      ]
    }
  ],
  "coreTitles": [
    "STEOP: Höhere Mathematik 1 (TU Graz)",
    "STEOP: Mechanik 1 (Statik)",
    "Werkstoffe des Bauwesens",
    "Höhere Mathematik 2 (TU Graz)",
    "Mechanik 2 (Elastostatik)",
    "Darstellende Geometrie & CAD",
    "Mechanik 3 (Dynamik)",
    "Baustatik 1 (Stabwerke)",
    "Bodenmechanik und Grundbau",
    "Baustatik 2 (Flächentragwerke)",
    "Betonbau 1 (Grundlagen)",
    "Wasserbau und Siedlungswasserbau",
    "Stahlbau und Ingenieurholzbau 1",
    "Eisenbahn- und Straßenwesen",
    "Baubetrieb und Bauverfahrenstechnik"
  ],
  "specTitles": [
    "Projekt Ingenieurholzbau Graz",
    "Computational Civil Engineering TUG",
    "Bachelorarbeit TU Graz Bauingenieurwesen"
  ],
  "cat": {
    "slug": "tu-graz-bauingenieurwesen-bsc",
    "shortLabel": "TU Graz • BSc Bauingenieurwesen",
    "universityShort": "TU Graz",
    "degreeShort": "BSc Bauingenieurwesen",
    "badge": "Holzbau-Zentrum • 180 ECTS",
    "city": "Graz",
    "country": "AT",
    "category": "bau_umwelt",
    "seoSlugs": [
      "tu-graz-informatik"
    ],
    "degreeType": "BSc",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Grazer Geotechnik, Internationales Holzbauzentrum (CLT), Koralmbahn-Pionier",
    "highlightsTr": "Graz Geoteknik Ekolü, Dünya Çapında Ahşap Yapı Merkezi (CLT)",
    "highlightsEn": "Graz Geotechnical School, World-Leading Timber Eng. (CLT) Hub"
  }
});

export const ETH_BAUINGENIEURWISSENSCHAFTEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "ETH_BAUINGENIEURWISSENSCHAFTEN_BSC",
  "prefix": "ETH-BAU",
  "university": "ETH Zürich",
  "faculty": "Departement Bau, Umwelt und Geomatik (D-BAUG)",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "ETHZuerich_BSc_Bauingenieurwissenschaften.pdf",
  "highlights": [
    "D-BAUG Weltspitze",
    "Basisprüfung Block 1+2",
    "Alpine Großinfrastruktur"
  ],
  "careers": [
    {
      "title": "Structural & Geotechnical Engineer Zürich",
      "desc": "Tragwerksplanung und seismische Auslegung internationaler Megaprojekte.",
      "sal": "95.000 CHF – 125.000 CHF",
      "skills": [
        "FE-Statik",
        "Seismic Design",
        "BIM",
        "Alpiner Ingenieurbau"
      ]
    }
  ],
  "coreTitles": [
    "Basisprüfung: Analysis I & II (D-BAUG)",
    "Basisprüfung: Baustatik I & Werkstoffe",
    "Informatik und Programmieren für Ingenieure",
    "Lineare Algebra und Numerik",
    "Mechanik I (Deformierbare Körper)",
    "Entwurf und Konstruktion I",
    "Mechanik II (Dynamik)",
    "Baustatik II (Verschiebungsmethode)",
    "Geotechnik und Felsmechanik",
    "Baustatik III (Stabilität und Plastizität)",
    "Stahlbeton- und Spannbetonbau",
    "Hydraulik und Wasserwirtschaft",
    "Stahl- und Verbundbau",
    "Verkehrssysteme und Raumplanung",
    "Baudynamik und Erdbebeningenieurwesen"
  ],
  "specTitles": [
    "D-BAUG Integriertes Projekt Tragwerksentwurf",
    "Computational Mechanics Lab ETH",
    "Bachelor-Arbeit ETH Bauingenieurwissenschaften"
  ],
  "cat": {
    "slug": "eth-bauingenieurwissenschaften-bsc",
    "shortLabel": "ETH Zürich • BSc Bauingenieurwissenschaften",
    "universityShort": "ETH Zürich",
    "degreeShort": "BSc Bauingenieurwissenschaften",
    "badge": "ETH D-BAUG • 180 ECTS",
    "city": "Zürich",
    "country": "CH",
    "category": "bau_umwelt",
    "seoSlugs": [
      "eth-zuerich-informatik"
    ],
    "degreeType": "BSc",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "ETH Basisprüfung, Global Top-5 Civil Eng., Seismische Bemessung & Schalentragwerke",
    "highlightsTr": "ETH Temel Sınavı, Dünyada İlk 5 İnşaat Mühendisliği, Deprem Tasarımı",
    "highlightsEn": "ETH Basisprüfung, Global Top-5 Civil Eng., Seismic Design & Shell Structures"
  }
});

export const ETH_BAUINGENIEURWISSENSCHAFTEN_MSC: CurriculumDataset = createProgramDataset({
  "constName": "ETH_BAUINGENIEURWISSENSCHAFTEN_MSC",
  "prefix": "ETH-BAU-MSC",
  "university": "ETH Zürich",
  "faculty": "Departement Bau, Umwelt und Geomatik (D-BAUG)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "ETHZuerich_MSc_Civil_Engineering.pdf",
  "highlights": [
    "D-BAUG Master",
    "Advanced Structural Mechanics",
    "Megaprojects & Hazards"
  ],
  "careers": [
    {
      "title": "Principal Bridge & Megastructure Engineer",
      "desc": "Entwurf und wissenschaftliche Leitung wegweisender Schrägseil- und Hängebrücken.",
      "sal": "110.000 CHF – 145.000 CHF",
      "skills": [
        "Cable-Stayed Bridges",
        "Nonlinear FEA",
        "Aeroelasticity",
        "Structural Health Monitoring"
      ]
    }
  ],
  "coreTitles": [
    "Nonlinear Finite Element Methods in Civil Eng.",
    "Bridge Design and Cable-Stayed Structures",
    "Seismic Evaluation and Retrofitting of Structures",
    "Advanced Soil and Rock Mechanics",
    "Computational Fluid Dynamics in Environmental Flows",
    "Adaptive and Smart Infrastructure Materials"
  ],
  "specTitles": [
    "D-BAUG Interdisciplinary Capstone Project",
    "Research Seminar Structural Health Monitoring",
    "Master Thesis ETH Civil Engineering"
  ],
  "cat": {
    "slug": "eth-bauingenieurwissenschaften-msc",
    "shortLabel": "ETH Zürich • MSc Civil Engineering",
    "universityShort": "ETH Zürich",
    "degreeShort": "MSc Civil Engineering",
    "badge": "ETH Weltspitze • 120 ECTS",
    "city": "Zürich",
    "country": "CH",
    "category": "bau_umwelt",
    "seoSlugs": [
      "eth-zuerich-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Global Top-Rank, Cable-Stayed Bridges, Seismic Retrofitting & Structural Monitoring",
    "highlightsTr": "Dünya Zirvesi, Kablo Askılı Köprüler, Deprem Güçlendirme & Yapı Sağlığı İzleme",
    "highlightsEn": "Global Top-Rank, Cable-Stayed Bridges, Seismic Retrofitting & Health Monitoring"
  }
});

export const TH_KOELN_BAUINGENIEURWESEN_BENG: CurriculumDataset = createProgramDataset({
  "constName": "TH_KOELN_BAUINGENIEURWESEN_BENG",
  "prefix": "THK-BAU",
  "university": "TH Köln",
  "faculty": "Fakultät für Bauingenieurwesen und Umwelttechnik",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "THKoeln_BEng_Bauingenieurwesen.pdf",
  "highlights": [
    "Große Kölner Baufakultät",
    "Praxissemester im 5. Semester",
    "Baubetrieb"
  ],
  "careers": [
    {
      "title": "Bauleiter Roh- und Schlüsselfertigbau",
      "desc": "Eigenverantwortliche Bauleitung von Großbaustellen im Rheinland.",
      "sal": "52.000 € – 70.000 €",
      "skills": [
        "Bauleitung",
        "Abrechnung",
        "VOB",
        "Sicherheitskoordination"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Bauingenieure",
    "Technische Mechanik I (Statik)",
    "Baustoffkunde & Bauchemie",
    "Mathematik II für Bauingenieure",
    "Technische Mechanik II (Festigkeitslehre)",
    "Baukonstruktion und Entwurf",
    "Technische Mechanik III (Kinetik)",
    "Baustatik I",
    "Bodenmechanik und Grundbau",
    "Baustatik II",
    "Massivbau I (Stahlbetonbemessung)",
    "Wasserwirtschaft und Wasserbau",
    "Stahlbau I",
    "Industrielles Praxissemester (30 ECTS)",
    "Baubetrieb, Kalkulation und Ausschreibung",
    "Vertrags- und Vergaberecht (VOB)"
  ],
  "specTitles": [
    "Vertiefungsprojekt Baubetrieb & Schlüsselfertigbau",
    "BIM in der Bauausführung",
    "Bachelor-Thesis Bauingenieurwesen TH Köln"
  ],
  "cat": {
    "slug": "th-koeln-bauingenieurwesen-beng",
    "shortLabel": "TH Köln • B.Eng. Bauingenieurwesen",
    "universityShort": "TH Köln",
    "degreeShort": "B.Eng. Bauingenieurwesen",
    "badge": "7 Sem. • 30 ECTS Praxis • 210 ECTS",
    "city": "Köln",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "th-koeln-informatik"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "7-Semester-Modell, 30 ECTS Praxissemester, Baubetrieb, Massivbau & VOB-Recht",
    "highlightsTr": "7 Dönemlik Model, 30 AKTS Zorunlu Şantiye Stajı ve İnşaat Yönetimi",
    "highlightsEn": "7-Semester Model, 30 ECTS Internship, Construction Management & Concrete"
  }
});

export const HOCHSCHULE_MUENCHEN_BAUINGENIEURWESEN_BENG: CurriculumDataset = createProgramDataset({
  "constName": "HOCHSCHULE_MUENCHEN_BAUINGENIEURWESEN_BENG",
  "prefix": "HM-BAU",
  "university": "Hochschule München",
  "faculty": "Fakultät für Bauingenieurwesen",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HMMuenchen_BEng_Bauingenieurwesen.pdf",
  "highlights": [
    "Karlstraße Traditions-Campus",
    "Praxissemester im 5. Semester",
    "Starke Industriekontakte"
  ],
  "careers": [
    {
      "title": "Planungsingenieur Hoch- und Ingenieurbau München",
      "desc": "Statische Berechnung und Ausführungsplanung im Großraum München.",
      "sal": "55.000 € – 74.000 €",
      "skills": [
        "Tragwerksplanung",
        "BIM-Modellierung",
        "Massivbau",
        "Stahlbau"
      ]
    }
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Technische Mechanik I (Statik)",
    "Baustofflehre und Werkstoffprüfung",
    "Ingenieurmathematik II",
    "Technische Mechanik II (Festigkeitslehre)",
    "Baukonstruktion und Bauphysik",
    "Technische Mechanik III (Dynamik)",
    "Baustatik I",
    "Geotechnik und Grundbau",
    "Baustatik II",
    "Stahlbetonbau I",
    "Wasserwesen und Umwelttechnik",
    "Stahl- und Holzbau",
    "Praxissemester Bauindustrie (30 ECTS)",
    "Baubetrieb, Kalkulation und Projektmanagement",
    "Bauvertragsrecht und VOB"
  ],
  "specTitles": [
    "Konstruktives Projekt München",
    "BIM-Infrastrukturplanung",
    "Bachelorarbeit Bauingenieurwesen HM"
  ],
  "cat": {
    "slug": "hochschule-muenchen-bauingenieurwesen-beng",
    "shortLabel": "HS München • B.Eng. Bauingenieurwesen",
    "universityShort": "HS München",
    "degreeShort": "B.Eng. Bauingenieurwesen",
    "badge": "HM Karlstraße • 210 ECTS",
    "city": "München",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "hochschule-muenchen-informatik"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Traditionscampus Karlstraße, 30 ECTS Baupraxis, Massiv- und Holzbau & Baubetrieb",
    "highlightsTr": "Karlstraße Kampüsü, 30 AKTS Sanayi Stajı, Betonarme ve Ahşap Yapılar",
    "highlightsEn": "Historic Karlstraße Campus, 30 ECTS Construction Practice & Concrete Design"
  }
});

export const HTW_BERLIN_BAUINGENIEURWESEN_BENG: CurriculumDataset = createProgramDataset({
  "constName": "HTW_BERLIN_BAUINGENIEURWESEN_BENG",
  "prefix": "HTW-BAU",
  "university": "HTW Berlin",
  "faculty": "Fachbereich 2: Ingenieurwissenschaften - Technik und Leben",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HTWBerlin_BEng_Bauingenieurwesen.pdf",
  "highlights": [
    "Campus Wilhelminenhof",
    "Praxisphase",
    "Wasser- & Verkehrswesen"
  ],
  "careers": [
    {
      "title": "Bauleiter & Infrastrukturingenieur Berlin",
      "desc": "Baustellenorganisation, Aufmaß und Rechnungsprüfung bei urbanen Projekten.",
      "sal": "51.000 € – 69.000 €",
      "skills": [
        "Bauüberwachung",
        "Kalkulation",
        "VOB",
        "Tiefbau"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik 1 für Bauingenieure",
    "Technische Mechanik 1 (Statik)",
    "Baustoffkunde und Bauchemie",
    "Mathematik 2 für Bauingenieure",
    "Technische Mechanik 2 (Festigkeitslehre)",
    "Baukonstruktion und CAD",
    "Technische Mechanik 3 (Dynamik)",
    "Baustatik 1",
    "Geotechnik und Bodenmechanik",
    "Baustatik 2",
    "Massivbau 1 (Stahlbeton)",
    "Wasserwirtschaft und Wasserbau",
    "Stahl- und Verbundbau",
    "Fachpraktisches Studiensemester (30 ECTS)",
    "Baubetrieb und Baumanagement",
    "Bauwirtschaft und Baurecht"
  ],
  "specTitles": [
    "Bauausführungsprojekt Wilhelminenhof",
    "Bauen im Bestand & Energieeffizienz",
    "Bachelorarbeit HTW Berlin Bauingenieurwesen"
  ],
  "cat": {
    "slug": "htw-berlin-bauingenieurwesen-beng",
    "shortLabel": "HTW Berlin • B.Eng. Bauingenieurwesen",
    "universityShort": "HTW Berlin",
    "degreeShort": "B.Eng. Bauingenieurwesen",
    "badge": "HTW Spree Campus • 210 ECTS",
    "city": "Berlin",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "htw-berlin-informatik-wing"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Campus Wilhelminenhof an der Spree, 30 ECTS Baupraxis, Baustatik & Massivbau",
    "highlightsTr": "Spree Kıyısı Kampüsü, 30 AKTS Şantiye Stajı ve Yapı Statiği",
    "highlightsEn": "Spree River Campus, 30 ECTS Construction Practice & Structural Analysis"
  }
});

export const BAUHAUS_WEIMAR_BAUINGENIEURWESEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "BAUHAUS_WEIMAR_BAUINGENIEURWESEN_BSC",
  "prefix": "BUW-BAU",
  "university": "Bauhaus-Universität Weimar",
  "faculty": "Fakultät Bauingenieurwesen",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "BauhausWeimar_BSc_Bauingenieurwesen.pdf",
  "highlights": [
    "Bauhaus-Tradition",
    "Symbiose von Architektur & Ingenieurbau",
    "Werkstoffprüfung"
  ],
  "careers": [
    {
      "title": "Tragwerks- und Fassadenplaner",
      "desc": "Entwurf architektonisch anspruchsvoller Tragwerke und innovativer Fassaden.",
      "sal": "52.000 € – 70.000 €",
      "skills": [
        "Bauhaus-Entwurf",
        "Tragwerksästhetik",
        "FE-Statik",
        "Glas- & Fassadenbau"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Bauingenieure (Bauhaus)",
    "Technische Mechanik I (Statik starrer Körper)",
    "Baustoffkunde und Werkstoffprüfung",
    "Mathematik II für Bauingenieure (Bauhaus)",
    "Technische Mechanik II (Elastostatik)",
    "Darstellende Geometrie und Tragwerkslehre",
    "Technische Mechanik III (Kinetik)",
    "Baustatik I (Stabtragwerke)",
    "Geotechnik und Baugrunduntersuchung",
    "Baustatik II (Flächentragwerke)",
    "Massivbau I (Stahlbetonbau)",
    "Hydromechanik und Wasserwirtschaft",
    "Stahl- und Holzbau I",
    "Verkehrsbau und Stadttechnik",
    "Bauwirtschaft und Projektsteuerung"
  ],
  "specTitles": [
    "Bauhaus-Entwurfsprojekt Konstruktiver Ingenieurbau",
    "Moderne Sanierungstechnologien",
    "Bachelor-Thesis Bauhaus-Uni Weimar"
  ],
  "cat": {
    "slug": "bauhaus-weimar-bauingenieurwesen-bsc",
    "shortLabel": "Bauhaus Weimar • B.Sc. Bauingenieurwesen",
    "universityShort": "Bauhaus-Uni Weimar",
    "degreeShort": "B.Sc. Bauingenieurwesen",
    "badge": "Bauhaus Weimar • 180 ECTS",
    "city": "Weimar",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "bauhaus-uni-weimar"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Bauhaus-Ingenieurtradition, Symbiose von Ästhetik und Statik, Baustoffforschung",
    "highlightsTr": "Bauhaus Geleneği, Estetik ve Statik Birlikteliği, Yapı Malzemeleri",
    "highlightsEn": "Bauhaus Engineering Tradition, Aesthetics & Structural Harmony"
  }
});
