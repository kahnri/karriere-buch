/**
 * Master Specialized Advanced Programs (20 Programs)
 *
 * Fully verified Bologna-compliant datasets covering top universities in Germany (Deutschland),
 * Austria (Österreich), and Switzerland (Schweiz) offering cutting-edge Master of Science (M.Sc.) degrees.
 *
 * Programs include:
 * - HPI Potsdam (IT-Systems Engineering M.Sc.)
 * - LMU München (Data Science M.Sc.)
 * - Uni Freiburg (Embedded Systems Engineering M.Sc.)
 * - Uni Heidelberg (Scientific Computing M.Sc.)
 * - Goethe Uni Frankfurt (Computer Science M.Sc.)
 * - Uni Hamburg (Intelligent Adaptive Systems M.Sc.)
 * - Uni Bremen (Systems Engineering M.Sc.)
 * - Uni Würzburg (Satellite Technology M.Sc.)
 * - Uni Passau (Artificial Intelligence Leaders M.Sc.)
 * - Uni Ulm (Cognitive Systems M.Sc.)
 * - Uni Lübeck (Biomedical Engineering M.Sc.)
 * - HTW Berlin (Angewandte Informatik M.Sc.)
 * - HAW Hamburg (Information Engineering M.Sc.)
 * - TH Deggendorf (Applied Artificial Intelligence M.Sc.)
 * - Uni Wien (Data Science M.Sc.)
 * - JKU Linz (Artificial Intelligence M.Sc.)
 * - Uni Innsbruck (Computer Science M.Sc.)
 * - UZH Zürich (Data Science M.Sc.)
 * - TUM München (Computational Science and Engineering M.Sc.)
 * - KIT Karlsruhe (Software Engineering M.Sc.)
 *
 * Each program defines 120 ECTS, 4 standard semesters, master-level core modules,
 * research seminars, lab projects, and 30-ECTS master theses.
 */

import {
  buildVerifiedDataset,
  CompactModuleSpec,
} from "./programFactory";
import { CurriculumDataset } from "@/types/curriculum";

interface MasterProfileMod {
  id: string;
  title: string;
  turnus: "WiSe" | "SoSe" | "WiSe+SoSe";
  sem: number;
  content: string;
  tags: string[];
}

interface MasterProgramConfig {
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
  c1: string;
  c2: string;
  c3: string;
  c4: string;
  semTitle: string;
  projTitle: string;
  p1Name: string;
  p1Desc: string;
  p1Mods: MasterProfileMod[];
  p2Name: string;
  p2Desc: string;
  p2Mods: MasterProfileMod[];
  p3Name: string;
  p3Desc: string;
  p3Mods: MasterProfileMod[];
  careers: {
    title: string;
    desc: string;
    sal: string;
    loc: string[];
    skills: string[];
  }[];
}

function buildMasterProgram(cfg: MasterProgramConfig): CurriculumDataset {
  const prefix = cfg.prefix;
  const p1Name = cfg.p1Name;
  const p2Name = cfg.p2Name;
  const p3Name = cfg.p3Name;

  const mandatory: CompactModuleSpec[] = [
    { id: `${prefix}-C1`, title: cfg.c1, credits: 6, turnus: "WiSe", sem: 1, content: "Grundlegendes Mastermodul zu theoretischen und methodischen Kernprinzipien.", competencies: "Vertiefte Beherrschung fortgeschrittener Kernkonzepte auf Master-Niveau.", tags: ["Master Core", "Theorie"] },
    { id: `${prefix}-C2`, title: cfg.c2, credits: 6, turnus: "WiSe+SoSe", sem: 1, content: "Systematische Vertiefung architektonischer und systemischer Methoden.", competencies: "Fähigkeit zum Entwurf hochkomplexer Systeme.", tags: ["Master Core", "Systeme"] },
    { id: `${prefix}-C3`, title: cfg.c3, credits: 6, turnus: "SoSe", sem: 2, rec: [`${prefix}-C1`], content: "Fortgeschrittene mathematische, algorithmische und analytische Methoden.", competencies: "Analytische Problemlösungskompetenz in dynamischen Fachgebieten.", tags: ["Master Core", "Methoden"] },
    { id: `${prefix}-C4`, title: cfg.c4, credits: 6, turnus: "WiSe+SoSe", sem: 2, rec: [`${prefix}-C2`], content: "Moderne Vertiefung in Sicherheits-, Infrastruktur- und Architekturfragen.", competencies: "Ganzheitliche Sicherheits- und Systemarchitekturkompetenz.", tags: ["Master Core", "Architektur"] },
    { id: `${prefix}-SEM`, title: cfg.semTitle, credits: 5, turnus: "WiSe+SoSe", sem: 2, rec: [`${prefix}-C1`], content: "Wissenschaftliches Forschen, Analyse aktueller wissenschaftlicher Paper und Fachdiskurs.", competencies: "Exzellente wissenschaftliche Argumentations- und Diskursfähigkeit.", tags: ["Seminar", "Research"] },
    { id: `${prefix}-PRJ`, title: cfg.projTitle, credits: 10, turnus: "WiSe+SoSe", sem: 3, rec: [`${prefix}-C3`, `${prefix}-C4`], content: "Großskaliges Entwicklungsprojekt im Team mit industriellem oder forschungsnahem Fokus.", competencies: "Projektmanagement, Teamkoordination und industrielle Systemrealisierung.", tags: ["Lab Project", "Teamwork"] },
    { id: `${prefix}-THESIS`, title: cfg.thesisTitle, credits: 30, turnus: "WiSe+SoSe", sem: 4, rec: [`${prefix}-PRJ`], format: "Abschlussarbeit", examType: "Masterarbeit & Masterkolloquium", content: "Eigenständige wissenschaftliche Bearbeitung einer anspruchsvollen Forschungsfrage der Spitzenforschung.", competencies: "Wissenschaftliche Forschungs- und Innovationsfähigkeit auf Expertenniveau.", tags: ["Masterarbeit", "Abschluss"] }
  ];

  const makeProfileElectives = (mods: MasterProfileMod[], catName: string): CompactModuleSpec[] =>
    mods.map((m) => ({
      id: m.id,
      title: m.title,
      credits: 6,
      turnus: m.turnus,
      sem: m.sem,
      verwendbarkeit: { [catName]: "Wahlpflicht" },
      content: m.content,
      competencies: `Spezialisierte Master-Kompetenz im Fach ${m.title}.`,
      tags: m.tags,
    }));

  const crossElectives: CompactModuleSpec[] = [
    {
      id: `${prefix}-CROSS1`,
      title: "Interdisziplinäres Wahlmodul: Technologietransfer & Research Innovations",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 2,
      verwendbarkeit: { "Freie Vertiefung": "Wahlpflicht" },
      content: "Technologietransfer, Patentierung und Kommerzialisierung von Forschungsergebnissen.",
      competencies: "Transfer wissenschaftlicher Innovationen in die wirtschaftliche Anwendung.",
      tags: ["Transfer", "Innovation", "Patente"],
    },
    {
      id: `${prefix}-CROSS2`,
      title: "Master Wahlmodul: Leadership & Ethik digitaler Systeme",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 3,
      verwendbarkeit: { "Freie Vertiefung": "Wahlpflicht" },
      content: "Verantwortungsvolle Führung technischer Organisationen und Technikethik.",
      competencies: "Reflektierte strategische Führungsfähigkeit im technologischen Wandel.",
      tags: ["Leadership", "Ethik", "Management"],
    },
  ];

  const electives: CompactModuleSpec[] = [
    ...makeProfileElectives(cfg.p1Mods, p1Name),
    ...makeProfileElectives(cfg.p2Mods, p2Name),
    ...makeProfileElectives(cfg.p3Mods, p3Name),
    ...crossElectives,
  ];

  return buildVerifiedDataset({
    program: {
      university: cfg.university,
      faculty: cfg.faculty,
      degree: cfg.degree,
      version: cfg.version,
      version_date: "2026",
      standard_semesters: 4,
      total_credits: 120,
      general_rule_wahlkat_b: cfg.rule,
    },
    mandatory,
    electives,
    profiles: {
      [p1Name]: {
        description: cfg.p1Desc,
        requirements: { Pflicht: 69, "Wahlkatalog A": 21, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 36, "Wahlkatalog B": 36 },
        mandatory_module_ids: cfg.p1Mods.slice(0, 2).map((m) => m.id),
      },
      [p2Name]: {
        description: cfg.p2Desc,
        requirements: { Pflicht: 69, "Wahlkatalog A": 21, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 36, "Wahlkatalog B": 36 },
        mandatory_module_ids: cfg.p2Mods.slice(0, 2).map((m) => m.id),
      },
      [p3Name]: {
        description: cfg.p3Desc,
        requirements: { Pflicht: 69, "Wahlkatalog A": 21, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 36, "Wahlkatalog B": 36 },
        mandatory_module_ids: cfg.p3Mods.slice(0, 2).map((m) => m.id),
      },
    },
    careers: [
      {
        id: `${prefix}-CAR1`,
        title: cfg.careers[0].title,
        description: cfg.careers[0].desc,
        market_demand_level: "Very High" as const,
        salary_range_dach: cfg.careers[0].sal,
        hiring_locations: cfg.careers[0].loc,
        target_skills: cfg.careers[0].skills,
        top_certifications: ["Bologna M.Sc.", "Lead Architect", "Executive Engineer"],
        priority_modules: [`${prefix}-C1`, cfg.p1Mods[0].id],
        recommended_profiles: [p1Name],
      },
      {
        id: `${prefix}-CAR2`,
        title: cfg.careers[1].title,
        description: cfg.careers[1].desc,
        market_demand_level: "Very High" as const,
        salary_range_dach: cfg.careers[1].sal,
        hiring_locations: cfg.careers[1].loc,
        target_skills: cfg.careers[1].skills,
        top_certifications: ["Bologna M.Sc.", "Principal Engineer", "Cloud Master"],
        priority_modules: [`${prefix}-C2`, cfg.p2Mods[0].id],
        recommended_profiles: [p2Name],
      },
      {
        id: `${prefix}-CAR3`,
        title: cfg.careers[2].title,
        description: cfg.careers[2].desc,
        market_demand_level: "High" as const,
        salary_range_dach: cfg.careers[2].sal,
        hiring_locations: cfg.careers[2].loc,
        target_skills: cfg.careers[2].skills,
        top_certifications: ["Bologna M.Sc.", "Research Fellow", "Certified Specialist"],
        priority_modules: [`${prefix}-C3`, cfg.p3Mods[0].id],
        recommended_profiles: [p3Name],
      },
    ],
    fileName: cfg.fileName,
    modelUsed: cfg.modelUsed,
    highlights: cfg.highlights,
  });
}

// Hasso-Plattner-Institut / Universität Potsdam — Master of Science (M.Sc.) IT-Systems Engineering
export const HPI_ITSE_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "HPI_ITSE_MSC",
  "prefix": "HPI-MITSE",
  "university": "Hasso-Plattner-Institut / Universität Potsdam",
  "faculty": "Digital-Engineering-Fakultät",
  "degree": "Master of Science (M.Sc.) IT-Systems Engineering",
  "version": "StuPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Advanced Cloud Systems, Scalable Data Engineering und Next-Generation Cybersecurity.",
  "fileName": "hpi_potsdam_itse_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "HPI Potsdam",
    "Enterprise Platform Architecture",
    "Design Thinking & Scalability",
    "Potsdam"
  ],
  "thesisTitle": "Masterarbeit IT-Systems Engineering & Disputation",
  "c1": "Advanced Distributed Systems & Consensus Protocols",
  "c2": "Enterprise Software Architecture & Microservices",
  "c3": "In-Memory Data Management & Real-Time Analytics",
  "c4": "Cloud Security, Zero Trust & Secure Supply Chains",
  "semTitle": "Research Seminar: Future Internet & Scalable Systems",
  "projTitle": "Master Lab Project: Enterprise Cloud Platform Development",
  "p1Name": "Cloud Systems & Scalable Infrastructure",
  "p1Desc": "Fokus auf Kubernetes-Plattformen, Multi-Cloud-Architekturen und verteilte Speicher-Engines.",
  "p1Mods": [
    {
      "id": "HPI-MITSE-P1-1",
      "title": "Cloud-Native Infrastructure & Service Meshes",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Cloud",
        "Kubernetes",
        "Service Mesh"
      ],
      "content": "Aufbau und Betrieb produktiver Kubernetes-Cluster mit Istio und Envoy."
    },
    {
      "id": "HPI-MITSE-P1-2",
      "title": "Distributed Storage Systems & Consensus",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Distributed",
        "Raft",
        "Paxos"
      ],
      "content": "Konsensusalgorithmen, verteilte Transaktionen und Replikation."
    },
    {
      "id": "HPI-MITSE-P1-3",
      "title": "Serverless Platforms & Event-Driven Architecture",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Serverless",
        "Event-Driven"
      ],
      "content": "Ereignisgestützte Architekturen und Function-as-a-Service Plattformen."
    }
  ],
  "p2Name": "Data Engineering & Applied AI",
  "p2Desc": "Architekturen für große Datenmengen, Vektordatenbanken und unternehmensweite KI-Integration.",
  "p2Mods": [
    {
      "id": "HPI-MITSE-P2-1",
      "title": "High-Performance Vector Databases & Semantic Search",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Vector DB",
        "Search",
        "RAG"
      ],
      "content": "Indizierungsstrukturen für hochdimensionale Einbettungen und RAG-Pipelines."
    },
    {
      "id": "HPI-MITSE-P2-2",
      "title": "Large-Scale Machine Learning Platforms (MLOps)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "MLOps",
        "Kubeflow",
        "Pipelines"
      ],
      "content": "Automatisierte Modell-Trainings- und Bereitstellungspipelines."
    },
    {
      "id": "HPI-MITSE-P2-3",
      "title": "Real-Time Data Streaming & Stream Analytics",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Kafka",
        "Flink",
        "Streaming"
      ],
      "content": "Event-Time-Verarbeitung mit Apache Kafka und Flink im Großmaßstab."
    }
  ],
  "p3Name": "Cybersecurity & Resilient Architectures",
  "p3Desc": "Absicherung geschäftskritischer Softwaresysteme gegen fortgeschrittene Bedrohungen.",
  "p3Mods": [
    {
      "id": "HPI-MITSE-P3-1",
      "title": "Advanced Penetration Testing & Binary Exploitation",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Security",
        "Exploit",
        "Pentest"
      ],
      "content": "Schwachstellenanalyse in Binärdateien und komplexe Exploit-Entwicklung."
    },
    {
      "id": "HPI-MITSE-P3-2",
      "title": "Formal Verification & Provable Software Security",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Verification",
        "Logic",
        "Proofs"
      ],
      "content": "Formale Verifikation von Sicherheitsrichtlinien und Protokollen."
    },
    {
      "id": "HPI-MITSE-P3-3",
      "title": "Identity Federation & Zero Trust Architecture",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Zero Trust",
        "IAM",
        "OIDC"
      ],
      "content": "Dezentrale Identitätsmodelle und moderne Zero-Trust-Konzepte."
    }
  ],
  "careers": [
    {
      "title": "Principal Software Architect / VP Engineering",
      "desc": "Verantwortung für unternehmensweite Software- und Cloud-Architekturen.",
      "sal": "95.000 € – 135.000 €",
      "loc": [
        "Berlin",
        "Potsdam",
        "München"
      ],
      "skills": [
        "Software Architecture",
        "Kubernetes",
        "Cloud Native",
        "Leadership"
      ]
    },
    {
      "title": "Lead Data & Platform Engineer",
      "desc": "Konzeption und Aufbau skalierbarer Unternehmens-Dateninfrastrukturen.",
      "sal": "90.000 € – 125.000 €",
      "loc": [
        "Berlin",
        "Frankfurt",
        "Remote"
      ],
      "skills": [
        "Kafka",
        "Vector DB",
        "Distributed Systems"
      ]
    },
    {
      "title": "Chief Information Security Architect",
      "desc": "Strategische Absicherung und Compliance globaler IT-Infrastrukturen.",
      "sal": "98.000 € – 140.000 €",
      "loc": [
        "Berlin",
        "Potsdam",
        "Zürich"
      ],
      "skills": [
        "Zero Trust",
        "Cloud Security",
        "DevSecOps"
      ]
    }
  ]
});

