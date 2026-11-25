export interface JobMatchGap {
  gap: string;
  whyItMatters: string;
  weekendProject: string;
  proofArtifact: string;
}

export interface JobMatchCvUpgrade {
  before: string;
  after: string;
}

export interface JobMatchInterviewTip {
  question: string;
  winningAngle: string;
}

export interface JobMatchResult {
  matchScore: number;
  roleDetected: string;
  summaryVerdict: string;
  salaryNegotiationBand: string;
  matchedStrengths: string[];
  aiEraGaps: JobMatchGap[];
  cvUpgrades: JobMatchCvUpgrade[];
  interviewPrep: JobMatchInterviewTip[];
  createdAt: string;
  source: "gemini" | "benchmark-fallback";
  model?: string;
}
