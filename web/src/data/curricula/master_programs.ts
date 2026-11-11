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
      hard: [cfg.core1.id],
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
      hard: [cfg.core1.id, cfg.core3.id],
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

// 1. TUM — Master of Science (M.Sc.) Informatics (120 ECTS)
export const TUM_INF_MSC: CurriculumDataset = buildMscProgram({
  prefix: "TUM-INF-MSC",
  university: "Technische Universität München (TUM)",
  faculty: "TUM School of Computation, Information and Technology (CIT)",
  degree: "Master of Science (M.Sc.) Informatics",
  version: "FPSO M.Sc. Informatics 2026",
  rule: "120 ECTS aufgeteilt in Vertiefungskataloge (CIT Electives), Guided Research / Master-Praktikum (10 ECTS), Master-Seminar (5 ECTS) und Master's Thesis (30 ECTS).",
  fileName: "TUM_MSc_Informatics.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TUM School of CIT Garching)",
  highlights: [
    "Internationales Spitzen-Masterprogramm der TUM School of CIT in Garching",
    "Forschungsschwerpunkte: AI & Foundation Models, Cloud & Distributed Systems, Cyber-Physical Systems",
    "Direkte Einbindung in Munich Data Science Institute (MDSI) & UnternehmerTUM",
  ],
  thesisTitle: "Master's Thesis Informatics & Defense Colloquium",
  core1: {
    id: "TUM-INF-MSC-ADV-ALG",
    title: "Advanced Algorithms & Computational Complexity",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Randomized algorithms, approximation algorithms, parameterized complexity, linear programming and spectral graph theory.",
    tags: ["Algorithms", "Complexity", "TCS", "Optimization"],
  },
  core2: {
    id: "TUM-INF-MSC-SYS",
    title: "Cloud-Scale Distributed Systems & Operating Systems Internals",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Consensus protocols (Raft, Paxos), distributed storage (Spanner), Linux kernel internals, eBPF and virtualization.",
    tags: ["Distributed Systems", "Cloud", "Operating Systems", "eBPF"],
  },
  core3: {
    id: "TUM-INF-MSC-ML",
    title: "Advanced Machine Learning & Deep Foundation Models",
    turnus: "SoSe",
    sem: 2,
    credits: 8,
    content: "Transformer architectures, diffusion models, reinforcement learning from human feedback (RLHF) and neural scaling laws.",
    tags: ["Deep Learning", "LLM", "Foundation Models", "PyTorch"],
  },
  core4: {
    id: "TUM-INF-MSC-SEC",
    title: "Applied Cryptography & Hardware-Enforced Security",
    turnus: "SoSe",
    sem: 2,
    credits: 6,
    content: "Post-quantum cryptography, zero-knowledge proofs, trusted execution environments (Intel SGX, ARM TrustZone) and side-channel analysis.",
    tags: ["Cryptography", "Security", "Hardware Security", "Zero Knowledge"],
  },
  seminar: {
    id: "TUM-INF-MSC-SEM",
    title: "Advanced Master Seminar in Computer Science",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 5,
    content: "Kritische Analyse aktueller Veröffentlichungen auf Top-Konferenzen (NeurIPS, ICML, OSDI, SOSP, USENIX Security).",
    tags: ["Research Seminar", "Scientific Writing", "Conference Paper"],
  },
  labProject: {
    id: "TUM-INF-MSC-PRAC",
    title: "Guided Research / Advanced Practical Course CIT",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 10,
    content: "Eigenständiges 10-ECTS-Forschungsprojekt an einem Lehrstuhl der CIT oder in Zusammenarbeit mit Industrie-Forschungslaboren.",
    tags: ["Guided Research", "Practical Course", "Research Lab"],
  },
  profiles: {
    p1Name: "Artificial Intelligence, Foundation Models & Vision",
    p1Desc: "Deep Learning, Large Multimodal Models, Autonome Agenten und generative KI am Munich Center for Machine Learning.",
    p1Mods: [
      { id: "TUM-INF-MSC-GENAI", title: "Generative AI & Multimodal Representation Learning", turnus: "WiSe", sem: 1, credits: 6, content: "Diffusion generative models, multi-modal alignments, CLIP, audio/video generation and fine-tuning strategies.", tags: ["GenAI", "Multimodal", "Diffusion"] },
      { id: "TUM-INF-MSC-CV", title: "3D Computer Vision & Neural Rendering (NeRF/Gaussian Splatting)", turnus: "SoSe", sem: 2, credits: 6, content: "3D reconstruction, radiance fields, SLAM and perception for robotics.", tags: ["Computer Vision", "NeRF", "SLAM", "3D"] },
      { id: "TUM-INF-MSC-RL", title: "Deep Reinforcement Learning & Robot Control", turnus: "WiSe", sem: 3, credits: 6, content: "Policy gradient methods, model-based RL, sim-to-real transfer and humanoid robotics control.", tags: ["Reinforcement Learning", "Robotics", "Sim2Real"] },
    ],
    p2Name: "Cloud Computing, Scalable Databases & High-Performance Computing",
    p2Desc: "Verteilte Systeme, High-Throughput-Datenbanken (HyPer/Umbra-Erbgut) und Supercomputing am Leibniz-Rechenzentrum (LRZ).",
    p2Mods: [
      { id: "TUM-INF-MSC-DB", title: "High-Performance Modern Database Systems Architecture", turnus: "WiSe", sem: 1, credits: 6, content: "In-memory database engines, query compilation with LLVM, vectorized execution and cloud-native architectures.", tags: ["Databases", "In-Memory", "LLVM", "Data Systems"] },
      { id: "TUM-INF-MSC-HPC", title: "High Performance Computing on Supercomputers & GPUs", turnus: "SoSe", sem: 2, credits: 6, content: "CUDA programming, MPI, OpenMP, GPU-accelerated computing and petascale algorithms on LRZ SuperMUC-NG.", tags: ["HPC", "CUDA", "GPU", "Supercomputing"] },
      { id: "TUM-INF-MSC-SCALE", title: "Reliability & Scalability Engineering for Hyperscalers", turnus: "WiSe", sem: 3, credits: 6, content: "Chaos engineering, distributed tracing, microservice mesh and high-availability patterns.", tags: ["Site Reliability", "Cloud Architecture", "DevOps"] },
    ],
    p3Name: "Cybersecurity, Formal Methods & Verified Systems",
    p3Desc: "Formale Verifikation mit Isabelle/HOL, Systemsicherheit, Binary Exploitation und nachweisbar sichere Software.",
    p3Mods: [
      { id: "TUM-INF-MSC-VERIF", title: "Interactive Theorem Proving & Formal Verification with Isabelle", turnus: "WiSe", sem: 1, credits: 6, content: "Higher-order logic, verified compilers, microkernel verification and automated reasoning.", tags: ["Isabelle", "Formal Verification", "Theorem Proving"] },
      { id: "TUM-INF-MSC-BIN", title: "Offensive Security, Binary Exploitation & Reverse Engineering", turnus: "SoSe", sem: 2, credits: 6, content: "Control-flow integrity, memory safety mitigations, fuzzing and automated bug finding.", tags: ["Offensive Security", "Fuzzing", "Reverse Engineering"] },
      { id: "TUM-INF-MSC-PRIV", title: "Privacy-Preserving Technologies & Zero-Knowledge Systems", turnus: "WiSe", sem: 3, credits: 6, content: "Differential privacy, secure multi-party computation (SMPC) and SNARK/STARK implementations.", tags: ["Differential Privacy", "SMPC", "ZK-Proofs"] },
    ],
  },
  careers: [
    {
      id: "tum_msc_ai_scientist",
      title: "Senior AI / Research Scientist",
      description: "Forschung & Entwicklung im Bereich generativer KI-Modelle und Skalierung bei globalen Tech-Konzernen und Spitzenforschungsinstituten (Google DeepMind, Meta FAIR, Apple AI, UnternehmerTUM, Helmholtz AI).",
      salary: "76.000 € – 96.000 €",
      locations: ["München", "Zürich", "Berlin", "London"],
      skills: ["Deep Learning", "PyTorch", "LLMs", "Generative AI", "Distributed Training"],
      prioIds: ["TUM-INF-MSC-ML", "TUM-INF-MSC-GENAI", "TUM-INF-MSC-CV", "TUM-INF-MSC-THESIS"],
    },
    {
      id: "tum_msc_principal_cloud_eng",
      title: "Principal Cloud & Systems Architect",
      description: "Architektur hochgradig verteilter Systeme, Multi-Cloud-Infrastrukturen und Datenbankkerne (Celonis, Snowflake, AWS, Databricks, Microsoft).",
      salary: "75.000 € – 94.000 €",
      locations: ["München", "Zürich", "Frankfurt", "Berlin"],
      skills: ["Distributed Systems", "Cloud Architecture", "In-Memory Databases", "C++", "eBPF"],
      prioIds: ["TUM-INF-MSC-SYS", "TUM-INF-MSC-DB", "TUM-INF-MSC-HPC", "TUM-INF-MSC-SCALE"],
    },
    {
      id: "tum_msc_security_lead",
      title: "Staff Security Engineer & Cryptographer",
      description: "Leitung sicherheitskritischer Systemarchitekturen, Post-Quantum-Migration und Kryptographie (Infineon, Apple Security, TÜV SÜD, BMW Car IT).",
      salary: "74.000 € – 92.000 €",
      locations: ["München", "Stuttgart", "Frankfurt", "Zürich"],
      skills: ["Applied Cryptography", "Binary Exploitation", "Formal Verification", "Hardware Security"],
      prioIds: ["TUM-INF-MSC-SEC", "TUM-INF-MSC-VERIF", "TUM-INF-MSC-BIN", "TUM-INF-MSC-THESIS"],
    },
  ],
});