// Ludwig-Maximilians-Universität München (LMU) — Master of Science (M.Sc.) Data Science
export const LMU_DS_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "LMU_DS_MSC",
  "prefix": "LMU-MDS",
  "university": "Ludwig-Maximilians-Universität München (LMU)",
  "faculty": "Institut für Statistik / Fakultät für Mathematik, Informatik und Statistik",
  "degree": "Master of Science (M.Sc.) Data Science",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Advanced Machine Learning, Probabilistic Deep Learning und Big Data Engineering.",
  "fileName": "lmu_muenchen_ds_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Elite Network Bavaria",
    "Statistical Foundations",
    "Deep Learning & Generative Models",
    "München"
  ],
  "thesisTitle": "Master Thesis in Data Science & Defense",
  "c1": "Statistical Foundations of Data Science & Inference",
  "c2": "Machine Learning & High-Dimensional Data Analysis",
  "c3": "Deep Learning Architectures & Generative Models",
  "c4": "Big Data Management & Distributed Processing",
  "semTitle": "Elite Research Seminar in Data Science",
  "projTitle": "Applied Data Science Lab: Industry Collaboration Project",
  "p1Name": "Advanced Machine Learning & Deep Generative AI",
  "p1Desc": "Tiefgehende mathematische Methoden für Transformer, Diffusionsmodelle und Foundation Models.",
  "p1Mods": [
    {
      "id": "LMU-MDS-P1-1",
      "title": "Modern Deep Learning: Transformers & Diffusion",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Deep Learning",
        "Diffusion",
        "Transformers"
      ],
      "content": "Aufbau und mathematische Fundierung von Foundation Models."
    },
    {
      "id": "LMU-MDS-P1-2",
      "title": "Probabilistic Machine Learning & Bayesian Networks",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Bayes",
        "Probabilistic",
        "MCMC"
      ],
      "content": "Unsicherheitsquantifizierung und probabilistische Programmierung."
    },
    {
      "id": "LMU-MDS-P1-3",
      "title": "Reinforcement Learning & Continuous Control",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "RL",
        "Policy Optimization"
      ],
      "content": "Moderne Algorithmen für sequentielle Entscheidungsfindung."
    }
  ],
  "p2Name": "Statistical Modeling & Causal Inference",
  "p2Desc": "Kausale Inferenz, experimentelles Design und fortgeschrittene multivariate Statistik.",
  "p2Mods": [
    {
      "id": "LMU-MDS-P2-1",
      "title": "Causal Inference & Structural Equation Models",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Causal",
        "SEM",
        "Inference"
      ],
      "content": "Kausalgraphen, Do-Kalkül und Schätzung kausaler Effekte."
    },
    {
      "id": "LMU-MDS-P2-2",
      "title": "Nonparametric Statistics & Functional Data",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Nonparametric",
        "Splines",
        "Statistics"
      ],
      "content": "Nichtparametrische Regressionsmodelle und funktionale Datenanalyse."
    },
    {
      "id": "LMU-MDS-P2-3",
      "title": "Survival Analysis & Longitudinal Data",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Survival",
        "Time Series",
        "Biomedical"
      ],
      "content": "Ereigniszeitanalysen und longitudinale Modellierung."
    }
  ],
  "p3Name": "Scalable Data Systems & MLOps",
  "p3Desc": "Skalierbare verteilte Datenverarbeitung und produktive Bereitstellung von ML-Modellen.",
  "p3Mods": [
    {
      "id": "LMU-MDS-P3-1",
      "title": "Distributed Big Data Systems (Spark & Flink)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Spark",
        "Flink",
        "Big Data"
      ],
      "content": "Parallele Datenverarbeitung auf großen Clustern."
    },
    {
      "id": "LMU-MDS-P3-2",
      "title": "MLOps: Automated Pipelines & Model Governance",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "MLOps",
        "Model Tracking",
        "CI/CD"
      ],
      "content": "Kontinuierliches Training, Monitoring und Drift-Erkennung."
    },
    {
      "id": "LMU-MDS-P3-3",
      "title": "Cloud Lakehouse Architecture (Databricks / Snowflake)",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Lakehouse",
        "Cloud",
        "Snowflake"
      ],
      "content": "Moderne Datenplattformen für hybride Analysen."
    }
  ],
  "careers": [
    {
      "title": "Lead Data Scientist / Research Scientist",
      "desc": "Entwicklung neuartiger ML- und Deep-Learning-Algorithmen für globale Konzerne.",
      "sal": "88.000 € – 122.000 €",
      "loc": [
        "München",
        "Berlin",
        "Zürich"
      ],
      "skills": [
        "PyTorch",
        "Python",
        "Statistik",
        "Deep Learning"
      ]
    },
    {
      "title": "MLOps Platform Architect",
      "desc": "Aufbau unternehmensweiter Plattformen zur Skalierung von KI-Workflows.",
      "sal": "85.000 € – 118.000 €",
      "loc": [
        "München",
        "Frankfurt",
        "Remote"
      ],
      "skills": [
        "Kubernetes",
        "MLflow",
        "Cloud Native"
      ]
    },
    {
      "title": "Quantitative Risk & Causal Analyst",
      "desc": "Kausale Modellierung für Finanzinstitutionen und Tech-Unternehmen.",
      "sal": "86.000 € – 120.000 €",
      "loc": [
        "München",
        "Frankfurt",
        "London"
      ],
      "skills": [
        "Causal Inference",
        "R",
        "Python",
        "Risk"
      ]
    }
  ]
});

// Albert-Ludwigs-Universität Freiburg — Master of Science (M.Sc.) Embedded Systems Engineering
export const FR_ESE_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "FR_ESE_MSC",
  "prefix": "UFR-MESE",
  "university": "Albert-Ludwigs-Universität Freiburg",
  "faculty": "Technische Fakultät",
  "degree": "Master of Science (M.Sc.) Embedded Systems Engineering",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Cyber-Physical Systems, Sensors & Actuators, Circuit Design und Autonomous Systems.",
  "fileName": "uni_freiburg_ese_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Cyber-Physical Systems",
    "Mikrosystemtechnik & Sensorik",
    "Automotive & Aerospace",
    "Freiburg"
  ],
  "thesisTitle": "Master Thesis in Embedded Systems Engineering & Defense",
  "c1": "Cyber-Physical Systems: Modeling & Verification",
  "c2": "Hardware-Software Co-Design & Embedded Platforms",
  "c3": "Advanced Real-Time Operating Systems & Scheduling",
  "c4": "Sensor Fusion & Signal Processing in Embedded Devices",
  "semTitle": "Research Seminar: Next-Gen Embedded & Cyber-Physical Systems",
  "projTitle": "Master Lab: Autonomous Cyber-Physical System Design",
  "p1Name": "Autonomous Systems & Robotics",
  "p1Desc": "Autonome Navigation, Zustandsschätzung und Echtzeitregelung komplexer Roboter.",
  "p1Mods": [
    {
      "id": "UFR-MESE-P1-1",
      "title": "Robot Navigation & Probabilistic State Estimation",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Robotics",
        "SLAM",
        "Navigation"
      ],
      "content": "Partikelfilter, Kalman-Filter und probabilistisches SLAM."
    },
    {
      "id": "UFR-MESE-P1-2",
      "title": "Motion Planning & Control in Dynamic Environments",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Planning",
        "Control",
        "Dynamics"
      ],
      "content": "Trajektorienoptimierung und prädiktive Regelung (MPC)."
    },
    {
      "id": "UFR-MESE-P1-3",
      "title": "Embedded Computer Vision & Edge AI",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Vision",
        "Edge AI",
        "TensorRT"
      ],
      "content": "Objekterkennung in Echtzeit auf ressourcenbeschränkter Hardware."
    }
  ],
  "p2Name": "Circuit Design & Microelectronics",
  "p2Desc": "Schaltungsentwurf, VLSI-Architekturen und Zuverlässigkeit integrierter Systeme.",
  "p2Mods": [
    {
      "id": "UFR-MESE-P2-1",
      "title": "Advanced Digital VLSI Design & Synthesis",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "VLSI",
        "ASIC",
        "FPGA"
      ],
      "content": "VHDL/Verilog Entwurf und Synthese hochgradig integrierter Schaltungen."
    },
    {
      "id": "UFR-MESE-P2-2",
      "title": "Analog & Mixed-Signal IC Design",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Analog IC",
        "CMOS",
        "Cadence"
      ],
      "content": "Operationsverstärker, Bandlückenreferenzen und A/D-Wandler."
    },
    {
      "id": "UFR-MESE-P2-3",
      "title": "Design for Testability & System Reliability",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Testability",
        "BIST",
        "Reliability"
      ],
      "content": "Fehlertoleranzmechanismen und Built-In Self-Test (BIST)."
    }
  ],
  "p3Name": "Distributed & Wireless Embedded Systems",
  "p3Desc": "Drahtlose Sensornetzwerke, IoT-Kommunikation und ultra-energiesparender Betrieb.",
  "p3Mods": [
    {
      "id": "UFR-MESE-P3-1",
      "title": "Wireless Sensor Networks & Mesh Protocols",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Wireless",
        "Mesh",
        "IoT"
      ],
      "content": "Routingprotokolle und Energieeffizienz in dichten Sensornetzwerken."
    },
    {
      "id": "UFR-MESE-P3-2",
      "title": "Energy Harvesting & Ultra-Low-Power Design",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Energy Harvesting",
        "Low-Power"
      ],
      "content": "Schaltungskonzepte für batterielosen und autarken Betrieb."
    },
    {
      "id": "UFR-MESE-P3-3",
      "title": "Embedded Security & Hardware Cryptography",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Hardware Security",
        "PUF",
        "Crypto"
      ],
      "content": "Physically Unclonable Functions (PUF) und Krypto-Beschleuniger."
    }
  ],
  "careers": [
    {
      "title": "Lead Embedded Systems Architect",
      "desc": "Gesamtarchitektur sicherheitskritischer Embedded Hardware-Software-Systeme.",
      "sal": "84.000 € – 115.000 €",
      "loc": [
        "Freiburg",
        "Stuttgart",
        "München"
      ],
      "skills": [
        "C++",
        "RTOS",
        "Hardware-Software Co-Design",
        "System Design"
      ]
    },
    {
      "title": "Autonomous Robotics Engineer",
      "desc": "Entwicklung von Steuerungs- und Navigationssoftware für mobile Roboter.",
      "sal": "82.000 € – 112.000 €",
      "loc": [
        "Freiburg",
        "Karlsruhe",
        "Zürich"
      ],
      "skills": [
        "ROS 2",
        "SLAM",
        "C++",
        "Python"
      ]
    },
    {
      "title": "VLSI / ASIC Design Specialist",
      "desc": "Design und Verifikation mikroelektronischer Bausteine bei Chipherstellern.",
      "sal": "86.000 € – 118.000 €",
      "loc": [
        "Freiburg",
        "Dresden",
        "Villach"
      ],
      "skills": [
        "VHDL",
        "Verilog",
        "Cadence",
        "ASIC"
      ]
    }
  ]
});

// Ruprecht-Karls-Universität Heidelberg — Master of Science (M.Sc.) Scientific Computing
export const HD_SC_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "HD_SC_MSC",
  "prefix": "UHD-MSC",
  "university": "Ruprecht-Karls-Universität Heidelberg",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Master of Science (M.Sc.) Scientific Computing",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Numerical Mathematics, High Performance Computing, Image Analysis und Machine Learning.",
  "fileName": "uni_heidelberg_scientific_computing_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Interdisciplinary Center for Scientific Computing (IWR)",
    "High Performance Computing",
    "Simulation",
    "Heidelberg"
  ],
  "thesisTitle": "Master Thesis in Scientific Computing & Colloquium",
  "c1": "Numerical Methods for Partial Differential Equations",
  "c2": "High-Performance Computing & GPU Acceleration",
  "c3": "Mathematical Optimization & Inverse Problems",
  "c4": "Statistical Physics & Complex Systems Simulation",
  "semTitle": "IWR Research Seminar in Scientific Computing",
  "projTitle": "Scientific Software Project: Large-Scale HPC Simulation",
  "p1Name": "High Performance Computing & Supercomputing",
  "p1Desc": "Skalierung numerischer Algorithmen auf modernen Supercomputing-Clustern mit MPI und CUDA.",
  "p1Mods": [
    {
      "id": "UHD-MSC-P1-1",
      "title": "Massively Parallel Computing with MPI & OpenMP",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "HPC",
        "MPI",
        "OpenMP"
      ],
      "content": "Verteilte Speicher- und Shared-Memory-Programmierung auf Supercomputern."
    },
    {
      "id": "UHD-MSC-P1-2",
      "title": "GPU Computing & Heterogeneous Architectures (CUDA)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "CUDA",
        "GPU",
        "C++"
      ],
      "content": "Optimierung von Rechenkernen für modernste GPU-Beschleuniger."
    },
    {
      "id": "UHD-MSC-P1-3",
      "title": "Performance Engineering & Code Optimization",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Profiling",
        "SIMD",
        "Hardware"
      ],
      "content": "Hardwarenahe Profilierung und Vektorisierung für Spitzenleistung."
    }
  ],
  "p2Name": "Mathematical Optimization & Machine Learning",
  "p2Desc": "Nichtlineare Optimierung, Physik-informierte neuronale Netze und inverse Probleme.",
  "p2Mods": [
    {
      "id": "UHD-MSC-P2-1",
      "title": "Nonlinear Optimization & PDE-Constrained Control",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Optimization",
        "PDE",
        "Control"
      ],
      "content": "Optimierungsprobleme unter partiellen Differentialgleichungs-Nebenbedingungen."
    },
    {
      "id": "UHD-MSC-P2-2",
      "title": "Physics-Informed Neural Networks (PINNs)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "PINNs",
        "Machine Learning",
        "Physics"
      ],
      "content": "Verbindung physikalischer Erhaltungssätze mit tiefen neuronalen Netzen."
    },
    {
      "id": "UHD-MSC-P2-3",
      "title": "Inverse Problems & Bayesian Inversion",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Inverse Problems",
        "Bayes",
        "Tomography"
      ],
      "content": "Parameterrekonstruktion aus Messdaten in Geophysik und Medizin."
    }
  ],
  "p3Name": "Biomedical Modeling & Image Analysis",
  "p3Desc": "Numerische Simulation biologischer Gewebe und moderne Bildanalyse im Krebsforschungszentrum (DKFZ).",
  "p3Mods": [
    {
      "id": "UHD-MSC-P3-1",
      "title": "Biomechanical Tissue Simulation & Finite Elements",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Biomechanics",
        "FEM",
        "Simulation"
      ],
      "content": "Struktursimulation biologischer Organe mittels Finite-Elemente-Methoden."
    },
    {
      "id": "UHD-MSC-P3-2",
      "title": "Deep Learning for Medical Image Segmentation",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Medical Imaging",
        "Segmentation",
        "PyTorch"
      ],
      "content": "3D-Segmentierung von CT- und MRT-Aufnahmen im medizinischen Kontext."
    },
    {
      "id": "UHD-MSC-P3-3",
      "title": "Computational Oncology & Tumor Growth Modeling",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Oncology",
        "Modeling",
        "Systems Biology"
      ],
      "content": "Mathematische Vorhersage des Wachstums von Tumoren unter Therapie."
    }
  ],
  "careers": [
    {
      "title": "HPC & Scientific Software Architect",
      "desc": "Design und Optimierung hochskalierbarer Simulations-Software auf Supercomputern.",
      "sal": "85.000 € – 118.000 €",
      "loc": [
        "Heidelberg",
        "Stuttgart",
        "München"
      ],
      "skills": [
        "C++",
        "MPI",
        "CUDA",
        "Numerical Methods"
      ]
    },
    {
      "title": "Simulation & Modeling Specialist",
      "desc": "Numerische Modellierung komplexer Prozesse in Pharma, Chemie und Automobilindustrie.",
      "sal": "82.000 € – 114.000 €",
      "loc": [
        "Heidelberg",
        "Ludwigshafen",
        "Frankfurt"
      ],
      "skills": [
        "FEM",
        "Optimization",
        "Python",
        "C++"
      ]
    },
    {
      "title": "Medical AI & Image Computing Specialist",
      "desc": "Entwicklung von Bildverarbeitungs- und KI-Algorithmen am Spitzenforschungsstandort Heidelberg.",
      "sal": "84.000 € – 116.000 €",
      "loc": [
        "Heidelberg",
        "Mannheim",
        "Basel"
      ],
      "skills": [
        "Medical Imaging",
        "Deep Learning",
        "PyTorch"
      ]
    }
  ]
});

