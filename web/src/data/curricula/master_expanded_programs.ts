import {
  CurriculumDataset,
  Profile,
  CareerTarget,
} from "@/types/curriculum";
import {
  CompactModuleSpec,
  buildVerifiedDataset,
} from "@/data/curricula/programFactory";

interface MasterProgramConfig {
  constName?: string;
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
  core1: { id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; credits: number; content: string; tags: string[] };
  core2: { id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; credits: number; content: string; tags: string[] };
  core3: { id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; credits: number; content: string; tags: string[] };
  core4: { id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; credits: number; content: string; tags: string[] };
  seminar: { id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; credits: number; content: string; tags: string[] };
  labProject: { id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; credits: number; content: string; tags: string[] };
  profiles: {
    p1Name: string;
    p1Desc: string;
    p1Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; credits: number; content: string; tags: string[] }>;
    p2Name: string;
    p2Desc: string;
    p2Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; credits: number; content: string; tags: string[] }>;
    p3Name: string;
    p3Desc: string;
    p3Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; credits: number; content: string; tags: string[] }>;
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

function buildMscProgram(cfg: MasterProgramConfig): CurriculumDataset {
  const { prefix } = cfg;

  const mandatory: CompactModuleSpec[] = [
    {
      id: cfg.core1.id,
      title: cfg.core1.title,
      credits: cfg.core1.credits,
      turnus: cfg.core1.turnus,
      sem: cfg.core1.sem,
      content: cfg.core1.content,
      competencies: "Fortgeschrittene theoretische und methodische Beherrschung des Kerngebiets auf Master-Niveau.",
      tags: cfg.core1.tags,
    },
    {
      id: cfg.core2.id,
      title: cfg.core2.title,
      credits: cfg.core2.credits,
      turnus: cfg.core2.turnus,
      sem: cfg.core2.sem,
      content: cfg.core2.content,
      competencies: "Komplexe Systemmodellierung und formale Analyse.",
      tags: cfg.core2.tags,
    },
    {
      id: cfg.core3.id,
      title: cfg.core3.title,
      credits: cfg.core3.credits,
      turnus: cfg.core3.turnus,
      sem: cfg.core3.sem,
      rec: [cfg.core1.id],
      content: cfg.core3.content,
      competencies: "Forschungsorientierte Vertiefung und algorithmische Optimierung.",
      tags: cfg.core3.tags,
    },
    {
      id: cfg.core4.id,
      title: cfg.core4.title,
      credits: cfg.core4.credits,
      turnus: cfg.core4.turnus,
      sem: cfg.core4.sem,
      content: cfg.core4.content,
      competencies: "Interdisziplinäre Problemlösungskompetenz und Validierung.",
      tags: cfg.core4.tags,
    },
    {
      id: cfg.seminar.id,
      title: cfg.seminar.title,
      credits: cfg.seminar.credits,
      turnus: cfg.seminar.turnus,
      sem: cfg.seminar.sem,
      format: "Master-Seminar",
      examType: "Seminararbeit & Vortrag",
      examDetails: "Wissenschaftliche Ausarbeitung (15–20 Seiten) und 30 Min. Disputation",
      content: cfg.seminar.content,
      competencies: "Kritisches Literaturstudium, wissenschaftliche Präsentation und Peer-Review.",
      tags: cfg.seminar.tags,
    },
    {
      id: cfg.labProject.id,
      title: cfg.labProject.title,
      credits: cfg.labProject.credits,
      turnus: cfg.labProject.turnus,
      sem: cfg.labProject.sem,
      format: "Forschungsprojekt / Praktikum",
      examType: "Projektbericht & Kolloquium",
      examDetails: "Praktische Projektarbeit mit Dokumentation und mündlicher Präsentation",
      content: cfg.labProject.content,
      competencies: "Selbstständiges wissenschaftliches Arbeiten im Team an aktuellen Forschungsproblemen.",
      tags: cfg.labProject.tags,
    },
    {
      id: `${prefix}-THESIS`,
      title: cfg.thesisTitle,
      credits: 30,
      turnus: "WiSe+SoSe",
      sem: 4,
      rec: [cfg.core1.id, cfg.core3.id],
      format: "Abschlussarbeit",
      examType: "Masterarbeit / Thesis",
      examDetails: "Wissenschaftliche Masterarbeit (6 Monate) mit Abschlusskolloquium",
      content: "Selbstständige Bearbeitung einer forschungsorientierten Aufgabenstellung nach wissenschaftlichen Methoden.",
      competencies: "Fähigkeit zur eigenständigen Lösung komplexer wissenschaftlicher Fragestellungen und Publikation der Ergebnisse.",
      tags: ["Master Thesis", "Research", "Colloquium"],
    },
  ];

  const makeElectives = (
    mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; credits: number; content: string; tags: string[] }>,
    catName: string
  ): CompactModuleSpec[] => {
    return mods.map((m) => ({
      id: m.id,
      title: m.title,
      credits: m.credits,
      turnus: m.turnus,
      sem: m.sem,
      verwendbarkeit: { [catName]: "Wahlpflicht" },
      content: m.content,
      competencies: `Fortgeschrittene Spezialkompetenz im Modul ${m.title} für Master-Absolventen.`,
      tags: m.tags,
    }));
  };

  const { p1Name, p1Desc, p1Mods, p2Name, p2Desc, p2Mods, p3Name, p3Desc, p3Mods } = cfg.profiles;

  const crossElectives: CompactModuleSpec[] = [
    {
      id: `${prefix}-CROSS1`,
      title: "Advanced Research Topics & Interdisciplinary Studies",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 2,
      verwendbarkeit: { "Interdisziplinäre Wahl": "Wahlpflicht" },
      content: "Aktuelle Themen aus Spitzenforschung, Technologietransfer, Patentwesen und Forschungsethik.",
      competencies: "Verständnis technologischer Querschnittsthemen und wissenschaftlicher Ethik.",
      tags: ["Research", "Interdisciplinary", "Ethics", "Innovation"],
    },
    {
      id: `${prefix}-CROSS2`,
      title: "Scientific Leadership, Project Management & Entrepreneurship",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 3,
      verwendbarkeit: { "Interdisziplinäre Wahl": "Wahlpflicht" },
      content: "Wissenschaftsmanagement, Akquise von Drittmitteln, Ausgründungen (Spin-offs) und agile Teamführung.",
      competencies: "Führungskompetenz, Technologiemanagement und Vorbereitung auf Leitungspositionen.",
      tags: ["Leadership", "Management", "Entrepreneurship", "Spin-off"],
    },
  ];

  const electives: CompactModuleSpec[] = [
    ...makeElectives(p1Mods, p1Name),
    ...makeElectives(p2Mods, p2Name),
    ...makeElectives(p3Mods, p3Name),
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
        description: p1Desc,
        requirements: { Pflicht: 66, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p1Mods.slice(0, 2).map((m) => m.id),
      },
      [p2Name]: {
        description: p2Desc,
        requirements: { Pflicht: 66, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p2Mods.slice(0, 2).map((m) => m.id),
      },
      [p3Name]: {
        description: p3Desc,
        requirements: { Pflicht: 66, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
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
      top_certifications: ["PhD Track / Fast-Track Research", "Lead Architect", "PMP / Agile Lead"],
      priority_modules: c.prioIds,
      recommended_profiles: [idx === 0 ? p1Name : idx === 1 ? p2Name : p3Name],
    })),
    fileName: cfg.fileName,
    modelUsed: cfg.modelUsed,
    highlights: cfg.highlights,
  });
}

