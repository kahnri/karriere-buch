#!/usr/bin/env python3
"""
KarriereBuch CLI - Intelligent Academic & Career Advisor for TU Dortmund M.Sc. Maschinenbau.
"""

import argparse
import json
import os
import sys
from typing import Optional

from engine.models import DegreeProgram, StudyPlan, PlannedModule
from engine.prerequisite_graph import PrerequisiteGraph
from engine.validator import StudyPlanValidator
from engine.career_optimizer import CareerOptimizer


def load_program() -> DegreeProgram:
    dataset_path = os.path.join(os.path.dirname(__file__), "data", "tu_dortmund_maschinenbau.json")
    if not os.path.exists(dataset_path):
        print(f"Fehler: Datensatz nicht gefunden unter {dataset_path}")
        sys.exit(1)
    with open(dataset_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    return DegreeProgram.from_json_dict(data)


def cmd_list_profiles(program: DegreeProgram):
    print("\n" + "=" * 75)
    print("  TU DORTMUND M.Sc. MASCHINENBAU - UZMANLIK PROFİLLERİ (PROFILE)")
    print("=" * 75)
    for idx, (name, prof) in enumerate(program.profiles.items(), 1):
        print(f"\n{idx}. {name}")
        print(f"   Açıklama: {prof.description}")
        req_str = ", ".join(f"{k}: {v} LP" for k, v in prof.requirements.items())
        print(f"   Kotalar : {req_str}")
        if prof.mandatory_module_ids:
            print(f"   Zorunlu Dersler: {', '.join(prof.mandatory_module_ids)}")
    print("\n" + "-" * 75)


def cmd_list_careers(optimizer: CareerOptimizer):
    careers = optimizer.get_available_careers()
    print("\n" + "=" * 75)
    print("  HEDEF KARİYER PROFİLLERİ (CAREER PATHS)")
    print("=" * 75)
    for idx, c in enumerate(careers, 1):
        print(f"\n[{c.id}] {c.title}")
        print(f"   Açıklama: {c.description}")
        print(f"   Önerilen Profiller : {', '.join(c.recommended_profiles)}")
        print(f"   Hedef Beceriler     : {', '.join(c.target_skills)}")
        print(f"   Öncelikli Modüller  : {', '.join(c.priority_modules)}")
    print("\n" + "-" * 75)


def cmd_search(program: DegreeProgram, query: str):
    query_lower = query.lower()
    matches = []
    all_mods = list(program.core_mandatory.values()) + list(program.modules.values())
    for m in all_mods:
        score = 0
        if query_lower in m.id.lower():
            score += 5
        if query_lower in m.title.lower():
            score += 4
        if query_lower in m.responsible.lower():
            score += 3
        if any(query_lower in t.lower() for t in m.career_tags):
            score += 3
        if query_lower in m.content.lower() or query_lower in m.competencies.lower():
            score += 1

        if score > 0:
            matches.append((score, m))

    matches.sort(key=lambda x: x[0], reverse=True)

    print(f"\n'{query}' için {len(matches)} eşleşen modül bulundu:\n")
    for _, m in matches[:15]:
        print(f"• [{m.id}] {m.title} ({m.credits} LP, {m.turnus}) - Sorumlu: {m.responsible}")
        if m.career_tags:
            print(f"    Etiketler: {', '.join(m.career_tags)}")
    print()


def cmd_show_module(program: DegreeProgram, module_id: str):
    mid = module_id.upper()
    all_mods = {**program.core_mandatory, **program.modules}
    if mid not in all_mods:
        print(f"Hata: '{module_id}' kodlu modül bulunamadı.")
        return

    m = all_mods[mid]
    print("\n" + "=" * 75)
    print(f"  {m.id}: {m.title.upper()}")
    print("=" * 75)
    print(f"Kredi (ECTS)       : {m.credits} LP (SWS: {m.sws}, Format: {m.teaching_format})")
    print(f"Dönem & Turnus     : Önerilen {m.semester_recommended}. Dönem | Açılış: {m.turnus}")
    print(f"Dil & Sorumlu      : {m.language} | {m.responsible} ({m.faculty})")
    print(f"İş Yükü            : Toplam {m.workload_hours.total}h (Ders: {m.workload_hours.presence}h, Bireysel: {m.workload_hours.self_study}h)")
    print(f"Sınav Şekli        : {m.exam.type} - {m.exam.details}")
    print(f"Önkoşullar         : {m.prerequisites.raw}")
    if m.prerequisites.hard:
        print(f"  -> Zorunlu Kodlar : {', '.join(m.prerequisites.hard)}")
    if m.prerequisites.recommended:
        print(f"  -> Tavsiye Edilen : {', '.join(m.prerequisites.recommended)}")
    
    print("\nKullanılabilirlik:")
    for prof, cat in m.verwendbarkeit.items():
        print(f"  • {prof}: {cat}")

    print("\nİçerik:")
    print(f"  {m.content}")
    print("\nKazanılan Yetkinlikler:")
    print(f"  {m.competencies}")
    if m.career_tags:
        print(f"\nKariyer Yetkinlikleri: {', '.join(m.career_tags)}")
    print("-" * 75 + "\n")


def cmd_generate_plan(program: DegreeProgram, optimizer: CareerOptimizer, profile_name: str, career_id: Optional[str], start_turnus: str):
    try:
        plan, meta = optimizer.optimize_plan(
            profile_name=profile_name,
            career_target_id=career_id,
            start_turnus=start_turnus
        )
    except ValueError as e:
        print(f"Hata: {e}")
        return

    validator = StudyPlanValidator(program)
    val_res = validator.validate(plan)

    print("\n" + "=" * 80)
    print(f"  KARRIEREBUCH ÖNERİLEN ÇALIŞMA PLANI ({meta['total_credits']:.1f} ECTS)")
    print(f"  Profil       : {profile_name}")
    print(f"  Hedef Kariyer: {meta['career_target']}")
    print(f"  Başlangıç    : {start_turnus}")
    print("=" * 80)

    for sem_num in (1, 2, 3):
        sem_turnus = "WiSe" if (start_turnus == "WiSe" and sem_num % 2 == 1) or (start_turnus == "SoSe" and sem_num % 2 == 0) else "SoSe"
        sem_mods = [m for m in meta["modules_rationale"] if m["semester"] == sem_num]
        sem_lp = sum(m["credits"] for m in sem_mods)
        if sem_num == 1 and any(m["module_id"] == "MB-144" for m in sem_mods):
            sem_lp = sem_lp - 3.0  # display accurately since MB-144 is split 3 LP + 3 LP

        print(f"\n📘 {sem_num}. SEMESTER ({sem_turnus}) - Toplam: {meta['semesters_breakdown'].get(f'Semester {sem_num}', f'{sem_lp} LP')}")
        print("-" * 80)
        for m in sem_mods:
            cat_badge = f"[{m['catalog']}]"
            skills = f" | Beceriler: {', '.join(m['matching_skills'][:3])}" if m["matching_skills"] else ""
            print(f"  • {m['module_id']:<7} {m['title'][:38]:<40} {m['credits']:>4.1f} LP  {cat_badge:<14} {skills}")

    print("\n" + "=" * 80)
    print("  MÜFREDAT & KOTA DOĞRULAMA RAPORU (VALIDATION)")
    print("=" * 80)
    if val_res.is_valid:
        print("  ✅ Plan TU Dortmund M.Sc. Maschinenbau Prüfungsordnung kurallarına %100 uygundur!")
    else:
        print("  ❌ Plan gereksinimleri karşılamıyor:")
        for err in val_res.errors:
            print(f"     - {err}")

    if val_res.warnings:
        print("\n  ⚠️ Dikkat Edilmesi Gereken Hususlar / Uyarılar:")
        for w in val_res.warnings:
            print(f"     • {w}")
    print("=" * 80 + "\n")


def cmd_export_graph(program: DegreeProgram, profile_name: Optional[str], out_file: str):
    graph = PrerequisiteGraph(program)
    data = graph.export_react_flow(profile_name=profile_name)
    with open(out_file, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"React Flow grafiği başarıyla '{out_file}' dosyasına aktarıldı ({data['meta']['node_count']} düğüm, {data['meta']['edge_count']} bağlantı).")


def interactive_mode(program: DegreeProgram, optimizer: CareerOptimizer):
    print("\n" + "=" * 70)
    print("   🎓 KARRIEREBUCH AKADEMİK VE KARİYER PLANLAYICI (TU DORTMUND) 🎓")
    print("=" * 70)

    profiles = list(program.profiles.keys())
    print("\nLütfen uzmanlaşmak istediğiniz profili seçin:")
    for i, p in enumerate(profiles, 1):
        print(f"  [{i}] {p}")
    
    p_idx = input("\nSeçiminiz (1-6) [Varsayılan: 6 - IT in Produktion und Logistik]: ").strip()
    if p_idx.isdigit() and 1 <= int(p_idx) <= len(profiles):
        selected_profile = profiles[int(p_idx) - 1]
    else:
        selected_profile = "IT in Produktion und Logistik"

    careers = optimizer.get_available_careers()
    print("\nHangi hedef kariyere yönelik ders kombinasyonu oluşturmak istersiniz?")
    for i, c in enumerate(careers, 1):
        print(f"  [{i}] {c.title}")
    
    c_idx = input(f"\nSeçiminiz (1-{len(careers)}) [Varsayılan: 1]: ").strip()
    if c_idx.isdigit() and 1 <= int(c_idx) <= len(careers):
        selected_career = careers[int(c_idx) - 1].id
    else:
        selected_career = careers[0].id

    start_t = input("\nHangi dönemde başlıyorsunuz? (WiSe / SoSe) [Varsayılan: WiSe]: ").strip()
    if start_t.lower() in ("sose", "sommer", "ss"):
        start_turnus = "SoSe"
    else:
        start_turnus = "WiSe"

    cmd_generate_plan(program, optimizer, selected_profile, selected_career, start_turnus)


def main():
    parser = argparse.ArgumentParser(description="KarriereBuch - TU Dortmund M.Sc. Maschinenbau AI Advisor")
    subparsers = parser.add_subparsers(dest="command", help="Komutlar")

    subparsers.add_parser("interactive", help="İnteraktif terminal asistanını başlat")
    subparsers.add_parser("list-profiles", help="Tüm uzmanlık profillerini listele")
    subparsers.add_parser("list-careers", help="Hedef meslek ve kariyer rotalarını listele")
    
    search_p = subparsers.add_parser("search", help="Ders veya yetkinlik ara")
    search_p.add_argument("query", type=str, help="Arama terimi (ör. Robot, Data, Biermann)")

    show_p = subparsers.add_parser("show-module", help="Modül detaylarını göster")
    show_p.add_argument("module_id", type=str, help="Modül kodu (ör. MB-128, MB-32)")

    plan_p = subparsers.add_parser("generate-plan", help="Hedef kariyere göre ders planı oluştur")
    plan_p.add_argument("--profile", type=str, default="IT in Produktion und Logistik", help="Profil adı")
    plan_p.add_argument("--career", type=str, default="industrial_data_scientist", help="Kariyer hedef ID")
    plan_p.add_argument("--start", type=str, default="WiSe", choices=["WiSe", "SoSe"], help="Başlangıç dönemi")

    graph_p = subparsers.add_parser("export-graph", help="React Flow formatında önkoşul grafiği üret")
    graph_p.add_argument("--profile", type=str, default=None, help="Spesifik profil filtrelemesi")
    graph_p.add_argument("--out", type=str, default="prerequisite_graph_reactflow.json", help="Çıktı JSON dosyası")

    args = parser.parse_args()

    program = load_program()
    optimizer = CareerOptimizer(program)

    if args.command == "list-profiles":
        cmd_list_profiles(program)
    elif args.command == "list-careers":
        cmd_list_careers(optimizer)
    elif args.command == "search":
        cmd_search(program, args.query)
    elif args.command == "show-module":
        cmd_show_module(program, args.module_id)
    elif args.command == "generate-plan":
        cmd_generate_plan(program, optimizer, args.profile, args.career, args.start)
    elif args.command == "export-graph":
        cmd_export_graph(program, args.profile, args.out)
    elif args.command == "interactive" or len(sys.argv) == 1:
        interactive_mode(program, optimizer)
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
