"use client";

import React, { useState } from "react";
import {
  X,
  Bookmark,
  Plus,
  Trash2,
  Calendar,
  Sparkles,
  CheckCircle2,
  GraduationCap,
  ArrowRight,
  FolderOpen,
} from "lucide-react";
import { useAuth, isAuthorizedDeveloper } from "@/context/AuthContext";
import { SavedStudyPlan } from "@/types/auth";
import { PlannedModule, ValidationStatus, CareerTarget } from "@/types/curriculum";
import { Translations } from "@/locales";

interface SavedPlansModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlanData?: {
    plan: PlannedModule[];
    profileName: string;
    career?: CareerTarget | null;
    startTurnus: "WiSe" | "SoSe";
    validation: ValidationStatus;
  };
  onLoadPlan?: (plan: SavedStudyPlan) => void;
  t: Translations;
}

export function SavedPlansModal({
  isOpen,
  onClose,
  currentPlanData,
  onLoadPlan,
  t,
}: SavedPlansModalProps) {
  const { user, savedPlans, saveCurrentPlan, deleteSavedPlan } = useAuth();
  const [newPlanName, setNewPlanName] = useState("");
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSaveCurrent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPlanData) return;

    const maxPlans =
      user?.plan === "master" || user?.plan === "semester" || (user && isAuthorizedDeveloper(user.email))
        ? Infinity
        : user?.plan === "career"
        ? 3
        : 1;

    if (savedPlans.length >= maxPlans) {
      alert(
        user?.plan === "career"
          ? "Karriere-Report planınızla en fazla 3 çalışma planı saklayabilirsiniz. Sınırsız plan kaydetmek için Semester-Pass paketine yükseltebilirsiniz."
          : "Ücretsiz hesapla en fazla 1 adet çalışma planı saklayabilirsiniz. Sınırsız plan kaydetmek için Pro pakete yükseltebilirsiniz."
      );
      return;
    }

    const defaultName = `${currentPlanData.profileName}${currentPlanData.career ? ` • ${currentPlanData.career.title}` : ""}`;
    const planName = newPlanName.trim() || defaultName;

    saveCurrentPlan(planName, {
      profileName: currentPlanData.profileName,
      careerTitle: currentPlanData.career?.title,
      careerId: currentPlanData.career?.id,
      startTurnus: currentPlanData.startTurnus,
      totalCredits: currentPlanData.validation.totalCredits,
      isValid: currentPlanData.validation.isValid,
      plan: currentPlanData.plan,
    });

    setNewPlanName("");
    setSaveSuccessMsg(`"${planName}" ${t.savedPlans?.savedSuccess || "planı kaydedildi!"}`);
    setTimeout(() => {
      setSaveSuccessMsg(null);
    }, 3500);
  };

  const handleSelectPlan = (savedPlan: SavedStudyPlan) => {
    onLoadPlan?.(savedPlan);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-xl max-h-[85vh] flex flex-col bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-center justify-between transition-colors">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#121212] dark:bg-white flex items-center justify-center text-white dark:text-[#121212] shadow-xs">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#121212] dark:text-white">
                {t.savedPlans?.title || "Kayıtlı Çalışma Planlarım"}
              </h3>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
                {user ? `${user.name} (${user.email})` : "Misafir Oturumu"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#262626] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Save Current Plan Form */}
          {currentPlanData && (
            <div className="p-4 rounded-2xl bg-[#F8F6F0] dark:bg-[#1E1E1E] border border-[#E6E0D2] dark:border-[#333333] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#121212] dark:text-white">
                <Bookmark className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>{t.savedPlans?.saveCurrentHeader || "Aktif Planı Hafızaya Kaydet"}</span>
              </div>

              <form onSubmit={handleSaveCurrent} className="flex gap-2">
                <input
                  type="text"
                  value={newPlanName}
                  onChange={(e) => setNewPlanName(e.target.value)}
                  placeholder={
                    t.savedPlans?.namePlaceholder ||
                    `${currentPlanData.profileName}${currentPlanData.career ? ` • ${currentPlanData.career.title}` : ""}`
                  }
                  className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#333333] text-xs text-[#121212] dark:text-[#F5F5F5] placeholder-[#888888] dark:placeholder-[#666666] focus:outline-none focus:border-[#121212] dark:focus:border-white transition-all"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.savedPlans?.saveBtn || "Kaydet"}</span>
                </button>
              </form>

              {saveSuccessMsg && (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{saveSuccessMsg}</span>
                </div>
              )}
            </div>
          )}

          {/* List of Saved Plans */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#737373] dark:text-[#A3A3A3]">
              {t.savedPlans?.listHeader || "Kayıtlı Planlar"} ({savedPlans.length})
            </h4>

            {savedPlans.length === 0 ? (
              <div className="text-center py-10 px-4 rounded-2xl border border-dashed border-[#E6E0D2] dark:border-[#333333] space-y-2">
                <FolderOpen className="w-8 h-8 text-[#A39B8E] dark:text-[#666666] mx-auto" />
                <p className="text-xs font-semibold text-[#555555] dark:text-[#A3A3A3]">
                  {t.savedPlans?.emptyTitle || "Henüz kayıtlı bir planınız bulunmuyor."}
                </p>
                <p className="text-[11px] text-[#888888] dark:text-[#666666] max-w-sm mx-auto">
                  {t.savedPlans?.emptySubtitle ||
                    "Yukarıdaki kutudan aktif müfredatınızı adlandırarak kaydedebilir ve dilediğiniz an geri yükleyebilirsiniz."}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {savedPlans.map((sp) => (
                  <div
                    key={sp.id}
                    className="p-4 rounded-2xl bg-white dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] hover:border-[#D5CCBA] dark:hover:border-[#444444] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs group"
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h5 className="font-bold text-xs sm:text-sm text-[#121212] dark:text-white truncate">
                          {sp.name}
                        </h5>
                        <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                          {sp.totalCredits} ECTS
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#737373] dark:text-[#A3A3A3]">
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

                    <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
                      <button
                        onClick={() => handleSelectPlan(sp)}
                        className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#333333] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold transition-colors cursor-pointer shadow-2xs"
                      >
                        <span>{t.savedPlans?.loadBtn || "Yükle"}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => deleteSavedPlan(sp.id)}
                        className="p-1.5 rounded-xl text-[#888888] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                        title={t.savedPlans?.deleteTitle || "Planı Sil"}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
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
            {t.exportModal?.close || "Kapat"}
          </button>
        </div>
      </div>
    </div>
  );
}