// 1. Technical University of Munich — Master of Science (M.Sc.) Data Engineering and Analytics (120 ECTS)
export const TUM_DATA_MSC: CurriculumDataset = buildMscProgram({
  "constName": "TUM_DATA_MSC",
  "prefix": "TUM-MDATA",
  "university": "Technical University of Munich",
  "faculty": "TUM School of Computation, Information and Technology",
  "degree": "Master of Science (M.Sc.) Data Engineering and Analytics",
  "version": "FPSO 2024/2026",
  "rule": "Wahlkatalog B umfasst fortgeschrittene Wahlmodule aus High Performance Computing, Deep Learning und verteilter Datenverarbeitung.",
  "fileName": "tum_msc_data_engineering_analytics_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Big Data Engineering",
    "Cloud Infrastructure",
    "High-Performance Analytics",
    "TUM Garching"
  ],
  "thesisTitle": "Master Thesis in Data Engineering and Analytics",
  "core1": {
    "id": "TUM-MDATA-C1",
    "title": "Query Processing and Database Architecture",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "Interne Architektur moderner Datenbanksysteme, Query-Optimierung, Speicher-Engines, In-Memory-Verarbeitung.",
    "tags": [
      "Databases",
      "Query Engine",
      "C++",
      "Architecture"
    ]
  },
  "core2": {
    "id": "TUM-MDATA-C2",
    "title": "Distributed and Scalable Systems",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Verteilte Algorithmen, Konsensus-Protokolle (Raft/Paxos), MapReduce, Apache Spark, Skalierbarkeit.",
    "tags": [
      "Distributed Systems",
      "Cloud",
      "Spark",
      "Scalability"
    ]
  },
  "core3": {
    "id": "TUM-MDATA-C3",
    "title": "Machine Learning for Big Data",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Großskaliges maschinelles Lernen, stochastische Optimierung, Distributed Deep Learning und Data Pipelines.",
    "tags": [
      "Machine Learning",
      "Big Data",
      "Optimization",
      "Python"
    ]
  },
  "core4": {
    "id": "TUM-MDATA-C4",
    "title": "Data Visualization & Exploratory Analytics",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Visuelle Analyse hochdimensionaler Daten, interaktive Dashboards, Wahrnehmungspsychologie, D3.js.",
    "tags": [
      "Visualization",
      "Analytics",
      "Dashboards",
      "UX"
    ]
  },
  "seminar": {
    "id": "TUM-MDATA-SEM",
    "title": "Advanced Seminar in Data Engineering",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Aktuelle Forschungsergebnisse zu Vektordatenbanken, Data Lakehouses und LLM Data Infra.",
    "tags": [
      "Seminar",
      "Research",
      "Data Systems"
    ]
  },
  "labProject": {
    "id": "TUM-MDATA-PRJ",
    "title": "Practical Course: Big Data Engineering Lab",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Entwicklung einer hochperformanten End-to-End Datenpipeline auf Kubernetes mit Real-World-Streamingdaten.",
    "tags": [
      "Lab Project",
      "Kubernetes",
      "Kafka",
      "Data Pipeline"
    ]
  },
  "profiles": {
    "p1Name": "Data Engineering & Distributed Systems",
    "p1Desc": "Fokus auf skalierbare Datenarchitekturen, Vektordatenbanken, Cloud-Infrastruktur und Hochleistungs-Streaming.",
    "p1Mods": [
      {
        "id": "TUM-MDATA-P1-1",
        "title": "Stream Processing & Real-time Analytics",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Apache Flink, Kafka Streams, Windowing-Konzepte und Event-Time-Processing.",
        "tags": [
          "Streaming",
          "Flink",
          "Kafka"
        ]
      },
      {
        "id": "TUM-MDATA-P1-2",
        "title": "Cloud-Native Infrastructure & Kubernetes",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Container-Orchestrierung, Microservices-Architekturen, Helm und Cloud Storage Abstraktionen.",
        "tags": [
          "Cloud",
          "Kubernetes",
          "DevOps"
        ]
      },
      {
        "id": "TUM-MDATA-P1-3",
        "title": "High-Performance Vector Databases",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Vektor-Indizierung (HNSW, IVF-PQ), Retrieval Augmented Generation (RAG) Infrastruktur.",
        "tags": [
          "Vector DB",
          "RAG",
          "Indexing"
        ]
      }
    ],
    "p2Name": "Machine Learning & Advanced Analytics",
    "p2Desc": "Spezialisierung auf Deep Learning, probabilistische Datenmodelle und angewandte KI-Systeme.",
    "p2Mods": [
      {
        "id": "TUM-MDATA-P2-1",
        "title": "Deep Learning Foundations & Architectures",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Transformers, Diffusion Models, Backpropagation, PyTorch und GPU-Parallelisierung.",
        "tags": [
          "Deep Learning",
          "PyTorch",
          "Transformers"
        ]
      },
      {
        "id": "TUM-MDATA-P2-2",
        "title": "Probabilistic Graphical Models",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Bayessche Netze, Markov Random Fields, Inferenz-Algorithmen und MCMC-Methoden.",
        "tags": [
          "Probabilistic",
          "Bayes",
          "Inference"
        ]
      },
      {
        "id": "TUM-MDATA-P2-3",
        "title": "Natural Language Processing at Scale",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Large Language Models, Tokenisierung, Fine-Tuning und semantische Suche.",
        "tags": [
          "NLP",
          "LLM",
          "Information Retrieval"
        ]
      }
    ],
    "p3Name": "Data Security & Governance",
    "p3Desc": "Schwerpunkt auf Datenschutz (GDPR), kryptographischen Protokollen, Differential Privacy und Auditierbarkeit.",
    "p3Mods": [
      {
        "id": "TUM-MDATA-P3-1",
        "title": "Privacy-Preserving Data Mining",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Differential Privacy, k-Anonymity, Homomorphe Verschlüsselung und sichere Aggregation.",
        "tags": [
          "Privacy",
          "Cryptography",
          "Security"
        ]
      },
      {
        "id": "TUM-MDATA-P3-2",
        "title": "Data Governance & Compliance Frameworks",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Metadaten-Katalogisierung, Data Lineage, Data Mesh Architekturen und regulatorische Anforderungen.",
        "tags": [
          "Governance",
          "Lineage",
          "Compliance"
        ]
      },
      {
        "id": "TUM-MDATA-P3-3",
        "title": "Secure Multi-Party Computation",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Sichere föderierte Datenverarbeitung ohne Preisgabe der Rohdaten für Finanz- und Medizindaten.",
        "tags": [
          "SMPC",
          "Federated Learning",
          "Trust"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "TUM-MDATA-CAR1",
      "title": "Lead Data Engineer / Big Data Architect",
      "description": "Design und Realisierung globaler Dateninfrastrukturen, Lakehouse-Systeme und Echtzeit-Streaming.",
      "salary": "75.000 € - 105.000 €",
      "locations": [
        "München",
        "Zürich",
        "Berlin",
        "Remote"
      ],
      "skills": [
        "Apache Spark",
        "Kubernetes",
        "Kafka",
        "Data Lakehouse"
      ],
      "prioIds": [
        "TUM-MDATA-C1",
        "TUM-MDATA-C2",
        "TUM-MDATA-P1-1"
      ]
    },
    {
      "id": "TUM-MDATA-CAR2",
      "title": "Senior Machine Learning Engineer",
      "description": "Entwicklung und Skalierung von produktiven Machine Learning Modellen und LLM-Pipelines.",
      "salary": "78.000 € - 110.000 €",
      "locations": [
        "München",
        "Frankfurt",
        "Berlin"
      ],
      "skills": [
        "PyTorch",
        "MLOps",
        "Transformers",
        "Distributed Training"
      ],
      "prioIds": [
        "TUM-MDATA-C3",
        "TUM-MDATA-P2-1",
        "TUM-MDATA-P2-3"
      ]
    },
    {
      "id": "TUM-MDATA-CAR3",
      "title": "Data Governance & Privacy Architect",
      "description": "Absicherung kritischer Unternehmensdaten, Differential Privacy und Einhaltung regulatorischer Standards.",
      "salary": "72.000 € - 98.000 €",
      "locations": [
        "München",
        "Stuttgart",
        "Frankfurt"
      ],
      "skills": [
        "Privacy Engineering",
        "Data Lineage",
        "Compliance",
        "Security"
      ],
      "prioIds": [
        "TUM-MDATA-P3-1",
        "TUM-MDATA-P3-2"
      ]
    }
  ]
});

// 2. Technical University of Munich — Master of Science (M.Sc.) Robotics, Cognition, Intelligence (120 ECTS)
export const TUM_ROB_MSC: CurriculumDataset = buildMscProgram({
  "constName": "TUM_ROB_MSC",
  "prefix": "TUM-MROB",
  "university": "Technical University of Munich",
  "faculty": "TUM School of Computation, Information and Technology",
  "degree": "Master of Science (M.Sc.) Robotics, Cognition, Intelligence",
  "version": "FPSO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in mechatronischer Aktorik, Reinforcement Learning und medizinischer Robotik.",
  "fileName": "tum_msc_robotics_cognition_intelligence_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Autonome Roboter",
    "Computer Vision",
    "Kognitive Systeme",
    "KI & Robotik"
  ],
  "thesisTitle": "Master Thesis in Robotics, Cognition, Intelligence",
  "core1": {
    "id": "TUM-MROB-C1",
    "title": "Foundations of Autonomous Robotics",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "Kinematik, Dynamik, Zustandsschätzung, SLAM (Simultaneous Localization and Mapping), ROS 2.",
    "tags": [
      "Robotics",
      "SLAM",
      "ROS 2",
      "Kinematics"
    ]
  },
  "core2": {
    "id": "TUM-MROB-C2",
    "title": "Computer Vision & Visual Perception",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Epipolargeometrie, 3D-Rekonstruktion, Objekterkennung, Punktwolkenverarbeitung (Open3D).",
    "tags": [
      "Computer Vision",
      "3D Vision",
      "Perception"
    ]
  },
  "core3": {
    "id": "TUM-MROB-C3",
    "title": "Cognitive Systems & Reinforcement Learning",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Markov Decision Processes, Policy Gradients, Actor-Critic, kognitive Architekturen.",
    "tags": [
      "Reinforcement Learning",
      "Cognitive AI",
      "Policy Gradient"
    ]
  },
  "core4": {
    "id": "TUM-MROB-C4",
    "title": "Control Systems for Robotic Manipulators",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Impedanzregelung, Kraftregelung, Trajektorienoptimierung und adaptive Regelung.",
    "tags": [
      "Control Theory",
      "Manipulation",
      "Trajectory"
    ]
  },
  "seminar": {
    "id": "TUM-MROB-SEM",
    "title": "Advanced Seminar in Intelligent Robotics",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Wissenschaftliche Diskussion über Foundation Models für Robotik und humanoide Systeme.",
    "tags": [
      "Seminar",
      "Robotics Research",
      "Humanoids"
    ]
  },
  "labProject": {
    "id": "TUM-MROB-PRJ",
    "title": "Practical Course: Autonomous Robot Systems",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Praktische Umsetzung eines autonomen Navigations- und Manipulationssystems auf echter Hardware.",
    "tags": [
      "Hardware Lab",
      "ROS 2",
      "Mobile Manipulation"
    ]
  },
  "profiles": {
    "p1Name": "Autonomous Vehicles & Mobile Robotics",
    "p1Desc": "Fokus auf autonome Fahrzeuge, LiDAR-Fusion, Pfadplanung und Verhaltensentscheidung.",
    "p1Mods": [
      {
        "id": "TUM-MROB-P1-1",
        "title": "Multi-Sensor Fusion & LiDAR Processing",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Extended Kalman Filter, Partikelfilter, LiDAR-Kamera-Fusion für sichere Navigation.",
        "tags": [
          "Sensor Fusion",
          "LiDAR",
          "EKF"
        ]
      },
      {
        "id": "TUM-MROB-P1-2",
        "title": "Motion Planning & Decision Making",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Sampling-basierte Planer (RRT*, PRM), modellprädiktive Regelung (MPC) im Straßenverkehr.",
        "tags": [
          "Planning",
          "MPC",
          "RRT*"
        ]
      },
      {
        "id": "TUM-MROB-P1-3",
        "title": "Autonomous Driving Systems Architecture",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Safety-kritische Software, ISO 26262, AUTOSAR Adaptive und Fail-Operational-Systeme.",
        "tags": [
          "Safety",
          "Automotive",
          "AUTOSAR"
        ]
      }
    ],
    "p2Name": "Deep Learning for Vision & Perception",
    "p2Desc": "Spezialisierung auf neuronale 3D-Repräsentationen, NeRF, Gaußsche Splatting und Vision-Language-Modelle.",
    "p2Mods": [
      {
        "id": "TUM-MROB-P2-1",
        "title": "Neural Rendering & 3D Scene Understanding",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Neural Radiance Fields (NeRF), 3D Gaussian Splatting, semantische Segmentierung.",
        "tags": [
          "NeRF",
          "3D Gaussian",
          "Scene Understanding"
        ]
      },
      {
        "id": "TUM-MROB-P2-2",
        "title": "Vision-Language Models & Embodied AI",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "VLM, CLIP, Grounded Language in Action, Robotersteuerung per Sprachbefehl.",
        "tags": [
          "VLM",
          "Embodied AI",
          "CLIP"
        ]
      },
      {
        "id": "TUM-MROB-P2-3",
        "title": "Real-time Edge Vision on GPUs",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "TensorRT, Quantisierung, Latenzoptimierung auf NVIDIA Jetson und Embedded AI.",
        "tags": [
          "Edge AI",
          "TensorRT",
          "Jetson"
        ]
      }
    ],
    "p3Name": "Biorobotics & Medical Robotics",
    "p3Desc": "Entwicklung von chirurgischen Robotern, Exoskeletten und Mensch-Roboter-Kollaborationssystemen.",
    "p3Mods": [
      {
        "id": "TUM-MROB-P3-1",
        "title": "Surgical Robotics & Haptic Interfaces",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Minimalinvasive Chirurgie, Haptisches Feedback, Teleoperation und Kalibrierung.",
        "tags": [
          "Medical Robotics",
          "Haptics",
          "Surgery"
        ]
      },
      {
        "id": "TUM-MROB-P3-2",
        "title": "Exoskeletons & Biomechanical Modeling",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Biomechanik des menschlichen Körpers, Aktive Orthesen, myoelektrische Ansteuerung.",
        "tags": [
          "Exoskeletons",
          "Biomechanics",
          "EMG"
        ]
      },
      {
        "id": "TUM-MROB-P3-3",
        "title": "Human-Robot Interaction & Safety",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Sichere Kollaboration (ISO/TS 15066), Absichtserkennung und ergonomische Arbeitsplätze.",
        "tags": [
          "HRI",
          "Safety",
          "Cobots"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "TUM-MROB-CAR1",
      "title": "Robotics Software Architect (ROS 2 / C++)",
      "description": "Design und Realisierung autonomer Robotikplattformen für Industrie, Intralogistik und Raumfahrt.",
      "salary": "76.000 € - 108.000 €",
      "locations": [
        "München",
        "Stuttgart",
        "Zürich"
      ],
      "skills": [
        "ROS 2",
        "C++20",
        "SLAM",
        "Navigation"
      ],
      "prioIds": [
        "TUM-MROB-C1",
        "TUM-MROB-P1-2"
      ]
    },
    {
      "id": "TUM-MROB-CAR2",
      "title": "Autonomous Driving Systems Engineer",
      "description": "Entwicklung von Wahrnehmungs- und Steuerungsalgorithmen für Level 3/4 Fahrsysteme.",
      "salary": "80.000 € - 115.000 €",
      "locations": [
        "München",
        "Ingolstadt",
        "Stuttgart"
      ],
      "skills": [
        "Sensor Fusion",
        "Computer Vision",
        "LiDAR",
        "Safety"
      ],
      "prioIds": [
        "TUM-MROB-C2",
        "TUM-MROB-P1-1",
        "TUM-MROB-P1-3"
      ]
    },
    {
      "id": "TUM-MROB-CAR3",
      "title": "Embodied AI & Robot Learning Researcher",
      "description": "Forschung an KI-Modellen für Roboter-Manipulation und multimodale Interaktion.",
      "salary": "75.000 € - 105.000 €",
      "locations": [
        "München",
        "Berlin",
        "Zürich"
      ],
      "skills": [
        "Reinforcement Learning",
        "PyTorch",
        "Embodied AI"
      ],
      "prioIds": [
        "TUM-MROB-C3",
        "TUM-MROB-P2-2"
      ]
    }
  ]
});

// 3. RWTH Aachen University — Master of Science (M.Sc.) Data Science (120 ECTS)
export const RWTH_DS_MSC: CurriculumDataset = buildMscProgram({
  "constName": "RWTH_DS_MSC",
  "prefix": "RWTH-MDS",
  "university": "RWTH Aachen University",
  "faculty": "Fakultät für Mathematik, Informatik und Naturwissenschaften",
  "degree": "Master of Science (M.Sc.) Data Science",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst interdisziplinäre Module aus Hochleistungsrechnen, mathematischer Optimierung und computationaler Biologie.",
  "fileName": "rwth_msc_data_science_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Advanced Data Science",
    "Statistical Learning",
    "Scalable Big Data Systems",
    "RWTH IT Center"
  ],
  "thesisTitle": "Master Thesis in Data Science",
  "core1": {
    "id": "RWTH-MDS-C1",
    "title": "Mathematical Foundations of Data Science",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "Konvexe Optimierung, Funktionalanalysis, hochdimensionale Statistik, Konzentrationsungleichungen.",
    "tags": [
      "Mathematics",
      "Convex Optimization",
      "Statistics"
    ]
  },
  "core2": {
    "id": "RWTH-MDS-C2",
    "title": "Advanced Machine Learning & Statistical Inference",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Nichtparametrische Statistik, Hypothesentests, Kernel-Methoden, Bayes-Inferenz.",
    "tags": [
      "Machine Learning",
      "Inference",
      "Kernel Methods"
    ]
  },
  "core3": {
    "id": "RWTH-MDS-C3",
    "title": "Scalable Data Analytics & Cloud Computing",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Parallele Datenverarbeitung, Spark, MPI, GPU-beschleunigte Datenanalyse im RWTH Cluster.",
    "tags": [
      "HPC",
      "Spark",
      "MPI",
      "GPU"
    ]
  },
  "core4": {
    "id": "RWTH-MDS-C4",
    "title": "Deep Learning & Neural Representations",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Generative Modelle (VAEs, GANs, Diffusionsmodelle), Transformer, Self-Supervised Learning.",
    "tags": [
      "Deep Learning",
      "Generative AI",
      "PyTorch"
    ]
  },
  "seminar": {
    "id": "RWTH-MDS-SEM",
    "title": "Research Seminar Data Science",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Seminar über Durchbrüche in Machine Learning Theorie und algorithmischer Fairness.",
    "tags": [
      "Seminar",
      "Research",
      "Fairness"
    ]
  },
  "labProject": {
    "id": "RWTH-MDS-PRJ",
    "title": "Data Science Practical Lab",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Lösung eines datengetriebenen industriellen Problems im HPC-Rechencluster der RWTH.",
    "tags": [
      "HPC Lab",
      "Python",
      "Industry Project"
    ]
  },
  "profiles": {
    "p1Name": "Theoretical Machine Learning & Optimization",
    "p1Desc": "Fokus auf algorithmische Konvergenzgarantien, Lerntheorie und nichtkonvexe Optimierung.",
    "p1Mods": [
      {
        "id": "RWTH-MDS-P1-1",
        "title": "Statistical Learning Theory",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "VC-Dimension, Rademacher-Komplexität, Generalisierungsschranken für tiefe Netze.",
        "tags": [
          "Learning Theory",
          "Generalization",
          "Math"
        ]
      },
      {
        "id": "RWTH-MDS-P1-2",
        "title": "Non-Convex Optimization & Dynamics",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Stochastischer Gradientenabstieg in Nichtkonvexität, Sattelpunkte, adaptive Lernraten.",
        "tags": [
          "Optimization",
          "SGD",
          "Dynamics"
        ]
      },
      {
        "id": "RWTH-MDS-P1-3",
        "title": "Information Theory & High-Dimensional Probability",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Entropie, Raten-Verzerrungs-Theorie, Sub-Gauss-Zufallsvariablen und Matrix-Ungleichungen.",
        "tags": [
          "Information Theory",
          "Probability"
        ]
      }
    ],
    "p2Name": "Data Engineering & Scalable Systems",
    "p2Desc": "Architekturen für extrem große Datenmengen, Echtzeitanalytik und verteilte Datenbanken.",
    "p2Mods": [
      {
        "id": "RWTH-MDS-P2-1",
        "title": "Database Systems Architecture for Analytics",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Spaltenorientierte Speicher (Column Stores), Vektorisierung, Parquet und DuckDB Internals.",
        "tags": [
          "Databases",
          "OLAP",
          "ColumnStore"
        ]
      },
      {
        "id": "RWTH-MDS-P2-2",
        "title": "Distributed Stream Processing at Scale",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Echtzeit-Verarbeitung von Petabyte-Datenströmen mit Kafka und Flink.",
        "tags": [
          "Streaming",
          "Kafka",
          "Flink"
        ]
      },
      {
        "id": "RWTH-MDS-P2-3",
        "title": "Edge Computing & Efficient Inference",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Modellkompression, Pruning, Quantisierung und Inferenz auf Ressourcenschwachen Geräten.",
        "tags": [
          "Edge",
          "Quantization",
          "Efficiency"
        ]
      }
    ],
    "p3Name": "Applied Data Science in Engineering",
    "p3Desc": "Nutzung von Data Science in Produktion, Fahrzeugtechnik, Medizin und Werkstoffwissenschaften.",
    "p3Mods": [
      {
        "id": "RWTH-MDS-P3-1",
        "title": "Industrial Predictive Maintenance",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Zeitreihenanalyse von Sensordaten, Anomalieerkennung in Fertigungslinien.",
        "tags": [
          "Predictive Maintenance",
          "TimeSeries",
          "IoT"
        ]
      },
      {
        "id": "RWTH-MDS-P3-2",
        "title": "Physics-Informed Neural Networks (PINN)",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Kombination partieller Differentialgleichungen mit neuronalen Netzen für Strömungsmechanik.",
        "tags": [
          "PINN",
          "Physics AI",
          "CFD"
        ]
      },
      {
        "id": "RWTH-MDS-P3-3",
        "title": "Bioinformatics & Health Data Analytics",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Genom-Sequenzanalyse, elektronische Patientenakten und multimodale biomedizinische KI.",
        "tags": [
          "Bioinformatics",
          "Health AI",
          "Genomics"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "RWTH-MDS-CAR1",
      "title": "Principal Data Scientist",
      "description": "Entwicklung hochkomplexer Algorithmen für Vorhersagemodelle und statistische Optimierung.",
      "salary": "74.000 € - 105.000 €",
      "locations": [
        "Aachen",
        "Köln",
        "Düsseldorf",
        "Frankfurt"
      ],
      "skills": [
        "Python",
        "Statistics",
        "Machine Learning",
        "Optimization"
      ],
      "prioIds": [
        "RWTH-MDS-C1",
        "RWTH-MDS-C2",
        "RWTH-MDS-P1-2"
      ]
    },
    {
      "id": "RWTH-MDS-CAR2",
      "title": "Big Data & AI Platform Engineer",
      "description": "Aufbau und Wartung skalierbarer Cloud- und On-Premise-Cluster für Machine Learning Workloads.",
      "salary": "75.000 € - 102.000 €",
      "locations": [
        "Köln",
        "Bonn",
        "Aachen"
      ],
      "skills": [
        "Spark",
        "HPC",
        "Kubernetes",
        "Data Pipelines"
      ],
      "prioIds": [
        "RWTH-MDS-C3",
        "RWTH-MDS-P2-2"
      ]
    },
    {
      "id": "RWTH-MDS-CAR3",
      "title": "AI Research Scientist",
      "description": "Forschung an neuen neuronalen Architekturen und fundamentalen Lernprinzipien in Forschung oder Industrie.",
      "salary": "72.000 € - 108.000 €",
      "locations": [
        "Aachen",
        "München",
        "Zürich"
      ],
      "skills": [
        "Deep Learning Theory",
        "PyTorch",
        "Scientific Publishing"
      ],
      "prioIds": [
        "RWTH-MDS-C4",
        "RWTH-MDS-P1-1"
      ]
    }
  ]
});

// 4. RWTH Aachen University — Master of Science (M.Sc.) Elektrotechnik und Informationstechnik (120 ECTS)
export const RWTH_ETIT_MSC: CurriculumDataset = buildMscProgram({
  "constName": "RWTH_ETIT_MSC",
  "prefix": "RWTH-METIT",
  "university": "RWTH Aachen University",
  "faculty": "Fakultät für Elektrotechnik und Informationstechnik",
  "degree": "Master of Science (M.Sc.) Elektrotechnik und Informationstechnik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in Mikroelektronik, Hochspannungstechnik, Halbleiterbauelemente und Quantentechnologie.",
  "fileName": "rwth_msc_etit_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Mikroelektronik",
    "Energietechnik",
    "Nachrichtentechnik",
    "Automatisierungssysteme"
  ],
  "thesisTitle": "Master Thesis in Elektrotechnik und Informationstechnik",
  "core1": {
    "id": "RWTH-METIT-C1",
    "title": "Advanced Signal Processing & Estimation",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "Optimale Filtertheorie (Wiener, Kalman), spektrale Schätzung, adaptive Signalverarbeitung.",
    "tags": [
      "Signal Processing",
      "Kalman",
      "Estimation"
    ]
  },
  "core2": {
    "id": "RWTH-METIT-C2",
    "title": "Electromagnetic Fields & High Frequency Systems",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Wellenausbreitung, Mikrowellenschaltungen, Antennendesign, EMV-Analyse.",
    "tags": [
      "Electromagnetics",
      "RF",
      "Microwaves"
    ]
  },
  "core3": {
    "id": "RWTH-METIT-C3",
    "title": "Advanced Control Theory & System Identification",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Zustandsraumregelung mehrdimensionaler Systeme, H-unendlich, Systemidentifikation.",
    "tags": [
      "Control Theory",
      "State Space",
      "Identification"
    ]
  },
  "core4": {
    "id": "RWTH-METIT-C4",
    "title": "Power Electronics & Energy Conversion",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Topologien von Wechselrichtern, Weitbandlücken-Halbleiter (SiC, GaN), Schaltverluste.",
    "tags": [
      "Power Electronics",
      "SiC",
      "GaN",
      "Inverters"
    ]
  },
  "seminar": {
    "id": "RWTH-METIT-SEM",
    "title": "Master Seminar Electrical Engineering",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Aktuelle Entwicklungen im Bereich Halbleiterkrise, GaN-Technologie und 6G-Funk.",
    "tags": [
      "Seminar",
      "Research",
      "ETIT"
    ]
  },
  "labProject": {
    "id": "RWTH-METIT-PRJ",
    "title": "Advanced ETIT Research Project Lab",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Experimentelles Forschungsprojekt in einem der führenden RWTH-Institute (z. B. ISEA oder IHT).",
    "tags": [
      "Lab",
      "Hardware",
      "Measurement"
    ]
  },
  "profiles": {
    "p1Name": "Mikroelektronik & Halbleitertechnik",
    "p1Desc": "Entwicklung von integrierten Schaltungen (ASICs, FPGAs), Halbleiterphysik und Nanotechnologie.",
    "p1Mods": [
      {
        "id": "RWTH-METIT-P1-1",
        "title": "VLSI Circuit Design & CMOS Technology",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Entwurf analoger und digitaler integrierter Schaltungen mit Cadence und Synopsys Tools.",
        "tags": [
          "VLSI",
          "CMOS",
          "Cadence"
        ]
      },
      {
        "id": "RWTH-METIT-P1-2",
        "title": "Semiconductor Device Physics & Fabrication",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Reinraumtechnologie, Lithographie, FinFET, Gate-All-Around Transistoren.",
        "tags": [
          "Semiconductors",
          "Fabrication",
          "Cleanroom"
        ]
      },
      {
        "id": "RWTH-METIT-P1-3",
        "title": "Hardware Architectures for Deep Learning",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Systolische Arrays, TPU-Design, energieeffiziente Beschleuniger in Verilog/VHDL.",
        "tags": [
          "Hardware AI",
          "ASIC",
          "VHDL"
        ]
      }
    ],
    "p2Name": "Elektrische Energiesysteme & Smart Grid",
    "p2Desc": "Spezialisierung auf Netzausbau, Hochspannungsgleichstromübertragung (HGÜ) und Batterietechnologie.",
    "p2Mods": [
      {
        "id": "RWTH-METIT-P2-1",
        "title": "HVDC Systems & Power Grid Dynamics",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "HGÜ-Übertragung, Netzstabilität bei hohem Anteil erneuerbarer Energien.",
        "tags": [
          "HVDC",
          "Smart Grid",
          "Stability"
        ]
      },
      {
        "id": "RWTH-METIT-P2-2",
        "title": "Battery Systems & Electric Vehicle Powertrains",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Batteriemanagementsysteme (BMS), Zellalterung, Ladeinfrastruktur für E-Mobilität.",
        "tags": [
          "Battery",
          "BMS",
          "E-Mobility"
        ]
      },
      {
        "id": "RWTH-METIT-P2-3",
        "title": "Decentralized Energy Management & Microgrids",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Peer-to-Peer Stromhandel, Flexibilitätsmärkte, Inselnetzbetrieb.",
        "tags": [
          "Microgrids",
          "Decentralized Energy"
        ]
      }
    ],
    "p3Name": "Nachrichtentechnik & 6G-Systeme",
    "p3Desc": "Fokus auf drahtlose Kommunikationssysteme, MIMO, Millimeterwellen und Terahertz-Kommunikation.",
    "p3Mods": [
      {
        "id": "RWTH-METIT-P3-1",
        "title": "Mobile Radio Networks (5G / 6G)",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Massive MIMO, Beamforming, Open RAN, Latenzoptimierung in 6G.",
        "tags": [
          "5G",
          "6G",
          "MIMO",
          "Wireless"
        ]
      },
      {
        "id": "RWTH-METIT-P3-2",
        "title": "Optical Transmission Systems & Photonic Networks",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Glasfaserübertragung mit Terabit/s, WDM, Kohärente Detektion und optische Verstärker.",
        "tags": [
          "Photonics",
          "Fiber Optics",
          "WDM"
        ]
      },
      {
        "id": "RWTH-METIT-P3-3",
        "title": "Channel Coding & Information Theory",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "LDPC Codes, Polar Codes, Kapazitätsgrenzen nach Shannon für moderne Standards.",
        "tags": [
          "Channel Coding",
          "Information Theory"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "RWTH-METIT-CAR1",
      "title": "Lead ASIC / Chip Design Engineer",
      "description": "Design hochkomplexer Halbleiterchips für KI-Beschleuniger und Automotive-Sensoren.",
      "salary": "76.000 € - 110.000 €",
      "locations": [
        "Aachen",
        "München",
        "Dresden",
        "Stuttgart"
      ],
      "skills": [
        "Cadence",
        "SystemVerilog",
        "VLSI",
        "FPGA"
      ],
      "prioIds": [
        "RWTH-METIT-C1",
        "RWTH-METIT-P1-1",
        "RWTH-METIT-P1-3"
      ]
    },
    {
      "id": "RWTH-METIT-CAR2",
      "title": "Power Grid & Renewable Energy Specialist",
      "description": "Planung und Optimierung von HGÜ-Verbindungen und Netzinfrastrukturen für die Energiewende.",
      "salary": "72.000 € - 100.000 €",
      "locations": [
        "Aachen",
        "Essen",
        "Dortmund",
        "Frankfurt"
      ],
      "skills": [
        "Smart Grid",
        "HVDC",
        "Power Electronics",
        "Simulation"
      ],
      "prioIds": [
        "RWTH-METIT-C4",
        "RWTH-METIT-P2-1"
      ]
    },
    {
      "id": "RWTH-METIT-CAR3",
      "title": "RF & Wireless Systems Architect",
      "description": "Entwicklung von HF-Frontends und Beamforming-Algorithmen für modernste 6G-Netze.",
      "salary": "74.000 € - 106.000 €",
      "locations": [
        "Aachen",
        "Düsseldorf",
        "München"
      ],
      "skills": [
        "RF Design",
        "Massive MIMO",
        "Wireless",
        "MATLAB"
      ],
      "prioIds": [
        "RWTH-METIT-C2",
        "RWTH-METIT-P3-1"
      ]
    }
  ]
});

// 5. Karlsruher Institut für Technologie (KIT) — Master of Science (M.Sc.) Informatik - Robotik & Kognitive Systeme (120 ECTS)
export const KIT_ROB_MSC: CurriculumDataset = buildMscProgram({
  "constName": "KIT_ROB_MSC",
  "prefix": "KIT-MROB",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "KIT-Fakultät für Informatik",
  "degree": "Master of Science (M.Sc.) Informatik - Robotik & Kognitive Systeme",
  "version": "SPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in anthropomorpher Robotik, humanoider Bewegungskontrolle und Sprachverstehen.",
  "fileName": "kit_msc_robotik_kognitive_systeme_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Humanoide Roboter",
    "Maschinelles Lernen",
    "Regelungstheorie",
    "FZI Forschungszentrum Informatik"
  ],
  "thesisTitle": "Master Thesis in Robotics & Cognitive Systems",
  "core1": {
    "id": "KIT-MROB-C1",
    "title": "Anthropomorphe Roboter & Humanoide Systeme",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "ARMAR-Robotersysteme, Ganzkörper-Regelung, Greifplanung und Dual-Arm Manipulation.",
    "tags": [
      "Humanoids",
      "Manipulation",
      "Kinematics",
      "ARMAR"
    ]
  },
  "core2": {
    "id": "KIT-MROB-C2",
    "title": "Probabilistische Robotik & SLAM",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Bayes-Filter, Pose Graph SLAM, GraphSLAM, probabilistische Hinderniskartierung.",
    "tags": [
      "Probabilistic",
      "SLAM",
      "GraphSLAM"
    ]
  },
  "core3": {
    "id": "KIT-MROB-C3",
    "title": "Maschinelles Lernen in der Robotik",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Lernen durch Vorführung (Imitation Learning), Sim-to-Real Transfer, Domänen-Randomisierung.",
    "tags": [
      "Imitation Learning",
      "Sim-to-Real",
      "PyTorch"
    ]
  },
  "core4": {
    "id": "KIT-MROB-C4",
    "title": "Echtzeitbetriebssysteme & Roboter-Architekturen",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "ArmarX Software-Architektur, deterministische Echtzeitverarbeitung, Xenomai, ROS 2.",
    "tags": [
      "Real-time",
      "ArmarX",
      "ROS 2",
      "Architecture"
    ]
  },
  "seminar": {
    "id": "KIT-MROB-SEM",
    "title": "Forschungsseminar Kognitive Robotik",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Diskussion über kognitive Fähigkeiten, Situationsbewusstsein und multimodale Interaktion.",
    "tags": [
      "Seminar",
      "Cognition",
      "Research"
    ]
  },
  "labProject": {
    "id": "KIT-MROB-PRJ",
    "title": "Master-Forschungspraktikum Robotik & KI",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Entwicklung und Erprobung autonomer Verhaltensweisen auf den institutseigenen humanoiden Robotern.",
    "tags": [
      "Robotics Lab",
      "FZI",
      "Hardware"
    ]
  },
  "profiles": {
    "p1Name": "Humanoide Robotik & Ganzkörperregelung",
    "p1Desc": "Fokus auf bipedales Gehen, Gleichgewichtskontrolle, Dual-Arm Manipulation und humanoide Ergonomie.",
    "p1Mods": [
      {
        "id": "KIT-MROB-P1-1",
        "title": "Bipedal Locomotion & Balance Control",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Zero Moment Point (ZMP), Capture Point, Ganzkörper-MPC für dynamisches Gehen.",
        "tags": [
          "Locomotion",
          "ZMP",
          "Balance"
        ]
      },
      {
        "id": "KIT-MROB-P1-2",
        "title": "Robotic Dexterous Manipulation",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Taktile Sensoren, mehrfingrige Hände, Greifstabilität und Kraftschlussberechnung.",
        "tags": [
          "Manipulation",
          "Grasping",
          "Tactile"
        ]
      },
      {
        "id": "KIT-MROB-P1-3",
        "title": "Human-like Interaction & Expressive Robotics",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Gestenerkennung, Blickkontakt, soziale Normen und Akzeptanzforschung humanoider Helfer.",
        "tags": [
          "HRI",
          "Social Robotics",
          "Gestures"
        ]
      }
    ],
    "p2Name": "Computer Vision & Kognitive Perzeption",
    "p2Desc": "3D-Szenenrekonstruktion, semantische Kartierung und visuelles Tracking im dynamischen Umfeld.",
    "p2Mods": [
      {
        "id": "KIT-MROB-P2-1",
        "title": "Visual Odometry & Structure from Motion",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Bündelausgleichung, Feature-Extraktion (ORB, SIFT), direktes und indirektes SLAM.",
        "tags": [
          "Visual SLAM",
          "SfM",
          "Bundle Adjustment"
        ]
      },
      {
        "id": "KIT-MROB-P2-2",
        "title": "Semantische 3D-Karten & Objekterkennung",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "3D-Bounding-Boxes, Voxel-Netze, Instanzsegmentierung in Punktwolken.",
        "tags": [
          "Semantic Mapping",
          "Point Clouds",
          "3D AI"
        ]
      },
      {
        "id": "KIT-MROB-P2-3",
        "title": "Multimodale Sensorik & Time-of-Flight",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "ToF-Kameras, Event-based Cameras, radarbasierte Umfelderfassung bei schlechter Sicht.",
        "tags": [
          "Sensors",
          "Event Cameras",
          "Radar"
        ]
      }
    ],
    "p3Name": "Eingebettete KI & Sichere Autonomie",
    "p3Desc": "Zuverlässige, fehlertolerante Software und energieeffiziente KI für unbemannte Flugkörper und Roboter.",
    "p3Mods": [
      {
        "id": "KIT-MROB-P3-1",
        "title": "Safe & Certifiable Autonomy",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Formale Verifikation von Regelungsgesetzen, Reachability Analysis, CBF (Control Barrier Functions).",
        "tags": [
          "Verification",
          "CBF",
          "Safety"
        ]
      },
      {
        "id": "KIT-MROB-P3-2",
        "title": "Embedded AI & Edge Hardware Acceleration",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "FPGA- und NPU-Implementierung neuronaler Netze für ultrakompakte Robotersysteme.",
        "tags": [
          "Embedded AI",
          "FPGA",
          "Edge"
        ]
      },
      {
        "id": "KIT-MROB-P3-3",
        "title": "Autonomous Aerial Robotics & Drones",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Aerodynamische Modellierung von Quadrokoptern, agile Navigation durch enge Räume.",
        "tags": [
          "Drones",
          "UAV",
          "Agile Flight"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "KIT-MROB-CAR1",
      "title": "Senior Robotics Software Engineer",
      "description": "Entwicklung hochgradig autonomer mobiler Roboter und Manipulatoren in High-Tech Unternehmen.",
      "salary": "75.000 € - 105.000 €",
      "locations": [
        "Karlsruhe",
        "Stuttgart",
        "München"
      ],
      "skills": [
        "ROS 2",
        "C++",
        "Kinematics",
        "SLAM"
      ],
      "prioIds": [
        "KIT-MROB-C1",
        "KIT-MROB-C2",
        "KIT-MROB-P1-2"
      ]
    },
    {
      "id": "KIT-MROB-CAR2",
      "title": "Autonomous Systems Researcher",
      "description": "Spitzenforschung an humanoiden Robotern und bio-inspirierten Algorithmen.",
      "salary": "72.000 € - 102.000 €",
      "locations": [
        "Karlsruhe",
        "Zürich",
        "Berlin"
      ],
      "skills": [
        "ArmarX",
        "Locomotion",
        "Control Theory",
        "AI"
      ],
      "prioIds": [
        "KIT-MROB-C4",
        "KIT-MROB-P1-1"
      ]
    },
    {
      "id": "KIT-MROB-CAR3",
      "title": "Computer Vision & Edge AI Architect",
      "description": "Design von Echtzeit-Perzeptionssystemen für autonome Fahrzeuge und kollaborative Cobots.",
      "salary": "76.000 € - 108.000 €",
      "locations": [
        "Karlsruhe",
        "Frankfurt",
        "München"
      ],
      "skills": [
        "3D Vision",
        "PyTorch",
        "Embedded AI"
      ],
      "prioIds": [
        "KIT-MROB-P2-1",
        "KIT-MROB-P2-2"
      ]
    }
  ]
});

// 6. Karlsruher Institut für Technologie (KIT) — Master of Science (M.Sc.) Elektrotechnik und Informationstechnik (120 ECTS)
export const KIT_ETIT_MSC: CurriculumDataset = buildMscProgram({
  "constName": "KIT_ETIT_MSC",
  "prefix": "KIT-METIT",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "KIT-Fakultät für Elektrotechnik und Informationstechnik",
  "degree": "Master of Science (M.Sc.) Elektrotechnik und Informationstechnik",
  "version": "SPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in Photonik, Quantenelektronik, Hochfrequenztechnik und Systemtheorie.",
  "fileName": "kit_msc_etit_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Leistungselektronik",
    "Optoelektronik",
    "Hochfrequenztechnik",
    "Autonome Sensorik"
  ],
  "thesisTitle": "Master Thesis in Elektrotechnik und Informationstechnik",
  "core1": {
    "id": "KIT-METIT-C1",
    "title": "Higher Mathematics & Modern System Theory",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "Nichtlineare Dynamik, Bifurkationen, Funktionalanalysis und stochastische Prozesse in ETIT.",
    "tags": [
      "System Theory",
      "Nonlinear",
      "Mathematics"
    ]
  },
  "core2": {
    "id": "KIT-METIT-C2",
    "title": "Advanced Power Electronic Systems",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Resonante Konverter, Modulationsverfahren (SVPWM), thermisches Design von Leistungshalbleitern.",
    "tags": [
      "Power Electronics",
      "SVPWM",
      "Inverters"
    ]
  },
  "core3": {
    "id": "KIT-METIT-C3",
    "title": "High-Frequency Engineering & Radar Sensors",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "FMCW-Radar, Phased Arrays, planarer Schaltungsentwurf, S-Parameter-Messungen.",
    "tags": [
      "Radar",
      "RF",
      "Phased Array"
    ]
  },
  "core4": {
    "id": "KIT-METIT-C4",
    "title": "Optoelectronics & Optical Communication",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Halbleiterlaser, Photodioden, photonisch integrierte Schaltungen (PIC), Glasfaserphysik.",
    "tags": [
      "Optics",
      "Lasers",
      "Photonics",
      "PIC"
    ]
  },
  "seminar": {
    "id": "KIT-METIT-SEM",
    "title": "Master-Seminar Elektrotechnik",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Aktuelle Themen zu Leistungshalbleitern, Quantenoptik und intelligenter Messtechnik.",
    "tags": [
      "Seminar",
      "ETIT",
      "Research"
    ]
  },
  "labProject": {
    "id": "KIT-METIT-PRJ",
    "title": "Advanced Laboratory Project ETIT",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Entwicklung und messtechnische Verifikation eines Hochfrequenz- oder Leistungselektronikmoduls.",
    "tags": [
      "Lab",
      "Hardware",
      "Testing"
    ]
  },
  "profiles": {
    "p1Name": "Leistungselektronik & Erneuerbare Energien",
    "p1Desc": "Fokus auf Traktionswechselrichter, Batterieladesysteme und Wechselrichter für Solarparks.",
    "p1Mods": [
      {
        "id": "KIT-METIT-P1-1",
        "title": "Traction Inverters for Electric Vehicles",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "SiC-MOSFETs, Zwischenkreiskondensatoren, EMV-Entstörung im Elektrofahrzeug.",
        "tags": [
          "EV",
          "Traction",
          "SiC"
        ]
      },
      {
        "id": "KIT-METIT-P1-2",
        "title": "Grid Integration of Renewables & Energy Storage",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Netzbildende Regelung (Grid-Forming Inverters), Frequenzhaltung, Großbatteriespeicher.",
        "tags": [
          "Grid Forming",
          "Renewables",
          "Energy"
        ]
      },
      {
        "id": "KIT-METIT-P1-3",
        "title": "Thermal Management & Reliability of Power Modules",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Entwärmung, Heatpipes, Lastwechseltests und Zuverlässigkeitsmodelle.",
        "tags": [
          "Thermal",
          "Reliability",
          "Cooling"
        ]
      }
    ],
    "p2Name": "Optoelektronik & Photonik",
    "p2Desc": "Silizium-Photonik, Lasertechnologie, Quantensensorik und optische Verbindungen für KI-Rechenzentren.",
    "p2Mods": [
      {
        "id": "KIT-METIT-P2-1",
        "title": "Silicon Photonics & Integrated Optics",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Wellenleiter, Mach-Zehnder-Modulatoren, optische Verbindungstechnik auf Chips.",
        "tags": [
          "Silicon Photonics",
          "Optical Interconnects"
        ]
      },
      {
        "id": "KIT-METIT-P2-2",
        "title": "Quantum Optics & Quantum Technologies",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Einzelphotonenquellen, Quantenkryptographie (QKD), Atominterferometrie.",
        "tags": [
          "Quantum",
          "QKD",
          "Optics"
        ]
      },
      {
        "id": "KIT-METIT-P2-3",
        "title": "Advanced Optical Measurement Systems",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Interferometrie, LIDAR-Sensoren, hochauflösende optische Kohärenztomographie (OCT).",
        "tags": [
          "Optical Measurement",
          "LIDAR",
          "OCT"
        ]
      }
    ],
    "p3Name": "Hochfrequenztechnik & Drahtlose Systeme",
    "p3Desc": "Millimeterwellentechnik, Antennendesign, Radar für autonomes Fahren und THz-Kommunikation.",
    "p3Mods": [
      {
        "id": "KIT-METIT-P3-1",
        "title": "Millimeter-Wave & Terahertz Circuit Design",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Schaltungsentwurf bei 77 GHz und darüber, Rauschmessungen, MMIC-Technologie.",
        "tags": [
          "mmWave",
          "THz",
          "MMIC"
        ]
      },
      {
        "id": "KIT-METIT-P3-2",
        "title": "Antenna Engineering & Computational Electromagnetics",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "CST Studio, Finite Integration Technique, Gruppenantennen und Metamaterialien.",
        "tags": [
          "Antennas",
          "CST",
          "Simulation"
        ]
      },
      {
        "id": "KIT-METIT-P3-3",
        "title": "Automotive Radar Systems & Signal Processing",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Doppler-Verarbeitung, Winkelauflösung, MIMO-Radar und Interferenzunterdrückung.",
        "tags": [
          "Radar",
          "Automotive",
          "MIMO"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "KIT-METIT-CAR1",
      "title": "Lead Power Electronics Engineer",
      "description": "Entwicklung hocheffizienter Wechselrichter für Elektromobilität und Energienetze.",
      "salary": "76.000 € - 108.000 €",
      "locations": [
        "Karlsruhe",
        "Stuttgart",
        "München"
      ],
      "skills": [
        "Power Electronics",
        "SiC/GaN",
        "Inverters",
        "Simulation"
      ],
      "prioIds": [
        "KIT-METIT-C2",
        "KIT-METIT-P1-1"
      ]
    },
    {
      "id": "KIT-METIT-CAR2",
      "title": "RF & Radar Systems Developer",
      "description": "Design von hochauflösenden 77-GHz-Radarsensoren für autonome Fahrzeuge.",
      "salary": "74.000 € - 105.000 €",
      "locations": [
        "Karlsruhe",
        "Stuttgart",
        "Ulm"
      ],
      "skills": [
        "RF Design",
        "Radar",
        "MIMO",
        "Antennas"
      ],
      "prioIds": [
        "KIT-METIT-C3",
        "KIT-METIT-P3-1",
        "KIT-METIT-P3-3"
      ]
    },
    {
      "id": "KIT-METIT-CAR3",
      "title": "Photonics & Optoelectronics Specialist",
      "description": "Pionierarbeit im Bereich Silizium-Photonik für die nächste Generation optischer Supercomputer.",
      "salary": "75.000 € - 107.000 €",
      "locations": [
        "Karlsruhe",
        "Freiburg",
        "München"
      ],
      "skills": [
        "Silicon Photonics",
        "Lasers",
        "Optics"
      ],
      "prioIds": [
        "KIT-METIT-C4",
        "KIT-METIT-P2-1"
      ]
    }
  ]
});

// 7. ETH Zürich — Master of Science ETH in Robotics, Systems and Control (120 ECTS)
export const ETH_ROB_MSC: CurriculumDataset = buildMscProgram({
  "constName": "ETH_ROB_MSC",
  "prefix": "ETH-MROB",
  "university": "ETH Zürich",
  "faculty": "Departement Maschinenbau und Verfahrenstechnik / D-ITET / D-INFK",
  "degree": "Master of Science ETH in Robotics, Systems and Control",
  "version": "Studienreglement 2024/2026",
  "rule": "Multidisciplinary Electives cover biomechatronics, drone autonomy, legged locomotion and deep reinforcement learning.",
  "fileName": "eth_msc_robotics_systems_control_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "World-leading Robotics Labs",
    "Autonomous Drones",
    "Quadrupedal Locomotion",
    "ETH RobotX"
  ],
  "thesisTitle": "Master Thesis in Robotics, Systems and Control",
  "core1": {
    "id": "ETH-MROB-C1",
    "title": "Model Predictive Control",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "Theorie und Implementierung von linearer und nichtlinearer MPC, Receding Horizon, Echtzeit-Solver (CasADi).",
    "tags": [
      "MPC",
      "Optimization",
      "CasADi",
      "Control"
    ]
  },
  "core2": {
    "id": "ETH-MROB-C2",
    "title": "Vision Algorithms for Mobile Robotics",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Kamerakalibrierung, Visual Inertial Odometry (VIO), Bündelausgleichung, Tiefenrekonstruktion.",
    "tags": [
      "VIO",
      "Computer Vision",
      "Visual SLAM"
    ]
  },
  "core3": {
    "id": "ETH-MROB-C3",
    "title": "Dynamic Programming and Optimal Control",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Bellman-Gleichung, Hamilton-Jacobi-Bellman, Pontryagin-Maximumprinzip, LQR/LQG.",
    "tags": [
      "Optimal Control",
      "Dynamic Programming",
      "Math"
    ]
  },
  "core4": {
    "id": "ETH-MROB-C4",
    "title": "Legged Robots & Quadrupedal Dynamics",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "ANYmal Dynamikmodellierung, Kontakt-Kräfte, Trajektorienoptimierung und Beinkontrolle.",
    "tags": [
      "Legged Robots",
      "ANYmal",
      "Dynamics"
    ]
  },
  "seminar": {
    "id": "ETH-MROB-SEM",
    "title": "RSC Research Seminar",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Wöchentliche Vorträge und Diskussionen mit weltweit führenden Robotikforschern am ETH RobotX.",
    "tags": [
      "Seminar",
      "ETH RobotX",
      "State of the Art"
    ]
  },
  "labProject": {
    "id": "ETH-MROB-PRJ",
    "title": "Robotics Systems and Control Lab Project",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Interdisziplinäres Entwicklungsprojekt an autonomen Drohnen, Laufrobotern oder Greifsystemen.",
    "tags": [
      "Lab Project",
      "ETH Lab",
      "Hardware"
    ]
  },
  "profiles": {
    "p1Name": "Autonomous Drones & Agile Locomotion",
    "p1Desc": "Fokus auf agile Drohnenflüge, quadrupede Roboter (ANYmal), unwegsame Umgebungen und Navigation.",
    "p1Mods": [
      {
        "id": "ETH-MROB-P1-1",
        "title": "Autonomous Micro Aerial Vehicles",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Aerodynamische Modelle von MAVs, On-board Zustandsfusion, hindernisfreie Pfadplanung.",
        "tags": [
          "Drones",
          "MAV",
          "Trajectory"
        ]
      },
      {
        "id": "ETH-MROB-P1-2",
        "title": "Reinforcement Learning for Locomotion",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "End-to-End Steuerung von Laufrobotern über Deep RL, Isaac Gym, Sim-to-Real.",
        "tags": [
          "Isaac Gym",
          "Sim-to-Real",
          "Deep RL"
        ]
      },
      {
        "id": "ETH-MROB-P1-3",
        "title": "Subterranean & Extreme Environment Robotics",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Sensorik für staubige/dunkle Umgebungen (DARPA SubT Challenge Erfahrung).",
        "tags": [
          "Extreme Robotics",
          "DARPA",
          "Exploration"
        ]
      }
    ],
    "p2Name": "Advanced Perception & Spatial AI",
    "p2Desc": "3D-Geometrie, SLAM auf grafischen Prozessoren, LiDAR-Fusion und neuronale Szenenrepräsentationen.",
    "p2Mods": [
      {
        "id": "ETH-MROB-P2-1",
        "title": "Spatial AI & Geometric Computer Vision",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Lie-Gruppen (SE3), projective Geometrie, Faktor-Graphen für robotergestützte Wahrnehmung.",
        "tags": [
          "Spatial AI",
          "Lie Groups",
          "Factor Graphs"
        ]
      },
      {
        "id": "ETH-MROB-P2-2",
        "title": "LiDAR SLAM and Multi-Modal Fusion",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "ICP, NDT-Matching, Kalibrierung von LiDAR und multispektralen Sensoren.",
        "tags": [
          "LiDAR",
          "ICP",
          "Fusion"
        ]
      },
      {
        "id": "ETH-MROB-P2-3",
        "title": "Neural Implicit Representations in Robotics",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Echtzeit-NeRFs für Hindernisvermeidung und semantische Navigation mobiler Roboter.",
        "tags": [
          "NeRF",
          "Semantics",
          "Navigation"
        ]
      }
    ],
    "p3Name": "Bio-inspired & Medical Robotics",
    "p3Desc": "Roboter für chirurgische Eingriffe, Rehabilitation, weiche Aktoren (Soft Robotics) und Exoskelette.",
    "p3Mods": [
      {
        "id": "ETH-MROB-P3-1",
        "title": "Soft Robotics & Flexible Actuation",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Pneumatische Muskeln, elektroaktive Polymere, Modellierung nichtlinearer elastischer Verformungen.",
        "tags": [
          "Soft Robotics",
          "Elastomers",
          "Actuators"
        ]
      },
      {
        "id": "ETH-MROB-P3-2",
        "title": "Rehabilitation Robotics & Neural Engineering",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Gehroboter für Paraplegiker, neuro-motorische Schnittstellen, adaptive Haptik.",
        "tags": [
          "Rehab",
          "Neural",
          "Exoskeleton"
        ]
      },
      {
        "id": "ETH-MROB-P3-3",
        "title": "Microrobotics for Targeted Medicine",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Magnetisch gesteuerte Mikro- und Nanoroboter für Medikamententransport in Blutgefäßen.",
        "tags": [
          "Microrobotics",
          "Medical",
          "Nanotech"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "ETH-MROB-CAR1",
      "title": "Lead Robotics & Autonomous Systems Engineer",
      "description": "Design und Serienüberführung hochmoderner autonomer Roboter bei Technologieführern weltweit.",
      "salary": "115.000 CHF - 150.000 CHF",
      "locations": [
        "Zürich",
        "Lausanne",
        "München",
        "San Francisco"
      ],
      "skills": [
        "C++20",
        "ROS 2",
        "MPC",
        "Optimization"
      ],
      "prioIds": [
        "ETH-MROB-C1",
        "ETH-MROB-C4",
        "ETH-MROB-P1-2"
      ]
    },
    {
      "id": "ETH-MROB-CAR2",
      "title": "Spatial AI & Vision Specialist",
      "description": "Entwicklung von Visual-Inertial-SLAM-Pipelines für Drohnen, AR-Brillen und Roboter.",
      "salary": "120.000 CHF - 155.000 CHF",
      "locations": [
        "Zürich",
        "Genf",
        "London"
      ],
      "skills": [
        "VIO",
        "SLAM",
        "Spatial AI",
        "CUDA"
      ],
      "prioIds": [
        "ETH-MROB-C2",
        "ETH-MROB-P2-1"
      ]
    },
    {
      "id": "ETH-MROB-CAR3",
      "title": "Robotics Research Scientist / PhD Candidate",
      "description": "Spitzenforschung an den Schnittstellen von Robotik, KI und physikalischer Interaktion.",
      "salary": "90.000 CHF - 120.000 CHF",
      "locations": [
        "Zürich",
        "Lausanne",
        "Cambridge (MA)"
      ],
      "skills": [
        "Optimal Control",
        "PyTorch",
        "Dynamic Simulation"
      ],
      "prioIds": [
        "ETH-MROB-C3",
        "ETH-MROB-P1-1"
      ]
    }
  ]
});

// 8. ETH Zürich — Master of Science ETH in Data Science (120 ECTS)
export const ETH_DS_MSC: CurriculumDataset = buildMscProgram({
  "constName": "ETH_DS_MSC",
  "prefix": "ETH-MDS",
  "university": "ETH Zürich",
  "faculty": "Departement Informatik / D-MATH / D-ITET",
  "degree": "Master of Science ETH in Data Science",
  "version": "Studienreglement 2024/2026",
  "rule": "Core Electives cover advanced algorithms, statistical foundations, high-performance computing, and trustworthy machine learning.",
  "fileName": "eth_msc_data_science_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Top Global Data Science",
    "Mathematical Foundations",
    "Machine Learning Systems",
    "Swiss AI Initiative"
  ],
  "thesisTitle": "Master Thesis in Data Science",
  "core1": {
    "id": "ETH-MDS-C1",
    "title": "Advanced Machine Learning",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "Kernel-Methoden, probabilistische graphische Modelle, tiefgehende theoretische Prinzipien des Lernens.",
    "tags": [
      "Advanced ML",
      "Math",
      "Theory"
    ]
  },
  "core2": {
    "id": "ETH-MDS-C2",
    "title": "Optimization for Data Science",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Konvexe und nichtkonvexe Optimierung, subgradient methods, proximal algorithms, ADMM.",
    "tags": [
      "Optimization",
      "ADMM",
      "Proximal"
    ]
  },
  "core3": {
    "id": "ETH-MDS-C3",
    "title": "Big Data Systems & Scalable Architectures",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Verteilte Systeme, Graph-Analytics, Cloud-Infrastruktur, Skalierbarkeit für Billionen-Token-Modelle.",
    "tags": [
      "Big Data",
      "Distributed",
      "Scalable"
    ]
  },
  "core4": {
    "id": "ETH-MDS-C4",
    "title": "Mathematical Foundations of Data Science",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Zufallsmatrizen, hochdimensionale Phänomene, Konzentrationsmaße, Dimensionsreduktion.",
    "tags": [
      "Random Matrices",
      "Statistics",
      "Theory"
    ]
  },
  "seminar": {
    "id": "ETH-MDS-SEM",
    "title": "Data Science Seminar",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Kritisches Studium neuester Publikationen zu Foundation Models, Alignment und Skalierungsgesetzen.",
    "tags": [
      "Seminar",
      "Foundation Models",
      "Alignment"
    ]
  },
  "labProject": {
    "id": "ETH-MDS-PRJ",
    "title": "Data Science Interdisciplinary Laboratory",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Lösung eines herausfordernden realen Problems mit echten Datensätzen auf dem CSCS Supercomputer.",
    "tags": [
      "Lab Project",
      "CSCS",
      "HPC",
      "PyTorch"
    ]
  },
  "profiles": {
    "p1Name": "Machine Learning & Foundations",
    "p1Desc": "Fokus auf algorithmische Theorie, Generalisierung, probabilistische Modelle und Deep Learning.",
    "p1Mods": [
      {
        "id": "ETH-MDS-P1-1",
        "title": "Deep Generative Models & Diffusion",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Score-basierte generative Modelle, stochastische Differentialgleichungen, Diffusionsprozesse.",
        "tags": [
          "Generative AI",
          "Diffusion",
          "SDE"
        ]
      },
      {
        "id": "ETH-MDS-P1-2",
        "title": "Statistical Learning Theory & Generalization",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Überparametrisierung, Benign Overfitting, Double Descent Phänomen.",
        "tags": [
          "Learning Theory",
          "Double Descent"
        ]
      },
      {
        "id": "ETH-MDS-P1-3",
        "title": "Reinforcement Learning & Decision Making",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Modellfreie und modellbasierte RL-Algorithmen, Exploration vs. Exploitation.",
        "tags": [
          "RL",
          "Exploration",
          "MDP"
        ]
      }
    ],
    "p2Name": "Data Engineering & Systems for AI",
    "p2Desc": "Entwicklung von Höchstleistungs-Infrastruktur für Training und Serving von LLMs.",
    "p2Mods": [
      {
        "id": "ETH-MDS-P2-1",
        "title": "High-Performance Computing for Machine Learning",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "GPU-Cluster-Programmierung, Megatron-LM, Pipeline- und Tensor-Parallelismus.",
        "tags": [
          "HPC",
          "Parallelism",
          "Distributed Training"
        ]
      },
      {
        "id": "ETH-MDS-P2-2",
        "title": "Cloud Database Architecture & Modern OLAP",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Entkoppelte Speicher-/Rechenarchitekturen, Snowflake-Modelle, Vektordatenbanken.",
        "tags": [
          "Cloud DB",
          "OLAP",
          "Architecture"
        ]
      },
      {
        "id": "ETH-MDS-P2-3",
        "title": "Reliable & Fault-Tolerant Distributed Storage",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Erasure Coding, Replikation, Verteilte Dateisysteme für Petabyte-Workloads.",
        "tags": [
          "Storage",
          "Fault Tolerance",
          "Distributed"
        ]
      }
    ],
    "p3Name": "Trustworthy, Safe & Explainable AI",
    "p3Desc": "Robustheit gegenüber Adversarial Attacks, Fairness, Interpretierbarkeit und Verifikation neuronaler Netze.",
    "p3Mods": [
      {
        "id": "ETH-MDS-P3-1",
        "title": "Trustworthy Artificial Intelligence",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Formale Verifikation neuronaler Netze, Adversarial Robustness, Certifiable Defense.",
        "tags": [
          "Trustworthy AI",
          "Verification",
          "Robustness"
        ]
      },
      {
        "id": "ETH-MDS-P3-2",
        "title": "Causal Inference & Counterfactual Reasoning",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Do-Kalkül nach Judea Pearl, kausale Graphen, Kontrafaktische Analysen in Medizin und Recht.",
        "tags": [
          "Causality",
          "Pearl",
          "Do-Calculus"
        ]
      },
      {
        "id": "ETH-MDS-P3-3",
        "title": "Ethical & Societal Implications of AI",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Bias in Sprachmodellen, Privacy Audits, Urheberrecht und EU AI Act Konformität.",
        "tags": [
          "AI Ethics",
          "AI Act",
          "Governance"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "ETH-MDS-CAR1",
      "title": "Principal Machine Learning Engineer",
      "description": "Design und Training globaler Basismodelle und skalierbarer KI-Architekturen.",
      "salary": "130.000 CHF - 170.000 CHF",
      "locations": [
        "Zürich",
        "Genf",
        "London",
        "New York"
      ],
      "skills": [
        "Distributed Training",
        "PyTorch",
        "CUDA",
        "LLMs"
      ],
      "prioIds": [
        "ETH-MDS-C1",
        "ETH-MDS-C3",
        "ETH-MDS-P2-1"
      ]
    },
    {
      "id": "ETH-MDS-CAR2",
      "title": "Senior Data Science Specialist",
      "description": "Leitung unternehmenskritischer Analyseprojekte in Finanz, Pharma und Tech.",
      "salary": "125.000 CHF - 165.000 CHF",
      "locations": [
        "Zürich",
        "Basel",
        "Zug"
      ],
      "skills": [
        "Optimization",
        "Statistics",
        "Data Pipelines"
      ],
      "prioIds": [
        "ETH-MDS-C2",
        "ETH-MDS-C4",
        "ETH-MDS-P1-1"
      ]
    },
    {
      "id": "ETH-MDS-CAR3",
      "title": "Trustworthy AI & Safety Researcher",
      "description": "Forschung zu Ausfallsicherheit, Fairness und Alignment hochentwickelter KI-Systeme.",
      "salary": "115.000 CHF - 150.000 CHF",
      "locations": [
        "Zürich",
        "Lausanne",
        "Berlin"
      ],
      "skills": [
        "Verification",
        "Robustness",
        "Causal Inference"
      ],
      "prioIds": [
        "ETH-MDS-P3-1",
        "ETH-MDS-P3-2"
      ]
    }
  ]
});

// 9. TU Wien — Master of Science (M.Sc.) Data Science (120 ECTS)
export const TUW_DS_MSC: CurriculumDataset = buildMscProgram({
  "constName": "TUW_DS_MSC",
  "prefix": "TUW-MDS",
  "university": "TU Wien",
  "faculty": "Fakultät für Informatik",
  "degree": "Master of Science (M.Sc.) Data Science",
  "version": "Studienplan 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in Visual Analytics, Maschinellem Lernen, Semantic Web und Quantencomputing.",
  "fileName": "tu_wien_msc_data_science_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Data Science Vienna",
    "High-Performance Analytics",
    "Visual Computing",
    "Deep Learning"
  ],
  "thesisTitle": "Master Thesis in Data Science",
  "core1": {
    "id": "TUW-MDS-C1",
    "title": "Statistical Computing & Data Mining",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "R & Python für fortgeschrittene statistische Modellierung, Multivarianzanalyse, Clustering.",
    "tags": [
      "Statistics",
      "R",
      "Data Mining"
    ]
  },
  "core2": {
    "id": "TUW-MDS-C2",
    "title": "Machine Learning & Pattern Recognition",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Support Vector Machines, Random Forests, Boosting, Evaluierungsmetriken, Kreuzvalidierung.",
    "tags": [
      "Machine Learning",
      "Pattern Recognition"
    ]
  },
  "core3": {
    "id": "TUW-MDS-C3",
    "title": "Visual Analytics & Information Visualization",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Visuelle Datenexploration, Human-in-the-Loop Datenanalyse, visuelle Wahrnehmungstheorie.",
    "tags": [
      "Visual Analytics",
      "Visualization",
      "D3"
    ]
  },
  "core4": {
    "id": "TUW-MDS-C4",
    "title": "Big Data Engineering & Cloud Data Management",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Hadoop/Spark Ökosystem, NoSQL-Datenbanken, Datenströme, Skalierbarkeit im VSC (Vienna Scientific Cluster).",
    "tags": [
      "Big Data",
      "Cloud",
      "Spark",
      "NoSQL"
    ]
  },
  "seminar": {
    "id": "TUW-MDS-SEM",
    "title": "Master Seminar Data Science",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Wissenschaftliche Bearbeitung neuester Forschungstrends im Bereich Big Data und AI.",
    "tags": [
      "Seminar",
      "Research",
      "Data Science"
    ]
  },
  "labProject": {
    "id": "TUW-MDS-PRJ",
    "title": "Project in Data Science & Big Data",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Praxisorientiertes Großprojekt in Kooperation mit Industrie oder Grundlagenforschung an der TU Wien.",
    "tags": [
      "Project",
      "VSC Cluster",
      "Industry"
    ]
  },
  "profiles": {
    "p1Name": "Visual Computing & Explorative Analytics",
    "p1Desc": "Fokus auf die Verbindung von visueller Wahrnehmung, 3D-Visualisierung und interaktiver Datenanalyse.",
    "p1Mods": [
      {
        "id": "TUW-MDS-P1-1",
        "title": "Interactive Visual Data Analysis",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Visuelle Abfragen, Multi-Koordinierte Ansichten, Graph-Visualisierung.",
        "tags": [
          "Visual Analytics",
          "Graphs"
        ]
      },
      {
        "id": "TUW-MDS-P1-2",
        "title": "Scientific Visualization & Volumetric Rendering",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Visualisierung medizinischer und strömungsmechanischer Simulationsdaten.",
        "tags": [
          "Scientific Vis",
          "Volumes",
          "Rendering"
        ]
      },
      {
        "id": "TUW-MDS-P1-3",
        "title": "Augmented Reality for Data Exploration",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Interaktive Datenexploration in virtuellen und erweiterten Räumen (AR/VR).",
        "tags": [
          "AR",
          "VR",
          "Spatial Analytics"
        ]
      }
    ],
    "p2Name": "Deep Learning & Natural Language Understanding",
    "p2Desc": "Spezialisierung auf Sprachverarbeitung, Wissensgraphen und tiefe neuronale Netze.",
    "p2Mods": [
      {
        "id": "TUW-MDS-P2-1",
        "title": "Natural Language Processing & Transformers",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Sprachmodellierung, Vektoreinbettungen, Informationsextraktion aus Textkorpora.",
        "tags": [
          "NLP",
          "Transformers",
          "Embeddings"
        ]
      },
      {
        "id": "TUW-MDS-P2-2",
        "title": "Semantic Web Technologies & Knowledge Graphs",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "RDF, OWL, SPARQL, Wissensextraktion und Ontologie-Design.",
        "tags": [
          "Knowledge Graphs",
          "Semantic Web",
          "SPARQL"
        ]
      },
      {
        "id": "TUW-MDS-P2-3",
        "title": "Generative AI & Multimodal Models",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Bild- und Textgenerierung mit multimodalen Diffusions- und autoregressiven Modellen.",
        "tags": [
          "Generative AI",
          "Multimodal"
        ]
      }
    ],
    "p3Name": "Mathematical Statistics & High-Performance Computing",
    "p3Desc": "Mathematische Fundamente, stochastische Modellierung und paralleles Hochleistungsrechnen.",
    "p3Mods": [
      {
        "id": "TUW-MDS-P3-1",
        "title": "High Performance Computing on VSC",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "MPI, OpenMP, CUDA-Programmierung auf dem Vienna Scientific Cluster.",
        "tags": [
          "HPC",
          "MPI",
          "CUDA",
          "VSC"
        ]
      },
      {
        "id": "TUW-MDS-P3-2",
        "title": "Time Series Analysis & Financial Econometrics",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "ARIMA, GARCH, Zustandsraummodelle für hochfrequente Finanzdaten.",
        "tags": [
          "Time Series",
          "Econometrics",
          "Finance"
        ]
      },
      {
        "id": "TUW-MDS-P3-3",
        "title": "Stochastic Simulation & Monte Carlo Methods",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "MCMC, Partikelfilterung, Risikosimulation und Unsicherheitsquantifizierung.",
        "tags": [
          "Monte Carlo",
          "Simulation",
          "MCMC"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "TUW-MDS-CAR1",
      "title": "Lead Data Scientist",
      "description": "Design und Realisierung innovativer Machine-Learning-Lösungen im DACH-Raum.",
      "salary": "65.000 € - 95.000 €",
      "locations": [
        "Wien",
        "Linz",
        "Graz",
        "München"
      ],
      "skills": [
        "Machine Learning",
        "Python",
        "Visual Analytics",
        "Statistics"
      ],
      "prioIds": [
        "TUW-MDS-C2",
        "TUW-MDS-C3",
        "TUW-MDS-P2-1"
      ]
    },
    {
      "id": "TUW-MDS-CAR2",
      "title": "Big Data & HPC Architect",
      "description": "Verwaltung und Optimierung massiver Rechenkapazitäten und paralleler Datenströme.",
      "salary": "68.000 € - 98.000 €",
      "locations": [
        "Wien",
        "Salzburg",
        "Zürich"
      ],
      "skills": [
        "HPC",
        "Spark",
        "Cloud",
        "Distributed"
      ],
      "prioIds": [
        "TUW-MDS-C4",
        "TUW-MDS-P3-1"
      ]
    },
    {
      "id": "TUW-MDS-CAR3",
      "title": "Knowledge Engineer & NLP Specialist",
      "description": "Aufbau strukturierter Wissensgraphen und semantischer Suchsysteme für Unternehmen.",
      "salary": "62.000 € - 90.000 €",
      "locations": [
        "Wien",
        "München",
        "Frankfurt"
      ],
      "skills": [
        "Knowledge Graphs",
        "NLP",
        "SPARQL"
      ],
      "prioIds": [
        "TUW-MDS-P2-1",
        "TUW-MDS-P2-2"
      ]
    }
  ]
});

// 10. TU Darmstadt — Master of Science (M.Sc.) Autonomous Systems (120 ECTS)
export const TUDA_AUTON_MSC: CurriculumDataset = buildMscProgram({
  "constName": "TUDA_AUTON_MSC",
  "prefix": "TUDA-MAUTON",
  "university": "TU Darmstadt",
  "faculty": "Fachbereich Informatik / Elektrotechnik",
  "degree": "Master of Science (M.Sc.) Autonomous Systems",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in Reinforcement Learning, Multi-Agenten-Systemen und Sensorfusion.",
  "fileName": "tu_darmstadt_msc_autonomous_systems_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Autonomous Driving",
    "Robot Learning",
    "Multi-Agent Systems",
    "Hessian.AI Research Center"
  ],
  "thesisTitle": "Master Thesis in Autonomous Systems",
  "core1": {
    "id": "TUDA-MAUTON-C1",
    "title": "Robot Learning & Policy Optimization",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "Reinforcement Learning in stetigen Zustandsräumen, Policy Search, Inverse RL (Jan Peters Schule).",
    "tags": [
      "Robot Learning",
      "RL",
      "Policy Search"
    ]
  },
  "core2": {
    "id": "TUDA-MAUTON-C2",
    "title": "Autonomous Systems Architecture & Control",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Regelungsarchitekturen für unbemannte Fahrzeuge, Trajektoriengenerierung, Stabilitätsanalyse.",
    "tags": [
      "Control",
      "Autonomy",
      "Trajectory"
    ]
  },
  "core3": {
    "id": "TUDA-MAUTON-C3",
    "title": "Multi-Agent Systems & Distributed Decision Making",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Spieltheorie, kooperative Planung, Konsensus, Schwarmsysteme und Verhandlungsprotokolle.",
    "tags": [
      "Multi-Agent",
      "Game Theory",
      "Swarm"
    ]
  },
  "core4": {
    "id": "TUDA-MAUTON-C4",
    "title": "Deep Learning for Autonomous Vehicles",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "End-to-End Fahrstrategien, Umfeldmodellierung, Occupancy Grids, LiDAR-Segmentierung.",
    "tags": [
      "Autonomous Driving",
      "Deep Learning",
      "LiDAR"
    ]
  },
  "seminar": {
    "id": "TUDA-MAUTON-SEM",
    "title": "Research Seminar Autonomous Systems",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Diskussion neuester Entwicklungen am hessian.AI Forschungszentrum für künstliche Intelligenz.",
    "tags": [
      "Seminar",
      "hessian.AI",
      "Autonomy"
    ]
  },
  "labProject": {
    "id": "TUDA-MAUTON-PRJ",
    "title": "Autonomous Systems Project Lab",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Praktische Realisierung autonomer Fahrfunktionen auf Forschungsfahrzeugen oder Robotern der TU Darmstadt.",
    "tags": [
      "Project Lab",
      "Autonomous Car",
      "Robotics"
    ]
  },
  "profiles": {
    "p1Name": "Autonomous Driving & Intelligent Vehicles",
    "p1Desc": "Fokus auf Automotive Software, HD-Karten, Trajektorienplanung und funktionale Sicherheit.",
    "p1Mods": [
      {
        "id": "TUDA-MAUTON-P1-1",
        "title": "Trajectory Planning for Automated Driving",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Frenet-Koordinaten, elastische Bänder, MPC für Ausweich- und Überholmanöver.",
        "tags": [
          "Planning",
          "Automotive",
          "MPC"
        ]
      },
      {
        "id": "TUDA-MAUTON-P1-2",
        "title": "Sensor Fusion & Object Tracking",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Unscented Kalman Filter, Mehrzielverfolgung (JPDA, MHT), Fusion von Kamera und Radar.",
        "tags": [
          "Sensor Fusion",
          "Tracking",
          "UKF"
        ]
      },
      {
        "id": "TUDA-MAUTON-P1-3",
        "title": "Safety Assurance for AI-based Driving",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "SOTIF (ISO 21448), Verifikation sicherer Fahrkorridore, Notbremsassistenten.",
        "tags": [
          "SOTIF",
          "Safety",
          "Verification"
        ]
      }
    ],
    "p2Name": "Robot Learning & Physical Interaction",
    "p2Desc": "Spezialisierung auf Roboter-Geschicklichkeit, haptische Interaktion und modellbasierte KI.",
    "p2Mods": [
      {
        "id": "TUDA-MAUTON-P2-1",
        "title": "Model-Based Reinforcement Learning",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Dyna-Architekturen, probabilistische Weltmodelle (PILCO), Proben-Effizienz in der Robotik.",
        "tags": [
          "Model-Based RL",
          "PILCO",
          "World Models"
        ]
      },
      {
        "id": "TUDA-MAUTON-P2-2",
        "title": "Dexterous Manipulation & Force Control",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Impedanz- und Admittanzregelung bei Kontakt mit unstrukturierten Objekten.",
        "tags": [
          "Manipulation",
          "Force Control",
          "Tactile"
        ]
      },
      {
        "id": "TUDA-MAUTON-P2-3",
        "title": "Imitation Learning & Behavioral Cloning",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Generative Adversarial Imitation Learning (GAIL), DAgger, Lernen aus Expertenvideos.",
        "tags": [
          "Imitation",
          "GAIL",
          "Cloning"
        ]
      }
    ],
    "p3Name": "Perception & Multi-Sensor Fusion",
    "p3Desc": "Neuronale Netze für Echtzeit-Wahrnehmung, SLAM und 3D-Szenenrekonstruktion.",
    "p3Mods": [
      {
        "id": "TUDA-MAUTON-P3-1",
        "title": "Visual SLAM & Real-time Perception",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Monokulares und stereoskopisches Visual SLAM, Loop Closure Detection.",
        "tags": [
          "Visual SLAM",
          "Perception"
        ]
      },
      {
        "id": "TUDA-MAUTON-P3-2",
        "title": "Point Cloud Deep Learning & 3D Object Detection",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "PointNet, VoxelNet, 3D Sparse Convolutions für präzise Objekterkennung.",
        "tags": [
          "PointNet",
          "3D Detection",
          "Point Clouds"
        ]
      },
      {
        "id": "TUDA-MAUTON-P3-3",
        "title": "Embedded Computing Platforms for Autonomous Systems",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Heterogene Rechensysteme (GPU, FPGA, TPU), echtzeitfähiges Scheduling.",
        "tags": [
          "Embedded Systems",
          "Real-Time",
          "Scheduling"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "TUDA-MAUTON-CAR1",
      "title": "Autonomous Driving Systems Engineer",
      "description": "Entwicklung von Trajektorienplanern und Sicherheitsfunktionen für Serienfahrzeuge.",
      "salary": "78.000 € - 110.000 €",
      "locations": [
        "Darmstadt",
        "Frankfurt",
        "Stuttgart",
        "München"
      ],
      "skills": [
        "C++",
        "ROS 2",
        "Planning",
        "Automotive Safety"
      ],
      "prioIds": [
        "TUDA-MAUTON-C4",
        "TUDA-MAUTON-P1-1",
        "TUDA-MAUTON-P1-2"
      ]
    },
    {
      "id": "TUDA-MAUTON-CAR2",
      "title": "Robot Learning Research Scientist",
      "description": "Erforschung neuer Lernverfahren zur Manipulation und Fortbewegung mobiler Roboter.",
      "salary": "75.000 € - 105.000 €",
      "locations": [
        "Darmstadt",
        "Tübingen",
        "München"
      ],
      "skills": [
        "Reinforcement Learning",
        "PyTorch",
        "Control Theory"
      ],
      "prioIds": [
        "TUDA-MAUTON-C1",
        "TUDA-MAUTON-P2-1"
      ]
    },
    {
      "id": "TUDA-MAUTON-CAR3",
      "title": "Sensor Fusion & Tracking Specialist",
      "description": "Design von Wahrnehmungs- und Tracking-Algorithmen für mobile Roboter und Logistikdrohnen.",
      "salary": "72.000 € - 102.000 €",
      "locations": [
        "Darmstadt",
        "Karlsruhe",
        "Nürnberg"
      ],
      "skills": [
        "Kalman Filtering",
        "Sensor Fusion",
        "LiDAR"
      ],
      "prioIds": [
        "TUDA-MAUTON-P1-2",
        "TUDA-MAUTON-P3-2"
      ]
    }
  ]
});

// 11. TU Berlin — Master of Science (M.Sc.) Computer Science (120 ECTS)
export const TUB_CS_MSC: CurriculumDataset = buildMscProgram({
  "constName": "TUB_CS_MSC",
  "prefix": "TUB-MCS",
  "university": "TU Berlin",
  "faculty": "Fakultät IV - Elektrotechnik und Informatik",
  "degree": "Master of Science (M.Sc.) Computer Science",
  "version": "StuPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in verteilten Systemen, IT-Sicherheit, Quantencomputing und maschinellem Lernen.",
  "fileName": "tu_berlin_msc_computer_science_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Distributed Systems",
    "Scalable Data Management",
    "Cybersecurity",
    "Berlin Tech Ecosystem"
  ],
  "thesisTitle": "Master Thesis in Computer Science",
  "core1": {
    "id": "TUB-MCS-C1",
    "title": "Advanced Distributed Systems & Middleware",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "Fehlertoleranz, Peer-to-Peer Systeme, Konsistenzmodelle, verteilter Speicher (Ceph, Cassandra).",
    "tags": [
      "Distributed Systems",
      "Consistency",
      "Cloud"
    ]
  },
  "core2": {
    "id": "TUB-MCS-C2",
    "title": "Scalable Data Management & Stream Engines",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Apache Flink (am Standort TU Berlin erfunden), Datenflussmodell, Stateful Stream Processing.",
    "tags": [
      "Apache Flink",
      "Streaming",
      "Big Data"
    ]
  },
  "core3": {
    "id": "TUB-MCS-C3",
    "title": "Advanced Cyber Security & Cryptography",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Netzwerksicherheit, Zero-Knowledge-Beweise, Post-Quanten-Kryptographie, Sicherheitsarchitekturen.",
    "tags": [
      "Security",
      "Cryptography",
      "Post-Quantum"
    ]
  },
  "core4": {
    "id": "TUB-MCS-C4",
    "title": "Machine Learning & Neural Information Processing",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Tiefe Netze, Explainable AI (LRP-Methode der TU Berlin / Bifold), Aufmerksamkeitsmechanismen.",
    "tags": [
      "Machine Learning",
      "XAI",
      "LRP",
      "Bifold"
    ]
  },
  "seminar": {
    "id": "TUB-MCS-SEM",
    "title": "Hot Topics in Computer Science Seminar",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Aktuelle wissenschaftliche Fragestellungen zu Cloud-Infrastrukturen und KI-Ethik.",
    "tags": [
      "Seminar",
      "Research",
      "Computer Science"
    ]
  },
  "labProject": {
    "id": "TUB-MCS-PRJ",
    "title": "Master Lab: Scalable Software Systems",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Konzeption und Bau eines hochskalierbaren verteilten Systems im Cloud-Labor der TU Berlin.",
    "tags": [
      "Software Lab",
      "Distributed Systems",
      "Flink"
    ]
  },
  "profiles": {
    "p1Name": "Distributed Systems & Cloud Computing",
    "p1Desc": "Fokus auf skalierbare Cloud-Infrastrukturen, Stream Processing und fehlertolerante Großrechnerarchitekturen.",
    "p1Mods": [
      {
        "id": "TUB-MCS-P1-1",
        "title": "Cloud Computing Architectures & Serverless",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "FaaS (Function as a Service), KNative, Kaltstart-Optimierung, Microservices-Muster.",
        "tags": [
          "Cloud",
          "Serverless",
          "Microservices"
        ]
      },
      {
        "id": "TUB-MCS-P1-2",
        "title": "Advanced Stream Analytics with Apache Flink",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Event-Time-Processing, Watermarks, Exactly-Once Semantik, Flink CEP.",
        "tags": [
          "Flink",
          "Streaming",
          "Analytics"
        ]
      },
      {
        "id": "TUB-MCS-P1-3",
        "title": "Operating Systems for Heterogeneous Clouds",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Virtualisierung, Unikernels, GPU-Virtualisierung und Ressourcenallokation.",
        "tags": [
          "OS",
          "Virtualization",
          "Cloud"
        ]
      }
    ],
    "p2Name": "Artificial Intelligence & Explainable AI",
    "p2Desc": "Spezialisierung auf maschinelles Lernen, Explainable AI (XAI) und wissenschaftliche Datenanalyse am BIFOLD.",
    "p2Mods": [
      {
        "id": "TUB-MCS-P2-1",
        "title": "Explainable AI & Interpretable Models",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Layer-wise Relevance Propagation (LRP), SHAP, Saliency Maps, ethische Validierung.",
        "tags": [
          "XAI",
          "LRP",
          "Explainability"
        ]
      },
      {
        "id": "TUB-MCS-P2-2",
        "title": "Deep Learning for Audio, Speech and Music",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Audio-Klassifikation, Sprachsynthese, WaveNet, Spektrogramm-Analyse mit CNNs.",
        "tags": [
          "Audio AI",
          "Speech",
          "Deep Learning"
        ]
      },
      {
        "id": "TUB-MCS-P2-3",
        "title": "Automated Machine Learning (AutoML)",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Hyperparameteroptimierung, Neural Architecture Search (NAS), Metageleitetes Lernen.",
        "tags": [
          "AutoML",
          "NAS",
          "Optimization"
        ]
      }
    ],
    "p3Name": "Cyber Security & Privacy",
    "p3Desc": "Sicherheit in vernetzten Systemen, System-Hardening, Penetration Testing und Privatsphäre.",
    "p3Mods": [
      {
        "id": "TUB-MCS-P3-1",
        "title": "Binary Exploitation & Reverse Engineering",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Ghidra, Pwntools, Return-Oriented Programming (ROP), Heap Exploitation.",
        "tags": [
          "Reverse Engineering",
          "ROP",
          "Binary"
        ]
      },
      {
        "id": "TUB-MCS-P3-2",
        "title": "Applied Cryptography & Secure Protocols",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "TLS 1.3, elliptische Kurven (ECC), Zero-Knowledge Proofs und Blockchain-Sicherheit.",
        "tags": [
          "Cryptography",
          "TLS",
          "ECC"
        ]
      },
      {
        "id": "TUB-MCS-P3-3",
        "title": "Hardware Security & Side-Channel Attacks",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Spectre, Meltdown, Power Analysis Angriffe und Countermeasures in Mikrochips.",
        "tags": [
          "Hardware Security",
          "Side-Channel",
          "Spectre"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "TUB-MCS-CAR1",
      "title": "Distributed Systems & Cloud Architect",
      "description": "Design robuster, hochskalierbarer Cloud-Plattformen für globale Startups und Konzerne.",
      "salary": "76.000 € - 108.000 €",
      "locations": [
        "Berlin",
        "München",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Kubernetes",
        "Apache Flink",
        "Distributed Systems",
        "Go/Java"
      ],
      "prioIds": [
        "TUB-MCS-C1",
        "TUB-MCS-C2",
        "TUB-MCS-P1-1"
      ]
    },
    {
      "id": "TUB-MCS-CAR2",
      "title": "Senior Cybersecurity Engineer",
      "description": "Schutz kritischer IT-Infrastrukturen vor fortschrittlichen Cyber-Angriffen (APT).",
      "salary": "75.000 € - 105.000 €",
      "locations": [
        "Berlin",
        "Frankfurt",
        "Köln"
      ],
      "skills": [
        "Penetration Testing",
        "Cryptography",
        "Network Security"
      ],
      "prioIds": [
        "TUB-MCS-C3",
        "TUB-MCS-P3-1",
        "TUB-MCS-P3-2"
      ]
    },
    {
      "id": "TUB-MCS-CAR3",
      "title": "XAI & Machine Learning Specialist",
      "description": "Entwicklung transparenter, regulatorisch konformer KI-Systeme für Medizin und Finanzen.",
      "salary": "74.000 € - 104.000 €",
      "locations": [
        "Berlin",
        "München",
        "Zürich"
      ],
      "skills": [
        "PyTorch",
        "XAI",
        "Deep Learning",
        "Python"
      ],
      "prioIds": [
        "TUB-MCS-C4",
        "TUB-MCS-P2-1"
      ]
    }
  ]
});

// 12. Universität Stuttgart — Master of Science (M.Sc.) Autonome Systeme (120 ECTS)
export const STG_AUTON_MSC: CurriculumDataset = buildMscProgram({
  "constName": "STG_AUTON_MSC",
  "prefix": "STG-MAUTON",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät 5: Informatik, Elektrotechnik und Informationstechnik",
  "degree": "Master of Science (M.Sc.) Autonome Systeme",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in Cyber Valley Machine Learning, Fahrzeugmechatronik und Mensch-Maschine-Interaktion.",
  "fileName": "uni_stuttgart_msc_autonome_systeme_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Cyber Valley Excellence",
    "Intelligent Robotics",
    "Automated Driving",
    "ARENA2036"
  ],
  "thesisTitle": "Master Thesis in Autonome Systeme",
  "core1": {
    "id": "STG-MAUTON-C1",
    "title": "Statistische Lernverfahren & Cyber Valley AI",
    "turnus": "WiSe",
    "sem": 1,
    "credits": 6,
    "content": "Bayessche Methoden, Gauß-Prozesse, Kernverfahren, Maschinelles Lernen für physikalische Systeme.",
    "tags": [
      "Cyber Valley",
      "Machine Learning",
      "Gaussian Processes"
    ]
  },
  "core2": {
    "id": "STG-MAUTON-C2",
    "title": "Echtzeit-Regelungstheorie für Roboter",
    "turnus": "WiSe+SoSe",
    "sem": 1,
    "credits": 6,
    "content": "Robuste Regelung, Zustandsschätzung, nichtlineare Regler, Ljapunow-Stabilität.",
    "tags": [
      "Control",
      "Robotics",
      "Stability",
      "Lyapunov"
    ]
  },
  "core3": {
    "id": "STG-MAUTON-C3",
    "title": "Rechnersehen für Autonome Systeme",
    "turnus": "SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Optischer Fluss, monokulare Tiefenschätzung, semantische Segmentierung, Visual Odometry.",
    "tags": [
      "Computer Vision",
      "Visual Odometry",
      "Deep Learning"
    ]
  },
  "core4": {
    "id": "STG-MAUTON-C4",
    "title": "Systemarchitekturen autonomer Fahrzeuge",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 6,
    "content": "Sensorarchitekturen, Drive-by-Wire, Redundanzkonzepte, Vernetztes Fahren (V2X).",
    "tags": [
      "Automotive",
      "V2X",
      "Drive-by-Wire"
    ]
  },
  "seminar": {
    "id": "STG-MAUTON-SEM",
    "title": "Cyber Valley Seminar Autonome Systeme",
    "turnus": "WiSe+SoSe",
    "sem": 2,
    "credits": 5,
    "content": "Forschungskolloquium mit Forschern aus dem Max-Planck-Institut für Intelligente Systeme und Cyber Valley.",
    "tags": [
      "Seminar",
      "Cyber Valley",
      "MPI-IS"
    ]
  },
  "labProject": {
    "id": "STG-MAUTON-PRJ",
    "title": "Praktikum Autonome Systeme (ARENA2036)",
    "turnus": "WiSe+SoSe",
    "sem": 3,
    "credits": 10,
    "content": "Interdisziplinäres Projekt im Innovationscampus ARENA2036 zu Industrie-4.0-Robotik oder autonomem Fahren.",
    "tags": [
      "ARENA2036",
      "Lab",
      "Autonomous Driving"
    ]
  },
  "profiles": {
    "p1Name": "Autonome Fahrzeuge & Fahrerassistenz",
    "p1Desc": "Fokus auf Automotive Software, HD-Maps, Trajektorienplanung und funktionale Sicherheit bei Daimler & Bosch.",
    "p1Mods": [
      {
        "id": "STG-MAUTON-P1-1",
        "title": "Trajektorienplanung & Verhaltensgenerierung",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Planung in kontinuierlichen Konfigurationsräumen, Kollisionsvermeidung, Autobahn-Assistenten.",
        "tags": [
          "Planning",
          "Collision Avoidance",
          "Automotive"
        ]
      },
      {
        "id": "STG-MAUTON-P1-2",
        "title": "Radarsensorik & Fahrerassistenzsysteme",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "77 GHz Radar, Nahbereichs- und Fernbereichsradar, adaptive Abstandsregelung (ACC).",
        "tags": [
          "Radar",
          "ADAS",
          "Sensors"
        ]
      },
      {
        "id": "STG-MAUTON-P1-3",
        "title": "Funktionale Sicherheit im Automobil (ISO 26262)",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "ASIL-Klassifizierung, Gefahrenanalyse und Risikobewertung (HARA), FMEA/FTA.",
        "tags": [
          "ISO 26262",
          "ASIL",
          "Functional Safety"
        ]
      }
    ],
    "p2Name": "Kognitive Robotik & Bildverarbeitung",
    "p2Desc": "Spezialisierung auf Roboterwahrnehmung, mobile Manipulation und intuitive Mensch-Roboter-Interaktion.",
    "p2Mods": [
      {
        "id": "STG-MAUTON-P2-1",
        "title": "3D-Erfassung & Geometrische Modellierung",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "Punktwolkenanalyse, Oberflächenrekonstruktion, ICP-Registrierung und Mesh-Verarbeitung.",
        "tags": [
          "Point Clouds",
          "3D Mesh",
          "ICP"
        ]
      },
      {
        "id": "STG-MAUTON-P2-2",
        "title": "Roboter-Manipulation & Greifplanung",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Kraftgeregeltes Fügen, Greifen unbekannter Objekte, Taktilsensorik.",
        "tags": [
          "Manipulation",
          "Grasping",
          "Tactile"
        ]
      },
      {
        "id": "STG-MAUTON-P2-3",
        "title": "Mensch-Roboter-Kooperation in der Produktion",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Sichere Arbeitsräume, Handführung, ergonomische Montageassistenz.",
        "tags": [
          "Cobots",
          "HRI",
          "Production"
        ]
      }
    ],
    "p3Name": "Cyber-physische Systeme & Embedded AI",
    "p3Desc": "Eingebettete Steuergeräte, Hardware-in-the-Loop Simulation und fehlertolerante Vernetzung.",
    "p3Mods": [
      {
        "id": "STG-MAUTON-P3-1",
        "title": "Echtzeitkommunikation & Automotive Ethernet",
        "turnus": "WiSe",
        "sem": 1,
        "credits": 6,
        "content": "CAN-FD, FlexRay, Automotive Ethernet (100BASE-T1), TSN (Time-Sensitive Networking).",
        "tags": [
          "Ethernet",
          "TSN",
          "CAN-FD",
          "Networks"
        ]
      },
      {
        "id": "STG-MAUTON-P3-2",
        "title": "Hardware-in-the-Loop (HiL) Testverfahren",
        "turnus": "SoSe",
        "sem": 2,
        "credits": 6,
        "content": "Prüfstandsautomatisierung, dSPACE-Systeme, Fehlersimulation und Restbussimulation.",
        "tags": [
          "HiL",
          "dSPACE",
          "Testing"
        ]
      },
      {
        "id": "STG-MAUTON-P3-3",
        "title": "Embedded Edge AI auf automobilen Steuergeräten",
        "turnus": "WiSe+SoSe",
        "sem": 3,
        "credits": 6,
        "content": "Inferenzoptimierung auf AURIX-Mikrocontrollern und automotive-zertifizierten SoCs.",
        "tags": [
          "AURIX",
          "Edge AI",
          "ECU"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "STG-MAUTON-CAR1",
      "title": "Senior Automotive Software Engineer",
      "description": "Entwicklung hochautomatisierter Fahrfunktionen bei führenden Herstellern und Zulieferern.",
      "salary": "77.000 € - 110.000 €",
      "locations": [
        "Stuttgart",
        "Sindelfingen",
        "Weissach",
        "München"
      ],
      "skills": [
        "C++",
        "ROS 2",
        "ADAS",
        "ISO 26262"
      ],
      "prioIds": [
        "STG-MAUTON-C4",
        "STG-MAUTON-P1-1",
        "STG-MAUTON-P1-3"
      ]
    },
    {
      "id": "STG-MAUTON-CAR2",
      "title": "Cyber Valley AI Researcher",
      "description": "Forschung an modernen datengetriebenen Algorithmen für Robotik und autonome Systeme.",
      "salary": "74.000 € - 105.000 €",
      "locations": [
        "Stuttgart",
        "Tübingen",
        "Karlsruhe"
      ],
      "skills": [
        "Gaussian Processes",
        "Machine Learning",
        "PyTorch"
      ],
      "prioIds": [
        "STG-MAUTON-C1",
        "STG-MAUTON-C3"
      ]
    },
    {
      "id": "STG-MAUTON-CAR3",
      "title": "Robotics & Automation Specialist",
      "description": "Konzeptionierung flexibler kollaborativer Roboterzellen für die intelligente Fabrik.",
      "salary": "73.000 € - 102.000 €",
      "locations": [
        "Stuttgart",
        "Esslingen",
        "Göppingen"
      ],
      "skills": [
        "Cobots",
        "Computer Vision",
        "Control Theory"
      ],
      "prioIds": [
        "STG-MAUTON-C2",
        "STG-MAUTON-P2-2"
      ]
    }
  ]
});