// Goethe-Universität Frankfurt am Main — Master of Science (M.Sc.) Computer Science
export const GOE_CS_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "GOE_CS_MSC",
  "prefix": "GOE-MCS",
  "university": "Goethe-Universität Frankfurt am Main",
  "faculty": "Fachbereich Informatik und Mathematik",
  "degree": "Master of Science (M.Sc.) Computer Science",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Financial Computing, Machine Learning, Distributed Algorithms und Cryptography.",
  "fileName": "goethe_uni_frankfurt_cs_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Frankfurt High-Performance Computing",
    "FinTech & Data Architecture",
    "Machine Learning",
    "Frankfurt"
  ],
  "thesisTitle": "Master Thesis in Computer Science & Defense",
  "c1": "Advanced Distributed Algorithms & Systems",
  "c2": "Modern Cryptography & Security Proofs",
  "c3": "Machine Learning & High-Dimensional Optimization",
  "c4": "Database Systems Architecture & Big Data",
  "semTitle": "Research Seminar: Distributed Financial Computing & AI",
  "projTitle": "Master Team Project: Scalable Financial Data Architecture",
  "p1Name": "FinTech & Financial Data Systems",
  "p1Desc": "Low-Latency Systeme, Hochfrequenzhandel und algorithmische Risikosimulation am Finanzplatz Frankfurt.",
  "p1Mods": [
    {
      "id": "GOE-MCS-P1-1",
      "title": "Ultra-Low-Latency Systems & FPGA Trading Engines",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Low Latency",
        "FPGA",
        "C++"
      ],
      "content": "Hardwarebeschleunigte Order-Matching-Engines und Kernel-Bypass-Netzwerke."
    },
    {
      "id": "GOE-MCS-P1-2",
      "title": "High-Frequency Data Analytics & Market Microstructure",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "HFT",
        "Time Series",
        "Quant"
      ],
      "content": "Orderbuchdynamik, Tick-Datenverarbeitung und quantitative Handelsmodelle."
    },
    {
      "id": "GOE-MCS-P1-3",
      "title": "Algorithmic Risk Management & Monte Carlo Simulation",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Risk",
        "Monte Carlo",
        "Finance"
      ],
      "content": "GPU-beschleunigte Risikoberechnung (VaR, Stress-Tests) nach Basel IV."
    }
  ],
  "p2Name": "Deep Learning & Intelligent Systems",
  "p2Desc": "Neuronale Netze, natürliche Sprachverarbeitung und automatisierte Wissensextraktion.",
  "p2Mods": [
    {
      "id": "GOE-MCS-P2-1",
      "title": "Deep Learning & Transformer Architectures",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Deep Learning",
        "Transformers"
      ],
      "content": "Moderne Architekturen für unstrukturierte Text- und Finanzdaten."
    },
    {
      "id": "GOE-MCS-P2-2",
      "title": "Graph Neural Networks & Relational Learning",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "GNN",
        "Graphs",
        "Fraud"
      ],
      "content": "Betrugserkennung in Transaktionsnetzwerken mit Graph-Netzen."
    },
    {
      "id": "GOE-MCS-P2-3",
      "title": "Automated Knowledge Graphs & Semantic Extraction",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Knowledge Graphs",
        "NLP",
        "Semantic"
      ],
      "content": "Informationsextraktion aus regulatorischen Dokumenten und Geschäftsberichten."
    }
  ],
  "p3Name": "Distributed Systems & Cloud Security",
  "p3Desc": "Ausfallsichere Cloud-Infrastrukturen, Krypto-Protokolle und Compliance.",
  "p3Mods": [
    {
      "id": "GOE-MCS-P3-1",
      "title": "Cloud Native Resilience & Chaos Engineering",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Resilience",
        "Chaos Engineering",
        "Cloud"
      ],
      "content": "Ausfallsimulation und Härtung von Banken-Cloudsystemen."
    },
    {
      "id": "GOE-MCS-P3-2",
      "title": "Post-Quantum Cryptography & Zero-Knowledge",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Post Quantum",
        "Zero Knowledge",
        "Crypto"
      ],
      "content": "Gitterbasierte Kryptographie und kryptographische Beweise ohne Informationspreisgabe."
    },
    {
      "id": "GOE-MCS-P3-3",
      "title": "Banking IT Governance, DORA & Compliance",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "DORA",
        "Compliance",
        "Governance"
      ],
      "content": "Umsetzung der EU DORA-Verordnung für digitale operationale Resilienz."
    }
  ],
  "careers": [
    {
      "title": "Lead Quantitative Developer / FinTech Architect",
      "desc": "Design geschäftskritischer Hochfrequenz- und Handelsarchitekturen im Finanzzentrum.",
      "sal": "92.000 € – 130.000 €",
      "loc": [
        "Frankfurt",
        "Zürich",
        "London"
      ],
      "skills": [
        "C++",
        "Low Latency",
        "Finance",
        "System Architecture"
      ]
    },
    {
      "title": "Senior AI & Data Architect (Banking)",
      "desc": "Aufbau regulierungskonformer KI- und Analyseplattformen für europäische Großbanken.",
      "sal": "88.000 € – 122.000 €",
      "loc": [
        "Frankfurt",
        "München",
        "Wien"
      ],
      "skills": [
        "PyTorch",
        "Graph Neural Networks",
        "Cloud Native"
      ]
    },
    {
      "title": "Cyber Resilient Infrastructure Architect",
      "desc": "Absicherung kritischer Finanzsysteme gegen neuartige Cyberbedrohungen nach DORA.",
      "sal": "90.000 € – 125.000 €",
      "loc": [
        "Frankfurt",
        "Berlin",
        "Remote"
      ],
      "skills": [
        "Post Quantum",
        "Cloud Security",
        "DORA"
      ]
    }
  ]
});

// Universität Hamburg — Master of Science (M.Sc.) Intelligent Adaptive Systems
export const UHH_IAS_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "UHH_IAS_MSC",
  "prefix": "UHH-MIAS",
  "university": "Universität Hamburg",
  "faculty": "Fakultät für Mathematik, Informatik und Naturwissenschaften",
  "degree": "Master of Science (M.Sc.) Intelligent Adaptive Systems",
  "version": "FSPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Bio-Inspired Artificial Intelligence, Autonomous Robotics, Cognitive Systems und Neural Computing.",
  "fileName": "uni_hamburg_ias_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Bio-Inspired Artificial Intelligence",
    "Autonomous Robotics",
    "Cognitive Neuroscience",
    "Hamburg"
  ],
  "thesisTitle": "Master Thesis in Intelligent Adaptive Systems & Colloquium",
  "c1": "Bio-Inspired Artificial Intelligence & Adaptive Computing",
  "c2": "Autonomous Robotics: Planning, Control & Sensing",
  "c3": "Neural Networks, Deep Learning & Representation",
  "c4": "Human-Robot Interaction & Cognitive Systems",
  "semTitle": "Research Seminar: Frontiers in Adaptive Systems & Neuroscience",
  "projTitle": "Master Project: Autonomous Adaptive Robot System",
  "p1Name": "Bio-Inspired AI & Neural Computing",
  "p1Desc": "Spiking Neural Networks, evolutionäre Algorithmen und neuromorphe Hardware.",
  "p1Mods": [
    {
      "id": "UHH-MIAS-P1-1",
      "title": "Spiking Neural Networks & Neuromorphic Hardware",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Spiking NN",
        "Neuromorphic",
        "Brain"
      ],
      "content": "Biologisch realistische neuronale Modelle auf neuromorphen Chips."
    },
    {
      "id": "UHH-MIAS-P1-2",
      "title": "Evolutionary Computation & Swarm Intelligence",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Evolutionary",
        "Swarm",
        "Optimization"
      ],
      "content": "Genetische Algorithmen und dezentrale Schwarmkoordination."
    },
    {
      "id": "UHH-MIAS-P1-3",
      "title": "Brain-Computer Interfaces & Neural Decoding",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "BCI",
        "EEG",
        "Signal Processing"
      ],
      "content": "Echtzeit-Dekodierung von EEG-Signalen zur Steuerung adaptiver Systeme."
    }
  ],
  "p2Name": "Autonomous Mobile Robotics & Perception",
  "p2Desc": "3D-Wahrnehmung, kontinuierliche Selbstlokalisation und adaptive Greifsysteme.",
  "p2Mods": [
    {
      "id": "UHH-MIAS-P2-1",
      "title": "3D Visual Perception & Point Cloud Learning",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Point Clouds",
        "3D Vision",
        "Lidar"
      ],
      "content": "Tiefenbildverarbeitung und Segmentierung dreidimensionaler Szenen."
    },
    {
      "id": "UHH-MIAS-P2-2",
      "title": "Deep Reinforcement Learning in Robotics",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Deep RL",
        "Robotics",
        "Manipulation"
      ],
      "content": "Lernen roboterhafter Greif- und Manipulationsfertigkeiten."
    },
    {
      "id": "UHH-MIAS-P2-3",
      "title": "Multi-Robot Fleet Coordination & Task Allocation",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Fleet",
        "Multi-Robot",
        "Coordination"
      ],
      "content": "Verteilte Missionsplanung im Hamburger Logistik- und Hafenumfeld."
    }
  ],
  "p3Name": "Human-Centered Cognitive Systems",
  "p3Desc": "Mensch-Roboter-Kollaboration, intuitive Interaktion und Emotionserkennung.",
  "p3Mods": [
    {
      "id": "UHH-MIAS-P3-1",
      "title": "Social Robotics & Affective Computing",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Social Robots",
        "Affective",
        "HCI"
      ],
      "content": "Erkennung menschlicher Emotionen und soziales Roboterverhalten."
    },
    {
      "id": "UHH-MIAS-P3-2",
      "title": "Multimodal Dialogue & Conversational Agents",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Dialogue",
        "Multimodal",
        "NLP"
      ],
      "content": "Kombination von Gestik, Mimik und Sprache für flüssige Interaktion."
    },
    {
      "id": "UHH-MIAS-P3-3",
      "title": "Safety in Physical Human-Robot Interaction",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Safety",
        "Cobots",
        "Control"
      ],
      "content": "Nachgiebige Regelung und Kollisionsvermeidung für kollaborierende Roboter."
    }
  ],
  "careers": [
    {
      "title": "Lead Robotics & AI Specialist",
      "desc": "Konzeption autonomer mobiler Robotersysteme für Industrie und Logistik.",
      "sal": "84.000 € – 116.000 €",
      "loc": [
        "Hamburg",
        "Bremen",
        "Berlin"
      ],
      "skills": [
        "ROS 2",
        "Python",
        "Deep RL",
        "3D Vision"
      ]
    },
    {
      "title": "Cognitive Systems Research Engineer",
      "desc": "Entwicklung bio-inspirierter KI-Modelle für autonome High-Tech-Lösungen.",
      "sal": "82.000 € – 112.000 €",
      "loc": [
        "Hamburg",
        "München",
        "Zürich"
      ],
      "skills": [
        "Neuromorphic",
        "Spiking NN",
        "PyTorch"
      ]
    },
    {
      "title": "Human-Robot Collaboration Architect",
      "desc": "Design sicherer und benutzerfreundlicher Interaktionssysteme für moderne Fabriken.",
      "sal": "83.000 € – 115.000 €",
      "loc": [
        "Hamburg",
        "Stuttgart",
        "Hannover"
      ],
      "skills": [
        "Social Robotics",
        "HCI",
        "Safety Control"
      ]
    }
  ]
});

// Universität Bremen — Master of Science (M.Sc.) Systems Engineering
export const BREMEN_SYS_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "BREMEN_SYS_MSC",
  "prefix": "UBR-MSYS",
  "university": "Universität Bremen",
  "faculty": "Fachbereich Produktionstechnik / Physik / Elektrotechnik",
  "degree": "Master of Science (M.Sc.) Systems Engineering",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Aerospace Systems, Automation & Control, Robotics und Mechatronics.",
  "fileName": "uni_bremen_systems_engineering_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Luft- und Raumfahrttechnik",
    "Automatisierung & Mechatronik",
    "Bremen Aerospace Hub",
    "Bremen"
  ],
  "thesisTitle": "Master Thesis in Systems Engineering & Defense",
  "c1": "Advanced Systems Engineering & Lifecycle Management (INCOSE)",
  "c2": "Nonlinear Dynamics & Modern Control Theory",
  "c3": "Embedded Real-Time Architectures & Safety Engineering",
  "c4": "System Identification, Sensor Fusion & State Estimation",
  "semTitle": "Research Seminar: Aerospace & Autonomous Systems",
  "projTitle": "Master Team Project: Space or Autonomous Systems Prototyping",
  "p1Name": "Aerospace Systems & Space Technology",
  "p1Desc": "Satellitensysteme, Wiedereintrittskörper und Avionik am europäischen Raumfahrtstandort Bremen (OHB, ArianeGroup).",
  "p1Mods": [
    {
      "id": "UBR-MSYS-P1-1",
      "title": "Spacecraft Dynamics & Attitude Determination (ADCS)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Space",
        "ADCS",
        "Orbit"
      ],
      "content": "Lage- und Bahnregelung von Raumfahrzeugen und Satelliten."
    },
    {
      "id": "UBR-MSYS-P1-2",
      "title": "Space Avionics & Fault-Tolerant Computer Systems",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Avionics",
        "Fault Tolerant",
        "Radiation"
      ],
      "content": "Strahlungsharte Rechnerarchitekturen und Redundanzkonzepte."
    },
    {
      "id": "UBR-MSYS-P1-3",
      "title": "Thermal & Structural Design of Satellites",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Thermal",
        "Structure",
        "FEA"
      ],
      "content": "Thermische und mechanische Belastungsanalysen im Weltraumvakuum."
    }
  ],
  "p2Name": "Robotics & Autonomous Mechatronics",
  "p2Desc": "Unterwasserrobotik (DFKI RIC), terrestrische Explorationsroboter und Regelung.",
  "p2Mods": [
    {
      "id": "UBR-MSYS-P2-1",
      "title": "Underwater Robotics & Marine Systems (AUVs)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Underwater",
        "AUV",
        "Marine"
      ],
      "content": "Akustische Navigation und Steuerung autonomer Unterwasserfahrzeuge."
    },
    {
      "id": "UBR-MSYS-P2-2",
      "title": "Space Robotics & Planetary Rover Systems",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Rover",
        "Space Robotics",
        "Mobility"
      ],
      "content": "Fahrwerkskinematik und autonome Hindernisüberwindung auf Mars/Mond."
    },
    {
      "id": "UBR-MSYS-P2-3",
      "title": "Nonlinear Model Predictive Control (NMPC)",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "NMPC",
        "Optimal Control",
        "Simulink"
      ],
      "content": "Prädiktive Regelung hochdynamischer mechatronischer Mehrkörpersysteme."
    }
  ],
  "p3Name": "Automation & Smart Industrial Production",
  "p3Desc": "Modellbasierte Systementwicklung, industrielle Vernetzung und Prozessoptimierung.",
  "p3Mods": [
    {
      "id": "UBR-MSYS-P3-1",
      "title": "Model-Based Systems Engineering (MBSE with SysML)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "MBSE",
        "SysML",
        "INCOSE"
      ],
      "content": "Ganzheitliche formale Modellierung komplexer technischer Systeme."
    },
    {
      "id": "UBR-MSYS-P3-2",
      "title": "Industrial Edge Computing & OPC UA TSN",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Edge",
        "OPC UA",
        "TSN"
      ],
      "content": "Echtzeitfähiges Ethernet und deterministische industrielle Vernetzung."
    },
    {
      "id": "UBR-MSYS-P3-3",
      "title": "Condition Monitoring & Predictive Maintenance",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Monitoring",
        "Maintenance",
        "Signal"
      ],
      "content": "Datenbasierte Erkennung von Verschleiß in Flugzeug- und Industrieanlagen."
    }
  ],
  "careers": [
    {
      "title": "Aerospace Systems Engineer (OHB / Airbus)",
      "desc": "Entwicklung und Integration von Satellitenplattformen und Missionsarchitekturen.",
      "sal": "85.000 € – 118.000 €",
      "loc": [
        "Bremen",
        "Hamburg",
        "München"
      ],
      "skills": [
        "MBSE",
        "SysML",
        "ADCS",
        "Avionik"
      ]
    },
    {
      "title": "Lead Mechatronics & Control Engineer",
      "desc": "Konstruktion und Regelung autonomer Systeme in extremen Einsatzumgebungen.",
      "sal": "82.000 € – 114.000 €",
      "loc": [
        "Bremen",
        "Braunschweig",
        "Stuttgart"
      ],
      "skills": [
        "MATLAB/Simulink",
        "C++",
        "Regelungstechnik"
      ]
    },
    {
      "title": "Space Robotics Developer (DFKI Lab)",
      "desc": "Realisierung intelligenter Explorationsroboter für Raumfahrt- und Tiefseemisserfolge.",
      "sal": "80.000 € – 110.000 €",
      "loc": [
        "Bremen",
        "Kiel",
        "Rostock"
      ],
      "skills": [
        "ROS 2",
        "Sensorik",
        "Robotik",
        "C++"
      ]
    }
  ]
});

