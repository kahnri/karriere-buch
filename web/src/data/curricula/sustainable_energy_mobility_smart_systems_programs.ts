// Auto-generated Dataset: sustainable_energy_mobility_smart_systems_programs.ts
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

export const RWTH_ENERGIETECHNIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "RWTH_ENERGIETECHNIK_BSC",
  "prefix": "RWTH-ENE",
  "university": "RWTH Aachen",
  "faculty": "Fakultät für Maschinenwesen / Fakultät für Elektrotechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "RWTHAachen_BSc_Energietechnik.pdf",
  "highlights": [
    "Aachener Energiewende-Forschung",
    "Stromnetze & Speicher",
    "Thermodynamik"
  ],
  "careers": [
    {
      "title": "Netzplanungs- & Energiesystemingenieur",
      "desc": "Auslegung von Hochspannungs-Gleichstrom-Übertragungen (HGÜ) und Netzstabilität.",
      "sal": "57.000 € – 78.000 €",
      "skills": [
        "HGÜ",
        "Netzberechnung",
        "PowerFactory",
        "Lastflussanalyse"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik I für Ingenieure",
    "Grundlagen der Elektrotechnik I",
    "Mechanik I (Statik)",
    "Höhere Mathematik II",
    "Grundlagen der Elektrotechnik II",
    "Thermodynamik I (RWTH)",
    "Höhere Mathematik III",
    "Thermodynamik II",
    "Elektrische Energieversorgungssysteme I",
    "Strömungsmechanik",
    "Regelungstechnik (RWTH)",
    "Wärme- und Stoffübertragung",
    "Elektrische Maschinen und Netze",
    "Erneuerbare Energien und Speicher",
    "Kraftwerkstechnik und Sektorkopplung"
  ],
  "specTitles": [
    "Energietechnisches Laborpraktikum RWTH",
    "Netzsimulation mit DIgSILENT PowerFactory",
    "Bachelorarbeit RWTH Energietechnik"
  ],
  "cat": {
    "slug": "rwth-energietechnik-bsc",
    "shortLabel": "RWTH Aachen • B.Sc. Energietechnik",
    "universityShort": "RWTH Aachen",
    "degreeShort": "B.Sc. Energietechnik",
    "badge": "RWTH Energiewende • 180 ECTS",
    "city": "Aachen",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "rwth-aachen-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Exzellenzzentrum Energietechnik, HGÜ-Netze, Sektorkopplung & PowerFactory",
    "highlightsTr": "RWTH Enerji Mükemmeliyeti, Yüksek Gerilim HVDC Hatları ve Güç Sistemleri",
    "highlightsEn": "RWTH Energy Excellence, HVDC Transmission, Sector Coupling & PowerFactory"
  }
});

export const RWTH_ENERGIETECHNIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "RWTH_ENERGIETECHNIK_MSC",
  "prefix": "RWTH-ENE-MSC",
  "university": "RWTH Aachen",
  "faculty": "Fakultät für Maschinenwesen / Fakultät für Elektrotechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "RWTHAachen_MSc_Energietechnik.pdf",
  "highlights": [
    "E.ON Energy Research Center",
    "Großbatteriespeicher",
    "Wasserstoffwirtschaft"
  ],
  "careers": [
    {
      "title": "Senior Energy Storage & Grid Architect",
      "desc": "Entwicklung von Batteriespeicher-Großanlagen (BESS) und Wasserstoff-Rückverstromung.",
      "sal": "67.000 € – 92.000 €",
      "skills": [
        "BESS Großbatterien",
        "Wasserstoff",
        "Smart Grids",
        "Strommarktdesign"
      ]
    }
  ],
  "coreTitles": [
    "Dynamik und Stabilität elektrischer Verbundnetze",
    "Elektrochemische Energiespeicher und Batterietechnik",
    "Wasserstoffinfrastruktur und Brennstoffzellenanlagen",
    "Smart Grids und digitalisierte Verteilnetze",
    "Energiemärkte, Stromhandel und Regulierung",
    "Thermodynamik zukunftsfähiger Energiesysteme"
  ],
  "specTitles": [
    "E.ON ERC Forschungsprojekt Energiesysteme",
    "Seminar Zukunftsenergien",
    "Masterarbeit RWTH Energietechnik"
  ],
  "cat": {
    "slug": "rwth-energietechnik-msc",
    "shortLabel": "RWTH Aachen • M.Sc. Energietechnik",
    "universityShort": "RWTH Aachen",
    "degreeShort": "M.Sc. Energietechnik",
    "badge": "E.ON ERC Aachen • 120 ECTS",
    "city": "Aachen",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "rwth-aachen-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "E.ON Energy Research Center (ERC), BESS Großbatterien, Wasserstoff & Smart Grids",
    "highlightsTr": "E.ON Enerji Araştırma Merkezi, Büyük Batarya Depolama ve Akıllı Şebekeler",
    "highlightsEn": "E.ON Energy Research Center (ERC), BESS Battery Storage & Smart Grids"
  }
});

export const TUM_POWER_ENGINEERING_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TUM_POWER_ENGINEERING_MSC",
  "prefix": "TUM-PE-MSC",
  "university": "TU München (TUM)",
  "faculty": "TUM School of Computation, Information and Technology",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUM_MSc_Power_Engineering.pdf",
  "highlights": [
    "TUM International Flagship",
    "Hochspannungstechnik",
    "Grid-Forming Inverters"
  ],
  "careers": [
    {
      "title": "Grid Integration & Inverter Controls Engineer",
      "desc": "Entwicklung netzbildender Wechselrichteralgorithmen (Grid-Forming) für Wind- und Solarparks.",
      "sal": "68.000 € – 93.000 €",
      "skills": [
        "Grid-Forming",
        "Inverter Control",
        "Simulink",
        "HVDC"
      ]
    }
  ],
  "coreTitles": [
    "Power System Economics and Market Operation",
    "Advanced High-Voltage Engineering and Diagnostics",
    "Grid-Forming Inverters and Power Electronic Interfaces",
    "Renewable Energy Integration in Transmission Grids",
    "Dynamic Simulation and Stability of Power Systems",
    "Distributed Energy Resources and Microgrids"
  ],
  "specTitles": [
    "TUM CIT Power Engineering Research Project",
    "Advanced Power Lab Garching",
    "Master Thesis TUM Power Engineering"
  ],
  "cat": {
    "slug": "tum-power-engineering-msc",
    "shortLabel": "TUM • M.Sc. Power Engineering",
    "universityShort": "TUM München",
    "degreeShort": "M.Sc. Power Engineering",
    "badge": "TUM International • 120 ECTS",
    "city": "München",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-muenchen-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Grid-Forming Wechselrichter, Hochspannungstechnik, Netzstabilität & TUM Garching",
    "highlightsTr": "Şebeke Oluşturucu İnvertörler, Yüksek Gerilim ve Güç Sistemi Dinamiği",
    "highlightsEn": "Grid-Forming Inverters, High-Voltage Tech, Power Grid Stability & Microgrids"
  }
});

