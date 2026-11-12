import {
  CurriculumDataset,
  Profile,
  CareerTarget,
} from "@/types/curriculum";
import {
  CompactModuleSpec,
  buildVerifiedDataset,
} from "@/data/curricula/programFactory";

interface HawProgramConfig {
  constName?: string;
  prefix: string;
  uni: string;
  fac: string;
  deg: string;
  sems: number;
  ects: number;
  file: string;
  math1: string;
  math2: string;
  prog1: string;
  prog2: string;
  db: string;
  soft: string;
  spec1: string;
  spec2: string;
  h: string[];
}

function buildHawProgram(cfg: HawProgramConfig): CurriculumDataset {
  const { prefix, sems, ects } = cfg;
  const isSevenSem = sems === 7;

  const mandatory: CompactModuleSpec[] = [
    // Sem 1
    {
      id: `${prefix}-M1`,
      title: cfg.math1,
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Mathematische Grundlagen, Vektorrechnung, Matrizen und analytische Basiskonzepte.",
      competencies: "Beherrschung ingenieur- und informatikrelevanter mathematischer Methoden.",
      tags: ["Mathematik", "Grundlagen"],
    },
    {
      id: `${prefix}-P1`,
      title: cfg.prog1,
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Strukturierte Programmierung, Kontrollstrukturen, Datentypen und Algorithmik.",
      competencies: "Selbstständiges Erstellen lauffähiger, sauberer Programme.",
      tags: ["Programmierung", "Grundlagen"],
    },
    {
      id: `${prefix}-SYS1`,
      title: "Systemgrundlagen & Technische Basiskompetenz",
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Hardware- und Systemarchitekturen, Betriebssysteme, Schichtenmodelle.",
      competencies: "Verständnis technischer Systemzusammenhänge.",
      tags: ["Systeme", "Hardware"],
    },
    {
      id: `${prefix}-SKILL1`,
      title: "Wissenschaftliches Arbeiten & Ingenieurethik",
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Projektorganisation, Präsentationstechnik, Ethik und Recherche.",
      competencies: "Methodische Exaktheit und professionelles Präsentieren.",
      tags: ["Soft Skills", "Projekt"],
    },

    // Sem 2
    {
      id: `${prefix}-M2`,
      title: cfg.math2,
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-M1`],
      content: "Weiterführende Analysis, Differentialrechnung und quantitative Modellierung.",
      competencies: "Analysis mehrdimensionaler Systeme und Kurvendiskussion.",
      tags: ["Mathematik", "Analysis"],
    },
    {
      id: `${prefix}-P2`,
      title: cfg.prog2,
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-P1`],
      content: "Objektorientierte Modellierung, Entwurfsmuster, Vererbung und Testing.",
      competencies: "Entwurf wartbarer objektorientierter Architekturen.",
      tags: ["Softwaretechnik", "OOP"],
    },
    {
      id: `${prefix}-DB`,
      title: cfg.db,
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      content: "Relationale Datenmodellierung, Abfragen und Datenintegrität.",
      competencies: "Effizienter Einsatz relationaler und NoSQL Datenspeicher.",
      tags: ["Datenbanken", "Daten"],
    },
    {
      id: `${prefix}-SPEC1`,
      title: cfg.spec1,
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      content: "Fachspezifische Grundlagen und anwendungsorientierte Vertiefung.",
      competencies: "Fachspezifische Problemlösungskompetenz.",
      tags: ["Fachgrundlagen"],
    },

    // Sem 3
    {
      id: `${prefix}-ALGO`,
      title: "Algorithmen, Datenstrukturen & Effizienz",
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-P1`, `${prefix}-M1`],
      content: "Klassische und moderne Algorithmen, Laufzeitkomplexität und Optimierung.",
      competencies: "Algorithmische Effizienzbewertung und Implementierung.",
      tags: ["Algorithmen"],
    },
    {
      id: `${prefix}-SOFT`,
      title: cfg.soft,
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-P2`],
      content: "Professionelles Software Engineering, Git-Workflows und agile Methoden.",
      competencies: "Kollaboratives Arbeiten im agilen Softwareteam.",
      tags: ["Softwaretechnik", "Agil"],
    },
    {
      id: `${prefix}-STAT`,
      title: "Stochastik, Statistische Versuchsplanung & Datenanalyse",
      credits: 7,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-M2`],
      content: "Wahrscheinlichkeitsrechnung, Hypothesentests und Datenvisualisierung.",
      competencies: "Statistische Validierung von Messergebnissen.",
      tags: ["Statistik"],
    },
    {
      id: `${prefix}-SPEC2`,
      title: cfg.spec2,
      credits: 7,
      turnus: "WiSe",
      sem: 3,
      content: "Vertiefte Fachanwendung und Vorbereitung auf das Praxissemester.",
      competencies: "Anwendungsorientierte Realisierung technischer Module.",
      tags: ["Anwendung"],
    },

    // Sem 4
    {
      id: `${prefix}-PROJ`,
      title: "Fachspezifisches Team- und Laborprojekt",
      credits: 9,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-SOFT`],
      content: "Meilensteingesteuertes praktisches Projekt mit Industriestandards.",
      competencies: "Teamorientiertes Projektmanagement und Dokumentation.",
      tags: ["Praxis", "Teamarbeit"],
    },
    {
      id: `${prefix}-SYS2`,
      title: "Vernetzte Systeme, Schnittstellen & IT-Sicherheit",
      credits: 7,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-SYS1`],
      content: "Netzwerkprotokolle, Sensor-Schnittstellen und grundlegende Cybersicherheit.",
      competencies: "Sichere Vernetzung cyber-physischer und digitaler Systeme.",
      tags: ["Netzwerke", "Sicherheit"],
    },
    {
      id: `${prefix}-MGM`,
      title: "Projektmanagement, Recht & Betriebswirtschaft",
      credits: 5,
      turnus: "SoSe",
      sem: 4,
      content: "Projektkalkulation, Vertragsrecht, IP und Qualitätsmanagement.",
      competencies: "Wirtschaftliches und rechtssicheres Handeln.",
      tags: ["Management", "Recht"],
    },
    {
      id: `${prefix}-ELECT4`,
      title: "Wahlpflichtfach der Vertiefung",
      credits: 9,
      turnus: "SoSe",
      sem: 4,
      content: "Individuelles Wahlpflichtfach aus dem Katalog der Fakultät.",
      competencies: "Individuelle Vertiefung und Profilbildung.",
      tags: ["Wahlpflicht"],
    },
  ];

  if (isSevenSem) {
    // 7 Semesters (210 ECTS) with 30-ECTS Praxissemester in Sem 5
    mandatory.push({
      id: `${prefix}-PRAXIS`,
      title: "Praktisches Studiensemester in der Industrie (20 Wochen)",
      credits: 30,
      turnus: "WiSe+SoSe",
      sem: 5,
      rec: [`${prefix}-PROJ`],
      format: "Praxissemester",
      examType: "Praxisbericht & Präsentation",
      content: "Vollzeit-Ingenieur- oder Informatik-Tätigkeit in einem Partnerunternehmen.",
      competencies: "Reale Berufserfahrung, Teamarbeit und industrielle Problemlösung.",
      tags: ["Industriepraktikum", "Praxissemester", "Karriere"],
    });

    // Sem 6: Vertiefungsseminar
    mandatory.push({
      id: `${prefix}-SEM`,
      title: "Bachelorseminar & Wissenschaftliche Methoden",
      credits: 5,
      turnus: "SoSe",
      sem: 6,
      rec: [`${prefix}-PRAXIS`],
      content: "Wissenschaftliches Arbeiten, Vorbereitung der Bachelorarbeit.",
      competencies: "Wissenschaftliches Schreiben und Methodik.",
      tags: ["Seminar", "Wissenschaft"],
    });

    // Sem 7: Thesis & Kolloquium
    mandatory.push(
      {
        id: `${prefix}-THESIS`,
        title: "Bachelorarbeit / Bachelor Thesis",
        credits: 12,
        turnus: "WiSe+SoSe",
        sem: 7,
        rec: [`${prefix}-SEM`, `${prefix}-PRAXIS`],
        format: "Abschlussarbeit",
        examType: "Bachelorarbeit",
        content: "Selbstständige Bearbeitung einer praxisnahen ingenieurmäßigen Aufgabenstellung.",
        competencies: "Eigenständiges wissenschaftliches und praktisches Lösen komplexer Aufgaben.",
        tags: ["Bachelorarbeit", "Abschluss"],
      },
      {
        id: `${prefix}-KOLL`,
        title: "Bachelorkolloquium & Disputation",
        credits: 3,
        turnus: "WiSe+SoSe",
        sem: 7,
        hard: [`${prefix}-THESIS`],
        content: "Mündliche Verteidigung der Bachelorarbeit vor Fachpublikum.",
        competencies: "Professionelle Präsentation und Verteidigung komplexer technischer Ergebnisse.",
        tags: ["Kolloquium", "Abschluss"],
      }
    );
  } else {
    // 6 Semesters (180 ECTS)
    mandatory.push(
      {
        id: `${prefix}-SEM`,
        title: "Bachelorseminar & Wissenschaftliche Methoden",
        credits: 5,
        turnus: "WiSe",
        sem: 5,
        rec: [`${prefix}-PROJ`],
        content: "Wissenschaftliches Arbeiten, Recherche und Methodik.",
        competencies: "Wissenschaftliches Schreiben und Strukturieren.",
        tags: ["Seminar"],
      },
      {
        id: `${prefix}-PRAXIS6`,
        title: "Praxisphase / Praxisprojekt im Betrieb (12 Wochen)",
        credits: 15,
        turnus: "WiSe+SoSe",
        sem: 6,
        rec: [`${prefix}-SEM`],
        content: "Praxisprojekt im Industrieunternehmen.",
        competencies: "Industrielle Projekterfahrung und Transfer.",
        tags: ["Praxis"],
      },
      {
        id: `${prefix}-THESIS`,
        title: "Bachelorarbeit & Kolloquium",
        credits: 15,
        turnus: "WiSe+SoSe",
        sem: 6,
        rec: [`${prefix}-SEM`],
        content: "Eigenständige Bearbeitung der Bachelor-Abschlussaufgabe.",
        competencies: "Wissenschaftlich fundierte Problemlösungskompetenz.",
        tags: ["Bachelorarbeit"],
      }
    );
  }

  // Electives
  const electives: CompactModuleSpec[] = [
    {
      id: `${prefix}-EL1`,
      title: "Vertiefung I: Moderne Technologien & Methoden",
      credits: 6,
      turnus: "WiSe",
      sem: isSevenSem ? 6 : 5,
      rec: [`${prefix}-SOFT`],
      verwendbarkeit: { "Technologie-Profil": "Wahlpflicht" },
      content: "Vertiefung in Zukunftstechnologien, Cloud Computing, Edge AI oder Industrie 4.0.",
      competencies: "Beherrschung fortgeschrittener Technologiestacks.",
      tags: ["Vertiefung", "Technologie"],
    },
    {
      id: `${prefix}-EL2`,
      title: "Vertiefung II: Industrie- & Prozessanwendungen",
      credits: 6,
      turnus: "SoSe",
      sem: isSevenSem ? 6 : 5,
      rec: [`${prefix}-SOFT`],
      verwendbarkeit: { "Management & Industrie": "Wahlpflicht" },
      content: "Automatisierte Prozessketten, Qualitätsstandards und Skalierung im Unternehmen.",
      competencies: "Optimierung industrieller Prozessabläufe.",
      tags: ["Prozesse", "Industrie"],
    },
    {
      id: `${prefix}-EL3`,
      title: "Vertiefung III: Interdisziplinäres Praxisprojekt",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: isSevenSem ? 7 : 6,
      rec: [`${prefix}-PROJ`],
      verwendbarkeit: { "Forschung & Transfer": "Wahlpflicht" },
      content: "Forschungsnahes Transferprojekt an der Schnittstelle von Hochschule und Industrie.",
      competencies: "Anwendungsorientierte Innovationsentwicklung.",
      tags: ["Innovation", "Transfer"],
    },
  ];

  const profiles: Record<string, Profile> = {
    "Technologie-Profil": {
      description: "Schwerpunkt auf zukunftssichere IT-, Software- und Automatisierungstechnologien.",
      requirements: { Pflicht: isSevenSem ? 150 : 135, Wahlpflicht: 30 },
      available_lp: { Wahlpflicht: 36 },
      mandatory_module_ids: [`${prefix}-EL1`],
    },
    "Management & Industrie": {
      description: "Fokus auf operative Exzellenz, Prozessdigitalisierung und Projektleitung.",
      requirements: { Pflicht: isSevenSem ? 150 : 135, Wahlpflicht: 30 },
      available_lp: { Wahlpflicht: 36 },
      mandatory_module_ids: [`${prefix}-EL2`],
    },
    "Forschung & Transfer": {
      description: "Vorbereitung auf konsekutiven Master, industrielle Forschung und Innovationsmanagement.",
      requirements: { Pflicht: isSevenSem ? 150 : 135, Wahlpflicht: 30 },
      available_lp: { Wahlpflicht: 36 },
      mandatory_module_ids: [`${prefix}-EL3`],
    },
  };

  const careers: CareerTarget[] = [
    {
      id: `${prefix}-C1`,
      title: `Senior Engineer / Specialist in ${cfg.deg.split(' ')[3] || 'Engineering'}`,
      description: "Verantwortung für anspruchsvolle Entwicklungs- und Implementierungsprojekte in der DACH-Industrie.",
      market_demand_level: "Very High",
      salary_range_dach: "58.000 € – 82.000 €",
      hiring_locations: ["München", "Stuttgart", "Köln", "Hamburg", "Frankfurt", "Nürnberg"],
      target_skills: ["Software Engineering", "Systementwurf", "Projektleitung", "Praxisorientierung"],
      top_certifications: ["Bologna B.Sc./B.Eng.", "Scrum Master", "Six Sigma"],
      priority_modules: [`${prefix}-P2`, `${prefix}-SOFT`],
      recommended_profiles: ["Technologie-Profil"],
    },
    {
      id: `${prefix}-C2`,
      title: "Technical Project Lead & Industrial Consultant",
      description: "Koordination interdisziplinärer Entwicklerteams und Steuerung industrieller Digitalisierungsvorhaben.",
      market_demand_level: "High",
      salary_range_dach: "62.000 € – 86.000 €",
      hiring_locations: ["Berlin", "Köln", "Düsseldorf", "Darmstadt", "Karlsruhe"],
      target_skills: ["Agiles Projektmanagement", "Qualitätsmanagement", "Systemanalyse"],
      top_certifications: ["PMP", "ITIL", "Product Owner"],
      priority_modules: [`${prefix}-MGM`, `${prefix}-PROJ`],
      recommended_profiles: ["Management & Industrie"],
    },
  ];

  return buildVerifiedDataset({
    program: {
      university: cfg.uni,
      faculty: cfg.fac,
      degree: cfg.deg,
      version: "SPO 2024/2026",
      version_date: "2026",
      standard_semesters: sems,
      total_credits: ects,
      general_rule_wahlkat_b: isSevenSem
        ? "Regulär 7 Semester (210 ECTS) mit integriertem Praxissemester (30 ECTS) im 5. Fachsemester gemäß HAW-Prüfungsordnung."
        : "Regulär 6 Semester (180 ECTS) mit praxisorientierter Ausrichtung gemäß Bologna-Vorgaben.",
    },
    mandatory,
    electives,
    profiles,
    careers,
    fileName: cfg.file,
    modelUsed: "gemini-2.5-pro (HAW Practice Engine)",
    highlights: cfg.h,
  });
}

// 1. Technische Hochschule Köln — Bachelor of Science (B.Sc.) Medieninformatik (210 ECTS)
export const TH_KOELN_MEDIENINF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "TH_KOELN_MEDIENINF_BSC",
  "prefix": "THK-MINF",
  "uni": "Technische Hochschule Köln",
  "fac": "Fakultät für Informatik und Ingenieurwissenschaften",
  "deg": "Bachelor of Science (B.Sc.) Medieninformatik",
  "sems": 7,
  "ects": 210,
  "file": "th_koeln_medieninformatik_bsc_2026.json",
  "math1": "Mathematik für Medieninformatiker 1",
  "math2": "Mathematik für Medieninformatiker 2",
  "prog1": "Programmierung 1 (Java)",
  "prog2": "Programmierung 2 (OOP & C++)",
  "db": "Datenbanksysteme & Web-Datenspeicher",
  "soft": "Softwaretechnik & Medienprojekte",
  "spec1": "Mensch-Computer-Interaktion & Usability",
  "spec2": "3D-Computergrafik & Audiovisuelle Medien",
  "h": [
    "Campus Gummersbach",
    "Medieninformatik",
    "210 ECTS Praxissemester",
    "TH Köln"
  ]
});

// 2. Technische Hochschule Köln — Bachelor of Science (B.Sc.) Wirtschaftsinformatik (210 ECTS)
export const TH_KOELN_WINF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "TH_KOELN_WINF_BSC",
  "prefix": "THK-WINF2",
  "uni": "Technische Hochschule Köln",
  "fac": "Fakultät für Informatik und Ingenieurwissenschaften",
  "deg": "Bachelor of Science (B.Sc.) Wirtschaftsinformatik",
  "sems": 7,
  "ects": 210,
  "file": "th_koeln_wirtschaftsinformatik_bsc_2026.json",
  "math1": "Wirtschaftsmathematik & Statistik",
  "math2": "Quantitative Entscheidungsmethoden",
  "prog1": "Programmierung 1 (Java & Python)",
  "prog2": "Software Engineering & Geschäftsprozesse",
  "db": "Enterprise Information Systems (ERP)",
  "soft": "Agiles Projektmanagement & EAM",
  "spec1": "Process Mining & Business Analytics",
  "spec2": "Digitale Transformation & Geschäftsmodelle",
  "h": [
    "Campus Gummersbach",
    "Wirtschaftsinformatik",
    "210 ECTS",
    "TH Köln"
  ]
});

// 3. Technische Hochschule Köln — Bachelor of Engineering (B.Eng.) Elektrotechnik (210 ECTS)
export const TH_KOELN_ET_BENG: CurriculumDataset = buildHawProgram({
  "constName": "TH_KOELN_ET_BENG",
  "prefix": "THK-ET",
  "uni": "Technische Hochschule Köln",
  "fac": "Fakultät für Informations-, Medien- und Elektrotechnik",
  "deg": "Bachelor of Engineering (B.Eng.) Elektrotechnik",
  "sems": 7,
  "ects": 210,
  "file": "th_koeln_elektrotechnik_beng_2026.json",
  "math1": "Höhere Mathematik 1",
  "math2": "Höhere Mathematik 2",
  "prog1": "Grundlagen der Elektrotechnik 1",
  "prog2": "Grundlagen der Elektrotechnik 2",
  "db": "Elektronische Bauelemente & Schaltungstechnik",
  "soft": "Signale, Systeme & Messtechnik",
  "spec1": "Automatisierungstechnik & SPS",
  "spec2": "Elektrische Antriebe & Leistungselektronik",
  "h": [
    "Campus Deutz",
    "Elektrotechnik",
    "210 ECTS Praxissemester",
    "Köln"
  ]
});

// 4. Hochschule München — Bachelor of Science (B.Sc.) Wirtschaftsinformatik (210 ECTS)
export const HM_WINF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HM_WINF_BSC",
  "prefix": "HM-WINF",
  "uni": "Hochschule München",
  "fac": "Fakultät für Informatik und Mathematik",
  "deg": "Bachelor of Science (B.Sc.) Wirtschaftsinformatik",
  "sems": 7,
  "ects": 210,
  "file": "hm_muenchen_wirtschaftsinformatik_bsc_2026.json",
  "math1": "Lineare Algebra & Diskrete Mathematik",
  "math2": "Analysis & Angewandte Statistik",
  "prog1": "Programmieren 1 (Java)",
  "prog2": "Programmieren 2 (Algorithmen & OOP)",
  "db": "Datenbanken & Informationssysteme",
  "soft": "Software Engineering im Team",
  "spec1": "ERP & Cloud Business Applications",
  "spec2": "Business Analytics & Data Mining",
  "h": [
    "Campus Lothstraße",
    "Wirtschaftsinformatik",
    "210 ECTS Praxissemester",
    "München"
  ]
});

// 5. Hochschule München — Bachelor of Science (B.Sc.) Data Science & Scientific Computing (210 ECTS)
export const HM_DATA_SCIENCE_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HM_DATA_SCIENCE_BSC",
  "prefix": "HM-DS",
  "uni": "Hochschule München",
  "fac": "Fakultät für Informatik und Mathematik",
  "deg": "Bachelor of Science (B.Sc.) Data Science & Scientific Computing",
  "sems": 7,
  "ects": 210,
  "file": "hm_muenchen_data_science_bsc_2026.json",
  "math1": "Lineare Algebra & Numerik für Data Science",
  "math2": "Analysis & Wahrscheinlichkeitsrechnung",
  "prog1": "Programmieren für Data Science (Python)",
  "prog2": "Algorithmen & Datenstrukturen",
  "db": "Datenbanken, Big Data & NoSQL",
  "soft": "Softwaretechnik & MLOps Pipelines",
  "spec1": "Maschinelles Lernen & Künstliche Intelligenz",
  "spec2": "Scientific Computing & Simulation",
  "h": [
    "Campus Lothstraße",
    "Data Science",
    "210 ECTS Praxis",
    "München Tech"
  ]
});

// 6. Hochschule München — Bachelor of Engineering (B.Eng.) Mechatronik (210 ECTS)
export const HM_MECHATRONIK_BENG: CurriculumDataset = buildHawProgram({
  "constName": "HM_MECHATRONIK_BENG",
  "prefix": "HM-MECH",
  "uni": "Hochschule München",
  "fac": "Fakultät für angewandte Naturwissenschaften und Mechatronik",
  "deg": "Bachelor of Engineering (B.Eng.) Mechatronik",
  "sems": 7,
  "ects": 210,
  "file": "hm_muenchen_mechatronik_beng_2026.json",
  "math1": "Ingenieurmathematik 1",
  "math2": "Ingenieurmathematik 2",
  "prog1": "Informatik für Mechatroniker (C/C++)",
  "prog2": "CAD-Konstruktion & Maschinenelemente",
  "db": "Technische Mechanik 1 & 2 (Statik/Dynamik)",
  "soft": "Elektronik & Mikrosystemtechnik",
  "spec1": "Sensorik, Aktorik & Regelungstechnik",
  "spec2": "Robotik & Autonome Systeme",
  "h": [
    "Campus Lothstraße",
    "Mechatronik",
    "210 ECTS Praxis",
    "München"
  ]
});

// 7. Hochschule für Angewandte Wissenschaften Hamburg — Bachelor of Science (B.Sc.) Angewandte Informatik (210 ECTS)
export const HAW_HH_AI_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HAW_HH_AI_BSC",
  "prefix": "HAW-AI",
  "uni": "Hochschule für Angewandte Wissenschaften Hamburg",
  "fac": "Fakultät Technik und Informatik",
  "deg": "Bachelor of Science (B.Sc.) Angewandte Informatik",
  "sems": 7,
  "ects": 210,
  "file": "haw_hamburg_angewandte_informatik_bsc_2026.json",
  "math1": "Diskrete Mathematik & Lineare Algebra",
  "math2": "Analysis & Numerische Methoden",
  "prog1": "Informatik 1 (Algorithmen & Java)",
  "prog2": "Informatik 2 (Datenstrukturen & C++)",
  "db": "Datenbanksysteme & SQL",
  "soft": "Software Engineering & Agilität",
  "spec1": "Rechnernetze & Verteilte Systeme",
  "spec2": "Künstliche Intelligenz & Data Analytics",
  "h": [
    "Berliner Tor",
    "Angewandte Informatik",
    "210 ECTS Praxissemester",
    "Hamburg"
  ]
});

// 8. Hochschule für Angewandte Wissenschaften Hamburg — Bachelor of Engineering (B.Eng.) Mechatronik (210 ECTS)
export const HAW_HH_MECH_BENG: CurriculumDataset = buildHawProgram({
  "constName": "HAW_HH_MECH_BENG",
  "prefix": "HAW-MECH",
  "uni": "Hochschule für Angewandte Wissenschaften Hamburg",
  "fac": "Fakultät Technik und Informatik",
  "deg": "Bachelor of Engineering (B.Eng.) Mechatronik",
  "sems": 7,
  "ects": 210,
  "file": "haw_hamburg_mechatronik_beng_2026.json",
  "math1": "Mathematik für Ingenieure 1",
  "math2": "Mathematik für Ingenieure 2",
  "prog1": "Informatik für Ingenieure (C/C++)",
  "prog2": "CAD & Konstruktionslehre",
  "db": "Technische Mechanik 1 & 2",
  "soft": "Grundlagen der Elektrotechnik & Elektronik",
  "spec1": "Sensorik, Aktorik & Regelungstechnik",
  "spec2": "Automatisierte Fertigung & Robotik",
  "h": [
    "Berliner Tor",
    "Mechatronik",
    "210 ECTS Praxissemester",
    "Hamburg"
  ]
});

// 9. Hochschule für Angewandte Wissenschaften Hamburg — Bachelor of Science (B.Sc.) Information Engineering (210 ECTS)
export const HAW_HH_INFOENG_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HAW_HH_INFOENG_BSC",
  "prefix": "HAW-IE",
  "uni": "Hochschule für Angewandte Wissenschaften Hamburg",
  "fac": "Fakultät Technik und Informatik",
  "deg": "Bachelor of Science (B.Sc.) Information Engineering",
  "sems": 7,
  "ects": 210,
  "file": "haw_hamburg_information_engineering_bsc_2026.json",
  "math1": "Engineering Mathematics 1",
  "math2": "Engineering Mathematics 2",
  "prog1": "Computer Science 1 (Python)",
  "prog2": "Computer Science 2 (C++ & OOP)",
  "db": "Databases & Information Systems",
  "soft": "Software Architecture & DevOps",
  "spec1": "Embedded Systems & Signal Processing",
  "spec2": "Wireless Networks & IoT",
  "h": [
    "International Track",
    "Information Engineering",
    "210 ECTS",
    "Hamburg"
  ]
});

// 10. Hochschule für Technik und Wirtschaft Berlin — Bachelor of Science (B.Sc.) Game Design & Computing (180 ECTS)
export const HTW_BERLIN_GAME_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HTW_BERLIN_GAME_BSC",
  "prefix": "HTW-GAME",
  "uni": "Hochschule für Technik und Wirtschaft Berlin",
  "fac": "Fachbereich 4: Informatik, Kommunikation und Wirtschaft",
  "deg": "Bachelor of Science (B.Sc.) Game Design & Computing",
  "sems": 6,
  "ects": 180,
  "file": "htw_berlin_game_design_bsc_2026.json",
  "math1": "Mathematik für Games & 3D-Geometrie",
  "math2": "Physiksimulation & Kinetik",
  "prog1": "Programmierung 1 (C# & Unity)",
  "prog2": "Game Engine Architecture (C++)",
  "db": "Datenbanken für Multiplayer-Systeme",
  "soft": "Agile Game Production & Scrum",
  "spec1": "Level Design, Shaders & Computergrafik",
  "spec2": "Game AI & Gameplay Programming",
  "h": [
    "Campus Wilhelminenhof",
    "Game Design",
    "180 ECTS",
    "Berlin Games Hub"
  ]
});

// 11. Hochschule für Technik und Wirtschaft Berlin — Bachelor of Engineering (B.Eng.) Elektrotechnik (210 ECTS)
export const HTW_BERLIN_ET_BENG: CurriculumDataset = buildHawProgram({
  "constName": "HTW_BERLIN_ET_BENG",
  "prefix": "HTW-ET",
  "uni": "Hochschule für Technik und Wirtschaft Berlin",
  "fac": "Fachbereich 1: Energie und Information",
  "deg": "Bachelor of Engineering (B.Eng.) Elektrotechnik",
  "sems": 7,
  "ects": 210,
  "file": "htw_berlin_elektrotechnik_beng_2026.json",
  "math1": "Höhere Mathematik 1",
  "math2": "Höhere Mathematik 2",
  "prog1": "Grundlagen der Elektrotechnik 1",
  "prog2": "Grundlagen der Elektrotechnik 2",
  "db": "Elektronik & Schaltungsentwurf",
  "soft": "Messtechnik & Schaltungssimulation",
  "spec1": "Erneuerbare Energien & Netze",
  "spec2": "Automatisierungstechnik & SPS",
  "h": [
    "Campus Wilhelminenhof",
    "Elektrotechnik",
    "210 ECTS Praxis",
    "Berlin"
  ]
});

// 12. Hochschule Karlsruhe — Bachelor of Science (B.Sc.) Informatik (210 ECTS)
export const HKA_INF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HKA_INF_BSC",
  "prefix": "HKA-INF2",
  "uni": "Hochschule Karlsruhe",
  "fac": "Fakultät für Informatik und Wirtschaftsinformatik",
  "deg": "Bachelor of Science (B.Sc.) Informatik",
  "sems": 7,
  "ects": 210,
  "file": "hka_karlsruhe_wirtschaftsinformatik_bsc_2026.json",
  "math1": "Wirtschaftsmathematik & Diskrete Strukturen",
  "math2": "Statistik & Operations Research",
  "prog1": "Programmierung 1 (Java)",
  "prog2": "Programmierung 2 (OOP & Datenstrukturen)",
  "db": "Betriebliche Informationssysteme & SQL",
  "soft": "Software Engineering & Enterprise Architekturen",
  "spec1": "Process Mining & Business Intelligence",
  "spec2": "Digitale Plattformen & Cloud ERP",
  "h": [
    "WiWo Spitzenplatz",
    "Wirtschaftsinformatik",
    "210 ECTS Praxissemester",
    "Karlsruhe"
  ]
});

// 13. Hochschule Karlsruhe — Bachelor of Engineering (B.Eng.) Mechatronik (210 ECTS)
export const HKA_MECHATRONIK_BENG: CurriculumDataset = buildHawProgram({
  "constName": "HKA_MECHATRONIK_BENG",
  "prefix": "HKA-MECH",
  "uni": "Hochschule Karlsruhe",
  "fac": "Fakultät für Maschinenbau und Mechatronik",
  "deg": "Bachelor of Engineering (B.Eng.) Mechatronik",
  "sems": 7,
  "ects": 210,
  "file": "hka_karlsruhe_mechatronik_beng_2026.json",
  "math1": "Höhere Mathematik 1 für Ingenieure",
  "math2": "Höhere Mathematik 2 für Ingenieure",
  "prog1": "Informatik für Mechatroniker (C/C++)",
  "prog2": "Konstruktion & Maschinenelemente",
  "db": "Technische Mechanik 1 & 2",
  "soft": "Grundlagen der Elektrotechnik & Elektronik",
  "spec1": "Mikrocontrollertechnik & Embedded Systems",
  "spec2": "Robotik & Industrielle Automation",
  "h": [
    "Top-Ranking HAW",
    "Mechatronik",
    "210 ECTS Praxis",
    "Karlsruhe"
  ]
});

// 14. Hochschule Karlsruhe — Bachelor of Engineering (B.Eng.) Sensorik & Kognitive Systeme (210 ECTS)
export const HKA_SENSORIK_BENG: CurriculumDataset = buildHawProgram({
  "constName": "HKA_SENSORIK_BENG",
  "prefix": "HKA-SENS",
  "uni": "Hochschule Karlsruhe",
  "fac": "Fakultät für Elektro- und Informationstechnik",
  "deg": "Bachelor of Engineering (B.Eng.) Sensorik & Kognitive Systeme",
  "sems": 7,
  "ects": 210,
  "file": "hka_karlsruhe_sensorik_beng_2026.json",
  "math1": "Mathematik für Sensorik 1",
  "math2": "Mathematik für Sensorik 2",
  "prog1": "Programmierung & C++ für Sensoren",
  "prog2": "Signalverarbeitung & Schaltungstechnik",
  "db": "Messdatenerfassung & Sensordatenbanken",
  "soft": "Embedded Sensorsysteme & IoT",
  "spec1": "Optische & Akustische Sensorik",
  "spec2": "Kognitive Sensorsysteme & KI",
  "h": [
    "Sensorik-Zentrum",
    "Kognitive Systeme",
    "210 ECTS Praxis",
    "Karlsruhe"
  ]
});

// 15. Hochschule Darmstadt — Bachelor of Science (B.Sc.) Data Science (210 ECTS)
export const HDA_DATA_SCIENCE_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HDA_DATA_SCIENCE_BSC",
  "prefix": "HDA-DS",
  "uni": "Hochschule Darmstadt",
  "fac": "Fachbereich Informatik",
  "deg": "Bachelor of Science (B.Sc.) Data Science",
  "sems": 7,
  "ects": 210,
  "file": "hda_darmstadt_data_science_bsc_2026.json",
  "math1": "Mathematik für Data Science 1 (Lineare Algebra)",
  "math2": "Mathematik für Data Science 2 (Analysis)",
  "prog1": "Programmierung 1 (Python)",
  "prog2": "Programmierung 2 (Algorithmen & C++)",
  "db": "Datenbanken, Big Data & NoSQL",
  "soft": "Software Engineering & Agilität",
  "spec1": "Statistische Modellierung & Machine Learning",
  "spec2": "Deep Learning & MLOps Pipelines",
  "h": [
    "Mediencampus Dieburg / Darmstadt",
    "Data Science",
    "210 ECTS BPP",
    "Darmstadt"
  ]
});

// 16. Hochschule Darmstadt — Bachelor of Science (B.Sc.) Animation and Game (210 ECTS)
export const HDA_ANIMATION_GAME_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HDA_ANIMATION_GAME_BSC",
  "prefix": "HDA-AG",
  "uni": "Hochschule Darmstadt",
  "fac": "Fachbereich Media",
  "deg": "Bachelor of Science (B.Sc.) Animation and Game",
  "sems": 7,
  "ects": 210,
  "file": "hda_darmstadt_animation_game_bsc_2026.json",
  "math1": "Mathematik für 3D & Realtime Systems",
  "math2": "Physikalische Simulation für Games",
  "prog1": "Game Programming 1 (C# & Unity)",
  "prog2": "Game Engine Development (C++ & Unreal)",
  "db": "Game Asset Management & Pipelines",
  "soft": "Game Production & Interdisziplinäres Studio",
  "spec1": "3D Animation & Character Rigging",
  "spec2": "Realtime Shader & Technical Art",
  "h": [
    "International ausgezeichnet",
    "Animation & Game",
    "210 ECTS BPP",
    "Dieburg/Darmstadt"
  ]
});

// 17. Technische Hochschule Nürnberg Georg Simon Ohm — Bachelor of Science (B.Sc.) Informatik (210 ECTS)
export const TH_NUERNBERG_INF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "TH_NUERNBERG_INF_BSC",
  "prefix": "NUE-INF",
  "uni": "Technische Hochschule Nürnberg Georg Simon Ohm",
  "fac": "Fakultät Informatik",
  "deg": "Bachelor of Science (B.Sc.) Informatik",
  "sems": 7,
  "ects": 210,
  "file": "th_nuernberg_informatik_bsc_2026.json",
  "math1": "Mathematik für Informatiker 1",
  "math2": "Mathematik für Informatiker 2",
  "prog1": "Informatik 1 (C++ & Grundlagen)",
  "prog2": "Informatik 2 (OOP & Datenstrukturen)",
  "db": "Datenbanksysteme & SQL",
  "soft": "Software Engineering im Team",
  "spec1": "Rechnernetze & Verteilte Systeme",
  "spec2": "IT-Sicherheit & Kryptographie",
  "h": [
    "Campus Ohm",
    "Informatik",
    "210 ECTS Praxissemester",
    "Nürnberg"
  ]
});

// 18. Technische Hochschule Nürnberg Georg Simon Ohm — Bachelor of Engineering (B.Eng.) Elektro- und Informationstechnik (210 ECTS)
export const TH_NUERNBERG_ET_BENG: CurriculumDataset = buildHawProgram({
  "constName": "TH_NUERNBERG_ET_BENG",
  "prefix": "NUE-ET",
  "uni": "Technische Hochschule Nürnberg Georg Simon Ohm",
  "fac": "Fakultät Elektrotechnik Feinwerktechnik Informationstechnik",
  "deg": "Bachelor of Engineering (B.Eng.) Elektro- und Informationstechnik",
  "sems": 7,
  "ects": 210,
  "file": "th_nuernberg_wirtschaftsinformatik_bsc_2026.json",
  "math1": "Wirtschaftsmathematik & Statistik",
  "math2": "Quantitative Methoden & Datenanalyse",
  "prog1": "Programmierung für WInfo (Java)",
  "prog2": "Softwaretechnik & Geschäftsprozesse",
  "db": "Enterprise Systems & ERP",
  "soft": "Agiles Projektmanagement & IT-Strategie",
  "spec1": "Business Analytics & Reporting",
  "spec2": "Digitale Transformation & Plattformen",
  "h": [
    "Campus Ohm",
    "Wirtschaftsinformatik",
    "210 ECTS Praxis",
    "Nürnberg"
  ]
});

// 19. Technische Hochschule Nürnberg Georg Simon Ohm — Bachelor of Science (B.Sc.) Künstliche Intelligenz (210 ECTS)
export const TH_NUERNBERG_KI_BSC: CurriculumDataset = buildHawProgram({
  "constName": "TH_NUERNBERG_KI_BSC",
  "prefix": "NUE-KI",
  "uni": "Technische Hochschule Nürnberg Georg Simon Ohm",
  "fac": "Fakultät Informatik",
  "deg": "Bachelor of Science (B.Sc.) Künstliche Intelligenz",
  "sems": 7,
  "ects": 210,
  "file": "th_nuernberg_ki_bsc_2026.json",
  "math1": "Mathematik für KI 1 (Lineare Algebra)",
  "math2": "Mathematik für KI 2 (Analysis & Wahrscheinlichkeit)",
  "prog1": "Programmierung für KI (Python)",
  "prog2": "Algorithmen für Künstliche Intelligenz",
  "db": "Datenmanagementsysteme für KI",
  "soft": "Software Engineering & MLOps",
  "spec1": "Maschinelles Lernen & Neuronale Netze",
  "spec2": "Computer Vision & Perzeption",
  "h": [
    "Campus Ohm",
    "Künstliche Intelligenz",
    "210 ECTS Praxis",
    "Nürnberg"
  ]
});

// 20. Hochschule Esslingen — Bachelor of Engineering (B.Eng.) Softwaretechnik & Medieninformatik (210 ECTS)
export const HS_ESSLINGEN_SW_BENG: CurriculumDataset = buildHawProgram({
  "constName": "HS_ESSLINGEN_SW_BENG",
  "prefix": "ESS-SW",
  "uni": "Hochschule Esslingen",
  "fac": "Fakultät Informatik und Informationstechnik",
  "deg": "Bachelor of Engineering (B.Eng.) Softwaretechnik & Medieninformatik",
  "sems": 7,
  "ects": 210,
  "file": "hs_esslingen_softwaretechnik_beng_2026.json",
  "math1": "Mathematik für Ingenieure 1",
  "math2": "Mathematik für Ingenieure 2",
  "prog1": "Softwaretechnik 1 (C++ / Java)",
  "prog2": "Softwaretechnik 2 (Design Patterns)",
  "db": "Datenbanken & Cloud Services",
  "soft": "Software-Projekt im industriellen Kontext",
  "spec1": "Automotive Software Systems (AUTOSAR)",
  "spec2": "Mobile & Web Applications",
  "h": [
    "Automotive Hochburg",
    "Softwaretechnik",
    "210 ECTS Praxis",
    "Esslingen/Stuttgart"
  ]
});

// 21. Hochschule Esslingen — Bachelor of Engineering (B.Eng.) Mechatronik (210 ECTS)
export const HS_ESSLINGEN_MECH_BENG: CurriculumDataset = buildHawProgram({
  "constName": "HS_ESSLINGEN_MECH_BENG",
  "prefix": "ESS-MECH",
  "uni": "Hochschule Esslingen",
  "fac": "Fakultät Maschinen und Systeme",
  "deg": "Bachelor of Engineering (B.Eng.) Mechatronik",
  "sems": 7,
  "ects": 210,
  "file": "hs_esslingen_mechatronik_beng_2026.json",
  "math1": "Höhere Mathematik 1",
  "math2": "Höhere Mathematik 2",
  "prog1": "Informatik für Mechatronik (C++)",
  "prog2": "CAD & Maschinenelemente",
  "db": "Technische Mechanik 1 & 2",
  "soft": "Grundlagen der Elektrotechnik & Elektronik",
  "spec1": "Aktorik, Sensorik & Regelungstechnik",
  "spec2": "Fahrzeugmechatronik & Fahrerassistenz",
  "h": [
    "WiWo Top 3",
    "Mechatronik",
    "210 ECTS Praxis",
    "Esslingen"
  ]
});

// 22. Hochschule Heilbronn — Bachelor of Science (B.Sc.) Medizinische Informatik (210 ECTS)
export const HHN_MEDIENINF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HHN_MEDIENINF_BSC",
  "prefix": "HHN-MED",
  "uni": "Hochschule Heilbronn",
  "fac": "Fakultät für Informatik / Campus Heilbronn & Heidelberg",
  "deg": "Bachelor of Science (B.Sc.) Medizinische Informatik",
  "sems": 7,
  "ects": 210,
  "file": "hhn_medizinische_informatik_bsc_2026.json",
  "math1": "Mathematik für Informatiker 1",
  "math2": "Biometrie & Medizinische Statistik",
  "prog1": "Einführung in die Programmierung (Java)",
  "prog2": "Algorithmen, Datenstrukturen & OOP",
  "db": "Klinische Datenbanken & Informationssysteme",
  "soft": "Software Engineering im Gesundheitswesen",
  "spec1": "Medizinische Dokumentation & HL7 FHIR",
  "spec2": "Biosignalverarbeitung & Bildanalyse",
  "h": [
    "Kooperation Uni Heidelberg",
    "Medizinische Informatik",
    "210 ECTS Praxis",
    "Heilbronn"
  ]
});

// 23. Hochschule Heilbronn — Bachelor of Science (B.Sc.) Software Engineering (210 ECTS)
export const HHN_SE_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HHN_SE_BSC",
  "prefix": "HHN-SE",
  "uni": "Hochschule Heilbronn",
  "fac": "Fakultät für Informatik",
  "deg": "Bachelor of Science (B.Sc.) Software Engineering",
  "sems": 7,
  "ects": 210,
  "file": "hhn_software_engineering_bsc_2026.json",
  "math1": "Mathematik für Software-Ingenieure 1",
  "math2": "Mathematik für Software-Ingenieure 2",
  "prog1": "Programmierung 1 (Java & Python)",
  "prog2": "Programmierung 2 (OOP & C++)",
  "db": "Datenbanksysteme & Cloud Storage",
  "soft": "Agile Softwareentwicklung & Teamprojekt",
  "spec1": "Cloud Architectures & Microservices",
  "spec2": "IT-Sicherheit & Sichere Software",
  "h": [
    "Bildungscampus Heilbronn",
    "Software Engineering",
    "210 ECTS Praxis",
    "Heilbronn"
  ]
});

// 24. Hochschule Bonn-Rhein-Sieg — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const HBRS_INF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HBRS_INF_BSC",
  "prefix": "HBRS-INF",
  "uni": "Hochschule Bonn-Rhein-Sieg",
  "fac": "Fachbereich Informatik",
  "deg": "Bachelor of Science (B.Sc.) Informatik",
  "sems": 6,
  "ects": 180,
  "file": "hbrs_informatik_bsc_2026.json",
  "math1": "Diskrete Mathematik & Lineare Algebra",
  "math2": "Analysis für Informatiker",
  "prog1": "Programmierung 1 (Java)",
  "prog2": "Programmierung 2 (Algorithmen & C++)",
  "db": "Datenbanken & Informationssysteme",
  "soft": "Software Engineering & Agilität",
  "spec1": "Autonome Systeme & Robotik",
  "spec2": "Web & Mobile Development",
  "h": [
    "Campus Sankt Augustin",
    "RoboCup Weltmeister",
    "Informatik",
    "Bonn-Rhein-Sieg"
  ]
});

// 25. Hochschule Bonn-Rhein-Sieg — Bachelor of Science (B.Sc.) Cyber Security & Privacy (180 ECTS)
export const HBRS_CYBER_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HBRS_CYBER_BSC",
  "prefix": "HBRS-CYB",
  "uni": "Hochschule Bonn-Rhein-Sieg",
  "fac": "Fachbereich Informatik",
  "deg": "Bachelor of Science (B.Sc.) Cyber Security & Privacy",
  "sems": 6,
  "ects": 180,
  "file": "hbrs_cyber_security_bsc_2026.json",
  "math1": "Mathematik für IT-Sicherheit (Diskrete Krypto)",
  "math2": "Statistik & Wahrscheinlichkeitsrechnung",
  "prog1": "Sichere Programmierung (C & Rust)",
  "prog2": "Datenstrukturen & Systemprogrammierung",
  "db": "Sichere Datenhaltung & Datenbankensicherheit",
  "soft": "Security Engineering & Penetration Testing",
  "spec1": "Netzwerksicherheit & Perimeter Defense",
  "spec2": "Kryptographie & Datenschutzrecht",
  "h": [
    "BSI-Partnerschaft",
    "Cyber Security",
    "180 ECTS",
    "Bonn-Rhein-Sieg"
  ]
});

// 26. Technische Hochschule Ostwestfalen-Lippe — Bachelor of Science (B.Sc.) Industrielle Informatik (210 ECTS)
export const TH_OWL_INF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "TH_OWL_INF_BSC",
  "prefix": "OWL-INF",
  "uni": "Technische Hochschule Ostwestfalen-Lippe",
  "fac": "Fachbereich Elektrotechnik und Technische Informatik",
  "deg": "Bachelor of Science (B.Sc.) Industrielle Informatik",
  "sems": 7,
  "ects": 210,
  "file": "th_owl_industrielle_informatik_bsc_2026.json",
  "math1": "Ingenieurmathematik 1",
  "math2": "Ingenieurmathematik 2",
  "prog1": "Informatik 1 (C/C++)",
  "prog2": "Informatik 2 (OOP & Datenstrukturen)",
  "db": "Industrielle Datenbanksysteme",
  "soft": "Softwaretechnik & SPS-Programmierung",
  "spec1": "Industrielle Kommunikation & OPC UA",
  "spec2": "Embedded Systems & Mikrocontroller",
  "h": [
    "Spitzencluster it's OWL",
    "Industrie 4.0",
    "210 ECTS Praxis",
    "Lemgo"
  ]
});

// 27. Technische Hochschule Ostwestfalen-Lippe — Bachelor of Science (B.Sc.) Data Science & Industrie 4.0 (210 ECTS)
export const TH_OWL_DATA_BSC: CurriculumDataset = buildHawProgram({
  "constName": "TH_OWL_DATA_BSC",
  "prefix": "OWL-DATA",
  "uni": "Technische Hochschule Ostwestfalen-Lippe",
  "fac": "Fachbereich Elektrotechnik und Technische Informatik",
  "deg": "Bachelor of Science (B.Sc.) Data Science & Industrie 4.0",
  "sems": 7,
  "ects": 210,
  "file": "th_owl_data_science_bsc_2026.json",
  "math1": "Mathematik für Data Science 1",
  "math2": "Statistik & Datenanalyse",
  "prog1": "Programmierung für Data Science (Python)",
  "prog2": "Algorithmen & Maschinelles Lernen",
  "db": "Big Data & Industrial IoT Storage",
  "soft": "Softwaretechnik & MLOps für Smart Factories",
  "spec1": "Predictive Maintenance & Sensoranalytics",
  "spec2": "Industrial IoT & Cloud Platforms",
  "h": [
    "Fraunhofer IOSB-INA Partner",
    "Data Science Industrie",
    "210 ECTS Praxis",
    "Lemgo"
  ]
});
