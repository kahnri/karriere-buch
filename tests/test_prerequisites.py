"""
Tests for Prerequisite Graph and React Flow Exporter.
"""

import json
import os
import unittest

from engine.models import DegreeProgram
from engine.prerequisite_graph import PrerequisiteGraph


class TestPrerequisiteGraph(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        dataset_path = os.path.join(os.path.dirname(__file__), "..", "data", "tu_dortmund_maschinenbau.json")
        with open(dataset_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        cls.program = DegreeProgram.from_json_dict(data)
        cls.graph = PrerequisiteGraph(cls.program)

    def test_total_modules_loaded(self):
        self.assertGreater(len(self.graph.all_modules), 60)
        self.assertIn("MB-128", self.graph.all_modules)
        self.assertIn("MB-127", self.graph.all_modules)
        self.assertIn("MB-241", self.graph.all_modules)

    def test_no_cycles_in_prerequisites(self):
        self.assertFalse(self.graph.has_cycle(), "Prerequisite graph contains circular dependencies!")

    def test_hard_prerequisite_ids(self):
        # MB-128 (Industrial Data Science II) requires MB-127 (Industrial Data Science I)
        prereqs = self.graph.get_prerequisites("MB-128", include_recommended=False)
        self.assertEqual(len(prereqs), 1)
        self.assertEqual(prereqs[0]["module_id"], "MB-127")
        self.assertEqual(prereqs[0]["type"], "hard")

    def test_recommended_prerequisites(self):
        # MB-41 (Arbeitssystemgestaltung II) recommends MB-40 (Arbeitssystemgestaltung I)
        prereqs = self.graph.get_prerequisites("MB-41", include_recommended=True)
        req_ids = [p["module_id"] for p in prereqs]
        self.assertIn("MB-40", req_ids)

        # MB-130 (Advanced Simulation in Metal Forming II) recommends MB-61
        prereqs_130 = self.graph.get_prerequisites("MB-130", include_recommended=True)
        req_ids_130 = [p["module_id"] for p in prereqs_130]
        self.assertIn("MB-61", req_ids_130)

    def test_dependents(self):
        dependents = self.graph.get_dependents("MB-127")
        dep_ids = [d["module_id"] for d in dependents]
        self.assertIn("MB-128", dep_ids)

    def test_react_flow_export(self):
        rf_data = self.graph.export_react_flow(profile_name="IT in Produktion und Logistik")
        self.assertIn("nodes", rf_data)
        self.assertIn("edges", rf_data)
        self.assertGreater(len(rf_data["nodes"]), 10)
        
        # Check node schema
        first_node = rf_data["nodes"][0]
        self.assertIn("id", first_node)
        self.assertIn("position", first_node)
        self.assertIn("x", first_node["position"])
        self.assertIn("y", first_node["position"])
        self.assertIn("data", first_node)


if __name__ == "__main__":
    unittest.main()
