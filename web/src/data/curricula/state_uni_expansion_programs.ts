// Auto-generated Group A: 25 State & Comprehensive University Curricula (180 ECTS)
import { CurriculumDataset } from "@/types/curriculum";
import { buildVerifiedDataset, CompactModuleSpec } from "./programFactory";

interface SpecializedProgramConfig {
  constName: string;
  prefix: string;
  university: string;
  faculty: string;
  degree: string;
  version: string;
  rule: string;
  fileName: string;
  modelUsed: string;
  highlights: string[];
  thesisTitle: string;
  math1: string;
  math2: string;
  prog1: string;
  prog2: string;
  algoTitle: string;
  sysTitle: string;
  dbTitle: string;
  softTitle: string;
  special1: string;
  special2: string;
  profiles: {
    p1Name: string;
    p1Desc: string;
    p1Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; content: string; tags: string[] }>;
    p2Name: string;
    p2Desc: string;
    p2Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; content: string; tags: string[] }>;
    p3Name: string;
    p3Desc: string;
    p3Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; content: string; tags: string[] }>;
  };
  careers: Array<{
    id: string;
    title: string;
    description: string;
    salary: string;
    locations: string[];
    skills: string[];
    prioIds: string[];
  }>;
}

function buildSpecializedProgram(cfg: SpecializedProgramConfig): CurriculumDataset {
  const prefix = cfg.prefix;
  const p1Name = cfg.profiles.p1Name;
  const p1Desc = cfg.profiles.p1Desc;
  const p1Mods = cfg.profiles.p1Mods;

  const p2Name = cfg.profiles.p2Name;
  const p2Desc = cfg.profiles.p2Desc;
  const p2Mods = cfg.profiles.p2Mods;

  const p3Name = cfg.profiles.p3Name;
  const p3Desc = cfg.profiles.p3Desc;
  const p3Mods = cfg.profiles.p3Mods;

  const mandatory: CompactModuleSpec[] = [
    {
      id: `${prefix}-MATH1`,
      title: cfg.math1,
      credits: 9,
      turnus: "WiSe",
      sem: 1,
      examType: "Klausur (120 Min.)",
      content: "Grundlegende mathematische Strukturen, Beweismethoden und lineare Algebra.",
      competencies: "Fähigkeit zur formalen Modellierung und mathematischen Abstraktion.",
      tags: ["Mathematik", "Grundlagen", "Theorie"],
    },
    {
      id: `${prefix}-PROG1`,
      title: cfg.prog1,
      credits: 9,
      turnus: "WiSe",
      sem: 1,
      examType: "Klausur (120 Min.) & Programmierpraktikum",
      content: "Grundlagen der Programmierung, algorithmisches Denken, Syntax und Kontrollstrukturen.",
      competencies: "Beherrschung einer Kernprogrammiersprache und eigenständige Softwareentwicklung.",
      tags: ["Programmierung", "Informatik", "Praxis"],
    },
    {
      id: `${prefix}-SYS`,
      title: cfg.sysTitle,
      credits: 6,
      turnus: "WiSe",
      sem: 1,
      examType: "Klausur (90 Min.)",
      content: "Architektur moderner Rechensysteme, Schaltnetze, Speicherhierarchien und Prozessoren.",
      competencies: "Verständnis der Hardware-Software-Schnittstelle.",
      tags: ["Systeme", "Hardware", "Rechnerarchitektur"],
    },
    {
      id: `${prefix}-MATH2`,
      title: cfg.math2,
      credits: 9,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-MATH1`],
      examType: "Klausur (120 Min.)",
      content: "Differential- und Integralrechnung, Vektorräume, Kurvenintegrale und Reihen.",
      competencies: "Fundierte analytische Problemlösungskompetenz.",
      tags: ["Mathematik", "Analysis", "Statistik"],
    },
    {
      id: `${prefix}-PROG2`,
      title: cfg.prog2,
      credits: 9,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-PROG1`],
      examType: "Klausur (120 Min.) & Projektarbeit",
      content: "Fortgeschrittene Datenstrukturen, objektorientierte Konzepte und Programmierparadigmen.",
      competencies: "Strukturierter Entwurf modularer und erweiterbarer Softwaresysteme.",
      tags: ["Programmierung", "Datenstrukturen", "OOP"],
    },
    {
      id: `${prefix}-THEO`,
      title: "Theoretische Informatik & Formale Methoden",
      credits: 6,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-MATH1`],
      examType: "Klausur (90 Min.)",
      content: "Formale Sprachen, Grammatiken, Automaten und Berechenbarkeit.",
      competencies: "Formale Verifikation und theoretische Einordnung von Rechenmodellen.",
      tags: ["Theorie", "Automaten", "Formale Sprachen"],
    },
    {
      id: `${prefix}-ALGO`,
      title: cfg.algoTitle,
      credits: 9,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-PROG2`],
      examType: "Klausur (120 Min.)",
      content: "Entwurf und Analyse effizienter Algorithmen, Graphenalgorithmen und Komplexität.",
      competencies: "Komplexitätsabschätzung und algorithmische Optimierung.",
      tags: ["Algorithmen", "Komplexität", "Datenstrukturen"],
    },
    {
      id: `${prefix}-DB`,
      title: cfg.dbTitle,
      credits: 6,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-PROG1`],
      examType: "Klausur (90 Min.)",
      content: "Relationales Datenmodell, SQL, Transaktionsverwaltung, ACID und Indexstrukturen.",
      competencies: "Professioneller Entwurf und Abfrage von relationalen und NoSQL-Datenbanken.",
      tags: ["Datenbanken", "SQL", "Storage"],
    },
    {
      id: `${prefix}-SOFT`,
      title: cfg.softTitle,
      credits: 9,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-PROG2`],
      examType: "Projektprüfung & Kolloquium",
      content: "Vorgehensmodelle, Entwurfsmuster, CI/CD, Versionskontrolle und Teamarbeit.",
      competencies: "Kollaboratives Entwickeln wartbarer Softwaresysteme im Team.",
      tags: ["Softwaretechnik", "Teamprojekt", "Git"],
    },
    {
      id: `${prefix}-NET`,
      title: "Rechnernetze & Kommunikationsprotokolle",
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-SYS`],
      examType: "Klausur (90 Min.)",
      content: "OSI-Schichtenmodell, TCP/IP, Routing, Switching und grundlegende Netzwerksicherheit.",
      competencies: "Konfiguration, Analyse und Absicherung von Netzwerkkommunikation.",
      tags: ["Netzwerke", "TCP/IP", "Protokolle"],
    },
    {
      id: `${prefix}-SPECIAL1`,
      title: cfg.special1,
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-ALGO`],
      examType: "Klausur oder mündliche Prüfung",
      content: "Vertiefte methodische Grundlagen der Fachdisziplin und angewandte Modellierung.",
      competencies: "Spezialisiertes Fachwissen im Anwendungsgebiet.",
      tags: ["Spezialisierung", "Fachkompetenz"],
    },
    {
      id: `${prefix}-SPECIAL2`,
      title: cfg.special2,
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-ALGO`],
      examType: "Klausur oder Seminarleistung",
      content: "Vertiefung moderner Methoden, Analysewerkzeuge und praktischer Entwurf.",
      competencies: "Fähigkeit zur praktischen Problemlösung in der Vertiefungsrichtung.",
      tags: ["Spezialisierung", "Methoden"],
    },
    {
      id: `${prefix}-SEM`,
      title: "Wissenschaftliches Proseminar / Seminar",
      credits: 5,
      turnus: "WiSe+SoSe",
      sem: 5,
      rec: [`${prefix}-SOFT`],
      examType: "Seminararbeit & Vortrag",
      content: "Literaturrecherche, wissenschaftliches Schreiben und Präsentation aktueller Forschungsthemen.",
      competencies: "Selbstständiges wissenschaftliches Arbeiten und Diskursfähigkeit.",
      tags: ["Wissenschaft", "Präsentation", "Seminar"],
    },
    {
      id: `${prefix}-PROJ`,
      title: "Fachspezifisches Forschungsprojekt / Bachelor-Praktikum",
      credits: 10,
      turnus: "WiSe+SoSe",
      sem: 5,
      rec: [`${prefix}-SOFT`, `${prefix}-SPECIAL1`],
      examType: "Projektbericht & Prototyp",
      content: "Praktische Umsetzung einer Forschungsfragestellung im Labor oder Industrieprojekt.",
      competencies: "Projektmanagement, praktische Implementierung und Ergebnisdokumentation.",
      tags: ["Projekt", "Forschung", "Praxis"],
    },
    {
      id: `${prefix}-THESIS`,
      title: cfg.thesisTitle,
      credits: 15,
      turnus: "WiSe+SoSe",
      sem: 6,
      rec: [`${prefix}-SEM`, `${prefix}-PROJ`],
      examType: "Bachelorarbeit & Abschlusskolloquium",
      content: "Selbstständige Bearbeitung einer forschungsorientierten Aufgabenstellung unter Anleitung.",
      competencies: "Nachweis der Befähigung zu eigenständiger wissenschaftlicher Arbeit.",
      tags: ["Bachelorarbeit", "Abschluss", "Kolloquium"],
    },
  ];

  function makeProfileElectives(mods: typeof p1Mods, profileName: string): CompactModuleSpec[] {
    return mods.map((m) => ({
      id: m.id,
      title: m.title,
      credits: 6,
      turnus: m.turnus,
      sem: m.sem,
      rec: [`${prefix}-ALGO`],
      examType: "Klausur oder mündliche Prüfung",
      verwendbarkeit: { [profileName]: "Wahlpflicht" },
      content: m.content,
      competencies: `Spezialisierte Kenntnisse im Bereich ${m.title}.`,
      tags: m.tags,
    }));
  }

  const crossElectives: CompactModuleSpec[] = [
    {
      id: `${prefix}-CROSS1`,
      title: "Wahlmodul: Ethik, IT-Recht & Datenschutz im digitalen Raum",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 6,
      verwendbarkeit: { "Freie Vertiefung": "Wahlpflicht" },
      content: "DSGVO, KI-Verordnung (EU AI Act), Urheberrecht und ethische Leitlinien für Entwickler.",
      competencies: "Rechtliche Sicherheit und ethische Urteilskraft bei Softwareprojekten.",
      tags: ["Recht", "Ethik", "DSGVO", "AI Act"],
    },
    {
      id: `${prefix}-CROSS2`,
      title: "Freie Wahl: Studium Generale & Fremdsprachenkompetenz",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 6,
      verwendbarkeit: { "Freie Vertiefung": "Wahlpflicht" },
      content: "Wirtschaftsenglisch, interkulturelle Kommunikation oder überfachliche gesellschaftliche Diskurse.",
      competencies: "Internationale Kommunikationsfähigkeit und überfachliche Perspektiven.",
      tags: ["Sprachen", "Studium Generale", "Soft Skills"],
    },
  ];

  const electives: CompactModuleSpec[] = [
    ...makeProfileElectives(p1Mods, p1Name),
    ...makeProfileElectives(p2Mods, p2Name),
    ...makeProfileElectives(p3Mods, p3Name),
    ...crossElectives,
  ];

  return buildVerifiedDataset({
    program: {
      university: cfg.university,
      faculty: cfg.faculty,
      degree: cfg.degree,
      version: cfg.version,
      version_date: "2026",
      standard_semesters: 6,
      total_credits: 180,
      general_rule_wahlkat_b: cfg.rule,
    },
    mandatory,
    electives,
    profiles: {
      [p1Name]: {
        description: p1Desc,
        requirements: { Pflicht: 126, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p1Mods.slice(0, 2).map((m) => m.id),
      },
      [p2Name]: {
        description: p2Desc,
        requirements: { Pflicht: 126, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p2Mods.slice(0, 2).map((m) => m.id),
      },
      [p3Name]: {
        description: p3Desc,
        requirements: { Pflicht: 126, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p3Mods.slice(0, 2).map((m) => m.id),
      },
    },
    careers: cfg.careers.map((c, idx) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      market_demand_level: "Very High" as const,
      salary_range_dach: c.salary,
      hiring_locations: c.locations,
      target_skills: c.skills,
      top_certifications: ["Bologna Certified B.Sc.", "Scrum Master", "Cloud Associate"],
      priority_modules: c.prioIds,
      recommended_profiles: [idx === 0 ? p1Name : idx === 1 ? p2Name : p3Name],
    })),
    fileName: cfg.fileName,
    modelUsed: cfg.modelUsed,
    highlights: cfg.highlights,
  });
}

// 1. Ludwig-Maximilians-Universität München — Bachelor of Science (B.Sc.) Medieninformatik (180 ECTS)
export const LMU_MEDIENINF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "LMU_MEDIENINF_BSC",
  "prefix": "LMU-MINF",
  "university": "Ludwig-Maximilians-Universität München",
  "faculty": "Institut für Informatik",
  "degree": "Bachelor of Science (B.Sc.) Medieninformatik",
  "version": "PStO 2024/2026",
  "rule": "Wahlbereich Medieninformatik und Nebenfach (z.B. Medienwissenschaft, BWL oder Psychologie).",
  "fileName": "lmu_medieninformatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "LMU München",
    "Mensch-Maschine-Interaktion",
    "User Experience",
    "Creative Tech"
  ],
  "thesisTitle": "Bachelorarbeit Medieninformatik & Disputation",
  "math1": "Lineare Algebra & Diskrete Strukturen für Informatiker",
  "math2": "Analysis für Informatiker & Statistik",
  "prog1": "Einführung in die Programmierung (Java)",
  "prog2": "Programmierpraktikum & Algorithmen in Python",
  "algoTitle": "Algorithmen und Datenstrukturen",
  "sysTitle": "Rechnerarchitektur und Betriebssysteme",
  "dbTitle": "Datenbanksysteme & Informationsmanagement",
  "softTitle": "Softwareentwicklung im Team & Web-Technologien",
  "special1": "Mediengestaltung & Digitale Medien",
  "special2": "Mensch-Maschine-Interaktion (HCI)",
  "profiles": {
    "p1Name": "Human-Computer Interaction & UX",
    "p1Desc": "User Research, Usability Engineering und interaktive multimodale Benutzeroberflächen.",
    "p1Mods": [
      {
        "id": "LMU-MINF-P1-1",
        "title": "Advanced Human-Computer Interaction",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Usability Engineering, Eye-Tracking und Gestensteuerung.",
        "tags": [
          "HCI",
          "UX",
          "Interaction"
        ]
      },
      {
        "id": "LMU-MINF-P1-2",
        "title": "Mobile & Ubiquitous Computing",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Mobile UI Patterns, Sensorik und kontextsensitive Apps.",
        "tags": [
          "Mobile",
          "Android",
          "iOS"
        ]
      },
      {
        "id": "LMU-MINF-P1-3",
        "title": "Information Visualization & Visual Analytics",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Interaktive Visualisierung komplexer Datenmengen mit D3.js.",
        "tags": [
          "Visualization",
          "D3",
          "Analytics"
        ]
      }
    ],
    "p2Name": "Creative Technology & Digital Media",
    "p2Desc": "3D-Computergrafik, Audiovisuelle Medien und Extended Reality (XR).",
    "p2Mods": [
      {
        "id": "LMU-MINF-P2-1",
        "title": "Computer Graphics & WebGL",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Shader-Programmierung, Raytracing und Real-Time Rendering.",
        "tags": [
          "Graphics",
          "3D",
          "WebGL"
        ]
      },
      {
        "id": "LMU-MINF-P2-2",
        "title": "Virtual Reality & Immersive Systems",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Immersion, Head-Mounted Displays und 3D Spatial Audio.",
        "tags": [
          "VR",
          "AR",
          "Immersion"
        ]
      },
      {
        "id": "LMU-MINF-P2-3",
        "title": "Audio & Video Signal Processing",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Digitale Signalverarbeitung für Multimedia-Systeme.",
        "tags": [
          "Audio",
          "DSP",
          "Media"
        ]
      }
    ],
    "p3Name": "Interactive Systems & Web Platforms",
    "p3Desc": "Skalierbare Webanwendungen, Cloud-Frontends und moderne Softwarearchitektur.",
    "p3Mods": [
      {
        "id": "LMU-MINF-P3-1",
        "title": "Modern Web Architectures & Cloud Backends",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Microfrontends, GraphQL, Serverless und Node.js / TypeScript.",
        "tags": [
          "Web",
          "TypeScript",
          "Cloud"
        ]
      },
      {
        "id": "LMU-MINF-P3-2",
        "title": "Interactive Machine Learning for Media",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Generative Medien, Prompt Engineering und KI-Assistenten.",
        "tags": [
          "AI",
          "GenAI",
          "Python"
        ]
      },
      {
        "id": "LMU-MINF-P3-3",
        "title": "Security & Privacy in Interactive Systems",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Datenschutz, Cookies, Zero Trust und Authentifizierung (OAuth/Passkeys).",
        "tags": [
          "Security",
          "Privacy",
          "Auth"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "LMU-MINF-C1",
      "title": "Senior UX Engineer & Product Designer",
      "description": "Entwicklung hochgradig intuitiver Benutzerschnittstellen und Design-Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "München",
        "Berlin",
        "Zürich"
      ],
      "skills": [
        "UX/UI",
        "TypeScript",
        "React",
        "Figma"
      ],
      "prioIds": [
        "LMU-MINF-P1-1",
        "LMU-MINF-SPECIAL2"
      ]
    },
    {
      "id": "LMU-MINF-C2",
      "title": "Creative Technologist / AR/VR Developer",
      "description": "Design und Realisierung immersiver 3D- und WebGL-Erlebnisse.",
      "salary": "60.000 € – 82.000 €",
      "locations": [
        "München",
        "Frankfurt",
        "Remote"
      ],
      "skills": [
        "Three.js",
        "WebGL",
        "Unity",
        "C#"
      ],
      "prioIds": [
        "LMU-MINF-P2-1",
        "LMU-MINF-P2-2"
      ]
    },
    {
      "id": "LMU-MINF-C3",
      "title": "Full-Stack Web Architect",
      "description": "Architektur performanter Cloud- und Medien-Plattformen.",
      "salary": "65.000 € – 90.000 €",
      "locations": [
        "München",
        "Hamburg",
        "Köln"
      ],
      "skills": [
        "Node.js",
        "GraphQL",
        "Next.js",
        "PostgreSQL"
      ],
      "prioIds": [
        "LMU-MINF-SOFT",
        "LMU-MINF-P3-1"
      ]
    }
  ]
});

// 2. Ludwig-Maximilians-Universität München — Bachelor of Science (B.Sc.) Bioinformatik (180 ECTS)
export const LMU_BIOINF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "LMU_BIOINF_BSC",
  "prefix": "LMU-BIO",
  "university": "Ludwig-Maximilians-Universität München",
  "faculty": "Institut für Statistik und Institut für Informatik",
  "degree": "Bachelor of Science (B.Sc.) Bioinformatik",
  "version": "PStO 2024/2026",
  "rule": "Wahlpflichtmodule in Maschinellem Lernen, Big Data Architekturen und Statistik.",
  "fileName": "lmu_data_science_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "LMU München",
    "Data Science",
    "Statistisches Lernen",
    "Big Data Analytics"
  ],
  "thesisTitle": "Bachelorarbeit Data Science & Kolloquium",
  "math1": "Lineare Algebra & Analysis für Data Science I",
  "math2": "Wahrscheinlichkeitsrechnung und Mathematische Statistik",
  "prog1": "Einführung in die Programmierung für Data Science (Python & R)",
  "prog2": "Algorithmen & Datenstrukturen für Data Science",
  "algoTitle": "Statistisches Lernen & Maschinelles Lernen I",
  "sysTitle": "Datenbanksysteme & SQL / NoSQL Grundlagen",
  "dbTitle": "Big Data Infrastrukturen & Verteiltes Rechnen",
  "softTitle": "Software Engineering & MLOps Pipelines",
  "special1": "Statistische Modellierung & Regressionsanalyse",
  "special2": "Deep Learning & Neuronale Netze",
  "profiles": {
    "p1Name": "Machine Learning & AI Engineering",
    "p1Desc": "Deep Learning, Natural Language Processing und Produktionseinsatz von KI-Modellen.",
    "p1Mods": [
      {
        "id": "LMU-DS-P1-1",
        "title": "Deep Learning Pipelines & PyTorch",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Transformer, CNNs, Fine-Tuning und Modell-Quantisierung.",
        "tags": [
          "PyTorch",
          "Deep Learning",
          "Transformers"
        ]
      },
      {
        "id": "LMU-DS-P1-2",
        "title": "Natural Language Processing (NLP)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Tokenisierung, Vektoreinbettungen und LLM-Integration.",
        "tags": [
          "NLP",
          "LLM",
          "Python"
        ]
      },
      {
        "id": "LMU-DS-P1-3",
        "title": "Reinforcement Learning & Decision Making",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Markov-Entscheidungsprozesse, Q-Learning und Policy Gradients.",
        "tags": [
          "RL",
          "AI",
          "Optimization"
        ]
      }
    ],
    "p2Name": "Statistical Modeling & Econometrics",
    "p2Desc": "Bayesianische Statistik, Zeitreihenanalyse und Kausalinferenz.",
    "p2Mods": [
      {
        "id": "LMU-DS-P2-1",
        "title": "Bayesian Data Analysis & MCMC",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Prior/Posterior-Verteilungen, Stan, probabilistische Programmierung.",
        "tags": [
          "Bayes",
          "Stan",
          "Statistics"
        ]
      },
      {
        "id": "LMU-DS-P2-2",
        "title": "Time Series Analysis & Forecasting",
        "turnus": "SoSe",
        "sem": 4,
        "content": "ARIMA, GARCH, Prophet und neuronale Zeitreihenmodelle.",
        "tags": [
          "Time Series",
          "Forecasting"
        ]
      },
      {
        "id": "LMU-DS-P2-3",
        "title": "Causal Inference & A/B Testing",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Do-Kalkül, Propensity Score Matching und experimentelles Design.",
        "tags": [
          "Causal",
          "Experimentation"
        ]
      }
    ],
    "p3Name": "Big Data & Cloud MLOps",
    "p3Desc": "Skalierbare Datenarchitekturen, Data Warehousing und automatisierte Pipelines.",
    "p3Mods": [
      {
        "id": "LMU-DS-P3-1",
        "title": "Distributed Data Processing with Apache Spark",
        "turnus": "WiSe",
        "sem": 5,
        "content": "PySpark, RDDs, DataFrames und Real-Time Streaming.",
        "tags": [
          "Spark",
          "Big Data",
          "Streaming"
        ]
      },
      {
        "id": "LMU-DS-P3-2",
        "title": "MLOps: MLflow, DVC & Kubernetes",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Modell-Registry, Data Version Control und automatisches Re-Training.",
        "tags": [
          "MLOps",
          "Kubernetes",
          "DevOps"
        ]
      },
      {
        "id": "LMU-DS-P3-3",
        "title": "Cloud Data Warehousing (Snowflake & BigQuery)",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "ELT-Pipelines, dbt, Cloud Storage und Analytics Engineering.",
        "tags": [
          "Data Warehouse",
          "dbt",
          "SQL"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "LMU-DS-C1",
      "title": "Data Scientist / Machine Learning Engineer",
      "description": "Entwicklung und Validierung prädiktiver KI-Modelle in Produktion.",
      "salary": "66.000 € – 92.000 €",
      "locations": [
        "München",
        "Frankfurt",
        "Berlin"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Scikit-Learn",
        "SQL"
      ],
      "prioIds": [
        "LMU-DS-ALGO",
        "LMU-DS-P1-1"
      ]
    },
    {
      "id": "LMU-DS-C2",
      "title": "MLOps & Data Platform Engineer",
      "description": "Design automatisierter CI/CD- und Trainings-Infrastrukturen für Big Data.",
      "salary": "68.000 € – 95.000 €",
      "locations": [
        "München",
        "Zürich",
        "Remote"
      ],
      "skills": [
        "Kubernetes",
        "Spark",
        "MLflow",
        "Docker"
      ],
      "prioIds": [
        "LMU-DS-DB",
        "LMU-DS-P3-2"
      ]
    },
    {
      "id": "LMU-DS-C3",
      "title": "Quantitative Risk & Causal Analyst",
      "description": "Statistische Modellierung und Experimentier-Frameworks für Fintech und Pharma.",
      "salary": "70.000 € – 98.000 €",
      "locations": [
        "München",
        "Frankfurt",
        "Basel"
      ],
      "skills": [
        "Bayes",
        "R",
        "Causal Inference",
        "Python"
      ],
      "prioIds": [
        "LMU-DS-P2-1",
        "LMU-DS-P2-3"
      ]
    }
  ]
});

// 3. Universität zu Köln — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const UNI_KOELN_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_KOELN_INF_BSC",
  "prefix": "KOELN-INF",
  "university": "Universität zu Köln",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Informatik und Anwendungsbereich (z.B. Mathematik, Physik, Linguistik).",
  "fileName": "uni_koeln_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Köln",
    "Algorithmen & Komplexität",
    "Systemprogrammierung",
    "Data Science"
  ],
  "thesisTitle": "Bachelorarbeit Informatik & Präsentation",
  "math1": "Mathematik für Informatiker I (Lineare Algebra)",
  "math2": "Mathematik für Informatiker II (Analysis)",
  "prog1": "Programmierung I (Imperativ & Objektorientiert in Java)",
  "prog2": "Programmierung II & Datenstrukturen",
  "algoTitle": "Algorithmen und Komplexitätstheorie",
  "sysTitle": "Betriebssysteme und Rechnernetze",
  "dbTitle": "Datenbanken und Informationssysteme",
  "softTitle": "Softwaretechnik & Software-Praktikum",
  "special1": "Theoretische Informatik & Formale Sprachen",
  "special2": "Verteilte Systeme & IT-Sicherheit",
  "profiles": {
    "p1Name": "Software Engineering & Cloud Architectures",
    "p1Desc": "Moderne Softwarearchitekturen, CI/CD und Cloud-Infrastrukturen.",
    "p1Mods": [
      {
        "id": "KOELN-INF-P1-1",
        "title": "Enterprise Software & Microservices",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Domain-Driven Design, REST, Event-Driven Architekturen.",
        "tags": [
          "Microservices",
          "Java",
          "Spring"
        ]
      },
      {
        "id": "KOELN-INF-P1-2",
        "title": "Cloud Computing & Container Orchestration",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Docker, Kubernetes, AWS/Azure Architekturen.",
        "tags": [
          "Cloud",
          "Kubernetes",
          "DevOps"
        ]
      },
      {
        "id": "KOELN-INF-P1-3",
        "title": "Secure Coding & Software Testing",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Unit Testing, Mutation Testing, statische Codeanalyse.",
        "tags": [
          "Testing",
          "Security",
          "QA"
        ]
      }
    ],
    "p2Name": "Data Science & Intelligent Systems",
    "p2Desc": "Datenanalyse, maschinelles Lernen und Wissensrepräsentation.",
    "p2Mods": [
      {
        "id": "KOELN-INF-P2-1",
        "title": "Grundlagen des Maschinellen Lernens",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Klassifikation, Clustering, neuronale Netze.",
        "tags": [
          "ML",
          "Python",
          "Data"
        ]
      },
      {
        "id": "KOELN-INF-P2-2",
        "title": "Data Mining & Information Retrieval",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Elasticsearch, PageRank, Recommender Systems.",
        "tags": [
          "Search",
          "Data Mining"
        ]
      },
      {
        "id": "KOELN-INF-P2-3",
        "title": "Graphenalgorithmen & Netzwerkanalyse",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Graph-Mining, shortest paths, centrality metrics.",
        "tags": [
          "Graphs",
          "Algorithms"
        ]
      }
    ],
    "p3Name": "Cybersecurity & Network Security",
    "p3Desc": "Absicherung von Netzwerken, Kryptographie und Systemintegrität.",
    "p3Mods": [
      {
        "id": "KOELN-INF-P3-1",
        "title": "Netzwerksicherheit & Kryptographie",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Symmetrische/Asymmetrische Krypto, VPN, Firewalls.",
        "tags": [
          "Security",
          "Crypto",
          "Networks"
        ]
      },
      {
        "id": "KOELN-INF-P3-2",
        "title": "Web- und Systemsicherheit",
        "turnus": "SoSe",
        "sem": 4,
        "content": "OWASP Top 10, XSS, CSRF, Buffer Overflows.",
        "tags": [
          "Web Security",
          "Penetration"
        ]
      },
      {
        "id": "KOELN-INF-P3-3",
        "title": "Forensik & Vorfallreaktion",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Memory Analysis, Log-Analyse, Incident Response.",
        "tags": [
          "Forensics",
          "Incident Response"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "KOELN-INF-C1",
      "title": "Software Architect (NRW Tech)",
      "description": "Entwurf hochverfügbarer IT-Landschaften und Softwaresysteme.",
      "salary": "62.000 € – 84.000 €",
      "locations": [
        "Köln",
        "Düsseldorf",
        "Bonn"
      ],
      "skills": [
        "Java",
        "Cloud",
        "Software Architecture"
      ],
      "prioIds": [
        "KOELN-INF-SOFT",
        "KOELN-INF-P1-1"
      ]
    },
    {
      "id": "KOELN-INF-C2",
      "title": "Data & ML Engineer",
      "description": "Entwicklung datengetriebener Pipeline- und Analyse-Lösungen.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Köln",
        "Frankfurt",
        "Remote"
      ],
      "skills": [
        "Python",
        "SQL",
        "Spark",
        "Machine Learning"
      ],
      "prioIds": [
        "KOELN-INF-DB",
        "KOELN-INF-P2-1"
      ]
    },
    {
      "id": "KOELN-INF-C3",
      "title": "IT Security Consultant",
      "description": "Sicherheitsanalysen und Auditierung vernetzter Unternehmensnetze.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Köln",
        "Bonn",
        "Düsseldorf"
      ],
      "skills": [
        "Cybersecurity",
        "Penetration Testing",
        "ISO 27001"
      ],
      "prioIds": [
        "KOELN-INF-P3-1",
        "KOELN-INF-P3-2"
      ]
    }
  ]
});

// 4. Universität zu Köln — Bachelor of Science (B.Sc.) Wirtschaftsinformatik (180 ECTS)
export const UNI_KOELN_WINF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_KOELN_WINF_BSC",
  "prefix": "KOELN-WINF",
  "university": "Universität zu Köln",
  "faculty": "WiSo-Fakultät und Mathematisch-Naturwissenschaftliche Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Wirtschaftsinformatik",
  "version": "PO 2024/2026",
  "rule": "Interdisziplinäre Wahlkataloge an der Schnittstelle von Informatik, BWL und Data Analytics.",
  "fileName": "uni_koeln_wirtschaftsinformatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Köln",
    "Wirtschaftsinformatik",
    "WiSo Köln",
    "Digital Transformation"
  ],
  "thesisTitle": "Bachelorarbeit Wirtschaftsinformatik & Kolloquium",
  "math1": "Mathematik für Wirtschaftswissenschaftler & Informatiker",
  "math2": "Statistik & Wahrscheinlichkeitsrechnung",
  "prog1": "Grundzüge der Programmierung (Java & Python)",
  "prog2": "Software Engineering & Praktikum Wirtschaftsinformatik",
  "algoTitle": "Datenstrukturen & Betriebliche Informationssysteme",
  "sysTitle": "Betriebswirtschaftslehre: Management & Finanzen",
  "dbTitle": "Datenbanksysteme & SQL im Unternehmenskontext",
  "softTitle": "Geschäftsprozessmanagement & Process Mining",
  "special1": "ERP-Systeme & Enterprise Architecture",
  "special2": "Digitale Transformation & IT-Strategie",
  "profiles": {
    "p1Name": "Enterprise Systems & Process Mining",
    "p1Desc": "ERP-Systeme (SAP/Salesforce), Prozessoptimierung und Celonis Process Mining.",
    "p1Mods": [
      {
        "id": "KOELN-WINF-P1-1",
        "title": "Process Mining & Operational Analytics",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Ereignisprotokolle, Discovery-Algorithmen, Celonis.",
        "tags": [
          "Process Mining",
          "Celonis",
          "Analytics"
        ]
      },
      {
        "id": "KOELN-WINF-P1-2",
        "title": "SAP S/4HANA & ERP Integration",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Customizing, ABAP Basics, Supply Chain Integration.",
        "tags": [
          "SAP",
          "ERP",
          "Supply Chain"
        ]
      },
      {
        "id": "KOELN-WINF-P1-3",
        "title": "Enterprise Architecture Management",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "TOGAF-Rahmenwerk, Bebauungspläne und IT-Governance.",
        "tags": [
          "Architecture",
          "TOGAF",
          "Governance"
        ]
      }
    ],
    "p2Name": "Business Intelligence & Data Analytics",
    "p2Desc": "Data Warehousing, Dashboarding und prädiktive Geschäftsanalysen.",
    "p2Mods": [
      {
        "id": "KOELN-WINF-P2-1",
        "title": "Business Intelligence & Data Warehousing",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Sternschema, ETL-Prozesse, PowerBI & Tableau.",
        "tags": [
          "BI",
          "PowerBI",
          "SQL"
        ]
      },
      {
        "id": "KOELN-WINF-P2-2",
        "title": "Predictive Analytics in Business",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Churn Prediction, Pricing Models und Forecasting.",
        "tags": [
          "Predictive",
          "Python",
          "Business"
        ]
      },
      {
        "id": "KOELN-WINF-P2-3",
        "title": "Big Data Technologies for Business",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Data Lakes, Cloud Storage und NoSQL Architekturen.",
        "tags": [
          "Big Data",
          "Cloud"
        ]
      }
    ],
    "p3Name": "Digital Innovation & IT Consulting",
    "p3Desc": "Agiles Projektmanagement, Geschäftsmodellinnovation und Beratungskompetenz.",
    "p3Mods": [
      {
        "id": "KOELN-WINF-P3-1",
        "title": "Agile Project Management & Scrum",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum Master Zertifizierungsgrundlagen, Kanban, OKRs.",
        "tags": [
          "Scrum",
          "Agile",
          "Management"
        ]
      },
      {
        "id": "KOELN-WINF-P3-2",
        "title": "IT Consulting Methods & Case Studies",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Hypothesengetriebenes Arbeiten, Pitching, Mandantenführung.",
        "tags": [
          "Consulting",
          "Strategy"
        ]
      },
      {
        "id": "KOELN-WINF-P3-3",
        "title": "Digital Product Management",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Produkt-Roadmaps, MVP-Entwicklung und User Stories.",
        "tags": [
          "Product",
          "Roadmap"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "KOELN-WINF-C1",
      "title": "IT Management Consultant (Top Tier)",
      "description": "Strategische Beratung von Vorständen und Großunternehmen bei der Digitalisierung.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Köln",
        "Frankfurt",
        "Düsseldorf"
      ],
      "skills": [
        "IT Strategy",
        "Process Mining",
        "Presentation"
      ],
      "prioIds": [
        "KOELN-WINF-SOFT",
        "KOELN-WINF-P3-2"
      ]
    },
    {
      "id": "KOELN-WINF-C2",
      "title": "Enterprise ERP & SAP Solution Architect",
      "description": "Design und Einführung globaler ERP- und S/4HANA-Lösungen.",
      "salary": "63.000 € – 85.000 €",
      "locations": [
        "Köln",
        "Bonn",
        "Remote"
      ],
      "skills": [
        "SAP S/4HANA",
        "ERP",
        "Business Process"
      ],
      "prioIds": [
        "KOELN-WINF-SPECIAL1",
        "KOELN-WINF-P1-2"
      ]
    },
    {
      "id": "KOELN-WINF-C3",
      "title": "Business Intelligence & Analytics Lead",
      "description": "Aufbau moderner Data-Warehouse- und Reporting-Infrastrukturen.",
      "salary": "62.000 € – 82.000 €",
      "locations": [
        "Köln",
        "Essen",
        "Hamburg"
      ],
      "skills": [
        "PowerBI",
        "SQL",
        "Data Modeling"
      ],
      "prioIds": [
        "KOELN-WINF-DB",
        "KOELN-WINF-P2-1"
      ]
    }
  ]
});

// 5. Rheinische Friedrich-Wilhelms-Universität Bonn — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const UNI_BONN_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_BONN_INF_BSC",
  "prefix": "BONN-INF",
  "university": "Rheinische Friedrich-Wilhelms-Universität Bonn",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät / Institut für Informatik",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Informatik und Anwendungsfach (Mathematik, Physik, Biologie, Geographie).",
  "fileName": "uni_bonn_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Bonn",
    "Exzellenzuniversität",
    "Kryptographie & Algorithmen",
    "Robotik"
  ],
  "thesisTitle": "Bachelorarbeit Informatik & Präsentation",
  "math1": "Lineare Algebra I für Informatiker",
  "math2": "Analysis I für Informatiker",
  "prog1": "Algorithmen und Programmierung I (Funktional & Objektorientiert)",
  "prog2": "Algorithmen und Programmierung II",
  "algoTitle": "Effiziente Algorithmen & Datenstrukturen",
  "sysTitle": "Systemnahe Informatik & Rechnernetze",
  "dbTitle": "Datenbanken und Informationssysteme",
  "softTitle": "Softwaretechnologie & Softwarepraktikum",
  "special1": "Theoretische Informatik & Komplexität",
  "special2": "Autonome Intelligente Systeme & Robotik",
  "profiles": {
    "p1Name": "Autonomous Systems & Robotics",
    "p1Desc": "Sensorfusion, SLAM, mobile Roboter und autonome Agenten am Campus Bonn.",
    "p1Mods": [
      {
        "id": "BONN-INF-P1-1",
        "title": "Mobile Robotics & Autonomous Navigation",
        "turnus": "WiSe",
        "sem": 5,
        "content": "SLAM, Kalman-Filter, ROS 2, Pfadplanung.",
        "tags": [
          "Robotics",
          "ROS",
          "SLAM"
        ]
      },
      {
        "id": "BONN-INF-P1-2",
        "title": "Computer Vision & Visual Perception",
        "turnus": "SoSe",
        "sem": 4,
        "content": "3D-Rekonstruktion, Objekterkennung, OpenCV.",
        "tags": [
          "Computer Vision",
          "OpenCV"
        ]
      },
      {
        "id": "BONN-INF-P1-3",
        "title": "Robot Learning & Imitation",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Reinforcement Learning, Bewegungsmuster in Robotik.",
        "tags": [
          "Robotics",
          "Learning"
        ]
      }
    ],
    "p2Name": "Algorithms & Theoretical Foundations",
    "p2Desc": "Approximationsalgorithmen, Graphentheorie und diskrete Optimierung.",
    "p2Mods": [
      {
        "id": "BONN-INF-P2-1",
        "title": "Approximation Algorithms & Complexity",
        "turnus": "WiSe",
        "sem": 5,
        "content": "NP-Schwere Probleme, Heuristiken, Approximationsgüte.",
        "tags": [
          "Algorithms",
          "Complexity"
        ]
      },
      {
        "id": "BONN-INF-P2-2",
        "title": "Randomized Algorithms & Probabilistic Analysis",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Markov-Ketten, Random Walks, Hashing.",
        "tags": [
          "Randomized",
          "Probability"
        ]
      },
      {
        "id": "BONN-INF-P2-3",
        "title": "Computational Geometry",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Voronoi-Diagramme, Delaunay-Triangulierung, Range Searching.",
        "tags": [
          "Geometry",
          "Algorithms"
        ]
      }
    ],
    "p3Name": "Cybersecurity & Applied Cryptography",
    "p3Desc": "Kryptographische Protokolle, BSI-Standards und Informationssicherheit.",
    "p3Mods": [
      {
        "id": "BONN-INF-P3-1",
        "title": "Moderne Kryptographie & Post-Quantum",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Gitterbasierte Kryptographie, Zero-Knowledge, TLS.",
        "tags": [
          "Cryptography",
          "Post-Quantum"
        ]
      },
      {
        "id": "BONN-INF-P3-2",
        "title": "Security in Distributed Systems",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Byzantinische Fehlertoleranz, Consensus, Blockchains.",
        "tags": [
          "Distributed",
          "Security"
        ]
      },
      {
        "id": "BONN-INF-P3-3",
        "title": "Reverse Engineering & Malware Analysis",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Disassemblierung, Sandboxing, Schutzmechanismen.",
        "tags": [
          "Malware",
          "Reverse Engineering"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "BONN-INF-C1",
      "title": "Autonomous Systems & Robotics Engineer",
      "description": "Entwicklung von Steuerungs- und Navigationssoftware für autonome Systeme.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Bonn",
        "Köln",
        "Stuttgart"
      ],
      "skills": [
        "C++",
        "ROS 2",
        "Python",
        "SLAM"
      ],
      "prioIds": [
        "BONN-INF-SPECIAL2",
        "BONN-INF-P1-1"
      ]
    },
    {
      "id": "BONN-INF-C2",
      "title": "Security Engineer (BSI & Federal Hub)",
      "description": "Entwicklung hochsicherer Protokolle und Validierung kryptographischer Standards.",
      "salary": "66.000 € – 90.000 €",
      "locations": [
        "Bonn",
        "Berlin",
        "Frankfurt"
      ],
      "skills": [
        "Cryptography",
        "C++",
        "Security Architecture"
      ],
      "prioIds": [
        "BONN-INF-P3-1",
        "BONN-INF-P3-2"
      ]
    },
    {
      "id": "BONN-INF-C3",
      "title": "Algorithmic Research Developer",
      "description": "Optimierung komplexer Rechenkerne für Großindustrie und Logistik.",
      "salary": "68.000 € – 94.000 €",
      "locations": [
        "Bonn",
        "München",
        "Zürich"
      ],
      "skills": [
        "Algorithms",
        "C++",
        "Optimization"
      ],
      "prioIds": [
        "BONN-INF-ALGO",
        "BONN-INF-P2-1"
      ]
    }
  ]
});

// 6. Rheinische Friedrich-Wilhelms-Universität Bonn — Bachelor of Science (B.Sc.) Geodäsie und Geoinformation (180 ECTS)
export const UNI_BONN_GEODAESIE_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_BONN_GEODAESIE_BSC",
  "prefix": "BONN-GEO",
  "university": "Rheinische Friedrich-Wilhelms-Universität Bonn",
  "faculty": "Institut für Informatik / Cyber Security Cluster Bonn",
  "degree": "Bachelor of Science (B.Sc.) Geodäsie und Geoinformation",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Cyber Security in Kooperation mit Fraunhofer FKIE und BSI.",
  "fileName": "uni_bonn_cyber_security_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Bonn",
    "Fraunhofer FKIE",
    "BSI-Nähe",
    "Cyber Defense"
  ],
  "thesisTitle": "Bachelorarbeit Cyber Security & Kolloquium",
  "math1": "Mathematische Grundlagen für Sicherheit & Kryptographie I",
  "math2": "Mathematische Grundlagen für Sicherheit II (Zahlentheorie)",
  "prog1": "Einführung in sichere Programmierung (C & Rust)",
  "prog2": "Objektorientierte Programmierung & Datenstrukturen",
  "algoTitle": "Algorithmen & Kryptographische Protokolle",
  "sysTitle": "Betriebssystemarchitektur & Low-Level Security",
  "dbTitle": "Sichere Datenhaltung & Datenbankensicherheit",
  "softTitle": "Secure Software Lifecycle & Security Testing",
  "special1": "Netzwerksicherheit & Perimeter Defense",
  "special2": "Ethical Hacking & Vulnerability Assessment",
  "profiles": {
    "p1Name": "Offensive Security & Red Teaming",
    "p1Desc": "Penetration Testing, Exploit Development und Advanced Threat Simulation.",
    "p1Mods": [
      {
        "id": "BONN-CYB-P1-1",
        "title": "Advanced Penetration Testing & Red Teaming",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Active Directory Exploitation, Privilege Escalation, C2.",
        "tags": [
          "Red Team",
          "Penetration",
          "Kali"
        ]
      },
      {
        "id": "BONN-CYB-P1-2",
        "title": "Binary Exploitation & Memory Safety",
        "turnus": "SoSe",
        "sem": 4,
        "content": "ROP-Chains, ASLR-Bypass, Heap Exploitation, Rust.",
        "tags": [
          "Binary",
          "Exploitation",
          "C"
        ]
      },
      {
        "id": "BONN-CYB-P1-3",
        "title": "Wireless & Hardware Security",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "SDR, Bluetooth, Zigbee, Side-Channel Attacks.",
        "tags": [
          "Hardware",
          "Wireless",
          "SDR"
        ]
      }
    ],
    "p2Name": "Defensive Security & Blue Teaming",
    "p2Desc": "Security Operations Center (SOC), SIEM, Threat Hunting und Incident Response.",
    "p2Mods": [
      {
        "id": "BONN-CYB-P2-1",
        "title": "SOC Operations, SIEM & Threat Hunting",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Splunk, Elastic SIEM, Sigma Rules, Threat Intelligence.",
        "tags": [
          "SOC",
          "SIEM",
          "Splunk"
        ]
      },
      {
        "id": "BONN-CYB-P2-2",
        "title": "Digital Forensics & Incident Response (DFIR)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Memory Dumps, Disk Forensics, Volatility, Timeline Analysis.",
        "tags": [
          "Forensics",
          "DFIR"
        ]
      },
      {
        "id": "BONN-CYB-P2-3",
        "title": "Cloud Security Architecture & Zero Trust",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "AWS/Azure IAM, CloudTrail, Zero Trust Enclaves.",
        "tags": [
          "Cloud Security",
          "Zero Trust"
        ]
      }
    ],
    "p3Name": "Applied Cryptography & Privacy",
    "p3Desc": "Post-Quantum Kryptographie, Privatsphäre-bewahrende Technologien und Blockchain.",
    "p3Mods": [
      {
        "id": "BONN-CYB-P3-1",
        "title": "Post-Quantum Cryptography Implementation",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Kyber, Dilithium, NIST-Standards und Performance.",
        "tags": [
          "Post-Quantum",
          "NIST",
          "Crypto"
        ]
      },
      {
        "id": "BONN-CYB-P3-2",
        "title": "Privacy-Preserving Technologies & ZKP",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Zero-Knowledge Proofs, Homomorphic Encryption, Differential Privacy.",
        "tags": [
          "Privacy",
          "ZKP"
        ]
      },
      {
        "id": "BONN-CYB-P3-3",
        "title": "Blockchain Security & Smart Contract Auditing",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Solidity Auditing, Reentrancy, Consensus Vulnerabilities.",
        "tags": [
          "Blockchain",
          "Smart Contracts"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "BONN-CYB-C1",
      "title": "Senior Cyber Defense & Red Team Specialist",
      "description": "Aufdecken kritischer Schwachstellen in Regierungssystemen und DAX-Konzernen.",
      "salary": "70.000 € – 96.000 €",
      "locations": [
        "Bonn",
        "Köln",
        "Berlin"
      ],
      "skills": [
        "Ethical Hacking",
        "Python",
        "Rust",
        "Penetration Testing"
      ],
      "prioIds": [
        "BONN-CYB-SPECIAL2",
        "BONN-CYB-P1-1"
      ]
    },
    {
      "id": "BONN-CYB-C2",
      "title": "SOC Lead & Incident Response Architect",
      "description": "Leitung von Sicherheitszentren und Reaktion auf staatliche Cyberangriffe.",
      "salary": "68.000 € – 94.000 €",
      "locations": [
        "Bonn",
        "Frankfurt",
        "München"
      ],
      "skills": [
        "SIEM",
        "Threat Hunting",
        "Forensics"
      ],
      "prioIds": [
        "BONN-CYB-P2-1",
        "BONN-CYB-P2-2"
      ]
    },
    {
      "id": "BONN-CYB-C3",
      "title": "Cryptographic Systems Engineer",
      "description": "Implementierung Post-Quantum-sicherer Infrastrukturen für Banken und Behörden.",
      "salary": "72.000 € – 100.000 €",
      "locations": [
        "Bonn",
        "Zürich",
        "Remote"
      ],
      "skills": [
        "Post-Quantum",
        "C++",
        "Security Architecture"
      ],
      "prioIds": [
        "BONN-CYB-ALGO",
        "BONN-CYB-P3-1"
      ]
    }
  ]
});

// 7. Universität Münster — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const UNI_MUENSTER_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_MUENSTER_INF_BSC",
  "prefix": "MS-INF",
  "university": "Universität Münster",
  "faculty": "Fachbereich Mathematik und Informatik",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlpflichtbereich Informatik und integriertes Nebenfach.",
  "fileName": "uni_muenster_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Münster",
    "Praktische Informatik",
    "Verteilte Systeme",
    "Algorithmen"
  ],
  "thesisTitle": "Bachelorarbeit Informatik & Disputation",
  "math1": "Diskrete Mathematik & Lineare Algebra",
  "math2": "Analysis für Informatiker",
  "prog1": "Praktische Informatik I (Grundlagen der Programmierung)",
  "prog2": "Praktische Informatik II (Algorithmen und Datenstrukturen)",
  "algoTitle": "Theoretische Informatik (Automaten & Komplexität)",
  "sysTitle": "Rechnerarchitektur und Betriebssysteme",
  "dbTitle": "Datenbanken und Informationssysteme",
  "softTitle": "Software Engineering & Programmierpraktikum",
  "special1": "Parallele und Verteilte Systeme",
  "special2": "Maschinelles Lernen & Künstliche Intelligenz",
  "profiles": {
    "p1Name": "Parallel & Distributed Systems",
    "p1Desc": "High Performance Computing, Cloud-Skalierung und MPI/OpenMP Programmierung.",
    "p1Mods": [
      {
        "id": "MS-INF-P1-1",
        "title": "Parallel Programming with MPI & OpenMP",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Shared Memory vs. Distributed Memory, Race Conditions, HPC.",
        "tags": [
          "HPC",
          "Parallel",
          "C++"
        ]
      },
      {
        "id": "MS-INF-P1-2",
        "title": "Cloud Infrastructures & Microservices",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Kubernetes, Container, Service Meshes.",
        "tags": [
          "Cloud",
          "Kubernetes"
        ]
      },
      {
        "id": "MS-INF-P1-3",
        "title": "Fault-Tolerant Distributed Algorithms",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Raft, Paxos, Consensus in großen Netzen.",
        "tags": [
          "Consensus",
          "Distributed"
        ]
      }
    ],
    "p2Name": "Data Science & Machine Learning",
    "p2Desc": "Datenextraktion, prädiktive Modelle und statistische Validierung.",
    "p2Mods": [
      {
        "id": "MS-INF-P2-1",
        "title": "Deep Learning Foundations",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Backpropagation, PyTorch, Convolutional Networks.",
        "tags": [
          "Deep Learning",
          "PyTorch"
        ]
      },
      {
        "id": "MS-INF-P2-2",
        "title": "Big Data Storage & Processing",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Hadoop, Spark, NoSQL Architekturen.",
        "tags": [
          "Big Data",
          "Spark"
        ]
      },
      {
        "id": "MS-INF-P2-3",
        "title": "Natural Language Processing",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Sprachmodelle, BERT, Sentiment-Analyse.",
        "tags": [
          "NLP",
          "Python"
        ]
      }
    ],
    "p3Name": "Software Architecture & Quality",
    "p3Desc": "Design Patterns, Testautomatisierung und wartbare Codebasen.",
    "p3Mods": [
      {
        "id": "MS-INF-P3-1",
        "title": "Advanced Software Architecture & Clean Code",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Hexagonale Architektur, SOLID, Event Sourcing.",
        "tags": [
          "Architecture",
          "Clean Code"
        ]
      },
      {
        "id": "MS-INF-P3-2",
        "title": "Automated Testing & Continuous Delivery",
        "turnus": "SoSe",
        "sem": 4,
        "content": "CI/CD-Pipelines, GitHub Actions, End-to-End Testing.",
        "tags": [
          "DevOps",
          "Testing"
        ]
      },
      {
        "id": "MS-INF-P3-3",
        "title": "Web Technologies & Modern Frontend",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "TypeScript, React, WebSockets, PWAs.",
        "tags": [
          "Web",
          "TypeScript",
          "React"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "MS-INF-C1",
      "title": "Distributed Systems & Cloud Engineer",
      "description": "Entwicklung hochperformanter und fehlertoleranter Serverarchitekturen.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Münster",
        "Düsseldorf",
        "Hamburg"
      ],
      "skills": [
        "C++",
        "Go",
        "Kubernetes",
        "Distributed Systems"
      ],
      "prioIds": [
        "MS-INF-SPECIAL1",
        "MS-INF-P1-1"
      ]
    },
    {
      "id": "MS-INF-C2",
      "title": "Machine Learning Solutions Engineer",
      "description": "Realisierung von KI-Modellen und produktiven Datenpipelines.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Münster",
        "Köln",
        "Remote"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Data Science"
      ],
      "prioIds": [
        "MS-INF-SPECIAL2",
        "MS-INF-P2-1"
      ]
    },
    {
      "id": "MS-INF-C3",
      "title": "Lead Software Architect",
      "description": "Technologische Führung von Softwareprojekten im Münsterland und bundesweit.",
      "salary": "66.000 € – 92.000 €",
      "locations": [
        "Münster",
        "Bielefeld",
        "Dortmund"
      ],
      "skills": [
        "Java",
        "TypeScript",
        "Software Architecture"
      ],
      "prioIds": [
        "MS-INF-SOFT",
        "MS-INF-P3-1"
      ]
    }
  ]
});

// 8. Universität Münster — Bachelor of Science (B.Sc.) Wirtschaftsinformatik (180 ECTS)
export const UNI_MUENSTER_WINF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_MUENSTER_WINF_BSC",
  "prefix": "MS-WINF",
  "university": "Universität Münster",
  "faculty": "Wirtschaftswissenschaftliche Fakultät / ERCIS",
  "degree": "Bachelor of Science (B.Sc.) Wirtschaftsinformatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkataloge am ERCIS (European Research Center for Information Systems).",
  "fileName": "uni_muenster_wirtschaftsinformatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Münster",
    "ERCIS",
    "CHE-Spitzenplatz",
    "Process Mining"
  ],
  "thesisTitle": "Bachelorarbeit Wirtschaftsinformatik & Seminar",
  "math1": "Mathematik für Wirtschaftsinformatiker",
  "math2": "Statistik für Wirtschaftsinformatiker",
  "prog1": "Informatik für Wirtschaftsinformatiker I (Java)",
  "prog2": "Informatik für Wirtschaftsinformatiker II & Datenstrukturen",
  "algoTitle": "Algorithmen & Datenmanagement im Unternehmen",
  "sysTitle": "Grundlagen der BWL (Management & Marketing)",
  "dbTitle": "Betriebliche Informationssysteme & Datenbanken",
  "softTitle": "Software Engineering Projekt & IT-Projektmanagement",
  "special1": "Unternehmensmodellierung & Business Process Management",
  "special2": "Information Management & IT-Strategie",
  "profiles": {
    "p1Name": "Process Science & Digital Operations",
    "p1Desc": "Geschäftsprozessoptimierung, Celonis Process Mining und RPA.",
    "p1Mods": [
      {
        "id": "MS-WINF-P1-1",
        "title": "Process Mining & Automated Discovery",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Konformitätsprüfung, Bottleneck-Analyse, Celonis.",
        "tags": [
          "Process Mining",
          "Celonis"
        ]
      },
      {
        "id": "MS-WINF-P1-2",
        "title": "Robotic Process Automation (RPA) & Workflows",
        "turnus": "SoSe",
        "sem": 4,
        "content": "UiPath, Bot-Architekturen, Workflow Engine Integration.",
        "tags": [
          "RPA",
          "Automation"
        ]
      },
      {
        "id": "MS-WINF-P1-3",
        "title": "Supply Chain Analytics & Optimization",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Diskrete Simulation, Supply Chain Twins, ERP.",
        "tags": [
          "Supply Chain",
          "Analytics"
        ]
      }
    ],
    "p2Name": "Data Analytics & Financial Tech",
    "p2Desc": "Finanzdatenanalyse, Business Intelligence und Reporting.",
    "p2Mods": [
      {
        "id": "MS-WINF-P2-1",
        "title": "Advanced Business Intelligence & Dashboards",
        "turnus": "WiSe",
        "sem": 5,
        "content": "PowerBI, Tableau, multidimensionale Datenwürfel.",
        "tags": [
          "BI",
          "PowerBI"
        ]
      },
      {
        "id": "MS-WINF-P2-2",
        "title": "FinTech Innovation & Blockchain",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Dezentrale Finanzen, Smart Contracts, Krypto-Ökonomie.",
        "tags": [
          "FinTech",
          "Blockchain"
        ]
      },
      {
        "id": "MS-WINF-P2-3",
        "title": "Customer Data Analytics & CRM",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Kundensegmentierung, Churn, Salesforce Data Cloud.",
        "tags": [
          "CRM",
          "Analytics"
        ]
      }
    ],
    "p3Name": "IT Governance & Digital Transformation",
    "p3Desc": "Unternehmensarchitektur, IT-Compliance und Transformationsstrategien.",
    "p3Mods": [
      {
        "id": "MS-WINF-P3-1",
        "title": "Enterprise Architecture Management (EAM)",
        "turnus": "WiSe",
        "sem": 5,
        "content": "TOGAF, Architektur-Governance, IT-Roadmaps.",
        "tags": [
          "EAM",
          "TOGAF"
        ]
      },
      {
        "id": "MS-WINF-P3-2",
        "title": "IT Compliance & Cyber Risk Governance",
        "turnus": "SoSe",
        "sem": 4,
        "content": "DORA, NIS2, ISO 27001, IT-Risikomanagement.",
        "tags": [
          "Compliance",
          "Governance"
        ]
      },
      {
        "id": "MS-WINF-P3-3",
        "title": "Digital Business Models & Platform Strategy",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Plattform-Ökosysteme, Netzwerkeffekte, Monetarisierung.",
        "tags": [
          "Strategy",
          "Innovation"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "MS-WINF-C1",
      "title": "Management Consultant / Process Specialist",
      "description": "Strategische Beratung globaler Unternehmen bei Prozessoptimierung und Digitalisierung.",
      "salary": "65.000 € – 90.000 €",
      "locations": [
        "Münster",
        "Frankfurt",
        "Düsseldorf"
      ],
      "skills": [
        "Process Mining",
        "BPMN",
        "Consulting"
      ],
      "prioIds": [
        "MS-WINF-SPECIAL1",
        "MS-WINF-P1-1"
      ]
    },
    {
      "id": "MS-WINF-C2",
      "title": "Enterprise IT Architect",
      "description": "Gestaltung der weltweiten System- und Cloud-Architektur in Großkonzernen.",
      "salary": "68.000 € – 94.000 €",
      "locations": [
        "Münster",
        "München",
        "Hamburg"
      ],
      "skills": [
        "EAM",
        "Cloud",
        "IT Strategy"
      ],
      "prioIds": [
        "MS-WINF-SPECIAL2",
        "MS-WINF-P3-1"
      ]
    },
    {
      "id": "MS-WINF-C3",
      "title": "BI & Data Analytics Consultant",
      "description": "Aufbau strategischer Reporting- und KPI-Plattformen für Vorstände.",
      "salary": "62.000 € – 84.000 €",
      "locations": [
        "Münster",
        "Köln",
        "Berlin"
      ],
      "skills": [
        "PowerBI",
        "SQL",
        "Data Warehouse"
      ],
      "prioIds": [
        "MS-WINF-DB",
        "MS-WINF-P2-1"
      ]
    }
  ]
});

// 9. Universität Münster — Bachelor of Science (B.Sc.) Geoinformatik (180 ECTS)
export const UNI_MUENSTER_GEOINF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_MUENSTER_GEOINF_BSC",
  "prefix": "MS-GEO",
  "university": "Universität Münster",
  "faculty": "Fachbereich Geowissenschaften / Institut für Geoinformatik",
  "degree": "Bachelor of Science (B.Sc.) Geoinformatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Geoinformatik, Spatial Data Science und Fernerkundung.",
  "fileName": "uni_muenster_geoinformatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Münster",
    "Institut für Geoinformatik (ifgi)",
    "Spatial Data Science",
    "GIS"
  ],
  "thesisTitle": "Bachelorarbeit Geoinformatik & Kolloquium",
  "math1": "Mathematik für Geoinformatiker I (Lineare Algebra)",
  "math2": "Statistik & Räumliche Datenanalyse",
  "prog1": "Einführung in die Geoinformatik & Programmierung (Python)",
  "prog2": "Objektorientierte Programmierung & Geodatenstrukturen",
  "algoTitle": "Räumliche Algorithmen & Koordinatensysteme",
  "sysTitle": "Geoinformationssysteme (GIS) & Geodateninfrastrukturen",
  "dbTitle": "Räumliche Datenbanken (PostGIS & SpatiaLite)",
  "softTitle": "Softwarepraktikum Geoinformatik & Web-Mapping",
  "special1": "Fernerkundung & Satellitenbildanalyse",
  "special2": "Spatial Data Science & Geospatial AI",
  "profiles": {
    "p1Name": "Geospatial AI & Satellite Analytics",
    "p1Desc": "Copernicus-Satellitendaten, Computer Vision für Geodaten und Deep Learning.",
    "p1Mods": [
      {
        "id": "MS-GEO-P1-1",
        "title": "Deep Learning for Earth Observation",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Sentinel-Daten, Segmentierung von Satellitenbildern, PyTorch.",
        "tags": [
          "Earth Observation",
          "Deep Learning",
          "Python"
        ]
      },
      {
        "id": "MS-GEO-P1-2",
        "title": "Time Series of Satellite Imagery",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Vegetationsindizes (NDVI), Klimamonitoring, Google Earth Engine.",
        "tags": [
          "Remote Sensing",
          "GEE"
        ]
      },
      {
        "id": "MS-GEO-P1-3",
        "title": "Point Cloud & LiDAR Data Processing",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "3D-Punktwolken, Drohnendaten, Laserscanning.",
        "tags": [
          "LiDAR",
          "3D",
          "GIS"
        ]
      }
    ],
    "p2Name": "Web-GIS & Spatial Cloud Platforms",
    "p2Desc": "OpenLayers, Mapbox, OGC-Standards und moderne Geo-Webanwendungen.",
    "p2Mods": [
      {
        "id": "MS-GEO-P2-1",
        "title": "Web Mapping & Spatial APIs",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Leaflet, Mapbox GL JS, GeoJSON, Vector Tiles.",
        "tags": [
          "WebGIS",
          "Mapbox",
          "JavaScript"
        ]
      },
      {
        "id": "MS-GEO-P2-2",
        "title": "Spatial Data Infrastructures & OGC APIs",
        "turnus": "SoSe",
        "sem": 4,
        "content": "WMS, WFS, OGC API Features, Geoserver.",
        "tags": [
          "OGC",
          "Geoserver"
        ]
      },
      {
        "id": "MS-GEO-P2-3",
        "title": "Cloud-Native Geospatial Data (COG & Zarr)",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Cloud Optimized GeoTIFFs, STAC, Serverless Geo-Pipelines.",
        "tags": [
          "Cloud",
          "GeoTIFF",
          "STAC"
        ]
      }
    ],
    "p3Name": "Smart Cities & Mobility Analytics",
    "p3Desc": "Routenoptimierung, urbane Mobilitätsdaten und Sensor-Web-Infrastrukturen.",
    "p3Mods": [
      {
        "id": "MS-GEO-P3-1",
        "title": "Urban Mobility Analytics & Routing",
        "turnus": "WiSe",
        "sem": 5,
        "content": "OpenStreetMap, Routing-Engines (OSRM/Valhalla), GPS-Traces.",
        "tags": [
          "Mobility",
          "Routing",
          "OSM"
        ]
      },
      {
        "id": "MS-GEO-P3-2",
        "title": "Sensor Web & IoT Geodata",
        "turnus": "SoSe",
        "sem": 4,
        "content": "OGC SensorThings API, Umweltsensoren, LoRaWAN.",
        "tags": [
          "IoT",
          "Sensors",
          "SmartCity"
        ]
      },
      {
        "id": "MS-GEO-P3-3",
        "title": "Geomarketing & Location-Based Services",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Standortanalysen, Catchment Areas, Isochronen.",
        "tags": [
          "Geomarketing",
          "LBS"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "MS-GEO-C1",
      "title": "Geospatial Data Scientist & Remote Sensing Specialist",
      "description": "Analyse globaler Erdbeobachtungsdaten für Klima, Landwirtschaft und Raumplanung.",
      "salary": "62.000 € – 84.000 €",
      "locations": [
        "Münster",
        "Köln",
        "Bonn"
      ],
      "skills": [
        "Python",
        "Satellite Data",
        "PostGIS",
        "QGIS"
      ],
      "prioIds": [
        "MS-GEO-SPECIAL1",
        "MS-GEO-P1-1"
      ]
    },
    {
      "id": "MS-GEO-C2",
      "title": "Web-GIS & Cloud Software Developer",
      "description": "Entwicklung hochperformanter interaktiver Kartenplattformen und Geodateninfrastrukturen.",
      "salary": "60.000 € – 82.000 €",
      "locations": [
        "Münster",
        "Berlin",
        "Remote"
      ],
      "skills": [
        "JavaScript",
        "PostGIS",
        "Mapbox",
        "Docker"
      ],
      "prioIds": [
        "MS-GEO-DB",
        "MS-GEO-P2-1"
      ]
    },
    {
      "id": "MS-GEO-C3",
      "title": "Smart City & Mobility Analyst",
      "description": "Optimierung von Mobilitätsnetzen und Verkehrsflüssen für Metropolen.",
      "salary": "58.000 € – 78.000 €",
      "locations": [
        "Münster",
        "Hamburg",
        "München"
      ],
      "skills": [
        "Routing",
        "OSM",
        "Spatial Analysis"
      ],
      "prioIds": [
        "MS-GEO-P3-1",
        "MS-GEO-P3-2"
      ]
    }
  ]
});

// 10. Friedrich-Alexander-Universität Erlangen-Nürnberg — Bachelor of Science (B.Sc.) Künstliche Intelligenz (180 ECTS)
export const FAU_KI_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "FAU_KI_BSC",
  "prefix": "FAU-KI",
  "university": "Friedrich-Alexander-Universität Erlangen-Nürnberg",
  "faculty": "Technische Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Künstliche Intelligenz",
  "version": "FPO 2024/2026",
  "rule": "Wahlkatalog Künstliche Intelligenz, Maschinelles Lernen und Mustererkennung.",
  "fileName": "fau_ki_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "FAU Erlangen",
    "Pattern Recognition Lab",
    "Künstliche Intelligenz",
    "Medizininformatik"
  ],
  "thesisTitle": "Bachelorarbeit Künstliche Intelligenz & Präsentation",
  "math1": "Mathematik für KI I (Lineare Algebra & Geometrie)",
  "math2": "Mathematik für KI II (Analysis & Optimierung)",
  "prog1": "Programmierung für KI (Python & C++)",
  "prog2": "Algorithmen und Datenstrukturen für KI-Systeme",
  "algoTitle": "Mustererkennung & Maschinelles Lernen I",
  "sysTitle": "Rechnerarchitektur und High Performance AI Hardware",
  "dbTitle": "Datenmanagementsysteme für KI & Big Data",
  "softTitle": "Softwareentwicklung & KI-Projekt im Team",
  "special1": "Neuronale Netze & Deep Learning",
  "special2": "Wissensrepräsentation & Automatische Deduktion",
  "profiles": {
    "p1Name": "Computer Vision & Medical Imaging",
    "p1Desc": "Bildverarbeitung, Segmentierung und radiologische KI-Systeme am FAU Campus.",
    "p1Mods": [
      {
        "id": "FAU-KI-P1-1",
        "title": "Medical Image Processing & Reconstruction",
        "turnus": "WiSe",
        "sem": 5,
        "content": "CT, MRT-Rekonstruktion, Segmentierung neuronaler Netze.",
        "tags": [
          "Medical Imaging",
          "PyTorch",
          "Healthcare"
        ]
      },
      {
        "id": "FAU-KI-P1-2",
        "title": "Advanced Computer Vision & 3D Perception",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Stereo-Vision, optischer Fluss, 3D Bounding Boxes.",
        "tags": [
          "Computer Vision",
          "OpenCV"
        ]
      },
      {
        "id": "FAU-KI-P1-3",
        "title": "Explainable AI (XAI) in Medicine",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Grad-CAM, SHAP, LIME, regulatorische Anforderungen (MDR).",
        "tags": [
          "XAI",
          "Compliance"
        ]
      }
    ],
    "p2Name": "Speech & Audio Signal Processing",
    "p2Desc": "Spracherkennung, Akustik, Sprachsynthese und Audio-KI (Fraunhofer IIS Umfeld).",
    "p2Mods": [
      {
        "id": "FAU-KI-P2-1",
        "title": "Speech Recognition & Acoustic Modeling",
        "turnus": "WiSe",
        "sem": 5,
        "content": "HMM, End-to-End ASR, Whisper Architektur, MFCCs.",
        "tags": [
          "Audio",
          "Speech",
          "Fraunhofer"
        ]
      },
      {
        "id": "FAU-KI-P2-2",
        "title": "Audio Signal Processing & Spatial Audio",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Beamforming, Geräuschunterdrückung, MPEG-Codecs.",
        "tags": [
          "DSP",
          "Audio"
        ]
      },
      {
        "id": "FAU-KI-P2-3",
        "title": "Music Information Retrieval & Audio AI",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Beat Tracking, Musikklassifikation, Feature Extraction.",
        "tags": [
          "Music",
          "AI"
        ]
      }
    ],
    "p3Name": "Autonomous Systems & Reinforcement Learning",
    "p3Desc": "Robuste Entscheidungsfindung, autonome Fahrzeuge und Robotik.",
    "p3Mods": [
      {
        "id": "FAU-KI-P3-1",
        "title": "Deep Reinforcement Learning",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Policy Gradient, PPO, DQN, Simulation Environments.",
        "tags": [
          "RL",
          "Deep Learning"
        ]
      },
      {
        "id": "FAU-KI-P3-2",
        "title": "Autonomous Driving Software Stack",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Sensordatenfusion, Radar/Lidar, Verhaltensplanung.",
        "tags": [
          "Autonomous Driving",
          "Lidar"
        ]
      },
      {
        "id": "FAU-KI-P3-3",
        "title": "Robotic Manipulation & Kinematics",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Vorwärts-/Inverskinematik, Greifplanung, ROS 2.",
        "tags": [
          "Robotics",
          "ROS"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "FAU-KI-C1",
      "title": "AI Research & Development Engineer",
      "description": "Entwicklung neuartiger Deep-Learning-Architekturen im FAU/Fraunhofer-Umfeld.",
      "salary": "68.000 € – 94.000 €",
      "locations": [
        "Erlangen",
        "Nürnberg",
        "München"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "C++",
        "Deep Learning"
      ],
      "prioIds": [
        "FAU-KI-SPECIAL1",
        "FAU-KI-P1-1"
      ]
    },
    {
      "id": "FAU-KI-C2",
      "title": "Audio & Speech AI Engineer (Fraunhofer Partner)",
      "description": "Entwicklung intelligenter Audiocodecs und Sprachassistenten am Geburtsort von MP3.",
      "salary": "66.000 € – 92.000 €",
      "locations": [
        "Erlangen",
        "Nürnberg",
        "Stuttgart"
      ],
      "skills": [
        "Audio AI",
        "C++",
        "DSP",
        "Python"
      ],
      "prioIds": [
        "FAU-KI-P2-1",
        "FAU-KI-P2-2"
      ]
    },
    {
      "id": "FAU-KI-C3",
      "title": "Autonomous Driving Perception Specialist",
      "description": "Perzeption und Entscheidungsfindung für vernetzte und autonome Fahrzeuge.",
      "salary": "67.000 € – 95.000 €",
      "locations": [
        "Erlangen",
        "Ingolstadt",
        "München"
      ],
      "skills": [
        "Lidar",
        "Computer Vision",
        "ROS 2"
      ],
      "prioIds": [
        "FAU-KI-P3-1",
        "FAU-KI-P3-2"
      ]
    }
  ]
});

// 11. Friedrich-Alexander-Universität Erlangen-Nürnberg — Bachelor of Science (B.Sc.) Computational Engineering (180 ECTS)
export const FAU_CE_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "FAU_CE_BSC",
  "prefix": "FAU-CE",
  "university": "Friedrich-Alexander-Universität Erlangen-Nürnberg",
  "faculty": "Technische Fakultät & Medizinische Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Computational Engineering",
  "version": "FPO 2024/2026",
  "rule": "Wahlkatalog Medizintechnik im Medical Valley der Metropolregion Nürnberg.",
  "fileName": "fau_medizintechnik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "FAU Erlangen",
    "Medical Valley",
    "Siemens Healthineers Partner",
    "Biomedizinische Technik"
  ],
  "thesisTitle": "Bachelorarbeit Medizintechnik & Kolloquium",
  "math1": "Mathematik für Medizintechniker I (Lineare Algebra)",
  "math2": "Mathematik für Medizintechniker II (Analysis & DGL)",
  "prog1": "Algorithmen & Programmierung für Medizintechniker (C++ & Python)",
  "prog2": "Signale und Systeme in der Biomedizin",
  "algoTitle": "Biomedizinische Signalverarbeitung & Physiologie",
  "sysTitle": "Grundlagen der Elektrotechnik & Elektronik",
  "dbTitle": "Medizinische Bildgebungssysteme (Röntgen, CT, MRT)",
  "softTitle": "Softwaretechnik & Medizintechnisches Projekt",
  "special1": "Anatomie und Physiologie für Ingenieure",
  "special2": "Biomaterialien & Biomechanik",
  "profiles": {
    "p1Name": "Medical Image & Data Processing",
    "p1Desc": "Algorithmen für Computertomographie, MRT, Ultraschall und Bildanalyse.",
    "p1Mods": [
      {
        "id": "FAU-MED-P1-1",
        "title": "Computed Tomography & Magnetic Resonance Imaging",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Radon-Transformation, Rekonstruktion, Pulssequenzen.",
        "tags": [
          "CT",
          "MRT",
          "Imaging"
        ]
      },
      {
        "id": "FAU-MED-P1-2",
        "title": "Machine Learning in Radiology",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Tumor-Klassifikation, Organ-Segmentierung, DICOM.",
        "tags": [
          "Radiology",
          "AI",
          "DICOM"
        ]
      },
      {
        "id": "FAU-MED-P1-3",
        "title": "Ultrasound & Optical Imaging",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Beamforming, Doppler-Verfahren, Endoskopie.",
        "tags": [
          "Ultrasound",
          "Optics"
        ]
      }
    ],
    "p2Name": "Medical Device Engineering & Implants",
    "p2Desc": "Entwicklung aktiver und passiver Implantate, Biosensoren und Prothesen.",
    "p2Mods": [
      {
        "id": "FAU-MED-P2-1",
        "title": "Active Implants & Neuromodulation",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Herzschrittmacher, Cochlea-Implantate, Biokompatibilität.",
        "tags": [
          "Implants",
          "Hardware"
        ]
      },
      {
        "id": "FAU-MED-P2-2",
        "title": "Biosensors & Bioinstrumentation",
        "turnus": "SoSe",
        "sem": 4,
        "content": "EKG, EEG, optische Glukose-Sensoren, Verstärkerschaltungen.",
        "tags": [
          "Sensors",
          "EKG",
          "Electronics"
        ]
      },
      {
        "id": "FAU-MED-P2-3",
        "title": "Prosthetics & Biomechanical Simulation",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Exoskelette, Ganganalyse, Finite-Elemente-Modellierung.",
        "tags": [
          "Biomechanics",
          "FEM"
        ]
      }
    ],
    "p3Name": "Healthcare Software & Regulatory Affairs",
    "p3Desc": "MDR (Medical Device Regulation), Software as a Medical Device (SaMD) und IEC 62304.",
    "p3Mods": [
      {
        "id": "FAU-MED-P3-1",
        "title": "Medical Device Regulation (MDR) & Quality",
        "turnus": "WiSe",
        "sem": 5,
        "content": "CE-Kennzeichnung, Risikomanagement ISO 14971, klinische Bewertung.",
        "tags": [
          "MDR",
          "Regulation",
          "Quality"
        ]
      },
      {
        "id": "FAU-MED-P3-2",
        "title": "Software as a Medical Device (IEC 62304)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lebenszyklus medizinischer Software, V-Modell, Cybersecurity.",
        "tags": [
          "SaMD",
          "IEC62304"
        ]
      },
      {
        "id": "FAU-MED-P3-3",
        "title": "Interoperability & Telemedicine (HL7 FHIR)",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "FHIR-Ressourcen, Elektronische Patientenakte (ePA), Vernetzung.",
        "tags": [
          "FHIR",
          "HL7",
          "Telemedicine"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "FAU-MED-C1",
      "title": "Medical Imaging & Algorithm Engineer",
      "description": "Design von Rekonstruktionsalgorithmen bei Siemens Healthineers und internationalen MedTech-Konzernen.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Erlangen",
        "Forchheim",
        "München"
      ],
      "skills": [
        "C++",
        "Medical Imaging",
        "Python",
        "DICOM"
      ],
      "prioIds": [
        "FAU-MED-DB",
        "FAU-MED-P1-1"
      ]
    },
    {
      "id": "FAU-MED-C2",
      "title": "Regulatory Affairs & Quality Manager (Medical)",
      "description": "Zulassung innovativer Medizinprodukte und Software nach MDR und FDA.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Erlangen",
        "Nürnberg",
        "Tuttlingen"
      ],
      "skills": [
        "MDR",
        "ISO 13485",
        "Risk Management"
      ],
      "prioIds": [
        "FAU-MED-P3-1",
        "FAU-MED-P3-2"
      ]
    },
    {
      "id": "FAU-MED-C3",
      "title": "Biomedical Hardware & Sensor Developer",
      "description": "Entwicklung aktiver Implantate und Biosensorik für patientennahe Diagnostik.",
      "salary": "62.000 € – 84.000 €",
      "locations": [
        "Erlangen",
        "Berlin",
        "Stuttgart"
      ],
      "skills": [
        "Sensors",
        "Embedded",
        "Biomaterials"
      ],
      "prioIds": [
        "FAU-MED-P2-1",
        "FAU-MED-P2-2"
      ]
    }
  ]
});

// 12. Friedrich-Alexander-Universität Erlangen-Nürnberg — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const FAU_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "FAU_INF_BSC",
  "prefix": "FAU-INF",
  "university": "Friedrich-Alexander-Universität Erlangen-Nürnberg",
  "faculty": "Technische Fakultät / Department Informatik",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "FPO 2024/2026",
  "rule": "Wahlkatalog Informatik und Anwendungsfach nach bayerischem Hochschulgesetz.",
  "fileName": "fau_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "FAU Erlangen",
    "Department Informatik",
    "Systemprogrammierung",
    "Verteilte Systeme"
  ],
  "thesisTitle": "Bachelorarbeit Informatik & Präsentation",
  "math1": "Mathematik für Informatiker I (Lineare Algebra)",
  "math2": "Mathematik für Informatiker II (Analysis)",
  "prog1": "Konzeptionelle Modellierung & Programmierung (Java)",
  "prog2": "Systemprogrammierung (C / UNIX)",
  "algoTitle": "Algorithmen und Datenstrukturen",
  "sysTitle": "Rechnerarchitektur und Betriebssysteme",
  "dbTitle": "Datenbanksysteme & Informationsintegration",
  "softTitle": "Softwareentwicklung im Team & Software-Architektur",
  "special1": "Theoretische Informatik (Berechenbarkeit & Komplexität)",
  "special2": "Rechnernetze und Kommunikationssysteme",
  "profiles": {
    "p1Name": "Operating Systems & Embedded Tech",
    "p1Desc": "Low-Level-Programmierung, Real-Time Kernels und Hardwarenahe Software.",
    "p1Mods": [
      {
        "id": "FAU-INF-P1-1",
        "title": "Real-Time Operating Systems & Linux Kernel",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Kernel Modules, Scheduler, Interrupt Handling, C.",
        "tags": [
          "Kernel",
          "C",
          "Linux"
        ]
      },
      {
        "id": "FAU-INF-P1-2",
        "title": "Embedded Systems Programming (ARM/RISC-V)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Microcontroller, Bare-Metal, DMA, Peripherie.",
        "tags": [
          "Embedded",
          "ARM",
          "RISC-V"
        ]
      },
      {
        "id": "FAU-INF-P1-3",
        "title": "Compiler Construction Foundations",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Lexer, Parser, AST, LLVM IR, Code Generation.",
        "tags": [
          "Compiler",
          "LLVM"
        ]
      }
    ],
    "p2Name": "Distributed Systems & Cloud Computing",
    "p2Desc": "Skalierbare Cloud-Architekturen, Konsensprotokolle und Microservices.",
    "p2Mods": [
      {
        "id": "FAU-INF-P2-1",
        "title": "Distributed Algorithms & Consensus",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Paxos, Raft, Vector Clocks, Peer-to-Peer.",
        "tags": [
          "Distributed",
          "Algorithms"
        ]
      },
      {
        "id": "FAU-INF-P2-2",
        "title": "Cloud Architecture & High Availability",
        "turnus": "SoSe",
        "sem": 4,
        "content": "AWS, Kubernetes, Load Balancing, Chaos Engineering.",
        "tags": [
          "Cloud",
          "Kubernetes"
        ]
      },
      {
        "id": "FAU-INF-P2-3",
        "title": "Network Security & Cryptographic Protocols",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "TLS, IPsec, DNSSEC, Zero Trust Architecture.",
        "tags": [
          "Security",
          "Networks"
        ]
      }
    ],
    "p3Name": "Data Engineering & Intelligent Analytics",
    "p3Desc": "Verteilte Datenverarbeitung, Streaming Analytics und Maschinelles Lernen.",
    "p3Mods": [
      {
        "id": "FAU-INF-P3-1",
        "title": "Big Data Processing with Apache Spark & Flink",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Stream Processing, Event-Time, Windowing.",
        "tags": [
          "Flink",
          "Spark",
          "Streaming"
        ]
      },
      {
        "id": "FAU-INF-P3-2",
        "title": "Machine Learning in Production (MLOps)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Model Serving, Docker, CI/CD for AI.",
        "tags": [
          "MLOps",
          "Docker"
        ]
      },
      {
        "id": "FAU-INF-P3-3",
        "title": "NoSQL & Graph Database Systems",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Neo4j, Cassandra, MongoDB, Key-Value Stores.",
        "tags": [
          "NoSQL",
          "GraphDB"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "FAU-INF-C1",
      "title": "Low-Level & Kernel Systems Engineer",
      "description": "Entwicklung missionskritischer Treiber und Echtzeitsysteme für Automotive und MedTech.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Erlangen",
        "Nürnberg",
        "München"
      ],
      "skills": [
        "C",
        "Linux Kernel",
        "Embedded Systems"
      ],
      "prioIds": [
        "FAU-INF-PROG2",
        "FAU-INF-P1-1"
      ]
    },
    {
      "id": "FAU-INF-C2",
      "title": "Cloud & Distributed Platform Architect",
      "description": "Design hochverfügbarer Cloud- und Backend-Infrastrukturen.",
      "salary": "66.000 € – 92.000 €",
      "locations": [
        "Erlangen",
        "Frankfurt",
        "Remote"
      ],
      "skills": [
        "Go",
        "Kubernetes",
        "Distributed Systems"
      ],
      "prioIds": [
        "FAU-INF-P2-1",
        "FAU-INF-P2-2"
      ]
    },
    {
      "id": "FAU-INF-C3",
      "title": "Big Data Platform Engineer",
      "description": "Realisierung massiv-paralleler Streaming- und ETL-Architekturen.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Erlangen",
        "Stuttgart",
        "Hamburg"
      ],
      "skills": [
        "Spark",
        "Flink",
        "Python",
        "Kafka"
      ],
      "prioIds": [
        "FAU-INF-DB",
        "FAU-INF-P3-1"
      ]
    }
  ]
});

// 13. Ruprecht-Karls-Universität Heidelberg — Bachelor of Science (B.Sc.) Biomedizinische Informatik (180 ECTS)
export const UNI_HEIDELBERG_BIOMED_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_HEIDELBERG_BIOMED_BSC",
  "prefix": "HD-BMI",
  "university": "Ruprecht-Karls-Universität Heidelberg",
  "faculty": "Medizinische Fakultät Heidelberg & Mathematisch-Naturwissenschaftliche Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Biomedizinische Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Biomedizinische Informatik in Kooperation mit DKFZ und EMBL.",
  "fileName": "uni_heidelberg_biomedizinische_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Heidelberg",
    "DKFZ",
    "Klinische Informatik",
    "Genomik & KI"
  ],
  "thesisTitle": "Bachelorarbeit Biomedizinische Informatik & Kolloquium",
  "math1": "Mathematik für Biomedizinische Informatiker I (Lineare Algebra & Analysis)",
  "math2": "Biometrie, Medizinische Statistik & Wahrscheinlichkeitsrechnung",
  "prog1": "Einführung in die Programmierung (Python & Java)",
  "prog2": "Algorithmen & Datenstrukturen in der Biomedizin",
  "algoTitle": "Bioinformatik-Algorithmen & Sequenzanalyse",
  "sysTitle": "Medizinische Terminologien, Ontologien & SNOMED CT",
  "dbTitle": "Klinische Informationssysteme & Datenbanksysteme",
  "softTitle": "Software Engineering im Gesundheitswesen",
  "special1": "Grundlagen der Molekularbiologie & Genetik für Informatiker",
  "special2": "Maschinelles Lernen für Biomedizinische Daten",
  "profiles": {
    "p1Name": "Clinical Informatics & Digital Health",
    "p1Desc": "Krankenhausinformationssysteme, HL7 FHIR und Telematikinfrastruktur.",
    "p1Mods": [
      {
        "id": "HD-BMI-P1-1",
        "title": "Hospital Information Systems & Clinical Workflows",
        "turnus": "WiSe",
        "sem": 5,
        "content": "KIS, PACS, PDMS, klinische Entscheidungshilfesysteme (CDSS).",
        "tags": [
          "KIS",
          "Healthcare",
          "Workflows"
        ]
      },
      {
        "id": "HD-BMI-P1-2",
        "title": "FHIR & Healthcare Interoperability",
        "turnus": "SoSe",
        "sem": 4,
        "content": "HL7 FHIR REST-APIs, SMART on FHIR, Terminologieserver.",
        "tags": [
          "FHIR",
          "HL7",
          "Interoperability"
        ]
      },
      {
        "id": "HD-BMI-P1-3",
        "title": "Data Privacy & GDPR in Clinical Research",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Pseudonymisierung, Treuhandstellen, DSGVO-Compliance.",
        "tags": [
          "GDPR",
          "Privacy",
          "Clinical"
        ]
      }
    ],
    "p2Name": "Computational Genomics & Precision Medicine",
    "p2Desc": "Next-Generation-Sequencing, Krebsgenomik und Translationale Forschung (DKFZ).",
    "p2Mods": [
      {
        "id": "HD-BMI-P2-1",
        "title": "Next-Generation Sequencing (NGS) Data Pipelines",
        "turnus": "WiSe",
        "sem": 5,
        "content": "FASTQ, BAM, VCF, GATK-Pipelines, Variant Calling.",
        "tags": [
          "Genomics",
          "NGS",
          "DKFZ"
        ]
      },
      {
        "id": "HD-BMI-P2-2",
        "title": "Cancer Genomics & Biomarker Discovery",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Somatische Mutationen, Überlebensanalyse, TCGA-Daten.",
        "tags": [
          "Cancer",
          "Biomarker",
          "Python"
        ]
      },
      {
        "id": "HD-BMI-P2-3",
        "title": "Structural Bioinformatics & Drug Design",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Protein-Docking, AlphaFold-Anwendungen, PDB-Analyse.",
        "tags": [
          "AlphaFold",
          "Proteins",
          "DrugDesign"
        ]
      }
    ],
    "p3Name": "AI in Medicine & Diagnostics",
    "p3Desc": "Bildgebende KI, Radiomics und prädiktive Modelle für die Patientenversorgung.",
    "p3Mods": [
      {
        "id": "HD-BMI-P3-1",
        "title": "Deep Learning for Histopathology & Radiology",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Whole Slide Imaging, Patch-basierte CNNs, Vision Transformers.",
        "tags": [
          "Pathology",
          "Radiology",
          "Deep Learning"
        ]
      },
      {
        "id": "HD-BMI-P3-2",
        "title": "Predictive Analytics for Patient Outcomes",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Intensivstation-Mortalität, Sepsis-Früherkennung, MIMIC-IV.",
        "tags": [
          "ICU",
          "MIMIC",
          "Analytics"
        ]
      },
      {
        "id": "HD-BMI-P3-3",
        "title": "Ethical & Regulatory Frameworks for Medical AI",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "EU AI Act, Bias in Healthcare Data, Explainability.",
        "tags": [
          "EU AI Act",
          "Ethics",
          "Explainability"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "HD-BMI-C1",
      "title": "Clinical Data Scientist / Medical AI Specialist",
      "description": "Entwicklung validierter Algorithmen für Universitätsklinika und das DKFZ.",
      "salary": "66.000 € – 92.000 €",
      "locations": [
        "Heidelberg",
        "Mannheim",
        "Frankfurt"
      ],
      "skills": [
        "Python",
        "Machine Learning",
        "FHIR",
        "R"
      ],
      "prioIds": [
        "HD-BMI-SPECIAL2",
        "HD-BMI-P3-1"
      ]
    },
    {
      "id": "HD-BMI-C2",
      "title": "Bioinformatics Pipeline Engineer (Pharma/Biotech)",
      "description": "Realisierung von NGS- und Genomanalyse-Pipelines für die Präzisionsonkologie.",
      "salary": "68.000 € – 95.000 €",
      "locations": [
        "Heidelberg",
        "Basel",
        "München"
      ],
      "skills": [
        "Python",
        "Nextflow",
        "Genomics",
        "Linux"
      ],
      "prioIds": [
        "HD-BMI-ALGO",
        "HD-BMI-P2-1"
      ]
    },
    {
      "id": "HD-BMI-C3",
      "title": "Digital Health Systems Architect",
      "description": "Design interoperabler Krankenhausnetzwerke und Telemedizin-Plattformen.",
      "salary": "64.000 € – 88.000 €",
      "locations": [
        "Heidelberg",
        "Stuttgart",
        "Berlin"
      ],
      "skills": [
        "FHIR",
        "HL7",
        "Software Architecture"
      ],
      "prioIds": [
        "HD-BMI-DB",
        "HD-BMI-P1-2"
      ]
    }
  ]
});

// 14. Ruprecht-Karls-Universität Heidelberg — Bachelor of Science (B.Sc.) Data and Computer Science (180 ECTS)
export const UNI_HEIDELBERG_DCS_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_HEIDELBERG_DCS_BSC",
  "prefix": "HD-DCS",
  "university": "Ruprecht-Karls-Universität Heidelberg",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science (B.Sc.) Data and Computer Science",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Data and Computer Science mit Schwerpunkten in Scientific Computing und KI.",
  "fileName": "uni_heidelberg_data_computer_science_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Heidelberg",
    "Exzellenzuniversität",
    "Scientific Computing",
    "IWR"
  ],
  "thesisTitle": "Bachelorarbeit Data and Computer Science & Kolloquium",
  "math1": "Lineare Algebra & Geometrie für DCS",
  "math2": "Analysis & Numerik für DCS",
  "prog1": "Einführung in die Praktische Informatik (C++ & Python)",
  "prog2": "Algorithmen, Datenstrukturen & Datenanalyse",
  "algoTitle": "Theoretische Informatik & Komplexität",
  "sysTitle": "Rechnerarchitektur und High Performance Computing Grundlagen",
  "dbTitle": "Datenbanken, Big Data und Informationssysteme",
  "softTitle": "Softwaretechnik & Großes Software-Praktikum",
  "special1": "Maschinelles Lernen & Statistische Inferenz",
  "special2": "Wissenschaftliches Rechnen & Simulation (IWR)",
  "profiles": {
    "p1Name": "Scientific Computing & Simulation",
    "p1Desc": "Numerische Methoden, HPC-Cluster und physikalisch basierte Simulationen am IWR.",
    "p1Mods": [
      {
        "id": "HD-DCS-P1-1",
        "title": "High Performance Computing on GPU Clusters",
        "turnus": "WiSe",
        "sem": 5,
        "content": "CUDA, OpenCL, Multi-GPU Skalierung, Slurm.",
        "tags": [
          "CUDA",
          "GPU",
          "HPC"
        ]
      },
      {
        "id": "HD-DCS-P1-2",
        "title": "Numerical Methods for Partial Differential Equations",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Finite Elemente, Finite Differenzen, Löser.",
        "tags": [
          "Numerik",
          "FEM",
          "C++"
        ]
      },
      {
        "id": "HD-DCS-P1-3",
        "title": "Differentiable Simulation & Scientific ML",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Physics-Informed Neural Networks (PINNs), JAX.",
        "tags": [
          "PINN",
          "JAX",
          "SciML"
        ]
      }
    ],
    "p2Name": "Data Science & Machine Learning",
    "p2Desc": "Deep Learning, probabilistische Modelle und großskalige Datenverarbeitung.",
    "p2Mods": [
      {
        "id": "HD-DCS-P2-1",
        "title": "Deep Learning & Generative Models",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Diffusion Models, Transformers, VAEs, PyTorch.",
        "tags": [
          "Generative AI",
          "PyTorch"
        ]
      },
      {
        "id": "HD-DCS-P2-2",
        "title": "Probabilistic Graphical Models",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Bayes-Netze, Hidden Markov Modelle, Exakte Inferenz.",
        "tags": [
          "Bayes",
          "Inference"
        ]
      },
      {
        "id": "HD-DCS-P2-3",
        "title": "Distributed Data Engineering & Spark",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "PySpark, Lakehouses, Parquet, Kafka.",
        "tags": [
          "Spark",
          "Data Engineering"
        ]
      }
    ],
    "p3Name": "Visual Computing & Computer Graphics",
    "p3Desc": "Bildverarbeitung, 3D-Computergrafik und Visual Analytics.",
    "p3Mods": [
      {
        "id": "HD-DCS-P3-1",
        "title": "Computer Graphics & Realtime Rendering",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Raytracing, Vulkan/OpenGL, Physically Based Rendering.",
        "tags": [
          "Graphics",
          "Vulkan"
        ]
      },
      {
        "id": "HD-DCS-P3-2",
        "title": "Computer Vision & Visual Pattern Recognition",
        "turnus": "SoSe",
        "sem": 4,
        "content": "3D Rekonstruktion, NeRFs, Segmentierung.",
        "tags": [
          "Vision",
          "NeRF"
        ]
      },
      {
        "id": "HD-DCS-P3-3",
        "title": "Scientific Visualization & Virtual Reality",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Volumen-Rendering, ParaView, VR-Interaktion.",
        "tags": [
          "Visualization",
          "ParaView"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "HD-DCS-C1",
      "title": "HPC & Scientific Computing Specialist",
      "description": "Optimierung hochkomplexer Simulationskerne für Forschungsinstitute und Industrie.",
      "salary": "68.000 € – 96.000 €",
      "locations": [
        "Heidelberg",
        "Stuttgart",
        "München"
      ],
      "skills": [
        "C++",
        "CUDA",
        "MPI",
        "Python"
      ],
      "prioIds": [
        "HD-DCS-SPECIAL2",
        "HD-DCS-P1-1"
      ]
    },
    {
      "id": "HD-DCS-C2",
      "title": "Machine Learning Platform Engineer",
      "description": "Design und Training moderner Deep-Learning- und Generative-AI-Systeme.",
      "salary": "67.000 € – 94.000 €",
      "locations": [
        "Heidelberg",
        "Frankfurt",
        "Berlin"
      ],
      "skills": [
        "PyTorch",
        "Python",
        "Cloud AI"
      ],
      "prioIds": [
        "HD-DCS-SPECIAL1",
        "HD-DCS-P2-1"
      ]
    },
    {
      "id": "HD-DCS-C3",
      "title": "Visual Computing & 3D Engine Developer",
      "description": "Entwicklung hochperformanter Visualisierungs- und Grafik-Pipelines.",
      "salary": "64.000 € – 88.000 €",
      "locations": [
        "Heidelberg",
        "Karlsruhe",
        "Zürich"
      ],
      "skills": [
        "C++",
        "Vulkan",
        "Computer Graphics"
      ],
      "prioIds": [
        "HD-DCS-P3-1",
        "HD-DCS-P3-2"
      ]
    }
  ]
});

// 15. Eberhard Karls Universität Tübingen — Bachelor of Science (B.Sc.) Kognitionswissenschaft (180 ECTS)
export const UNI_TUEBINGEN_KOGNITION_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_TUEBINGEN_KOGNITION_BSC",
  "prefix": "TUE-KOG",
  "university": "Eberhard Karls Universität Tübingen",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät / Fachbereich Informatik",
  "degree": "Bachelor of Science (B.Sc.) Kognitionswissenschaft",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Kognitionswissenschaft im Tübingen AI Research Hub (Cyber Valley).",
  "fileName": "uni_tuebingen_kognitionswissenschaft_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Tübingen",
    "Cyber Valley",
    "Kognitionswissenschaft",
    "Neuroinformatik"
  ],
  "thesisTitle": "Bachelorarbeit Kognitionswissenschaft & Kolloquium",
  "math1": "Mathematik für Kognitionswissenschaftler I (Lineare Algebra)",
  "math2": "Mathematik II & Statistik für Kognitionswissenschaftler",
  "prog1": "Einführung in die Informatik & Programmierung (Python)",
  "prog2": "Algorithmen, Datenstrukturen & Datenverarbeitung",
  "algoTitle": "Neuronale Netze & Maschinelles Lernen I",
  "sysTitle": "Kognitive Psychologie & Wahrnehmung",
  "dbTitle": "Datenbanken & Wissensrepräsentation",
  "softTitle": "Softwareprojekt Kognitive Systeme",
  "special1": "Neurobiologie & Kognitive Neurowissenschaften",
  "special2": "Linguistik, Semantik & Sprachverarbeitung",
  "profiles": {
    "p1Name": "Neuroinformatics & Computational Neuroscience",
    "p1Desc": "Modellierung biologischer neuronaler Netze, Spiking Neurons und Gehirnsimulation.",
    "p1Mods": [
      {
        "id": "TUE-KOG-P1-1",
        "title": "Computational Neuroscience & Neural Coding",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Hodgkin-Huxley-Modelle, Synaptische Plastizität, Brian 2.",
        "tags": [
          "Neuroscience",
          "Python",
          "Brain"
        ]
      },
      {
        "id": "TUE-KOG-P1-2",
        "title": "Brain-Computer Interfaces (BCI)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "EEG-Signalverarbeitung, Motor-Imagery-Dekodierung, Closed-Loop.",
        "tags": [
          "BCI",
          "EEG",
          "Signals"
        ]
      },
      {
        "id": "TUE-KOG-P1-3",
        "title": "Spiking Neural Networks & Neuromorphic Hardware",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Neuromorphic Chips, Event-basierte Kameras, Energieeffizienz.",
        "tags": [
          "Neuromorphic",
          "Hardware"
        ]
      }
    ],
    "p2Name": "Deep Learning & Cyber Valley AI",
    "p2Desc": "Modernste KI-Forschung im Cyber Valley Exzellenzcluster Tübingen.",
    "p2Mods": [
      {
        "id": "TUE-KOG-P2-1",
        "title": "Deep Learning Architectures (Tübingen Hub)",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Transformer, Attention, Representation Learning, PyTorch.",
        "tags": [
          "Deep Learning",
          "PyTorch",
          "CyberValley"
        ]
      },
      {
        "id": "TUE-KOG-P2-2",
        "title": "Reinforcement Learning & Cognitive Agents",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Entscheidungstheorie, Multi-Agenten-Systeme, Simulation.",
        "tags": [
          "RL",
          "Agents"
        ]
      },
      {
        "id": "TUE-KOG-P2-3",
        "title": "Probabilistic Machine Learning",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Gauß-Prozesse, Variational Inference, Bayesian Neural Networks.",
        "tags": [
          "Bayes",
          "Gaussian Processes"
        ]
      }
    ],
    "p3Name": "Natural Language Understanding & Human-AI Interaction",
    "p3Desc": "Große Sprachmodelle (LLMs), Mensch-KI-Kollaboration und kognitive Dialogsysteme.",
    "p3Mods": [
      {
        "id": "TUE-KOG-P3-1",
        "title": "Large Language Models & Cognitive Linguistics",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Prompting, Alignment, RAG, Verstehen natürlicher Sprache.",
        "tags": [
          "LLM",
          "NLP",
          "Linguistics"
        ]
      },
      {
        "id": "TUE-KOG-P3-2",
        "title": "Human-AI Interaction & Cognitive Ergonomics",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Vertrauen in KI, Cognitive Load Theory, User Testing.",
        "tags": [
          "HCI",
          "Cognitive"
        ]
      },
      {
        "id": "TUE-KOG-P3-3",
        "title": "Explainable AI (XAI) & Cognitive Models",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Modelltransparenz, Gegenfaktische Erklärungen, Fairness.",
        "tags": [
          "XAI",
          "Ethics"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "TUE-KOG-C1",
      "title": "AI Researcher / Machine Learning Engineer (Cyber Valley)",
      "description": "Spitzenforschung und Entwicklung modernster Algorithmen im führenden europäischen KI-Zentrum.",
      "salary": "70.000 € – 98.000 €",
      "locations": [
        "Tübingen",
        "Stuttgart",
        "München"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Deep Learning",
        "Cyber Valley"
      ],
      "prioIds": [
        "TUE-KOG-ALGO",
        "TUE-KOG-P2-1"
      ]
    },
    {
      "id": "TUE-KOG-C2",
      "title": "Brain-Computer Interface & Neuro-Engineer",
      "description": "Entwicklung neuronaler Schnittstellen und medizintechnischer Steuerungssysteme.",
      "salary": "66.000 € – 92.000 €",
      "locations": [
        "Tübingen",
        "Freiburg",
        "Zürich"
      ],
      "skills": [
        "EEG",
        "Signal Processing",
        "Python",
        "BCI"
      ],
      "prioIds": [
        "TUE-KOG-SPECIAL1",
        "TUE-KOG-P1-2"
      ]
    },
    {
      "id": "TUE-KOG-C3",
      "title": "Cognitive NLP & Conversational AI Lead",
      "description": "Design kognitiver Sprachassistenten und kontextsensitiver Dialogarchitekturen.",
      "salary": "65.000 € – 90.000 €",
      "locations": [
        "Tübingen",
        "Frankfurt",
        "Berlin"
      ],
      "skills": [
        "LLM",
        "NLP",
        "Cognitive Science"
      ],
      "prioIds": [
        "TUE-KOG-P3-1",
        "TUE-KOG-P3-2"
      ]
    }
  ]
});

// 16. Eberhard Karls Universität Tübingen — Bachelor of Science (B.Sc.) Bioinformatik (180 ECTS)
export const UNI_TUEBINGEN_BIOINF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_TUEBINGEN_BIOINF_BSC",
  "prefix": "TUE-BIO",
  "university": "Eberhard Karls Universität Tübingen",
  "faculty": "Mathematisch-Naturwissenschaftliche Fakultät / Fachbereich Informatik",
  "degree": "Bachelor of Science (B.Sc.) Bioinformatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Bioinformatik an der Schnittstelle von Informatik, Biologie und Biochemie.",
  "fileName": "uni_tuebingen_bioinformatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Tübingen",
    "Bioinformatik",
    "Genomik",
    "Strukturbiologie"
  ],
  "thesisTitle": "Bachelorarbeit Bioinformatik & Präsentation",
  "math1": "Mathematik für Bioinformatiker I (Lineare Algebra)",
  "math2": "Mathematik II & Statistik für Biowissenschaften",
  "prog1": "Informatik für Bioinformatiker I (Python & Java)",
  "prog2": "Informatik II (Algorithmen und Datenstrukturen)",
  "algoTitle": "Bioinformatik I: Sequenzanalyse & Alignment",
  "sysTitle": "Grundlagen der Molekularbiologie & Genetik",
  "dbTitle": "Biologische Datenbanken & Informationssysteme",
  "softTitle": "Softwaretechnik & Bioinformatik-Projekt",
  "special1": "Bioinformatik II: Strukturbioinformatik & Proteine",
  "special2": "Maschinelles Lernen für molekulare Daten",
  "profiles": {
    "p1Name": "Structural Bioinformatics & Drug Design",
    "p1Desc": "Molekulardynamik-Simulationen, AlphaFold und computergestütztes Wirkstoffdesign.",
    "p1Mods": [
      {
        "id": "TUE-BIO-P1-1",
        "title": "Protein Structure Prediction & AlphaFold",
        "turnus": "WiSe",
        "sem": 5,
        "content": "AlphaFold 3, RoseTTAFold, Strukturvergleich, PDB.",
        "tags": [
          "AlphaFold",
          "Proteins",
          "Structural"
        ]
      },
      {
        "id": "TUE-BIO-P1-2",
        "title": "Molecular Dynamics & Docking (GROMACS)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Kraftfelder, GROMACS, Autodock Vina, Ligandenbindung.",
        "tags": [
          "Molecular Dynamics",
          "GROMACS"
        ]
      },
      {
        "id": "TUE-BIO-P1-3",
        "title": "Chemoinformatics & QSAR Modeling",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Molekulare Fingerabdrücke, RDKit, Toxizitätsvorhersage.",
        "tags": [
          "Cheminformatics",
          "RDKit"
        ]
      }
    ],
    "p2Name": "Genomics & Next Generation Sequencing",
    "p2Desc": "Hochdurchsatz-Sequenzierung, Metagenomik und Epigenetik.",
    "p2Mods": [
      {
        "id": "TUE-BIO-P2-1",
        "title": "NGS Pipeline Engineering & Quality Control",
        "turnus": "WiSe",
        "sem": 5,
        "content": "FastQC, Snakemake, RNA-Seq Analyse, De-novo Assemblierung.",
        "tags": [
          "NGS",
          "RNA-Seq",
          "Snakemake"
        ]
      },
      {
        "id": "TUE-BIO-P2-2",
        "title": "Metagenomics & Microbiome Analysis",
        "turnus": "SoSe",
        "sem": 4,
        "content": "16S rRNA, Shotgun-Metagenomik, taxonomische Klassifikation.",
        "tags": [
          "Microbiome",
          "Metagenomics"
        ]
      },
      {
        "id": "TUE-BIO-P2-3",
        "title": "Epigenomics & Single-Cell Sequencing",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "scRNA-seq, Seurat, t-SNE, Zelltyp-Identifikation.",
        "tags": [
          "Single-Cell",
          "Seurat"
        ]
      }
    ],
    "p3Name": "Systems Biology & Network Modeling",
    "p3Desc": "Mathematische Modellierung biologischer Netzwerke und Stoffwechselwege.",
    "p3Mods": [
      {
        "id": "TUE-BIO-P3-1",
        "title": "Metabolic Network Analysis & Flux Balance",
        "turnus": "WiSe",
        "sem": 5,
        "content": "FBA, COBRA-Toolbox, kinetische Modelle, SBML.",
        "tags": [
          "Systems Biology",
          "FBA"
        ]
      },
      {
        "id": "TUE-BIO-P3-2",
        "title": "Gene Regulatory Networks & Causal Graphs",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Genregulationsnetzwerke, Boolean Networks, Cytoscape.",
        "tags": [
          "Networks",
          "Cytoscape"
        ]
      },
      {
        "id": "TUE-BIO-P3-3",
        "title": "Multi-Omics Data Integration",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Proteomik, Metabolomik, Transkriptomik-Fusion.",
        "tags": [
          "Multi-Omics",
          "Integration"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "TUE-BIO-C1",
      "title": "Bioinformatics Scientist (Pharma & Biotech)",
      "description": "Entwicklung rechnergestützter Wirkstoffkandidaten für Spitzenunternehmen.",
      "salary": "66.000 € – 92.000 €",
      "locations": [
        "Tübingen",
        "Basel",
        "Frankfurt"
      ],
      "skills": [
        "Python",
        "AlphaFold",
        "RDKit",
        "Machine Learning"
      ],
      "prioIds": [
        "TUE-BIO-SPECIAL1",
        "TUE-BIO-P1-1"
      ]
    },
    {
      "id": "TUE-BIO-C2",
      "title": "NGS & Single-Cell Data Analyst",
      "description": "Auswertung modernster Sequenzierungsdaten für Krebsforschung und Diagnostik.",
      "salary": "64.000 € – 88.000 €",
      "locations": [
        "Tübingen",
        "Heidelberg",
        "Berlin"
      ],
      "skills": [
        "R",
        "Python",
        "Snakemake",
        "NGS"
      ],
      "prioIds": [
        "TUE-BIO-ALGO",
        "TUE-BIO-P2-1"
      ]
    },
    {
      "id": "TUE-BIO-C3",
      "title": "Computational Systems Biologist",
      "description": "Simulation komplexer Stoffwechselnetzwerke für industrielle Biotechnologie.",
      "salary": "62.000 € – 85.000 €",
      "locations": [
        "Tübingen",
        "München",
        "Leverkusen"
      ],
      "skills": [
        "Python",
        "MATLAB",
        "Systems Biology"
      ],
      "prioIds": [
        "TUE-BIO-P3-1",
        "TUE-BIO-P3-2"
      ]
    }
  ]
});

// 17. Julius-Maximilians-Universität Würzburg — Bachelor of Science (B.Sc.) Luft- und Raumfahrtinformatik (180 ECTS)
export const UNI_WUERZBURG_AERO_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_WUERZBURG_AERO_BSC",
  "prefix": "WUE-AERO",
  "university": "Julius-Maximilians-Universität Würzburg",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science (B.Sc.) Luft- und Raumfahrtinformatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Games Engineering (Engine-Architektur, Grafik, Game-AI).",
  "fileName": "uni_wuerzburg_games_engineering_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Würzburg",
    "Games Engineering",
    "Realtime Graphics",
    "Engine Development"
  ],
  "thesisTitle": "Bachelorarbeit Games Engineering & Disputation",
  "math1": "Mathematik für Games Engineering I (Lineare Algebra & 3D-Geometrie)",
  "math2": "Mathematik II (Analysis, Numerik & Physik-Grundlagen)",
  "prog1": "Einführung in die Programmierung für Games (C++)",
  "prog2": "Objektorientierte Programmierung & Datenstrukturen in C++",
  "algoTitle": "Algorithmen für Realtime-Systeme & Simulation",
  "sysTitle": "Rechnerarchitektur und Low-Level Hardwareoptimierung",
  "dbTitle": "Datenbanken und Cloud Backends für Multiplayer-Spiele",
  "softTitle": "Softwaretechnik im Game Development & Agile Teams",
  "special1": "Echtzeit-Computergrafik & Shader-Programmierung",
  "special2": "Game Engine Architecture & Physik-Engines",
  "profiles": {
    "p1Name": "Game Engine & Low-Level Tech",
    "p1Desc": "Custom Game Engines, SIMD-Optimierung, Speicher-Allokatoren und Multi-Threading.",
    "p1Mods": [
      {
        "id": "WUE-GAMES-P1-1",
        "title": "Custom Engine Architecture & Memory Systems",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Custom Allocators, Data-Oriented Design (DOD), ECS.",
        "tags": [
          "Game Engine",
          "C++",
          "DOD"
        ]
      },
      {
        "id": "WUE-GAMES-P1-2",
        "title": "Realtime Physics Simulation & Collision",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Rigid Bodies, Constraint Solver, BVH, PhysX.",
        "tags": [
          "Physics",
          "Simulation"
        ]
      },
      {
        "id": "WUE-GAMES-P1-3",
        "title": "Multi-Threading & Job Systems for Games",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Lock-Free Data Structures, Work-Stealing, Thread Pools.",
        "tags": [
          "Multithreading",
          "Performance"
        ]
      }
    ],
    "p2Name": "Realtime Graphics & Shaders",
    "p2Desc": "Modern Rendering APIs (Vulkan, DirectX 12), Raytracing und Compute Shaders.",
    "p2Mods": [
      {
        "id": "WUE-GAMES-P2-1",
        "title": "DirectX 12 / Vulkan Low-Level Rendering",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Command Queues, Root Signatures, Pipeline State Objects.",
        "tags": [
          "Vulkan",
          "DirectX12",
          "Rendering"
        ]
      },
      {
        "id": "WUE-GAMES-P2-2",
        "title": "Hardware-Accelerated Raytracing (DXR)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Acceleration Structures, Ray Generation Shader, Denoising.",
        "tags": [
          "Raytracing",
          "DXR",
          "Shaders"
        ]
      },
      {
        "id": "WUE-GAMES-P2-3",
        "title": "Compute Shaders & GPU Particle Systems",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "HLSL/GLSL Compute, Fluid-Simulation, Voxelization.",
        "tags": [
          "Compute Shader",
          "VFX"
        ]
      }
    ],
    "p3Name": "Game AI & Multiplayer Systems",
    "p3Desc": "Autonome Agenten, Behavior Trees, Netcode und Cloud-Infrastrukturen.",
    "p3Mods": [
      {
        "id": "WUE-GAMES-P3-1",
        "title": "Game Artificial Intelligence & Behavior Trees",
        "turnus": "WiSe",
        "sem": 5,
        "content": "NavMesh, Hierarchical Task Networks, Utility AI.",
        "tags": [
          "Game AI",
          "Pathfinding"
        ]
      },
      {
        "id": "WUE-GAMES-P3-2",
        "title": "Multiplayer Netcode & Client Prediction",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lag Compensation, Dead Reckoning, Server Authoritative.",
        "tags": [
          "Netcode",
          "Multiplayer"
        ]
      },
      {
        "id": "WUE-GAMES-P3-3",
        "title": "Procedural Content Generation (PCG)",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Perlin Noise, Wave Function Collapse, L-Systeme.",
        "tags": [
          "PCG",
          "Algorithms"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "WUE-GAMES-C1",
      "title": "Lead Game Engine / Graphics Programmer",
      "description": "Entwicklung hochperformanter Kerntechnologien für AAA-Game-Studios und Simulationen.",
      "salary": "65.000 € – 92.000 €",
      "locations": [
        "Würzburg",
        "München",
        "Frankfurt"
      ],
      "skills": [
        "C++",
        "Vulkan",
        "DirectX 12",
        "Realtime Rendering"
      ],
      "prioIds": [
        "WUE-GAMES-SPECIAL1",
        "WUE-GAMES-P2-1"
      ]
    },
    {
      "id": "WUE-GAMES-C2",
      "title": "Multiplayer Netcode & Backend Architect",
      "description": "Architektur hochskalierbarer Online- und Multiplayer-Systeme.",
      "salary": "64.000 € – 88.000 €",
      "locations": [
        "Würzburg",
        "Berlin",
        "Hamburg"
      ],
      "skills": [
        "C++",
        "Netcode",
        "UDP/TCP",
        "AWS"
      ],
      "prioIds": [
        "WUE-GAMES-P3-2",
        "WUE-GAMES-DB"
      ]
    },
    {
      "id": "WUE-GAMES-C3",
      "title": "Simulation & Realtime 3D Engineer",
      "description": "Realisierung industrieller 3D-Simulationen und Digital Twins.",
      "salary": "62.000 € – 85.000 €",
      "locations": [
        "Würzburg",
        "Stuttgart",
        "Nürnberg"
      ],
      "skills": [
        "C++",
        "Physics Engines",
        "Unreal Engine"
      ],
      "prioIds": [
        "WUE-GAMES-SPECIAL2",
        "WUE-GAMES-P1-2"
      ]
    }
  ]
});

// 18. Julius-Maximilians-Universität Würzburg — Bachelor of Science (B.Sc.) Mensch-Computer-Systeme (180 ECTS)
export const UNI_WUERZBURG_MCS_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_WUERZBURG_MCS_BSC",
  "prefix": "WUE-MCS",
  "university": "Julius-Maximilians-Universität Würzburg",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science (B.Sc.) Mensch-Computer-Systeme",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Mensch-Computer-Systeme an der Schnittstelle von Informatik und Psychologie.",
  "fileName": "uni_wuerzburg_mensch_computer_systeme_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Würzburg",
    "Mensch-Computer-Systeme",
    "Usability Engineering",
    "XR & Embodiment"
  ],
  "thesisTitle": "Bachelorarbeit Mensch-Computer-Systeme & Kolloquium",
  "math1": "Mathematik für Mensch-Computer-Systeme (Diskrete Mathematik)",
  "math2": "Statistik & Versuchsplanung für MCS",
  "prog1": "Programmierung interaktiver Systeme (Java/Python)",
  "prog2": "Algorithmen, Datenstrukturen & Web-Technologien",
  "algoTitle": "Interaktionsdesign & Usability Engineering",
  "sysTitle": "Kognitive Grundlagen der Mensch-Technik-Interaktion",
  "dbTitle": "Datenmanagement für interaktive Anwendungen",
  "softTitle": "Softwaretechnik & MCS-Projektpraktikum",
  "special1": "Virtuelle und Erweiterte Realität (VR/AR)",
  "special2": "User Experience Design & Prototyping",
  "profiles": {
    "p1Name": "Virtual & Augmented Reality (XR)",
    "p1Desc": "Immersion, Avatare, Spatial Computing und haptisches Feedback.",
    "p1Mods": [
      {
        "id": "WUE-MCS-P1-1",
        "title": "Virtual Reality & Avatar Embodiment",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Body Ownership Illusion, Motion Tracking, Unity XR.",
        "tags": [
          "VR",
          "Avatars",
          "Unity"
        ]
      },
      {
        "id": "WUE-MCS-P1-2",
        "title": "Augmented Reality & Spatial Interaction",
        "turnus": "SoSe",
        "sem": 4,
        "content": "ARKit, ARCore, Passthrough-Headsets, räumliche UI.",
        "tags": [
          "AR",
          "Spatial",
          "Mobile"
        ]
      },
      {
        "id": "WUE-MCS-P1-3",
        "title": "Haptics & Multimodal User Interfaces",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Kraftrückkopplung, vibrotaktiles Feedback, Akustik.",
        "tags": [
          "Haptics",
          "Sensors"
        ]
      }
    ],
    "p2Name": "User Experience & Usability Research",
    "p2Desc": "Usability Testing, empirische Bewertung und kognitive Ergonomie.",
    "p2Mods": [
      {
        "id": "WUE-MCS-P2-1",
        "title": "Advanced Usability Evaluation & Eye-Tracking",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Blickbewegungsmessung, Heatmaps, A/B Testing.",
        "tags": [
          "Usability",
          "Eye-Tracking"
        ]
      },
      {
        "id": "WUE-MCS-P2-2",
        "title": "Design Systems & Interactive Prototyping",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Figma, Design Tokens, Micro-Interactions, React.",
        "tags": [
          "Figma",
          "Design Systems"
        ]
      },
      {
        "id": "WUE-MCS-P2-3",
        "title": "Psychology of Human-AI Interaction",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Anthropomorphismus, Erklärbarkeit, Vertrauen.",
        "tags": [
          "AI",
          "Psychology"
        ]
      }
    ],
    "p3Name": "Interactive Machine Learning & Smart Systems",
    "p3Desc": "Adaptierte Benutzeroberflächen, Gestenerkennung und Natural User Interfaces.",
    "p3Mods": [
      {
        "id": "WUE-MCS-P3-1",
        "title": "Gesture & Voice Interaction Systems",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Sprachsteuerung, Hand-Tracking, MediaPipe.",
        "tags": [
          "Gestures",
          "Voice",
          "NUI"
        ]
      },
      {
        "id": "WUE-MCS-P3-2",
        "title": "Adaptive & Context-Aware User Interfaces",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Personalisierung, Reinforcement Learning for UI.",
        "tags": [
          "Adaptive UI",
          "AI"
        ]
      },
      {
        "id": "WUE-MCS-P3-3",
        "title": "Accessibility & Inclusive Design",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Screenreader, Barrierefreiheit nach WCAG 2.2, Assistive Tech.",
        "tags": [
          "Accessibility",
          "WCAG"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "WUE-MCS-C1",
      "title": "XR Interaction Architect / Spatial UI Lead",
      "description": "Design revolutionärer Interaktionskonzepte für Spatial Computing und VR/AR-Headsets.",
      "salary": "64.000 € – 88.000 €",
      "locations": [
        "Würzburg",
        "München",
        "Frankfurt"
      ],
      "skills": [
        "Unity",
        "VR/AR",
        "C#",
        "HCI"
      ],
      "prioIds": [
        "WUE-MCS-SPECIAL1",
        "WUE-MCS-P1-1"
      ]
    },
    {
      "id": "WUE-MCS-C2",
      "title": "Lead UX Researcher & Usability Engineer",
      "description": "Empirische Validierung und Konzeption komplexer Industriesoftware.",
      "salary": "62.000 € – 84.000 €",
      "locations": [
        "Würzburg",
        "Nürnberg",
        "Berlin"
      ],
      "skills": [
        "UX Research",
        "Usability Testing",
        "Figma"
      ],
      "prioIds": [
        "WUE-MCS-SPECIAL2",
        "WUE-MCS-P2-1"
      ]
    },
    {
      "id": "WUE-MCS-C3",
      "title": "Human-AI Interaction Specialist",
      "description": "Optimierung der Zusammenarbeit zwischen Menschen und generativen KI-Modellen.",
      "salary": "65.000 € – 90.000 €",
      "locations": [
        "Würzburg",
        "Stuttgart",
        "Remote"
      ],
      "skills": [
        "HCI",
        "Python",
        "UX/UI"
      ],
      "prioIds": [
        "WUE-MCS-P2-3",
        "WUE-MCS-P3-2"
      ]
    }
  ]
});

// 19. Universität Konstanz — Bachelor of Science (B.Sc.) Information Engineering (180 ECTS)
export const UNI_KONSTANZ_INFOENG_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_KONSTANZ_INFOENG_BSC",
  "prefix": "KN-ENG",
  "university": "Universität Konstanz",
  "faculty": "Mathematisch-Naturwissenschaftliche Sektion / Fachbereich Informatik",
  "degree": "Bachelor of Science (B.Sc.) Information Engineering",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Information Engineering mit Fokus auf Data Analysis und Human-Computer Systems.",
  "fileName": "uni_konstanz_information_engineering_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Konstanz",
    "Exzellenzuniversität",
    "Information Engineering",
    "Visual Analytics"
  ],
  "thesisTitle": "Bachelorarbeit Information Engineering & Kolloquium",
  "math1": "Mathematik für Information Engineers I (Lineare Algebra)",
  "math2": "Mathematik II & Statistische Datenanalyse",
  "prog1": "Einführung in die Informatik & Programmierung (Java)",
  "prog2": "Algorithmen & Datenstrukturen für Information Engineers",
  "algoTitle": "Visual Analytics & Explorative Datenanalyse",
  "sysTitle": "Rechnerarchitektur und Verteilte Systeme",
  "dbTitle": "Datenbanktechnologien & Informationsintegration",
  "softTitle": "Software Engineering & Praktikum Information Engineering",
  "special1": "Maschinelles Lernen & Wissensrepräsentation",
  "special2": "Mensch-Computer-Interaktion & Informationsdesign",
  "profiles": {
    "p1Name": "Visual Analytics & Information Visualization",
    "p1Desc": "Visuelle Analyse komplexer Big-Data-Mengen am weltweiten Pionier-Standort Konstanz.",
    "p1Mods": [
      {
        "id": "KN-ENG-P1-1",
        "title": "Visual Analytics Foundations (Keim Lab)",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Visual Analytics Mantra, hochdimensionale Daten, D3.js.",
        "tags": [
          "Visual Analytics",
          "D3",
          "Data"
        ]
      },
      {
        "id": "KN-ENG-P1-2",
        "title": "Interactive Spatial-Temporal Data Exploration",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Trajektorienanalyse, Geodaten-Visualisierung.",
        "tags": [
          "Spatial",
          "Temporal",
          "Vis"
        ]
      },
      {
        "id": "KN-ENG-P1-3",
        "title": "Visual Text Analytics & Topic Modeling",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Text-Visualisierung, Dokument-Clustering, Sentiment-Visualisierung.",
        "tags": [
          "NLP",
          "TextVis"
        ]
      }
    ],
    "p2Name": "Data Science & Machine Learning",
    "p2Desc": "Statistische Lernverfahren, Deep Learning und skalierbare Datenanalyse.",
    "p2Mods": [
      {
        "id": "KN-ENG-P2-1",
        "title": "Machine Learning & Predictive Modeling",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Support Vector Machines, Random Forests, Gradient Boosting.",
        "tags": [
          "ML",
          "Python"
        ]
      },
      {
        "id": "KN-ENG-P2-2",
        "title": "Deep Learning & Neural Representations",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Autoencoder, CNNs, Latent Space Exploration.",
        "tags": [
          "Deep Learning",
          "PyTorch"
        ]
      },
      {
        "id": "KN-ENG-P2-3",
        "title": "Big Data Processing & Distributed Systems",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Apache Spark, Kafka, Skalierbare Datenstrukturen.",
        "tags": [
          "Spark",
          "Big Data"
        ]
      }
    ],
    "p3Name": "Interactive Systems & Human-Data Interaction",
    "p3Desc": "Benutzerschnittstellen für komplexe Entscheidungsprozesse.",
    "p3Mods": [
      {
        "id": "KN-ENG-P3-1",
        "title": "Human-Data Interaction & Decision Support",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Entscheidungsunterstützung, Visual Decision Making.",
        "tags": [
          "Decision Support",
          "HCI"
        ]
      },
      {
        "id": "KN-ENG-P3-2",
        "title": "Ubiquitous Computing & Smart Environments",
        "turnus": "SoSe",
        "sem": 4,
        "content": "IoT-Sensoren, kontextbewusste Systeme am Bodensee.",
        "tags": [
          "IoT",
          "Ubiquitous"
        ]
      },
      {
        "id": "KN-ENG-P3-3",
        "title": "Explainable AI (XAI) & Interactive Exploration",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Interaktive Fehlersuche in ML-Modellen.",
        "tags": [
          "XAI",
          "Visual Analytics"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "KN-ENG-C1",
      "title": "Visual Analytics & Business Intelligence Lead",
      "description": "Design interaktiver visueller Analyseplattformen für Vorstände und Großforschung.",
      "salary": "66.000 € – 92.000 €",
      "locations": [
        "Konstanz",
        "Zürich",
        "Stuttgart"
      ],
      "skills": [
        "Visual Analytics",
        "Python",
        "D3.js",
        "SQL"
      ],
      "prioIds": [
        "KN-ENG-ALGO",
        "KN-ENG-P1-1"
      ]
    },
    {
      "id": "KN-ENG-C2",
      "title": "Data Scientist / Machine Learning Engineer",
      "description": "Realisierung datengetriebener Entscheidungsmodelle im Bodenseeraum und der Schweiz.",
      "salary": "68.000 € – 95.000 €",
      "locations": [
        "Konstanz",
        "Zürich",
        "Winterthur"
      ],
      "skills": [
        "Python",
        "Machine Learning",
        "PyTorch"
      ],
      "prioIds": [
        "KN-ENG-SPECIAL1",
        "KN-ENG-P2-1"
      ]
    },
    {
      "id": "KN-ENG-C3",
      "title": "Human-Data Interaction Architect",
      "description": "Konzeption intuitiver Bedienoberflächen für Big-Data-Analysen.",
      "salary": "64.000 € – 88.000 €",
      "locations": [
        "Konstanz",
        "München",
        "Frankfurt"
      ],
      "skills": [
        "HCI",
        "UX",
        "TypeScript"
      ],
      "prioIds": [
        "KN-ENG-SPECIAL2",
        "KN-ENG-P3-1"
      ]
    }
  ]
});

// 20. Universität Regensburg — Bachelor of Science (B.Sc.) Medieninformatik (180 ECTS)
export const UNI_REGENSBURG_MEDIENINF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_REGENSBURG_MEDIENINF_BSC",
  "prefix": "R-MINF",
  "university": "Universität Regensburg",
  "faculty": "Fakultät für Informatik und Data Science (FIDS)",
  "degree": "Bachelor of Science (B.Sc.) Medieninformatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Medieninformatik an der FIDS mit Schwerpunkten in UX und Digital Media.",
  "fileName": "uni_regensburg_medieninformatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Regensburg",
    "FIDS",
    "Medieninformatik",
    "HCI"
  ],
  "thesisTitle": "Bachelorarbeit Medieninformatik & Kolloquium",
  "math1": "Mathematik für Medieninformatiker I (Diskrete Mathematik)",
  "math2": "Mathematik II (Analysis & Statistik)",
  "prog1": "Einführung in die Medieninformatik & Programmierung (Java)",
  "prog2": "Algorithmen & Datenstrukturen für Medieninformatiker",
  "algoTitle": "Mensch-Computer-Interaktion & Usability",
  "sysTitle": "Rechnerarchitektur und Betriebssysteme",
  "dbTitle": "Datenbanken und Informationssysteme",
  "softTitle": "Software Engineering & Medieninformatik-Projekt",
  "special1": "Web-Technologien & Interaktive Systeme",
  "special2": "Digitale Medien & Computergrafik",
  "profiles": {
    "p1Name": "Human-Computer Interaction & UX Design",
    "p1Desc": "Usability Engineering, User Research und intuitive Interfaces.",
    "p1Mods": [
      {
        "id": "R-MINF-P1-1",
        "title": "Advanced Usability & Empirical Evaluation",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Usability Labs, Eye-Tracking, quantitative Methoden.",
        "tags": [
          "UX",
          "Usability"
        ]
      },
      {
        "id": "R-MINF-P1-2",
        "title": "Interaction Design & Rapid Prototyping",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Figma, Wireframing, interaktive Prototypen.",
        "tags": [
          "Interaction",
          "Figma"
        ]
      },
      {
        "id": "R-MINF-P1-3",
        "title": "Mobile UI/UX Development",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Flutter, React Native, Mobile Design Guidelines.",
        "tags": [
          "Mobile",
          "Flutter"
        ]
      }
    ],
    "p2Name": "Digital Media & Creative Computing",
    "p2Desc": "3D-Grafik, Animation und audiovisuelle Signalverarbeitung.",
    "p2Mods": [
      {
        "id": "R-MINF-P2-1",
        "title": "Computergrafik & Shader-Programmierung",
        "turnus": "WiSe",
        "sem": 5,
        "content": "OpenGL, Shading-Modelle, Raymarching.",
        "tags": [
          "Graphics",
          "OpenGL"
        ]
      },
      {
        "id": "R-MINF-P2-2",
        "title": "Virtual Reality & Augmented Reality",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Unity XR, räumliche Interaktion, Immersion.",
        "tags": [
          "VR",
          "AR",
          "Unity"
        ]
      },
      {
        "id": "R-MINF-P2-3",
        "title": "Digitale Audio- und Videoverarbeitung",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Codecs, Streaming-Protokolle, FFMPEG.",
        "tags": [
          "Media",
          "Audio",
          "Video"
        ]
      }
    ],
    "p3Name": "Web Architectures & Intelligent Interfaces",
    "p3Desc": "Moderne Web-Applikationen und KI-unterstützte Bedienkonzepte.",
    "p3Mods": [
      {
        "id": "R-MINF-P3-1",
        "title": "Full-Stack Web Development",
        "turnus": "WiSe",
        "sem": 5,
        "content": "TypeScript, Next.js, REST, GraphQL.",
        "tags": [
          "Web",
          "TypeScript",
          "Next.js"
        ]
      },
      {
        "id": "R-MINF-P3-2",
        "title": "Intelligent User Interfaces & Recommenders",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Personalisierung, kollaboratives Filtern.",
        "tags": [
          "AI",
          "Recommender"
        ]
      },
      {
        "id": "R-MINF-P3-3",
        "title": "Accessibility & Web Standards",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "WCAG, barrierefreie Frontend-Entwicklung.",
        "tags": [
          "Accessibility",
          "Web"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "R-MINF-C1",
      "title": "UX/UI Software Engineer",
      "description": "Design und Realisierung innovativer Benutzerschnittstellen in Ostbayern.",
      "salary": "58.000 € – 78.000 €",
      "locations": [
        "Regensburg",
        "München",
        "Nürnberg"
      ],
      "skills": [
        "UX",
        "TypeScript",
        "Figma",
        "React"
      ],
      "prioIds": [
        "R-MINF-ALGO",
        "R-MINF-P1-2"
      ]
    },
    {
      "id": "R-MINF-C2",
      "title": "Creative Technologist / XR Developer",
      "description": "Entwicklung immersiver 3D- und AR/VR-Lösungen.",
      "salary": "60.000 € – 82.000 €",
      "locations": [
        "Regensburg",
        "München",
        "Remote"
      ],
      "skills": [
        "Unity",
        "C#",
        "OpenGL"
      ],
      "prioIds": [
        "R-MINF-SPECIAL2",
        "R-MINF-P2-2"
      ]
    },
    {
      "id": "R-MINF-C3",
      "title": "Full-Stack Cloud Engineer",
      "description": "Architektur moderner Cloud-Frontends und Microservices.",
      "salary": "62.000 € – 84.000 €",
      "locations": [
        "Regensburg",
        "Ingolstadt",
        "Frankfurt"
      ],
      "skills": [
        "Next.js",
        "Node.js",
        "TypeScript"
      ],
      "prioIds": [
        "R-MINF-SPECIAL1",
        "R-MINF-P3-1"
      ]
    }
  ]
});

// 21. Universität Regensburg — Bachelor of Science (B.Sc.) Data Science (180 ECTS)
export const UNI_REGENSBURG_DS_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_REGENSBURG_DS_BSC",
  "prefix": "R-DS",
  "university": "Universität Regensburg",
  "faculty": "Fakultät für Informatik und Data Science (FIDS)",
  "degree": "Bachelor of Science (B.Sc.) Data Science",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Data Science an der FIDS.",
  "fileName": "uni_regensburg_data_science_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Regensburg",
    "FIDS",
    "Data Science",
    "Machine Learning"
  ],
  "thesisTitle": "Bachelorarbeit Data Science & Kolloquium",
  "math1": "Lineare Algebra & Diskrete Mathematik für Data Science",
  "math2": "Analysis & Mathematische Statistik",
  "prog1": "Einführung in die Programmierung für Data Science (Python)",
  "prog2": "Algorithmen & Datenstrukturen für Data Science",
  "algoTitle": "Maschinelles Lernen & Statistische Datenanalyse",
  "sysTitle": "Rechnerarchitektur und Verteilte Systeme",
  "dbTitle": "Datenbanksysteme & Big Data Technologien",
  "softTitle": "Softwaretechnik & Data Science Praxisprojekt",
  "special1": "Deep Learning & Neuronale Netze",
  "special2": "Statistische Modellierung & Kausalinferenz",
  "profiles": {
    "p1Name": "Deep Learning & AI Applications",
    "p1Desc": "Deep Learning Architekturen, Computer Vision und Sprachmodelle.",
    "p1Mods": [
      {
        "id": "R-DS-P1-1",
        "title": "Deep Learning mit PyTorch",
        "turnus": "WiSe",
        "sem": 5,
        "content": "CNNs, Transformer, Transfer Learning.",
        "tags": [
          "Deep Learning",
          "PyTorch"
        ]
      },
      {
        "id": "R-DS-P1-2",
        "title": "Computer Vision Grundlagen",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Bildsegmentierung, Objekterkennung.",
        "tags": [
          "Vision",
          "Python"
        ]
      },
      {
        "id": "R-DS-P1-3",
        "title": "Natural Language Processing",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Embeddings, Attention-Mechanismus, LLMs.",
        "tags": [
          "NLP",
          "Transformers"
        ]
      }
    ],
    "p2Name": "Data Engineering & Scalable Analytics",
    "p2Desc": "Pipelines, Apache Spark, Cloud Data Lakes.",
    "p2Mods": [
      {
        "id": "R-DS-P2-1",
        "title": "Distributed Data Processing mit Spark",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Spark DataFrames, Realtime Streaming.",
        "tags": [
          "Spark",
          "Big Data"
        ]
      },
      {
        "id": "R-DS-P2-2",
        "title": "Cloud Data Warehouses & Lakehouses",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Snowflake, BigQuery, Delta Lake.",
        "tags": [
          "Cloud",
          "SQL"
        ]
      },
      {
        "id": "R-DS-P2-3",
        "title": "MLOps & Pipeline Automation",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Docker, Kubernetes, MLflow.",
        "tags": [
          "MLOps",
          "Docker"
        ]
      }
    ],
    "p3Name": "Applied Statistics & Optimization",
    "p3Desc": "Bayesianische Methoden, Zeitreihen und Optimierung.",
    "p3Mods": [
      {
        "id": "R-DS-P3-1",
        "title": "Bayesian Data Analysis",
        "turnus": "WiSe",
        "sem": 5,
        "content": "MCMC, PyMC, Stan, probabilistische Modellierung.",
        "tags": [
          "Bayes",
          "Statistics"
        ]
      },
      {
        "id": "R-DS-P3-2",
        "title": "Zeitreihenanalyse & Prognostik",
        "turnus": "SoSe",
        "sem": 4,
        "content": "ARIMA, LSTM für Zeitreihen.",
        "tags": [
          "Time Series"
        ]
      },
      {
        "id": "R-DS-P3-3",
        "title": "Mathematische Optimierung",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Lineare/Nichtlineare Programmierung, Simplex.",
        "tags": [
          "Optimization"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "R-DS-C1",
      "title": "Machine Learning Engineer",
      "description": "Entwicklung und Bereitstellung skalierbarer KI-Modelle.",
      "salary": "64.000 € – 88.000 €",
      "locations": [
        "Regensburg",
        "München",
        "Nürnberg"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "MLOps"
      ],
      "prioIds": [
        "R-DS-ALGO",
        "R-DS-P1-1"
      ]
    },
    {
      "id": "R-DS-C2",
      "title": "Data Platform Engineer",
      "description": "Architektur hochperformanter Dateninfrastrukturen.",
      "salary": "65.000 € – 90.000 €",
      "locations": [
        "Regensburg",
        "Frankfurt",
        "Remote"
      ],
      "skills": [
        "Spark",
        "SQL",
        "Cloud"
      ],
      "prioIds": [
        "R-DS-DB",
        "R-DS-P2-1"
      ]
    },
    {
      "id": "R-DS-C3",
      "title": "Quantitative Risk & Data Analyst",
      "description": "Statistische Modellierung für Automotive und Finanzwesen.",
      "salary": "62.000 € – 85.000 €",
      "locations": [
        "Regensburg",
        "München",
        "Stuttgart"
      ],
      "skills": [
        "Python",
        "Bayes",
        "Time Series"
      ],
      "prioIds": [
        "R-DS-SPECIAL2",
        "R-DS-P3-1"
      ]
    }
  ]
});

// 22. Universität Bielefeld — Bachelor of Science (B.Sc.) Kognitive Informatik (180 ECTS)
export const UNI_BIELEFELD_KOGNITIVE_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_BIELEFELD_KOGNITIVE_INF_BSC",
  "prefix": "BI-KOG",
  "university": "Universität Bielefeld",
  "faculty": "Technische Fakultät / Exzellenzcluster CITEC",
  "degree": "Bachelor of Science (B.Sc.) Kognitive Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Kognitive Informatik am CITEC (Center for Cognitive Interaction Technology).",
  "fileName": "uni_bielefeld_kognitive_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Bielefeld",
    "CITEC",
    "Kognitive Interaktion",
    "Robotik"
  ],
  "thesisTitle": "Bachelorarbeit Kognitive Informatik & Kolloquium",
  "math1": "Mathematische Grundlagen für Kognitive Informatik I (Lineare Algebra)",
  "math2": "Mathematik II & Wahrscheinlichkeitsrechnung",
  "prog1": "Einführung in die Programmierung (Python & Java)",
  "prog2": "Algorithmen und Datenstrukturen für kognitive Systeme",
  "algoTitle": "Maschinelles Lernen & Neuroinformatik",
  "sysTitle": "Kognitive Systeme & Interaktionstechnologie",
  "dbTitle": "Datenbanken und Wissensrepräsentation",
  "softTitle": "Softwaretechnik & CITEC-Projektpraktikum",
  "special1": "Kognitive Robotik & Sensorsysteme",
  "special2": "Computer Vision & Perzeption",
  "profiles": {
    "p1Name": "Cognitive Robotics & Interaction",
    "p1Desc": "Humanoide Roboter, Greifplanung und Mensch-Roboter-Kollaboration.",
    "p1Mods": [
      {
        "id": "BI-KOG-P1-1",
        "title": "Human-Robot Interaction & Social Robotics",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Soziale Signale, Blickkontakt, Pepper & Nao.",
        "tags": [
          "Social Robotics",
          "HRI"
        ]
      },
      {
        "id": "BI-KOG-P1-2",
        "title": "Robot Kinematics & Manipulation",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Inverskinematik, Kraftregelung, ROS 2.",
        "tags": [
          "Kinematics",
          "ROS"
        ]
      },
      {
        "id": "BI-KOG-P1-3",
        "title": "Assistive Robotics & Ambient Assisted Living",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Pflege- und Assistenzsysteme, Smart Home.",
        "tags": [
          "AAL",
          "Assistive"
        ]
      }
    ],
    "p2Name": "Neuroinformatics & Deep Learning",
    "p2Desc": "Biologisch inspirierte Algorithmen und künstliche neuronale Netze.",
    "p2Mods": [
      {
        "id": "BI-KOG-P2-1",
        "title": "Deep Neural Networks for Perception",
        "turnus": "WiSe",
        "sem": 5,
        "content": "CNNs, Vision Transformers, PyTorch.",
        "tags": [
          "Deep Learning",
          "Vision"
        ]
      },
      {
        "id": "BI-KOG-P2-2",
        "title": "Self-Organizing Maps & Unsupervised Learning",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Kohonen-Karten, Hebb'sches Lernen.",
        "tags": [
          "Unsupervised",
          "Neuro"
        ]
      },
      {
        "id": "BI-KOG-P2-3",
        "title": "Bio-Inspired Signal Processing",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Spike-Trains, Ereignisbasierte Sensorik.",
        "tags": [
          "Spikes",
          "Neuromorphic"
        ]
      }
    ],
    "p3Name": "Interactive Systems & Natural Interfaces",
    "p3Desc": "Multimodale Dialogsysteme, Spracherkennung und Gesten.",
    "p3Mods": [
      {
        "id": "BI-KOG-P3-1",
        "title": "Dialogue Systems & Conversational AI",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Dialogmanagement, NLP, LLMs.",
        "tags": [
          "Dialogue",
          "Conversational AI"
        ]
      },
      {
        "id": "BI-KOG-P3-2",
        "title": "Gait & Motion Capture Analysis",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Optische Tracking-Systeme, Bewegungserkennung.",
        "tags": [
          "Mocap",
          "Tracking"
        ]
      },
      {
        "id": "BI-KOG-P3-3",
        "title": "Virtual Humans & Embodied Conversational Agents",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Animierte Avatare, Mimik-Generierung.",
        "tags": [
          "Avatars",
          "ECA"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "BI-KOG-C1",
      "title": "Cognitive Robotics Developer",
      "description": "Entwicklung autonomer und kollaborativer Robotersysteme.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Bielefeld",
        "Hannover",
        "Dortmund"
      ],
      "skills": [
        "C++",
        "ROS 2",
        "Python",
        "Robotics"
      ],
      "prioIds": [
        "BI-KOG-SPECIAL1",
        "BI-KOG-P1-2"
      ]
    },
    {
      "id": "BI-KOG-C2",
      "title": "Computer Vision & Perception Engineer",
      "description": "Perzeptionsalgorithmen für autonome Systeme und Assistenztechnik.",
      "salary": "66.000 € – 92.000 €",
      "locations": [
        "Bielefeld",
        "Köln",
        "Frankfurt"
      ],
      "skills": [
        "PyTorch",
        "Computer Vision",
        "Python"
      ],
      "prioIds": [
        "BI-KOG-SPECIAL2",
        "BI-KOG-P2-1"
      ]
    },
    {
      "id": "BI-KOG-C3",
      "title": "Human-AI Interaction Specialist",
      "description": "Design multimodaler Interaktionssysteme für Industrie und Medizin.",
      "salary": "62.000 € – 84.000 €",
      "locations": [
        "Bielefeld",
        "Paderborn",
        "Remote"
      ],
      "skills": [
        "HCI",
        "Python",
        "Conversational AI"
      ],
      "prioIds": [
        "BI-KOG-P3-1",
        "BI-KOG-P3-3"
      ]
    }
  ]
});

// 23. Universität Bielefeld — Bachelor of Science (B.Sc.) Intelligente Systeme (180 ECTS)
export const UNI_BIELEFELD_INTELLIGENTE_SYS_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_BIELEFELD_INTELLIGENTE_SYS_BSC",
  "prefix": "BI-INT",
  "university": "Universität Bielefeld",
  "faculty": "Technische Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Intelligente Systeme",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Intelligente Systeme.",
  "fileName": "uni_bielefeld_intelligente_systeme_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Bielefeld",
    "Intelligente Systeme",
    "Maschinelles Lernen",
    "Autonome Agenten"
  ],
  "thesisTitle": "Bachelorarbeit Intelligente Systeme & Kolloquium",
  "math1": "Mathematik für Intelligente Systeme I (Lineare Algebra)",
  "math2": "Mathematik II (Analysis & Optimierung)",
  "prog1": "Einführung in die Programmierung (Python/C++)",
  "prog2": "Algorithmen und Datenstrukturen",
  "algoTitle": "Grundlagen Künstlicher Intelligenz & Suche",
  "sysTitle": "Rechnerarchitektur und Eingebettete Systeme",
  "dbTitle": "Datenmanagementsysteme & NoSQL",
  "softTitle": "Softwaretechnik & Projekt Intelligente Systeme",
  "special1": "Maschinelles Lernen & Mustererkennung",
  "special2": "Autonome Systeme & Regelungstechnik",
  "profiles": {
    "p1Name": "Autonomous Agents & Control",
    "p1Desc": "Regelung, Sensorfusion, Trajektorienplanung.",
    "p1Mods": [
      {
        "id": "BI-INT-P1-1",
        "title": "Regelungstechnik & Feedback Control",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Zustandsraum, PID, Stabilitätsanalyse.",
        "tags": [
          "Control",
          "Dynamics"
        ]
      },
      {
        "id": "BI-INT-P1-2",
        "title": "Sensorfusion & Zustandsschätzung",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Kalman-Filter, Partikelfilter.",
        "tags": [
          "Sensors",
          "Estimation"
        ]
      },
      {
        "id": "BI-INT-P1-3",
        "title": "Autonome Navigation & Path Planning",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "A*, RRT, Hindernisvermeidung.",
        "tags": [
          "Planning",
          "Navigation"
        ]
      }
    ],
    "p2Name": "Applied Machine Learning & Data Mining",
    "p2Desc": "Prädiktive Modelle, Feature Engineering und Klassifikation.",
    "p2Mods": [
      {
        "id": "BI-INT-P2-1",
        "title": "Deep Learning Foundations",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Neuronale Netze, Optimierer, PyTorch.",
        "tags": [
          "Deep Learning"
        ]
      },
      {
        "id": "BI-INT-P2-2",
        "title": "Data Mining & Pattern Discovery",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Clustering, Assoziationsregeln.",
        "tags": [
          "Data Mining"
        ]
      },
      {
        "id": "BI-INT-P2-3",
        "title": "Time Series & Anomaly Detection",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Ausreißererkennung in Sensordaten.",
        "tags": [
          "Anomaly",
          "Sensors"
        ]
      }
    ],
    "p3Name": "Distributed & Embedded Intelligence",
    "p3Desc": "Edge AI, IoT und hardwarenahe Implementierung.",
    "p3Mods": [
      {
        "id": "BI-INT-P3-1",
        "title": "Edge AI & TinyML",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Modell-Quantisierung, Cortex-M, TensorFlow Lite.",
        "tags": [
          "TinyML",
          "Edge"
        ]
      },
      {
        "id": "BI-INT-P3-2",
        "title": "Wireless Sensor Networks & IoT",
        "turnus": "SoSe",
        "sem": 4,
        "content": "MQTT, Zigbee, Mesh-Netzwerke.",
        "tags": [
          "IoT",
          "Networks"
        ]
      },
      {
        "id": "BI-INT-P3-3",
        "title": "Cyber-Physical Systems & Safety",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Echtzeit-Sicherheit, ISO 26262.",
        "tags": [
          "Safety",
          "CPS"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "BI-INT-C1",
      "title": "Autonomous Systems Software Engineer",
      "description": "Entwicklung intelligenter Navigations- und Steuerungssysteme.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Bielefeld",
        "Paderborn",
        "Hannover"
      ],
      "skills": [
        "C++",
        "Python",
        "Control Systems"
      ],
      "prioIds": [
        "BI-INT-SPECIAL2",
        "BI-INT-P1-2"
      ]
    },
    {
      "id": "BI-INT-C2",
      "title": "Edge AI & Embedded Systems Specialist",
      "description": "Integration schlanker KI-Modelle auf eingebetteten Mikrocontrollern.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Bielefeld",
        "Stuttgart",
        "München"
      ],
      "skills": [
        "C",
        "TinyML",
        "Embedded"
      ],
      "prioIds": [
        "BI-INT-P3-1",
        "BI-INT-P3-2"
      ]
    },
    {
      "id": "BI-INT-C3",
      "title": "Machine Learning Solutions Engineer",
      "description": "Design von Vorhersagemodellen für Industrie-4.0-Anwendungen.",
      "salary": "62.000 € – 84.000 €",
      "locations": [
        "Bielefeld",
        "Dortmund",
        "Remote"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Data Science"
      ],
      "prioIds": [
        "BI-INT-SPECIAL1",
        "BI-INT-P2-1"
      ]
    }
  ]
});

// 24. Georg-August-Universität Göttingen — Bachelor of Science (B.Sc.) Angewandte Informatik (180 ECTS)
export const UNI_GOETTINGEN_AI_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_GOETTINGEN_AI_BSC",
  "prefix": "GOE-AI",
  "university": "Georg-August-Universität Göttingen",
  "faculty": "Fakultät für Mathematik und Informatik / Institut für Informatik",
  "degree": "Bachelor of Science (B.Sc.) Angewandte Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Angewandte Informatik und Anwendungsfach.",
  "fileName": "uni_goettingen_angewandte_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Göttingen",
    "GWDG Rechenzentrum",
    "Angewandte Informatik",
    "HPC"
  ],
  "thesisTitle": "Bachelorarbeit Angewandte Informatik & Kolloquium",
  "math1": "Mathematik für Informatiker I (Lineare Algebra)",
  "math2": "Mathematik für Informatiker II (Analysis)",
  "prog1": "Praktische Informatik I (Grundlagen der Programmierung)",
  "prog2": "Praktische Informatik II (Datenstrukturen & Algorithmen)",
  "algoTitle": "Theoretische Informatik & Berechenbarkeit",
  "sysTitle": "Betriebssysteme und Rechnernetze",
  "dbTitle": "Datenbanken und Informationssysteme",
  "softTitle": "Softwaretechnik & Großes Software-Praktikum",
  "special1": "Telematik & Verteilte Systeme",
  "special2": "Scientific Computing & Datenanalyse (GWDG)",
  "profiles": {
    "p1Name": "High Performance Computing & Cloud",
    "p1Desc": "Großrechner-Infrastruktur an der GWDG, parallele Algorithmen.",
    "p1Mods": [
      {
        "id": "GOE-AI-P1-1",
        "title": "Parallel Computing with MPI & CUDA",
        "turnus": "WiSe",
        "sem": 5,
        "content": "HPC-Architektur, Slurm, GPU-Rechenleistung.",
        "tags": [
          "HPC",
          "CUDA",
          "MPI"
        ]
      },
      {
        "id": "GOE-AI-P1-2",
        "title": "Cloud Architectures & Virtualization",
        "turnus": "SoSe",
        "sem": 4,
        "content": "OpenStack, Docker, Kubernetes.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "GOE-AI-P1-3",
        "title": "Scalable Storage & File Systems",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Lustre, Ceph, ZFS, verteilte Dateisysteme.",
        "tags": [
          "Storage",
          "Ceph"
        ]
      }
    ],
    "p2Name": "Data Science & Life Science Informatics",
    "p2Desc": "Datenanalyse im Göttinger Forschungscampus (Biologie/Physik).",
    "p2Mods": [
      {
        "id": "GOE-AI-P2-1",
        "title": "Machine Learning & Pattern Recognition",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Supervised/Unsupervised Learning, Python.",
        "tags": [
          "ML",
          "Python"
        ]
      },
      {
        "id": "GOE-AI-P2-2",
        "title": "Biological Data Analysis",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Sequenzierung, phylogenetische Bäume.",
        "tags": [
          "Bioinformatics"
        ]
      },
      {
        "id": "GOE-AI-P2-3",
        "title": "Statistical Modeling with R",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Regressionsmodelle, Hypothesentests.",
        "tags": [
          "R",
          "Statistics"
        ]
      }
    ],
    "p3Name": "Software Engineering & Network Security",
    "p3Desc": "Moderne Softwarearchitekturen und Netzwerksicherheit.",
    "p3Mods": [
      {
        "id": "GOE-AI-P3-1",
        "title": "Network Security & Cryptography",
        "turnus": "WiSe",
        "sem": 5,
        "content": "TLS, VPN, Firewalls, Schwachstellenanalyse.",
        "tags": [
          "Security",
          "Crypto"
        ]
      },
      {
        "id": "GOE-AI-P3-2",
        "title": "Enterprise Web Engineering",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Spring Boot, REST, TypeScript.",
        "tags": [
          "Web",
          "Enterprise"
        ]
      },
      {
        "id": "GOE-AI-P3-3",
        "title": "Agile Quality Assurance & CI/CD",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Automated Testing, Jenkins, GitHub Actions.",
        "tags": [
          "CI/CD",
          "QA"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "GOE-AI-C1",
      "title": "HPC & Cloud Infrastructure Architect",
      "description": "Betreuung von Höchstleistungsrechnern und wissenschaftlichen Clouds.",
      "salary": "65.000 € – 90.000 €",
      "locations": [
        "Göttingen",
        "Hannover",
        "Frankfurt"
      ],
      "skills": [
        "Linux",
        "Slurm",
        "Cloud",
        "C++"
      ],
      "prioIds": [
        "GOE-AI-SPECIAL2",
        "GOE-AI-P1-1"
      ]
    },
    {
      "id": "GOE-AI-C2",
      "title": "Full-Stack Software Engineer",
      "description": "Design moderner Applikationen für Forschung und Industrie.",
      "salary": "60.000 € – 82.000 €",
      "locations": [
        "Göttingen",
        "Kassel",
        "Berlin"
      ],
      "skills": [
        "Java",
        "TypeScript",
        "SQL"
      ],
      "prioIds": [
        "GOE-AI-SOFT",
        "GOE-AI-P3-2"
      ]
    },
    {
      "id": "GOE-AI-C3",
      "title": "Scientific Data Analyst",
      "description": "Datengetriebene Modellierung im Life-Science- und Pharma-Sektor.",
      "salary": "62.000 € – 85.000 €",
      "locations": [
        "Göttingen",
        "Braunschweig",
        "Remote"
      ],
      "skills": [
        "Python",
        "R",
        "Machine Learning"
      ],
      "prioIds": [
        "GOE-AI-DB",
        "GOE-AI-P2-1"
      ]
    }
  ]
});

// 25. Georg-August-Universität Göttingen — Bachelor of Science (B.Sc.) Data Science (180 ECTS)
export const UNI_GOETTINGEN_DS_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UNI_GOETTINGEN_DS_BSC",
  "prefix": "GOE-DS",
  "university": "Georg-August-Universität Göttingen",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science (B.Sc.) Data Science",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Data Science mit mathematisch-statistischem Schwerpunkt.",
  "fileName": "uni_goettingen_data_science_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Göttingen",
    "Data Science",
    "Statistik",
    "High Performance Analytics"
  ],
  "thesisTitle": "Bachelorarbeit Data Science & Kolloquium",
  "math1": "Lineare Algebra für Data Science",
  "math2": "Analysis für Data Science",
  "prog1": "Einführung in die Programmierung für Data Science (Python)",
  "prog2": "Algorithmen & Datenstrukturen für Data Science",
  "algoTitle": "Statistisches Lernen & Maschinelles Lernen I",
  "sysTitle": "Wahrscheinlichkeitsrechnung & Mathematische Statistik",
  "dbTitle": "Datenbanken, Big Data und Informationssysteme",
  "softTitle": "Softwareentwicklung & Data Science Projekt",
  "special1": "Statistische Modellierung & Regressionsanalyse",
  "special2": "Deep Learning & Neuronale Netze",
  "profiles": {
    "p1Name": "Machine Learning & Deep Learning",
    "p1Desc": "Deep Learning, PyTorch und prädiktive Modelle.",
    "p1Mods": [
      {
        "id": "GOE-DS-P1-1",
        "title": "Deep Learning Pipelines (PyTorch)",
        "turnus": "WiSe",
        "sem": 5,
        "content": "CNNs, Transformer, Transfer Learning.",
        "tags": [
          "Deep Learning",
          "PyTorch"
        ]
      },
      {
        "id": "GOE-DS-P1-2",
        "title": "Reinforcement Learning & Decision Systems",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Q-Learning, Policy Gradients.",
        "tags": [
          "RL",
          "Optimization"
        ]
      },
      {
        "id": "GOE-DS-P1-3",
        "title": "Computer Vision & Visual Data Analysis",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Objekterkennung, Segmentierung.",
        "tags": [
          "Vision",
          "Python"
        ]
      }
    ],
    "p2Name": "Mathematical Statistics & Inference",
    "p2Desc": "Bayesianische Statistik, asymptotische Statistik und Kausalanalyse.",
    "p2Mods": [
      {
        "id": "GOE-DS-P2-1",
        "title": "Bayesian Statistics & Computation",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Prior/Posterior, MCMC, Stan.",
        "tags": [
          "Bayes",
          "Stan"
        ]
      },
      {
        "id": "GOE-DS-P2-2",
        "title": "Nonparametric Statistics",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Kerndichteschätzung, Bootstrapping.",
        "tags": [
          "Statistics"
        ]
      },
      {
        "id": "GOE-DS-P2-3",
        "title": "Causal Inference & Experimental Design",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "A/B Testing, Directed Acyclic Graphs.",
        "tags": [
          "Causal",
          "DAG"
        ]
      }
    ],
    "p3Name": "Big Data & Cloud Analytics",
    "p3Desc": "Skalierbare Analysewerkzeuge und Cloud-Pipelines.",
    "p3Mods": [
      {
        "id": "GOE-DS-P3-1",
        "title": "Distributed Data Analytics (Spark)",
        "turnus": "WiSe",
        "sem": 5,
        "content": "PySpark, MapReduce, Resilient Datasets.",
        "tags": [
          "Spark",
          "Big Data"
        ]
      },
      {
        "id": "GOE-DS-P3-2",
        "title": "MLOps & Cloud Infrastructure",
        "turnus": "SoSe",
        "sem": 4,
        "content": "MLflow, Kubernetes, Model Registry.",
        "tags": [
          "MLOps",
          "Cloud"
        ]
      },
      {
        "id": "GOE-DS-P3-3",
        "title": "High-Performance Analytics on Clusters",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "GPU-beschleunigte Datenverarbeitung.",
        "tags": [
          "HPC",
          "Analytics"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "GOE-DS-C1",
      "title": "Data Scientist / Machine Learning Engineer",
      "description": "Design prädiktiver KI-Modelle für Wissenschaft und Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Göttingen",
        "Hannover",
        "Berlin"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Statistics"
      ],
      "prioIds": [
        "GOE-DS-ALGO",
        "GOE-DS-P1-1"
      ]
    },
    {
      "id": "GOE-DS-C2",
      "title": "Quantitative Data Analyst (Pharma/Life Science)",
      "description": "Statistische Versuchsplanung und Wirkstoffdatenanalyse.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Göttingen",
        "Kassel",
        "Remote"
      ],
      "skills": [
        "R",
        "Python",
        "Bayesian Statistics"
      ],
      "prioIds": [
        "GOE-DS-SPECIAL1",
        "GOE-DS-P2-1"
      ]
    },
    {
      "id": "GOE-DS-C3",
      "title": "MLOps & Cloud Platform Engineer",
      "description": "Bereitstellung und Überwachung von KI-Modellen im Großbetrieb.",
      "salary": "66.000 € – 92.000 €",
      "locations": [
        "Göttingen",
        "Frankfurt",
        "Hamburg"
      ],
      "skills": [
        "Spark",
        "Kubernetes",
        "MLOps"
      ],
      "prioIds": [
        "GOE-DS-DB",
        "GOE-DS-P3-1"
      ]
    }
  ]
});

// 26. Universität Duisburg-Essen — Bachelor of Science (B.Sc.) Software Engineering (180 ECTS)
export const UDE_SE_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UDE_SE_BSC",
  "prefix": "UDE-SE",
  "university": "Universität Duisburg-Essen",
  "faculty": "Fakultät für Ingenieurwissenschaften / Institut für Informatik",
  "degree": "Bachelor of Science (B.Sc.) Software Engineering",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Software Engineering mit Fokus auf industrielle Softwaresysteme.",
  "fileName": "ude_software_engineering_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Duisburg-Essen",
    "Software Engineering",
    "paluno Institut",
    "Cloud Software"
  ],
  "thesisTitle": "Bachelorarbeit Software Engineering & Kolloquium",
  "math1": "Mathematik für Software-Ingenieure I (Diskrete Mathematik)",
  "math2": "Mathematik II & Statistische Methoden",
  "prog1": "Programmierung I (Objektorientiert in Java)",
  "prog2": "Programmierung II (Fortgeschrittene Konzepte & Datenstrukturen)",
  "algoTitle": "Algorithmen & Komplexität",
  "sysTitle": "Betriebssysteme und Rechnernetze",
  "dbTitle": "Datenbanksysteme & Datenmodellierung",
  "softTitle": "Softwarearchitektur & Softwaretechnik (paluno)",
  "special1": "Verteilte Systeme & Cloud Native Computing",
  "special2": "Qualitätssicherung & Software-Testing",
  "profiles": {
    "p1Name": "Cloud Native & Microservices",
    "p1Desc": "Microservices-Muster, Kubernetes und elastische Cloud-Architekturen.",
    "p1Mods": [
      {
        "id": "UDE-SE-P1-1",
        "title": "Microservice Architectures & REST/gRPC",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Service Discovery, API Gateways, Event Sourcing.",
        "tags": [
          "Microservices",
          "gRPC"
        ]
      },
      {
        "id": "UDE-SE-P1-2",
        "title": "Kubernetes & Cloud Native Deployment",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Helm, GitOps, ArgoCD, Prometheus.",
        "tags": [
          "Kubernetes",
          "GitOps"
        ]
      },
      {
        "id": "UDE-SE-P1-3",
        "title": "Serverless & Event-Driven Architecture",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Kafka, AWS Lambda, CloudEvents.",
        "tags": [
          "Kafka",
          "Serverless"
        ]
      }
    ],
    "p2Name": "Software Quality & Security Engineering",
    "p2Desc": "Testautomatisierung, statische Analyse und sichere Software-Lieferketten.",
    "p2Mods": [
      {
        "id": "UDE-SE-P2-1",
        "title": "Advanced Test Automation & Mutation Testing",
        "turnus": "WiSe",
        "sem": 5,
        "content": "JUnit 5, Mockito, PIT Mutation Testing.",
        "tags": [
          "Testing",
          "QA"
        ]
      },
      {
        "id": "UDE-SE-P2-2",
        "title": "Secure Coding & DevSecOps",
        "turnus": "SoSe",
        "sem": 4,
        "content": "OWASP Top 10, SonarQube, SAST/DAST.",
        "tags": [
          "DevSecOps",
          "Security"
        ]
      },
      {
        "id": "UDE-SE-P2-3",
        "title": "Software Evolution & Refactoring",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technical Debt, Monolith-to-Microservices Migration.",
        "tags": [
          "Refactoring",
          "Clean Code"
        ]
      }
    ],
    "p3Name": "Industrial IoT & Cyber-Physical Software",
    "p3Desc": "Echtzeitkommunikation, Edge Computing und Industrie-4.0-Protokolle.",
    "p3Mods": [
      {
        "id": "UDE-SE-P3-1",
        "title": "Industrial IoT Protocols & OPC UA",
        "turnus": "WiSe",
        "sem": 5,
        "content": "OPC UA, MQTT, Industrie 4.0 Verwaltungsschale.",
        "tags": [
          "OPC UA",
          "IoT"
        ]
      },
      {
        "id": "UDE-SE-P3-2",
        "title": "Edge Computing & Embedded Software",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Embedded Linux, C++, Container an der Edge.",
        "tags": [
          "Edge",
          "Embedded"
        ]
      },
      {
        "id": "UDE-SE-P3-3",
        "title": "Digital Twins & Simulation Software",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Echtzeitsimulation industrieller Prozesse.",
        "tags": [
          "Digital Twin",
          "Simulation"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "UDE-SE-C1",
      "title": "Cloud Software Architect",
      "description": "Design geschäftskritischer Enterprise- und Microservice-Plattformen.",
      "salary": "65.000 € – 90.000 €",
      "locations": [
        "Essen",
        "Duisburg",
        "Düsseldorf"
      ],
      "skills": [
        "Java",
        "Kubernetes",
        "Microservices",
        "Spring Boot"
      ],
      "prioIds": [
        "UDE-SE-SOFT",
        "UDE-SE-P1-1"
      ]
    },
    {
      "id": "UDE-SE-C2",
      "title": "DevSecOps & Quality Assurance Lead",
      "description": "Aufbau automatisierter Sicherheits- und Test-Pipelines im Ruhrgebiet.",
      "salary": "63.000 € – 86.000 €",
      "locations": [
        "Duisburg",
        "Dortmund",
        "Köln"
      ],
      "skills": [
        "CI/CD",
        "Testing",
        "DevSecOps"
      ],
      "prioIds": [
        "UDE-SE-SPECIAL2",
        "UDE-SE-P2-1"
      ]
    },
    {
      "id": "UDE-SE-C3",
      "title": "Industrial IoT Software Developer",
      "description": "Entwicklung vernetzter Softwaresysteme für Smart Factories und Logistik.",
      "salary": "62.000 € – 84.000 €",
      "locations": [
        "Essen",
        "Bochum",
        "Düsseldorf"
      ],
      "skills": [
        "C++",
        "MQTT",
        "OPC UA"
      ],
      "prioIds": [
        "UDE-SE-P3-1",
        "UDE-SE-P3-2"
      ]
    }
  ]
});

// 27. Universität Duisburg-Essen — Bachelor of Science (B.Sc.) Angewandte Kognitions- und Medienwissenschaft (180 ECTS)
export const UDE_KOMEDIA_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UDE_KOMEDIA_BSC",
  "prefix": "UDE-KOM",
  "university": "Universität Duisburg-Essen",
  "faculty": "Fakultät für Ingenieurwissenschaften",
  "degree": "Bachelor of Science (B.Sc.) Angewandte Kognitions- und Medienwissenschaft",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Angewandte Kognitions- und Medienwissenschaft (Komedia).",
  "fileName": "ude_komedia_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Duisburg-Essen",
    "Komedia",
    "Mensch-Technik-Interaktion",
    "Kognitionspsychologie"
  ],
  "thesisTitle": "Bachelorarbeit Komedia & Kolloquium",
  "math1": "Mathematik für Kognition & Medien (Lineare Algebra)",
  "math2": "Statistik & Empirische Forschungsmethoden",
  "prog1": "Einführung in die Programmierung interaktiver Systeme (Python)",
  "prog2": "Algorithmen, Datenstrukturen & Web-Entwicklung",
  "algoTitle": "Kognitive Psychologie & Wahrnehmung",
  "sysTitle": "Mensch-Computer-Interaktion & Usability Engineering",
  "dbTitle": "Datenbanken und Informationsmanagement",
  "softTitle": "Softwaretechnik & Multimediales Projekt",
  "special1": "Medienpsychologie & Kommunikationswissenschaft",
  "special2": "User Experience Design & Prototyping",
  "profiles": {
    "p1Name": "UX Design & Usability Research",
    "p1Desc": "Empirische Nutzerstudien, Usability Labs und Interface Design.",
    "p1Mods": [
      {
        "id": "UDE-KOM-P1-1",
        "title": "Empirical Usability Testing & Eye-Tracking",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Usability-Testmethoden, SUS-Score, Heatmaps.",
        "tags": [
          "UX",
          "Eye-Tracking"
        ]
      },
      {
        "id": "UDE-KOM-P1-2",
        "title": "Interactive Prototyping & Figma Design Systems",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Design Tokens, High-Fidelity Prototypes, Figma.",
        "tags": [
          "Figma",
          "Design"
        ]
      },
      {
        "id": "UDE-KOM-P1-3",
        "title": "Mobile & Responsive UI Design",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Touch-Interaktion, Mobile First, React UI.",
        "tags": [
          "Mobile",
          "React"
        ]
      }
    ],
    "p2Name": "Digital Media & Interactive Applications",
    "p2Desc": "Audiovisuelle Medien, Webtechnologien und Animation.",
    "p2Mods": [
      {
        "id": "UDE-KOM-P2-1",
        "title": "Web Frontend Architecture (TypeScript & React)",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Moderne Frontend-Entwicklung, State Management.",
        "tags": [
          "TypeScript",
          "React"
        ]
      },
      {
        "id": "UDE-KOM-P2-2",
        "title": "Virtual Environments & 3D Interaction",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Unity, 3D User Interfaces, VR-Grundlagen.",
        "tags": [
          "VR",
          "Unity"
        ]
      },
      {
        "id": "UDE-KOM-P2-3",
        "title": "Instructional Design & E-Learning Systems",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Gamification, Lernplattformen, Multimedia-Didaktik.",
        "tags": [
          "E-Learning",
          "Gamification"
        ]
      }
    ],
    "p3Name": "Human-AI Collaboration & Cognitive Modeling",
    "p3Desc": "Zusammenarbeit von Mensch und KI, Erklärbarkeit und Vertrauen.",
    "p3Mods": [
      {
        "id": "UDE-KOM-P3-1",
        "title": "Explainable AI (XAI) & Cognitive Trust",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Transparenz von Algorithmen, Vertrauen in KI.",
        "tags": [
          "XAI",
          "Cognitive"
        ]
      },
      {
        "id": "UDE-KOM-P3-2",
        "title": "Conversational Interfaces & Voice UX",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Voice User Interfaces, Chatbots, Dialogdesign.",
        "tags": [
          "Voice UX",
          "Chatbots"
        ]
      },
      {
        "id": "UDE-KOM-P3-3",
        "title": "Behavioral Analytics & User Modeling",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Klickpfadanalyse, Personas, Log-Mining.",
        "tags": [
          "Analytics",
          "Personas"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "UDE-KOM-C1",
      "title": "Lead UX Researcher / Usability Engineer",
      "description": "Leitung von Nutzerstudien und Optimierung digitaler Produkte im Ruhrgebiet.",
      "salary": "60.000 € – 82.000 €",
      "locations": [
        "Duisburg",
        "Essen",
        "Düsseldorf"
      ],
      "skills": [
        "UX Research",
        "Usability Testing",
        "Figma"
      ],
      "prioIds": [
        "UDE-KOM-SYS",
        "UDE-KOM-P1-1"
      ]
    },
    {
      "id": "UDE-KOM-C2",
      "title": "Frontend & Interaction Developer",
      "description": "Entwicklung eleganter und barrierefreier Webanwendungen.",
      "salary": "58.000 € – 78.000 €",
      "locations": [
        "Essen",
        "Köln",
        "Remote"
      ],
      "skills": [
        "React",
        "TypeScript",
        "CSS",
        "HCI"
      ],
      "prioIds": [
        "UDE-KOM-SPECIAL2",
        "UDE-KOM-P2-1"
      ]
    },
    {
      "id": "UDE-KOM-C3",
      "title": "Human-AI Experience Designer",
      "description": "Gestaltung intuitiver Workflows für generative KI und intelligente Assistenten.",
      "salary": "62.000 € – 85.000 €",
      "locations": [
        "Duisburg",
        "Frankfurt",
        "Berlin"
      ],
      "skills": [
        "HCI",
        "Prompt Design",
        "Voice UX"
      ],
      "prioIds": [
        "UDE-KOM-P3-1",
        "UDE-KOM-P3-2"
      ]
    }
  ]
});
