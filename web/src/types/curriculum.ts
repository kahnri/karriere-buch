export interface WorkloadHours {
  total: number;
  presence: number;
  self_study: number;
}

export interface ExamInfo {
  type: string;
  details: string;
}

export interface Prerequisites {
  hard: string[];
  recommended: string[];
  raw: string;
}

export interface Module {
  id: string;
  title: string;
  credits: number;
  turnus: "SoSe" | "WiSe" | "WiSe+SoSe";
  language: string;
  responsible: string;
  faculty: string;
  teaching_format: string;
  sws: number;
  semester_recommended: number | string;
  workload_hours: WorkloadHours;
  exam: ExamInfo;
  prerequisites: Prerequisites;
  verwendbarkeit: Record<string, string>;
  content: string;
  competencies: string;
  career_tags: string[];
}

export interface Profile {
  description: string;
  requirements: Record<string, number>;
  available_lp: Record<string, number>;
  mandatory_module_ids?: string[];
}

export interface ProgramInfo {
  university: string;
  faculty: string;
  degree: string;
  version: string;
  version_date: string;
  standard_semesters: number;
  total_credits: number;
  general_rule_wahlkat_b: string;
}

export interface CareerTarget {
  id: string;
  title: string;
  description: string;
  recommended_profiles: string[];
  target_skills: string[];
  priority_modules: string[];
  market_demand_level?: "Very High" | "High" | "Moderate";
  salary_range_dach?: string;
  hiring_locations?: string[];
  top_certifications?: string[];
}

export interface ExtractionQualityReport {
  confidenceScore: number;
  totalModulesExtracted: number;
  mandatoryCount: number;
  electiveCount: number;
  prerequisiteEdgesCount: number;
  hardPrereqCount: number;
  recommendedPrereqCount: number;
  inferredSequentialCount: number;
  profilesDetectedCount: number;
  careersGeneratedCount: number;
  semestersCovered: number[];
  extractionTimeMs?: number;
  modelUsed?: string;
  cached?: boolean;
  fileName?: string;
  analyzedAt?: string;
  highlights: string[];
  warnings: string[];
}

export interface CurriculumDataset {
  program: ProgramInfo;
  core_mandatory: Module[];
  profiles: Record<string, Profile>;
  modules: Module[];
  careers?: CareerTarget[];
  qualityReport?: ExtractionQualityReport;
}

export interface PlannedModule {
  module_id: string;
  semester: number;
  catalog: string;
  module: Module;
  is_priority_career?: boolean;
  is_custom?: boolean;
}

export interface PlanConflict {
  type: "turnus" | "prereq_order" | "prereq_missing" | "overload" | "underload";
  severity: "error" | "warning";
  moduleId?: string;
  semester?: number;
  message: string;
}

export interface ValidationStatus {
  isValid: boolean;
  totalCredits: number;
  targetCredits?: number;
  creditsBySemester: Record<number, number>;
  creditsByCatalog: {
    pflicht: number;
    wahlA: number;
    wahlB: number;
  };
  errors: string[];
  warnings: string[];
  conflicts?: PlanConflict[];
}