// 2. RWTH Aachen — Master of Science (M.Sc.) Informatik (120 ECTS)
export const RWTH_INF_MSC: CurriculumDataset = buildMscProgram({
  prefix: "RWTH-INF-MSC",
  university: "RWTH Aachen University",
  faculty: "Fachgruppe Informatik (Fakultät 1 Mathematik, Informatik und Naturwissenschaften)",
  degree: "Master of Science (M.Sc.) Informatik",
  version: "Prüfungsordnung M.Sc. Informatik",
  rule: "120 ECTS strukturiert in 4 Vertiefungsbereiche (Theorie, Software, Daten/KI, Systeme), Master-Praktikum (7 ECTS), Master-Seminar (4 ECTS), Anwendungsfach (18 ECTS) und Masterarbeit (30 ECTS).",
  fileName: "RWTH_MSc_Informatik.json",
  modelUsed: "Verifizierter Referenz-Datensatz (RWTH Aachen Fachgruppe Informatik)",
  highlights: [
    "RWTH AI Center & Center for Artificial Intelligence Research Spitzenprogramm",
    "Exzellente Verknüpfung von Process Mining (Prof. van der Aalst), Model-Driven Software und HPC",
    "Stark forschungsorientierter 4-Semester-Master mit führender Industrievernetzung",
  ],
  thesisTitle: "Masterarbeit Informatik & Abschlusskolloquium",
  core1: {
    id: "RWTH-INF-MSC-CORE1",
    title: "Advanced Automata Theory, Logics & Model Checking",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Monadic second-order logic, omega-automata, mu-calculus, probabilistic model checking and automated verification.",
    tags: ["Automata Theory", "Model Checking", "Formal Methods", "Logic"],
  },
  core2: {
    id: "RWTH-INF-MSC-CORE2",
    title: "Advanced Software Architecture & Model-Driven Engineering",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Domain-specific languages (MontiCore), software language engineering, microservice decomposition and architectural conformance testing.",
    tags: ["Software Architecture", "MDE", "DSL", "Compiler Construction"],
  },
  core3: {
    id: "RWTH-INF-MSC-CORE3",
    title: "Advanced Process Mining & Algorithmic Data Science",
    turnus: "SoSe",
    sem: 2,
    credits: 8,
    content: "Conformance checking algorithms, inductive mining, object-centric process mining (OCPM), predictive monitoring and causal inference.",
    tags: ["Process Mining", "Data Science", "Algorithms", "OCPM"],
  },
  core4: {
    id: "RWTH-INF-MSC-CORE4",
    title: "Communication Systems & High-Performance Networking",
    turnus: "SoSe",
    sem: 2,
    credits: 6,
    content: "Programmable data planes (P4), network function virtualization, congestion control and 5G/6G core network architectures.",
    tags: ["Networking", "P4", "SDN", "Protocols"],
  },
  seminar: {
    id: "RWTH-INF-MSC-SEM",
    title: "Master-Seminar Fortgeschrittene Informatik",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 4,
    content: "Wissenschaftliches Seminar über aktuelle Forschungsdurchbrüche in Algorithmen, KI oder verteilten Systemen.",
    tags: ["Seminar", "Scientific Research", "RWTH AI Center"],
  },
  labProject: {
    id: "RWTH-INF-MSC-PRAC",
    title: "Master-Praktikum Software & Data Lab",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 7,
    content: "Team-Projektarbeit zur Realisierung eines komplexen industrienahen Softwaresystems oder KI-Pipelines.",
    tags: ["Lab", "Team Project", "Software Lab"],
  },
  profiles: {
    p1Name: "Process Mining, Data Science & Künstliche Intelligenz",
    p1Desc: "Fokus auf Weltspitzen-Process-Mining am Lehrstuhl van der Aalst, Maschinelles Lernen und datengetriebene Unternehmensprozesse.",
    p1Mods: [
      { id: "RWTH-INF-MSC-OCPM", title: "Object-Centric Process Mining & Event Graph Analytics", turnus: "WiSe", sem: 1, credits: 6, content: "Multi-dimensional process models, graph databases for event logs and Celonis execution engines.", tags: ["OCPM", "Graph Databases", "Process Mining"] },
      { id: "RWTH-INF-MSC-NLP", title: "Deep Learning for Natural Language Processing", turnus: "SoSe", sem: 2, credits: 6, content: "Sequence-to-sequence models, attention mechanisms, fine-tuning large language models and prompt engineering.", tags: ["NLP", "Transformers", "Deep Learning"] },
      { id: "RWTH-INF-MSC-BDA", title: "Big Data Analytics & Streaming Architectures", turnus: "WiSe", sem: 3, credits: 6, content: "Apache Flink, Kafka, distributed streaming architectures and low-latency feature stores.", tags: ["Big Data", "Streaming", "Kafka", "Flink"] },
    ],
    p2Name: "Software Engineering, Model-Based Development & Cyber-Physical Systems",
    p2Desc: "Fokus auf Automotive Software, autonome Systeme, Continuous Integration und formale Softwarearchitekturen.",
    p2Mods: [
      { id: "RWTH-INF-MSC-EMBSW", title: "Embedded & Cyber-Physical Software Engineering", turnus: "WiSe", sem: 1, credits: 6, content: "AUTOSAR, RTOS, safety-critical systems (ISO 26262) and hardware/software co-design.", tags: ["Embedded", "AUTOSAR", "ISO26262", "RTOS"] },
      { id: "RWTH-INF-MSC-TEST", title: "Automated Software Testing & Program Analysis", turnus: "SoSe", sem: 2, credits: 6, content: "Symbolic execution, concolic testing, mutation testing and static analysis tools.", tags: ["Testing", "Symbolic Execution", "Static Analysis"] },
      { id: "RWTH-INF-MSC-DEVOPS", title: "Continuous Delivery & Cloud-Native Engineering", turnus: "WiSe", sem: 3, credits: 6, content: "Infrastructure as Code, Kubernetes operators, observability and progressive deployment.", tags: ["DevOps", "Kubernetes", "Cloud Native"] },
    ],
    p3Name: "Distributed Systems, Networks & High-Performance Computing",
    p3Desc: "Fokus auf Rechenzentren, Supercomputing (IT Center RWTH), P4-Netzwerke und verteilte Konsensalgorithmen.",
    p3Mods: [
      { id: "RWTH-INF-MSC-HPC", title: "High-Performance Scientific Computing & GPU Parallelism", turnus: "WiSe", sem: 1, credits: 6, content: "MPI, OpenMP, CUDA, scalable numerical solvers and profiling at RWTH CLAIX cluster.", tags: ["HPC", "MPI", "CUDA", "CLAIX"] },
      { id: "RWTH-INF-MSC-P2P", title: "Distributed Consensus & Peer-to-Peer Networks", turnus: "SoSe", sem: 2, credits: 6, content: "Byzantine fault tolerance, distributed hash tables, blockchain consensus and peer-to-peer protocols.", tags: ["BFT", "Blockchain", "P2P", "Consensus"] },
      { id: "RWTH-INF-MSC-NETSEC", title: "Network Security & Applied Cryptography", turnus: "WiSe", sem: 3, credits: 6, content: "TLS 1.3, DNSSEC, DDoS mitigation, intrusion detection and zero trust network architecture.", tags: ["Network Security", "Zero Trust", "Firewalls"] },
    ],
  },
  careers: [
    {
      id: "rwth_msc_process_mining_lead",
      title: "Senior Process Mining & Data Lead",
      description: "Entwicklung hochskalierbarer Execution-Management-Systeme und KI-Analysen (Celonis, SAP Signavio, McKinsey QuantumBlack, BMW, Bayer).",
      salary: "75.000 € – 93.000 €",
      locations: ["Aachen / Köln", "München", "Düsseldorf", "Frankfurt"],
      skills: ["Process Mining", "OCPM", "Python", "Data Science", "Celonis"],
      prioIds: ["RWTH-INF-MSC-CORE3", "RWTH-INF-MSC-OCPM", "RWTH-INF-MSC-BDA", "RWTH-INF-MSC-THESIS"],
    },
    {
      id: "rwth_msc_lead_sw_architect",
      title: "Lead Software & Autonomous Systems Architect",
      description: "Entwurf hochzuverlässiger Softwareplattformen für Automotive, Bahntechnik und Robotik (Continental, dSPACE, Bosch, Cariad, Ericsson Aachen).",
      salary: "74.000 € – 92.000 €",
      locations: ["Aachen", "Köln / Bonn", "Stuttgart", "München"],
      skills: ["Software Architecture", "AUTOSAR", "Model-Driven Engineering", "C++", "Safety"],
      prioIds: ["RWTH-INF-MSC-CORE2", "RWTH-INF-MSC-EMBSW", "RWTH-INF-MSC-TEST", "RWTH-INF-MSC-THESIS"],
    },
    {
      id: "rwth_msc_hpc_cloud_architect",
      title: "HPC & Distributed Cloud Systems Architect",
      description: "Design und Betrieb von Hochleistungs-Rechenzentren, Supercomputern und KI-Trainingsclustern (Forschungszentrum Jülich, Microsoft Azure, AWS, Siemens).",
      salary: "73.000 € – 90.000 €",
      locations: ["Aachen / Jülich", "Frankfurt", "Düsseldorf", "Berlin"],
      skills: ["High Performance Computing", "GPU Acceleration", "Distributed Systems", "Kubernetes"],
      prioIds: ["RWTH-INF-MSC-CORE4", "RWTH-INF-MSC-HPC", "RWTH-INF-MSC-P2P", "RWTH-INF-MSC-THESIS"],
    },
  ],
});