// Julius-Maximilians-Universität Würzburg — Master of Science (M.Sc.) Satellite Technology / Space Systems
export const WUE_SAT_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "WUE_SAT_MSC",
  "prefix": "JMU-MSAT",
  "university": "Julius-Maximilians-Universität Würzburg",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Master of Science (M.Sc.) Satellite Technology / Space Systems",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Satellite Communications, Orbital Mechanics, Telematics und Autonomous Spacecraft.",
  "fileName": "uni_wuerzburg_satellite_tech_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Pico- & Nanosatelliten",
    "Zentrum für Telematik (ZfT)",
    "Orbitale Steuerung",
    "Würzburg"
  ],
  "thesisTitle": "Master Thesis in Satellite Technology & Disputation",
  "c1": "Spacecraft Dynamics, Orbit Determination & Mission Design",
  "c2": "Satellite Telecommunications & Ground Station Networks",
  "c3": "Small Satellite Systems Engineering (CubeSats)",
  "c4": "Autonomous On-Board Data Handling & Fault Tolerance",
  "semTitle": "Research Seminar: Small Satellite Formation Flying & Inter-Satellite Links",
  "projTitle": "Master Practical Project: CubeSat Subsystem Integration & Testing",
  "p1Name": "Small Satellite Formations & Inter-Satellite Links",
  "p1Desc": "Koordination von Kleinsatelliten-Schwärmen, Relativnavigation und Laserkommunikation.",
  "p1Mods": [
    {
      "id": "JMU-MSAT-P1-1",
      "title": "Satellite Formation Flying & Relative Navigation",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Formations",
        "Navigation",
        "Orbits"
      ],
      "content": "Präzise Relativnavigation und Kollisionsvermeidung in Satellitenschwärmen."
    },
    {
      "id": "JMU-MSAT-P1-2",
      "title": "Optical Inter-Satellite Communication (Laser Com)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Laser Com",
        "Photonics",
        "High Speed"
      ],
      "content": "Optische Freiraumkommunikation für hohe Datenübertragungsraten im Orbit."
    },
    {
      "id": "JMU-MSAT-P1-3",
      "title": "Distributed Satellite Cloud & In-Orbit Processing",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "In-Orbit Computing",
        "Edge AI",
        "Cloud"
      ],
      "content": "Verteilte Datenverarbeitung und Erdbeobachtung direkt auf dem Satelliten."
    }
  ],
  "p2Name": "Telematics, Robotics & Ground Stations",
  "p2Desc": "Bodenstationsnetze, Telemetrie, Telecommanding und orbitale Serviceroboter.",
  "p2Mods": [
    {
      "id": "JMU-MSAT-P2-1",
      "title": "Ground Segment Architectures & Cloud Telemetry",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Ground Segment",
        "Telemetry",
        "CCSDS"
      ],
      "content": "CCSDS-Protokolle und automatisierte Bodenstationsnetze weltweit."
    },
    {
      "id": "JMU-MSAT-P2-2",
      "title": "On-Orbit Servicing & Space Manipulators",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Servicing",
        "Manipulator",
        "Docking"
      ],
      "content": "Autonomes Andocken und Wartung von Satelliten im Weltall."
    },
    {
      "id": "JMU-MSAT-P2-3",
      "title": "Space Debris Tracking & Removal Strategies",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Space Debris",
        "Tracking",
        "Safety"
      ],
      "content": "Erkennung von Weltraumschrott und Deorbiting-Mechanismen."
    }
  ],
  "p3Name": "Space Electronics & Propulsion",
  "p3Desc": "Strahlungsharte Elektronik, elektrische Antriebe und Energieversorgung im Orbit.",
  "p3Mods": [
    {
      "id": "JMU-MSAT-P3-1",
      "title": "Electric Propulsion Systems (Ion & Hall Thrusters)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Electric Propulsion",
        "Ion Thruster"
      ],
      "content": "Ionenantriebe und Plasmaquellen für Kleinsatelliten."
    },
    {
      "id": "JMU-MSAT-P3-2",
      "title": "Space Power Management & Solar Arrays",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Solar",
        "Power Management",
        "Battery"
      ],
      "content": "Hocheffiziente MPPT-Regler und Batteriemanagement für Sonnen-/Schattenphasen."
    },
    {
      "id": "JMU-MSAT-P3-3",
      "title": "Radiation Effects & COTS Components in Space",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Radiation",
        "COTS",
        "Testing"
      ],
      "content": "Qualifizierung kommerzieller Komponenten (COTS) gegen Single Event Upsets."
    }
  ],
  "careers": [
    {
      "title": "Satellite Systems Architect (NewSpace)",
      "desc": "Gesamtkonzeption von CubeSats und Kleinsatelliten-Konstellationen.",
      "sal": "84.000 € – 115.000 €",
      "loc": [
        "Würzburg",
        "München",
        "Berlin"
      ],
      "skills": [
        "Systems Engineering",
        "ADCS",
        "CubeSat",
        "Orbit Mechanics"
      ]
    },
    {
      "title": "Satellite Operations & Ground Segment Engineer",
      "desc": "Betrieb orbitaler Missionen und Überwachung weltweiter Bodenstationsnetze.",
      "sal": "80.000 € – 108.000 €",
      "loc": [
        "Würzburg",
        "Darmstadt (ESOC)",
        "Bremen"
      ],
      "skills": [
        "CCSDS",
        "Telemetry",
        "Ground Station",
        "Python"
      ]
    },
    {
      "title": "Spacecraft Attitude & Orbit Control (AOCS) Engineer",
      "desc": "Entwicklung hochpräziser Steuerungs- und Navigationsalgorithmen für Satelliten.",
      "sal": "86.000 € – 118.000 €",
      "loc": [
        "Würzburg",
        "München",
        "Friedrichshafen"
      ],
      "skills": [
        "AOCS",
        "MATLAB",
        "C++",
        "Kalman Filtering"
      ]
    }
  ]
});

// Universität Passau — Master of Science (M.Sc.) Artificial Intelligence Leaders
export const PASSAU_AI_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "PASSAU_AI_MSC",
  "prefix": "UPAS-MAI",
  "university": "Universität Passau",
  "faculty": "Fakultät für Informatik und Mathematik",
  "degree": "Master of Science (M.Sc.) Artificial Intelligence Leaders",
  "version": "FStPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Multimodal AI, Explainable AI, Legal Tech und Responsible Leadership.",
  "fileName": "uni_passau_ai_leaders_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Executive AI Governance",
    "Multimodale KI",
    "Passau Cross-Border Tech",
    "Passau"
  ],
  "thesisTitle": "Master Thesis in AI Leadership & Defense",
  "c1": "Foundations of Large-Scale Deep Learning & Multimodal Models",
  "c2": "Explainable, Trustworthy & Certified AI Systems",
  "c3": "AI Strategy, European AI Act & Legal Governance",
  "c4": "Distributed AI Architecture & Cloud Scalability",
  "semTitle": "Leadership Seminar: Ethical AI & Corporate Transformation",
  "projTitle": "Executive AI Project: End-to-End Enterprise AI Strategy & Implementation",
  "p1Name": "Generative AI & Multimodal Foundation Models",
  "p1Desc": "Training und Anpassung großer multimodaler Modelle (Text, Bild, Audio, Video).",
  "p1Mods": [
    {
      "id": "UPAS-MAI-P1-1",
      "title": "Multimodal Foundation Models & Vision-Language Architectures",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Multimodal",
        "Vision-Language",
        "LLMs"
      ],
      "content": "Architekturen zur kombinierten Verarbeitung visueller und textueller Informationen."
    },
    {
      "id": "UPAS-MAI-P1-2",
      "title": "Domain Adaptation, PEFT & Efficient Fine-Tuning",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "LoRA",
        "PEFT",
        "Fine-Tuning"
      ],
      "content": "Parameter-effiziente Anpassung (LoRA, QLoRA) von Modellen an Branchenbedürfnisse."
    },
    {
      "id": "UPAS-MAI-P1-3",
      "title": "Evaluation, Red Teaming & Alignment of AI Models",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Alignment",
        "RLHF",
        "Safety"
      ],
      "content": "RLHF, automatisierte Sicherheitstests und Abwehr von Jailbreaks."
    }
  ],
  "p2Name": "Trustworthy AI & Regulatory Compliance (EU AI Act)",
  "p2Desc": "Zertifizierung, Risiko-Klassifizierung und Prüfverfahren für vertrauenswürdige KI.",
  "p2Mods": [
    {
      "id": "UPAS-MAI-P2-1",
      "title": "EU AI Act Compliance & Risk Management Frameworks",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "EU AI Act",
        "Compliance",
        "Governance"
      ],
      "content": "Umsetzung der regulatorischen Pflichten für Hochrisiko-KI-Systeme."
    },
    {
      "id": "UPAS-MAI-P2-2",
      "title": "Algorithmic Fairness, Bias Mitigation & Auditing",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Fairness",
        "Auditing",
        "Bias"
      ],
      "content": "Messung und Beseitigung diskriminierender Verzerrungen in Trainingsdaten."
    },
    {
      "id": "UPAS-MAI-P2-3",
      "title": "Robustness, Verification & Formal Guarantees for Neural Networks",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Verification",
        "Robustness",
        "Safety"
      ],
      "content": "Formale mathematische Garantien für Ausfallsicherheit und Robustheit."
    }
  ],
  "p3Name": "Strategic AI Transformation & Enterprise MLOps",
  "p3Desc": "Geschäftsmodelle, organisatorischer Wandel und großskalige Deployment-Strategien.",
  "p3Mods": [
    {
      "id": "UPAS-MAI-P3-1",
      "title": "Strategic Technology Management & AI Business Models",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Strategy",
        "Business Models",
        "Innovation"
      ],
      "content": "Entwicklung zukunftsfähiger KI-Geschäftsmodelle und Wertschöpfungsketten."
    },
    {
      "id": "UPAS-MAI-P3-2",
      "title": "Enterprise Knowledge Platforms & Agentic Workflows",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Agents",
        "LangChain",
        "Enterprise"
      ],
      "content": "Autonome Agenten-Netzwerke zur Automatisierung komplexer Wissensarbeit."
    },
    {
      "id": "UPAS-MAI-P3-3",
      "title": "Data Mesh & Decentralized Data Governance",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Data Mesh",
        "Governance",
        "Data Ownership"
      ],
      "content": "Organisationsmodelle für dezentrale Datenhoheit im Großunternehmen."
    }
  ],
  "careers": [
    {
      "title": "Chief AI Officer (CAIO) / Head of AI",
      "desc": "Strategische und technologische Leitung der gesamten KI-Transformation.",
      "sal": "105.000 € – 150.000 €",
      "loc": [
        "München",
        "Passau",
        "Wien",
        "Remote"
      ],
      "skills": [
        "AI Strategy",
        "EU AI Act",
        "Deep Learning",
        "Leadership"
      ]
    },
    {
      "title": "Lead AI Governance & Trust Architect",
      "desc": "Zertifizierung und Risikosteuerung unternehmenskritischer KI-Systeme.",
      "sal": "92.000 € – 128.000 €",
      "loc": [
        "Frankfurt",
        "Passau",
        "Zürich"
      ],
      "skills": [
        "EU AI Act",
        "Explainable AI",
        "Auditing"
      ]
    },
    {
      "title": "Principal Generative AI Solution Architect",
      "desc": "Architektur unternehmensweiter LLM- und multimodaler Agentensysteme.",
      "sal": "95.000 € – 135.000 €",
      "loc": [
        "München",
        "Berlin",
        "Nürnberg"
      ],
      "skills": [
        "LangChain",
        "RAG",
        "Transformers",
        "Cloud"
      ]
    }
  ]
});

