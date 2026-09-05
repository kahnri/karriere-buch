"""
Core data models for KarriereBuch.
Using dataclasses and typing for zero-dependency portability.
"""

from dataclasses import dataclass, field, asdict
from typing import List, Dict, Optional, Any, Union


@dataclass
class WorkloadHours:
    total: int = 150
    presence: int = 45
    self_study: int = 105

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "WorkloadHours":
        return cls(
            total=data.get("total", 150),
            presence=data.get("presence", 45),
            self_study=data.get("self_study", 105)
        )


@dataclass
class ExamInfo:
    type: str  # "Modulprüfung" or "Teilleistungen"
    details: str = ""

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "ExamInfo":
        return cls(
            type=data.get("type", "Modulprüfung"),
            details=data.get("details", "")
        )


@dataclass
class Prerequisites:
    hard: List[str] = field(default_factory=list)
    recommended: List[str] = field(default_factory=list)
    raw: str = "Keine"

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "Prerequisites":
        return cls(
            hard=data.get("hard", []),
            recommended=data.get("recommended", []),
            raw=data.get("raw", "Keine")
        )


@dataclass
class Module:
    id: str
    title: str
    credits: float
    turnus: str  # "SoSe", "WiSe", "WiSe+SoSe"
    language: str
    responsible: str
    faculty: str
    teaching_format: str
    sws: int
    semester_recommended: Union[int, str]
    workload_hours: WorkloadHours
    exam: ExamInfo
    prerequisites: Prerequisites
    verwendbarkeit: Dict[str, str] = field(default_factory=dict)
    content: str = ""
    competencies: str = ""
    career_tags: List[str] = field(default_factory=list)

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "Module":
        return cls(
            id=data["id"],
            title=data["title"],
            credits=float(data.get("credits", 5.0)),
            turnus=data.get("turnus", "WiSe+SoSe"),
            language=data.get("language", "Deutsch"),
            responsible=data.get("responsible", ""),
            faculty=data.get("faculty", ""),
            teaching_format=data.get("teaching_format", ""),
            sws=int(data.get("sws", 4)),
            semester_recommended=data.get("semester_recommended", 1),
            workload_hours=WorkloadHours.from_dict(data.get("workload_hours", {})),
            exam=ExamInfo.from_dict(data.get("exam", {})),
            prerequisites=Prerequisites.from_dict(data.get("prerequisites", {})),
            verwendbarkeit=data.get("verwendbarkeit", {}),
            content=data.get("content", ""),
            competencies=data.get("competencies", ""),
            career_tags=data.get("career_tags", [])
        )

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass
class Profile:
    name: str
    description: str
    requirements: Dict[str, float]
    available_lp: Dict[str, float]
    mandatory_module_ids: List[str] = field(default_factory=list)

    @classmethod
    def from_dict(cls, name: str, data: Dict[str, Any]) -> "Profile":
        return cls(
            name=name,
            description=data.get("description", ""),
            requirements={k: float(v) for k, v in data.get("requirements", {}).items()},
            available_lp={k: float(v) for k, v in data.get("available_lp", {}).items()},
            mandatory_module_ids=data.get("mandatory_module_ids", [])
        )


@dataclass
class DegreeProgram:
    university: str
    faculty: str
    degree: str
    version: str
    version_date: str
    standard_semesters: int
    total_credits: float
    semester_structure: Dict[str, Any]
    general_rule_wahlkat_b: str
    profiles: Dict[str, Profile]
    modules: Dict[str, Module]
    core_mandatory: Dict[str, Module]

    @classmethod
    def from_json_dict(cls, data: Dict[str, Any]) -> "DegreeProgram":
        prog = data["program"]
        profiles = {
            name: Profile.from_dict(name, pdata)
            for name, pdata in data.get("profiles", {}).items()
        }
        modules = {
            m["id"]: Module.from_dict(m)
            for m in data.get("modules", [])
        }
        core_mandatory = {
            m["id"]: Module.from_dict(m)
            for m in data.get("core_mandatory", [])
        }
        return cls(
            university=prog.get("university", ""),
            faculty=prog.get("faculty", ""),
            degree=prog.get("degree", ""),
            version=prog.get("version", ""),
            version_date=prog.get("version_date", ""),
            standard_semesters=int(prog.get("standard_semesters", 3)),
            total_credits=float(prog.get("total_credits", 90.0)),
            semester_structure=prog.get("semester_structure", {}),
            general_rule_wahlkat_b=prog.get("general_rule_wahlkat_b", ""),
            profiles=profiles,
            modules=modules,
            core_mandatory=core_mandatory
        )


@dataclass
class PlannedModule:
    module_id: str
    semester: int
    catalog: str  # "Pflichtkatalog", "Wahlkat. A", "Wahlkat. B"


@dataclass
class StudyPlan:
    profile_name: str
    start_turnus: str  # "WiSe" or "SoSe"
    planned_modules: List[PlannedModule] = field(default_factory=list)


@dataclass
class ValidationResult:
    is_valid: bool
    total_credits: float
    credits_by_catalog: Dict[str, float]
    credits_by_semester: Dict[int, float]
    errors: List[str] = field(default_factory=list)
    warnings: List[str] = field(default_factory=list)


@dataclass
class CareerTarget:
    id: str
    title: str
    description: str
    recommended_profiles: List[str]
    target_skills: List[str]
    priority_modules: List[str]

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "CareerTarget":
        return cls(
            id=data["id"],
            title=data["title"],
            description=data.get("description", ""),
            recommended_profiles=data.get("recommended_profiles", []),
            target_skills=data.get("target_skills", []),
            priority_modules=data.get("priority_modules", [])
        )
