"""
Tests for Career Optimizer and Study Plan Validator.
"""

import json
import os
import unittest

from engine.models import DegreeProgram
from engine.career_optimizer import CareerOptimizer
from engine.validator import StudyPlanValidator


class TestCareerOptimizer(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        dataset_path = os.path.join(os.path.dirname(__file__), "..", "data", "tu_dortmund_maschinenbau.json")
        with open(dataset_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        cls.program = DegreeProgram.from_json_dict(data)
        cls.optimizer = CareerOptimizer(cls.program)
        cls.validator = StudyPlanValidator(cls.program)

    def test_optimize_industrial_data_scientist(self):
        plan, meta = self.optimizer.optimize_plan(
            profile_name="IT in Produktion und Logistik",
            career_target_id="industrial_data_scientist",
            start_turnus="WiSe"
        )
        self.assertIsNotNone(plan)
        self.assertGreaterEqual(meta["total_credits"], 90.0)

        # Verify key modules are included
        planned_ids = [p.module_id for p in plan.planned_modules]
        self.assertIn("MB-147", planned_ids)
        self.assertIn("MB-144", planned_ids)
        self.assertIn("MB-241", planned_ids)
        self.assertIn("MB-127", planned_ids)  # Industrial Data Science I
        self.assertIn("MB-128", planned_ids)  # Industrial Data Science II

        # Check prerequisite ordering: MB-127 before MB-128
        sem_127 = [p.semester for p in plan.planned_modules if p.module_id == "MB-127"][0]
        sem_128 = [p.semester for p in plan.planned_modules if p.module_id == "MB-128"][0]
        self.assertLessEqual(sem_127, sem_128)

        # Validate with validator
        val_res = self.validator.validate(plan)
        self.assertTrue(val_res.is_valid, f"Validation errors: {val_res.errors}")

    def test_optimize_produktionstechnik(self):
        plan, meta = self.optimizer.optimize_plan(
            profile_name="Produktionstechnik",
            career_target_id="smart_factory_operations_manager",
            start_turnus="SoSe"
        )
        self.assertIsNotNone(plan)
        self.assertGreaterEqual(meta["total_credits"], 90.0)

        planned_ids = [p.module_id for p in plan.planned_modules]
        # Check mandatory modules for Produktionstechnik: MB-29, MB-98, MB-28, MB-30
        for m_id in ["MB-29", "MB-98", "MB-28", "MB-30"]:
            self.assertIn(m_id, planned_ids)

        val_res = self.validator.validate(plan)
        self.assertTrue(val_res.is_valid, f"Validation errors: {val_res.errors}")

    def test_optimize_computational_mechanics(self):
        plan, meta = self.optimizer.optimize_plan(
            profile_name="Modellierung und Simulation in der Mechanik",
            career_target_id="cae_simulation_specialist",
            start_turnus="WiSe"
        )
        self.assertIsNotNone(plan)
        self.assertGreaterEqual(meta["total_credits"], 90.0)

        planned_ids = [p.module_id for p in plan.planned_modules]
        # Mandatory modules for Mechanik: MB-61, MB-50, MB-48, MB-49, MB-51
        for m_id in ["MB-61", "MB-50", "MB-48", "MB-49", "MB-51"]:
            self.assertIn(m_id, planned_ids)

        val_res = self.validator.validate(plan)
        self.assertTrue(val_res.is_valid, f"Validation errors: {val_res.errors}")


if __name__ == "__main__":
    unittest.main()
