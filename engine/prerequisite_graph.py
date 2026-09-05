"""
Prerequisite Dependency Graph and React Flow Exporter for KarriereBuch.
Constructs Directed Acyclic Graphs (DAGs) of course requirements, checks for cycles,
and exports React Flow-compatible JSON node-and-edge structures.
"""

from typing import Dict, List, Set, Optional, Any
from .models import DegreeProgram, Module


class PrerequisiteGraph:
    def __init__(self, program: DegreeProgram):
        self.program = program
        self.all_modules: Dict[str, Module] = {}
        self.all_modules.update(self.program.core_mandatory)
        self.all_modules.update(self.program.modules)
        
        # Adjacency lists
        # source -> targets (target depends on source, i.e., source must be taken before target)
        self.forward_edges: Dict[str, List[Dict[str, Any]]] = {mid: [] for mid in self.all_modules}
        # target -> sources (sources that target requires/recommends)
        self.backward_edges: Dict[str, List[Dict[str, Any]]] = {mid: [] for mid in self.all_modules}

        self._build_graph()

    def _build_graph(self):
        for mod_id, mod in self.all_modules.items():
            # Hard prerequisites
            for req in mod.prerequisites.hard:
                if req in self.all_modules:
                    self.forward_edges[req].append({"target": mod_id, "type": "hard"})
                    self.backward_edges[mod_id].append({"source": req, "type": "hard"})
            
            # Recommended prerequisites (internal master modules)
            for req in mod.prerequisites.recommended:
                if req in self.all_modules:
                    self.forward_edges[req].append({"target": mod_id, "type": "recommended"})
                    self.backward_edges[mod_id].append({"source": req, "type": "recommended"})

    def get_prerequisites(self, module_id: str, recursive: bool = False, include_recommended: bool = True) -> List[Dict[str, Any]]:
        """Returns list of prerequisite modules that must/should be taken before module_id."""
        if module_id not in self.all_modules:
            return []

        if not recursive:
            edges = self.backward_edges.get(module_id, [])
            if not include_recommended:
                edges = [e for e in edges if e["type"] == "hard"]
            return [
                {
                    "module_id": e["source"],
                    "title": self.all_modules[e["source"]].title,
                    "type": e["type"],
                    "turnus": self.all_modules[e["source"]].turnus
                }
                for e in edges
            ]

        visited: Set[str] = set()
        result: List[Dict[str, Any]] = []

        def dfs(curr: str):
            for edge in self.backward_edges.get(curr, []):
                if not include_recommended and edge["type"] != "hard":
                    continue
                src = edge["source"]
                if src not in visited:
                    visited.add(src)
                    result.append({
                        "module_id": src,
                        "title": self.all_modules[src].title,
                        "type": edge["type"],
                        "turnus": self.all_modules[src].turnus
                    })
                    dfs(src)

        dfs(module_id)
        return result

    def get_dependents(self, module_id: str) -> List[Dict[str, Any]]:
        """Returns list of modules that depend on or recommend module_id."""
        edges = self.forward_edges.get(module_id, [])
        return [
            {
                "module_id": e["target"],
                "title": self.all_modules[e["target"]].title,
                "type": e["type"],
                "turnus": self.all_modules[e["target"]].turnus
            }
            for e in edges
        ]

    def has_cycle(self) -> bool:
        """Detects if any dependency cycle exists."""
        visited: Set[str] = set()
        rec_stack: Set[str] = set()

        def dfs(node: str) -> bool:
            visited.add(node)
            rec_stack.add(node)
            for edge in self.forward_edges.get(node, []):
                neighbour = edge["target"]
                if neighbour not in visited:
                    if dfs(neighbour):
                        return True
                elif neighbour in rec_stack:
                    return True
            rec_stack.remove(node)
            return False

        for mod_id in self.all_modules:
            if mod_id not in visited:
                if dfs(mod_id):
                    return True
        return False

    def export_react_flow(
        self,
        profile_name: Optional[str] = None,
        highlight_module_ids: Optional[List[str]] = None
    ) -> Dict[str, Any]:
        """
        Exports graph representation tailored for React Flow:
        - Columns by recommended semester:
          Sem 1 -> x=50, Sem 2 -> x=380, Sem 3 / Other -> x=710
        - Distinct styling for Hard vs. Recommended edges
        - Module tags and highlight flags for UI rendering
        """
        highlight_set = set(highlight_module_ids or [])
        profile = self.program.profiles.get(profile_name) if profile_name else None
        mandatory_ids = set(profile.mandatory_module_ids if profile else [])
        mandatory_ids.update(self.program.core_mandatory.keys())

        # Filter modules to show: if profile is specified, show modules usable in this profile
        visible_modules = {}
        for mid, mod in self.all_modules.items():
            if profile_name:
                if mid in self.program.core_mandatory:
                    visible_modules[mid] = mod
                elif profile_name in mod.verwendbarkeit:
                    visible_modules[mid] = mod
            else:
                visible_modules[mid] = mod

        # Layout positioning
        col_y_counters = {1: 50, 2: 50, 3: 50}
        nodes = []
        node_pos_map = {}

        # Sort modules by semester, then ID
        sorted_mods = sorted(
            visible_modules.values(),
            key=lambda m: (
                1 if m.semester_recommended in (1, "1") else (2 if m.semester_recommended in (2, "2") else 3),
                m.id
            )
        )

        for mod in sorted_mods:
            sem_val = mod.semester_recommended
            if sem_val in (1, "1"):
                sem_col = 1
                x = 50
            elif sem_val in (2, "2"):
                sem_col = 2
                x = 380
            else:
                sem_col = 3
                x = 710

            y = col_y_counters[sem_col]
            col_y_counters[sem_col] += 110
            node_pos_map[mod.id] = (x, y)

            cat = "Pflicht" if mod.id in mandatory_ids else (
                mod.verwendbarkeit.get(profile_name, "Wahlmodul") if profile_name else "Modul"
            )

            is_hl = mod.id in highlight_set

            nodes.append({
                "id": mod.id,
                "type": "moduleNode",
                "position": {"x": x, "y": y},
                "data": {
                    "id": mod.id,
                    "title": mod.title,
                    "credits": mod.credits,
                    "turnus": mod.turnus,
                    "semester_recommended": mod.semester_recommended,
                    "catalog": cat,
                    "is_mandatory": mod.id in mandatory_ids,
                    "is_highlighted": is_hl,
                    "responsible": mod.responsible,
                    "language": mod.language,
                    "career_tags": mod.career_tags[:3],
                    "exam": mod.exam.type
                }
            })

        edges = []
        edge_idx = 1
        for src_id, targets in self.forward_edges.items():
            if src_id not in visible_modules:
                continue
            for t in targets:
                tgt_id = t["target"]
                if tgt_id not in visible_modules:
                    continue

                edge_type = t["type"]
                is_hard = (edge_type == "hard")
                is_hl_edge = (src_id in highlight_set and tgt_id in highlight_set)

                edges.append({
                    "id": f"e-{src_id}-{tgt_id}-{edge_idx}",
                    "source": src_id,
                    "target": tgt_id,
                    "label": "Voraussetzung" if is_hard else "Empfohlen",
                    "animated": is_hard,
                    "style": {
                        "stroke": "#ef4444" if is_hard else "#6366f1",
                        "strokeWidth": 2.5 if (is_hard or is_hl_edge) else 1.5,
                        "strokeDasharray": "5,5" if not is_hard else None
                    },
                    "data": {
                        "prerequisite_type": edge_type,
                        "is_highlighted": is_hl_edge
                    }
                })
                edge_idx += 1

        return {
            "meta": {
                "profile": profile_name or "All Profiles",
                "node_count": len(nodes),
                "edge_count": len(edges)
            },
            "nodes": nodes,
            "edges": edges
        }