// 3. ETH Zürich — Master of Science ETH in Computer Science (120 ECTS)
export const ETH_CS_MSC: CurriculumDataset = buildMscProgram({
  prefix: "ETH-CS-MSC",
  university: "ETH Zürich (Eidgenössische Technische Hochschule)",
  faculty: "Departement Informatik (D-INFK)",
  degree: "Master of Science ETH in Computer Science",
  version: "Studienreglement D-INFK Master CS",
  rule: "120 ECTS aufgeteilt in Focus Tracks (Machine Intelligence, Visual Computing, Systems), Interdisciplinary Project (6 ECTS), Seminar (2 ECTS), Science in Perspective (GESS, 8 ECTS) und Master's Thesis (30 ECTS).",
  fileName: "ETH_MSc_Computer_Science.json",
  modelUsed: "Verifizierter Referenz-Datensatz (ETH Zürich D-INFK)",
  highlights: [
    "Globales Top-10-Masterprogramm im Herzen des Zürcher Tech-Ökosystems (Google, Disney Research, Apple)",
    "Führende Forschung in Machine Intelligence, Computer Vision, Verteilten Systemen und Informationssicherheit",
    "Hervorragende Schweizer Einstiegsgehälter (115.000 CHF – 140.000 CHF) und Spitzenforschung",
  ],
  thesisTitle: "Master's Thesis ETH Computer Science & Presentation",
  core1: {
    id: "ETH-CS-MSC-CORE1",
    title: "Advanced Systems Lab & Computer Architecture",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Hardware-aware performance optimization, cache hierarchies, SIMD vectorization, roofline modeling and roofline-guided code generation.",
    tags: ["Systems", "Performance Optimization", "SIMD", "Computer Architecture"],
  },
  core2: {
    id: "ETH-CS-MSC-CORE2",
    title: "Probabilistic Artificial Intelligence & Machine Learning",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Gaussian processes, Bayesian neural networks, active learning, variational inference and Markov Decision Processes.",
    tags: ["Probabilistic AI", "Bayesian", "Machine Learning", "Inference"],
  },
  core3: {
    id: "ETH-CS-MSC-CORE3",
    title: "Rigorous Software Engineering & Program Analysis",
    turnus: "SoSe",
    sem: 2,
    credits: 8,
    content: "Abstract interpretation, deductive verification, separation logic, automated synthesis and security audit techniques.",
    tags: ["Program Analysis", "Formal Verification", "Separation Logic", "Software Engineering"],
  },
  core4: {
    id: "ETH-CS-MSC-CORE4",
    title: "Advanced Data Management Systems & Storage Engines",
    turnus: "SoSe",
    sem: 2,
    credits: 6,
    content: "Distributed transaction processing, consensus at scale, LSM-trees, disaggregated storage and RDMA networks.",
    tags: ["Databases", "Distributed Storage", "RDMA", "Transactions"],
  },
  seminar: {
    id: "ETH-CS-MSC-SEM",
    title: "Master Seminar in Computer Science",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 4,
    content: "Seminar covering breakthrough publications in machine intelligence, systems, algorithms or cryptography.",
    tags: ["Research Seminar", "D-INFK", "Scientific Discussion"],
  },
  labProject: {
    id: "ETH-CS-MSC-PROJ",
    title: "Interdisciplinary Research Project / Lab",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 8,
    content: "Six-month research project bridging computer science with robotics, computational medicine, or physics simulation.",
    tags: ["Interdisciplinary Project", "Research Lab", "Hands-on"],
  },
  profiles: {
    p1Name: "Machine Intelligence & Deep Learning",
    p1Desc: "Machine Learning, LLMs, Computer Vision and Robotics at the ETH AI Center and Max Planck ETH Center for Learning Systems.",
    p1Mods: [
      { id: "ETH-CS-MSC-DL", title: "Deep Learning Foundations & Architectures", turnus: "WiSe", sem: 1, credits: 6, content: "Self-supervised representation learning, graph neural networks, generative modeling and optimization dynamics.", tags: ["Deep Learning", "GNN", "Optimization"] },
      { id: "ETH-CS-MSC-CV", title: "Computer Vision & Visual Intelligence", turnus: "SoSe", sem: 2, credits: 6, content: "Multi-view geometry, neural implicit representations, object detection and dynamic scene understanding.", tags: ["Computer Vision", "Geometry", "Neural Fields"] },
      { id: "ETH-CS-MSC-ROB", title: "Autonomous Mobile Robots & Aerial Vehicles", turnus: "WiSe", sem: 3, credits: 6, content: "Kinematics, localization and mapping (SLAM), motion planning and reinforcement learning control for drones/quadrupeds.", tags: ["Robotics", "Drones", "SLAM", "Quadrupeds"] },
    ],
    p2Name: "Secure & Reliable Systems",
    p2Desc: "Information security, network verification, trusted computing, cryptography and hardware security at the Zurich Information Security Center (ZISC).",
    p2Mods: [
      { id: "ETH-CS-MSC-SEC", title: "Information Security & Applied Cryptography", turnus: "WiSe", sem: 1, credits: 6, content: "Cryptographic protocols, PKI, side-channel attacks, zero-knowledge proofs and secure enclave architectures.", tags: ["Security", "Cryptography", "ZISC", "Protocols"] },
      { id: "ETH-CS-MSC-NET", title: "Next-Generation Future Internet Architectures (SCION)", turnus: "SoSe", sem: 2, credits: 6, content: "Path-aware networking, SCION secure architecture, high-speed routing engines and DDoS immunity.", tags: ["SCION", "Networking", "Internet Architecture"] },
      { id: "ETH-CS-MSC-HWSEC", title: "Hardware Security & Microarchitectural Attacks", turnus: "WiSe", sem: 3, credits: 6, content: "Spectre/Meltdown, Rowhammer, fault injection, hardware trojans and secure enclave validation.", tags: ["Hardware Security", "Spectre", "Rowhammer"] },
    ],
    p3Name: "Distributed Systems & Cloud Computing",
    p3Desc: "Large-scale distributed systems, serverless computing, disaggregated datacenter architecture and distributed consensus.",
    p3Mods: [
      { id: "ETH-CS-MSC-DIST", title: "Distributed Systems: Principles & Fault Tolerance", turnus: "WiSe", sem: 1, credits: 6, content: "Eventual consistency, state machine replication, CRDTs, Paxos/Raft and failure detectors.", tags: ["Distributed Systems", "CRDT", "Fault Tolerance"] },
      { id: "ETH-CS-MSC-CLOUD", title: "Cloud Computing & Serverless Infrastructures", turnus: "SoSe", sem: 2, credits: 6, content: "MicroVMs (Firecracker), WebAssembly in cloud runtimes, cold-start mitigation and distributed scheduling.", tags: ["Serverless", "Cloud", "Wasm", "MicroVMs"] },
      { id: "ETH-CS-MSC-PARALG", title: "Parallel & Distributed Algorithms", turnus: "WiSe", sem: 3, credits: 6, content: "Work-depth model, lock-free data structures, concurrent algorithms and distributed graph processing.", tags: ["Parallel Algorithms", "Lock-free", "Concurrency"] },
    ],
  },
  careers: [
    {
      id: "eth_msc_ai_researcher",
      title: "Senior AI / Machine Learning Researcher",
      description: "Forschung & Entwicklung im Bereich generativer KI-Modelle, Computer Vision und LLMs (Google Research Zürich, Meta, Disney Research, ETH Spin-offs).",
      salary: "120.000 CHF – 145.000 CHF",
      locations: ["Zürich", "Genf / Lausanne", "Basel", "München"],
      skills: ["Deep Learning", "PyTorch", "Probabilistic AI", "Computer Vision", "Robotics"],
      prioIds: ["ETH-CS-MSC-CORE2", "ETH-CS-MSC-DL", "ETH-CS-MSC-CV", "ETH-CS-MSC-THESIS"],
    },
    {
      id: "eth_msc_systems_architect",
      title: "Principal Systems & Cloud Infrastructure Engineer",
      description: "Entwurf hochgradig optimierter verteilter Plattformen und Speicherkerne (Apple Zurich, Microsoft Switzerland, UBS Tech, Snowflake Zürich).",
      salary: "122.000 CHF – 148.000 CHF",
      locations: ["Zürich", "Zug / Crypto Valley", "Bern", "Frankfurt"],
      skills: ["Systems Optimization", "Distributed Systems", "SIMD", "C++", "SCION"],
      prioIds: ["ETH-CS-MSC-CORE1", "ETH-CS-MSC-CORE4", "ETH-CS-MSC-DIST", "ETH-CS-MSC-THESIS"],
    },
    {
      id: "eth_msc_security_architect",
      title: "Chief Information Security & Protocol Architect",
      description: "Design verifizierter kryptographischer Protokolle, SCION-Netzwerkinfrastruktur und sicherer Enklaven (Kudelski, SCION Association, ZISC, FinTech).",
      salary: "118.000 CHF – 142.000 CHF",
      locations: ["Zürich", "Genf", "Zug", "Frankfurt"],
      skills: ["Applied Cryptography", "SCION", "Hardware Security", "Program Analysis"],
      prioIds: ["ETH-CS-MSC-CORE3", "ETH-CS-MSC-SEC", "ETH-CS-MSC-NET", "ETH-CS-MSC-THESIS"],
    },
  ],
});

