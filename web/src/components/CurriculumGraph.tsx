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
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Filter,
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
  allModulesMap,
  stats,
  t,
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
    <div className="relative w-full h-full bg-[#FAF9F5] dark:bg-[#121211] text-[#1C1917] dark:text-stone-100 font-sans overflow-hidden select-none transition-colors">
      {/* Top Floating Control Bar */}
      <div className="absolute top-3 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2.5 pointer-events-auto">
        {/* View Mode Segmented Switch */}
        <div className="flex items-center p-1 rounded-xl bg-white/95 dark:bg-[#181816]/95 border border-stone-200/80 dark:border-stone-800 shadow-2xs backdrop-blur-md transition-colors">
          <button
            onClick={() => onViewModeChange("plan")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "plan"
                ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] shadow-2xs"
                : "text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800"
            }`}
            title={t?.graph?.viewModePlanTooltip || "Sadece hedeflenen çalışma planındaki dersleri ve önkoşullarını gösterir"}
          >
            <Target className="w-3.5 h-3.5" />
            <span>{t?.graph?.viewModePlan || "Kariyer Planım"}</span>
          </button>

          <button
            onClick={() => onViewModeChange("full")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "full"
                ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] shadow-2xs"
                : "text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800"
            }`}
            title={t?.graph?.viewModeFullTooltip || "Tüm seçmeli ve zorunlu ders havuzunu düzenli sütunlarda gösterir"}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>{t?.graph?.viewModeFull || "Tüm Müfredat"}</span>
          </button>

          <button
            onClick={() => onViewModeChange("prereqs")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "prereqs"
                ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] shadow-2xs"
                : "text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800"
            }`}
            title={t?.graph?.viewModePrereqsTooltip || "Yalnızca aralarında önkoşul bağı bulunan ders zincirlerini gösterir"}
          >
            <GitFork className="w-3.5 h-3.5" />
            <span>{t?.graph?.viewModePrereqs || "Önkoşul Ağları"}</span>
          </button>
        </div>

        {/* Catalog Filter Chips */}
        <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-white/95 dark:bg-[#181816]/95 border border-stone-200/80 dark:border-stone-800 shadow-2xs backdrop-blur-md transition-colors">
          <span className="text-[10px] uppercase font-bold text-stone-400 px-2 flex items-center gap-1">
            <Filter className="w-2.5 h-2.5" />
            {t?.graph?.filterLabel || "Filtre:"}
          </span>
          {(
            [
              { id: "all", label: t?.graph?.filterAll || "Tümü" },
              { id: "mandatory", label: t?.graph?.filterMandatory || "Zorunlu (Pflicht)" },
              { id: "career", label: t?.graph?.filterCareer || "Kariyer Önerisi" },
              { id: "wahl_a", label: t?.graph?.filterWahlA || "Wahl A" },
              { id: "wahl_b", label: t?.graph?.filterWahlB || "Wahl B" },
            ] as const
          ).map((filter) => (
            <button
              key={filter.id}
              onClick={() => onCatalogFilterChange(filter.id)}
              className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 cursor-pointer ${
                catalogFilter === filter.id
                  ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] font-semibold"
                  : "text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800"
              }`}
            >
              <span>{filter.label}</span>
            </button>
          ))}
        </div>

        {/* Stats & Actions */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#181816]/95 border border-stone-200/80 dark:border-stone-800 text-xs font-semibold text-[#1C1917] dark:text-stone-100 shadow-2xs backdrop-blur-md flex items-center gap-2 transition-colors">
            <span className="font-mono">{stats.totalModules}</span>
            <span className="text-stone-500 dark:text-stone-400 text-[11px]">{t?.graph?.modulesCount || "Ders"}</span>
            {stats.edgeCount > 0 && (
              <>
                <span className="text-stone-300 dark:text-stone-700">•</span>
                <span className="font-mono">{stats.edgeCount}</span>
                <span className="text-stone-500 dark:text-stone-400 text-[11px]">{t?.graph?.edgesCount || "Bağ"}</span>
              </>
            )}
          </div>

          <button
            onClick={handleFitView}
            className="p-2 rounded-xl bg-white/95 dark:bg-[#181816]/95 hover:bg-stone-100 dark:hover:bg-stone-800 text-[#1C1917] dark:text-stone-100 border border-stone-200/80 dark:border-stone-800 shadow-2xs transition-colors backdrop-blur-md cursor-pointer"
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
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.2}
          color={isDark ? "#292524" : "#D6D3D1"}
        />
        <Controls className="!bg-white/95 dark:!bg-[#181816]/95 !border-stone-200/80 dark:!border-stone-800 !text-[#1C1917] dark:!text-stone-100 shadow-2xs rounded-xl overflow-hidden" />
        <MiniMap
          nodeStrokeWidth={3}
          nodeColor={(node: { type?: string; data?: Record<string, unknown> }) => {
            if (node.type === "laneHeader") return "transparent";
            if (node.data?.connectionState === "active") return isDark ? "#F5F5F4" : "#1C1917";
            if (node.data?.connectionState === "predecessor") return "#D97706";
            if (node.data?.connectionState === "successor") return "#059669";
            if (node.data?.isInPlan) return "#10B981";
            if (node.data?.is_mandatory) return isDark ? "#D6D3D1" : "#1C1917";
            if (node.data?.is_highlighted) return "#F59E0B";
            return isDark ? "#292524" : "#E7E5E4";
          }}
          className="!bg-white/95 dark:!bg-[#181816]/95 !border-stone-200/80 dark:!border-stone-800 rounded-xl shadow-2xs"
        />
      </ReactFlow>

      {/* Bottom Interactive Context HUD */}
      {hudInfo ? (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-full max-w-[680px] px-4 pointer-events-auto transition-all animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="p-3.5 rounded-2xl bg-white/95 dark:bg-[#181816]/95 border border-stone-200/80 dark:border-stone-800 shadow-xl backdrop-blur-md font-sans">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono font-bold text-xs px-2 py-0.5 rounded-md bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917]">
                    {hudInfo.module.id}
                  </span>
                  <h4 className="font-bold text-sm text-[#1C1917] dark:text-white truncate max-w-[420px]">
                    {hudInfo.module.title}
                  </h4>
                </div>

                {/* Predecessor & Successor Explanations */}
                <div className="text-xs space-y-1 mt-1.5">
                  {hudInfo.hardPrereqs.length > 0 && (
                    <div className="flex items-center gap-1.5 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-lg border border-amber-200/70 dark:border-amber-800/60 font-medium">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                      <span>
                        <strong>{t?.graph?.mandatoryPrereq || "Zorunlu Önkoşul:"}</strong> {t?.graph?.mandatoryPrereqDesc || "Bu dersten önce"}{" "}
                        <strong className="underline">{hudInfo.hardPrereqs.join(", ")}</strong>{" "}
                        {t?.graph?.mandatoryPrereqEnd || "alınmış olmalıdır."}
                      </span>
                    </div>
                  )}

                  {hudInfo.recPrereqs.length > 0 && (
                    <div className="flex items-center gap-1.5 text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-stone-800/80 px-2.5 py-1 rounded-lg border border-stone-200/80 dark:border-stone-700">
                      <Info className="w-3.5 h-3.5 shrink-0 text-stone-500" />
                      <span>
                        <strong>{t?.graph?.recommendedOrder || "Tavsiye Edilen Sıra:"}</strong>{" "}
                        {hudInfo.recPrereqs.join(", ")} {t?.graph?.recommendedOrderDesc || "dersinden sonra alınması önerilir."}
                      </span>
                    </div>
                  )}

                  {hudInfo.unlocked.length > 0 && (
                    <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-200/70 dark:border-emerald-800/60">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>
                        <strong>{t?.graph?.unlocksModule || "Açtığı İleri Ders:"}</strong> {t?.graph?.unlocksModuleDesc || "Başarıyla geçildiğinde"}{" "}
                        <strong className="underline">{hudInfo.unlocked.join(", ")}</strong>{" "}
                        {t?.graph?.unlocksModuleEnd || "dersinin önünü açar."}
                      </span>
                    </div>
                  )}

                  {!hudInfo.hasPrereqs && hudInfo.unlocked.length === 0 && (
                    <p className="text-[11px] text-stone-500 dark:text-stone-400">
                      {t?.graph?.independentModule || "Bağımsız modüldür. Başka bir ders için önkoşul şartı bulunmamaktadır."}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectModule(hudInfo.module.id)}
                className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1C1917] dark:bg-stone-100 hover:bg-stone-800 dark:hover:bg-white text-white dark:text-[#1C1917] text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>{t?.graph?.viewDetails || "Detayları Gör"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Idle Helpful Hint */
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full bg-white/95 dark:bg-[#181816]/95 border border-stone-200/80 dark:border-stone-800 backdrop-blur-xs text-[11px] text-stone-500 dark:text-stone-400 pointer-events-none shadow-2xs hidden sm:block">
          {t?.graph?.hoverHint || "Önkoşul bağlarını ve açtığı ileri dersleri incelemek için bir ders kartının üzerine gelin."}
        </div>
      )}

      {/* Visual Legend */}
      <div className="absolute bottom-4 left-4 z-10 p-3 rounded-2xl bg-white/95 dark:bg-[#181816]/95 border border-stone-200/80 dark:border-stone-800 backdrop-blur-md space-y-1.5 text-[11px] text-stone-600 dark:text-stone-300 shadow-sm hidden lg:block">
        <p className="font-bold text-[11px] text-[#1C1917] dark:text-white mb-1">{t?.graph?.legendTitle || "Müfredat & Önkoşul Lejantı"}</p>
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
          <span className="w-2.5 h-2.5 rounded-full bg-[#1C1917] dark:bg-white" />
          <span>{t?.graph?.legendCareer || "Kariyer Hedefi İçin Öncelikli"}</span>
        </div>
      </div>
    </div>
  );
}
