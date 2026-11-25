import { NextResponse } from "next/server";
import { ALL_AI_CAREER_ROLES } from "@/data/ai_career_roles";
import { SEO_UNIVERSITIES } from "@/data/seo_universities";
import { LEXIKON_TERMS } from "@/data/lexikon_terms";
import { VERIFIED_PROGRAMS } from "@/data/curricula_catalog";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-static";

export async function GET() {
  const lines: string[] = [];

  lines.push("# KarriereBuch – DACH AI Career OS & Bologna Studienplaner (llms-full.txt)");
  lines.push(
    `> Plattform für aufgaben-basiertes KI-Job-Röntgen (${ALL_AI_CAREER_ROLES.length} DACH-Berufe & JobTypen + eigener CV-Scanner), Stellenanzeigen-Matcher, DIN-5008 Anschreiben-Generator, 90-Tage Skill-Roadmaps, teilbare Proof-of-Work Profile (/u/[handle]) sowie 700 verifizierte Bologna/ECTS-Curricula an 125 DACH-Hochschulen (${SITE_URL}).`
  );
  lines.push("");

  lines.push(`## 1. DACH AI Career Hub (${ALL_AI_CAREER_ROLES.length} Berufe im KI-Zeitalter 2026)`);
  lines.push(`- **AI-Job-Röntgen & CV/Stellenanzeigen-Scanner (PDF/Text)**: ${SITE_URL}/#check`);
  lines.push(`- **Interaktiver 90-Tage Career Hub & Proof-of-Work Profil**: ${SITE_URL}/hub`);
  lines.push(`- **Verzeichnis aller ${ALL_AI_CAREER_ROLES.length} Berufe (DACH 2026)**: ${SITE_URL}/berufe`);
  lines.push("");

  for (const role of ALL_AI_CAREER_ROLES) {
    lines.push(
      `- **${role.title.de}** (${role.badge} · KI-Risiko ${role.baseAutomationRisk}% · Heute ${role.dachSalaryCurrent} → AI-Ready ${role.dachSalaryAiReady}, ${role.salaryUpliftPct}): ${SITE_URL}/berufe/${role.slug} — ${role.shortSummary.de}`
    );
  }
  lines.push("");

  lines.push(`## 2. Sofort verfügbare, verifizierte Studiengänge (${VERIFIED_PROGRAMS.length} Landing Pages & 0 Sek. Direktstart)`);
  for (const prog of VERIFIED_PROGRAMS) {
    lines.push(
      `- **${prog.shortLabel}** (${prog.credits} ECTS, ${prog.semesters} Semester, ${prog.modulesCount} Module): ${SITE_URL}/studiengaenge/${prog.slug} (Live-Planer: ${SITE_URL}/?program=${prog.slug})`
    );
  }
  lines.push("");

  lines.push("## 3. Kostenlose Studien- & Karriere-Werkzeuge");
  lines.push(`- **Interaktiver Studien- & Voraussetzungsplaner**: ${SITE_URL}/?view=study`);
  lines.push(`- **${VERIFIED_PROGRAMS.length} Studiengänge Verzeichnis**: ${SITE_URL}/studiengaenge`);
  lines.push(`- **DACH Hochschul-Verzeichnis (${SEO_UNIVERSITIES.length} Universitäten)**: ${SITE_URL}/hochschulen`);
  lines.push(`- **ECTS- & Notendurchschnitt-Rechner**: ${SITE_URL}/rechner`);
  lines.push(`- **Wunschnote & Abschlussnoten-Simulator**: ${SITE_URL}/abschlussnoten-rechner`);
  lines.push(`- **Auslandsnoten-Rechner (Modifizierte Bayerische Formel)**: ${SITE_URL}/notenumrechner`);
  lines.push(`- **BAföG Formblatt 5, § 15, 20h Werkstudent & KVdS Check**: ${SITE_URL}/bafoeg-check`);
  lines.push(`- **Studiengangs- & Hochschul-Vergleich**: ${SITE_URL}/vergleich`);
  lines.push(`- **Master-Zulassungs- & 300-ECTS-Check**: ${SITE_URL}/master-check`);
  lines.push(`- **IG Metall & DACH Einstiegsgehalt-Rechner**: ${SITE_URL}/gehaltsrechner`);
  lines.push(`- **Prüfungsamt- & Thesis-Vorlagen (DIN-5008 PDF)**: ${SITE_URL}/vorlagen`);
  lines.push(`- **Bologna- & Prüfungsordnungs-Lexikon**: ${SITE_URL}/lexikon`);
  lines.push("");

  lines.push("## 4. DACH-Hochschulen & Studiengänge");
  lines.push("");

  for (const uni of SEO_UNIVERSITIES) {
    lines.push(`### ${uni.university} (${uni.shortUni}) – ${uni.program}`);
    lines.push(`- **URL**: ${SITE_URL}/hochschulen/${uni.slug}`);
    lines.push(`- **Standort**: ${uni.city}`);
    lines.push(`- **Abschlüsse & Umfang**: ${uni.degrees.join(", ")} (${uni.ectsText}, ${uni.semestersText})`);
    lines.push(`- **Zusammenfassung**: ${uni.metaDescription}`);
    lines.push(`- **Vertiefungsrichtungen**: ${uni.specializations.join(", ")}`);
    lines.push("");
  }

  lines.push("## 5. Bologna- & Prüfungsordnungs-Lexikon");
  lines.push("");

  for (const term of LEXIKON_TERMS) {
    lines.push(`### ${term.term}`);
    lines.push(`- **URL**: ${SITE_URL}/lexikon/${term.slug}`);
    lines.push(`- **Kurzdefinition**: ${term.definitionSummary}`);
    lines.push("");
  }

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