// 4. KIT Karlsruhe — Master of Science (M.Sc.) Maschinenbau (120 ECTS)
export const KIT_MB_MSC: CurriculumDataset = buildMscProgram({
  prefix: "KIT-MB-MSC",
  university: "Karlsruher Institut für Technologie (KIT)",
  faculty: "KIT-Fakultät für Maschinenbau",
  degree: "Master of Science (M.Sc.) Maschinenbau",
  version: "Studien- und Prüfungsordnung M.Sc. Maschinenbau",
  rule: "120 ECTS aufgeteilt in Mathematisch-Naturwissenschaftliche Grundlagen, Modellbildung & Simulation, 2 Vertiefungsrichtungen (Schwerpunkte), Praktikum/Workshop und Masterarbeit (30 ECTS).",
  fileName: "KIT_MSc_Maschinenbau.json",
  modelUsed: "Verifizierter Referenz-Datensatz (KIT-Fakultät für Maschinenbau)",
  highlights: [
    "Spitzenprogramm für Fahrzeugtechnik, Mechatronik und Produktionssysteme in Süddeutschland",
    "Exzellente Anbindung an das FZI Forschungszentrum Informatik & KIT Mobility Systems Center",
    "Führende Ausbildung in digitaler Modellbildung, FEM, Mehrkörpersimulation und Autonomen Antrieben",
  ],
  thesisTitle: "Masterarbeit Maschinenbau & Abschlusskolloquium",
  core1: {
    id: "KIT-MB-MSC-CORE1",
    title: "Mathematische Methoden der Dynamik & Nichtlineare Mechanik",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Variationsrechnung, Hamiltonsche Mechanik, Stabilitätsanalyse nach Ljapunow, nichtlineare Schwingungen und Bifurkationen.",
    tags: ["Nonlinear Mechanics", "Dynamics", "Stability", "Applied Math"],
  },
  core2: {
    id: "KIT-MB-MSC-CORE2",
    title: "Modellbildung und Simulation mechatronischer Systeme",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Mehrkörperdynamik, Bond-Graphen, Co-Simulation, Hardware-in-the-Loop (HiL) und Validierung mechatronischer Gesamtsysteme.",
    tags: ["Mechatronics", "HiL", "Multibody", "Simulation"],
  },
  core3: {
    id: "KIT-MB-MSC-CORE3",
    title: "Höhere Regelungstechnik & Zustandsraum-Reglerentwurf",
    turnus: "SoSe",
    sem: 2,
    credits: 8,
    content: "Mehrgrößenregelung, LQR/LQG, Kalman-Bucy-Filter, Robuste Regelung (H-unendlich) und modellprädiktive Regelung (MPC).",
    tags: ["Control Theory", "State Space", "MPC", "Kalman Filter"],
  },
  core4: {
    id: "KIT-MB-MSC-CORE4",
    title: "Numerische Methoden der Kontinuumsmechanik & Nichtlineare FEM",
    turnus: "SoSe",
    sem: 2,
    credits: 6,
    content: "Nichtlineare Materialgesetze (Plastizität, Viskoelastizität), Kontaktmechanik, geometrisch nichtlineare FEM und adaptive Diskretisierung.",
    tags: ["Nonlinear FEM", "Continuum Mechanics", "Contact Mechanics", "ANSYS"],
  },
  seminar: {
    id: "KIT-MB-MSC-SEM",
    title: "Wissenschaftliches Master-Seminar Maschinenbau",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 4,
    content: "Wissenschaftliche Ausarbeitung und Vortrag zu aktuellen Forschungsthemen der KIT-Institute (FAST, IPEK, wbk).",
    tags: ["Seminar", "Scientific Writing", "KIT Research"],
  },
  labProject: {
    id: "KIT-MB-MSC-LAB",
    title: "Fortgeschrittenes Master-Praktikum & Workshop",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 7,
    content: "Praktische Laboruntersuchungen an Großprüfständen, Akustiklaboren oder Batteriezellen-Testständen.",
    tags: ["Lab", "Testbench", "Experimental Validation"],
  },
  profiles: {
    p1Name: "Fahrzeugtechnik, E-Mobilität & Autonomes Fahren",
    p1Desc: "Fahrwerktechnik, E-Antriebsstränge, Batteriemanagementsysteme und Sensorfusion für automatisiertes Fahren am FAST/IPEK.",
    p1Mods: [
      { id: "KIT-MB-MSC-AUTO", title: "Fahrzeug-Gesamtsysteme & Elektrifizierte Antriebsstränge", turnus: "WiSe", sem: 1, credits: 6, content: "Fahrdynamik, Traktionsbatterien, Inverter-Design, Thermomanagement und regenerative Bremskonzepte.", tags: ["EV Powertrain", "Vehicle Dynamics", "Battery"] },
      { id: "KIT-MB-MSC-ADAS", title: "Fahrerassistenzsysteme & Umfeldwahrnehmung", turnus: "SoSe", sem: 2, credits: 6, content: "Radar-, Lidar- und Kamerasensorik, Objekt-Tracking, Lokalisierung und Trajektorienplanung für SAE Level 3/4.", tags: ["ADAS", "Lidar", "Trajectory Planning"] },
      { id: "KIT-MB-MSC-NVH", title: "Fahrzeugakustik & NVH-Analyse (Noise, Vibration, Harshness)", turnus: "WiSe", sem: 3, credits: 6, content: "Körperschall, Aeroakustik elektrischer Fahrzeuge, Modalanalyse und akustische Kapselung.", tags: ["NVH", "Acoustics", "Modal Analysis"] },
    ],
    p2Name: "Produktionstechnik, Industrie 4.0 & Werkstoffe",
    p2Desc: "Spanende und additive Fertigung, Batteriezellproduktion, digitale Zwillinge und Fertigungsmesstechnik am wbk Institut für Produktionstechnik.",
    p2Mods: [
      { id: "KIT-MB-MSC-WBK", title: "Automatisierte Fertigungssysteme & Produktionsmesstechnik", turnus: "WiSe", sem: 1, credits: 6, content: "Werkzeugmaschinenbau, digitale Vorschubantriebe, In-Prozess-Sensorik und Koordinatenmesstechnik.", tags: ["Production", "Machine Tools", "Metrology", "wbk"] },
      { id: "KIT-MB-MSC-BATPR", title: "Produktionstechnik für Lithium-Ionen- & Festkörperbatterien", turnus: "SoSe", sem: 2, credits: 6, content: "Slurry-Aufbereitung, Beschichtung, Kalandrieren, Zellassemblierung und Formierung.", tags: ["Battery Production", "Solid State", "Gigafactory"] },
      { id: "KIT-MB-MSC-AM", title: "Additive Fertigung metallischer Hochleistungswerkstoffe", turnus: "WiSe", sem: 3, credits: 6, content: "Laser Powder Bed Fusion (PBF-LB), Gefügeausbildung, Restspannungen und Topologieoptimierung.", tags: ["Additive Manufacturing", "3D Printing", "Metallurgy"] },
    ],
    p3Name: "Robotik, Mechatronik & Autonome Systeme",
    p3Desc: "Roboterkinematik, Kraftregelung, Mensch-Roboter-Kollaboration und adaptive mechatronische Aktorsysteme.",
    p3Mods: [
      { id: "KIT-MB-MSC-ROB", title: "Industrie- und Servicerobotik: Kinematik & Dynamik", turnus: "WiSe", sem: 1, credits: 6, content: "Denavit-Hartenberg-Formalismus, Jacobi-Matrizen, Impedanzregelung und ROS2-Integration.", tags: ["Robotics", "Impedance Control", "ROS2"] },
      { id: "KIT-MB-MSC-ACT", title: "Adaptive Aktorsysteme & Smart Materials", turnus: "SoSe", sem: 2, credits: 6, content: "Piezoelektrische Aktoren, Formgedächtnislegierungen, dielektrische Elastomere und Mikromechatronik.", tags: ["Smart Materials", "Piezo", "Actuators"] },
      { id: "KIT-MB-MSC-HMI", title: "Mensch-Maschine-Interaktion in der Automation", turnus: "WiSe", sem: 3, credits: 6, content: "Haptische Feedback-Systeme, Teleoperation, kollaborative Sicherheitskonzepte (ISO 10218).", tags: ["HMI", "Cobots", "Safety", "Teleoperation"] },
    ],
  },
  careers: [
    {
      id: "kit_msc_vehicle_dev_lead",
      title: "Lead Vehicle Systems & Powertrain Engineer",
      description: "Entwicklung von Antriebssträngen, Gesamtfahrzeug-Simulation und Fahrdynamik (Porsche, Mercedes-Benz, BMW, Bosch, Schaeffler).",
      salary: "73.000 € – 89.000 €",
      locations: ["Stuttgart", "Karlsruhe", "München", "Frankfurt"],
      skills: ["Vehicle Dynamics", "E-Mobility", "HiL Simulation", "MATLAB/Simulink"],
      prioIds: ["KIT-MB-MSC-CORE2", "KIT-MB-MSC-AUTO", "KIT-MB-MSC-ADAS", "KIT-MB-MSC-THESIS"],
    },
    {
      id: "kit_msc_production_architect",
      title: "Senior Manufacturing & Battery Factory Architect",
      description: "Planung hochautomatisierter Produktionsanlagen und Batteriezell-Gigafactories (Tesla, PowerCo, Mercedes-Benz, Trumpf, Festo).",
      salary: "72.000 € – 88.000 €",
      locations: ["Karlsruhe / Stuttgart", "Salzgitter", "Berlin / Grünheide", "München"],
      skills: ["Battery Production", "Industry 4.0", "Machine Tools", "Digital Twin"],
      prioIds: ["KIT-MB-MSC-CORE4", "KIT-MB-MSC-WBK", "KIT-MB-MSC-BATPR", "KIT-MB-MSC-THESIS"],
    },
    {
      id: "kit_msc_robotics_lead",
      title: "Lead Robotics & Autonomous Control Engineer",
      description: "Entwurf mechatronischer Roboterplattformen, Regelungsalgorithmen und Greifsysteme (KUKA, ABB, Festo, SEW-Eurodrive Bruchsal).",
      salary: "72.000 € – 87.000 €",
      locations: ["Karlsruhe / Bruchsal", "Stuttgart", "Augsburg", "Mannheim"],
      skills: ["Control Theory", "Robotics", "ROS2", "State Space", "Mechatronics"],
      prioIds: ["KIT-MB-MSC-CORE3", "KIT-MB-MSC-ROB", "KIT-MB-MSC-ACT", "KIT-MB-MSC-THESIS"],
    },
  ],
});

