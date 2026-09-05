"use client";

import React, { useMemo, useCallback, useRef } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  ReactFlowInstance,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { ModuleNode } from "./ModuleNode";
import { LaneHeaderNode } from "./LaneHeaderNode";
import { ViewMode, CatalogFilter, LayoutResult } from "@/utils/graphLayout";
import { Module } from "@/types/curriculum";
import { useTheme } from "@/context/ThemeContext";
import {
  Target,
  Grid,
  GitFork,
  Maximize2,
  Info,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Filter,
  Lock,
} from "lucide-react";
import { Translations } from "@/locales";

interface CurriculumGraphProps {
  nodes: Node[];
  edges: Edge[];
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  catalogFilter: CatalogFilter;
  onCatalogFilterChange: (filter: CatalogFilter) => void;
  onSelectModule: (id: string) => void;
  hoveredModuleId: string | null;
  onHoverModule: (id: string | null) => void;
  activeModuleId: string | null;
  activeModule: Module | null;
  allModulesMap: Map<string, Module>;
  stats: LayoutResult["stats"];
  t?: Translations;
  isPremium?: boolean;
  onRequirePremium?: (context?: "career" | "filters" | "general") => void;
}

const nodeTypes = {
  moduleNode: ModuleNode,
  laneHeader: LaneHeaderNode,
};