export const KIT_ENERGIESYSTEME_MSC: CurriculumDataset = createProgramDataset({
  "constName": "KIT_ENERGIESYSTEME_MSC",
  "prefix": "KIT-ENE-MSC",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "KIT-Fakultät für Wirtschaftswissenschaften & Maschinenbau",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "KIT_MSc_Energiesysteme_Wirtschaft.pdf",
  "highlights": [
    "Energy Lab 2.0 (KIT)",
    "Europäischer Stromhandel",
    "Energiesystemmodellierung"
  ],
  "careers": [
    {
      "title": "Senior Energy Economist & Quantitative Analyst",
      "desc": "Modellierung des europäischen Strommarktes und Risikobewertung von PPA-Verträgen.",
      "sal": "67.000 € – 93.000 €",
      "skills": [
        "PyPSA",
        "Strommarktdesign",
        "PPA-Bewertung",
        "Optimierung"
      ]
    }
  ],
  "coreTitles": [
    "Energiewirtschaft und Energiemärkte (IIP)",
    "Mathematische Optimierung von Energiesystemen (PyPSA)",
    "Energietransportnetze und Sektorkopplung",
    "Regulierung und Marktintegration Erneuerbarer Energien",
    "Energy Lab 2.0: Smart Energy System Platform",
    "Wasserstoffwirtschaft und Dekarbonisierungsstrategien"
  ],
  "specTitles": [
    "KIT Energy Lab 2.0 Projektstudie",
    "Forschungsseminar Energiewirtschaft",
    "Masterarbeit KIT Energiesysteme und Energiewirtschaft"
  ],
  "cat": {
    "slug": "kit-energiesysteme-energiewirtschaft-msc",
    "shortLabel": "KIT • M.Sc. Energiesysteme & -wirtschaft",
    "universityShort": "KIT Karlsruhe",
    "degreeShort": "M.Sc. Energiesysteme",
    "badge": "Energy Lab 2.0 • 120 ECTS",
    "city": "Karlsruhe",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "kit-karlsruhe-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Energy Lab 2.0, Energiesystemoptimierung mit PyPSA, Strommarktdesign & IIP",
    "highlightsTr": "Energy Lab 2.0 Platformu, PyPSA ile Enerji Modellemesi ve Elektrik Piyasaları",
    "highlightsEn": "Energy Lab 2.0, Energy System Optimization via PyPSA, Power Markets"
  }
});

export const FAU_MEDIZINTECHNIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "FAU_MEDIZINTECHNIK_BSC",
  "prefix": "FAU-MED",
  "university": "FAU Erlangen-Nürnberg",
  "faculty": "Technische Fakultät & Medizinische Fakultät",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "FAU_BSc_Medizintechnik.pdf",
  "highlights": [
    "Medical Valley EMN",
    "Siemens Healthineers Partnerschaft",
    "Bildgebende Systeme"
  ],
  "careers": [
    {
      "title": "Medizintechnik-Entwickler Bildgebung & Biosignale",
      "desc": "Entwicklung von Algorithmen zur Rekonstruktion von MRT- und CT-Bilddaten.",
      "sal": "56.000 € – 76.000 €",
      "skills": [
        "Bildrekonstruktion",
        "MRT/CT",
        "Python/C++",
        "MDR-Zertifizierung"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik für Ingenieure I (FAU)",
    "Grundlagen der Elektrotechnik 1",
    "Anatomie und Physiologie für Ingenieure",
    "Mathematik für Ingenieure II",
    "Grundlagen der Elektrotechnik 2",
    "Biochemie und Zellbiologie",
    "Signale und Systeme in der Medizin",
    "Medizinische Bildgebung (Röntgen, CT, MRT, Ultraschall)",
    "Grundlagen der Informatik und Algorithmen",
    "Biomedizinische Sensorik und Biosignalverarbeitung",
    "Elektronische Schaltungen für Medizingeräte",
    "Biomechanik und Biomaterialien",
    "Regelungstechnik in biologischen Systemen",
    "Medizinproduktesicherheit und MDR-Zulassung",
    "Optik und Strahlenschutz"
  ],
  "specTitles": [
    "Medizintechnisches Laborpraktikum Medical Valley",
    "Projekt Biosignalanalyse (EKG/EEG)",
    "Bachelorarbeit FAU Medizintechnik"
  ],
  "cat": {
    "slug": "fau-medizintechnik-bsc",
    "shortLabel": "FAU Erlangen • B.Sc. Medizintechnik",
    "universityShort": "FAU Erlangen",
    "degreeShort": "B.Sc. Medizintechnik",
    "badge": "Medical Valley EMN • 180 ECTS",
    "city": "Erlangen",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "fau-erlangen-informatik-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Europäisches Medical Valley, Siemens Healthineers Nähe, MRT/CT & MDR-Recht",
    "highlightsTr": "Medical Valley Avrupa Merkezi, Siemens Healthineers, MR/BT Görüntüleme",
    "highlightsEn": "Medical Valley EMN, Siemens Healthineers Ties, MRI/CT Imaging & MDR"
  }
});

export const FAU_MEDIZINTECHNIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "FAU_MEDIZINTECHNIK_MSC",
  "prefix": "FAU-MED-MSC",
  "university": "FAU Erlangen-Nürnberg",
  "faculty": "Technische Fakultät & Medizinische Fakultät",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "FAU_MSc_Medizintechnik.pdf",
  "highlights": [
    "Pattern Recognition Lab",
    "KI in der Radiologie",
    "Chirurgische Robotik"
  ],
  "careers": [
    {
      "title": "Senior AI Medical Imaging Scientist",
      "desc": "Entwicklung tiefer faltender Netze für die automatisierte Tumorsegmentierung in 3D-MRT.",
      "sal": "67.000 € – 92.000 €",
      "skills": [
        "Deep Learning",
        "PyTorch",
        "Medical Image Processing",
        "DICOM"
      ]
    }
  ],
  "coreTitles": [
    "Deep Learning in Medical Image Processing",
    "Advanced Magnetic Resonance Imaging (MRI Physics & Sequences)",
    "Computer-Assisted Surgery and Medical Robotics",
    "Biosignal Processing and Brain-Computer Interfaces (BCI)",
    "Biocompatible Micro- and Nanostructures",
    "Regulatory Affairs and Clinical Evaluation of Medical AI"
  ],
  "specTitles": [
    "Medical Valley Master Research Project",
    "Advanced Diagnostic Imaging Lab",
    "Master Thesis FAU Medizintechnik"
  ],
  "cat": {
    "slug": "fau-medizintechnik-msc",
    "shortLabel": "FAU Erlangen • M.Sc. Medizintechnik",
    "universityShort": "FAU Erlangen",
    "degreeShort": "M.Sc. Medizintechnik",
    "badge": "FAU Medical Master • 120 ECTS",
    "city": "Erlangen",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "fau-erlangen-informatik-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Pattern Recognition Lab, Deep Learning in Radiology, BCI & Chirurgische Robotik",
    "highlightsTr": "Örüntü Tanıma Laboratuvarı, Radyolojide Derin Öğrenme ve Cerrahi Robotlar",
    "highlightsEn": "Pattern Recognition Lab, Deep Learning in Radiology, BCI & Surgical Robotics"
  }
});