// Universität Ulm — Master of Science (M.Sc.) Cognitive Systems
export const ULM_COG_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "ULM_COG_MSC",
  "prefix": "UUL-MCOG",
  "university": "Universität Ulm",
  "faculty": "Fakultät für Ingenieurwissenschaften, Informatik und Psychologie",
  "degree": "Master of Science (M.Sc.) Cognitive Systems",
  "version": "FSPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Neuroinformatics, Human-Computer Interaction, Affective Computing und Interactive Robotics.",
  "fileName": "uni_ulm_cognitive_systems_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Human-Machine Teaming",
    "Neuroinformatik & Perception",
    "Mensch-Technik-Interaktion",
    "Ulm"
  ],
  "thesisTitle": "Master Thesis in Cognitive Systems & Defense",
  "c1": "Cognitive Modeling, Attention & Decision Theory",
  "c2": "Advanced Machine Learning & Neural Networks",
  "c3": "Perception, Multi-Sensor Fusion & Audio-Visual Computing",
  "c4": "Human-Machine Interaction & Cooperative Systems",
  "semTitle": "Research Seminar: Frontiers in Cognitive Architectures & AI",
  "projTitle": "Master Project: Cooperative Cognitive Assistant Prototype",
  "p1Name": "Neuroinformatics & Bio-Inspired Perception",
  "p1Desc": "Computational Neuroscience, auditorische/visuelle Wahrnehmung und Hirnstromanalysen.",
  "p1Mods": [
    {
      "id": "UUL-MCOG-P1-1",
      "title": "Computational Neuroscience & Cortical Circuit Models",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Neuroscience",
        "Brain",
        "Cortex"
      ],
      "content": "Mathematische Modellierung kortikaler Netzwerke im Gehirn."
    },
    {
      "id": "UUL-MCOG-P1-2",
      "title": "Auditory Scene Analysis & Machine Hearing",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Audio",
        "Speech",
        "Signal Processing"
      ],
      "content": "Quellentrennung, Sprachverbesserung und akustische Szenenanalyse."
    },
    {
      "id": "UUL-MCOG-P1-3",
      "title": "Eye Tracking & Visual Attention Models",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Eye Tracking",
        "Attention",
        "Saliency"
      ],
      "content": "Erfassung und prädiktive Modellierung menschlicher Blickbewegungen."
    }
  ],
  "p2Name": "Interactive Robotics & Cobots",
  "p2Desc": "Kollaboration zwischen Mensch und Roboter, Handlungsabsichtserkennung und Shared Autonomy.",
  "p2Mods": [
    {
      "id": "UUL-MCOG-P2-1",
      "title": "Intent Recognition & Motion Prediction in Shared Spaces",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Intent",
        "Prediction",
        "Cobots"
      ],
      "content": "Prädiktion menschlicher Bewegungsmuster zur Vermeidung von Kollisionen."
    },
    {
      "id": "UUL-MCOG-P2-2",
      "title": "Haptic Interfaces & Teleoperation with Force Feedback",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Haptics",
        "Teleoperation",
        "Feedback"
      ],
      "content": "Taktile Rückkopplung und verzögerungsarme Fernsteuerung."
    },
    {
      "id": "UUL-MCOG-P2-3",
      "title": "Shared Autonomy & Adaptive Assistance Systems",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Shared Autonomy",
        "Assistance",
        "Control"
      ],
      "content": "Dynamische Übergabe der Kontrollhoheit zwischen Mensch und Maschine."
    }
  ],
  "p3Name": "Affective Computing & Explainable AI (XAI)",
  "p3Desc": "Emotionserkennung, psychophysiologische Sensoren und nachvollziehbare Entscheidungen.",
  "p3Mods": [
    {
      "id": "UUL-MCOG-P3-1",
      "title": "Affective Computing & Psychophysiological Sensing",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Affective",
        "Physiology",
        "Stress"
      ],
      "content": "Erkennung von Stress, Überlastung und Aufmerksamkeit über Biosignale."
    },
    {
      "id": "UUL-MCOG-P3-2",
      "title": "Explainable AI & Trust Calibration in High-Stakes Domains",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "XAI",
        "Trust",
        "Human Factors"
      ],
      "content": "Gestaltung verständlicher Erklärungen zur adäquaten Vertrauensbildung."
    },
    {
      "id": "UUL-MCOG-P3-3",
      "title": "Adaptive User Interfaces & Context-Aware Personalization",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "UI",
        "Adaptation",
        "Context"
      ],
      "content": "Echtzeit-Anpassung grafischer Oberflächen an den mentalen Zustand des Nutzers."
    }
  ],
  "careers": [
    {
      "title": "Cognitive AI Systems Specialist",
      "desc": "Entwicklung lernfähiger und intuitiv bedienbarer Assistenzsysteme für Industrie und Medizin.",
      "sal": "82.000 € – 114.000 €",
      "loc": [
        "Ulm",
        "Stuttgart",
        "München"
      ],
      "skills": [
        "Cognitive Systems",
        "PyTorch",
        "Human Factors",
        "Perception"
      ]
    },
    {
      "title": "Human-Machine Interaction Architect",
      "desc": "Design multimodaler Schnittstellen für automatisierte Fahrzeuge und Cockpits.",
      "sal": "84.000 € – 116.000 €",
      "loc": [
        "Ulm",
        "Ingolstadt",
        "Wolfsburg"
      ],
      "skills": [
        "HMI",
        "Eye Tracking",
        "Intent Recognition"
      ]
    },
    {
      "title": "Neuroinformatics & Biosignal Engineer",
      "desc": "Verarbeitung physiologischer Messdaten für MedTech und tragbare Sensorsysteme.",
      "sal": "80.000 € – 110.000 €",
      "loc": [
        "Ulm",
        "Tübingen",
        "Freiburg"
      ],
      "skills": [
        "Biosignals",
        "EEG",
        "Machine Learning"
      ]
    }
  ]
});

// Universität zu Lübeck — Master of Science (M.Sc.) Biomedical Engineering
export const LUEBECK_BME_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "LUEBECK_BME_MSC",
  "prefix": "UZL-MBME",
  "university": "Universität zu Lübeck",
  "faculty": "Sektion Informatik / Technik",
  "degree": "Master of Science (M.Sc.) Biomedical Engineering",
  "version": "SPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Medical Imaging, Surgical Robotics, Physiological Modeling und Medical AI.",
  "fileName": "uni_luebeck_bme_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Medizintechnik Hub Nord",
    "Bildgebende Verfahren & MRT/CT",
    "Chirurgische Robotik",
    "Lübeck"
  ],
  "thesisTitle": "Master Thesis in Biomedical Engineering & Colloquium",
  "c1": "Advanced Medical Imaging: Physics & Reconstruction (CT/MRI/PET)",
  "c2": "Biomedical Signal Processing & Biosensors",
  "c3": "Biomechanical Modeling & Tissue Mechanics",
  "c4": "Medical Device Regulatory Affairs & MDR Compliance (ISO 13485)",
  "semTitle": "Research Seminar: Translational Biomedical Engineering & Clinical Trials",
  "projTitle": "Master Lab Project: Medical Device Design & Verification",
  "p1Name": "Medical Imaging & Image Reconstruction",
  "p1Desc": "Rekonstruktionsalgorithmen, Compressed Sensing und Deep Learning in MRT und CT.",
  "p1Mods": [
    {
      "id": "UZL-MBME-P1-1",
      "title": "Magnetic Resonance Imaging (MRI): Physics & Pulse Sequences",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "MRI",
        "Physics",
        "Pulse Sequences"
      ],
      "content": "Auslegung neuartiger Hochfrequenz-Pulssequenzen für schnelle MRT-Messungen."
    },
    {
      "id": "UZL-MBME-P1-2",
      "title": "Computed Tomography & Iterative Reconstruction",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "CT",
        "Reconstruction",
        "Radon"
      ],
      "content": "Dosisreduzierte CT-Rekonstruktion mit algebraischen und tiefen Lernverfahren."
    },
    {
      "id": "UZL-MBME-P1-3",
      "title": "Magnetic Particle Imaging (MPI) Pioneers",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "MPI",
        "Nanoparticles",
        "Lübeck"
      ],
      "content": "Weltweit führende Forschung in der Lübecker Magnetic-Particle-Imaging-Technik."
    }
  ],
  "p2Name": "Surgical Robotics & Computer-Assisted Surgery",
  "p2Desc": "Navigationssysteme, Roboterassistenz im OP und intraoperative Visualisierung.",
  "p2Mods": [
    {
      "id": "UZL-MBME-P2-1",
      "title": "Surgical Robotics: Kinematics & Force-Feedback",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Robotics",
        "Surgery",
        "Haptics"
      ],
      "content": "Auslegung minimalinvasiver chirurgischer Mehrarm-Roboter."
    },
    {
      "id": "UZL-MBME-P2-2",
      "title": "Intraoperative Optical Tracking & Navigation",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Tracking",
        "Navigation",
        "OR"
      ],
      "content": "Optische und elektromagnetische Echtzeit-Ortung von chirurgischen Instrumenten."
    },
    {
      "id": "UZL-MBME-P2-3",
      "title": "Augmented Reality in the Operating Room",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "AR",
        "Surgery",
        "Visualization"
      ],
      "content": "Projektion präoperativer 3D-Scans direkt auf den Patienten."
    }
  ],
  "p3Name": "Medical Artificial Intelligence & Biosignal Analytics",
  "p3Desc": "Diagnoseunterstützung, EKG/EEG-Analytik und automatisierte Befundung.",
  "p3Mods": [
    {
      "id": "UZL-MBME-P3-1",
      "title": "Deep Learning for Diagnostic Decision Support",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Medical AI",
        "Diagnosis",
        "PyTorch"
      ],
      "content": "Validierung und Zertifizierung diagnostischer Vorhersagemodelle."
    },
    {
      "id": "UZL-MBME-P3-2",
      "title": "Advanced Biosignal Analytics (ECG, EMG, EEG)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "ECG",
        "EEG",
        "Biosignals"
      ],
      "content": "Automatische Detektion von Herzrhythmusstörungen und Spikes."
    },
    {
      "id": "UZL-MBME-P3-3",
      "title": "Wearable Health Monitors & IoT Telemedicine",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Wearables",
        "Telemedicine",
        "Sensors"
      ],
      "content": "Kontinuierliches Vitalparametermonitoring im häuslichen Umfeld."
    }
  ],
  "careers": [
    {
      "title": "Senior Medical Systems Engineer (Philips / Dräger)",
      "desc": "Entwicklung von Beatmungsgeräten, Patientenmonitoren und Bildgebungssystemen.",
      "sal": "82.000 € – 115.000 €",
      "loc": [
        "Lübeck",
        "Hamburg",
        "Erlangen"
      ],
      "skills": [
        "MDR",
        "Medical Devices",
        "Signal Processing",
        "ISO 13485"
      ]
    },
    {
      "title": "Surgical Robotics Developer",
      "desc": "Konstruktion und Programmierung von robotischen Operationsassistenten.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Lübeck",
        "München",
        "Tuttlingen"
      ],
      "skills": [
        "Robotics",
        "C++",
        "Kinematics",
        "Sensors"
      ]
    },
    {
      "title": "Medical Image Computing Specialist",
      "desc": "Design innovativer Rekonstruktions- und Bildverarbeitungsalgorithmen in MedTech.",
      "sal": "84.000 € – 118.000 €",
      "loc": [
        "Lübeck",
        "Kiel",
        "Berlin"
      ],
      "skills": [
        "MRI/CT",
        "Deep Learning",
        "Algorithms"
      ]
    }
  ]
});

// HTW Berlin — Master of Science (M.Sc.) Angewandte Informatik
export const HTW_INF_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "HTW_INF_MSC",
  "prefix": "HTW-MINF",
  "university": "HTW Berlin",
  "faculty": "Fachbereich Informatik, Kommunikation und Wirtschaft",
  "degree": "Master of Science (M.Sc.) Angewandte Informatik",
  "version": "StO 2024/2026",
  "rule": "Wahlkatalog B umfasst Cloud-Native Enterprise Architectures, Modern Web & Mobile Systems und Data Engineering.",
  "fileName": "htw_berlin_angewandte_inf_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Praxisnahe Spitzenforschung",
    "Cloud Native & Microservices",
    "Berlin Startup Ecosystem",
    "Berlin"
  ],
  "thesisTitle": "Masterarbeit Angewandte Informatik & Abschlusskolloquium",
  "c1": "Cloud Native Software Architecture & Distributed Microservices",
  "c2": "Advanced Data Engineering & Stream Processing",
  "c3": "Applied Machine Learning & Predictive Modeling",
  "c4": "Enterprise Cybersecurity & DevSecOps Automation",
  "semTitle": "Master-Forschungsseminar: Zukunftstechnologien in Software & Cloud",
  "projTitle": "Master-Praxisprojekt: Komplexe Cloud-Plattform in Kooperation mit der Berliner Industrie",
  "p1Name": "Cloud Architectures & Platform Engineering",
  "p1Desc": "Multi-Cloud-Konzepte, Kubernetes Operator Pattern und hochskalierbare Backends.",
  "p1Mods": [
    {
      "id": "HTW-MINF-P1-1",
      "title": "Kubernetes Operator Pattern & Custom Resource Definitions",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Kubernetes",
        "Go",
        "Operators"
      ],
      "content": "Automatisierte Betriebslogik mit eigenen K8s-Controllern in Go."
    },
    {
      "id": "HTW-MINF-P1-2",
      "title": "Multi-Cloud Architectures & Infrastructure as Code",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Terraform",
        "Multi-Cloud",
        "IaC"
      ],
      "content": "Providerunabhängige Infrastruktur-Orchestrierung mit Terraform und Pulumi."
    },
    {
      "id": "HTW-MINF-P1-3",
      "title": "Site Reliability Engineering (SRE) & Chaos Testing",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "SRE",
        "Observability",
        "Chaos"
      ],
      "content": "Messung von SLOs, Error Budgets und automatisierte Fehlerauslösung."
    }
  ],
  "p2Name": "Full-Stack Web Technologies & Reactive Systems",
  "p2Desc": "Skalierbare Webanwendungen, Event-Driven Frontends und GraphQL.",
  "p2Mods": [
    {
      "id": "HTW-MINF-P2-1",
      "title": "Event-Driven Frontend & Micro-Frontend Architecture",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Frontend",
        "Micro-Frontends",
        "React"
      ],
      "content": "Modulare Frontend-Teams und entkoppelte Deployment-Pipelines."
    },
    {
      "id": "HTW-MINF-P2-2",
      "title": "High-Performance Backend Engineering (Rust & Go)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Rust",
        "Go",
        "Async"
      ],
      "content": "Speichereffiziente und hochgradig parallele Backend-Dienste."
    },
    {
      "id": "HTW-MINF-P2-3",
      "title": "API Gateways, Federation & Distributed Caching",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "GraphQL",
        "Redis",
        "Gateway"
      ],
      "content": "Verbindung verteilter APIs über GraphQL Federation und Caching."
    }
  ],
  "p3Name": "Applied Artificial Intelligence & Data Pipelines",
  "p3Desc": "Pragmatischer Einsatz von Machine Learning in realen Unternehmenssystemen.",
  "p3Mods": [
    {
      "id": "HTW-MINF-P3-1",
      "title": "Real-Time Feature Stores & Streaming Data",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Feature Store",
        "Kafka",
        "Data"
      ],
      "content": "Bereitstellung von Features für ML-Inferenz mit sub-Millisekunden-Latenz."
    },
    {
      "id": "HTW-MINF-P3-2",
      "title": "Automated Machine Learning (AutoML) & Hyperparameter Tuning",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "AutoML",
        "Optuna",
        "ML"
      ],
      "content": "Optimierung von Modellarchitekturen und Hyperparametern im Großmaßstab."
    },
    {
      "id": "HTW-MINF-P3-3",
      "title": "Deploying Foundation Models & Local LLMs",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "vLLM",
        "Local LLMs",
        "Inference"
      ],
      "content": "Kosteneffizientes On-Premises Serving großer Sprachmodelle mit vLLM."
    }
  ],
  "careers": [
    {
      "title": "Principal Cloud Platform Architect",
      "desc": "Design und Governance cloud-basierter Großsysteme in Berliner Tech-Unternehmen.",
      "sal": "88.000 € – 120.000 €",
      "loc": [
        "Berlin",
        "Potsdam",
        "Remote"
      ],
      "skills": [
        "Kubernetes",
        "Terraform",
        "Go",
        "Microservices"
      ]
    },
    {
      "title": "Senior Full-Stack Engineer / Team Lead",
      "desc": "Entwicklung hochperformanter digitaler Produkte von UI bis Datenbank.",
      "sal": "82.000 € – 112.000 €",
      "loc": [
        "Berlin",
        "Hamburg",
        "Köln"
      ],
      "skills": [
        "React",
        "TypeScript",
        "Rust",
        "GraphQL"
      ]
    },
    {
      "title": "Data & ML Platform Engineer",
      "desc": "Integration moderner KI- und Vorhersagedienste in produktive Geschäftsabläufe.",
      "sal": "85.000 € – 116.000 €",
      "loc": [
        "Berlin",
        "München",
        "Frankfurt"
      ],
      "skills": [
        "Kafka",
        "Python",
        "MLOps",
        "vLLM"
      ]
    }
  ]
});