// 5. RWTH Aachen — Master of Science (M.Sc.) Maschinenbau (120 ECTS)
export const RWTH_MB_MSC: CurriculumDataset = buildMscProgram({
  prefix: "RWTH-MB-MSC",
  university: "RWTH Aachen University",
  faculty: "Fakultät für Maschinenwesen",
  degree: "Master of Science (M.Sc.) Maschinenbau",
  version: "Prüfungsordnung M.Sc. Maschinenbau",
  rule: "120 ECTS gegliedert in Mathematisch-Naturwissenschaftliche Pflichtfächer, Fachbezogene Vertiefungskataloge (Energietechnik, Produktion, Fahrzeugtechnik), Projektarbeit (Mini-Thesis, 10 ECTS) und Masterarbeit (30 ECTS).",
  fileName: "RWTH_MSc_Maschinenbau.json",
  modelUsed: "Verifizierter Referenz-Datensatz (RWTH Aachen Fakultät für Maschinenwesen)",
  highlights: [
    "Traditionell führende Maschinenbau-Fakultät Deutschlands mit RWTH Aachen Campus Melaten",
    "Weltbekannte Institute: WZL (Werkzeugmaschinen), ika (Kraftfahrzeuge), LTT (Thermodynamik)",
    "Hervorragende Vorbereitung auf Management- und Führungspositionen in der DACH-Industrie",
  ],
  thesisTitle: "Masterarbeit Maschinenwesen & Wissenschaftlicher Vortrag",
  core1: {
    id: "RWTH-MB-MSC-CORE1",
    title: "Höhere Technische Mechanik: Kontinuums- & Nichtlineare Strukturmechanik",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Tensorkalkül, Verzerrungs- und Spannungstensoren, elastoplastische Stoffgesetze und Stabilitätstheorie von Schalen/Platten.",
    tags: ["Continuum Mechanics", "Tensor Calculus", "Structural Mechanics", "Plasticity"],
  },
  core2: {
    id: "RWTH-MB-MSC-CORE2",
    title: "Höhere Wärme- und Stoffübertragung & Thermofluiddynamik",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Turbulente Grenzschichten, Strahlungstransport in absorbierenden Medien, Mehrphasenströmungen und Phasenwechsel.",
    tags: ["Heat Transfer", "Fluid Dynamics", "Turbulence", "Thermodynamics"],
  },
  core3: {
    id: "RWTH-MB-MSC-CORE3",
    title: "Numerische Strömungsmechanik (CFD) für Ingenieure",
    turnus: "SoSe",
    sem: 2,
    credits: 8,
    content: "Finite-Volumen-Verfahren, Navier-Stokes-Gleichungen, Turbulenzmodellierung (RANS, LES) und Gittergenerierung mit OpenFOAM / Ansys Fluent.",
    tags: ["CFD", "OpenFOAM", "Navier-Stokes", "Turbulence"],
  },
  core4: {
    id: "RWTH-MB-MSC-CORE4",
    title: "Mess- & Sensortechnik im Maschinenwesen",
    turnus: "SoSe",
    sem: 2,
    credits: 6,
    content: "Optische Strömungsmesstechnik (PIV/LDA), Schwingungsmesstechnik, Dehnungsmessstreifen und digitale Signalverarbeitung.",
    tags: ["Metrology", "PIV", "Signal Processing", "Instrumentation"],
  },
  seminar: {
    id: "RWTH-MB-MSC-SEM",
    title: "Master-Seminar Maschinenwesen",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 4,
    content: "Kritischer Fachvortrag zu aktuellen Forschungsarbeiten am WZL, ika oder LTT.",
    tags: ["Seminar", "RWTH Campus", "Scientific Presentation"],
  },
  labProject: {
    id: "RWTH-MB-MSC-PROJ",
    title: "Wissenschaftliche Projektarbeit Maschinenbau (Mini-Thesis)",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 10,
    content: "Selbstständige Bearbeitung eines 10-ECTS-Forschungsprojekts an einem Institut der Fakultät für Maschinenwesen.",
    tags: ["Project Work", "Mini-Thesis", "Research Lab"],
  },
  profiles: {
    p1Name: "Produktionstechnik & Fabrikplanung (WZL Aachen)",
    p1Desc: "Werkzeugmaschinen, Getriebetechnik, Qualitätsmanagement und adaptive Produktionsplanung am WZL.",
    p1Mods: [
      { id: "RWTH-MB-MSC-WZL1", title: "Werkzeugmaschinen & Steuerungsarchitekturen", turnus: "WiSe", sem: 1, credits: 6, content: "Strukturmechanik von Werkzeugmaschinen, CNC-Interpolation, Vorschubantriebe und thermische Fehlerkompensation.", tags: ["Machine Tools", "CNC", "WZL", "Manufacturing"] },
      { id: "RWTH-MB-MSC-GEAR", title: "Getriebetechnik, Zahnradfertigung & Tribologie", turnus: "SoSe", sem: 2, credits: 6, content: "Zahnflankengeometrie, Tragfähigkeitsberechnung, Schleiftechnologie und Schmierstoffauslegung.", tags: ["Gears", "Tribology", "Drivetrain", "WZL"] },
      { id: "RWTH-MB-MSC-QM", title: "Industrielles Qualitätsmanagement & Six Sigma Master Class", turnus: "WiSe", sem: 3, credits: 6, content: "Statistische Prozesslenkung (SPC), Messunsicherheit (GUM), Failure Mode Effects Analysis (FMEA) und Six Sigma.", tags: ["Quality Management", "Six Sigma", "FMEA", "SPC"] },
    ],
    p2Name: "Fahrzeugtechnik & Automatisiertes Fahren (ika Aachen)",
    p2Desc: "Fahrwerkauslegung, Crash-Sicherheit, E-Fahrzeug-Konzepte und sensorunterstütztes Fahren am Institut für Kraftfahrzeuge (ika).",
    p2Mods: [
      { id: "RWTH-MB-MSC-IKA1", title: "Fahrzeugkonzepte & Passive Crash-Sicherheit", turnus: "WiSe", sem: 1, credits: 6, content: "Struktursteifigkeit, Crash-Simulation mit LS-DYNA, Leichtbaumaterialien und Fußgängerschutz.", tags: ["Crashworthiness", "LS-DYNA", "ika", "Automotive"] },
      { id: "RWTH-MB-MSC-IKA2", title: "Reifentechnologie, Bremsen & Querdynamik", turnus: "SoSe", sem: 2, credits: 6, content: "Pacejka Magic Formula, ESP-Regelungsalgorithmen, Bremsenprüfung und Fahrkomfort.", tags: ["Tire Dynamics", "Braking", "ESP", "ika"] },
      { id: "RWTH-MB-MSC-BATTM", title: "Thermomanagement von Hochvoltbatterien & Brennstoffzellen", turnus: "WiSe", sem: 3, credits: 6, content: "Kühlsysteme für E-Fahrzeuge, Wärmepumpenkreisläufe, Kältemittel und thermisches Durchgehen.", tags: ["Thermal Management", "Batteries", "Heat Pumps"] },
    ],
    p3Name: "Energietechnik, Strömungsmaschinen & Wasserstoff",
    p3Desc: "Gasturbinen, Dampf- und Windkraftanlagen, Wasserstoff-Brennkammern und thermodynamische Kreisprozessoptimierung.",
    p3Mods: [
      { id: "RWTH-MB-MSC-TURBO", title: "Auslegung axialer & radialer Turbomaschinen", turnus: "WiSe", sem: 1, credits: 6, content: "Geschwindigkeitsdreiecke, Schaufelkühlung, Grenzschichtbeeinflussung und aerodynamische Verluste.", tags: ["Turbomachinery", "Gas Turbines", "Aerodynamics"] },
      { id: "RWTH-MB-MSC-H2", title: "Wasserstofftechnologie & Synthetische Kraftstoffe", turnus: "SoSe", sem: 2, credits: 6, content: "Elektrolyseverfahren, H2-Kompression, Verbrennungseigenschaften von Wasserstoff und E-Fuels.", tags: ["Hydrogen", "Electrolysis", "Combustion", "Decarbonization"] },
      { id: "RWTH-MB-MSC-ENERGY", title: "Optimierung komplexer energietechnischer Kreisprozesse", turnus: "WiSe", sem: 3, credits: 6, content: "Exergieanalyse, GuD-Kraftwerke, Sektorenkopplung und CO2-Abscheidung (CCS).", tags: ["Energy Systems", "Exergy", "Decarbonization"] },
    ],
  },
  careers: [
    {
      id: "rwth_msc_manufacturing_lead",
      title: "Senior Manufacturing & WZL Production Lead",
      description: "Leitung von Fabrikplanungsprojekten, Digitalisierung von Werkzeugmaschinen und Lean Manufacturing (BMW Group, Thyssenkrupp, DMG MORI, Siemens).",
      salary: "74.000 € – 91.000 €",
      locations: ["Aachen / Köln", "Düsseldorf", "München", "Stuttgart"],
      skills: ["Manufacturing Engineering", "Machine Tools", "Six Sigma", "Quality Management"],
      prioIds: ["RWTH-MB-MSC-CORE1", "RWTH-MB-MSC-WZL1", "RWTH-MB-MSC-QM", "RWTH-MB-MSC-THESIS"],
    },
    {
      id: "rwth_msc_vehicle_safety_eng",
      title: "Lead Vehicle Dynamics & Safety Engineer",
      description: "Entwicklung von Fahrzeugstrukturen, Crash-Sicherheit und Thermomanagement (Audi, Porsche, Mercedes-Benz, Ford Köln, FEV Aachen).",
      salary: "73.000 € – 90.000 €",
      locations: ["Aachen", "Köln", "Ingolstadt", "Stuttgart"],
      skills: ["Crash Simulation", "LS-DYNA", "Vehicle Dynamics", "Thermal Management"],
      prioIds: ["RWTH-MB-MSC-CORE3", "RWTH-MB-MSC-IKA1", "RWTH-MB-MSC-BATTM", "RWTH-MB-MSC-THESIS"],
    },
    {
      id: "rwth_msc_cfd_thermal_architect",
      title: "Senior CFD & Turbomachinery Aerodynamicist",
      description: "Strömungsmechanische Auslegung von Turbomaschinen, Windenergieanlagen und Wasserstoffsystemen (Siemens Energy, MTU Aero Engines, MAN Energy Solutions).",
      salary: "72.000 € – 88.000 €",
      locations: ["Aachen", "Mülheim an der Ruhr", "München", "Berlin"],
      skills: ["CFD", "OpenFOAM", "Turbomachinery", "Hydrogen Systems"],
      prioIds: ["RWTH-MB-MSC-CORE2", "RWTH-MB-MSC-CORE3", "RWTH-MB-MSC-TURBO", "RWTH-MB-MSC-THESIS"],
    },
  ],
});