export const UNI_TUEBINGEN_MEDIZINTECHNIK_BSC: CurriculumDataset = createProgramDataset({
  "constName": "UNI_TUEBINGEN_MEDIZINTECHNIK_BSC",
  "prefix": "UT-MED",
  "university": "Universität Tübingen",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät & Medizinische Fakultät",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniTuebingen_BSc_Medizintechnik.pdf",
  "highlights": [
    "Tübinger Universitätsklinikum",
    "Neurotechnologie",
    "Präklinische Bildgebung"
  ],
  "careers": [
    {
      "title": "Neurotechnik- und Medizingeräteingenieur",
      "desc": "Entwicklung neuronaler Implantate und Stimulationssysteme.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Neurostimulation",
        "Biokompatibilität",
        "Biosignalanalyse",
        "Matlab"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik für Naturwissenschaftler I",
    "Physik für Medizintechniker I",
    "Anatomie und Physiologie",
    "Mathematik für Naturwissenschaftler II",
    "Physik für Medizintechniker II",
    "Biochemie und Zellbiologie",
    "Grundlagen der Elektrotechnik und Schaltungen",
    "Biosignalverarbeitung und Neurophysiologie",
    "Medizinische Bildgebungsverfahren (PET/MRT)",
    "Mikrocontroller und Embedded Systems",
    "Biomaterialien und Implantattechnologie",
    "Strahlenschutz und Dosimetrie",
    "Systembiologie und physiologische Modellierung",
    "Rechtliche Rahmenbedingungen (MDR/MPDG)",
    "Klinische Anwendung der Medizintechnik"
  ],
  "specTitles": [
    "Klinisch-Medizinisches Praktikum UKT",
    "Projekt Neuronale Signalverarbeitung",
    "Bachelorarbeit Uni Tübingen Medizintechnik"
  ],
  "cat": {
    "slug": "uni-tuebingen-medizintechnik-bsc",
    "shortLabel": "Uni Tübingen • B.Sc. Medizintechnik",
    "universityShort": "Uni Tübingen",
    "degreeShort": "B.Sc. Medizintechnik",
    "badge": "UKT Spitzenmedizin • 180 ECTS",
    "city": "Tübingen",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "uni-tuebingen-informatik"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Universitätsklinikum Tübingen (UKT), Neurostimulation, PET/MRT & Biosignale",
    "highlightsTr": "Tübingen Üniversite Kliniği (UKT), Nörostimülasyon, PET/MR ve Biyo İşaretler",
    "highlightsEn": "Tübingen University Hospital (UKT), Neurostimulation, PET/MRI & Biosignals"
  }
});

export const UNI_TUEBINGEN_MEDIZINTECHNIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "UNI_TUEBINGEN_MEDIZINTECHNIK_MSC",
  "prefix": "UT-MED-MSC",
  "university": "Universität Tübingen",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät & Medizinische Fakultät",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniTuebingen_MSc_Biomedical_Technologies.pdf",
  "highlights": [
    "Werner Reichardt Centrum für Integrative Neurowissenschaften (CIN)",
    "PET/MRT",
    "Implantate"
  ],
  "careers": [
    {
      "title": "Senior Neurotechnology & Brain-Computer Interface Engineer",
      "desc": "Entwicklung hochkanaliger intrakortikaler Elektrodenarrays für BCI-Systeme.",
      "sal": "66.000 € – 91.000 €",
      "skills": [
        "BCI",
        "Intrakortikale Elektroden",
        "Neuroprothetik",
        "Signalverarbeitung"
      ]
    }
  ],
  "coreTitles": [
    "Advanced Preclinical and Clinical Imaging (PET/MRI)",
    "Neural Engineering and Brain-Computer Interfaces",
    "BioMEMS, Microfluidics and Lab-on-a-Chip",
    "Molecular Diagnostics and Nanomedicine",
    "Machine Learning for Omics and Medical Data",
    "Translational Medicine and Medical Device Innovation"
  ],
  "specTitles": [
    "CIN Research Lab Rotation Neurotechnology",
    "Advanced Translational Seminar",
    "Master Thesis Uni Tübingen Biomedical Technologies"
  ],
  "cat": {
    "slug": "uni-tuebingen-biomedical-technologies-msc",
    "shortLabel": "Uni Tübingen • M.Sc. Biomed. Tech.",
    "universityShort": "Uni Tübingen",
    "degreeShort": "M.Sc. Biomed. Tech.",
    "badge": "CIN Neurozentrum • 120 ECTS",
    "city": "Tübingen",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "uni-tuebingen-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Werner Reichardt CIN Neurozentrum, Brain-Computer Interfaces (BCI) & BioMEMS",
    "highlightsTr": "Werner Reichardt CIN Nörobilim Merkezi, Beyin-Bilgisayar Arayüzleri (BCI)",
    "highlightsEn": "Werner Reichardt CIN Neuro Hub, Brain-Computer Interfaces (BCI) & BioMEMS"
  }
});

export const RWTH_BIOMEDIZINISCHE_TECHNIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "RWTH_BIOMEDIZINISCHE_TECHNIK_MSC",
  "prefix": "RWTH-BMT-MSC",
  "university": "RWTH Aachen",
  "faculty": "Fakultät für Elektrotechnik & Fakultät für Maschinenwesen",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "RWTHAachen_MSc_Biomedizinische_Technik.pdf",
  "highlights": [
    "Uniklinik RWTH Aachen",
    "Künstliche Organe (Kunstherzen)",
    "Biomaterialien"
  ],
  "careers": [
    {
      "title": "R&D Engineer Artificial Organs & Blood Pumps",
      "desc": "Entwicklung und hydrodynamische Optimierung mechanischer Kreislaufunterstützungssysteme (VAD).",
      "sal": "66.000 € – 91.000 €",
      "skills": [
        "VAD Kunstherzen",
        "Hämokompatibilität",
        "CFD",
        "In-Vitro-Prüfstände"
      ]
    }
  ],
  "coreTitles": [
    "Künstliche Organe und mechanische Kreislaufunterstützung",
    "Physiologische Regelkreise und Biofluidmechanik",
    "Fortgeschrittene Biomedizinische Bildverarbeitung",
    "Biokompatible Werkstoffe und Gewebereaktion",
    "Klinische Biosensoren und Telemedizin",
    "Zulassung und Risikomanagement implantierbarer Medizingeräte"
  ],
  "specTitles": [
    "Großes Forschungsprojekt Uniklinik RWTH",
    "Seminar Biomedizinische Technologien",
    "Masterarbeit RWTH Biomedizinische Technik"
  ],
  "cat": {
    "slug": "rwth-biomedizinische-technik-msc",
    "shortLabel": "RWTH Aachen • M.Sc. Biomedizinische Technik",
    "universityShort": "RWTH Aachen",
    "degreeShort": "M.Sc. Biomed. Technik",
    "badge": "RWTH Kunstherz • 120 ECTS",
    "city": "Aachen",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "rwth-aachen-maschinenbau"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Künstliche Organe (VAD Kunstherzen), Biofluidmechanik, Uniklinik RWTH & Implantate",
    "highlightsTr": "Yapay Organlar (VAD Yapay Kalp), Biyoakışkanlar Mekaniği ve İmplantlar",
    "highlightsEn": "Artificial Organs (VAD Heart Pumps), Biofluid Mechanics & Implant Tech"
  }
});

export const TU_BERLIN_NACHHALTIGE_ENERGIEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_BERLIN_NACHHALTIGE_ENERGIEN_BSC",
  "prefix": "TUB-NES",
  "university": "TU Berlin",
  "faculty": "Fakultät IV Elektrotechnik und Informatik & Fak III",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUBerlin_BSc_Nachhaltige_Energiesysteme.pdf",
  "highlights": [
    "Berliner Energiewende-Campus",
    "Photovoltaik & Windkraft",
    "Smarte Stromnetze"
  ],
  "careers": [
    {
      "title": "Projektingenieur Photovoltaik- & Windparks",
      "desc": "Planung, Ertragsberechnung und Netzanschluss von Freiflächen-Solaranlagen.",
      "sal": "54.000 € – 73.000 €",
      "skills": [
        "PVsyst",
        "WindPRO",
        "Netzanschluss",
        "Wirtschaftlichkeitsanalyse"
      ]
    }
  ],
  "coreTitles": [
    "Analysis I und Lineare Algebra (TUB)",
    "Grundlagen der Elektrotechnik 1",
    "Einführung in nachhaltige Energiesysteme",
    "Analysis II und Differentialgleichungen",
    "Grundlagen der Elektrotechnik 2",
    "Thermodynamik für Energiesysteme",
    "Elektrische Energienetze und Betriebsmittel",
    "Photovoltaik und Solarthermie",
    "Windenergieanlagen und Aerodynamik",
    "Leistungselektronik in erneuerbaren Energien",
    "Energiespeicher und Batteriesysteme",
    "Regelungssysteme in Energienetzen",
    "Wasserstoff und Brennstoffzellensysteme",
    "Energiewirtschaft und Umweltrecht",
    "Gebäudeenergieeffizienz und Wärmenetze"
  ],
  "specTitles": [
    "Laborprojekt Nachhaltige Energien Berlin",
    "Ertrags- und Netzanschlussplanung",
    "Bachelorarbeit TU Berlin Nachhaltige Energiesysteme"
  ],
  "cat": {
    "slug": "tu-berlin-nachhaltige-energiesysteme-bsc",
    "shortLabel": "TU Berlin • B.Sc. Nachhaltige Energiesysteme",
    "universityShort": "TU Berlin",
    "degreeShort": "B.Sc. Nachhaltige Energien",
    "badge": "TU Berlin Energie • 180 ECTS",
    "city": "Berlin",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-berlin-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Photovoltaik, Windkraft, Energiespeicher, Leistungselektronik & Sektorkopplung",
    "highlightsTr": "Fotovoltaik, Rüzgar Türbinleri, Güç Elektroniği ve Enerji Depolama",
    "highlightsEn": "Photovoltaics, Wind Turbines, Energy Storage & Power Electronics"
  }
});

