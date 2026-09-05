"""
Build the structured TU Dortmund M.Sc. Maschinenbau dataset.
Source: Modulhandbuch Master Maschinenbau, Version 1.21 vom 11.03.2026
"""

import json
import os

def build_dataset():
    program_info = {
        "university": "Technische Universität Dortmund (TU Dortmund)",
        "faculty": "Fakultät Maschinenbau",
        "degree": "Master of Science (M.Sc.) Maschinenbau",
        "version": "1.21",
        "version_date": "2026-03-11",
        "standard_semesters": 3,
        "total_credits": 90.0,
        "semester_structure": {
            "semester_1": {
                "total_lp": 32.0,
                "profilkataloge_lp": 25.0,
                "fachlabor_lp": 3.0,
                "ausserfachliche_kompetenz_lp": 4.0
            },
            "semester_2": {
                "total_lp": 28.0,
                "profilkataloge_lp": 25.0,
                "fachlabor_lp": 3.0
            },
            "semester_3": {
                "total_lp": 30.0,
                "masterarbeit_lp": 30.0
            }
        },
        "general_rule_wahlkat_b": "Für den Wahlkatalog B dürfen auch alle Module des Wahlkataloges A gewählt werden."
    }

    core_mandatory_modules = [
        {
            "id": "MB-147",
            "title": "Außerfachliche Kompetenz (Master)",
            "semester_recommended": 1,
            "credits": 4.0,
            "workload_hours": {"total": 120, "presence": 34, "self_study": 86},
            "sws": 3,
            "teaching_format": "V(2)+Ü(1)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Dekan",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Benotete Modulprüfung oder benotete Teilleistungen (je nach Wahl)"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {"Pflichtkatalog": "Pflicht"},
            "content": "Elemente aus dem Gesamtangebot der TU Dortmund außerhalb Maschinenbau/Wiwi.",
            "competencies": "Reflexionsfähigkeit, Interdisziplinäres Verständnis.",
            "career_tags": ["Soft Skills", "Interdisciplinary"]
        },
        {
            "id": "MB-144",
            "title": "Fachlabor Maschinenbau",
            "semester_recommended": "1./2.",
            "credits": 6.0,
            "workload_hours": {"total": 180, "presence": 45, "self_study": 135},
            "sws": 4,
            "teaching_format": "P(2)+P(2)",
            "turnus": "WiSe+SoSe",
            "language": "Deutsch",
            "responsible": "Dekan",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Teilleistungen",
                "details": "Fachlabor I (3 LP) + Fachlabor II (3 LP) an Lehrstühlen/Instituten"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {"Pflichtkatalog": "Pflicht"},
            "content": "Praktische Laboruntersuchungen und wissenschaftliche Versuchsdurchführung in Gruppen.",
            "competencies": "Wissenschaftliches Arbeiten, Teamarbeit, Feedbackkultur, experimentelle Methoden.",
            "career_tags": ["Lab Work", "Experiments", "Practical Engineering"]
        },
        {
            "id": "MB-241",
            "title": "Masterarbeit Maschinenbau",
            "semester_recommended": 3,
            "credits": 30.0,
            "workload_hours": {"total": 900, "presence": 0, "self_study": 900},
            "sws": 0,
            "teaching_format": "Abschlussarbeit",
            "turnus": "WiSe+SoSe",
            "language": "Deutsch",
            "responsible": "Dekan",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Teilleistungen",
                "details": "Schriftliche Ausarbeitung (24 LP, max 100 Seiten, 24 Wochen, Gewichtung 0.8) + Mündliche Präsentation (6 LP, 30 Min, Gewichtung 0.2)"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {"Pflichtkatalog": "Pflicht"},
            "content": "Eigenständige Bearbeitung eines komplexen ingenieurwissenschaftlichen Themas.",
            "competencies": "Wissenschaftliches Arbeiten, Problemlösung, Präsentation und Verteidigung.",
            "career_tags": ["Research", "Thesis", "Master"]
        }
    ]

    profiles = {
        "Maschinentechnik": {
            "description": "Lösung maschinentechnischer und konstruktionstechnischer Probleme in Fluidenergiemaschinen, Antriebstechnik und Konstruktionstechnik.",
            "requirements": {
                "Pflicht": 0.0,
                "Wahlkat. A": 25.0,
                "Wahlkat. B": 25.0
            },
            "available_lp": {
                "Pflicht": 0.0,
                "Wahlkat. A": 40.0,
                "Wahlkat. B": 170.0
            }
        },
        "Produktionstechnik": {
            "description": "Fertigungsprozesse, zugeordnete Maschinen und Handhabungsgeräte, konstruktive Gestaltung, automatisierte Steuerung und rechnerunterstützte Verfahren.",
            "requirements": {
                "Pflicht": 20.0,
                "Wahlkat. A": 15.0,
                "Wahlkat. B": 15.0
            },
            "available_lp": {
                "Pflicht": 20.0,
                "Wahlkat. A": 25.0,
                "Wahlkat. B": 300.0
            },
            "mandatory_module_ids": ["MB-29", "MB-98", "MB-28", "MB-30"]
        },
        "Werkstofftechnik/Werkstoffprüfung": {
            "description": "Konstruktions- und fertigungstechnische Werkstoffprobleme, Prüfverfahren der Qualitätskontrolle und Methoden der Qualitätssicherung.",
            "requirements": {
                "Pflicht": 0.0,
                "Wahlkat. A": 25.0,
                "Wahlkat. B": 25.0
            },
            "available_lp": {
                "Pflicht": 0.0,
                "Wahlkat. A": 55.0,
                "Wahlkat. B": 125.0
            }
        },
        "Technische Betriebsführung": {
            "description": "Planung, Gestaltung, Steuerung und Kontrolle des Betriebes, Arbeitsabläufe, Produktionssysteme, Arbeitswissenschaft und Ergonomie.",
            "requirements": {
                "Pflicht": 15.0,
                "Wahlkat. A": 20.0,
                "Wahlkat. B": 15.0
            },
            "available_lp": {
                "Pflicht": 15.0,
                "Wahlkat. A": 90.0,
                "Wahlkat. B": 230.0
            },
            "mandatory_module_ids": ["MB-128", "MB-64", "MB-127"]
        },
        "Modellierung und Simulation in der Mechanik": {
            "description": "Moderne Methoden zur Modellierung und Simulation von Werkstoff- und Bauteilverhalten im Rahmen der Produktionstechnik.",
            "requirements": {
                "Pflicht": 25.0,
                "Wahlkat. A": 0.0,
                "Wahlkat. B": 25.0
            },
            "available_lp": {
                "Pflicht": 25.0,
                "Wahlkat. A": 0.0,
                "Wahlkat. B": 190.0
            },
            "mandatory_module_ids": ["MB-61", "MB-50", "MB-48", "MB-49", "MB-51"]
        },
        "IT in Produktion und Logistik": {
            "description": "Bindeglied zwischen ingenieurwissenschaftlichen Fragestellungen und Informationstechnik: Software-Entwurf, Einführung und Basistechnologien.",
            "requirements": {
                "Pflicht": 0.0,
                "Wahlkat. A": 25.0,
                "Wahlkat. B": 25.0
            },
            "available_lp": {
                "Pflicht": 0.0,
                "Wahlkat. A": 45.0,
                "Wahlkat. B": 110.0
            }
        }
    }

    modules = [
        {
            "id": "MB-28",
            "title": "Spanende Produktionstechnik II",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Biermann",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche Prüfung (30 Min) oder Klausur (90 Min) und Projektarbeit inkl. Präsentation (15 Min)"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["MB-29"],
                "raw": "Keine"
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. A",
                "Produktionstechnik": "Pflichtkatalog",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Prozessbeurteilung und -gestaltung beim Einsatz von Betriebsmitteln, Industrie 4.0, Auslegung eines Produktionsprozesses für ein praxisorientiertes Bauteil.",
            "competencies": "Betriebsmittel in der spanenden Fertigung, Prozessauslegung, Prozessfähigkeits- und Sicherheitsindizes, logistische und IT-Zusammenhänge.",
            "career_tags": ["Machining", "Manufacturing", "Industry 4.0", "Process Optimization"]
        },
        {
            "id": "MB-29",
            "title": "Spanende Produktionstechnik I",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Biermann",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche Prüfung (30 Min) oder Klausur (90 Min)"
            },
            "prerequisites": {
                "hard": [],
                "recommended": [],
                "raw": "Keine"
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Pflichtkatalog",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Maschinen- und Bauteilvermessung, CAM-Systeme, Mikroproduktion, Fräsdynamik, FE-Methode und Prozesssimulation in Industrie 4.0, DoE / Versuchsplanung.",
            "competencies": "Maschinenvermessung, CAM-Programmierung, Fräsdynamik-Simulationsansätze (FE- und Prozesssimulation), statistische Versuchsplanung.",
            "career_tags": ["Machining", "CAM", "FE Simulation", "Manufacturing", "DoE"]
        },
        {
            "id": "MB-30",
            "title": "Umformtechnik II",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(1)+P(1)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Korkolis",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur (max. 120 Min) und Seminararbeit"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["MB-98"],
                "raw": "Keine"
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Pflichtkatalog",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Sonderverfahren der Umformtechnik: inkrementelle Umformung, Hochgeschwindigkeitsumformung, Warmumformung, Biegen, Strangpressen; problembasiertes Projekt-Labor.",
            "competencies": "Sonderverfahren der Umformtechnik beurteilen, reale umformtechnische Problemstellungen analysieren, physikalische und mechanische Zusammenhänge anwenden.",
            "career_tags": ["Metal Forming", "Manufacturing", "Process Engineering"]
        },
        {
            "id": "MB-32",
            "title": "Simulation & Programmierung von Industrierobotern",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Englisch",
            "responsible": "Bickendorf",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur (60 Min) oder mündliche Prüfung (30-45 Min), freiwillige Bonuspunkte"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Fundamentals of Robotics"],
                "raw": "Vor Besuch des Elementes 1 wird die Veranstaltung 'Fundamentals of Robotics' empfohlen."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. A",
                "Produktionstechnik": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B",
                "IT in Produktion und Logistik": "Wahlkat. A"
            },
            "content": "CAD- und simulationsbasierte Offlineprogrammierung von Robotern (OLP), kinematische Ketten, direkte/inverse Kinematik, Bahnplanung, 3D-CAD-Modelltypen, SPS, Machine Learning für Sensorsysteme.",
            "competencies": "Kinematische Ketten mathematisch beschreiben, Robotersteuerungen und SPS einsetzen, CAD-Modelle für OLP beurteilen, KI/ML für Sensorsysteme verstehen.",
            "career_tags": ["Robotics", "Automation", "Offline Programming", "Machine Learning", "PLC / SPS", "Kinematics"]
        },
        {
            "id": "MB-34",
            "title": "Nanowerkstoffe",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Tillmann",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur über 60 Minuten"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Nanomaterialien, Nano-Chips, Carbon Nanotubes, Quantum Dots, Synthese, Charakterisierung, Risiken und sozioökonomische Bedeutung.",
            "competencies": "Potentiale und Risiken von Nanomaterialien beschreiben, Struktur-Eigenschafts-Beziehungen auf Nanoskala erklären.",
            "career_tags": ["Materials Science", "Nanotechnology", "Advanced Materials"]
        },
        {
            "id": "MB-35",
            "title": "Six-Sigma-Methode",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Dekan",
            "faculty": "Fakultät Statistik",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausurarbeit 60 Minuten. Optional: Green Belt Zusatzqualifikation bei hervorragender Leistung."
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Statistische Verfahren"],
                "raw": "Kenntnisse aus Statistik wünschenswert"
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. A",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "DMAIC-Zyklus (Define, Measure, Analyze, Improve, Control), Fehlerreduktion, statistische Versuchsplanung, Qualitätsmanagement.",
            "competencies": "DMAIC Methode beherrschen, Six-Sigma-Projekte planen und durchführen, Green Belt Befähigung.",
            "career_tags": ["Quality Management", "Six Sigma", "DMAIC", "Process Optimization", "Industrial Engineering"]
        },
        {
            "id": "MB-36",
            "title": "Schadensanalyse",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Tillmann",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Schriftliche Prüfung über 60 Minuten"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Ursachen und Ablauf beim Versagen technischer Bauteile, Bruchmechanismen, Verfestigung, Schadensprävention und reale Industriebeispiele.",
            "competencies": "Systematische Schadensanalyse durchführen, Schadenscharakteristika kategorisieren, werkstofftechnische Präventionslösungen entwickeln.",
            "career_tags": ["Failure Analysis", "Materials Science", "Quality Assurance", "Forensic Engineering"]
        },
        {
            "id": "MB-37",
            "title": "Zerstörungsfreie Werkstoff- und Bauteilprüfung",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Tillmann",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Schriftliche Prüfung über 60 Minuten"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Zerstörungsfreie Prüfverfahren (NDT): Sicht-, Wirbelstrom-, Ultraschallprüfung, Röntgentomographie, Thermographie, Schallemission, Terahertz-Prüfung.",
            "competencies": "Anforderungen an NDT konzipieren, Prüfstrategien für Qualitätsüberwachung nach werkstofflichen und produktionstechnischen Aspekten entwickeln.",
            "career_tags": ["NDT / ZfP", "Quality Inspection", "Ultrasonics", "Materials Testing"]
        },
        {
            "id": "MB-38",
            "title": "Oberflächentechnik II",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Tillmann",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Schriftliche Prüfung (Klausur) über 60 Minuten"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Grundlagen der Werkstofftechnik", "Oberflächentechnik I"],
                "raw": "Vor Besuch werden die Veranstaltungen 'Grundlagen der Werkstofftechnik' und 'Oberflächentechnik I' empfohlen."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Beschichtungstechnologien: CVD, PVD, Galvanik, Thermisches Spritzen, Verschleiß- und Korrosionsschutz, Effizienzsteigerung.",
            "competencies": "Beschichtungsverfahren und Werkstoffe passgenau für Bauteilanforderungen auswählen und innovative Beschichtungssysteme entwickeln.",
            "career_tags": ["Surface Engineering", "Coatings", "Tribology", "Corrosion Protection"]
        },
        {
            "id": "MB-39",
            "title": "Fabrikplanung und -betrieb",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Henke",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausurarbeit (90 Min). Zulassung: Studienleistung Gruppenarbeit."
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A"
            },
            "content": "Dortmunder Modell der Fabrikplanung, Systemlastbestimmung, Layoutplanung, Aachener PPS-Referenzmodell, Fertigungssteuerung nach Lödding, Planungssoftware.",
            "competencies": "Fabriksysteme eigenständig mit fachspezifischer Planungssoftware modellieren, Fabrikplanung und -betrieb optimieren.",
            "career_tags": ["Factory Planning", "Production Logistics", "Layout Optimization", "Operations Management"]
        },
        {
            "id": "MB-40",
            "title": "Arbeitssystemgestaltung I",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Deuse",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausurarbeit (Dauer: 60 Minuten)"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A"
            },
            "content": "Planung und Optimierung von Arbeitssystemen, Montagearbeitsplätze, Ergonomie, Zeitermittlung, Humansimulation, Verkettung von Montageplätzen.",
            "competencies": "Soziotechnische Arbeitssysteme planen, ergonomische Bewertung durchführen, Simulationsprogramme für Montage nutzen.",
            "career_tags": ["Industrial Engineering", "Ergonomics", "Workplace Design", "Lean Production"]
        },
        {
            "id": "MB-41",
            "title": "Arbeitssystemgestaltung II",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Deuse",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche Prüfung (60 Minuten)"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["MB-40"],
                "raw": "Vor Besuch wird die Veranstaltung 'Arbeitssystemgestaltung I' empfohlen."
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A"
            },
            "content": "Vertiefung Arbeitssystemlayouts, Materialbereitstellungskonzepte, Personalbedarfsplanung, PDCA-Zyklus, Projektmanagement.",
            "competencies": "Komplexe Arbeitssysteme gestalten, PDCA kontinuierliche Verbesserung verankern, Projektmanagement in Teams leiten.",
            "career_tags": ["Industrial Engineering", "Continuous Improvement", "PDCA", "Project Management"]
        },
        {
            "id": "MB-42",
            "title": "Kommissioniersysteme",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Kirchheim",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Maximal 90-minütige Klausur"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Technische Betriebsführung": "Wahlkat. B"
            },
            "content": "Kommissioniersysteme, Komponenten der Förder- und Lagertechnik, IT- und Kommunikationssysteme in Logistik und Lagerbetrieb.",
            "competencies": "Kommissioniersysteme analysieren, Leistungsfähigkeit berechnen, Schwachstellen identifizieren und beheben.",
            "career_tags": ["Warehouse Logistics", "Order Picking", "Intralogistics"]
        },
        {
            "id": "MB-43",
            "title": "Materialflussrechnung",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Kirchheim",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Maximal 90-minütige Klausur"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "Analytische Verfahren in Logistiksystemen, mittlere Spielzeit in automatischen Hochregallagern/Kleinteilelagern, Warteschlangentheorie, Verfügbarkeitsberechnung.",
            "competencies": "Förder- und Lagerelemente dimensionieren, Warteschlangentheorie anwenden, Verfügbarkeit komplexer Systeme modellieren.",
            "career_tags": ["Material Flow", "Queueing Theory", "Logistics Analytics", "Facility Sizing"]
        },
        {
            "id": "MB-44",
            "title": "Materialflusssimulation",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Rabe",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche oder schriftliche Prüfung über 60 Minuten"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A",
                "IT in Produktion und Logistik": "Wahlkat. A"
            },
            "content": "Ereignisdiskrete Simulation (DES), VDI 3633.1, Input/Output-Datenanalyse, Verifikation und Validierung, Durchführung von Simulationsstudien mit Software.",
            "competencies": "Einsatz von DES für Materialflussplanung leiten, Simulationsmodelle selbst entwickeln und validieren.",
            "career_tags": ["Discrete Event Simulation", "VDI 3633", "Material Flow", "Plant Simulation"]
        },
        {
            "id": "MB-45",
            "title": "Strömungsmaschinen II",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Brümmer",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche Prüfung (max. 45 Min)"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Strömungsmechanik I", "Strömungsmaschinen I", "Thermodynamik"],
                "raw": "Kenntnisse aus Strömungsmechanik I, Strömungsmaschinen I und Thermodynamik empfehlenswert."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. A",
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Axiale Strömungsmaschinen, Clausius-Rankine / Joule-Prozesse, Wirkungsgradketten, Gitterströmungen auf S1- und S2-Flächen, Verdichtungsstöße, Sekundärströmungen.",
            "competencies": "Strömung in Turbomaschinen thermodynamisch und fluiddynamisch analysieren und Wirkungsgrade optimieren.",
            "career_tags": ["Turbomachinery", "Fluid Dynamics", "Thermodynamics", "Aerospace / Energy"]
        },
        {
            "id": "MB-46",
            "title": "Verdrängermaschinen II",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Brümmer",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche Prüfung (max. 45 Min)"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Strömungsmaschinen I", "Verdrängermaschinen I", "Thermodynamik"],
                "raw": "Kenntnisse aus Strömungsmaschinen I, Verdrängermaschinen I und Thermodynamik empfehlenswert."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. A",
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Rotations-Verdrängermaschinen (Pumpen, Schraubenkompressoren, Vakuumpumpen), Kammermodell-Simulation, Spaltströmungen, Knudsen-Zahlen, Strömungslabor.",
            "competencies": "Komplexe Verdrängermaschinen thermodynamisch und kinematisch auslegen, Spaltströmungen modellieren.",
            "career_tags": ["Pumps & Compressors", "Fluid Mechanics", "Mechanical Design"]
        },
        {
            "id": "MB-47",
            "title": "Konstruktionslehre II",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Bartz",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur über maximal 2 Stunden"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["MB-101"],
                "raw": "Keine"
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. A",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Design for X (DfX), Baureihen und Baukästen, Fertigungsunterlagen, Funktionsstrukturen, rechnerunterstützte CAD-Entwicklungsprozesse.",
            "competencies": "Konstruktive Richtlinien anwenden, Maschinenbau-Baukästen entwickeln, strukturierte Lösungen erarbeiten.",
            "career_tags": ["CAD / Design", "Product Development", "Design for X", "Mechanical Design"]
        },
        {
            "id": "MB-48",
            "title": "Parameteridentifikation",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Mosler",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur oder Kombination aus mündlicher Prüfung / Präsentation / Projektaufgabe"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Einführung in die Programmierung I", "Einführung in die Programmierung II", "Methode der Finiten Elemente I", "Einführung in die Materialtheorie", "Tensorrechnung"],
                "raw": "Vor Besuch werden 'Einführung in die Programmierung II', 'Einführung in die Programmierung I', 'Methode der Finiten Elemente I', 'Einführung in die Materialtheorie' und 'Tensorrechnung' empfohlen."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Pflichtkatalog"
            },
            "content": "Materialparameteridentifikation über Optimierungsprobleme, gradientenbasierte und gradientenfreie Verfahren, homogene und inhomogene Probleme, Algorithmen-Programmierung.",
            "competencies": "Nichtlineare Optimierungsalgorithmen programmieren und zur Kalibrierung von Materialmodellen einsetzen.",
            "career_tags": ["Optimization", "Computational Mechanics", "Parameter Identification", "Numerical Methods", "Python / C++"]
        },
        {
            "id": "MB-49",
            "title": "Finite Inelastizität",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Mosler",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur oder Kombination aus mündlich/Präsentation/Projektaufgabe"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["MB-50", "Einführung in die Programmierung I/II", "Materialtheorie", "Tensorrechnung"],
                "raw": "Vor Besuch werden 'Einführung in die Programmierung II', 'Einführung in die Programmierung I', 'Einführung in die Materialtheorie' und 'Tensorrechnung' empfohlen."
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Pflichtkatalog"
            },
            "content": "Inelastische Materialmodellierung bei finiten Deformationen, Kontinuumsthermodynamik, Einkristall- und Polykristallplastizität.",
            "competencies": "Mathematische Materialmodelle für Plastizität formulieren, bewerten und implementieren.",
            "career_tags": ["Continuum Mechanics", "Inelasticity", "Plasticity", "CAE / Simulation"]
        },
        {
            "id": "MB-50",
            "title": "Nichtlineare Kontinuumsmechanik",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Mosler",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur oder Kombination aus mündlich/Präsentation/Projektaufgabe"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Einführung in die Programmierung I/II", "Materialtheorie", "Tensorrechnung"],
                "raw": "Vor Besuch werden 'Einführung in die Programmierung II', 'Einführung in die Programmierung I', 'Einführung in die Materialtheorie' und 'Tensorrechnung' empfohlen."
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Pflichtkatalog"
            },
            "content": "Geometrisch und materiell nichtlineare Kontinuumsmechanik in 3D, Kinematik finiter Deformationen, thermodynamische Bilanzgleichungen.",
            "competencies": "Nichtlineare Problemstellungen mathematisch formulieren und mit kontinuumsmechanischen Konzepten lösen.",
            "career_tags": ["Continuum Mechanics", "Nonlinear Mechanics", "Tensor Calculus", "CAE / Simulation"]
        },
        {
            "id": "MB-51",
            "title": "Nichtlineare Finite-Elemente-Methoden",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Menzel",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur oder Kombination aus mündlich/Präsentation/Projektaufgabe"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["MB-50", "FEM I", "FEM II", "Tensorrechnung", "Programmierung"],
                "raw": "Vor Besuch werden 'Einführung in die Programmierung II', 'Einführung in die Programmierung I', 'Methode der Finiten Elemente II', 'Methode der Finiten Elemente I', 'Einführung in die Materialtheorie' und 'Tensorrechnung' empfohlen."
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Pflichtkatalog"
            },
            "content": "FEM für geometrisch nichtlineare 3D Festkörper, Newton-Verfahren, Tangentenoperator, Hyperelastizität, Thermoelastodynamik, Bogenlängenverfahren.",
            "competencies": "Nichtlineare FEM algorithmisch konzipieren, programmieren und komplexe Festkörperprobleme berechnen.",
            "career_tags": ["Nonlinear FEM", "Finite Element Analysis", "Simulation Engineering", "Newton-Raphson", "C++ / Python"]
        },
        {
            "id": "MB-52",
            "title": "Ausgewählte Kapitel der computerorientierten Mechanik I",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Menzel",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur oder Kombination aus mündlich/Präsentation/Projektaufgabe"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["FEM I", "FEM II", "Tensorrechnung"],
                "raw": "Vor Besuch werden Programmierung I/II, FEM I/II, Materialtheorie und Tensorrechnung empfohlen."
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Homogenisierungsmethoden, Molekulardynamik, Schädigungs- und Bruchmechanik, Theorie poröser Medien.",
            "competencies": "Forschungsnahe Methoden der computerorientierten Mechanik anwenden und erweitern.",
            "career_tags": ["Computational Mechanics", "Fracture Mechanics", "Molecular Dynamics", "Micromechanics"]
        },
        {
            "id": "MB-53",
            "title": "Ausgewählte Kapitel der computerorientierten Mechanik II",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Mosler",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur oder Kombination aus mündlich/Präsentation/Projektaufgabe"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["MB-52", "FEM I/II", "Tensorrechnung"],
                "raw": "Vor Besuch werden Programmierung I/II, FEM I/II, Materialtheorie und Tensorrechnung empfohlen."
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Erweiterte numerische Methoden, Optimierungsalgorithmen, Strukturoptimierung, Diskretisierungsmethoden für Grenzflächen.",
            "competencies": "Algorithmen zur Strukturoptimierung und numerische Mechanik vertieft anwenden.",
            "career_tags": ["Structural Optimization", "Topology Optimization", "Computational Mechanics"]
        },
        {
            "id": "MB-54",
            "title": "IT-Gestaltung in der Produktion und Logistik",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Rabe",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche oder schriftliche Prüfung über 60 Minuten"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A",
                "IT in Produktion und Logistik": "Wahlkat. A"
            },
            "content": "Softwareentwicklungszyklus, C++, V-Modell XT, SCRUM, Softwaretest & Verifikation/Validierung, HTML/XML/Webservices, GUI-Modellierung.",
            "competencies": "Agile Softwareentwicklung (SCRUM), C++ Programmierung für Logistik, IT-Architekturen und Webservices konzipieren.",
            "career_tags": ["Software Engineering", "C++", "Agile / Scrum", "Webservices", "IT Architecture"]
        },
        {
            "id": "MB-55",
            "title": "Planung und Umsetzung von IT-Projekten",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Rabe",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "60-minütige Klausur oder Gruppenarbeit mündliche Abschlussprüfung mit Abgaben"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A",
                "IT in Produktion und Logistik": "Wahlkat. A"
            },
            "content": "Einführung von Informationssystemen in Produktion/Logistik, Anforderungsableitung, Aufwandsschätzung, Git/Versionskontrolle, Qualitätsmanagement.",
            "competencies": "IT-Projekte leiten, Brücke zwischen Fachabteilung und Software-Entwicklern bilden, Softwarequalität überwachen.",
            "career_tags": ["IT Project Management", "Requirements Engineering", "Git / Version Control", "Scrum Master / Product Owner"]
        },
        {
            "id": "MB-56",
            "title": "Datenanalyse und Wissensrepräsentation in der Produktion und Logistik",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Rabe",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Schriftliche oder mündliche Prüfung (60 Minuten)"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A",
                "IT in Produktion und Logistik": "Wahlkat. A"
            },
            "content": "Knowledge Discovery in Databases (KDD), NoSQL-Datenbanken, Data Mining (Clusteranalyse, Entscheidungsbäume, KNN), Semantische Netze, Big Data.",
            "competencies": "Data-Mining-Algorithmen anwenden, NoSQL-Datenbanken in der Logistik einsetzen, Big-Data-Konzepte evaluieren.",
            "career_tags": ["Data Mining", "NoSQL", "Big Data", "Knowledge Graphs", "Machine Learning"]
        },
        {
            "id": "MB-57",
            "title": "Informationsaustausch produzierender Unternehmen",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Rabe",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche oder schriftliche Prüfung über 60 Minuten"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A",
                "IT in Produktion und Logistik": "Wahlkat. A"
            },
            "content": "Geschäftsprozessmodellierung, relationale Datenbanken (SQL), Datenübertragung, Netzwerkprotokolle, SPS-Schnittstellen, SOA, EAI.",
            "competencies": "Geschäftsprozesse modellieren, SQL-Datenbanken verwalten, Enterprise Application Integration (EAI) verstehen.",
            "career_tags": ["SQL", "Enterprise Architecture", "SOA / EAI", "Business Process Modeling", "Networking"]
        },
        {
            "id": "MB-58",
            "title": "Fallstudie Informationssysteme",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Rabe",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Fallstudie in Gruppen mit schriftlicher Ausarbeitung, Zwischenpräsentation und Abschlusspräsentation (30 Min)"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["MB-54"],
                "raw": "Vor Besuch wird die Veranstaltung 'IT-Gestaltung in der Produktion und Logistik' empfohlen."
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A",
                "IT in Produktion und Logistik": "Wahlkat. A"
            },
            "content": "Prototypische Software- und Datenbankentwicklung für eine reale logistische Fragestellung in Kleingruppen.",
            "competencies": "Prototypische Applikationen entwickeln, Data-Mining und IT-Lösungen im Team realisieren und präsentieren.",
            "career_tags": ["Hands-on Software Development", "Case Study", "Prototyping", "Team Engineering"]
        },
        {
            "id": "MB-59",
            "title": "Business Engineering logistischer Systeme",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Otto",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Schriftliche Ausarbeitung und Gruppenpräsentation"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A",
                "IT in Produktion und Logistik": "Wahlkat. A"
            },
            "content": "Digitale Transformation logistischer Systeme, Kundenprozessentwurf, Informationsarchitekturen, Geschäftsmodellentwicklung, SWOT.",
            "competencies": "Business-Engineering-Techniken zur Reorganisation von Geschäftsmodellen anwenden.",
            "career_tags": ["Business Engineering", "Digital Transformation", "Business Models", "Consulting"]
        },
        {
            "id": "MB-60",
            "title": "Instandhaltungs- und Servicemanagement",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Henke",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausurarbeit (90 Min). Zulassung: Studienleistung Gruppenarbeit."
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B"
            },
            "content": "Condition Monitoring, FMEA, Smart Maintenance, TPM, Servicemanagement, Additive Fertigung für Ersatzteile, Design Thinking.",
            "competencies": "Instandhaltungsstrategien (präventiv/prognoseorientiert) auslegen, industrielle Service-Geschäftsmodelle entwickeln.",
            "career_tags": ["Smart Maintenance", "Condition Monitoring", "FMEA", "Service Engineering", "TPM"]
        },
        {
            "id": "MB-61",
            "title": "Advanced Simulation Techniques in Metal Forming I",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Menzel",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausurarbeit oder Kombination aus mündlich/Präsentation/Projekt"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["FEM I", "FEM II"],
                "raw": "Vor Besuch werden 'Methode der Finiten Elemente I' und 'II' empfohlen."
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. A",
                "Modellierung und Simulation in der Mechanik": "Pflichtkatalog"
            },
            "content": "Nichtlineare 3D-FEM für Umformtechnik, objektive Zeitableitungen, hypo- und hyperelastische Modelle, Schalenelemente, Kontaktprobleme.",
            "competencies": "Spezielle FEM-Simulationen für Umformtechnik aufbauen und algorithmische Implementierungen entwickeln.",
            "career_tags": ["FEM", "Metal Forming Simulation", "Contact Mechanics", "CAE"]
        },
        {
            "id": "MB-62",
            "title": "Spanende Werkzeugmaschinen I",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 34, "self_study": 116},
            "sws": 3,
            "teaching_format": "V(2)+Ü(1)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Biermann",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche Prüfung (30 Min) oder Klausur (90 Min)"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Werkzeugmaschinenaufbau, Werkstückspannung, Prozessauslegung, Hochgeschwindigkeitszerspanung, additive Fertigung.",
            "competencies": "Komponenten von Werkzeugmaschinen bewerten, Spanntechnik für komplexe Bauteile auswählen, Werkzeuge wirtschaftlich selektieren.",
            "career_tags": ["Machine Tools", "Tooling & Fixtures", "Machining", "Additive Manufacturing"]
        },
        {
            "id": "MB-64",
            "title": "Methoden der Zeitwirtschaft",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Deuse",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausurarbeit (60 Minuten)"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Pflichtkatalog",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "Zeitwirtschaft im Industrial Engineering, REFA-Zeitstudien, Systeme vorbestimmter Zeiten (MTM-UAS), Planzeiten, Software MTM-TiCon / ORTIM.",
            "competencies": "Methoden der Zeitermittlung für industrielle Fertigungsabläufe auswählen und digitale Zeitwirtschaftssoftware anwenden.",
            "career_tags": ["Industrial Engineering", "REFA", "MTM", "Time Study", "Work Measurement"]
        },
        {
            "id": "MB-65",
            "title": "Logistik- und Verkehrsmanagement",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(1)+P(1)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Clausen",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur 60 Min. Zulassung: Studienleistung Gruppenarbeit."
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Technische Betriebsführung": "Wahlkat. B",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "Verkehrsplanung und -steuerung, makroskopischer Kontext, Verkehrsdaten, Personal-/Produktplanung in Logistik, ökologische Aspekte.",
            "competencies": "Verkehrslogistische Knotenpunkte planen und optimieren, verkehrswirtschaftliche Fragestellungen bearbeiten.",
            "career_tags": ["Transport Logistics", "Traffic Management", "Urban Freight", "Supply Chain"]
        },
        {
            "id": "MB-67",
            "title": "Antriebstechnik I",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Bartz",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur (max. 2h) oder mündliche Prüfung (max. 45 Min)"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B"
            },
            "content": "Pneumatik und Ölhydraulik: Zylinder, Wege-, Druck- und Sperrventile, Positionssensoren, elektropneumatische Steuerung, Einführung SPS.",
            "competencies": "Pneumatische und hydraulische Antriebssysteme auslegen, berechnen und mit SPS verknüpfen.",
            "career_tags": ["Drive Systems", "Pneumatics", "Hydraulics", "Actuators", "PLC"]
        },
        {
            "id": "MB-68",
            "title": "Antriebstechnik II",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Bartz",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur (max. 2h) oder mündliche Prüfung (max. 45 Min)"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["MB-67"],
                "raw": "Keine"
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B"
            },
            "content": "Hydraulische Antriebstechnik: Pumpenbauarten, Kennlinien, hydrostatische Getriebe, Wandler, Kupplungen, Bremsen, Antriebsstränge.",
            "competencies": "Hydraulische Komponenten und Gesamtsysteme im Antriebsstrang analysieren und optimieren.",
            "career_tags": ["Hydraulics", "Powertrain", "Drive Engineering", "Transmissions"]
        },
        {
            "id": "MB-69",
            "title": "Ausgewählte Kapitel der mathematischen Modellierung und Simulation I",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Buchheim",
            "faculty": "Fakultät Mathematik",
            "exam": {"type": "Modulprüfung", "details": "Modulprüfung"},
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Angewandte mathematische Modellierungsansätze und Optimierungsverfahren.",
            "competencies": "Komplexe Ingenieurprobleme mathematisch formulieren und mit computergestützten Verfahren lösen.",
            "career_tags": ["Mathematical Modeling", "Applied Mathematics", "Optimization"]
        },
        {
            "id": "MB-70",
            "title": "Ausgewählte Kapitel der mathematischen Modellierung und Simulation II",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Buchheim",
            "faculty": "Fakultät Mathematik",
            "exam": {"type": "Modulprüfung", "details": "Modulprüfung"},
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Vertiefte mathematische Modellierung und numerische Simulation diskreter/kontinuierlicher Systeme.",
            "competencies": "Fortgeschrittene Algorithmen der numerischen Mathematik anwenden.",
            "career_tags": ["Mathematical Modeling", "Scientific Computing", "Simulation"]
        },
        {
            "id": "MB-71",
            "title": "Einkauf und Supply Management",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Englisch",
            "responsible": "Henke",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur 90 Min. Zulassung: Studienleistung Gruppenarbeit."
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. A"
            },
            "content": "Strategischer und operativer Einkauf, Sourcing, Risikomanagement, Smart Contracts & Blockchain im Einkauf, Lieferantenmanagement.",
            "competencies": "Einkaufs- und Sourcing-Strategien entwickeln, Lieferantenrisiken bewerten, Smart Contracts im SCM einordnen.",
            "career_tags": ["Procurement", "Strategic Sourcing", "Supply Chain Management", "Smart Contracts"]
        },
        {
            "id": "MB-72",
            "title": "Strömungsmaschinen III",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Brümmer",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche Prüfung (max. 45 Min)"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Strömungsmechanik I", "Strömungsmaschinen I"],
                "raw": "Kenntnisse aus Strömungsmechanik I und Strömungsmaschinen I empfehlenswert."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Regenerative Energiewandler - Wasserturbinen: Bauarten, Hydrodynamik, Netzanbindung, Regelung und Wirtschaftlichkeit.",
            "competencies": "Wasserturbinen für regenerative Energieanlagen auslegen, Betriebsverhalten und Instationarität verstehen.",
            "career_tags": ["Hydro Energy", "Turbomachinery", "Renewable Energy", "Fluid Power"]
        },
        {
            "id": "MB-73",
            "title": "Strömungsmaschinen IV",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Brümmer",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche Prüfung (max. 45 Min)"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Strömungsmechanik I", "Strömungsmaschinen I"],
                "raw": "Kenntnisse aus Strömungsmechanik I und Strömungsmaschinen I empfehlenswert."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Windturbinen: Aerodynamik, Energiewandlungskette, Steuerung, Netzankopplung, instationäres Betriebsverhalten.",
            "competencies": "Windkraftanlagen thermodynamisch und aerodynamisch auslegen, Regelungsstrategien ableiten.",
            "career_tags": ["Wind Energy", "Aerodynamics", "Renewable Power", "Fluid Machinery"]
        },
        {
            "id": "MB-74",
            "title": "Kunststoffanalytik und -prüfung",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Handge",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Schriftliche Klausur oder mündliche Prüfung max. 60 Min"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Aufbau und Eigenschaften von Polymerwerkstoffen"],
                "raw": "Vor Besuch wird die Veranstaltung 'Aufbau und Eigenschaften von Polymerwerkstoffen' empfohlen."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Werkstoffkennwerte von Kunststoffen, mechanische Kurz-/Langzeitprüfung, Rheologie, Spektroskopie, Schadensfälle.",
            "competencies": "Prüfmethoden für Polymere auswählen, rheologische und spektroskopische Messdaten bewerten.",
            "career_tags": ["Polymers", "Materials Testing", "Rheology", "Spectroscopy", "Plastics Analysis"]
        },
        {
            "id": "MB-75",
            "title": "Analytische und experimentelle Methoden in der Umformtechnik",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(1)+P(1)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Korkolis",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur (max. 120 Min) und/oder Projektarbeit / Präsentation"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. A",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Gleitlinientheorie, Schrankenverfahren, Streifenzugversuch, Plastelin-Ähnlichkeitsversuche, Visioplastizität, FEM Einführung.",
            "competencies": "Analytische Methoden zur Umformmodellierung anwenden und experimentelle Reibwertversuche durchführen.",
            "career_tags": ["Metal Forming", "Slip-line Field Theory", "Experimental Mechanics", "Tribology"]
        },
        {
            "id": "MB-76",
            "title": "Mikroskopie und Mikroanalytik",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Walther",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Schriftliche Prüfung max. 60 Min oder mündlich max. 30 Min"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Präparationstechniken, Rasterelektronenmikroskopie (REM/SEM), Mikrostrukturprozesse unter Beanspruchung, in-situ Prüfung.",
            "competencies": "Mikroanalytische Prüfverfahren auswählen, Mikrostruktur-Makroverhalten-Korrelation analysieren.",
            "career_tags": ["Microscopy", "SEM / REM", "Microanalysis", "Materials Science"]
        },
        {
            "id": "MB-77",
            "title": "Werkstoffe der Verkehrs- und Medizintechnik",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Walther",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Schriftliche Prüfung max. 60 Min oder mündlich max. 30 Min"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Werkstoffanforderungen in Automotive, Aerospace und Bio-Medicine, mechanisch-thermische Überlagerungen, Biokompatibilität.",
            "competencies": "Werkstoffe für hochbelastete Verkehrs- und Medizinsysteme auswählen und charakterisieren.",
            "career_tags": ["Biomedical Engineering", "Aerospace Materials", "Automotive Materials", "Biocompatibility"]
        },
        {
            "id": "MB-97",
            "title": "Industrielles Informationsmanagement",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Otto",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur (60 Min) oder Gruppenarbeit"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B",
                "IT in Produktion und Logistik": "Wahlkat. A"
            },
            "content": "Industriebetriebliche Informationswirtschaft, ERP- & MES-Systeme, IoT-Plattformen, Data Governance, Informationslogistik.",
            "competencies": "Datenarchitekturen für Industrie 4.0 konzipieren, Data Governance und ERP/MES implementieren.",
            "career_tags": ["ERP", "MES", "IoT", "Data Governance", "Enterprise Information"]
        },
        {
            "id": "MB-98",
            "title": "Umformtechnik I",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Korkolis",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur (max. 120 Min) + Seminararbeit"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. A",
                "Produktionstechnik": "Pflichtkatalog",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Grundlagen der Umformprozesse, Maschinen und Werkzeuge, Strangpressen, Tribologie, Profilumformung, wissenschaftliches Arbeiten.",
            "competencies": "Umformverfahren bewerten, Konstruktionssystematik in der Umformtechnik anwenden.",
            "career_tags": ["Metal Forming", "Manufacturing", "Process Design"]
        },
        {
            "id": "MB-99",
            "title": "Kunststoffverarbeitung II",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Handge",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Schriftliche Klausur, 60 Min"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. A",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B"
            },
            "content": "Spritzguss- und Extrusionswerkzeuge, Werkzeugberechnung mechanisch/thermisch, Konstruktionslösungen in Kunststofftechnik.",
            "competencies": "Spritzgusswerkzeuge konstruieren, thermomechanische Belastungen berechnen.",
            "career_tags": ["Plastics Processing", "Injection Molding", "Tool Design", "Extrusion"]
        },
        {
            "id": "MB-101",
            "title": "Konstruktionslehre I",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Bartz",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur über maximal 2 Stunden"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. A",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Klassische Konstruktionslehre, Produktentwicklungsprozess, Konstruktionssystematiken, Gestaltungsregeln und Kreativitätstechniken.",
            "competencies": "Konstruktionsaufgaben methodisch analysieren, Maschinen systematisch entwerfen.",
            "career_tags": ["Mechanical Design", "Product Development", "CAD", "Systematic Design"]
        },
        {
            "id": "MB-104",
            "title": "Werkstofftechnologie II",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Tillmann",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Schriftliche Prüfung über 60 Minuten"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Leichtbauwerkstoffe (Aluminium, Titan), Hochtemperaturwerkstoffe, Materialien für Gas- und Flugzeugturbinen sowie Energietechnik.",
            "competencies": "Werkstoffsysteme für Luftfahrt- und Energieanwendungen auswählen und bewerten.",
            "career_tags": ["Materials Technology", "Lightweight Materials", "Aerospace Materials", "High-Temperature Alloys"]
        },
        {
            "id": "MB-124",
            "title": "Unternehmenslogistik und Supply Chain Management",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Henke",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausurarbeit (90 Minuten)"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Technische Betriebsführung": "Wahlkat. A",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "SCM-Netzwerkdesign, Risikomanagement in Lieferketten, Simulation zur Entscheidungsunterstützung, Blockchain/DLT im SCM, Planspiel.",
            "competencies": "Supply Chain Strategien konzipieren, Störungen managen, agile Lieferketten steuern.",
            "career_tags": ["Supply Chain Management", "Logistics", "Risk Management", "Operations Strategy"]
        },
        {
            "id": "MB-127",
            "title": "Industrial Data Science I",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Englisch",
            "responsible": "Deuse",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur (60 Minuten)"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Pflichtkatalog",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "Data Mining und Datenmanagement im industriellen Umfeld, Datenvorverarbeitung, Modellierung, Modellevaluierung in Fertigungsunternehmen.",
            "competencies": "Industrielle Datenbestände aufbereiten, Data-Mining-Modelle auswählen und auf Produktionsszenarien anwenden.",
            "career_tags": ["Data Science", "Data Mining", "Machine Learning", "Python", "Industrial Analytics"]
        },
        {
            "id": "MB-128",
            "title": "Industrial Data Science II",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "SoSe",
            "language": "Englisch",
            "responsible": "Deuse",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Ergebnispräsentation und Kurzbericht"
            },
            "prerequisites": {
                "hard": ["MB-127"],
                "recommended": [],
                "raw": "Das Element 1 (Industrial Data Science II) setzt die Veranstaltung 'Industrial Data Science I' voraus."
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Pflichtkatalog",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "Praktische Umsetzung eines CRISP-DM Projekts in interdisziplinären Gruppen auf realen Produktionsdaten, Datenakquisition bis Modellierung.",
            "competencies": "End-to-End Data Science Projekte in der Industrie strukturieren und interdisziplinär lösen.",
            "career_tags": ["Data Science", "CRISP-DM", "Project Work", "Machine Learning in Production"]
        },
        {
            "id": "MB-130",
            "title": "Advanced Simulation Techniques in Metal Forming II",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Englisch",
            "responsible": "Korkolis",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausur (max. 90 Min) und/oder Projektarbeit / Präsentation"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["MB-61"],
                "raw": "Vor Besuch wird 'Advanced Simulation Techniques in Metal Forming I' empfohlen."
            },
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. A",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Kommerzielle FEM-Systeme in der Umformung, nichtlineare FEM (Material-, Struktur-, Kontakt-Nichtlinearitäten), Starr-Plastizität, Remeshing.",
            "competencies": "Komplexe nichtlineare Umformsimulationen in FE-Software durchführen, bewerten und kalibrieren.",
            "career_tags": ["Nonlinear FEM", "Metal Forming Simulation", "Abaqus / Ansys / LS-Dyna", "CAE"]
        },
        {
            "id": "MB-366",
            "title": "EAR-Modul I",
            "semester_recommended": "1./2.",
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe+SoSe",
            "language": "Deutsch/Englisch",
            "responsible": "Dekan",
            "faculty": "Fakultät Externe / Lehraufträge (RUB / UDE)",
            "exam": {"type": "Modulprüfung", "details": "Modulprüfung an Partneruniversität"},
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "Modulauswahl an der Ruhr-Universität Bochum oder Universität Duisburg-Essen im Rahmen der Engineering Allianz Ruhr (EAR).",
            "competencies": "Profilspezifische Fachkompetenzen aus den Partnerfakultäten der EAR Allianz.",
            "career_tags": ["Alliance Ruhr", "External Specialization"]
        },
        {
            "id": "MB-381",
            "title": "Distributed and Networked Control",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 34, "self_study": 116},
            "sws": 3,
            "teaching_format": "V(2)+Ü(1)",
            "turnus": "SoSe",
            "language": "Englisch",
            "responsible": "Dekan",
            "faculty": "Fakultät Elektrotechnik und Informationstechnik",
            "exam": {"type": "Modulprüfung", "details": "Modulprüfung"},
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B"
            },
            "content": "Verteilte und vernetzte Regelungssysteme, Multi-Agenten-Systeme, Konsens-Algorithmen, Netzwerk-Regelung.",
            "competencies": "Vernetzte Regelungssysteme analysieren und stabilisierende verteilte Regler entwerfen.",
            "career_tags": ["Control Systems", "Networked Control", "Multi-Agent Systems", "Automation"]
        },
        {
            "id": "MB-383",
            "title": "Nonlinear Model Predictive Control: Theory and Applications",
            "semester_recommended": 2,
            "credits": 10.0,
            "workload_hours": {"total": 300, "presence": 57, "self_study": 243},
            "sws": 5,
            "teaching_format": "V(3)+Ü(1)+P(1)",
            "turnus": "WiSe",
            "language": "Englisch",
            "responsible": "Dekan",
            "faculty": "Fakultät Elektrotechnik und Informationstechnik",
            "exam": {"type": "Modulprüfung", "details": "Modulprüfung"},
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Nichtlineare modellprädiktive Regelung (NMPC), Optimalsteuerungsaufgaben, numerische Optimierung, Stabilität und Anwendungen.",
            "competencies": "Nichtlineare modellprädiktive Regler für anspruchsvolle dynamische Systeme theoretisch und numerisch entwickeln.",
            "career_tags": ["NMPC", "Optimal Control", "Advanced Control", "Robotics Control"]
        },
        {
            "id": "MB-384",
            "title": "EAR-Modul II",
            "semester_recommended": "1./2.",
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe+SoSe",
            "language": "Deutsch/Englisch",
            "responsible": "Dekan",
            "faculty": "Fakultät Externe / Lehraufträge (RUB / UDE)",
            "exam": {"type": "Modulprüfung", "details": "Modulprüfung an Partneruniversität"},
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "Zweites wählbares Modul an der Ruhr-Universität Bochum oder Universität Duisburg-Essen im Rahmen der EAR Allianz.",
            "competencies": "Erweiterte Fachkompetenzen im EAR-Netzwerk.",
            "career_tags": ["Alliance Ruhr", "External Specialization"]
        },
        {
            "id": "MB-401",
            "title": "Fortgeschrittene Methoden in der Zuverlässigkeitstechnik",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(1)+P(1)",
            "turnus": "SoSe",
            "language": "Englisch",
            "responsible": "Faes",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Präsentation der Projektarbeit und mündliche Verteidigung"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Statistische Verfahren"],
                "raw": "Vor Besuch wird die Veranstaltung 'Statistische Verfahren' empfohlen."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. A",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "Zuverlässigkeitsorientiertes Design, Monte-Carlo-Simulation, Importance/Line/Subset Sampling, Surrogatmodellierung, Sensitivitätsanalyse.",
            "competencies": "Zuverlässigkeitsanalysen durchführen, stochastische Berechnungsverfahren implementieren und quantifizierte Sicherheitsaussagen treffen.",
            "career_tags": ["Reliability Engineering", "Monte Carlo", "Risk Assessment", "Surrogate Modeling", "Stochastics"]
        },
        {
            "id": "MB-402",
            "title": "Zuverlässigkeit von Systemen und Netzwerken",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(1)+P(1)",
            "turnus": "WiSe",
            "language": "Englisch",
            "responsible": "Faes",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche Prüfung mit schriftlicher Vorbereitung und Einreichung von Praxisaufgaben"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Grundlagen der Zuverlässigkeitstechnik", "Statistische Verfahren"],
                "raw": "Vor Besuch werden 'Grundlagen der Zuverlässigkeitstechnik' und 'Statistische Verfahren' empfohlen."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "System- und Netzwerkzuverlässigkeit, FMEA/FMECA/HAZOP, Graphbasierte Modellierung mechanischer Netzwerke, Markov-Chain-Monte-Carlo (MCMC).",
            "competencies": "Komplexe Netzwerke in Graphen überführen, Fehler- und Ereignisbäume analysieren, Robustheit quantifizieren.",
            "career_tags": ["System Reliability", "Graph Theory", "FMEA / HAZOP", "Network Resilience", "MCMC"]
        },
        {
            "id": "MB-403",
            "title": "Advanced Predictive Control",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Englisch",
            "responsible": "Schulze Darup",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Ausarbeitung und Vorstellung einer Projektarbeit + mündliche oder schriftliche Prüfung"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Grundlagen der modellprädiktiven Regelung", "Regelungstechnik MB"],
                "raw": "Vor Besuch werden die Veranstaltungen 'Grundlagen der modellprädiktiven Regelung' und 'Regelungstechnik MB' empfohlen."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "Modellprädiktive Regelung (MPC), datenbasierte Regelung (Data-driven Predictive Control DPC), Robust MPC, Economic MPC, Distributed MPC, MATLAB-Implementierung.",
            "competencies": "Fortgeschrittene prädiktive Regelungen entwerfen, Optimalsteuerungsaufgaben aufbauen und mit MATLAB/YALMIP lösen.",
            "career_tags": ["Model Predictive Control (MPC)", "Optimal Control", "Data-driven Control", "MATLAB", "Automation"]
        },
        {
            "id": "MB-404",
            "title": "Quantencomputer",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(1)+P(1)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Tappertzhofen",
            "faculty": "Fakultät Elektrotechnik und Informationstechnik",
            "exam": {"type": "Modulprüfung", "details": "Modulprüfung"},
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "Grundlagen von Quantenbits, Quantengattern, Quantenalgorithmen und Hardware-Implementierungen von Quantencomputern.",
            "competencies": "Funktionsprinzipien von Quantencomputern verstehen und Potentiale für Optimierungsprobleme bewerten.",
            "career_tags": ["Quantum Computing", "Quantum Algorithms", "Future Tech"]
        },
        {
            "id": "MB-406",
            "title": "Stochastische Schwingungen",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(1)+P(1)",
            "turnus": "SoSe",
            "language": "Englisch",
            "responsible": "Faes",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Präsentation der Projektarbeit und mündliche Verteidigung"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. A",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Zufallsvariablen, stochastische Prozesse im Zeit- und Frequenzbereich, Spektraldichte, lineare Systeme unter Zufallskräften, First-Passage-Failure, Ermüdung.",
            "competencies": "Stochastische Schwingungsprobleme analysieren, Spektraldichten berechnen, Unsicherheiten quantifizieren.",
            "career_tags": ["Stochastic Dynamics", "Vibrations", "Fatigue Analysis", "Signal Processing"]
        },
        {
            "id": "MB-409",
            "title": "Linear Matrix Inequalities for Systems and Control (LMI)",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Englisch",
            "responsible": "Schulze Darup",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündlich (max. 45 Min) oder schriftlich (90 Min), Bonus über kleines Projekt"
            },
            "prerequisites": {
                "hard": [],
                "recommended": ["Angewandte konvexe Optimierung", "Regelungstechnik MB"],
                "raw": "Vor Besuch werden 'Angewandte konvexe Optimierung' und 'Regelungstechnik MB' empfohlen."
            },
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B",
                "IT in Produktion und Logistik": "Wahlkat. B"
            },
            "content": "Lineare Matrixungleichungen (LMIs), Semidefinite Programmierung (SDP), Lyapunov-Stabilität, H2 / H-unendlich Regelung, Polplatzierung, Matlab & Yalmip.",
            "competencies": "LMIs und SDPs formulieren, robuste Regler mit H2/H-inf auslegen, numerische Lösungen mit YALMIP implementieren.",
            "career_tags": ["Convex Optimization", "LMIs", "Robust Control", "MATLAB / YALMIP"]
        },
        {
            "id": "MB-413",
            "title": "Nachhaltige Werkstoffe und Prozessketten",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Walther",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Seminararbeit Bauteilkonzept und mündliche Präsentation (Gruppenarbeit 2-3 Personen). Zertifikat Studium Oecologicum anrechenbar."
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Maschinentechnik": "Wahlkat. B",
                "Produktionstechnik": "Wahlkat. B",
                "Werkstofftechnik/Werkstoffprüfung": "Wahlkat. A",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Ökologische Werkstoffsysteme, Bionik, Leichtbau, additive Fertigung mit 3D-Druck, Schrott-Wiederverwertung, CO2-Reduktion in Fertigung.",
            "competencies": "Nachhaltigkeitsstrategien in Werkstoffen entwickeln, bionische Strukturen konzipieren, 3D-gedruckte Bauteile prüfen.",
            "career_tags": ["Sustainability", "Circular Economy", "Bionics", "3D Printing / Additive", "Green Engineering"]
        },
        {
            "id": "MB-415",
            "title": "Nachhaltigkeit in spanenden Produktionsprozessen",
            "semester_recommended": 2,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(2)",
            "turnus": "WiSe",
            "language": "Deutsch",
            "responsible": "Biermann",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Mündliche Prüfung (30 Min) oder Klausur (60 Min)"
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Produktionstechnik": "Wahlkat. B",
                "Technische Betriebsführung": "Wahlkat. B",
                "Modellierung und Simulation in der Mechanik": "Wahlkat. B"
            },
            "content": "Tribologie in spanenden Prozessen (Reibung, Schmierung, Verschleiß), Ressourceneffizienz im Werkzeuglebenszyklus, digitale Simulationswerkzeuge.",
            "competencies": "Tribologische Zusammenhänge bewerten, Zerspanungsprozesse hinsichtlich Energie- und Ressourcen-Effizienz optimieren.",
            "career_tags": ["Green Manufacturing", "Tribology", "Machining Sustainability", "Energy Efficiency"]
        },
        {
            "id": "MB-417",
            "title": "Distributions- und Handelslogistik",
            "semester_recommended": 1,
            "credits": 5.0,
            "workload_hours": {"total": 150, "presence": 45, "self_study": 105},
            "sws": 4,
            "teaching_format": "V(2)+Ü(1)+P(1)",
            "turnus": "SoSe",
            "language": "Deutsch",
            "responsible": "Clausen",
            "faculty": "Fakultät Maschinenbau",
            "exam": {
                "type": "Modulprüfung",
                "details": "Klausurarbeit (60 Min). Zulassung: Bearbeitung einer Fallstudie."
            },
            "prerequisites": {"hard": [], "recommended": [], "raw": "Keine"},
            "verwendbarkeit": {
                "Technische Betriebsführung": "Wahlkat. B"
            },
            "content": "Distributionsstrukturen, Transportplanung, Bestandssteuerung, Frachtkostenanalyse, mathematische und simulative Netzwerkanalyse.",
            "competencies": "Distributionskonzepte vergleichen, Algorithmen der Transportplanung anwenden, mehrstufige Netze beurteilen.",
            "career_tags": ["Distribution Logistics", "Network Optimization", "Inventory Management", "Transportation Planning"]
        }
    ]

    dataset = {
        "program": program_info,
        "core_mandatory": core_mandatory_modules,
        "profiles": profiles,
        "modules": modules
    }

    out_path = os.path.join(os.path.dirname(__file__), "..", "data", "tu_dortmund_maschinenbau.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(dataset, f, ensure_ascii=False, indent=2)

    print(f"Successfully generated {out_path} with {len(modules)} profile modules + {len(core_mandatory_modules)} core mandatory modules.")

if __name__ == "__main__":
    build_dataset()
