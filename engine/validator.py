"""
Study Plan Validator for KarriereBuch.
Validates student course schedules against official TU Dortmund examination regulations (Prüfungsordnung),
credit quotas per catalog, prerequisites, turnus alignment (WiSe/SoSe), and semester workload.
"""

from typing import Dict, List, Set, Optional, Tuple
from .models import DegreeProgram, StudyPlan, ValidationResult, Module, PlannedModule


class StudyPlanValidator:
    def __init__(self, program: DegreeProgram):
        self.program = program
        self.all_modules: Dict[str, Module] = {}
        self.all_modules.update(self.program.core_mandatory)
        self.all_modules.update(self.program.modules)

    def _get_semester_turnus(self, start_turnus: str, semester_number: int) -> str:
        """Determines if a given semester is WiSe or SoSe based on entry semester."""
        if start_turnus.lower() in ("wise", "winter", "ws"):
            return "WiSe" if semester_number % 2 == 1 else "SoSe"
        else:
            return "SoSe" if semester_number % 2 == 1 else "WiSe"

    def validate(self, plan: StudyPlan) -> ValidationResult:
        errors: List[str] = []
        warnings: List[str] = []

        profile = self.program.profiles.get(plan.profile_name)
        if not profile:
            return ValidationResult(
                is_valid=False,
                total_credits=0.0,
                credits_by_catalog={},
                credits_by_semester={},
                errors=[f"Unbekanntes Profil: '{plan.profile_name}'. Verfügbare Profile: {list(self.program.profiles.keys())}"]
            )

        # Track credits and module scheduling
        total_credits = 0.0
        credits_by_catalog: Dict[str, float] = {
            "Pflichtbereich": 0.0,
            "Profil-Pflicht": 0.0,
            "Wahlkat. A": 0.0,
            "Wahlkat. B": 0.0,
            "Sonstige": 0.0
        }
        credits_by_semester: Dict[int, float] = {}
        scheduled_module_ids: Set[str] = set()
        module_semester_map: Dict[str, int] = {}

        # 1. Check duplicate module entries
        for pmod in plan.planned_modules:
            mid = pmod.module_id
            sem = pmod.semester

            if mid not in self.all_modules:
                errors.append(f"Modul '{mid}' ist nicht im Modulhandbuch vorhanden.")
                continue

            if mid in scheduled_module_ids:
                errors.append(f"Modul '{mid}' ({self.all_modules[mid].title}) wurde mehrfach im Studienplan belegt.")
                continue

            scheduled_module_ids.add(mid)
            module_semester_map[mid] = sem

            mod = self.all_modules[mid]
            total_credits += mod.credits
            credits_by_semester[sem] = credits_by_semester.get(sem, 0.0) + mod.credits

            # Turnus check
            sem_turnus = self._get_semester_turnus(plan.start_turnus, sem)
            if mod.turnus != "WiSe+SoSe" and mod.turnus != sem_turnus:
                warnings.append(
                    f"{sem}. Semester ist ein {sem_turnus}, aber '{mod.id}: {mod.title}' wird planmäßig nur im {mod.turnus} angeboten."
                )

            # Credit classification
            if mid in self.program.core_mandatory:
                credits_by_catalog["Pflichtbereich"] += mod.credits
            elif mid in profile.mandatory_module_ids:
                credits_by_catalog["Profil-Pflicht"] += mod.credits
            else:
                assigned_cat = mod.verwendbarkeit.get(profile.name)
                if not assigned_cat:
                    errors.append(
                        f"Modul '{mid}: {mod.title}' ist im Profil '{profile.name}' laut Modulhandbuch nicht wählbar."
                    )
                    credits_by_catalog["Sonstige"] += mod.credits
                else:
                    if pmod.catalog == "Wahlkat. A":
                        if "Wahlkat. A" in assigned_cat:
                            credits_by_catalog["Wahlkat. A"] += mod.credits
                        else:
                            errors.append(f"Modul '{mid}' ist nur im '{assigned_cat}' wählbar, nicht als Wahlkat. A.")
                            credits_by_catalog["Wahlkat. B"] += mod.credits
                    elif pmod.catalog == "Wahlkat. B":
                        # Rule: All Wahlkat A modules can also be chosen for Wahlkat B!
                        credits_by_catalog["Wahlkat. B"] += mod.credits
                    else:
                        if "Wahlkat. A" in assigned_cat:
                            credits_by_catalog["Wahlkat. A"] += mod.credits
                        else:
                            credits_by_catalog["Wahlkat. B"] += mod.credits

        # 2. Check Core Mandatory requirements (40 LP)
        for mid, mod in self.program.core_mandatory.items():
            if mid not in scheduled_module_ids:
                errors.append(f"Zentrales Pflichtmodul fehlt: '{mid}: {mod.title}' ({mod.credits} LP).")

        # 3. Check Profile Mandatory requirements
        for mid in profile.mandatory_module_ids:
            if mid not in scheduled_module_ids:
                req_mod = self.all_modules.get(mid)
                title = req_mod.title if req_mod else mid
                errors.append(f"Profil-Pflichtmodul fehlt: '{mid}: {title}'.")

        # 4. Check Credit Quotas
        reqs = profile.requirements
        wahl_a_req = reqs.get("Wahlkat. A", 0.0)
        wahl_b_req = reqs.get("Wahlkat. B", 0.0)

        curr_wahl_a = credits_by_catalog["Wahlkat. A"]
        curr_wahl_b = credits_by_catalog["Wahlkat. B"]

        # Excess Wahl A credits can cover Wahl B credits due to the general rule
        if curr_wahl_a > wahl_a_req:
            excess_a = curr_wahl_a - wahl_a_req
            curr_wahl_b += excess_a

        if curr_wahl_a < wahl_a_req:
            errors.append(f"Wahlkatalog A Kredite unzureichend: {curr_wahl_a:.1f}/{wahl_a_req:.1f} LP erbracht.")

        if curr_wahl_b < wahl_b_req:
            errors.append(f"Wahlkatalog B Kredite unzureichend: {curr_wahl_b:.1f}/{wahl_b_req:.1f} LP erbracht.")

        if total_credits < self.program.total_credits:
            errors.append(f"Gesamt-ECTS unvollständig: {total_credits:.1f}/{self.program.total_credits:.1f} LP.")

        # 5. Check Prerequisites Sequencing
        for mid in scheduled_module_ids:
            mod = self.all_modules[mid]
            mod_sem = module_semester_map[mid]

            # Hard prerequisites check
            for req_id in mod.prerequisites.hard:
                if req_id not in scheduled_module_ids:
                    errors.append(
                        f"Zwingende Voraussetzung für '{mid}' ({mod.title}) fehlt: '{req_id}' ist nicht im Plan enthalten!"
                    )
                else:
                    req_sem = module_semester_map[req_id]
                    if req_sem >= mod_sem:
                        errors.append(
                            f"Reihenfolgefehler: '{mid}' wird im {mod_sem}. Semester belegt, aber die zwingende Voraussetzung '{req_id}' erst im {req_sem}. Semester!"
                        )

            # Recommended prerequisites check
            for req_ref in mod.prerequisites.recommended:
                if req_ref in self.all_modules:
                    if req_ref not in scheduled_module_ids:
                        warnings.append(
                            f"Empfehlung: Für '{mid}' ({mod.title}) wird '{req_ref}' empfohlen, ist aber nicht im Plan."
                        )
                    else:
                        req_sem = module_semester_map[req_ref]
                        if req_sem >= mod_sem:
                            warnings.append(
                                f"Empfohlene Reihenfolge: '{req_ref}' sollte vor '{mid}' belegt werden ({req_sem}. Sem vs. {mod_sem}. Sem)."
                            )

        # 6. Workload Balancer warnings
        for sem, lp in sorted(credits_by_semester.items()):
            if sem in (1, 2) and lp > 36.0:
                warnings.append(f"{sem}. Semester hat eine sehr hohe Belastung von {lp:.1f} LP (Regel: ~28-32 LP).")
            elif sem in (1, 2) and lp < 20.0:
                warnings.append(f"{sem}. Semester hat eine niedrige Belastung von {lp:.1f} LP (Gefahr der Studienzeitverlängerung).")

        is_valid = (len(errors) == 0)
        return ValidationResult(
            is_valid=is_valid,
            total_credits=total_credits,
            credits_by_catalog=credits_by_catalog,
            credits_by_semester=credits_by_semester,
            errors=errors,
            warnings=warnings
        )