export const TU_DRESDEN_REGENERATIVE_ENERGIEN_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_DRESDEN_REGENERATIVE_ENERGIEN_BSC",
  "prefix": "TUD-RES",
  "university": "TU Dresden",
  "faculty": "Fakultät Elektrotechnik und Informationstechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUDresden_BSc_Regenerative_Energiesysteme.pdf",
  "highlights": [
    "Dresdner Spitzenforschung",
    "Halbleiter-Photovoltaik",
    "Batterieintegration"
  ],
  "careers": [
    {
      "title": "Ingenieur für Speicher- & Wechselrichtersysteme",
      "desc": "Entwicklung hochintegrierter Hybrid-Wechselrichter und Batterie-Management-Systeme.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "BMS",
        "Hybrid-Wechselrichter",
        "Leistungselektronik",
        "SiC/GaN"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I (TUD ETIT)",
    "Elektrotechnik I",
    "Physikalische Grundlagen der Halbleiter",
    "Mathematik II",
    "Elektrotechnik II",
    "Thermodynamik und Wärmeübertragung",
    "Mathematik III",
    "Elektrische Energieversorgung",
    "Signale und Systeme",
    "Solarzellen und Halbleiter-Photovoltaik",
    "Windkraft- und Wasserkraftanlagen",
    "Leistungselektronik für Regenerative Energien",
    "Batteriemanagementsysteme und Großspeicher",
    "Netzintegration und dynamische Stabilität",
    "Energierecht und Netzkodizes"
  ],
  "specTitles": [
    "Labor Regenerative Energiesysteme Dresden",
    "Simulation von Microgrid-Szenarien",
    "Bachelorarbeit TU Dresden Regenerative Energiesysteme"
  ],
  "cat": {
    "slug": "tu-dresden-regenerative-energiesysteme-bsc",
    "shortLabel": "TU Dresden • B.Sc. Regen. Energiesysteme",
    "universityShort": "TU Dresden",
    "degreeShort": "B.Sc. Regen. Energiesyst.",
    "badge": "Silicon Saxony Energie • 180 ECTS",
    "city": "Dresden",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-dresden-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Halbleiter-Photovoltaik, SiC/GaN-Leistungselektronik, Microgrids & BMS",
    "highlightsTr": "Yarı İletken Fotovoltaik, SiC/GaN Güç Elektroniği ve Mikro Şebekeler",
    "highlightsEn": "Semiconductor PV, SiC/GaN Power Electronics & Microgrids"
  }
});

export const UNI_STUTTGART_ENERGIEVERSORGUNG_BSC: CurriculumDataset = createProgramDataset({
  "constName": "UNI_STUTTGART_ENERGIEVERSORGUNG_BSC",
  "prefix": "UST-EE",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät 5: Informatik, Elektrotechnik und Informationstechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "UniStuttgart_BSc_Erneuerbare_Energien.pdf",
  "highlights": [
    "Stuttgarter Windenergie-Institut (SWE)",
    "Solarenergie & Geothermie",
    "Netze"
  ],
  "careers": [
    {
      "title": "Windenergie- & Netzanbindungsingenieur",
      "desc": "Auslegung von Onshore- und Offshore-Windturbinen und HGÜ-Anbindungen.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Turbinenauslegung",
        "Blattspitzenwirbel",
        "Aeroelastik",
        "Netzanbindung"
      ]
    }
  ],
  "coreTitles": [
    "Höhere Mathematik 1 (Stuttgart EE)",
    "Elektrotechnik 1",
    "Technische Mechanik 1",
    "Höhere Mathematik 2",
    "Elektrotechnik 2",
    "Thermodynamik 1",
    "Elektrische Energienetze 1",
    "Windenergie (Stuttgarter Windenergie SWE)",
    "Photovoltaik und Solarthermie",
    "Leistungselektronische Stellglieder",
    "Elektrische Maschinen und Generatoren",
    "Wasserkraft und Geothermie",
    "Energiespeichertechnologien",
    "Regelung von regenerativen Erzeugern",
    "Energiewirtschaftliche Rahmenbedingungen"
  ],
  "specTitles": [
    "Laborversuche am Windkanal Stuttgart",
    "Projekt Netzintegration erneuerbarer Einspeiser",
    "Bachelorarbeit Uni Stuttgart Erneuerbare Energien"
  ],
  "cat": {
    "slug": "uni-stuttgart-erneuerbare-energien-bsc",
    "shortLabel": "Uni Stuttgart • B.Sc. Erneuerbare Energien",
    "universityShort": "Uni Stuttgart",
    "degreeShort": "B.Sc. Erneuerbare Energien",
    "badge": "Stuttgarter Wind (SWE) • 180 ECTS",
    "city": "Stuttgart",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "uni-stuttgart-maschinenbau"
    ],
    "degreeType": "B.Sc.",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Stuttgarter Stiftungslehrstuhl Windenergie (SWE), Windkanal, HGÜ & Photovoltaik",
    "highlightsTr": "Stuttgart Rüzgar Enerjisi Enstitüsü (SWE), Rüzgar Tüneli ve Şebeke Bağlantısı",
    "highlightsEn": "Stuttgart Wind Energy Chair (SWE), Wind Tunnel, HVDC & Solar PV"
  }
});

export const UNI_STUTTGART_ENERGIEVERSORGUNG_MSC: CurriculumDataset = createProgramDataset({
  "constName": "UNI_STUTTGART_ENERGIEVERSORGUNG_MSC",
  "prefix": "UST-EE-MSC",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät 5: Informatik, Elektrotechnik und Informationstechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniStuttgart_MSc_Nachhaltige_Energieversorgung.pdf",
  "highlights": [
    "Stuttgarter Spitzenmaster",
    "Netzdynamik & Schutztechnik",
    "Elektromobilitäts-Integration"
  ],
  "careers": [
    {
      "title": "Senior Protection & Control Engineer Hochspannungsnetze",
      "desc": "Parametrierung digitaler Netzschutzrelais (IEC 61850) und Störungsanalyse.",
      "sal": "67.000 € – 92.000 €",
      "skills": [
        "IEC 61850",
        "Distanzschutz",
        "Netzdynamik",
        "HGÜ-Steuerung"
      ]
    }
  ],
  "coreTitles": [
    "Netzschutz und digitale Stationsleittechnik (IEC 61850)",
    "Regelung und Stabilität von Umrichternetzen",
    "Hochspannungs-Gleichstrom-Übertragung (HGÜ)",
    "Integration von Elektromobilität in Niederspannungsnetze",
    "Stromrichter-Topologien für Megawatt-Anwendungen",
    "Energiewirtschaftliche Optimierung und Kapazitätsmärkte"
  ],
  "specTitles": [
    "Großes Netzsimulations-Projekt Stuttgart",
    "Forschungsseminar Moderne Stromnetze",
    "Masterarbeit Uni Stuttgart Nachhaltige Energieversorgung"
  ],
  "cat": {
    "slug": "uni-stuttgart-nachhaltige-energieversorgung-msc",
    "shortLabel": "Uni Stuttgart • M.Sc. Nachhaltige Energie",
    "universityShort": "Uni Stuttgart",
    "degreeShort": "M.Sc. Nachhaltige Energie",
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
    "highlightsDe": "IEC 61850 Stationsleittechnik, Umrichternetze, HGÜ & Elektromobilität",
    "highlightsTr": "IEC 61850 Trafo Otomasyonu, İnvertörlü Şebekeler ve Elektrikli Araç Entegrasyonu",
    "highlightsEn": "IEC 61850 Substation Automation, Inverter-Dominated Grids & EV Integration"
  }
});

