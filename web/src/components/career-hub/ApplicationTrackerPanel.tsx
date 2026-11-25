"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { HubLocale } from "@/data/ai_career_roles";

export type ApplicationStatus = "saved" | "applied" | "interview" | "offer";

export interface TrackedApplication {
  id: string;
  roleTitle: string;
  company: string;
  matchScore?: number;
  salaryBand?: string;
  status: ApplicationStatus;
  notes?: string;
  createdAt: string;
}

export const APPLICATIONS_STORAGE_KEY = "kb_hub_applications_v1";

export function readTrackedApplications(): TrackedApplication[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(APPLICATIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as TrackedApplication[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTrackedApplications(items: TrackedApplication[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(APPLICATIONS_STORAGE_KEY, JSON.stringify(items.slice(0, 100)));
    window.dispatchEvent(new Event("kb-applications-change"));
  } catch {
    // ignore
  }
}

export function addTrackedApplication(entry: Omit<TrackedApplication, "id" | "createdAt">): TrackedApplication {
  const current = readTrackedApplications();
  const created: TrackedApplication = {
    ...entry,
    id: `app-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };
  saveTrackedApplications([created, ...current]);
  return created;
}

const COPY: Record<
  HubLocale,
  {
    lead: string;
    rolePh: string;
    companyPh: string;
    salaryPh: string;
    addBtn: string;
    empty: string;
    statuses: Record<ApplicationStatus, string>;
  }
> = {
  de: {
    lead: "Behalte alle geprüften Stellenanzeigen, Match-Scores und deinen Bewerbungsstatus an einem ruhigen Ort im Blick (lokal in deinem Browser gespeichert).",
    rolePh: "Position (z. B. Werkstudent Data / Senior Engineer)",
    companyPh: "Unternehmen",
    salaryPh: "Zielgehalt (optional, z. B. 72.000 €)",
    addBtn: "Hinzufügen",
    empty: "Noch keine Bewerbungen gespeichert. Füge oben eine Stelle hinzu oder übernimm direkt ein Ergebnis aus dem Stellenanzeigen-Match.",
    statuses: {
      saved: "Gespeichert",
      applied: "Beworben",
      interview: "Interview",
      offer: "Angebot",
    },
  },
  en: {
    lead: "Track your analyzed job postings, fit scores, and interview pipeline in one calm workspace (stored locally in your browser).",
    rolePh: "Role title (e.g. Working Student Data / Product Manager)",
    companyPh: "Company",
    salaryPh: "Target pay (optional, e.g. 72,000 €)",
    addBtn: "Add role",
    empty: "No applications tracked yet. Add a role above or save a result directly from the Job Match tab.",
    statuses: {
      saved: "Saved",
      applied: "Applied",
      interview: "Interview",
      offer: "Offer",
    },
  },
  tr: {
    lead: "Analiz ettiğin iş ilanlarını, uyum skorlarını ve mülakat aşamalarını tek bir sade panoda takip et (tarayıcında yerel olarak saklanır).",
    rolePh: "Pozisyon (örn. Yazılım Mühendisi / Werkstudent)",
    companyPh: "Şirket",
    salaryPh: "Hedef maaş (isteğe bağlı, örn. 72.000 €)",
    addBtn: "Ekle",
    empty: "Henüz kayıtlı başvuru yok. Yukarıdan ekleyebilir veya İlan Eşleştirme sekmesinden tek tıkla aktarabilirsin.",
    statuses: {
      saved: "Kaydedildi",
      applied: "Başvuruldu",
      interview: "Mülakat",
      offer: "Teklif",
    },
  },
};

export function ApplicationTrackerPanel({ locale }: { locale: HubLocale }) {
  const c = COPY[locale];
  const [items, setItems] = useState<TrackedApplication[]>([]);
  const [roleTitle, setRoleTitle] = useState("");
  const [company, setCompany] = useState("");
  const [salaryBand, setSalaryBand] = useState("");

  useEffect(() => {
    setItems(readTrackedApplications());
    const sync = () => setItems(readTrackedApplications());
    window.addEventListener("kb-applications-change", sync);
    return () => window.removeEventListener("kb-applications-change", sync);
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleTitle.trim()) return;
    addTrackedApplication({
      roleTitle: roleTitle.trim(),
      company: company.trim() || "DACH Arbeitgeber",
      salaryBand: salaryBand.trim() || undefined,
      status: "saved",
    });
    setRoleTitle("");
    setCompany("");
    setSalaryBand("");
  };

  const updateStatus = (id: string, status: ApplicationStatus) => {
    const next = items.map((it) => (it.id === id ? { ...it, status } : it));
    setItems(next);
    saveTrackedApplications(next);
  };

  const removeItem = (id: string) => {
    const next = items.filter((it) => it.id !== id);
    setItems(next);
    saveTrackedApplications(next);
  };

  return (
    <section className="max-w-4xl space-y-6">
      <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
        {c.lead}
      </p>

      {/* Quick Add Row */}
      <form
        onSubmit={handleAdd}
        className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-3"
      >
        <input
          type="text"
          required
          value={roleTitle}
          onChange={(e) => setRoleTitle(e.target.value)}
          placeholder={c.rolePh}
          className="sm:col-span-5 h-9 px-3 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-xs focus:outline-none focus:border-[#141413]"
        />
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder={c.companyPh}
          className="sm:col-span-3 h-9 px-3 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-xs focus:outline-none focus:border-[#141413]"
        />
        <input
          type="text"
          value={salaryBand}
          onChange={(e) => setSalaryBand(e.target.value)}
          placeholder={c.salaryPh}
          className="sm:col-span-2 h-9 px-3 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-xs focus:outline-none focus:border-[#141413]"
        />
        <button
          type="submit"
          className="sm:col-span-2 h-9 px-3 rounded-lg bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] dark:hover:text-white transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{c.addBtn}</span>
        </button>
      </form>

      {/* Pipeline Summary Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(["saved", "applied", "interview", "offer"] as ApplicationStatus[]).map((st) => {
          const count = items.filter((i) => i.status === st).length;
          return (
            <div
              key={st}
              className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-lg p-3.5 flex items-baseline justify-between"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                {c.statuses[st]}
              </span>
              <span className="font-mono text-xl font-semibold text-[#141413] dark:text-white">
                {count}
              </span>
            </div>
          );
        })}
      </div>

      {/* Table / List */}
      {items.length === 0 ? (
        <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-8 text-center text-xs text-stone-500">
          {c.empty}
        </div>
      ) : (
        <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl divide-y divide-stone-200 dark:divide-stone-800">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-medium text-sm text-[#141413] dark:text-white">
                    {item.roleTitle}
                  </h3>
                  <span className="text-xs text-stone-500">· {item.company}</span>
                  {typeof item.matchScore === "number" && (
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-200 dark:border-stone-800 text-[#D92D20]">
                      Match {item.matchScore}%
                    </span>
                  )}
                </div>
                {item.salaryBand && (
                  <p className="font-mono text-xs text-stone-500">{item.salaryBand}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {(["saved", "applied", "interview", "offer"] as ApplicationStatus[]).map((st) => {
                  const active = item.status === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => updateStatus(item.id, st)}
                      className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] border-[#141413] dark:border-stone-100"
                          : "border-stone-200 dark:border-stone-800 text-stone-500 hover:border-stone-400"
                      }`}
                    >
                      {c.statuses[st]}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  title="Löschen"
                  className="p-1.5 text-stone-400 hover:text-[#D92D20] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
