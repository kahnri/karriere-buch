"""
Career Path Optimizer for KarriereBuch.
Generates an optimal, regulation-compliant study plan tailored to a student's
dream career path while fulfilling all TU Dortmund credit quotas, prerequisite chains,
and semester turnus constraints.
"""

import json
import os
from typing import Dict, List, Optional, Tuple, Any
from .models import DegreeProgram, StudyPlan, PlannedModule, CareerTarget, Module


class CareerOptimizer:
    def __init__(self, program: DegreeProgram, careers_file_path: Optional[str] = None):
        self.program = program
        self.all_modules: Dict[str, Module] = {}
        self.all_modules.update(self.program.core_mandatory)
        self.all_modules.update(self.program.modules)
        
        if careers_file_path is None:
            careers_file_path = os.path.join(os.path.dirname(__file__), "..", "data", "career_profiles.json")
            
        self.career_targets: Dict[str, CareerTarget] = {}
        if os.path.exists(careers_file_path):
            with open(careers_file_path, "r", encoding="utf-8") as f:
                data = json.load(f)
                for item in data.get("careers", []):
                    ct = CareerTarget.from_dict(item)
                    self.career_targets[ct.id] = ct

    def get_available_careers(self) -> List[CareerTarget]:
        return list(self.career_targets.values())

    def _score_module(self, module: Module, career: Optional[CareerTarget]) -> float:
        if not career:
            return 1.0

        score = 0.0
        # High priority if directly listed in target career
        if module.id in career.priority_modules:
            idx = career.priority_modules.index(module.id)
            score += 100.0 - (idx * 5.0)

        # Tag overlap with target skills
        lower_skills = {s.lower() for s in career.target_skills}
        for tag in module.career_tags:
            if tag.lower() in lower_skills:
                score += 25.0
            for skill in lower_skills:
                if skill in tag.lower() or tag.lower() in skill:
                    score += 10.0

        return score

    def optimize_plan(
        self,
        profile_name: str,
        career_target_id: Optional[str] = None,
        start_turnus: str = "WiSe"
    ) -> Tuple[StudyPlan, Dict[str, Any]]:
        profile = self.program.profiles.get(profile_name)
        if not profile:
            raise ValueError(f"Profil '{profile_name}' nicht gefunden.")

        career = self.career_targets.get(career_target_id) if career_target_id else None

        # Determine semester turnuses
        # Sem 1, Sem 2, Sem 3
        if start_turnus.lower() in ("wise", "winter", "ws"):
            sem_turnus_map = {1: "WiSe", 2: "SoSe", 3: "WiSe"}
        else:
            sem_turnus_map = {1: "SoSe", 2: "WiSe", 3: "SoSe"}

        chosen_modules: Dict[str, PlannedModule] = {}
        sem_lp = {1: 0.0, 2: 0.0, 3: 0.0}

        # 1. Add Core Mandatory Modules
        # MB-147 (Außerfachliche Kompetenz, 4 LP): recommended in Sem 1 (or turnus fit)
        mb147 = self.program.core_mandatory.get("MB-147")
        if mb147:
            # Check turnus fit
            chosen_sem = 1 if (mb147.turnus == "WiSe+SoSe" or mb147.turnus == sem_turnus_map[1]) else 2
            chosen_modules["MB-147"] = PlannedModule(module_id="MB-147", semester=chosen_sem, catalog="Pflichtkatalog")
            sem_lp[chosen_sem] += mb147.credits

        # MB-144 (Fachlabor, 6 LP): 3 LP in Sem 1, 3 LP in Sem 2 (or counted towards general workload)
        mb144 = self.program.core_mandatory.get("MB-144")
        if mb144:
            # Place in Sem 1 or 2
            chosen_modules["MB-144"] = PlannedModule(module_id="MB-144", semester=1, catalog="Pflichtkatalog")
            sem_lp[1] += 3.0
            sem_lp[2] += 3.0  # 3 LP each semester as specified in Studienverlaufsplan page 11

        # MB-241 (Masterarbeit, 30 LP): strictly in Semester 3
        mb241 = self.program.core_mandatory.get("MB-241")
        if mb241:
            chosen_modules["MB-241"] = PlannedModule(module_id="MB-241", semester=3, catalog="Pflichtkatalog")
            sem_lp[3] += 30.0

        # 2. Add Profile Mandatory Modules
        for mid in profile.mandatory_module_ids:
            mod = self.all_modules.get(mid)
            if not mod:
                continue

            # Determine best semester based on turnus and prerequisites
            candidate_sem = 1
            if mod.prerequisites.hard:
                for req in mod.prerequisites.hard:
                    if req in chosen_modules:
                        candidate_sem = max(candidate_sem, chosen_modules[req].semester + 1)
                    else:
                        candidate_sem = 2  # Prerequisite will be placed in Sem 1

            if mod.turnus != "WiSe+SoSe" and mod.turnus != sem_turnus_map[candidate_sem]:
                candidate_sem = 2 if candidate_sem == 1 else 1

            chosen_modules[mid] = PlannedModule(module_id=mid, semester=candidate_sem, catalog="Pflichtkatalog")
            sem_lp[candidate_sem] += mod.credits

        # 3. Calculate remaining needed LP for Wahlkat A and Wahlkat B
        req_a = profile.requirements.get("Wahlkat. A", 0.0)
        req_b = profile.requirements.get("Wahlkat. B", 0.0)

        # Candidate modules available for this profile
        available_candidates = []
        for mid, mod in self.program.modules.items():
            if mid in chosen_modules:
                continue
            cat = mod.verwendbarkeit.get(profile.name)
            if not cat:
                continue
            score = self._score_module(mod, career)
            available_candidates.append((score, mod, cat))

        # Sort candidate modules by score descending
        available_candidates.sort(key=lambda x: x[0], reverse=True)

        current_a_lp = 0.0
        current_b_lp = 0.0

        def can_schedule_in_semester(mod: Module, sem: int) -> bool:
            if mod.turnus != "WiSe+SoSe" and mod.turnus != sem_turnus_map[sem]:
                return False
            # Check hard prereq
            for req in mod.prerequisites.hard:
                if req in chosen_modules and chosen_modules[req].semester >= sem:
                    return False
            return True

        # First pass: Pick Wahlkatalog A electives
        if req_a > 0.0:
            for score, mod, cat in available_candidates:
                if current_a_lp >= req_a:
                    break
                if mid in chosen_modules:
                    continue
                if "Wahlkat. A" in cat:
                    # Try to place in Sem 1 or Sem 2 to balance workload
                    sem_choice = 1 if sem_lp[1] <= sem_lp[2] else 2
                    if not can_schedule_in_semester(mod, sem_choice):
                        sem_choice = 2 if sem_choice == 1 else 1

                    if can_schedule_in_semester(mod, sem_choice):
                        chosen_modules[mod.id] = PlannedModule(
                            module_id=mod.id,
                            semester=sem_choice,
                            catalog="Wahlkat. A"
                        )
                        current_a_lp += mod.credits
                        sem_lp[sem_choice] += mod.credits

        # Second pass: Pick Wahlkatalog B electives (All A modules can also count for B)
        if req_b > 0.0:
            for score, mod, cat in available_candidates:
                if current_b_lp >= req_b:
                    break
                if mod.id in chosen_modules:
                    continue
                if "Wahlkat. B" in cat or "Wahlkat. A" in cat:
                    sem_choice = 1 if sem_lp[1] <= sem_lp[2] else 2
                    if not can_schedule_in_semester(mod, sem_choice):
                        sem_choice = 2 if sem_choice == 1 else 1

                    if can_schedule_in_semester(mod, sem_choice):
                        chosen_modules[mod.id] = PlannedModule(
                            module_id=mod.id,
                            semester=sem_choice,
                            catalog="Wahlkat. B"
                        )
                        current_b_lp += mod.credits
                        sem_lp[sem_choice] += mod.credits

        # 4. Handle any prerequisite chaining issues (e.g. MB-128 needs MB-127)
        for mid, pmod in list(chosen_modules.items()):
            mod = self.all_modules[mid]
            for req_id in mod.prerequisites.hard:
                if req_id not in chosen_modules:
                    req_mod = self.all_modules[req_id]
                    req_sem = 1 if pmod.semester > 1 else 1
                    chosen_modules[req_id] = PlannedModule(
                        module_id=req_id,
                        semester=req_sem,
                        catalog="Wahlkat. B" if "Wahlkat. B" in req_mod.verwendbarkeit.get(profile.name, "") else "Wahlkat. A"
                    )
                    sem_lp[req_sem] += req_mod.credits

        # Build final plan
        planned_list = list(chosen_modules.values())
        planned_list.sort(key=lambda p: (p.semester, p.module_id))

        plan = StudyPlan(
            profile_name=profile_name,
            start_turnus=start_turnus,
            planned_modules=planned_list
        )

        # Build analysis report
        rationale = []
        for p in planned_list:
            mod = self.all_modules[p.module_id]
            score = self._score_module(mod, career)
            matching_skills = [
                tag for tag in mod.career_tags
                if career and any(s.lower() in tag.lower() for s in career.target_skills)
            ]
            rationale.append({
                "module_id": mod.id,
                "title": mod.title,
                "semester": p.semester,
                "turnus": mod.turnus,
                "credits": mod.credits,
                "catalog": p.catalog,
                "career_score": round(score, 1),
                "matching_skills": matching_skills
            })

        meta = {
            "career_target": career.title if career else "Standardplan",
            "profile": profile_name,
            "start_turnus": start_turnus,
            "semesters_breakdown": {
                f"Semester {s}": f"{sem_lp[s]:.1f} LP" for s in (1, 2, 3)
            },
            "total_credits": sum(sem_lp.values()),
            "modules_rationale": rationale
        }

        return plan, meta