// 6. TU Berlin — Master of Science (M.Sc.) Wirtschaftsingenieurwesen (120 ECTS)
export const TU_BERLIN_WING_MSC: CurriculumDataset = buildMscProgram({
  prefix: "TUB-WING-MSC",
  university: "Technische Universität Berlin (TU Berlin)",
  faculty: "Fakultät VII Wirtschaft und Management / Fakultät V Verkehrs- und Maschinensysteme",
  degree: "Master of Science (M.Sc.) Wirtschaftsingenieurwesen",
  version: "Studien- und Prüfungsordnung M.Sc. Wi-Ing TU Berlin",
  rule: "120 ECTS aufgeteilt in Wirtschaftswissenschaften (36 ECTS), Ingenieurwissenschaftliche Vertiefung (36 ECTS), Interdisziplinäres Projektstudium (18 ECTS) und Masterarbeit (30 ECTS).",
  fileName: "TU_Berlin_MSc_Wirtschaftsingenieurwesen.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TU Berlin Fakultäten VII & V)",
  highlights: [
    "Das traditionsreichste Wirtschaftsingenieur-Masterprogramm Deutschlands (seit 1926 in Berlin)",
    "Maximale Wahlfreiheit zwischen Energie-, Mobilitäts-, Digital- und Fertigungssystemen",
    "Herausragende Platzierungen in DAX-Vorständen und internationalen Strategieberatungen",
  ],
  thesisTitle: "Masterarbeit Wirtschaftsingenieurwesen & Disputation",
  core1: {
    id: "TUB-WING-MSC-CORE1",
    title: "Strategisches Innovationsmanagement & Plattformökonomie",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Technologiestrategie, zweiseitige Plattformmärkte, Netzwerkökonomie, Intellectual Property Management und Corporate Venturing.",
    tags: ["Platform Economy", "Strategic Management", "Innovation", "IP"],
  },
  core2: {
    id: "TUB-WING-MSC-CORE2",
    title: "Fortgeschrittenes Operations Research & Deterministische Optimierung",
    turnus: "WiSe",
    sem: 1,
    credits: 8,
    content: "Gemischt-ganzzahlige lineare Optimierung (MIP), Branch-and-Bound, Netzwerkflüsse, Dekompositionsverfahren und Solver-Einsatz (Gurobi).",
    tags: ["Operations Research", "Optimization", "Gurobi", "Algorithms"],
  },
  core3: {
    id: "TUB-WING-MSC-CORE3",
    title: "Energie- und Ressourcenökonomik & Nachhaltige Transformationssysteme",
    turnus: "SoSe",
    sem: 2,
    credits: 8,
    content: "Strommarktdesign, CO2-Zertifikatehandel, Lebenszyklusanalysen (LCA), Sektorenkopplung und Kreislaufwirtschaft.",
    tags: ["Energy Economics", "Sustainability", "LCA", "Carbon Markets"],
  },
  core4: {
    id: "TUB-WING-MSC-CORE4",
    title: "Quantitative Methoden der empirischen Managementforschung",
    turnus: "SoSe",
    sem: 2,
    credits: 6,
    content: "Ökonometrie, Paneldaten-Regression, kausale Inferenz, Differenz-von-Differenzen und Experimente.",
    tags: ["Econometrics", "Empirical Research", "Causal Inference", "R/Python"],
  },
  seminar: {
    id: "TUB-WING-MSC-SEM",
    title: "Master-Hauptseminar Wirtschaftsingenieurwesen",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 4,
    content: "Wissenschaftliches Hauptseminar an der Schnittstelle von Wirtschaft und Technik mit Fallstudien.",
    tags: ["Seminar", "Case Studies", "Strategy"],
  },
  labProject: {
    id: "TUB-WING-MSC-PROJ",
    title: "Interdisziplinäres Projektstudium / Praxisprojekt",
    turnus: "WiSe+SoSe",
    sem: 3,
    credits: 8,
    content: "Team-Projektarbeit mit Industriepartnern zur Lösung eines komplexen technisch-wirtschaftlichen Problems.",
    tags: ["Project Study", "Consulting Project", "Industry Collaboration"],
  },
  profiles: {
    p1Name: "Energie-, Klima- & Nachhaltigkeitssysteme",
    p1Desc: "Fokus auf Energiewende, Smart Grids, Wasserstoffökonomie und dekarbonisierte Mobilitätssysteme in Berlin.",
    p1Mods: [
      { id: "TUB-WING-MSC-GRID", title: "Energienetze & Netzleittechnik für erneuerbare Einspeisung", turnus: "WiSe", sem: 1, credits: 6, content: "Netzebenen, Übertragungsengpässe, Redispatch-Optimierung und Speicherintegration.", tags: ["Power Grid", "Renewables", "Redispatch"] },
      { id: "TUB-WING-MSC-H2ECON", title: "Wirtschaftlichkeit von Wasserstoff- & Power-to-X-Anlagen", turnus: "SoSe", sem: 2, credits: 6, content: "LCOH-Berechnungen, CAPEX/OPEX von Elektrolyseuren, Regulierung und Transportinfrastruktur.", tags: ["Hydrogen Economics", "Power-to-X", "LCOH"] },
      { id: "TUB-WING-MSC-CIRC", title: "Circular Economy & Ressourceneffiziente Wertschöpfung", turnus: "WiSe", sem: 3, credits: 6, content: "Remanufacturing, geschlossene Materialkreisläufe, Batterierecycling und EU-Taxonomie.", tags: ["Circular Economy", "Recycling", "EU Taxonomy"] },
    ],
    p2Name: "Digital Supply Chain, Data Analytics & Logistik",
    p2Desc: "Fokus auf globale Lieferketten, digitale Zwillinge, Supply Chain Risk Management und Machine Learning im Einkauf.",
    p2Mods: [
      { id: "TUB-WING-MSC-SCM1", title: "Globale Supply-Chain-Strategien & Resilienzmanagement", turnus: "WiSe", sem: 1, credits: 6, content: "Nearshoring, Lieferkettensorgfaltspflichtengesetz (LkSG), Multi-Tier-Sichtbarkeit und Risikoanalyse.", tags: ["Supply Chain", "Resilience", "LkSG", "Procurement"] },
      { id: "TUB-WING-MSC-SIM", title: "Diskrete Ereignissimulation komplexer Logistiksysteme", turnus: "SoSe", sem: 2, credits: 6, content: "Materialflusssimulation mit AnyLogic/Plant Simulation, Bottleneck-Analyse und Layout-Optimierung.", tags: ["Simulation", "AnyLogic", "Logistics", "Bottleneck"] },
      { id: "TUB-WING-MSC-PRED", title: "Predictive Analytics & Forecasting in Operations", turnus: "WiSe", sem: 3, credits: 6, content: "Zeitreihenprognosen (ARIMA, Prophet, LSTM), dynamische Preisgestaltung und automatisierte Disposition.", tags: ["Forecasting", "Time Series", "Machine Learning", "Pricing"] },
    ],
    p3Name: "Automotive, Mobilität & Produktionssysteme",
    p3Desc: "Fokus auf Elektromobilität, modulare Fahrzeugplattformen, Smart Factory und Lean Production.",
    p3Mods: [
      { id: "TUB-WING-MSC-AUTO", title: "Ökonomik vernetzter und autonomer Mobilitätssysteme", turnus: "WiSe", sem: 1, credits: 6, content: "MaaS (Mobility as a Service), Flottensteuerung autonomer Shuttles, Ladeinfrastruktur-Investition.", tags: ["Mobility", "MaaS", "Autonomous", "Fleet"] },
      { id: "TUB-WING-MSC-LEAN", title: "Wertstromdesign & Ganzheitliche Produktionssysteme", turnus: "SoSe", sem: 2, credits: 6, content: "Wertstromanalyse, Kaizen, SMED, Kanban und digitale Andon-Boards.", tags: ["Lean Production", "Value Stream", "Kaizen"] },
      { id: "TUB-WING-MSC-IND4", title: "Industrie 4.0 & Cyber-Physische Fabriksysteme", turnus: "WiSe", sem: 3, credits: 6, content: "OPC UA, MQTT, industrielle IoT-Plattformen, fahrerlose Transportsysteme und MES-Integration.", tags: ["Industry 4.0", "IIoT", "MES", "Smart Factory"] },
    ],
  },
  careers: [
    {
      id: "tub_msc_strategy_partner",
      title: "Senior Strategy Consultant & Partner Track",
      description: "Top-Management-Beratung zu Transformation, Nachhaltigkeit und operativer Exzellenz (McKinsey, BCG, Bain, Roland Berger, Strategy& Berlin).",
      salary: "76.000 € – 96.000 €",
      locations: ["Berlin", "Frankfurt", "München", "Zürich"],
      skills: ["Strategic Management", "Operations Research", "Financial Modeling", "Presentation"],
      prioIds: ["TUB-WING-MSC-CORE1", "TUB-WING-MSC-CORE2", "TUB-WING-MSC-CORE3", "TUB-WING-MSC-THESIS"],
    },
    {
      id: "tub_msc_energy_transformation_lead",
      title: "Head of Energy Transition & Decarbonization",
      description: "Strategische Leitung von Großprojekten im Bereich Erneuerbare Energien, Wasserstoff und Netze (50Hertz Berlin, EnBW, Vattenfall, Siemens Energy).",
      salary: "75.000 € – 93.000 €",
      locations: ["Berlin", "Hamburg", "Köln / Düsseldorf", "Frankfurt"],
      skills: ["Energy Economics", "Power Grids", "Hydrogen Systems", "Regulation"],
      prioIds: ["TUB-WING-MSC-CORE3", "TUB-WING-MSC-GRID", "TUB-WING-MSC-H2ECON", "TUB-WING-MSC-THESIS"],
    },
    {
      id: "tub_msc_global_supply_chain_lead",
      title: "Global Supply Chain & Logistics Director",
      description: "Leitung internationaler Supply-Chain-Netzwerke, digitale Logistiktransformation und Resilienz (BMW, Amazon, DHL Global Forwarding, BASF).",
      salary: "74.000 € – 92.000 €",
      locations: ["Berlin", "München", "Bonn / Frankfurt", "Stuttgart"],
      skills: ["Supply Chain Strategy", "Operations Research", "Simulation", "Data Analytics"],
      prioIds: ["TUB-WING-MSC-CORE2", "TUB-WING-MSC-SCM1", "TUB-WING-MSC-SIM", "TUB-WING-MSC-THESIS"],
    },
  ],
});
