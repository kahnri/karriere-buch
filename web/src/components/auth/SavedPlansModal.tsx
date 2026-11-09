"use client";

import React, { useRef, useState } from "react";
import {
  X,
  Bookmark,
  Plus,
  Trash2,
  Sparkles,
  CheckCircle2,
  GraduationCap,
  ArrowRight,
  FolderOpen,
  Download,
  Upload,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { SavedStudyPlan } from "@/types/auth";
import { PlannedModule, ValidationStatus, CareerTarget } from "@/types/curriculum";
import { Translations } from "@/locales";

interface SavedPlansModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlanData?: {
    programSlug?: string | null;
    programLabel?: string;
    storageKey?: string;
    plan: PlannedModule[];
    profileName: string;
    career?: CareerTarget | null;
    startTurnus: "WiSe" | "SoSe";
    validation: ValidationStatus;
    completedModuleIds?: string[];
    moduleGrades?: Record<string, string>;
  };
  onLoadPlan?: (plan: SavedStudyPlan) => void;
  t: Translations;
}

function downloadJsonFile(data: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function SavedPlansModal({
  isOpen,
  onClose,
  currentPlanData,
  onLoadPlan,
  t,
}: SavedPlansModalProps) {
  const { user, savedPlans, saveCurrentPlan, importSavedPlans, deleteSavedPlan } = useAuth();
  const [newPlanName, setNewPlanName] = useState("");
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);
  const [importErrorMsg, setImportErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const isTr = t.nav.features === "Özellikler";
  const isEn = t.nav.features === "Features";

  const defaultPlanTitle = currentPlanData
    ? `${currentPlanData.programLabel ? `${currentPlanData.programLabel} • ` : ""}${currentPlanData.profileName}`
    : "";

  const handleSaveCurrent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPlanData) return;

    const planName = newPlanName.trim() || defaultPlanTitle;

    saveCurrentPlan(planName, {
      programSlug: currentPlanData.programSlug ?? null,
      programLabel: currentPlanData.programLabel,
      storageKey: currentPlanData.storageKey,
      profileName: currentPlanData.profileName,
      careerTitle: currentPlanData.career?.title,
      careerId: currentPlanData.career?.id,
      startTurnus: currentPlanData.startTurnus,
      totalCredits: currentPlanData.validation.totalCredits,
      isValid: currentPlanData.validation.isValid,
      plan: currentPlanData.plan,
      completedModuleIds: currentPlanData.completedModuleIds,
      moduleGrades: currentPlanData.moduleGrades,
    });

    setNewPlanName("");
    setImportErrorMsg(null);
    setSaveSuccessMsg(`"${planName}" ${t.savedPlans?.savedSuccess || "gespeichert!"}`);
    setTimeout(() => {
      setSaveSuccessMsg(null);
    }, 3500);
  };

  const handleExportAllBackup = () => {
    setImportErrorMsg(null);
    let plansToExport = [...savedPlans];

    if (plansToExport.length === 0 && currentPlanData) {
      const autoSaved = saveCurrentPlan(defaultPlanTitle || "Aktueller Studienplan", {
        programSlug: currentPlanData.programSlug ?? null,
        programLabel: currentPlanData.programLabel,
        storageKey: currentPlanData.storageKey,
        profileName: currentPlanData.profileName,
        careerTitle: currentPlanData.career?.title,
        careerId: currentPlanData.career?.id,
        startTurnus: currentPlanData.startTurnus,
        totalCredits: currentPlanData.validation.totalCredits,
        isValid: currentPlanData.validation.isValid,
        plan: currentPlanData.plan,
        completedModuleIds: currentPlanData.completedModuleIds,
        moduleGrades: currentPlanData.moduleGrades,
      });
      plansToExport = [autoSaved];
    }

    const payload = {
      type: "karrierebuch_backup_v1",
      exportedAt: new Date().toISOString(),
      user: user ? { name: user.name, email: user.email } : undefined,
      savedPlans: plansToExport,
    };

    const dateStr = new Date().toISOString().slice(0, 10);
    downloadJsonFile(payload, `KarriereBuch_Backup_${dateStr}.json`);
    setSaveSuccessMsg(
      isTr
        ? "Tüm planlar .json yedek dosyası olarak indirildi!"
        : isEn
        ? "All plans downloaded as .json backup file!"
        : "Alle Studienpläne als .json-Backup heruntergeladen!"
    );
    setTimeout(() => setSaveSuccessMsg(null), 3500);
  };

  const handleExportSinglePlan = (sp: SavedStudyPlan) => {
    const cleanName = sp.name.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40) || "Studienplan";
    downloadJsonFile(
      {
        type: "karrierebuch_backup_v1",
        exportedAt: new Date().toISOString(),
        savedPlans: [sp],
      },
      `KarriereBuch_Plan_${cleanName}.json`
    );
  };

  const handleImportFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setImportErrorMsg(null);
    setSaveSuccessMsg(null);

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);

      let candidates: SavedStudyPlan[] = [];

      if (Array.isArray(parsed?.savedPlans)) {
        candidates = parsed.savedPlans;
      } else if (Array.isArray(parsed)) {
        candidates = parsed;
      } else if (parsed && Array.isArray(parsed.plan)) {
        // Supports both SavedStudyPlan and ExportPlanModal JSON ({ metadata, plan })
        const meta = parsed.metadata || {};
        candidates = [
          {
            id: parsed.id || `plan_${Date.now()}`,
            name:
              parsed.name ||
              (meta.profileName
                ? `${meta.profileName}${meta.targetCareer ? ` • ${meta.targetCareer}` : ""}`
                : file.name.replace(/\.json$/i, "")),
            programSlug: parsed.programSlug ?? currentPlanData?.programSlug ?? null,
            programLabel: parsed.programLabel ?? currentPlanData?.programLabel,
            storageKey: parsed.storageKey ?? currentPlanData?.storageKey,
            profileName: parsed.profileName || meta.profileName || currentPlanData?.profileName || "Standard",
            careerTitle: parsed.careerTitle || meta.targetCareer || undefined,
            careerId: parsed.careerId || undefined,
            startTurnus: (parsed.startTurnus || meta.startTurnus) === "SoSe" ? "SoSe" : "WiSe",
            totalCredits:
              typeof parsed.totalCredits === "number"
                ? parsed.totalCredits
                : typeof meta.totalCredits === "number"
                ? meta.totalCredits
                : parsed.plan.reduce((acc: number, m: PlannedModule) => acc + (Number(m.module?.credits) || 0), 0),
            isValid: parsed.isValid ?? meta.isValid ?? true,
            updatedAt: parsed.updatedAt || meta.generatedAt || new Date().toISOString(),
            plan: parsed.plan,
            completedModuleIds: parsed.completedModuleIds,
            moduleGrades: parsed.moduleGrades,
          },
        ];
      }

      const count = importSavedPlans(candidates);
      if (count === 0) {
        setImportErrorMsg(
          isTr
            ? "Bu JSON dosyasında geçerli bir çalışma planı bulunamadı."
            : isEn
            ? "No valid study plan found in this JSON file."
            : "In dieser JSON-Datei wurde kein gültiger Studienplan gefunden."
        );
        return;
      }

      setSaveSuccessMsg(
        isTr
          ? `${count} çalışma planı başarıyla içe aktarıldı!`
          : isEn
          ? `${count} study plan(s) imported successfully!`
          : `${count} Studienplan/Pläne erfolgreich importiert!`
      );
      setTimeout(() => setSaveSuccessMsg(null), 4000);
    } catch {
      setImportErrorMsg(
        isTr
          ? "JSON dosyası okunamadı. Lütfen geçerli bir KarriereBuch yedek dosyası seçin."
          : isEn
          ? "Could not parse JSON file. Please select a valid KarriereBuch backup file."
          : "JSON-Datei konnte nicht gelesen werden. Bitte wähle ein gültiges KarriereBuch-Backup."
      );
    }
  };

  const handleSelectPlan = (savedPlan: SavedStudyPlan) => {
    onLoadPlan?.(savedPlan);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-2xl max-h-[88vh] flex flex-col bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors">
        {/* Header */}
        <div className="p-5 sm:p-6 pb-4 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-center justify-between gap-3 transition-colors">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#121212] dark:bg-white flex items-center justify-center text-white dark:text-[#121212] shadow-xs shrink-0">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-base tracking-tight text-[#121212] dark:text-white truncate">
                {t.savedPlans?.title || "Gespeicherte Studienpläne & Backup"}
              </h3>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3] truncate">
                {user
                  ? `${user.name} (${user.email})`
                  : isTr
                  ? "Tarayıcı Hafızası & .JSON Cihaz Yedeği"
                  : isEn
                  ? "Local Browser Storage & .JSON Device Backup"
                  : "Lokaler Browser-Speicher & .JSON-Geräte-Backup"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#262626] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Quick Save Current Plan Form */}
          {currentPlanData && (
            <div className="p-4 rounded-2xl bg-[#F8F6F0] dark:bg-[#1E1E1E] border border-[#E6E0D2] dark:border-[#333333] space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 text-xs font-bold text-[#121212] dark:text-white">
                  <Bookmark className="w-4 h-4 text-[#E5322D]" />
                  <span>{t.savedPlans?.saveCurrentHeader || "Aktuellen Studienplan speichern"}</span>
                </div>
                {currentPlanData.programLabel && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white dark:bg-[#141414] border border-[#E6E0D2] dark:border-[#2C2C2C] text-[#555555] dark:text-[#A3A3A3] truncate max-w-[260px]">
                    {currentPlanData.programLabel}
                  </span>
                )}
              </div>

              <form onSubmit={handleSaveCurrent} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newPlanName}
                  onChange={(e) => setNewPlanName(e.target.value)}
                  placeholder={defaultPlanTitle || t.savedPlans?.namePlaceholder}
                  className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#333333] text-xs text-[#121212] dark:text-[#F5F5F5] placeholder-[#888888] dark:placeholder-[#666666] focus:outline-none focus:border-[#121212] dark:focus:border-white transition-all"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.savedPlans?.saveBtn || "Speichern"}</span>
                </button>
              </form>
            </div>
          )}

          {/* Portable JSON Backup Export & Import Bar */}
          <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-[#1A1A1A] border border-stone-200 dark:border-[#2C2C2C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-[#121212] dark:text-white">
                {isTr
                  ? "Cihazlar Arası Yedekleme (.JSON)"
                  : isEn
                  ? "Cross-Device Backup (.JSON)"
                  : "Geräte-Backup & Wiederherstellung (.JSON)"}
              </p>
              <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                {isTr
                  ? "Planlarını ve notlarını dosya olarak indirip başka bilgisayar veya telefonda geri yükleyebilirsin."
                  : isEn
                  ? "Download your plans and grades as a file to restore on any laptop, tablet, or phone."
                  : "Sichere deine Pläne & Noten als Datei, um sie auf Laptop, Tablet oder Smartphone zu laden."}
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={handleExportAllBackup}
                className="flex-1 sm:flex-initial px-3 py-1.5 rounded-xl bg-white dark:bg-[#242424] hover:bg-stone-100 dark:hover:bg-[#2E2E2E] border border-[#E6E0D2] dark:border-[#383838] text-xs font-bold text-[#121212] dark:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#E5322D]" />
                <span>{isTr ? "Yedek İndir" : isEn ? "Export .JSON" : "Backup (.json)"}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 sm:flex-initial px-3 py-1.5 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{isTr ? "Yedek Yükle" : isEn ? "Import .JSON" : "Importieren"}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={handleImportFileChange}
              />
            </div>
          </div>

          {saveSuccessMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{saveSuccessMsg}</span>
            </div>
          )}

          {importErrorMsg && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800/80 flex items-center gap-2 text-xs font-semibold text-red-700 dark:text-red-300">
              <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
              <span>{importErrorMsg}</span>
            </div>
          )}

          {/* List of Saved Plans */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#737373] dark:text-[#A3A3A3]">
              {t.savedPlans?.listHeader || "Gespeicherte Pläne"} ({savedPlans.length})
            </h4>

            {savedPlans.length === 0 ? (
              <div className="text-center py-9 px-4 rounded-2xl border border-dashed border-[#E6E0D2] dark:border-[#333333] space-y-2">
                <FolderOpen className="w-8 h-8 text-[#A39B8E] dark:text-[#666666] mx-auto" />
                <p className="text-xs font-semibold text-[#555555] dark:text-[#A3A3A3]">
                  {t.savedPlans?.emptyTitle || "Noch keine gespeicherten Studienpläne vorhanden."}
                </p>
                <p className="text-[11px] text-[#888888] dark:text-[#666666] max-w-sm mx-auto">
                  {t.savedPlans?.emptySubtitle ||
                    "Speichere deinen aktuellen Plan oben mit einem Klick oder importiere eine vorhandene .json-Backup-Datei."}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {savedPlans.map((sp) => {
                  const passedCount = sp.completedModuleIds?.length || 0;
                  return (
                    <div
                      key={sp.id}
                      className="p-4 rounded-2xl bg-white dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] hover:border-[#D5CCBA] dark:hover:border-[#444444] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs group"
                    >
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h5 className="font-bold text-xs sm:text-sm text-[#121212] dark:text-white truncate max-w-[280px] sm:max-w-[340px]">
                            {sp.name}
                          </h5>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                            {sp.totalCredits} ECTS
                          </span>
                          {passedCount > 0 && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                              ✓ {passedCount} {isTr ? "ders geçildi" : isEn ? "passed" : "bestanden"}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                          {sp.programLabel && (
                            <span className="inline-flex items-center gap-1 font-semibold text-[#121212] dark:text-[#E5E5E5]">
                              <GraduationCap className="w-3 h-3 text-[#E5322D]" />
                              {sp.programLabel}
                            </span>
                          )}
                          <span className="truncate">{sp.profileName}</span>
                          {sp.careerTitle && (
                            <span className="flex items-center gap-1 text-amber-800 dark:text-amber-400 font-semibold truncate">
                              <Sparkles className="w-3 h-3 text-amber-500" />
                              {sp.careerTitle}
                            </span>
                          )}
                          <span>{sp.startTurnus === "WiSe" ? "Wintersemester" : "Sommersemester"}</span>
                          <span>• {new Date(sp.updatedAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 w-full sm:w-auto justify-end">
                        <button
                          onClick={() => handleSelectPlan(sp)}
                          className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#333333] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold transition-colors cursor-pointer shadow-2xs"
                        >
                          <span>{t.savedPlans?.loadBtn || "Laden"}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleExportSinglePlan(sp)}
                          className="p-1.5 rounded-xl text-[#666666] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-stone-100 dark:hover:bg-[#282828] transition-colors cursor-pointer"
                          title={isTr ? "Planı .json olarak indir" : isEn ? "Download plan as .json" : "Plan als .json herunterladen"}
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteSavedPlan(sp.id)}
                          className="p-1.5 rounded-xl text-[#888888] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                          title={t.savedPlans?.deleteTitle || "Plan löschen"}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E6E0D2] dark:border-[#262626] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold rounded-xl bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] transition-colors cursor-pointer"
          >
            {t.exportModal?.close || "Schließen"}
          </button>
        </div>
      </div>
    </div>
  );
}