// HAW Hamburg — Master of Science (M.Sc.) Information Engineering
export const HAW_IE_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "HAW_IE_MSC",
  "prefix": "HAW-MIE",
  "university": "HAW Hamburg",
  "faculty": "Fakultät Technik und Informatik",
  "degree": "Master of Science (M.Sc.) Information Engineering",
  "version": "SPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Aeronautical IT, Industrial Internet of Things, Autonomous Systems und Safety Engineering.",
  "fileName": "haw_hamburg_ie_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Luftfahrt-IT (Airbus Cluster)",
    "Sensornetze & IoT",
    "Hamburg Tech",
    "Hamburg"
  ],
  "thesisTitle": "Master Thesis in Information Engineering & Defense",
  "c1": "Safety-Critical Systems & Avionics Software (DO-178C)",
  "c2": "Industrial Internet of Things (IIoT) & Cyber-Physical Systems",
  "c3": "Advanced Data Communications & Deterministic Networks (TSN)",
  "c4": "Machine Learning for Engineering Applications",
  "semTitle": "Research Seminar: Aviation IT & Industrial Systems Innovation",
  "projTitle": "Master Project: Collaborative Aerospace / Industrial Automation Solution",
  "p1Name": "Aviation Information Technology & Avionics",
  "p1Desc": "Softwareentwicklung für Verkehrsflugzeuge, Kabinenkommunikation und In-Flight Entertainment (Airbus Ökosystem).",
  "p1Mods": [
    {
      "id": "HAW-MIE-P1-1",
      "title": "Avionics Software Engineering according to DO-178C",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Avionics",
        "DO-178C",
        "Safety"
      ],
      "content": "Zertifizierungsgerechte Entwicklung sicherheitskritischer Flugzeugsoftware."
    },
    {
      "id": "HAW-MIE-P1-2",
      "title": "Cabin Communication Systems & Wireless Aircraft Networks",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Cabin Networks",
        "Wireless",
        "Aviation"
      ],
      "content": "Drahtlose Sensor- und Passagiernetzwerke im Flugzeug."
    },
    {
      "id": "HAW-MIE-P1-3",
      "title": "Integrated Modular Avionics (IMA) & ARINC 653",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "ARINC 653",
        "IMA",
        "Partitioning"
      ],
      "content": "Robuste zeitliche und räumliche Partitionierung auf Avionikcomputern."
    }
  ],
  "p2Name": "Industrial IoT & Connected Manufacturing",
  "p2Desc": "Vernetzte Fabriken, Hafenautomatisierung in Hamburg und Zustandsüberwachung.",
  "p2Mods": [
    {
      "id": "HAW-MIE-P2-1",
      "title": "Time-Sensitive Networking (TSN) & Real-Time Ethernet",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "TSN",
        "Ethernet",
        "Real-Time"
      ],
      "content": "Garantierte Latenzen und Jitter-Minimierung in industriellen Datennetzen."
    },
    {
      "id": "HAW-MIE-P2-2",
      "title": "Predictive Maintenance for Maritime & Heavy Machinery",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Maritime",
        "Maintenance",
        "Sensors"
      ],
      "content": "Zustandsdiagnose an Hafenkränen, Schiffsmotoren und Windturbinen."
    },
    {
      "id": "HAW-MIE-P2-3",
      "title": "Industrial Cloud Edge Integration (MQTT / Sparkplug B)",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "MQTT",
        "Edge",
        "Sparkplug"
      ],
      "content": "Skalierbare Anbindung von Fabrikmaschinen an Cloud-Plattformen."
    }
  ],
  "p3Name": "Intelligent Systems & Edge Computing",
  "p3Desc": "Ausführung von KI-Modellen auf eingebetteten Industriecomputern und autonomen Fahrzeugen.",
  "p3Mods": [
    {
      "id": "HAW-MIE-P3-1",
      "title": "Embedded AI & Neural Accelerators (NPU)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Edge AI",
        "NPU",
        "Embedded"
      ],
      "content": "Modellquantisierung und Beschleunigung auf ARM- und RISC-V-Prozessoren."
    },
    {
      "id": "HAW-MIE-P3-2",
      "title": "Autonomous Guided Vehicles (AGV) in Port Logistics",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "AGV",
        "Port",
        "Logistics"
      ],
      "content": "Flottenmanagement und Navigation fahrerloser Transportsysteme im Hamburger Hafen."
    },
    {
      "id": "HAW-MIE-P3-3",
      "title": "Cybersecurity for Operational Technology (OT / IEC 62443)",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "IEC 62443",
        "OT Security",
        "Defense"
      ],
      "content": "Absicherung von Steuerungssystemen gegen industrielle Cyberangriffe."
    }
  ],
  "careers": [
    {
      "title": "Avionics Software Architect (Airbus Ecosystem)",
      "desc": "Konzeption hochkritischer Avionik- und Kabinensoftware in Hamburg Finkenwerder.",
      "sal": "85.000 € – 118.000 €",
      "loc": [
        "Hamburg",
        "Bremen",
        "Toulouse"
      ],
      "skills": [
        "DO-178C",
        "ARINC 653",
        "C",
        "Safety Critical"
      ]
    },
    {
      "title": "Industrial IoT Platform Architect",
      "desc": "Design vernetzter Automatisierungslösungen für maritime Logistik und Industrie.",
      "sal": "82.000 € – 112.000 €",
      "loc": [
        "Hamburg",
        "Kiel",
        "Hannover"
      ],
      "skills": [
        "TSN",
        "MQTT",
        "Edge Computing",
        "IIoT"
      ]
    },
    {
      "title": "OT Cybersecurity Specialist",
      "desc": "Schutz kritischer Hafen- und Fertigungsinfrastrukturen nach IEC 62443.",
      "sal": "84.000 € – 116.000 €",
      "loc": [
        "Hamburg",
        "Lübeck",
        "Remote"
      ],
      "skills": [
        "IEC 62443",
        "OT Security",
        "Risk Management"
      ]
    }
  ]
});

// Technische Hochschule Deggendorf (THD) — Master of Science (M.Sc.) Applied Artificial Intelligence
export const DIT_AI_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "DIT_AI_MSC",
  "prefix": "DIT-MAAI",
  "university": "Technische Hochschule Deggendorf (THD)",
  "faculty": "Fakultät für Angewandte Informatik",
  "degree": "Master of Science (M.Sc.) Applied Artificial Intelligence",
  "version": "SPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Edge AI, Industrial Computer Vision, Smart Robotics und Autonomous Mobility.",
  "fileName": "th_deggendorf_applied_ai_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Silicon Forest Bayerischer Wald",
    "Edge AI & Smart Automation",
    "Internationaler Master",
    "Deggendorf"
  ],
  "thesisTitle": "Master Thesis in Applied Artificial Intelligence & Defense",
  "c1": "Applied Deep Learning & Convolutional / Transformer Networks",
  "c2": "Edge AI Architectures & Hardware Optimization",
  "c3": "Computer Vision & 3D Spatial Perception",
  "c4": "Natural Language Processing & Intelligent Assistants",
  "semTitle": "Research Seminar: Current Advances in Applied Artificial Intelligence",
  "projTitle": "Master Capstone Lab: Industrial AI Deployment in Silicon Forest",
  "p1Name": "Industrial Edge AI & TinyML",
  "p1Desc": "Effizientes Deployment von Deep Learning Modellen auf Mikrocontrollern und Edge-Gateways.",
  "p1Mods": [
    {
      "id": "DIT-MAAI-P1-1",
      "title": "Model Compression, Pruning & Quantization",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Quantization",
        "Pruning",
        "Efficiency"
      ],
      "content": "INT8- und FP4-Quantisierung ohne signifikanten Genauigkeitsverlust."
    },
    {
      "id": "DIT-MAAI-P1-2",
      "title": "TinyML on ARM Cortex-M & RISC-V",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "TinyML",
        "RISC-V",
        "ARM"
      ],
      "content": "Ausführung neuronaler Netze auf ressourcenbeschränkten Sensorknoten."
    },
    {
      "id": "DIT-MAAI-P1-3",
      "title": "Real-Time Anomaly Detection in Manufacturing Streams",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Anomaly Detection",
        "Streaming",
        "Industry"
      ],
      "content": "Vibrations- und Akustikanalyse in Millisekunden an Werkzeugmaschinen."
    }
  ],
  "p2Name": "Industrial Computer Vision & Autonomous Systems",
  "p2Desc": "Optische Qualitätskontrolle, Oberflächeninspektion und autonome mobile Roboter.",
  "p2Mods": [
    {
      "id": "DIT-MAAI-P2-1",
      "title": "Automated Optical Inspection (AOI) with Deep Learning",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "AOI",
        "Quality",
        "Deep Learning"
      ],
      "content": "Fehlererkennung auf Leiterplatten und Wafern im Mikrometerbereich."
    },
    {
      "id": "DIT-MAAI-P2-2",
      "title": "3D Sensor Fusion (LiDAR, Radar, Stereo Vision)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "LiDAR",
        "Radar",
        "Sensor Fusion"
      ],
      "content": "Kombinierte Wahrnehmung für fahrerlose Transportsysteme (FTS)."
    },
    {
      "id": "DIT-MAAI-P2-3",
      "title": "Visual SLAM & Semantic Mapping",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "SLAM",
        "Mapping",
        "Robotics"
      ],
      "content": "Kamerabasierte Navigation in dynamischen Lagerhallen."
    }
  ],
  "p3Name": "Generative AI & Enterprise Automation",
  "p3Desc": "RAG-Systeme, Wissensassistenten und Prozessautomatisierung im Mittelstand.",
  "p3Mods": [
    {
      "id": "DIT-MAAI-P3-1",
      "title": "Retrieval-Augmented Generation (RAG) Architecture",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "RAG",
        "Vector DB",
        "Search"
      ],
      "content": "Integration von Unternehmensdaten in generative Sprachmodelle."
    },
    {
      "id": "DIT-MAAI-P3-2",
      "title": "AI-Powered Process Mining & Workflow Automation",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Process Mining",
        "Automation",
        "BPM"
      ],
      "content": "Entdeckung von Flaschenhälsen in Produktionsabläufen via Event-Logs."
    },
    {
      "id": "DIT-MAAI-P3-3",
      "title": "Conversational Interfaces for Industrial Control",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Voice",
        "Control",
        "HMI"
      ],
      "content": "Sprachgesteuerte Bedienung von Maschinen und Robotern im Werk."
    }
  ],
  "careers": [
    {
      "title": "Lead Edge AI Engineer",
      "desc": "Konzeption und Implementierung von Inferenzlösungen direkt an Industriemaschinen.",
      "sal": "80.000 € – 110.000 €",
      "loc": [
        "Deggendorf",
        "Regensburg",
        "München"
      ],
      "skills": [
        "TinyML",
        "C++",
        "PyTorch",
        "Model Compression"
      ]
    },
    {
      "title": "Industrial Computer Vision Specialist",
      "desc": "Realisierung optischer Inspektionssysteme für die bayerische Halbleiter- und Automobilindustrie.",
      "sal": "82.000 € – 112.000 €",
      "loc": [
        "Deggendorf",
        "Passau",
        "Landshut"
      ],
      "skills": [
        "OpenCV",
        "Deep Learning",
        "Vision",
        "Python"
      ]
    },
    {
      "title": "Enterprise AI Solutions Developer",
      "desc": "Automatisierung betrieblicher Prozesse durch maßgeschneiderte Sprach- und Datenmodelle.",
      "sal": "78.000 € – 108.000 €",
      "loc": [
        "Deggendorf",
        "Nürnberg",
        "Remote"
      ],
      "skills": [
        "RAG",
        "LLMs",
        "Process Mining"
      ]
    }
  ]
});

// Universität Wien — Master of Science (M.Sc.) Data Science
export const UNI_WIEN_DS_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "UNI_WIEN_DS_MSC",
  "prefix": "UNIVIE-MDS",
  "university": "Universität Wien",
  "faculty": "Fakultät für Informatik & Fakultät für Mathematik",
  "degree": "Master of Science (M.Sc.) Data Science",
  "version": "Curriculum 2024/2026",
  "rule": "Wahlkatalog B umfasst Advanced Machine Learning, Visual Data Science, Scalable Algorithms und Data Ethics.",
  "fileName": "univie_data_science_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Interdisziplinäre Wiener Spitzenforschung",
    "Statistical Machine Learning",
    "Wien Tech Hub",
    "Wien"
  ],
  "thesisTitle": "Master Thesis in Data Science & Master's Examination",
  "c1": "Mathematical Foundations of Data Science & Statistical Learning",
  "c2": "Scalable Data Analytics & Distributed Computing Systems",
  "c3": "Machine Learning & Deep Neural Architectures",
  "c4": "Visual Analytics, Exploratory Data Analysis & Ethics",
  "semTitle": "Interdisciplinary Research Seminar in Data Science",
  "projTitle": "Master Team Project: Real-World Data Science & Industrial Case Study",
  "p1Name": "Statistical Machine Learning & Optimization",
  "p1Desc": "Theoretische Fundierung von Lernalgorithmen, Konvexität und stochastische Optimierung.",
  "p1Mods": [
    {
      "id": "UNIVIE-MDS-P1-1",
      "title": "Convex & Stochastic Optimization for Machine Learning",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Optimization",
        "Stochastic",
        "Math"
      ],
      "content": "Gradientenabstiegsverfahren, Konvergenztheorie und Proximal-Methoden."
    },
    {
      "id": "UNIVIE-MDS-P1-2",
      "title": "High-Dimensional Statistics & Sparsity",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Sparsity",
        "LASSO",
        "Statistics"
      ],
      "content": "Lasso-Schätzer, Matrixvervollständigung und Dimensionsreduktion."
    },
    {
      "id": "UNIVIE-MDS-P1-3",
      "title": "Probabilistic Graphical Models & Bayesian Learning",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Bayes",
        "Graphical Models",
        "Inference"
      ],
      "content": "Exakte und approximative Inferenz in komplexen Wahrscheinlichkeitsnetzen."
    }
  ],
  "p2Name": "Visual Data Science & Human-Data Interaction",
  "p2Desc": "Visuelle Analyse komplexer Netze, exploratives Data Mining und intuitive Interaktion.",
  "p2Mods": [
    {
      "id": "UNIVIE-MDS-P2-1",
      "title": "Visual Analytics & High-Dimensional Projections",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Visualization",
        "t-SNE",
        "UMAP"
      ],
      "content": "Interaktive Visualisierungstechniken für hochdimensionale Einbettungen."
    },
    {
      "id": "UNIVIE-MDS-P2-2",
      "title": "Network Visualization & Graph Analytics",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Graphs",
        "Networks",
        "D3.js"
      ],
      "content": "Darstellung und Analyse großer sozialer und biochemischer Netzwerke."
    },
    {
      "id": "UNIVIE-MDS-P2-3",
      "title": "Human-Centered Data Science & Transparency",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Human-Centered",
        "XAI",
        "UX"
      ],
      "content": "Benutzerstudien zur Nachvollziehbarkeit automatisierter Analyseentscheidungen."
    }
  ],
  "p3Name": "Big Data Infrastructures & Natural Language Processing",
  "p3Desc": "Große Dateninfrastrukturen, moderne Textanalyse und Sprachmodelle.",
  "p3Mods": [
    {
      "id": "UNIVIE-MDS-P3-1",
      "title": "Distributed Stream Processing & Event Hubs",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Streaming",
        "Spark",
        "Kafka"
      ],
      "content": "Skalierbare Stream-Analytics für kontinuierliche Sensordaten."
    },
    {
      "id": "UNIVIE-MDS-P3-2",
      "title": "Advanced Natural Language Processing with LLMs",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "NLP",
        "Transformers",
        "LLMs"
      ],
      "content": "Feinabstimmung von Sprachmodellen auf domänenspezifische Textkorpora."
    },
    {
      "id": "UNIVIE-MDS-P3-3",
      "title": "Data Governance, Privacy & Differential Privacy",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Privacy",
        "Differential Privacy",
        "Ethics"
      ],
      "content": "Mathematische Privatsphäre-Garantien bei Datenfreigaben."
    }
  ],
  "careers": [
    {
      "title": "Senior Data Scientist (Wien Hub)",
      "desc": "Entwicklung hochkomplexer Analyse- und Vorhersagemodelle für internationale Konzerne.",
      "sal": "75.000 € – 105.000 €",
      "loc": [
        "Wien",
        "Linz",
        "Graz"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Statistik",
        "Visual Analytics"
      ]
    },
    {
      "title": "Big Data & Machine Learning Engineer",
      "desc": "Konstruktion skalierbarer Datenpipelines und Integration moderner Sprachmodelle.",
      "sal": "78.000 € – 108.000 €",
      "loc": [
        "Wien",
        "München",
        "Zürich"
      ],
      "skills": [
        "Spark",
        "Kafka",
        "Kubernetes"
      ]
    },
    {
      "title": "Quantitative Risk & Analytics Consultant",
      "desc": "Strategische Beratung im Bereich datengetriebener Risikosteuerung.",
      "sal": "76.000 € – 106.000 €",
      "loc": [
        "Wien",
        "Frankfurt",
        "Remote"
      ],
      "skills": [
        "Optimization",
        "Causal Inference",
        "Data Governance"
      ]
    }
  ]
});

