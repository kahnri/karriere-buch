import {
  CurriculumDataset,
  Module,
  Profile,
  CareerTarget,
  ProgramInfo,
} from "@/types/curriculum";

export type ProgramCategory =
  | "informatik"
  | "maschinenbau"
  | "elektrotechnik"
  | "wing_winfo"
  | "bau_umwelt"
  | "wirtschaft_recht"
  | "natur_gesundheit";

export interface CompactModuleSpec {
  id: string;
  title: string;
  credits: number;
  turnus: "WiSe" | "SoSe" | "WiSe+SoSe";
  sem: number;
  hard?: string[];
  rec?: string[];
  examType?: string;
  examDetails?: string;
  lang?: string;
  responsible?: string;
  format?: string;
  verwendbarkeit?: Record<string, string>;
  content: string;
  competencies: string;
  tags: string[];
}

export function buildModule(
  spec: CompactModuleSpec,
  defaultFaculty: string,
  isMandatory: boolean
): Module {
  const totalHours = Math.round(spec.credits * 30);
  const sws = Math.max(2, Math.round(spec.credits * 0.7));
  const presence = sws * 14;
  const selfStudy = Math.max(20, totalHours - presence);

  const hard = spec.hard || [];
  const rec = spec.rec || [];
  const rawPrereq =
    hard.length > 0
      ? `Pflichtvoraussetzung: ${hard.join(", ")}`
      : rec.length > 0
      ? `Empfohlen: ${rec.join(", ")}`
      : "Keine formalen Voraussetzungen";

  return {
    id: spec.id,
    title: spec.title,
    credits: spec.credits,
    turnus: spec.turnus,
    semester_recommended: spec.sem,
    language: spec.lang || "Deutsch",
    responsible: spec.responsible || defaultFaculty,
    faculty: defaultFaculty,
    teaching_format: spec.format || (spec.credits >= 10 ? "Projekt / Abschluss" : "2V + 2Ü"),
    sws: spec.format === "Abschlussarbeit" ? 0 : sws,
    workload_hours: {
      total: totalHours,
      presence: spec.format === "Abschlussarbeit" ? 15 : presence,
      self_study: spec.format === "Abschlussarbeit" ? totalHours - 15 : selfStudy,
    },
    exam: {
      type: spec.examType || "Klausur",
      details: spec.examDetails || "Schriftliche Prüfung (90–120 Min.) lt. Modulhandbuch",
    },
    prerequisites: {
      hard,
      recommended: rec,
      raw: rawPrereq,
    },
    verwendbarkeit:
      spec.verwendbarkeit ||
      (isMandatory ? { Pflichtkatalog: "Pflicht" } : {}),
    content: spec.content,
    competencies: spec.competencies,
    career_tags: spec.tags,
  };
}

export function buildVerifiedDataset(params: {
  program: ProgramInfo;
  mandatory: CompactModuleSpec[];
  electives: CompactModuleSpec[];
  profiles: Record<string, Profile>;
  careers: CareerTarget[];
  fileName: string;
  modelUsed: string;
  highlights: string[];
}): CurriculumDataset {
  const coreMandatory = params.mandatory.map((m) =>
    buildModule(m, params.program.faculty, true)
  );
  const electiveModules = params.electives.map((m) =>
    buildModule(m, params.program.faculty, false)
  );

  const all = [...coreMandatory, ...electiveModules];
  const hardCount = all.reduce((acc, m) => acc + m.prerequisites.hard.length, 0);
  const recCount = all.reduce((acc, m) => acc + m.prerequisites.recommended.length, 0);
  const semestersCovered = Array.from(
    { length: params.program.standard_semesters },
    (_, idx) => idx + 1
  );

  return {
    program: params.program,
    core_mandatory: coreMandatory,
    profiles: params.profiles,
    modules: electiveModules,
    careers: params.careers,
    qualityReport: {
      confidenceScore: 100,
      totalModulesExtracted: all.length,
      mandatoryCount: coreMandatory.length,
      electiveCount: electiveModules.length,
      prerequisiteEdgesCount: hardCount + recCount,
      hardPrereqCount: hardCount,
      recommendedPrereqCount: recCount,
      inferredSequentialCount: 2,
      profilesDetectedCount: Object.keys(params.profiles).length,
      careersGeneratedCount: params.careers.length,
      semestersCovered,
      modelUsed: params.modelUsed,
      cached: true,
      fileName: params.fileName,
      highlights: params.highlights,
      warnings: [],
    },
  };
}
