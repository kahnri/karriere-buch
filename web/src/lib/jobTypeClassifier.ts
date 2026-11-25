import type { AiCareerRole, HubLocale, LocalizedText } from "@/data/career_roles/types";

export type JobTypeId =
  | "all"
  | "fulltime_specialist"
  | "working_student_intern"
  | "graduate_trainee"
  | "apprenticeship_dual"
  | "senior_leadership"
  | "freelance_advisory";

export const JOB_TYPE_FILTERS: Array<{
  id: JobTypeId;
  label: LocalizedText;
}> = [
  {
    id: "all",
    label: { de: "Alle JobTypen", en: "All Job Types", tr: "Tüm Çalışma Tipleri" },
  },
  {
    id: "fulltime_specialist",
    label: { de: "Vollzeit · Fachkraft", en: "Full-Time · Specialist", tr: "Tam Zamanlı · Uzman" },
  },
  {
    id: "working_student_intern",
    label: { de: "Werkstudent & Praktikum", en: "Working Student & Intern", tr: "Werkstudent & Staj" },
  },
  {
    id: "graduate_trainee",
    label: { de: "Berufseinstieg & Trainee", en: "Graduate & Trainee", tr: "Yeni Mezun & Trainee" },
  },
  {
    id: "apprenticeship_dual",
    label: { de: "Ausbildung, IHK & Dual", en: "IHK & Dual Study", tr: "Mesleki Eğitim (IHK) & Dual" },
  },
  {
    id: "senior_leadership",
    label: { de: "Senior, Lead & Management", en: "Senior, Lead & Management", tr: "Senior, Lead & Yönetim" },
  },
  {
    id: "freelance_advisory",
    label: { de: "Beratung, Kanzlei & Solo", en: "Advisory, Law & Freelance", tr: "Danışmanlık & Bağımsız" },
  },
];

const SHORT_JOB_TYPE_BADGE: Record<Exclude<JobTypeId, "all">, LocalizedText> = {
  fulltime_specialist: { de: "Vollzeit", en: "Full-Time", tr: "Tam Zamanlı" },
  working_student_intern: { de: "Werkstudent / Praktikum", en: "Student / Intern", tr: "Werkstudent / Staj" },
  graduate_trainee: { de: "Einstieg / Trainee", en: "Graduate / Trainee", tr: "Yeni Mezun / Trainee" },
  apprenticeship_dual: { de: "IHK / Dual / Handwerk", en: "IHK / Dual / Skilled", tr: "IHK / Dual / Zanaat" },
  senior_leadership: { de: "Lead / Management", en: "Lead / Management", tr: "Lead / Yönetim" },
  freelance_advisory: { de: "Beratung / Freiberuf", en: "Advisory / Independent", tr: "Danışmanlık / Serbest" },
};

export function getRoleJobTypes(role: AiCareerRole): Exclude<JobTypeId, "all">[] {
  const s = `${role.slug} ${role.badge} ${role.title.de}`.toLowerCase();
  const matches: Exclude<JobTypeId, "all">[] = [];

  if (s.includes("werkstudent") || s.includes("praktik")) {
    matches.push("working_student_intern");
  }
  if (
    s.includes("junior") ||
    s.includes("absolvent") ||
    s.includes("trainee") ||
    s.includes("quereinsteig") ||
    s.includes("wissenschaftlicher-mitarbeiter") ||
    role.category === "early_career"
  ) {
    matches.push("graduate_trainee");
  }
  if (
    s.includes("ihk") ||
    s.includes("ausbildung") ||
    s.includes("dual") ||
    s.includes("handwerk") ||
    s.includes("shk") ||
    s.includes("elektroniker") ||
    s.includes("fachinformatiker") ||
    s.includes("industriekauf") ||
    s.includes("steuerfach") ||
    s.includes("bankkauf")
  ) {
    matches.push("apprenticeship_dual");
  }
  if (
    s.includes("lead") ||
    s.includes("architect") ||
    s.includes("engineering-manager") ||
    s.includes("interim") ||
    s.includes("projektmanager") ||
    s.includes("project-manager") ||
    s.includes("product-manager") ||
    s.includes("produktmanager") ||
    s.includes("scrum-master")
  ) {
    matches.push("senior_leadership");
  }
  if (
    s.includes("freelancer") ||
    s.includes("solopreneur") ||
    s.includes("interim") ||
    s.includes("consultant") ||
    s.includes("rechtsanwalt") ||
    s.includes("patentanwalt") ||
    s.includes("wirtschaftspruefer") ||
    s.includes("arzt") ||
    s.includes("zahnarzt") ||
    s.includes("tierarzt") ||
    s.includes("psychologe")
  ) {
    matches.push("freelance_advisory");
  }

  // Every standard non-student role is also available as full-time specialist unless strictly student/intern
  if (!s.includes("werkstudent") && !s.includes("praktik")) {
    matches.push("fulltime_specialist");
  }

  return matches.length > 0 ? matches : ["fulltime_specialist"];
}

export function getPrimaryJobTypeLabel(role: AiCareerRole, locale: HubLocale): string {
  const types = getRoleJobTypes(role);
  const primary = types[0];
  return SHORT_JOB_TYPE_BADGE[primary][locale] || SHORT_JOB_TYPE_BADGE[primary].de;
}