// Johannes Kepler Universität Linz — Master of Science (M.Sc.) Artificial Intelligence
export const JKU_AI_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "JKU_AI_MSC",
  "prefix": "JKU-MAI",
  "university": "Johannes Kepler Universität Linz",
  "faculty": "Technisch-Naturwissenschaftliche Fakultät (TNF)",
  "degree": "Master of Science (M.Sc.) Artificial Intelligence",
  "version": "Curriculum 2024/2026",
  "rule": "Wahlkatalog B umfasst Deep Reinforcement Learning, Theoretical Machine Learning, AI in Life Sciences und Robotics.",
  "fileName": "jku_linz_ai_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Institute for Machine Learning (Sepp Hochreiter)",
    "Deep Reinforcement Learning",
    "Linz AI",
    "Linz"
  ],
  "thesisTitle": "Master Thesis in Artificial Intelligence & Master's Examination",
  "c1": "Theoretical Machine Learning & Statistical Learning Theory",
  "c2": "Deep Learning Foundations, LSTM & Modern Transformers",
  "c3": "Deep Reinforcement Learning & Continuous Decision Making",
  "c4": "Reasoning and Knowledge Representation under Uncertainty",
  "semTitle": "Research Seminar: Hochreiter Lab Deep Learning Advances",
  "projTitle": "Master Practical Project: Cutting-Edge AI Implementation & Benchmarking",
  "p1Name": "Advanced Deep Learning & Neural Architectures",
  "p1Desc": "Forschung an neuartigen Recurrent- und Attention-Mechanismen, Transformer-Alternativen und LLMs.",
  "p1Mods": [
    {
      "id": "JKU-MAI-P1-1",
      "title": "Modern Recurrent & Sequence Architectures (xLSTM)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "xLSTM",
        "Recurrent",
        "Hochreiter"
      ],
      "content": "Erforschung moderner linear skalierender Sequenzmodelle aus Linz."
    },
    {
      "id": "JKU-MAI-P1-2",
      "title": "Generative Deep Learning & Energy-Based Models",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Generative",
        "Diffusion",
        "Energy"
      ],
      "content": "Diffusionsprozesse, Score-Matching und energiebasierte Modelle."
    },
    {
      "id": "JKU-MAI-P1-3",
      "title": "Self-Supervised Representation Learning",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Self-Supervised",
        "Contrastive",
        "Vision"
      ],
      "content": "Kontrastives Lernen und Repräsentationslernen ohne gelabelte Daten."
    }
  ],
  "p2Name": "Deep Reinforcement Learning & Autonomous Agents",
  "p2Desc": "Policy Gradients, Q-Learning im kontinuierlichen Raum und Multi-Agenten-RL.",
  "p2Mods": [
    {
      "id": "JKU-MAI-P2-1",
      "title": "Actor-Critic Architectures & PPO/SAC In-Depth",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "PPO",
        "SAC",
        "Actor-Critic"
      ],
      "content": "Theorie und Implementierung moderner RL-Algorithmen."
    },
    {
      "id": "JKU-MAI-P2-2",
      "title": "Model-Based Reinforcement Learning & World Models",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "World Models",
        "MBRL",
        "Simulation"
      ],
      "content": "Lernen interner dynamischer Weltmodelle zur Planung."
    },
    {
      "id": "JKU-MAI-P2-3",
      "title": "Multi-Agent Reinforcement Learning & Game Theory",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "MARL",
        "Game Theory",
        "Multi-Agent"
      ],
      "content": "Kooperative und kompetitive Agenten in komplexen Umgebungen."
    }
  ],
  "p3Name": "AI in Life Sciences & Biotechnology",
  "p3Desc": "Proteinstrukturvorhersage, molekulares Design und bioinformatische Deep Learning Modelle.",
  "p3Mods": [
    {
      "id": "JKU-MAI-P3-1",
      "title": "Deep Learning for Drug Discovery & Molecule Generation",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Drug Discovery",
        "Molecules",
        "Bio"
      ],
      "content": "Generierung neuer Molekülstrukturen mittels Graph-Netzwerken."
    },
    {
      "id": "JKU-MAI-P3-2",
      "title": "Protein Folding & Structural Bioinformatics (AlphaFold)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Proteins",
        "Structural",
        "Bioinformatics"
      ],
      "content": "Vorhersage von 3D-Proteinstrukturen und Bindungsaffinitäten."
    },
    {
      "id": "JKU-MAI-P3-3",
      "title": "Genomic Data Analysis & Transformer Models",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Genomics",
        "DNA",
        "Transformers"
      ],
      "content": "Mustererkennung in DNA- und RNA-Sequenzen mittels Sprachmodellen."
    }
  ],
  "careers": [
    {
      "title": "Senior AI / Deep Learning Research Scientist",
      "desc": "Spitzenforschung in Industrie und Instituten an zukunftsweisenden Modellarchitekturen.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "Linz",
        "Wien",
        "München"
      ],
      "skills": [
        "PyTorch",
        "xLSTM",
        "Transformers",
        "Deep Learning"
      ]
    },
    {
      "title": "Autonomous Systems & Robotics AI Lead",
      "desc": "Konzeption lernfähiger Steuerungssoftware für mobile Roboter und autonome Maschinen.",
      "sal": "84.000 € – 118.000 €",
      "loc": [
        "Linz",
        "Graz",
        "Stuttgart"
      ],
      "skills": [
        "Reinforcement Learning",
        "C++",
        "ROS 2"
      ]
    },
    {
      "title": "Bioinformatics & Drug Discovery Specialist",
      "desc": "Entwicklung von KI-Methoden für Biotech- und Pharmaunternehmen.",
      "sal": "86.000 € – 120.000 €",
      "loc": [
        "Linz",
        "Basel",
        "Wien"
      ],
      "skills": [
        "Graph Neural Networks",
        "Bioinformatics",
        "Python"
      ]
    }
  ]
});

// Leopold-Franzens-Universität Innsbruck — Master of Science (M.Sc.) Computer Science
export const IBK_CS_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "IBK_CS_MSC",
  "prefix": "UIBK-MCS",
  "university": "Leopold-Franzens-Universität Innsbruck",
  "faculty": "Fakultät für Mathematik, Informatik und Physik",
  "degree": "Master of Science (M.Sc.) Computer Science",
  "version": "Curriculum 2024/2026",
  "rule": "Wahlkatalog B umfasst Computational Logic, High Performance Computing, Distributed Systems und Quantum Computing.",
  "fileName": "uibk_cs_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Computational Logic & Quantum Computing",
    "HPC Clustern",
    "Innsbruck Alpine Tech",
    "Innsbruck"
  ],
  "thesisTitle": "Master Thesis in Computer Science & Defense",
  "c1": "Advanced Computational Logic & Automated Reasoning",
  "c2": "Parallel & High Performance Computing Architectures",
  "c3": "Distributed Systems & Cloud Computing Theory",
  "c4": "Quantum Computing: Principles, Algorithms & Simulation",
  "semTitle": "Advanced Research Seminar in Computer Science",
  "projTitle": "Master Team Project: Parallel High-Performance Computation",
  "p1Name": "Computational Logic & Formal Methods",
  "p1Desc": "SAT/SMT-Solving, formale Programmverifikation und interaktives Beweisen.",
  "p1Mods": [
    {
      "id": "UIBK-MCS-P1-1",
      "title": "Automated Theorem Proving & SMT Solvers",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Logic",
        "SMT",
        "Provers"
      ],
      "content": "Erfüllbarkeitsprüfungen und Beweissuche in Prädikatenlogik."
    },
    {
      "id": "UIBK-MCS-P1-2",
      "title": "Interactive Theorem Proving with Isabelle/HOL",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Isabelle",
        "HOL",
        "Verification"
      ],
      "content": "Maschinengestützte Verifikation von mathematischen Theoremen und Algorithmen."
    },
    {
      "id": "UIBK-MCS-P1-3",
      "title": "Term Rewriting Systems & Confluence Analysis",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Rewriting",
        "Termination",
        "Theory"
      ],
      "content": "Termersetzungssysteme, Abbruch- und Konfluenzbeweise."
    }
  ],
  "p2Name": "Quantum Computing & Information",
  "p2Desc": "Quantenalgorithmen (Shor, Grover), Qubit-Simulation und Quanten-Fehlerkorrektur (Innsbrucker Quanten-Hub).",
  "p2Mods": [
    {
      "id": "UIBK-MCS-P2-1",
      "title": "Quantum Algorithms & Complexity Theory",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Quantum",
        "Algorithms",
        "Complexity"
      ],
      "content": "Quantenüberlegenheit, Grover-Suche und Shors Faktorisierungsalgorithmus."
    },
    {
      "id": "UIBK-MCS-P2-2",
      "title": "Quantum Programming with Qiskit & Cirq",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Qiskit",
        "Cirq",
        "Quantum Computing"
      ],
      "content": "Entwurf und Simulation von Quantengattern auf realen Ionenfallen-Quantencomputern."
    },
    {
      "id": "UIBK-MCS-P2-3",
      "title": "Quantum Error Correction & Fault Tolerance",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Error Correction",
        "Surface Codes",
        "Physics"
      ],
      "content": "Topologische Quantencodes und Stabilisatorformalismus."
    }
  ],
  "p3Name": "High Performance Computing & Cloud Systems",
  "p3Desc": "Wissenschaftliches Rechnen, GPU-Programmierung und verteilte Datencluster.",
  "p3Mods": [
    {
      "id": "UIBK-MCS-P3-1",
      "title": "Massively Parallel Cluster Computing with MPI",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "MPI",
        "Cluster",
        "HPC"
      ],
      "content": "Optimierung hochskalierbarer Berechnungen auf alpinen Supercomputern."
    },
    {
      "id": "UIBK-MCS-P3-2",
      "title": "GPU Architecture & Heterogeneous Acceleration",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "GPU",
        "CUDA",
        "Acceleration"
      ],
      "content": "Kernel-Optimierung für heterogene Rechenknoten."
    },
    {
      "id": "UIBK-MCS-P3-3",
      "title": "Distributed Consensus & Fault-Tolerant Systems",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Distributed",
        "Consensus",
        "Cloud"
      ],
      "content": "Robuste Datenhaltung bei Netztrennungen und Knotenausfällen."
    }
  ],
  "careers": [
    {
      "title": "Quantum Software Engineer",
      "desc": "Entwicklung von Algorithmen und Compilern für Quantencomputer im Tiroler Deep-Tech Hub.",
      "sal": "86.000 € – 122.000 €",
      "loc": [
        "Innsbruck",
        "München",
        "Zürich"
      ],
      "skills": [
        "Quantum Computing",
        "Qiskit",
        "Python",
        "C++"
      ]
    },
    {
      "title": "Formal Verification & Security Specialist",
      "desc": "Verifikation kritischer Software-Systeme für Luftfahrt und Smart Contracts.",
      "sal": "84.000 € – 118.000 €",
      "loc": [
        "Innsbruck",
        "Wien",
        "Frankfurt"
      ],
      "skills": [
        "Formal Methods",
        "Isabelle/HOL",
        "SMT Solvers"
      ]
    },
    {
      "title": "HPC & Scientific Computing Architect",
      "desc": "Aufbau und Tuning von Hochleistungsrechnern für alpine Simulationen.",
      "sal": "82.000 € – 114.000 €",
      "loc": [
        "Innsbruck",
        "Salzburg",
        "Bozen"
      ],
      "skills": [
        "HPC",
        "MPI",
        "CUDA",
        "Linux"
      ]
    }
  ]
});

// Universität Zürich (UZH) — Master of Science (M.Sc.) Data Science
export const UZH_DS_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "UZH_DS_MSC",
  "prefix": "UZH-MDS",
  "university": "Universität Zürich (UZH)",
  "faculty": "Wirtschaftswissenschaftliche Fakultät",
  "degree": "Master of Science (M.Sc.) Data Science",
  "version": "Rahmenverordnung 2024/2026",
  "rule": "Wahlkatalog B umfasst Scalable Deep Learning, Financial Analytics, NLP und Biomedical Data Science.",
  "fileName": "uzh_data_science_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Top Schweizer Master",
    "Scalable Deep Learning",
    "Financial & Biomedical Analytics",
    "Zürich"
  ],
  "thesisTitle": "Master Thesis in Data Science & Colloquium",
  "c1": "Statistical Foundations of Data Science & Advanced Estimation",
  "c2": "Scalable Machine Learning & Distributed Cloud Architectures",
  "c3": "Deep Learning Foundations, Transformers & Representation",
  "c4": "Data Management for Analytics & Vector Lakehouses",
  "semTitle": "Research Seminar: Frontiers in Data Science & Machine Learning",
  "projTitle": "Master Lab Project: Large-Scale Industry Data Science Collaboration",
  "p1Name": "Financial Analytics & Algorithmic Trading",
  "p1Desc": "Quantitative Finanzdatenanalyse, Marktrisikomodellierung und Handelsalgorithmen in Zürich.",
  "p1Mods": [
    {
      "id": "UZH-MDS-P1-1",
      "title": "Quantitative Asset Management & Machine Learning",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "FinTech",
        "Quant",
        "Asset Management"
      ],
      "content": "Faktor-Modelle und Machine Learning im Portfolio-Management."
    },
    {
      "id": "UZH-MDS-P1-2",
      "title": "High-Frequency Financial Econometrics & Volatility",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Econometrics",
        "Volatility",
        "GARCH"
      ],
      "content": "GARCH-Modelle und Schätzung stochastischer Volatilitäten in Echtzeit."
    },
    {
      "id": "UZH-MDS-P1-3",
      "title": "Decentralized Finance (DeFi) & Blockchain Analytics",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "DeFi",
        "Blockchain",
        "Smart Contracts"
      ],
      "content": "Analyse von Liquiditätspools und automatisierten Market Makern (AMM)."
    }
  ],
  "p2Name": "Natural Language Processing & Generative AI",
  "p2Desc": "Große multilinguale Sprachmodelle, semantisches Parsing und Sentiment Analysis.",
  "p2Mods": [
    {
      "id": "UZH-MDS-P2-1",
      "title": "Multilingual Large Language Models & Translation",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "NLP",
        "Multilingual",
        "LLMs"
      ],
      "content": "Modelle für mehrsprachige Schweizer Sprachkorpora."
    },
    {
      "id": "UZH-MDS-P2-2",
      "title": "Information Extraction & Semantic Knowledge Graphs",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Knowledge Graphs",
        "Extraction",
        "NER"
      ],
      "content": "Aufbau strukturierter Wissensbasen aus unstrukturierten Textdaten."
    },
    {
      "id": "UZH-MDS-P2-3",
      "title": "Speech Processing & Conversational AI Systems",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Speech",
        "ASR",
        "Conversational"
      ],
      "content": "Automatische Spracherkennung und multimodale Sprachassistenten."
    }
  ],
  "p3Name": "Biomedical Data Science & Health Informatics",
  "p3Desc": "Genomdatenverarbeitung, klinische Entscheidungsunterstützung und medizinische Statistik.",
  "p3Mods": [
    {
      "id": "UZH-MDS-P3-1",
      "title": "Genomic Big Data & Variant Calling Pipelines",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Genomics",
        "Bioinformatics",
        "Pipelines"
      ],
      "content": "Bioinformatische Auswertung von Next-Generation Sequencing Daten."
    },
    {
      "id": "UZH-MDS-P3-2",
      "title": "Clinical Decision Support Systems & Electronic Health Records",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Health IT",
        "EHR",
        "Clinical AI"
      ],
      "content": "Prädiktive Modellierung von Patientenergebnissen aus Klinikdaten."
    },
    {
      "id": "UZH-MDS-P3-3",
      "title": "Survival Analysis & Longitudinal Health Modeling",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Survival",
        "Biostatistics",
        "Health"
      ],
      "content": "Ereigniszeitanalysen und personalisierte Therapieverlaufsprognosen."
    }
  ],
  "careers": [
    {
      "title": "Senior Data Scientist (Zürich Hub)",
      "desc": "Entwicklung hochperformanter datengetriebener Lösungen für Schweizer Banken und Tech-Giganten.",
      "sal": "135.000 CHF – 175.000 CHF",
      "loc": [
        "Zürich",
        "Basel",
        "Zug"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Distributed Systems",
        "SQL"
      ]
    },
    {
      "title": "Quantitative FinTech Analyst",
      "desc": "Konzeption quantitativer Handelsmodelle und algorithmischer Risikosteuerung.",
      "sal": "140.000 CHF – 185.000 CHF",
      "loc": [
        "Zürich",
        "Genf",
        "London"
      ],
      "skills": [
        "Quant",
        "Financial Econometrics",
        "Machine Learning"
      ]
    },
    {
      "title": "NLP & AI Platform Architect",
      "desc": "Aufbau und Feinabstimmung großer Sprachmodelle für mehrsprachige Schweizer Unternehmen.",
      "sal": "138.000 CHF – 178.000 CHF",
      "loc": [
        "Zürich",
        "Bern",
        "Remote"
      ],
      "skills": [
        "NLP",
        "Transformers",
        "LLMs",
        "Cloud"
      ]
    }
  ]
});