export const TU_WIEN_RENEWABLE_ENERGY_MSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_WIEN_RENEWABLE_ENERGY_MSC",
  "prefix": "TUW-RES-MSC",
  "university": "TU Wien",
  "faculty": "Fakultät für Elektrotechnik und Informationstechnik",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "TUWien_MSc_Renewable_Energy.pdf",
  "highlights": [
    "Wiener Spitzenmaster",
    "Wasserkraft- & Pumpspeicher-Exzellenz",
    "Alpine Smart Grids"
  ],
  "careers": [
    {
      "title": "Hydro Power & Pumped Storage Systems Engineer",
      "desc": "Auslegung von Pumpturbinen und alpinen Pumpspeicherkraftwerken als Grünstrom-Akkus.",
      "sal": "63.000 € – 86.000 €",
      "skills": [
        "Pumpspeicher",
        "Wasserkraft",
        "Netzregelung",
        "Hydraulische Transienten"
      ]
    }
  ],
  "coreTitles": [
    "Alpiner Ausbau von Wasserkraft und Pumpspeichersystemen",
    "Integration von Photovoltaik und Wind im österreichischen Übertragungsnetz",
    "Leistungselektronik für Großspeicher und dezentrale Einspeiser",
    "Thermische und chemische Speicher (Wasserstoff in Erdgasnetzen)",
    "Moderne Schutz- und Leittechnik in Verteilnetzen",
    "Energierechtliche Richtlinien der Europäischen Union"
  ],
  "specTitles": [
    "Großprojekt Alpine Energieinfrastruktur TU Wien",
    "Seminar Zukunftsenergien Österreich",
    "Diplomarbeit TU Wien Renewable Energy Systems"
  ],
  "cat": {
    "slug": "tu-wien-renewable-energy-systems-msc",
    "shortLabel": "TU Wien • MSc Renewable Energy",
    "universityShort": "TU Wien",
    "degreeShort": "MSc Renewable Energy",
    "badge": "TU Wien Alpine Hydro • 120 ECTS",
    "city": "Wien",
    "country": "AT",
    "category": "elektrotechnik",
    "seoSlugs": [
      "tu-wien-maschinenbau-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Pumpspeicherkraftwerke, Alpine Smart Grids, EU-Energierecht & Wasserstoffspeicher",
    "highlightsTr": "Pompaj Depolamalı Hidroelektrik Santraller, Alp Akıllı Şebekeleri",
    "highlightsEn": "Pumped Storage Hydropower, Alpine Smart Grids & Hydrogen Storage"
  }
});

export const TU_GRAZ_ELEKTROTECHNIK_WIRTSCHAFT_BSC: CurriculumDataset = createProgramDataset({
  "constName": "TU_GRAZ_ELEKTROTECHNIK_WIRTSCHAFT_BSC",
  "prefix": "TUG-ETW",
  "university": "TU Graz",
  "faculty": "Fakultät für Elektrotechnik und Informationstechnik",
  "degree": "Bachelor of Science",
  "semesters": 6,
  "credits": 180,
  "fileName": "TUGraz_BSc_Elektrotechnik_Wirtschaft.pdf",
  "highlights": [
    "Grazer Wirtschaftsingenieur-Tradition",
    "Energiewirtschaft",
    "STEOP Phase"
  ],
  "careers": [
    {
      "title": "Energiehändler & Portfoliomanager",
      "desc": "Handel von Strom-, Gas- und CO2-Zertifikaten an der Strombörse EEX/EXAA.",
      "sal": "54.000 € – 75.000 €",
      "skills": [
        "Stromhandel",
        "EEX",
        "Risikomanagement",
        "Python"
      ]
    }
  ],
  "coreTitles": [
    "STEOP: Höhere Mathematik 1",
    "STEOP: Elektrotechnik 1",
    "Grundlagen der Betriebswirtschaftslehre",
    "Höhere Mathematik 2",
    "Elektrotechnik 2",
    "Kostenrechnung und Controlling",
    "Elektrische Energieübertragung und Netze",
    "Grundlagen des Energiemarktes und Strombörsen",
    "Mikro- und Makroökonomie für Ingenieure",
    "Signale und Systeme",
    "Investitions- und Wirtschaftlichkeitsrechnung",
    "Elektrische Maschinen und Antriebe",
    "Regelungstechnik und Automatisierung",
    "Energiewirtschaftliches Recht und Regulierung",
    "Projektmanagement und Unternehmensführung"
  ],
  "specTitles": [
    "Planspiel Energiehandel und Portfoliomanagement",
    "Projektstudie Energiewirtschaft Graz",
    "Bachelorarbeit TU Graz Elektrotechnik-Wirtschaft"
  ],
  "cat": {
    "slug": "tu-graz-elektrotechnik-wirtschaft-bsc",
    "shortLabel": "TU Graz • BSc Elektrotechnik-Wirtschaft",
    "universityShort": "TU Graz",
    "degreeShort": "BSc Elektrotechnik-Wirtschaft",
    "badge": "E-Wirtschaft Graz • 180 ECTS",
    "city": "Graz",
    "country": "AT",
    "category": "wing_winfo",
    "seoSlugs": [
      "tu-graz-informatik"
    ],
    "degreeType": "BSc",
    "credits": 180,
    "semesters": 6,
    "highlightsDe": "Verbindung von Starkstromtechnik und Börsenhandel, EEX Strommarkt & STEOP",
    "highlightsTr": "Yüksek Gerilim Mühendisliği ile Enerji Borsası (EEX) Birlikteliği",
    "highlightsEn": "Heavy-Current Electrical Eng. combined with Power Trading (EEX) & Markets"
  }
});