export function CurriculumGraph({
  nodes: initialNodes,
  edges: initialEdges,
  viewMode,
  onViewModeChange,
  catalogFilter,
  onCatalogFilterChange,
  onSelectModule,
  hoveredModuleId,
  onHoverModule,
  activeModuleId,
  activeModule,
  allModulesMap,
  stats,
  t,
  isPremium = false,
  onRequirePremium,
}: CurriculumGraphProps) {
  const { isDark } = useTheme();
  const reactFlowRef = useRef<ReactFlowInstance | null>(null);

  // Inject hover callbacks into module nodes
  const nodes = useMemo(() => {
    return initialNodes.map((n) => {
      if (n.type === "moduleNode") {
        return {
          ...n,
          data: {
            ...n.data,
            onSelectModule,
            onHoverModule,
          },
        };
      }
      return n;
    });
  }, [initialNodes, onSelectModule, onHoverModule]);

  const [currentNodes, setNodes, onNodesChange] = useNodesState(nodes);
  const [currentEdges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Keep state in sync with props
  React.useEffect(() => {
    setNodes(nodes);
  }, [nodes, setNodes]);

  React.useEffect(() => {
    setEdges(initialEdges);
  }, [initialEdges, setEdges]);

  // Fit view helper
  const handleFitView = useCallback(() => {
    if (reactFlowRef.current) {
      reactFlowRef.current.fitView({ padding: 0.12, duration: 400 });
    }
  }, []);

  // When viewMode changes, automatically fit view
  React.useEffect(() => {
    const timer = setTimeout(() => {
      handleFitView();
    }, 100);
    return () => clearTimeout(timer);
  }, [viewMode, handleFitView]);

  // Inspect focal module for bottom interactive HUD
  const focalId = hoveredModuleId || activeModuleId;
  const focalModule = focalId ? allModulesMap.get(focalId) || null : null;

  // Build HUD relationship summary
  const hudInfo = useMemo(() => {
    if (!focalModule) return null;

    const prs = focalModule.prerequisites?.hard || [];
    const recs = focalModule.prerequisites?.recommended || [];
    const hasPrereqs = prs.length > 0 || recs.length > 0;

    // Find modules that list this focalModule as prereq
    const unlocked: string[] = [];
    allModulesMap.forEach((m) => {
      if (
        m.prerequisites?.hard?.includes(focalModule.id) ||
        m.prerequisites?.recommended?.includes(focalModule.id)
      ) {
        unlocked.push(`${m.id} (${m.title})`);
      }
    });

    return {
      module: focalModule,
      hardPrereqs: prs.map((id) => allModulesMap.get(id)?.title || id),
      recPrereqs: recs.map((id) => allModulesMap.get(id)?.title || id),
      unlocked,
      hasPrereqs,
    };
  }, [focalModule, allModulesMap]);

  return (
    <div className="relative w-full h-full bg-[#F8F6F0] dark:bg-[#0F0F0F] text-[#121212] dark:text-[#F5F5F5] font-sans overflow-hidden select-none transition-colors">
      {/* Top Floating Control Bar */}
      <div className="absolute top-3 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2.5 pointer-events-auto">
        {/* View Mode Segmented Switch */}
        <div className="flex items-center p-1 rounded-xl bg-white/95 dark:bg-[#1C1C1C]/95 border border-[#E6E0D2] dark:border-[#333333] shadow-2xs backdrop-blur-md transition-colors">
          <button
            onClick={() => onViewModeChange("plan")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              viewMode === "plan"
                ? "bg-[#121212] dark:bg-white text-white dark:text-[#121212] shadow-xs"
                : "text-[#555555] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A]"
            }`}
            title={t?.graph?.viewModePlanTooltip || "Sadece hedeflenen çalışma planındaki dersleri ve önkoşullarını gösterir"}
          >
            <Target className="w-3.5 h-3.5" />
            <span>{t?.graph?.viewModePlan || "Kariyer Planım"}</span>
          </button>

          <button
            onClick={() => onViewModeChange("full")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              viewMode === "full"
                ? "bg-[#121212] dark:bg-white text-white dark:text-[#121212] shadow-xs"
                : "text-[#555555] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A]"
            }`}
            title={t?.graph?.viewModeFullTooltip || "Tüm seçmeli ve zorunlu ders havuzunu düzenli sütunlarda gösterir"}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>{t?.graph?.viewModeFull || "Tüm Müfredat"}</span>
          </button>

          <button
            onClick={() => onViewModeChange("prereqs")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              viewMode === "prereqs"
                ? "bg-[#121212] dark:bg-white text-white dark:text-[#121212] shadow-xs"
                : "text-[#555555] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A]"
            }`}
            title={t?.graph?.viewModePrereqsTooltip || "Yalnızca aralarında önkoşul bağı bulunan ders zincirlerini gösterir"}
          >
            <GitFork className="w-3.5 h-3.5" />
            <span>{t?.graph?.viewModePrereqs || "Önkoşul Ağları"}</span>
          </button>
        </div>

        {/* Catalog Filter Chips */}
        <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-white/95 dark:bg-[#1C1C1C]/95 border border-[#E6E0D2] dark:border-[#333333] shadow-2xs backdrop-blur-md transition-colors">
          <span className="text-[10px] uppercase font-bold text-[#888888] dark:text-[#A3A3A3] px-2 flex items-center gap-1">
            <Filter className="w-2.5 h-2.5" />
            {t?.graph?.filterLabel || "Filtre:"}
          </span>
          {(
            [
              { id: "all", label: t?.graph?.filterAll || "Tümü", isLocked: false },
              { id: "mandatory", label: t?.graph?.filterMandatory || "Zorunlu (Pflicht)", isLocked: false },
              { id: "career", label: t?.graph?.filterCareer || "Kariyer Önerisi", isLocked: true },
              { id: "wahl_a", label: t?.graph?.filterWahlA || "Wahl A", isLocked: true },
              { id: "wahl_b", label: t?.graph?.filterWahlB || "Wahl B", isLocked: true },
            ] as const
          ).map((filter) => {
            const isFilterLocked = filter.isLocked && !isPremium;
            return (
              <button
                key={filter.id}
                onClick={() => {
                  if (isFilterLocked) {
                    onRequirePremium?.("filters");
                  } else {
                    onCatalogFilterChange(filter.id);
                  }
                }}
                className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-all flex items-center gap-1 cursor-pointer ${
                  catalogFilter === filter.id && !isFilterLocked
                    ? "bg-[#121212] dark:bg-white text-white dark:text-[#121212] font-semibold"
                    : isFilterLocked
                    ? "text-[#737373] dark:text-[#A3A3A3] hover:text-amber-800 dark:hover:text-amber-300 hover:bg-amber-50/70 dark:hover:bg-amber-950/40"
                    : "text-[#555555] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A]"
                }`}
              >
                <span>{filter.label}</span>
                {isFilterLocked && (
                  <span className="p-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300" title="Pro Özellik">
                    <Lock className="w-2.5 h-2.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Stats & Actions */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#1C1C1C]/95 border border-[#E6E0D2] dark:border-[#333333] text-xs font-semibold text-[#121212] dark:text-[#F5F5F5] shadow-2xs backdrop-blur-md flex items-center gap-2 transition-colors">
            <span className="font-mono">{stats.totalModules}</span>
            <span className="text-[#737373] dark:text-[#A3A3A3] text-[11px]">{t?.graph?.modulesCount || "Ders Gösteriliyor"}</span>
            {stats.edgeCount > 0 && (
              <>
                <span className="text-[#D5CCBA] dark:text-[#444444]">•</span>
                <span className="font-mono">{stats.edgeCount}</span>
                <span className="text-[#737373] dark:text-[#A3A3A3] text-[11px]">{t?.graph?.edgesCount || "Önkoşul Bağı"}</span>
              </>
            )}
          </div>

          <button
            onClick={handleFitView}
            className="p-2 rounded-xl bg-white/95 dark:bg-[#1C1C1C]/95 hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A] text-[#121212] dark:text-[#F5F5F5] border border-[#E6E0D2] dark:border-[#333333] shadow-2xs transition-colors backdrop-blur-md cursor-pointer"
            title={t?.graph?.fitView || "Görünümü Ortala (Fit View)"}
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main React Flow Canvas */}
      <ReactFlow
        nodes={currentNodes}
        edges={currentEdges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onInit={(instance) => {
          reactFlowRef.current = instance;
          instance.fitView({ padding: 0.12 });
        }}
        fitView
        fitViewOptions={{ padding: 0.12 }}
        minZoom={0.25}
        maxZoom={1.6}
        defaultEdgeOptions={{
          type: "smoothstep",
        }}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1.2} color={isDark ? "#333333" : "#D5CCBA"} />
        <Controls className="!bg-white dark:!bg-[#1C1C1C] !border-[#E6E0D2] dark:!border-[#333333] !text-[#121212] dark:!text-[#F5F5F5] shadow-2xs rounded-xl overflow-hidden" />
        <MiniMap
          nodeStrokeWidth={3}
          nodeColor={(node: any) => {
            if (node.type === "laneHeader") return "transparent";
            if (node.data?.connectionState === "active") return isDark ? "#FFFFFF" : "#121212";
            if (node.data?.connectionState === "predecessor") return "#D97706";
            if (node.data?.connectionState === "successor") return "#059669";
            if (node.data?.isInPlan) return "#10B981";
            if (node.data?.is_mandatory) return isDark ? "#CCCCCC" : "#121212";
            if (node.data?.is_highlighted) return isDark ? "#888888" : "#444444";
            return isDark ? "#2D2D2D" : "#E6E0D2";
          }}
          className="!bg-white/90 dark:!bg-[#1C1C1C]/90 !border-[#E6E0D2] dark:!border-[#333333] rounded-xl shadow-2xs"
        />
      </ReactFlow>

      {/* Bottom Interactive Context HUD (Appears when hovering or selecting a module) */}
      {hudInfo ? (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-full max-w-[680px] px-4 pointer-events-auto transition-all animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="p-3.5 rounded-2xl bg-white/95 dark:bg-[#1C1C1C]/95 border-2 border-[#121212] dark:border-[#444444] shadow-xl backdrop-blur-md font-sans">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono font-bold text-xs px-2 py-0.5 rounded-md bg-[#121212] dark:bg-white text-white dark:text-[#121212]">
                    {hudInfo.module.id}
                  </span>
                  <h4 className="font-bold text-sm text-[#121212] dark:text-white truncate max-w-[420px]">
                    {hudInfo.module.title}
                  </h4>
                </div>

                {/* Predecessor & Successor Explanations */}
                <div className="text-xs space-y-1 mt-1.5">
                  {hudInfo.hardPrereqs.length > 0 && (
                    <div className="flex items-center gap-1.5 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-lg border border-amber-200 dark:border-amber-800/60 font-medium">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                      <span>
                        <strong>{t?.graph?.mandatoryPrereq || "Zorunlu Önkoşul:"}</strong> {t?.graph?.mandatoryPrereqDesc || "Bu dersten önce"}{" "}
                        <strong className="underline">{hudInfo.hardPrereqs.join(", ")}</strong>{" "}
                        {t?.graph?.mandatoryPrereqEnd || "alınmış olmalıdır."}
                      </span>
                    </div>
                  )}

                  {hudInfo.recPrereqs.length > 0 && (
                    <div className="flex items-center gap-1.5 text-indigo-900 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-1 rounded-lg border border-indigo-200 dark:border-indigo-800/60">
                      <Info className="w-3.5 h-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                      <span>
                        <strong>{t?.graph?.recommendedOrder || "Tavsiye Edilen Sıra:"}</strong>{" "}
                        {hudInfo.recPrereqs.join(", ")} {t?.graph?.recommendedOrderDesc || "dersinden sonra alınması önerilir."}
                      </span>
                    </div>
                  )}

                  {hudInfo.unlocked.length > 0 && (
                    <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800/60">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>
                        <strong>{t?.graph?.unlocksModule || "Açtığı İleri Ders:"}</strong> {t?.graph?.unlocksModuleDesc || "Başarıyla geçildiğinde"}{" "}
                        <strong className="underline">{hudInfo.unlocked.join(", ")}</strong>{" "}
                        {t?.graph?.unlocksModuleEnd || "dersinin önünü açar."}
                      </span>
                    </div>
                  )}

                  {!hudInfo.hasPrereqs && hudInfo.unlocked.length === 0 && (
                    <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                      {t?.graph?.independentModule || "Bağımsız modüldür. Başka bir ders için önkoşul şartı bulunmamaktadır."}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectModule(hudInfo.module.id)}
                className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#333333] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <span>{t?.graph?.viewDetails || "Detayları Gör"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Idle Helpful Hint */
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full bg-white/80 dark:bg-[#1C1C1C]/80 border border-[#E6E0D2] dark:border-[#333333] backdrop-blur-xs text-[11px] text-[#737373] dark:text-[#A3A3A3] pointer-events-none shadow-2xs hidden sm:block">
          {t?.graph?.hoverHint || "💡 Önkoşul bağlarını ve açtığı ileri dersleri incelemek için bir ders kartının üzerine gelin."}
        </div>
      )}

      {/* Visual Legend */}
      <div className="absolute bottom-4 left-4 z-10 p-3 rounded-2xl bg-white/95 dark:bg-[#1C1C1C]/95 border border-[#E6E0D2] dark:border-[#333333] backdrop-blur-md space-y-1.5 text-[11px] text-[#444444] dark:text-[#D4D4D4] shadow-md hidden lg:block">
        <p className="font-extrabold text-[11px] text-[#121212] dark:text-white mb-1">{t?.graph?.legendTitle || "Müfredat & Önkoşul Lejantı"}</p>
        <div className="flex items-center gap-2">
          <span className="w-4 h-0.5 bg-[#DC2626] rounded" />
          <span className="font-medium">{t?.graph?.legendMandatory || "Zorunlu Önkoşul (Prüfungsordnung)"}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-0.5 border-b border-[#6366F1] border-dashed" />
          <span>{t?.graph?.legendRecommended || "Tavsiye Edilen Sıra (I → II)"}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#059669]" />
          <span>{t?.graph?.legendInPlan || "Çalışma Planında"}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#121212] dark:bg-white" />
          <span>{t?.graph?.legendCareer || "Kariyer Hedefi İçin Öncelikli"}</span>
        </div>
      </div>
    </div>
  );
}