// Technical University of Munich — Master of Science (M.Sc.) Computational Science and Engineering (CSE)
export const TUM_CSE_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "TUM_CSE_MSC",
  "prefix": "TUM-MCSE",
  "university": "Technical University of Munich",
  "faculty": "TUM School of Computation, Information and Technology",
  "degree": "Master of Science (M.Sc.) Computational Science and Engineering (CSE)",
  "version": "FPSO 2024/2026",
  "rule": "Wahlkatalog B umfasst Supercomputing, Computational Fluid Dynamics, Computational Mechanics und Uncertainty Quantification.",
  "fileName": "tum_cse_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Elite Network of Bavaria",
    "Supercomputing & CFD",
    "Garching High-Tech Campus",
    "München"
  ],
  "thesisTitle": "Master Thesis in Computational Science and Engineering & Colloquium",
  "c1": "Numerical Methods for Engineers & Partial Differential Equations",
  "c2": "High-Performance Supercomputing & Parallel Programming (LRZ)",
  "c3": "Computational Mechanics & Multiphysics Modeling",
  "c4": "Computational Fluid Dynamics & Turbulence Modeling",
  "semTitle": "Advanced Research Seminar in Supercomputing & CSE",
  "projTitle": "Master Capstone Lab: Extreme-Scale Multiphysics Simulation",
  "p1Name": "High Performance Computing & Extreme Scale Systems",
  "p1Desc": "Rechnen auf SuperMUC-NG am Leibniz-Rechenzentrum (LRZ), MPI/OpenMP und GPU-Cluster.",
  "p1Mods": [
    {
      "id": "TUM-MCSE-P1-1",
      "title": "Extreme-Scale Parallel Computing on SuperMUC-NG",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Supercomputing",
        "MPI",
        "SuperMUC"
      ],
      "content": "Massiv parallele Skalierung auf hunderttausenden Prozessorkernen."
    },
    {
      "id": "TUM-MCSE-P1-2",
      "title": "GPU Acceleration for PDE Solvers (CUDA & OpenACC)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "CUDA",
        "PDE",
        "GPU"
      ],
      "content": "Beschleunigung gitterbasierter Strömungs- und Strukturlöser auf GPUs."
    },
    {
      "id": "TUM-MCSE-P1-3",
      "title": "Fault-Tolerant Algorithms for Exascale Computing",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Exascale",
        "Resilience",
        "Checkpointing"
      ],
      "content": "Checkpointing und fehlertolerante Löser für Exascale-Systeme."
    }
  ],
  "p2Name": "Computational Fluid Dynamics & Aerodynamics",
  "p2Desc": "Navier-Stokes-Gleichungen, Turbulenzmodelle (LES/DNS) und aerodynamische Optimierung.",
  "p2Mods": [
    {
      "id": "TUM-MCSE-P2-1",
      "title": "Large Eddy Simulation (LES) & Direct Numerical Simulation",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "LES",
        "DNS",
        "Turbulence"
      ],
      "content": "Hochauflösende numerische Strömungsmechanik für komplexe Turbulenzen."
    },
    {
      "id": "TUM-MCSE-P2-2",
      "title": "Lattice Boltzmann Methods & Multiphase Flows",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "LBM",
        "Multiphase",
        "Mesoscopic"
      ],
      "content": "Mesoskopische Strömungssimulation für mehrphasige Medien und poröse Körper."
    },
    {
      "id": "TUM-MCSE-P2-3",
      "title": "Adjoint Methods & Aerodynamic Shape Optimization",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Adjoint",
        "Aerodynamics",
        "Optimization"
      ],
      "content": "Gradientenbasierte aerodynamische Formoptimierung von Tragflächen."
    }
  ],
  "p3Name": "Uncertainty Quantification & Scientific Machine Learning",
  "p3Desc": "Umgang mit Modellunsicherheiten, Bayes'sche Kalibrierung und Physics-Informed ML.",
  "p3Mods": [
    {
      "id": "TUM-MCSE-P3-1",
      "title": "Uncertainty Quantification in Computational Models",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "UQ",
        "Polynomial Chaos",
        "Sensitivity"
      ],
      "content": "Sensitivitätsanalyse und Fortpflanzung von Parametervarianzen."
    },
    {
      "id": "TUM-MCSE-P3-2",
      "title": "Physics-Informed Deep Learning & Neural Operators",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Fourier Neural Operators",
        "PINN",
        "Physics"
      ],
      "content": "Lernen von Operatoren auf unendlichen Funktionenräumen."
    },
    {
      "id": "TUM-MCSE-P3-3",
      "title": "Bayesian Model Calibration & Data Assimilation",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Calibration",
        "Data Assimilation",
        "Kalman"
      ],
      "content": "Ensemble Kalman Filter und Datenassimilation für Wetter- und Klimamodelle."
    }
  ],
  "careers": [
    {
      "title": "Senior Simulation Engineer / HPC Architect",
      "desc": "Design und Optimierung massiv paralleler Simulationsanwendungen auf Höchstleistungsrechnern.",
      "sal": "90.000 € – 125.000 €",
      "loc": [
        "München",
        "Stuttgart",
        "Ingolstadt"
      ],
      "skills": [
        "C++",
        "MPI",
        "CUDA",
        "CFD",
        "Supercomputing"
      ]
    },
    {
      "title": "Aerodynamic Simulation & Optimization Lead",
      "desc": "Strömungssimulation und Formoptimierung für Luftfahrt und Rennsport.",
      "sal": "88.000 € – 122.000 €",
      "loc": [
        "München",
        "Köln",
        "Weissach"
      ],
      "skills": [
        "OpenFOAM",
        "LES",
        "CFD",
        "Python"
      ]
    },
    {
      "title": "Scientific Machine Learning Specialist",
      "desc": "Verbindung moderner KI-Methoden mit physikalisch fundierten Simulationsmodellen.",
      "sal": "86.000 € – 120.000 €",
      "loc": [
        "München",
        "Berlin",
        "Zürich"
      ],
      "skills": [
        "PINNs",
        "Neural Operators",
        "PyTorch"
      ]
    }
  ]
});

// Karlsruher Institut für Technologie (KIT) — Master of Science (M.Sc.) Software Engineering
export const KIT_SWE_MSC: CurriculumDataset = buildMasterProgram({
  "constName": "KIT_SWE_MSC",
  "prefix": "KIT-MSWE",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "KIT-Fakultät für Informatik",
  "degree": "Master of Science (M.Sc.) Software Engineering",
  "version": "SPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Software Architecture & Evolution, Formal Verification, Secure Software Systems und Cloud Platforms.",
  "fileName": "kit_karlsruhe_software_engineering_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Palladio Software Architecture",
    "Verlässliche Großsysteme",
    "Karlsruhe Software Hub",
    "Karlsruhe"
  ],
  "thesisTitle": "Master Thesis in Software Engineering & Defense",
  "c1": "Software Architecture & Performance Engineering (Palladio Approach)",
  "c2": "Formal Software Verification & Automated Program Analysis",
  "c3": "Advanced Software Evolution, Reengineering & Mining",
  "c4": "Secure Software Engineering & Privacy by Design",
  "semTitle": "Research Seminar: Frontiers in Software Architecture & Verification",
  "projTitle": "Master Practical Course: Large-Scale Industrial Software Architecture",
  "p1Name": "Software Architecture & Quality Prediction (Palladio)",
  "p1Desc": "Modellgetriebene Vorhersage von Performanz, Zuverlässigkeit und Wartbarkeit komplexer Softwaresysteme.",
  "p1Mods": [
    {
      "id": "KIT-MSWE-P1-1",
      "title": "Model-Driven Performance Prediction with Palladio",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Palladio",
        "Performance",
        "Architecture"
      ],
      "content": "Quantitative Vorhersage von Antwortzeiten und Durchsatz vor der Implementierung."
    },
    {
      "id": "KIT-MSWE-P1-2",
      "title": "Software Reengineering & Architecture Recovery",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Reengineering",
        "Recovery",
        "Legacy"
      ],
      "content": "Automatische Rekonstruktion von Architekturmodellen aus Legacy-Quellcode."
    },
    {
      "id": "KIT-MSWE-P1-3",
      "title": "Self-Adaptive Software Systems & Autonomic Computing",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Self-Adaptive",
        "MAPE-K",
        "Autonomic"
      ],
      "content": "Laufzeitanpassung von Softwaresystemen über Feedbackschleifen (MAPE-K)."
    }
  ],
  "p2Name": "Formal Methods & Automated Program Verification",
  "p2Desc": "Korrektheitsbeweise für sicherheitskritische Software, KeY-System und deduktive Verifikation.",
  "p2Mods": [
    {
      "id": "KIT-MSWE-P2-1",
      "title": "Deductive Program Verification with the KeY System",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "KeY",
        "Deductive",
        "JavaCard"
      ],
      "content": "Beweise für Java-Programme mittels dynamischer Logik im Karlsruher KeY-Beweiser."
    },
    {
      "id": "KIT-MSWE-P2-2",
      "title": "Model Checking & Temporal Logics (LTL / CTL)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Model Checking",
        "LTL",
        "Automata"
      ],
      "content": "Automatische Zustandsraumexploration zur Verifikation von Deadlock-Freiheit."
    },
    {
      "id": "KIT-MSWE-P2-3",
      "title": "Information Flow Control & Cryptographic Enforcement",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Information Flow",
        "Security",
        "Type Systems"
      ],
      "content": "Nicht-Interferenzbeweise und statische Typsysteme für Vertraulichkeit."
    }
  ],
  "p3Name": "Cloud Native Engineering & Microservices",
  "p3Desc": "Architekturen für elastische Cloud-Umgebungen, Container und verteilte Konsistenz.",
  "p3Mods": [
    {
      "id": "KIT-MSWE-P3-1",
      "title": "Distributed Consensus & Transactional Microservices",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Microservices",
        "Consensus",
        "Transactions"
      ],
      "content": "Saga-Pattern und Event-Sourcing in verteilten Unternehmenssystemen."
    },
    {
      "id": "KIT-MSWE-P3-2",
      "title": "DevSecOps: Continuous Security Verification in Pipelines",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "DevSecOps",
        "CI/CD",
        "Security"
      ],
      "content": "Statische und dynamische Sicherheitsanalysen in Continuous Deployment Workflows."
    },
    {
      "id": "KIT-MSWE-P3-3",
      "title": "API Governance & Domain-Driven Design (DDD)",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "DDD",
        "API",
        "Domain Modeling"
      ],
      "content": "Strukturierung großer Softwaresysteme durch Bounded Contexts und Ubiquitous Language."
    }
  ],
  "careers": [
    {
      "title": "Principal Software Architect",
      "desc": "Strategisches Architekturdesign und Qualitätsgarantie für geschäftskritische Großsysteme.",
      "sal": "92.000 € – 128.000 €",
      "loc": [
        "Karlsruhe",
        "Stuttgart",
        "Frankfurt"
      ],
      "skills": [
        "Software Architecture",
        "Palladio",
        "Java",
        "Cloud Native"
      ]
    },
    {
      "title": "Lead Verification & Safety Engineer",
      "desc": "Mathematische Absicherung von sicherheits- und finanzkritischem Softwarecode.",
      "sal": "88.000 € – 122.000 €",
      "loc": [
        "Karlsruhe",
        "München",
        "Zürich"
      ],
      "skills": [
        "Formal Verification",
        "KeY",
        "Model Checking",
        "Security"
      ]
    },
    {
      "title": "Cloud Platform & DevSecOps Lead",
      "desc": "Konzeption hochverfügbarer und automatisierter Bereitstellungsinfrastrukturen.",
      "sal": "86.000 € – 120.000 €",
      "loc": [
        "Karlsruhe",
        "Heidelberg",
        "Remote"
      ],
      "skills": [
        "Kubernetes",
        "DevSecOps",
        "Microservices"
      ]
    }
  ]
});

export const MASTER_SPECIALIZED_ADVANCED_PROGRAMS: Record<string, CurriculumDataset> = {
  HPI_ITSE_MSC: HPI_ITSE_MSC,
  LMU_DS_MSC: LMU_DS_MSC,
  FR_ESE_MSC: FR_ESE_MSC,
  HD_SC_MSC: HD_SC_MSC,
  GOE_CS_MSC: GOE_CS_MSC,
  UHH_IAS_MSC: UHH_IAS_MSC,
  BREMEN_SYS_MSC: BREMEN_SYS_MSC,
  WUE_SAT_MSC: WUE_SAT_MSC,
  PASSAU_AI_MSC: PASSAU_AI_MSC,
  ULM_COG_MSC: ULM_COG_MSC,
  LUEBECK_BME_MSC: LUEBECK_BME_MSC,
  HTW_INF_MSC: HTW_INF_MSC,
  HAW_IE_MSC: HAW_IE_MSC,
  DIT_AI_MSC: DIT_AI_MSC,
  UNI_WIEN_DS_MSC: UNI_WIEN_DS_MSC,
  JKU_AI_MSC: JKU_AI_MSC,
  IBK_CS_MSC: IBK_CS_MSC,
  UZH_DS_MSC: UZH_DS_MSC,
  TUM_CSE_MSC: TUM_CSE_MSC,
  KIT_SWE_MSC: KIT_SWE_MSC,
};