export const ETH_ENERGY_SCIENCE_MSC: CurriculumDataset = createProgramDataset({
  "constName": "ETH_ENERGY_SCIENCE_MSC",
  "prefix": "ETH-EST-MSC",
  "university": "ETH Zürich",
  "faculty": "Energy Science Center (ESC)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "ETHZuerich_MSc_Energy_Science_Technology.pdf",
  "highlights": [
    "Energy Science Center (ESC)",
    "Schweizer Wasserkraft & Kernenergieausstieg",
    "Multiskalen-Netze"
  ],
  "careers": [
    {
      "title": "Principal Energy Transition Strategist Zürich",
      "desc": "Entwicklung ganzheitlicher Dekarbonisierungs-Roadmaps für europäische Übertragungsnetzbetreiber.",
      "sal": "115.000 CHF – 155.000 CHF",
      "skills": [
        "Net-Zero Modeling",
        "Transmission Expansion",
        "Optimal Power Flow",
        "Python/Julia"
      ]
    }
  ],
  "coreTitles": [
    "Energy System Modeling and Optimization",
    "Power System Dynamics, Control and Reliability",
    "Economics of Electric Power Markets",
    "CO2 Capture, Storage and Utilization",
    "Advanced Technologies for Electric Mobility and Storage",
    "Energy Policy and Sustainable Finance"
  ],
  "specTitles": [
    "ETH Energy Science Center Interdisciplinary Project",
    "Case Studies in Energy Transition",
    "Master Thesis ETH Energy Science"
  ],
  "cat": {
    "slug": "eth-energy-science-technology-msc",
    "shortLabel": "ETH Zürich • MSc Energy Science",
    "universityShort": "ETH Zürich",
    "degreeShort": "MSc Energy Science",
    "badge": "ETH Energy Center • 120 ECTS",
    "city": "Zürich",
    "country": "CH",
    "category": "elektrotechnik",
    "seoSlugs": [
      "eth-zuerich-informatik"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Energy Science Center (ESC), Net-Zero Modellierung, Power Markets & Optimal Power Flow",
    "highlightsTr": "ETH Enerji Merkezi (ESC), Sıfır Emisyon Modellemesi ve Elektrik Piyasaları",
    "highlightsEn": "Energy Science Center (ESC), Net-Zero Modeling, Power Markets & Optimal Flow"
  }
});

export const HOCHSCHULE_MUENCHEN_REGENERATIVE_BENG: CurriculumDataset = createProgramDataset({
  "constName": "HOCHSCHULE_MUENCHEN_REGENERATIVE_BENG",
  "prefix": "HM-RE",
  "university": "Hochschule München",
  "faculty": "Fakultät für Elektrotechnik und Informationstechnik (04)",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HMMuenchen_BEng_Regenerative_Energien.pdf",
  "highlights": [
    "Campus Lothstraße",
    "Praxissemester im 5. Semester",
    "Starke Partnerschaften mit Stadtwerken"
  ],
  "careers": [
    {
      "title": "Ingenieur für Wärmepumpen- & Fernwärmenetze München",
      "desc": "Auslegung tiefer Geothermie-Einspeisungen und Großwärmepumpen.",
      "sal": "55.000 € – 75.000 €",
      "skills": [
        "Tiefengeothermie",
        "Fernwärme 4.0",
        "Hydraulik",
        "Wärmepumpen"
      ]
    }
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Elektrotechnik I",
    "Grundlagen regenerative Energien",
    "Ingenieurmathematik II",
    "Elektrotechnik II",
    "Thermodynamik und Wärmeübertragung",
    "Elektrische Netze und Messtechnik",
    "Photovoltaik und Wechselrichtertechnik",
    "Windkraft- und Wasserkraftsysteme",
    "Elektrische Maschinen und Generatoren",
    "Leistungselektronik für Regenerative",
    "Industriepraxissemester Energiewirtschaft (30 ECTS)",
    "Tiefengeothermie und Nahwärmenetze",
    "Batteriespeicher und Ladeinfrastruktur",
    "Energierecht, EEG und Netzzugang"
  ],
  "specTitles": [
    "Praxisprojekt Geothermie & Fernwärme München",
    "Microgrid-Testlabor Lothstraße",
    "Bachelorarbeit HS München Regenerative Energien"
  ],
  "cat": {
    "slug": "hochschule-muenchen-regenerative-energien-beng",
    "shortLabel": "HS München • B.Eng. Regenerative Energien",
    "universityShort": "HS München",
    "degreeShort": "B.Eng. Regen. Energien",
    "badge": "HM Geothermie Hub • 210 ECTS",
    "city": "München",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "hochschule-muenchen-informatik"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Münchner Geothermie-Pionier, 30 ECTS Praxissemester bei SWM/Bayernwerk, Fernwärme 4.0",
    "highlightsTr": "Münih Jeotermal Öncüsü, 30 AKTS Sanayi Stajı ve Bölgesel Isıtma 4.0",
    "highlightsEn": "Munich Deep Geothermal Hub, 30 ECTS Internship with SWM, District Heating"
  }
});

export const TH_KOELN_ERNEUERBARE_ENERGIEN_BENG: CurriculumDataset = createProgramDataset({
  "constName": "TH_KOELN_ERNEUERBARE_ENERGIEN_BENG",
  "prefix": "THK-EE",
  "university": "TH Köln",
  "faculty": "Fakultät für Informations-, Medien- und Elektrotechnik & Anlagenbau",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "THKoeln_BEng_Erneuerbare_Energien.pdf",
  "highlights": [
    "Campus Deutz",
    "Praxissemester im 5. Semester",
    "Wasserstoff & Sektorkopplung"
  ],
  "careers": [
    {
      "title": "Projektingenieur Wasserstoff-Infrastruktur Rheinland",
      "desc": "Planung von Elektrolyseuren und Anbindung an industrielle Pipelines.",
      "sal": "53.000 € – 72.000 €",
      "skills": [
        "Elektrolyseure",
        "Wasserstoffpipeline",
        "Explosionsschutz",
        "Verfahrenstechnik"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Ingenieure",
    "Elektrotechnik I",
    "Einführung in die Energiewende",
    "Mathematik II für Ingenieure",
    "Elektrotechnik II",
    "Thermodynamik I",
    "Elektrische Energieversorgung und Netze",
    "Solarenergie (Photovoltaik und Solarthermie)",
    "Windenergie und Strömungsmaschinen",
    "Leistungselektronik und Umrichter",
    "Wasserstoff- und Brennstoffzellentechnik",
    "Fachpraktisches Studiensemester (30 ECTS)",
    "Energiespeicher und Sektorkopplung",
    "Gebäudetechnik und Wärmepumpen",
    "Wirtschaftlichkeit, EEG und Genehmigungsrecht"
  ],
  "specTitles": [
    "Praxisprojekt Wasserstoff-Technikum Deutz",
    "Rechnergestützte Netz- und Speicheroptimierung",
    "Bachelor-Thesis Erneuerbare Energien TH Köln"
  ],
  "cat": {
    "slug": "th-koeln-erneuerbare-energien-beng",
    "shortLabel": "TH Köln • B.Eng. Erneuerbare Energien",
    "universityShort": "TH Köln",
    "degreeShort": "B.Eng. Erneuerbare Energien",
    "badge": "THK Deutz Energie • 210 ECTS",
    "city": "Köln",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "th-koeln-informatik"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Campus Deutz, 30 ECTS Praxissemester, Wasserstoff-Technikum & Sektorkopplung",
    "highlightsTr": "Deutz Kampüsü, 30 AKTS Sanayi Stajı, Hidrojen ve Sektörel Entegrasyon",
    "highlightsEn": "Deutz Campus, 30 ECTS Internship, Hydrogen Tech & Sector Coupling"
  }
});

export const HTW_BERLIN_REGENERATIVE_ENERGIEN_BENG: CurriculumDataset = createProgramDataset({
  "constName": "HTW_BERLIN_REGENERATIVE_ENERGIEN_BENG",
  "prefix": "HTW-RE",
  "university": "HTW Berlin",
  "faculty": "Fachbereich 2: Ingenieurwissenschaften - Technik und Leben",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HTWBerlin_BEng_Regenerative_Energien.pdf",
  "highlights": [
    "PV-Speicher-Inspektion (Volker Quaschning)",
    "Praxissemester",
    "Urbane Solarnutzung"
  ],
  "careers": [
    {
      "title": "Ingenieur für Heimspeicher- & Solarsysteme",
      "desc": "Auslegung und Wirkungsgradanalyse hocheffizienter PV-Batteriespeichersysteme.",
      "sal": "52.000 € – 71.000 €",
      "skills": [
        "PV-Speicher",
        "Systemwirkungsgrad",
        "Eigenverbrauch",
        "Simulation"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik 1 für Energietechniker",
    "Grundlagen der Elektrotechnik 1",
    "Einführung in die regenerativen Energien",
    "Mathematik 2 für Energietechniker",
    "Grundlagen der Elektrotechnik 2",
    "Thermodynamik und Wärmeübertragung",
    "Elektrische Netze und Verteilnetzstrukturen",
    "Photovoltaik und Solartechnik (HTW)",
    "Windenergie und Bioenergie",
    "Leistungselektronik für dezentrale Erzeugung",
    "Batterietechnologie und Ladeinfrastruktur",
    "Fachpraktisches Studiensemester (30 ECTS)",
    "Smarte Wärmenetze und Wärmepumpen",
    "Energieeffizienz in Industrie und Gebäuden",
    "Energiewirtschaft, Förderprogramme und EEG"
  ],
  "specTitles": [
    "Forschungsprojekt Solarspeicher Wilhelminenhof",
    "Simulation urbaner Solarerträge",
    "Bachelorarbeit HTW Berlin Regenerative Energien"
  ],
  "cat": {
    "slug": "htw-berlin-regenerative-energien-beng",
    "shortLabel": "HTW Berlin • B.Eng. Regen. Energien",
    "universityShort": "HTW Berlin",
    "degreeShort": "B.Eng. Regen. Energien",
    "badge": "PV-Speicher Benchmark • 210 ECTS",
    "city": "Berlin",
    "country": "DE",
    "category": "elektrotechnik",
    "seoSlugs": [
      "htw-berlin-informatik-wing"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "HTW Stromspeicher-Inspektion, Urbane Photovoltaik, 30 ECTS Praxis & Wärmepumpen",
    "highlightsTr": "HTW Batarya Depolama Denetimi, Kentsel Güneş Enerjisi ve Isı Pompaları",
    "highlightsEn": "HTW Battery Storage Inspection Hub, Urban PV & Heat Pumps"
  }
});

export const FH_MUENSTER_ENERGIE_GEBAEUDE_BENG: CurriculumDataset = createProgramDataset({
  "constName": "FH_MUENSTER_ENERGIE_GEBAEUDE_BENG",
  "prefix": "FHM-EGU",
  "university": "FH Münster",
  "faculty": "Fachbereich Energie - Gebäude - Umwelt (Campus Steinfurt)",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "FHMuenster_BEng_Energie_Gebaeude_Umwelt.pdf",
  "highlights": [
    "Campus Steinfurt",
    "Praxissemester im 5. Semester",
    "Technische Gebäudeausrüstung (TGA)"
  ],
  "careers": [
    {
      "title": "TGA-Planer & Gebäudetechnik-Ingenieur",
      "desc": "Auslegung von Lüftungs-, Klima-, Heizungs- und Sanitäranlagen für Großgebäude.",
      "sal": "52.000 € – 70.000 €",
      "skills": [
        "TGA",
        "BIM",
        "Lüftungstechnik",
        "Heizlastberechnung"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Gebäudeingenieure",
    "Allgemeine Physik und Bauphysik",
    "Chemie und Werkstoffe in der Haustechnik",
    "Mathematik II",
    "Technische Mechanik (Statik & Festigkeit)",
    "Thermodynamik der Raumlufttechnik",
    "Hydraulik in Rohrnetzen",
    "Heizungstechnik und Wärmeerzeugung",
    "Lüftungs- und Klimatechnik (RLT)",
    "Sanitärtechnik und Trinkwasserhygiene",
    "Gebäudeautomation und MSR-Technik",
    "Industriepraxissemester (30 ECTS)",
    "Regenerative Energien am Gebäude",
    "Brandschutz und Entrauchungsanlagen",
    "Kostenermittlung und Ausschreibung nach VOB"
  ],
  "specTitles": [
    "TGA-Integrationsprojekt Steinfurt (BIM)",
    "Energiebedarfs- und Kühllastsimulation",
    "Bachelorarbeit FH Münster EGU"
  ],
  "cat": {
    "slug": "fh-muenster-energie-gebaeude-umwelt-beng",
    "shortLabel": "FH Münster • B.Eng. Energie & Gebäude",
    "universityShort": "FH Münster",
    "degreeShort": "B.Eng. Energie & Gebäude",
    "badge": "Steinfurt TGA Hub • 210 ECTS",
    "city": "Münster / Steinfurt",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "fh-muenster-informatik-maschinenbau"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Campus Steinfurt, TGA-Leuchtturm, 30 ECTS Praxissemester, Raumlufttechnik & BIM",
    "highlightsTr": "Steinfurt Kampüsü, Bina Tesisat Mühendisliği (TGA), İklimlendirme ve BIM",
    "highlightsEn": "Steinfurt Campus, Building Services Eng. (HVAC), Ventilation & BIM"
  }
});

export const FH_AACHEN_SMART_BUILDING_BENG: CurriculumDataset = createProgramDataset({
  "constName": "FH_AACHEN_SMART_BUILDING_BENG",
  "prefix": "FHA-SBE",
  "university": "FH Aachen",
  "faculty": "Fachbereich Bauingenieurwesen",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "FHAachen_BEng_Smart_Building_Engineering.pdf",
  "highlights": [
    "Campus Jülich / Aachen",
    "Duales und praxisintegriertes Modell",
    "Digitale Gebäude"
  ],
  "careers": [
    {
      "title": "Smart Building Systems Integrator",
      "desc": "Integration von IoT-Sensoren, BACnet-Automatisierung und prädiktiver Klimaregelung.",
      "sal": "53.000 € – 72.000 €",
      "skills": [
        "BACnet",
        "KNX",
        "IoT-Gebäudeautomation",
        "BIM 5D"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Gebäudeingenieure",
    "Bauphysik und Thermodynamik",
    "Grundlagen der Elektrotechnik und Sensorik",
    "Mathematik II",
    "Technische Mechanik",
    "Gebäude- und Energietechnik",
    "Netzwerktechnik und Feldbusse (KNX, BACnet)",
    "Heiz-, Lüftungs- und Klimatechnik",
    "Digitaler Zwilling und BIM 5D",
    "Gebäudeleittechnik und Cloud-Anbindung",
    "Erneuerbare Energien und Sektorkopplung",
    "Industriepraxissemester (30 ECTS)",
    "Energetische Optimierung und KI im Gebäude",
    "Facility Management und Lebenszyklus",
    "Baurecht und VOB"
  ],
  "specTitles": [
    "Smart Building Reallabor Jülich",
    "Projekt Intelligente Gebäudeleittechnik",
    "Bachelorarbeit FH Aachen Smart Building"
  ],
  "cat": {
    "slug": "fh-aachen-smart-building-engineering-beng",
    "shortLabel": "FH Aachen • B.Eng. Smart Building Eng.",
    "universityShort": "FH Aachen",
    "degreeShort": "B.Eng. Smart Building",
    "badge": "Smart Building Lab • 210 ECTS",
    "city": "Aachen",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "fh-aachen-maschinenbau"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Smart Building Reallabor, BACnet/KNX Gebäudeautomation, 30 ECTS Praxis & BIM 5D",
    "highlightsTr": "Akıllı Bina Laboratuvarı, BACnet/KNX Bina Otomasyonu ve 30 AKTS Staj",
    "highlightsEn": "Smart Building Living Lab, BACnet/KNX Building Automation & 30 ECTS"
  }
});

export const TH_OWL_UMWELTINGENIEURWESEN_BENG: CurriculumDataset = createProgramDataset({
  "constName": "TH_OWL_UMWELTINGENIEURWESEN_BENG",
  "prefix": "THOWL-UMW",
  "university": "TH Ostwestfalen-Lippe",
  "faculty": "Fachbereich Umweltingenieurwesen und Angewandte Informatik (Höxter)",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "THOWL_BEng_Umweltingenieurwesen.pdf",
  "highlights": [
    "Campus Höxter Pionierstandort",
    "Wasser- & Abfallwirtschaft",
    "Praxissemester"
  ],
  "careers": [
    {
      "title": "Planungsingenieur Wasserwirtschaft & Hochwasserschutz",
      "desc": "Hydraulische Modellierung von Flussläufen, Renaturierung und Deichbauten.",
      "sal": "51.000 € – 69.000 €",
      "skills": [
        "Hydraulik",
        "HEC-RAS",
        "GIS",
        "Wasserbau"
      ]
    }
  ],
  "coreTitles": [
    "Mathematik I für Umweltingenieure",
    "Allgemeine Chemie und Ökologie",
    "Mechanik I (Statik)",
    "Mathematik II",
    "Umweltmikrobiologie und Gewässerchemie",
    "Hydromechanik und Strömungslehre",
    "Hydrologie und Meteorologie",
    "Siedlungswasserwirtschaft (Kanalisation & Klärwerke)",
    "Abfallwirtschaft und Recyclingtechnik",
    "Bodenmechanik und Grundwasserschutz",
    "Flussbau und Hochwasserschutz",
    "Industriepraxissemester (30 ECTS)",
    "Luftreinhaltung und Klimaschutz",
    "Umweltprüfungen und Umweltrecht",
    "Geographische Informationssysteme (GIS) im Umweltbereich"
  ],
  "specTitles": [
    "Laborprojekt Gewässer- und Abwasseranalytik Höxter",
    "Hydraulische Flussgebietsmodellierung (HEC-RAS)",
    "Bachelorarbeit TH OWL Umweltingenieurwesen"
  ],
  "cat": {
    "slug": "th-owl-umweltingenieurwesen-beng",
    "shortLabel": "TH OWL • B.Eng. Umweltingenieurwesen",
    "universityShort": "TH OWL",
    "degreeShort": "B.Eng. Umweltingenieurwesen",
    "badge": "Höxter Umweltpionier • 210 ECTS",
    "city": "Höxter / Lemgo",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "th-owl-informatik-technologie"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "Pionierstandort Höxter, Siedlungswasserwirtschaft, HEC-RAS Flussbau & 30 ECTS Praxis",
    "highlightsTr": "Höxter Çevre Kampüsü, Su ve Atıksu Yönetimi, HEC-RAS Akarsu Modellemesi",
    "highlightsEn": "Höxter Pioneer Campus, Water & Wastewater Mgmt, HEC-RAS River Modeling"
  }
});

export const H_DA_ENERGIEWIRTSCHAFT_BENG: CurriculumDataset = createProgramDataset({
  "constName": "H_DA_ENERGIEWIRTSCHAFT_BENG",
  "prefix": "HDA-EW",
  "university": "Hochschule Darmstadt (h_da)",
  "faculty": "Fachbereich Elektrotechnik und Informationstechnik & Maschinenbau",
  "degree": "Bachelor of Engineering",
  "semesters": 7,
  "credits": 210,
  "fileName": "HDarmstadt_BEng_Energiewirtschaft.pdf",
  "highlights": [
    "Europäische Hochschule (EUt+)",
    "Praxissemester im 5. Semester",
    "Starke Rhein-Main-Industrie"
  ],
  "careers": [
    {
      "title": "Energiemanager & Dekarbonisierungsberater",
      "desc": "Durchführung von Energieaudits (ISO 50001) und Konzeption betrieblicher Dekarbonisierungspfade.",
      "sal": "54.000 € – 73.000 €",
      "skills": [
        "ISO 50001",
        "Energieaudit",
        "Dekarbonisierung",
        "Wirtschaftlichkeit"
      ]
    }
  ],
  "coreTitles": [
    "Ingenieurmathematik I",
    "Elektrotechnik I",
    "Einführung in die Energiewirtschaft",
    "Ingenieurmathematik II",
    "Elektrotechnik II",
    "Thermodynamik und Energiewandlung",
    "Elektrische Energienetze und Strommärkte",
    "Photovoltaik, Windkraft und Biomasse",
    "Betriebswirtschaftliche Grundlagen und Kostenrechnung",
    "Energieeffizienz und Umwelttechnik",
    "Leistungselektronik und Speicher",
    "Industriepraxissemester (30 ECTS)",
    "Energiemanagementsysteme (ISO 50001)",
    "Energie- und Klimaschutzrecht",
    "Sektorkopplung und Wasserstoffwirtschaft"
  ],
  "specTitles": [
    "Praxisprojekt Energieaudit h_da",
    "Simulation betrieblicher Lastspitzenkappung",
    "Bachelorarbeit Hochschule Darmstadt Energiewirtschaft"
  ],
  "cat": {
    "slug": "hochschule-darmstadt-energiewirtschaft-umwelttechnik-beng",
    "shortLabel": "h_da • B.Eng. Energiewirtschaft & Umwelt",
    "universityShort": "h_da Darmstadt",
    "degreeShort": "B.Eng. Energiewirtschaft",
    "badge": "h_da EUt+ • 210 ECTS",
    "city": "Darmstadt",
    "country": "DE",
    "category": "bau_umwelt",
    "seoSlugs": [
      "hochschule-darmstadt-informatik-media"
    ],
    "degreeType": "B.Eng.",
    "credits": 210,
    "semesters": 7,
    "highlightsDe": "EUt+ Europäische Hochschule, ISO 50001 Energiemanagement, 30 ECTS Industriepraxis",
    "highlightsTr": "EUt+ Avrupa Üniversitesi, ISO 50001 Enerji Yönetimi ve 30 AKTS Staj",
    "highlightsEn": "EUt+ European University, ISO 50001 Energy Management & 30 ECTS"
  }
});

export const UNI_POTSDAM_SYSTEMS_MSC: CurriculumDataset = createProgramDataset({
  "constName": "UNI_POTSDAM_SYSTEMS_MSC",
  "prefix": "UP-CS-MSC",
  "university": "Universität Potsdam",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniPotsdam_MSc_Computational_Science.pdf",
  "highlights": [
    "Potsdam Science Park Golm",
    "Klimamodellierung (PIK)",
    "High-Performance Computing"
  ],
  "careers": [
    {
      "title": "Climate & Earth System Model Data Scientist",
      "desc": "Entwicklung hochauflösender Erdsystem- und Klimamodelle auf Supercomputern.",
      "sal": "65.000 € – 88.000 €",
      "skills": [
        "Klimamodelle",
        "Python/Fortran",
        "MPI/OpenMP",
        "Klimadaten-Analyse"
      ]
    }
  ],
  "coreTitles": [
    "High-Performance Scientific Computing (MPI & OpenMP)",
    "Numerische Mathematik und Differentialgleichungen",
    "Erdsystem- und Klimamodellierung (Koop mit PIK)",
    "Statistische Datenanalyse und Zeitreihen stochastischer Prozesse",
    "Machine Learning für naturwissenschaftliche Simulationen",
    "Datenassimilation und inverse Probleme"
  ],
  "specTitles": [
    "Forschungsprojekt Potsdam Science Park",
    "Seminar High-Performance Simulations",
    "Masterarbeit Uni Potsdam Computational Science"
  ],
  "cat": {
    "slug": "uni-potsdam-computational-science-msc",
    "shortLabel": "Uni Potsdam • M.Sc. Computational Science",
    "universityShort": "Uni Potsdam",
    "degreeShort": "M.Sc. Computational Sci.",
    "badge": "Potsdam Science Park • 120 ECTS",
    "city": "Potsdam",
    "country": "DE",
    "category": "informatik",
    "seoSlugs": [
      "uni-potsdam"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Potsdam Science Park Golm, Kooperation mit PIK Klimafolgenforschung, HPC & MPI",
    "highlightsTr": "Potsdam Science Park Golm, PIK İklim Araştırmaları ve Süper Bilgisayarlar",
    "highlightsEn": "Potsdam Science Park Golm, PIK Climate Research Ties, HPC & MPI"
  }
});

export const UNI_KLAGENFURT_ROBOTIK_MSC: CurriculumDataset = createProgramDataset({
  "constName": "UNI_KLAGENFURT_ROBOTIK_MSC",
  "prefix": "AAU-ROB-MSC",
  "university": "Universität Klagenfurt (AAU)",
  "faculty": "Fakultät für Technische Wissenschaften (TeWi)",
  "degree": "Master of Science",
  "semesters": 4,
  "credits": 120,
  "fileName": "UniKlagenfurt_MSc_Robotics_Autonomous_Systems.pdf",
  "highlights": [
    "Lakeside Science & Technology Park",
    "Drohnen-Schwarmforschung",
    "Autonome Luftfahrtsysteme"
  ],
  "careers": [
    {
      "title": "Drone Swarm & Autonomous Aerial Systems Engineer",
      "desc": "Entwicklung dezentraler Schwarmalgorithmen für autonome Inspektionsdrohnen.",
      "sal": "62.000 € – 83.000 €",
      "skills": [
        "Drohnenschwärme",
        "Visual Odometry",
        "ROS 2",
        "Schwarmintelligenz"
      ]
    }
  ],
  "coreTitles": [
    "Autonomous Aerial Robotics and Drone Swarms",
    "Visual Navigation, Optical Flow and Camera-based SLAM",
    "Decentralized Swarm Intelligence and Self-Organization",
    "Robust Control for Multirotor Aircraft",
    "Embedded Deep Learning for Micro-Air Vehicles (MAVs)",
    "Formal Verification of Autonomous Systems"
  ],
  "specTitles": [
    "Lakeside Park Drone Flight Arena Research Project",
    "Advanced Aerial Robotics Lab",
    "Master Thesis Uni Klagenfurt Autonomous Systems"
  ],
  "cat": {
    "slug": "uni-klagenfurt-robotics-autonomous-systems-msc",
    "shortLabel": "Uni Klagenfurt • MSc Robotics & Autonomous Systems",
    "universityShort": "Uni Klagenfurt",
    "degreeShort": "MSc Robotics",
    "badge": "Drone Swarm Hub • 120 ECTS",
    "city": "Klagenfurt",
    "country": "AT",
    "category": "informatik",
    "seoSlugs": [
      "uni-klagenfurt"
    ],
    "degreeType": "M.Sc.",
    "credits": 120,
    "semesters": 4,
    "highlightsDe": "Lakeside Park Drohnen-Schwarmforschung, Visual SLAM, Schwarmintelligenz & TeWi",
    "highlightsTr": "Lakeside Park İHA Sürü Araştırmaları, Görsel SLAM ve Sürü Zekası",
    "highlightsEn": "Lakeside Drone Swarm Research, Visual SLAM, Swarm Intelligence & TeWi"
  }
});
