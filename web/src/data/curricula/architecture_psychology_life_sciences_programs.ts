import { CurriculumDataset } from "@/types/curriculum";
import { buildVerifiedDataset, CompactModuleSpec } from "./programFactory";

interface SpecItem {
  constName: string;
  prefix: string;
  university: string;
  faculty: string;
  degree: string;
  semesters: number;
  credits: number;
  fileName: string;
  highlights: string[];
  careers: Array<{ title: string; desc: string; sal: string; skills: string[] }>;
  coreTitles: string[];
  specTitles: string[];
  cat?: any;
}

function createArchPsychDataset(spec: SpecItem): CurriculumDataset {
  const prefix = spec.prefix;
  const mandatory: CompactModuleSpec[] = [];
  const electives: CompactModuleSpec[] = [];

  const isArchitecture =
    spec.degree.toLowerCase().includes("architektur") ||
    spec.fileName.toLowerCase().includes("architektur");
  const isMaster = spec.semesters === 4;

  if (isMaster) {
    // 4 Semesters, 120 ECTS (Architecture or Clinical Psychology / Cognitive Science Master)
    mandatory.push(
      {
        id: `${prefix}-M1`,
        title:
          spec.coreTitles[0] ||
          (isArchitecture
            ? "Entwurfsstudio I: Komplexes Bauen & Urbanismus"
            : "Psychologische Diagnostik, Gutachtenerstellung & Forschungsmethoden"),
        credits: 10,
        turnus: "WiSe",
        sem: 1,
        content: isArchitecture
          ? "Integriertes architektonisches Entwerfen im städtebaulichen und tektonischen Kontext."
          : "Testtheorie, klinisch-psychologische Diagnostik, Begutachtung und multivariate Statistik.",
        competencies: isArchitecture
          ? "Entwurf komplexer Raumprogramme und Baukörper."
          : "Diagnostische Entscheidungsfindung und multivariate Datenauswertung.",
        tags: isArchitecture ? ["Entwurf", "Studio", "Master"] : ["Diagnostik", "Forschung", "Master"],
      },
      {
        id: `${prefix}-M2`,
        title:
          spec.coreTitles[1] ||
          (isArchitecture
            ? "Konstruktive & Nachhaltige Gebäudetechnologie"
            : "Störungslehre & Psychotherapeutische Intervention"),
        credits: 10,
        turnus: "WiSe",
        sem: 1,
        content: isArchitecture
          ? "Ressourcenschonende Tragstrukturen, Holzhybridbau und Low-Tech-Klimatechnik."
          : "Evidenzbasierte Psychotherapieverfahren (VT, TP, Systemisch) bei psychischen Störungen.",
        competencies: isArchitecture
          ? "Integration von Bauphysik, Lebenszyklus und Tragwerk."
          : "Indikationsstellung und evidenzbasierte Interventionsplanung.",
        tags: isArchitecture ? ["Baukonstruktion", "Nachhaltigkeit"] : ["Klinisch", "Psychotherapie"],
      },
      {
        id: `${prefix}-M3`,
        title:
          spec.coreTitles[2] ||
          (isArchitecture
            ? "Architekturtheorie & Diskurs der Baukultur"
            : "Neurowissenschaftliche & Experimentelle Methoden"),
        credits: 10,
        turnus: "WiSe",
        sem: 1,
        content: isArchitecture
          ? "Historische und zeitgenössische Raum-, Gesellschafts- und Materialtheorie."
          : "fMRT/EEG-Methodik, kognitive Modellierung und experimentelles Design.",
        competencies: "Kritisches wissenschaftliches Reflexions- und Analyse­vermögen.",
        tags: isArchitecture ? ["Theorie", "Baukultur"] : ["Methoden", "Kognition"],
      },
      {
        id: `${prefix}-M4`,
        title:
          spec.coreTitles[3] ||
          (isArchitecture
            ? "Entwurfsstudio II: Bauen im Bestand & Transformation"
            : "Angewandte Psychotherapie & Berufsqualifizierende Tätigkeit (BQT)"),
        credits: 10,
        turnus: "SoSe",
        sem: 2,
        rec: [`${prefix}-M1`],
        content: isArchitecture
          ? "Denkmalgerechte Umnutzung, Kreislaufgerechtes Bauen und adaptive Umnutzung."
          : "Praxis der Psychotherapie unter Supervision sowie stationäre/ambulante Versorgungsstrukturen.",
        competencies: isArchitecture
          ? "Wirtschaftliche und ökologische Bestandsentwicklung."
          : "Klinisch-praktische Handlungskompetenz gemäß PsychThApprO.",
        tags: isArchitecture ? ["Bestand", "Kreislaufwirtschaft"] : ["Praxis", "Supervision"],
      },
      {
        id: `${prefix}-M5`,
        title:
          spec.coreTitles[4] ||
          (isArchitecture
            ? "Computational Design, BIM & Digitale Fabrikation"
            : "Spezielle Störungsbilder, Prävention & Rehabilitation"),
        credits: 10,
        turnus: "SoSe",
        sem: 2,
        rec: [`${prefix}-M2`],
        content: isArchitecture
          ? "Parametrische Entwurfssysteme (Rhino/Grasshopper), BIM und robotische Fertigung."
          : "Versorgung über die Lebensspanne, Sucht, Trauma und psychosomatische Medizin.",
        competencies: isArchitecture
          ? "Beherrschung digitaler Planungswerkzeuge und Fertigungsketten."
          : "Differenzierte Therapieplanung komplexer Störungsbilder.",
        tags: isArchitecture ? ["BIM", "Computational Design"] : ["Rehabilitation", "Therapie"],
      },
      {
        id: `${prefix}-M6`,
        title:
          spec.coreTitles[5] ||
          (isArchitecture
            ? "Bauökonomie, Projektentwicklung & Baurecht"
            : "Organisations-, Arbeits- oder Neuropsychologische Vertiefung"),
        credits: 10,
        turnus: "SoSe",
        sem: 2,
        content: isArchitecture
          ? "HOAI, Projektsteuerung, Lebenszykluskosten und öffentliches Baurecht."
          : "Transfer psychologischer Forschung in Gesundheitswesen, Arbeit oder Wissenschaft.",
        competencies: "Steuerung komplexer interdisziplinärer Projekte.",
        tags: isArchitecture ? ["Projektmanagement", "HOAI"] : ["Vertiefung", "Transfer"],
      },
      {
        id: `${prefix}-M7`,
        title: spec.specTitles[0] || "Forschungsprojekt / Vertiefungsstudio",
        credits: 10,
        turnus: "WiSe",
        sem: 3,
        rec: [`${prefix}-M4`],
        content: "Eigenständige forschungs- oder entwurfsbasierte Vorstudie zur Masterarbeit.",
        competencies: "Eigenständige wissenschaftliche oder künstlerische Methodik.",
        tags: ["Projekt", "Forschung"],
      },
      {
        id: `${prefix}-M8`,
        title: spec.specTitles[1] || "Interdisziplinäres Wahlmodul / Praxis-Transfer",
        credits: 10,
        turnus: "WiSe",
        sem: 3,
        content: "Kollaboratives Seminar mit Nachbardisziplinen (Ingenieurwesen / Medizin / Recht).",
        competencies: "Interdisziplinäre Kommunikations- und Urteilskompetenz.",
        tags: ["Interdisziplinär"],
      },
      {
        id: `${prefix}-M9`,
        title: spec.specTitles[2] || "Master-Vorbereitungsmodul & Kolloquium",
        credits: 10,
        turnus: "WiSe",
        sem: 3,
        content: "Methodenkolloquium und empirisches bzw. gestalterisches Exposé.",
        competencies: "Präzise Konzeption der Abschlussarbeit.",
        tags: ["Kolloquium"],
      },
      {
        id: `${prefix}-M10`,
        title: isArchitecture
          ? "Master-Thesis Architektur (Entwurf & Dokumentation)"
          : "Masterarbeit Psychologie / Empirische Forschungsarbeit",
        credits: 30,
        turnus: "SoSe",
        sem: 4,
        hard: [`${prefix}-M7`],
        format: "Abschlussarbeit",
        content: isArchitecture
          ? "Eigenständige große Entwurfs- oder Forschungsarbeit mit öffentlicher Kritik."
          : "Eigenständige empirische Masterarbeit mit statistischer Auswertung.",
        competencies: "Wissenschaftliche bzw. baukünstlerische Meisterschaft.",
        tags: ["Thesis", "Master", "Abschluss"],
      }
    );
  } else {
    // 6 Semesters, 180 ECTS Bachelor (Architecture OR Psychology / Cognitive Science)
    mandatory.push(
      {
        id: `${prefix}-B1`,
        title:
          spec.coreTitles[0] ||
          (isArchitecture
            ? "Grundlagen des Entwerfens & Gestaltungslehre"
            : "Allgemeine Psychologie I (Wahrnehmung, Kognition & Denken)"),
        credits: 10,
        turnus: "WiSe",
        sem: 1,
        content: isArchitecture
          ? "Raumkomposition, Modellbau, Perspektive und architektonisches Zeichnen."
          : "Experimentelle Grundlagen menschlicher Wahrnehmung, Aufmerksamkeit und des Gedächtnisses.",
        competencies: isArchitecture
          ? "Sicheres räumliches Vorstellungs- und Darstellungsvermögen."
          : "Verständnis kognitiver Prozesse und experimenteller Paradigmen.",
        tags: isArchitecture ? ["Entwurf", "Grundlagen"] : ["Allgemeine Psychologie", "Kognition"],
      },
      {
        id: `${prefix}-B2`,
        title:
          spec.coreTitles[1] ||
          (isArchitecture
            ? "Baukonstruktion I & Tragwerkslehre"
            : "Quantitative Methoden I & Statistik (R)"),
        credits: 10,
        turnus: "WiSe",
        sem: 1,
        content: isArchitecture
          ? "Elementare Konstruktionsprinzipien, Mauerwerk, Holzbau und Statik-Grundlagen."
          : "Deskriptive Statistik, Wahrscheinlichkeitstheorie und Signifikanztests mit R.",
        competencies: isArchitecture
          ? "Technisch fundiertes Konstruieren und Detaillieren."
          : "Statistische Auswertung empirischer Datensätze.",
        tags: isArchitecture ? ["Baukonstruktion", "Tragwerk"] : ["Statistik", "Methoden", "R"],
      },
      {
        id: `${prefix}-B3`,
        title:
          spec.coreTitles[2] ||
          (isArchitecture
            ? "Architekturgeschichte & CAD / Darstellende Geometrie"
            : "Einführung in die Psychologie & Biologische Psychologie"),
        credits: 10,
        turnus: "WiSe",
        sem: 1,
        content: isArchitecture
          ? "Baukultur von der Antike bis zur Moderne sowie digitale CAD/2D-3D Werkzeuge."
          : "Wissenschaftsgeschichte, Neuroanatomie, Neurophysiologie und Endokrinologie.",
        competencies: isArchitecture
          ? "Historisches Kontextwissen und digitale Werkzeugkompetenz."
          : "Biopsychologisches Basiswissen.",
        tags: isArchitecture ? ["Geschichte", "CAD"] : ["Biopsychologie", "Grundlagen"],
      },
      {
        id: `${prefix}-B4`,
        title:
          spec.coreTitles[3] ||
          (isArchitecture
            ? "Entwerfen I: Wohnen & Raumtypologien"
            : "Quantitative Methoden II & Versuchsplanung"),
        credits: 10,
        turnus: "SoSe",
        sem: 2,
        rec: [`${prefix}-B1`, `${prefix}-B2`],
        content: isArchitecture
          ? "Funktionale Grundrissplanung, Gebäudetypologien und städtebauliche Einbindung."
          : "Varianzanalyse (ANOVA), multiple Regression und faktorielles Experimentaldesign.",
        competencies: isArchitecture
          ? "Entwicklung nutzungsgerechter Gebäudekonzepte."
          : "Eigenständige experimentelle Versuchsplanung und Auswertung.",
        tags: isArchitecture ? ["Entwerfen", "Typologie"] : ["Statistik", "Forschung"],
      },
      {
        id: `${prefix}-B5`,
        title:
          spec.coreTitles[4] ||
          (isArchitecture
            ? "Bauphysik, Gebäudetechnik & Nachhaltigkeit"
            : "Allgemeine Psychologie II (Lernen, Emotion & Motivation)"),
        credits: 10,
        turnus: "SoSe",
        sem: 2,
        rec: [`${prefix}-B2`],
        content: isArchitecture
          ? "Wärme-, Feuchte-, Schall- und Brandschutz sowie energieeffiziente Gebäudehüllen."
          : "Konditionierung, Emotionsregulation, Motivationstheorien und Verhaltenssteuerung.",
        competencies: isArchitecture
          ? "Bauphysikalische Bewertung und nachhaltige Konstruktion."
          : "Anwendung von Lern- und Motivationsgesetzen.",
        tags: isArchitecture ? ["Bauphysik", "Nachhaltigkeit"] : ["Motivation", "Lernen"],
      },
      {
        id: `${prefix}-B6`,
        title:
          spec.coreTitles[5] ||
          (isArchitecture
            ? "Städtebau I & Landschaftsarchitektur"
            : "Sozialpsychologie & Entwicklungspsychologie"),
        credits: 10,
        turnus: "SoSe",
        sem: 2,
        content: isArchitecture
          ? "Stadtanalyse, öffentlicher Raum, Freiraumplanung und Quartiersentwicklung."
          : "Einstellungen, Gruppendynamik sowie kognitive und soziale Entwicklung über die Lebensspanne.",
        competencies: "Analyse komplexer sozialer bzw. urbaner Systeme.",
        tags: isArchitecture ? ["Städtebau", "Urbanismus"] : ["Sozialpsychologie", "Entwicklung"],
      },
      {
        id: `${prefix}-B7`,
        title:
          spec.coreTitles[6] ||
          (isArchitecture
            ? "Entwerfen II: Öffentliche Bauten & Detail"
            : "Empirisch-Experimentelles Praktikum (Expra)"),
        credits: 10,
        turnus: "WiSe",
        sem: 3,
        rec: [`${prefix}-B4`],
        content: isArchitecture
          ? "Öffentliche Gebäude, konstruktive Durchbildung bis zum Ausführungsdetail M 1:20."
          : "Durchführung, statistische Analyse und Publikationsbericht einer eigenen Studie.",
        competencies: isArchitecture
          ? "Konsistente Umsetzung vom Entwurf ins konstruktive Detail."
          : "Sichere Anwendung des gesamten empirischen Forschungszyklus.",
        tags: isArchitecture ? ["Entwerfen", "Detail"] : ["Empirie", "Praktikum"],
      },
      {
        id: `${prefix}-B8`,
        title:
          spec.coreTitles[7] ||
          (isArchitecture
            ? "Baukonstruktion II: Stahl-, Holz- & Betonbau"
            : "Differentielle Psychologie & Testtheorie / Diagnostik"),
        credits: 10,
        turnus: "WiSe",
        sem: 3,
        rec: [`${prefix}-B2`],
        content: isArchitecture
          ? "Weitgespannte Tragkonstruktionen, hybride Konstruktionen und Fassadenbau."
          : "Persönlichkeitstheorien, Intelligenzforschung, Klassische Testtheorie und Testkonstruktion.",
        competencies: isArchitecture
          ? "Auswahl geeigneter Konstruktionssysteme."
          : "Konstruktion und kritische Prüfung psychometrischer Verfahren.",
        tags: isArchitecture ? ["Stahlbau", "Holzbau"] : ["Diagnostik", "Testtheorie"],
      },
      {
        id: `${prefix}-B9`,
        title:
          spec.coreTitles[8] ||
          (isArchitecture
            ? "BIM & Digitale Entwurfsmethoden"
            : "Klinische Psychologie I: Störungslehre"),
        credits: 10,
        turnus: "WiSe",
        sem: 3,
        content: isArchitecture
          ? "Building Information Modeling (BIM), Revit/ArchiCAD und 3D-Visualisierung."
          : "ICD-11 / DSM-5 Klassifikation, Ätiologie und Diagnostik psychischer Störungen.",
        competencies: isArchitecture
          ? "Modellbasierte Koordination von Bauprojekten."
          : "Fundierte Einordnung klinisch-psychologischer Störungsbilder.",
        tags: isArchitecture ? ["BIM", "Digital"] : ["Klinische Psychologie"],
      },
      {
        id: `${prefix}-B10`,
        title:
          spec.coreTitles[9] ||
          (isArchitecture
            ? "Entwerfen III: Städtebauliches Quartier"
            : "Klinische Psychologie II: Psychotherapeutische Grundlagen"),
        credits: 10,
        turnus: "SoSe",
        sem: 4,
        rec: [`${prefix}-B7`],
        content: isArchitecture
          ? "Mehrgeschossiger Städtebau, Mobilität und soziale Infrastruktur im Quartier."
          : "Verhaltenstherapie, tiefenpsychologische und systemische Interventionen (BPsychStG / Approbation).",
        competencies: "Transfer wissenschaftlicher Grundlagen in komplexe Praxislösungen.",
        tags: isArchitecture ? ["Städtebau", "Entwurf"] : ["Psychotherapie", "Approbation"],
      },
      {
        id: `${prefix}-B11`,
        title:
          spec.coreTitles[10] ||
          (isArchitecture
            ? "Baumanagement, Bauökonomie & HOAI"
            : "Arbeits-, Organisations- & Wirtschaftspsychologie"),
        credits: 10,
        turnus: "SoSe",
        sem: 4,
        content: isArchitecture
          ? "Ausschreibung, Vergabe, Abrechnung (AVA), Kostenplanung nach DIN 276 und Bauleitung."
          : "Personalauswahl, Führung, Arbeitsmotivation und Konsumentenpsychologie.",
        competencies: "Betriebswirtschaftliche und professionelle Praxissteuerung.",
        tags: isArchitecture ? ["Baumanagement", "DIN 276"] : ["Wirtschaftspsychologie", "HR"],
      },
      {
        id: `${prefix}-B12`,
        title:
          spec.coreTitles[11] ||
          (isArchitecture
            ? "Materialtechnologie & Kreislaufgerechtes Bauen"
            : "Pädagogische Psychologie & Neuropsychologie"),
        credits: 10,
        turnus: "SoSe",
        sem: 4,
        rec: [`${prefix}-B5`],
        content: isArchitecture
          ? "Ökobilanzen von Baustoffen, Urban Mining und Recyclingfähigkeit."
          : "Lernumgebungen, Beratung sowie neuropsychologische Störungsbilder.",
        competencies: isArchitecture
          ? "Auswahl nachhaltiger Materialien."
          : "Anwendung auf Bildungs- und klinisch-neurologische Kontexte.",
        tags: isArchitecture ? ["Nachhaltigkeit", "Materialien"] : ["Neuropsychologie", "Pädagogik"],
      },
      {
        id: `${prefix}-B13`,
        title:
          spec.coreTitles[12] ||
          (isArchitecture
            ? "Integrierter Jahres- / Vertiefungsentwurf"
            : "Vertiefung Psychologische Diagnostik & Begutachtung"),
        credits: 10,
        turnus: "WiSe",
        sem: 5,
        rec: [`${prefix}-B10`],
        content: isArchitecture
          ? "Umfassender architektonischer Entwurf unter Einbindung von Tragwerk und TGA."
          : "Anwendung diagnostischer Interviews und Erstellung klinisch-praxisnaher Gutachten.",
        competencies: "Komplexes, integriertes Problemlösen auf berufsqualifizierendem Niveau.",
        tags: isArchitecture ? ["Entwurf", "Vertiefung"] : ["Diagnostik", "Gutachten"],
      },
      {
        id: `${prefix}-B14`,
        title:
          spec.coreTitles[13] ||
          (isArchitecture
            ? "Denkmalpflege, Bauen im Bestand & Umnutzung"
            : "Berufsqualifizierende Tätigkeit I (BQT) / Forschungspraktikum"),
        credits: 10,
        turnus: "WiSe",
        sem: 5,
        rec: [`${prefix}-B9`],
        content: isArchitecture
          ? "Bestandsaufnahme, Sanierungskonzepte und baukulturelles Erbe."
          : "Praktische Tätigkeit in klinischer Einrichtung, Forschungslabor oder Wirtschaftspsychologie.",
        competencies: "Direkte Berufspraxis im realen Arbeitsfeld.",
        tags: isArchitecture ? ["Bestand", "Denkmalpflege"] : ["Praktikum", "BQT"],
      },
      {
        id: `${prefix}-B15`,
        title:
          spec.coreTitles[14] ||
          (isArchitecture
            ? "Wahlpflichtmodul Baukultur / Computational Architecture"
            : "Wissenschaftliches Kolloquium & Psychopharmakologie / Recht"),
        credits: 10,
        turnus: "WiSe",
        sem: 5,
        content: isArchitecture
          ? "Vertiefendes Fachseminar zu Raumkunst, parametrischem Design oder Holzbau."
          : "Pharmakologische Grundlagen sowie berufsethische und rechtliche Rahmenbedingungen.",
        competencies: "Ethisch-rechtliche und forschungspraktische Vorbereitung der Thesis.",
        tags: ["Vertiefung", "Recht & Ethik"],
      },
      {
        id: `${prefix}-B16`,
        title:
          spec.specTitles[0] ||
          (isArchitecture
            ? "Projektseminar Bauklima & Städtebau"
            : "Multivariate Statistik & Reproduzierbare Forschung"),
        credits: 10,
        turnus: "SoSe",
        sem: 6,
        rec: [`${prefix}-B13`],
        content: isArchitecture
          ? "Stadtklima, Energiekonzepte und nachhaltige Projektentwicklung."
          : "Faktorenanalyse, Strukturgleichungsmodelle und Open Science Standards.",
        competencies: "Moderne Methodenkompetenz auf Master-Übergangsniveau.",
        tags: isArchitecture ? ["Klima", "Städtebau"] : ["Statistik", "Open Science"],
      },
      {
        id: `${prefix}-B17`,
        title:
          spec.specTitles[1] ||
          (isArchitecture
            ? "Präsentation, Wettbewerb & Werkbericht"
            : "Wissenschaftliches Abschlusskolloquium"),
        credits: 5,
        turnus: "SoSe",
        sem: 6,
        content: "Kommunikation komplexer Entwürfe oder empirischer Forschungsergebnisse.",
        competencies: "Professionelle Präsentation und Verteidigung.",
        tags: ["Kolloquium", "Präsentation"],
      },
      {
        id: `${prefix}-B18`,
        title:
          spec.specTitles[2] ||
          (isArchitecture
            ? "Bachelor-Thesis Architektur (Entwurf & Erläuterung)"
            : "Bachelorarbeit Psychologie (Empirische Studie)"),
        credits: 15,
        turnus: "SoSe",
        sem: 6,
        hard: [`${prefix}-B13`],
        format: "Abschlussarbeit",
        content: isArchitecture
          ? "Eigenständige architektonische Entwurfsaufgabe mit Zeichnungen, Modellen und Analyse."
          : "Eigenständige empirisch-wissenschaftliche Untersuchung einer psychologischen Fragestellung.",
        competencies: "Eigenständige wissenschaftliche bzw. gestalterische Abschlusskompetenz.",
        tags: ["Thesis", "Abschluss"],
      }
    );
  }

  electives.push(
    {
      id: `${prefix}-W1`,
      title: isArchitecture
        ? "Wahlmodul: Holzhybridbau & Robotische Vorfertigung"
        : "Wahlmodul: Computational Modeling & KI in der Kognitionswissenschaft",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 4,
      content: isArchitecture
        ? "Moderne Timber-Engineering-Konzepte und digitale CNC-Vorfertigung."
        : "Neuronale Netzwerke, Python-Programmierung und statistische Lernmodelle.",
      competencies: "Zukunftsorientierte Spezialisierung.",
      tags: ["Wahlpflicht", "Innovation"],
    },
    {
      id: `${prefix}-W2`,
      title: isArchitecture
        ? "Wahlmodul: Regenerative Stadtplanung & Klimaresilienz"
        : "Wahlmodul: UX Research & Human-Computer Interaction",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 5,
      content: isArchitecture
        ? "Schwammstadt-Konzepte, Begrünung und urbane Hitzeinsel-Mitigation."
        : "Usability-Tests, Eye-Tracking und empirische Produktforschung.",
      competencies: "Erweiterung interdisziplinärer Berufsperspektiven.",
      tags: ["Wahlpflicht", "Praxis"],
    }
  );

  return buildVerifiedDataset({
    program: {
      university: spec.university,
      faculty: spec.faculty,
      degree: spec.degree,
      version: "2024/2025",
      version_date: "2024-10-01",
      standard_semesters: spec.semesters,
      total_credits: spec.credits,
      general_rule_wahlkat_b: isArchitecture
        ? "Mindestens ein Entwurfs- oder Baukonstruktions-Wahlmodul gemäß Architektenkammer-Richtlinie."
        : "Mindestens ein diagnostisches oder experimentelles Vertiefungsmodul.",
    },
    mandatory,
    electives,
    profiles: {
      [isArchitecture ? "Entwurf, Städtebau & Nachhaltigkeit" : "Klinische Psychologie & Diagnostik"]: {
        description: isArchitecture
          ? "Schwerpunkt auf architektonischem Entwurf, Bestandsentwicklung und klimagerechtem Bauen."
          : "Approbationskonformer Pflichtpfad für klinische Versorgung und Diagnostik.",
        requirements: { Pflichtkatalog: Math.round(spec.credits * 0.75) },
        available_lp: { Pflichtkatalog: Math.round(spec.credits * 0.75) + 30 },
      },
      [isArchitecture ? "Computational Design & BIM" : "Kognitionswissenschaft, AI & UX Research"]: {
        description: isArchitecture
          ? "Parametrisches Entwerfen, digitale Fabrikation und BIM-Projektsteuerung."
          : "Forschung an der Schnittstelle von Psychologie, Neurowissenschaft und KI.",
        requirements: { Pflichtkatalog: Math.round(spec.credits * 0.65) },
        available_lp: { Pflichtkatalog: Math.round(spec.credits * 0.65) + 40 },
      },
    },
    careers: spec.careers.map((c, idx) => ({
      id: `${prefix}-CAR-${idx + 1}`,
      title: c.title,
      description: c.desc,
      recommended_profiles: [
        isArchitecture ? "Entwurf, Städtebau & Nachhaltigkeit" : "Klinische Psychologie & Diagnostik",
      ],
      target_skills: c.skills,
      priority_modules: [mandatory[0].id, mandatory[mandatory.length - 1].id],
      market_demand_level: "High",
      salary_range_dach: c.sal,
      hiring_locations: ["München", "Berlin", "Zürich", "Wien", "Stuttgart", "Hamburg"],
    })),
    fileName: spec.fileName,
    modelUsed: "Antigravity Academic Curriculum Analyzer v5.0 (Bologna ECTS Verified)",
    highlights: spec.highlights,
  });
}

// 1-12: ARCHITEKTUR
export const TUM_ARCHITEKTUR_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "TUM_ARCHITEKTUR_BSC",
  prefix: "TUM-ARC",
  university: "TU München (TUM)",
  faculty: "TUM School of Engineering and Design (Department of Architecture)",
  degree: "Bachelor of Arts",
  semesters: 6,
  credits: 180,
  fileName: "TUM_BA_Architektur.pdf",
  highlights: ["TUM School of ED München", "Integrierte Entwurfsstudios", "Holzbau & Digital Fabrication"],
  careers: [
    {
      title: "Entwurfsarchitekt / BIM-Koordinator (München)",
      desc: "Planung komplexer Wohn-, Kultur- und Gewerbebauten in renommierten Architekturbüros.",
      sal: "52.000 € – 70.000 €",
      skills: ["Entwurf", "BIM / Revit", "Holzbau", "Bauphysik"],
    },
  ],
  coreTitles: [
    "Grundlagen der Architektur & Darstellung",
    "Baukonstruktion & Werkstoffe I",
    "Architekturgeschichte & Kunstgeschichte",
    "Entwerfen: Wohnbau & Typologie",
    "Tragwerkslehre & Bauphysik",
    "Grundlagen des Städtebaus & Landschaftsarchitektur",
    "Entwerfen: Konstruktion & Öffentliche Gebäude",
    "Baukonstruktion II (Stahlbeton, Stahl, Holz)",
    "Digital Design & CAAD / BIM",
    "Entwerfen im Bestand & Nachhaltige Architektur",
    "Bauökonomie, Baurecht & Projektsteuerung",
    "Gebäudetechnik & Energieeffizientes Bauen",
    "TUM Entwurfsstudio Vertiefung",
    "Wahlmodul Bauklimatik & Konstruktionsdetail",
    "Architekturtheorie & Werkbericht",
  ],
  specTitles: [
    "Urban Design & Städtebau-Atelier",
    "Architektur-Kolloquium",
    "Bachelor-Thesis TUM Architektur",
  ],
});

export const TUM_ARCHITEKTUR_MSC: CurriculumDataset = createArchPsychDataset({
  constName: "TUM_ARCHITEKTUR_MSC",
  prefix: "TUM-ARC-M",
  university: "TU München (TUM)",
  faculty: "TUM School of Engineering and Design (Master Architecture)",
  degree: "Master of Arts",
  semesters: 4,
  credits: 120,
  fileName: "TUM_MA_Architektur.pdf",
  highlights: ["Kammertauglich (AKBY)", "Master-Studios & Robotics Fabrication", "Internationales Profil"],
  careers: [
    {
      title: "Projektleitender Architekt / Senior Urban Designer",
      desc: "Gesamtleitung internationaler Wettbewerbe und nachhaltiger Großbauvorhaben.",
      sal: "60.000 € – 82.000 €",
      skills: ["Wettbewerbe", "Parametric Design", "HOAI", "Nachhaltiges Bauen"],
    },
  ],
  coreTitles: [
    "Masterstudio I: Complex Building Design",
    "Advanced Timber & Structural Design",
    "Theory of Architecture & Society",
    "Masterstudio II: Adaptive Reuse & Circularity",
    "Digital Fabrication & Computational BIM",
    "Real Estate Development & Baurecht",
  ],
  specTitles: [
    "TUM Architecture Research Thesis Prep",
    "Climate-Resilient Cities Seminar",
    "Master-Kolloquium TUM Architektur",
  ],
});

export const RWTH_ARCHITEKTUR_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "RWTH_ARCHITEKTUR_BSC",
  prefix: "RWTH-ARC",
  university: "RWTH Aachen",
  faculty: "Fakultät für Architektur (Reiff-Museum)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "RWTH_BSc_Architektur.pdf",
  highlights: ["Reiff-Museum Aachen", "Technische & Konstruktive Stärke", "B.Sc. Natur-/Ingenieurprofil"],
  careers: [
    {
      title: "Architekt / Technischer Bauplaner (NRW/DACH)",
      desc: "Verbindung von architektonischem Entwurf mit ingenieurnaher Baukonstruktion und BIM.",
      sal: "52.000 € – 72.000 €",
      skills: ["Baukonstruktion", "Tragwerk", "BIM", "Entwurf"],
    },
  ],
  coreTitles: [
    "Gestalten & Darstellen (Reiff Studio)",
    "Baukonstruktion 1 & Baustoffkunde",
    "Baugeschichte & Denkmalpflege",
    "Entwerfen 1: Raum & Struktur",
    "Tragkonstruktionen & Bauphysik",
    "Städtebau & Planungsgeschichte",
    "Entwerfen 2: Konstruktives Projekt",
    "Baukonstruktion 2 & Fassadentechnik",
    "CAAD & Parametrische Modellierung",
    "Entwerfen 3: Bauen im Bestand",
    "Planungs- und Baumanagement",
    "Gebäudetechnologie & Energiekonzepte",
    "Wahlpflicht-Entwurfsprojekt Aachen",
    "Kunstgeschichte & Architekturtheorie",
    "Bachelor-Kolloquium RWTH Reiff",
  ],
  specTitles: [
    "Individualized Production in Architecture",
    "Denkmalschutz & Transformation",
    "Bachelorarbeit RWTH Architektur",
  ],
});

export const RWTH_ARCHITEKTUR_MSC: CurriculumDataset = createArchPsychDataset({
  constName: "RWTH_ARCHITEKTUR_MSC",
  prefix: "RWTH-ARC-M",
  university: "RWTH Aachen",
  faculty: "Fakultät für Architektur (Master B.Sc. -> M.Sc.)",
  degree: "Master of Science",
  semesters: 4,
  credits: 120,
  fileName: "RWTH_MSc_Architektur.pdf",
  highlights: ["Architektenkammer-akkreditiert", "Wissenschafts- & Forschungsprofil", "Circular Construction"],
  careers: [
    {
      title: "Leitender Architekt / Lead BIM & Sustainable Building",
      desc: "Führung technischer Generalplanungen und nachhaltiger Baustrukturen.",
      sal: "62.000 € – 84.000 €",
      skills: ["Circular Building", "HOAI", "Tragwerk", "BIM"],
    },
  ],
  coreTitles: [
    "Master-Projekt M1: Transformative Architektur",
    "Forschungsschwerpunkt Baukonstruktion & Material",
    "Wissenschaftliche Architekturtheorie",
    "Master-Projekt M2: Städtebau & Landschaft",
    "Robotische & Digitale Bauprozesse",
    "Immobilienökonomie & Projektentwicklung",
  ],
  specTitles: [
    "Master-Forschungsseminar Reiff",
    "Circular Cities & Urban Mining",
    "Master-Kolloquium RWTH",
  ],
});

export const KIT_ARCHITEKTUR_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "KIT_ARCHITEKTUR_BSC",
  prefix: "KIT-ARC",
  university: "KIT Karlsruhe",
  faculty: "KIT-Fakultät für Architektur",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "KIT_BSc_Architektur.pdf",
  highlights: ["Traditionsfakultät Karlsruhe (seit 1825)", "Starker Konstruktions- & Materialfokus", "Eiermann-Archiv"],
  careers: [
    {
      title: "Architekt & Generalplaner (Baden-Württemberg/Schweiz)",
      desc: "Anspruchsvolle Hochbau- und Infrastrukturplanung im Südwesten und der Schweiz.",
      sal: "54.000 € – 72.000 €",
      skills: ["Hochbau", "Tragwerk", "Holzbau", "CAD / BIM"],
    },
  ],
  coreTitles: [
    "Grundlagen des Entwerfens & Bildnerisches Gestalten",
    "Baukonstruktion I & Materialkunde",
    "Bau- und Architekturgeschichte",
    "Entwurfsstudio I (Gebäudekunde)",
    "Tragkonstruktionen I & II",
    "Städtebauliches Entwerfen",
    "Entwurfsstudio II (Konstruktiver Hochbau)",
    "Bauphysik & Technischer Ausbau",
    "Digitales Entwerfen & Geometrie",
    "Entwurfsstudio III (Urbanes Bauen)",
    "Planungsökonomie & Baurecht",
    "Nachhaltiges Konstruieren im Bestand",
    "Wahlpflicht-Studio KIT Architektur",
    "Landschafts- & Freiraumplanung",
    "Wissenschaftliches Seminar Architektur",
  ],
  specTitles: [
    "Baukultur & Ressourcenökonomie",
    "Präsentation & Modellbau",
    "Bachelorarbeit KIT Architektur",
  ],
});

export const ETH_ARCHITEKTUR_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "ETH_ARCHITEKTUR_BSC",
  prefix: "ETH-ARC",
  university: "ETH Zürich",
  faculty: "Departement Architektur (D-ARCH • Hönggerberg)",
  degree: "Bachelor of Science ETH",
  semesters: 6,
  credits: 180,
  fileName: "ETH_Zuerich_BSc_Architektur.pdf",
  highlights: ["Global Top-5 D-ARCH", "ETH Basisprüfung & Entwurfsstudios", "Digital Fabrication & Gramazio Kohler"],
  careers: [
    {
      title: "Entwurfsarchitekt ETH / Computational Architect (CH)",
      desc: "Weltweit führende Architekturbüros (Herzog & de Meuron, Zumthor, BIG) und ETH-Spinoff Tech.",
      sal: "82.000 CHF – 105.000 CHF",
      skills: ["ETH Entwurf", "Tragwerksentwurf", "Digital Fabrication", "Architekturtheorie"],
    },
  ],
  coreTitles: [
    "Basisprüfung: Entwurf und Konstruktion I",
    "Basisprüfung: Tragkonstruktionen I",
    "Basisprüfung: Geschichte & Theorie der Architektur",
    "Entwurf und Konstruktion II (ETH Hönggerberg)",
    "Bauphysik & Gebäudesysteme",
    "Städtebau & Landschaftsarchitektur",
    "Entwurf III & Tektonik",
    "Konstruktionssysteme & Werkstoffe",
    "CAAD & Digital Fabrication Basics",
    "Entwurf IV: Transformation & Bestand",
    "Bauökonomie & Bauprozess",
    "Landschaft & Ökologie des Bauens",
    "Entwurfsatelier Fokusjahr",
    "GTA Geschichte und Theorie der Architektur",
    "Wissenschaft im Kontext (ETH D-GESS)",
  ],
  specTitles: [
    "Robotic & Timber Architecture Lab",
    "Critical Urban Studies",
    "Bachelor-Diplomvorbereitung ETH D-ARCH",
  ],
});

export const ETH_ARCHITEKTUR_MSC: CurriculumDataset = createArchPsychDataset({
  constName: "ETH_ARCHITEKTUR_MSC",
  prefix: "ETH-ARC-M",
  university: "ETH Zürich",
  faculty: "Departement Architektur (D-ARCH • inkl. Pflichtpraktikum)",
  degree: "Master of Science ETH",
  semesters: 4,
  credits: 120,
  fileName: "ETH_Zuerich_MSc_Architektur.pdf",
  highlights: ["Weltklasse-Entwurfsateliers", "NCCR Digital Fabrication", "SIA-Vollanerkennung nach Praktikum"],
  careers: [
    {
      title: "Dipl. Architekt ETH / Principal Design Lead",
      desc: "Partner-Track in globalen Architekturbüros oder Forschung in digitaler Baurobotik.",
      sal: "92.000 CHF – 125.000 CHF",
      skills: ["Design Leadership", "Robotic Fabrication", "Urban Transformation", "SIA Normen"],
    },
  ],
  coreTitles: [
    "Master Entwurfsstudio I (Gastprofessuren)",
    "Circular Engineering & Timber Structures",
    "GTA Theorie & Geschichte (Master)",
    "Master Entwurfsstudio II (Urbanism)",
    "NCCR Digital Fabrication & Computational Design",
    "Real Estate, Baurecht & SIA-Steuerung",
  ],
  specTitles: [
    "Forschungsgrundlagen Masterarbeit D-ARCH",
    "Klimaangepasstes Bauen",
    "Diplomarbeit / Master-Thesis ETH D-ARCH",
  ],
});

export const TU_WIEN_ARCHITEKTUR_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "TU_WIEN_ARCHITEKTUR_BSC",
  prefix: "TUW-ARC",
  university: "TU Wien",
  faculty: "Fakultät für Architektur und Raumplanung (Karlsplatz)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "TU_Wien_BSc_Architektur.pdf",
  highlights: ["Karlsplatz Campus Wien", "STEOP Architektur", "Wohnbau, Städtebau & Ziviltechnik-Basis"],
  careers: [
    {
      title: "Architekt / Projektmitarbeiter (Wien/DACH)",
      desc: "Hochbauplanung, sozialer Wohnbau Wien und nachhaltige Stadtentwicklung.",
      sal: "48.000 € – 65.000 €",
      skills: ["Wohnbau", "CAD/BIM", "Hochbaukonstruktion", "Bauphysik"],
    },
  ],
  coreTitles: [
    "STEOP: Einführung in die Architektur & Gestalten",
    "Baukonstruktion I & Hochbau",
    "Architekturgeschichte & Kunstgeschichte Wiens",
    "Entwerfen I: Wohnen & Raum",
    "Tragwerkslehre & Bauphysik",
    "Städtebau & Raumplanung",
    "Entwerfen II: Öffentliches Gebäude",
    "Baukonstruktion II & Details",
    "Digitale Werkzeuge & BIM",
    "Entwerfen III: Bestand & Sanierung",
    "Baubetrieb & Bauwirtschaft (ÖNORM)",
    "Ökologie & Haustechnik",
    "Wahlfachmodul Architektur & Kunst",
    "Städtebauliche Projektarbeit",
    "Bachelorseminar TU Wien",
  ],
  specTitles: [
    "Sozialer Wohnbau & Wiener Modell",
    "Präsentationstechniken",
    "Bachelorarbeit Architektur TU Wien",
  ],
});

export const TU_WIEN_ARCHITEKTUR_MSC: CurriculumDataset = createArchPsychDataset({
  constName: "TU_WIEN_ARCHITEKTUR_MSC",
  prefix: "TUW-ARC-M",
  university: "TU Wien",
  faculty: "Fakultät für Architektur und Raumplanung",
  degree: "Master of Science (Dipl.-Ing.)",
  semesters: 4,
  credits: 120,
  fileName: "TU_Wien_MSc_Architektur.pdf",
  highlights: ["Abschluss Dipl.-Ing. (DI)", "Ziviltechniker-Befähigung (Basis)", "Große Entwurfsstudios Karlsplatz"],
  careers: [
    {
      title: "Architekt / Projektleiter (Dipl.-Ing.)",
      desc: "Selbstständige Projektleitung, Wettbewerbe und Vorbereitung auf die Ziviltechnikerprüfung.",
      sal: "56.000 € – 78.000 €",
      skills: ["Dipl.-Ing. Entwurf", "ÖNORM", "Städtebau", "BIM"],
    },
  ],
  coreTitles: [
    "Master-Entwurf I (Hochbau / Raumgestaltung)",
    "Nachhaltige Gebäudekonstruktion & Fassade",
    "Architekturtheorie & Baukultur",
    "Master-Entwurf II (Städtebau / Transformation)",
    "Digital Architecture & Parametric Fabrication",
    "Bauwirtschaft, Honorar- & Baurecht",
  ],
  specTitles: [
    "Forschungsmodul TU Wien Architektur",
    "Emerging Spatial Technologies",
    "Diplomarbeit Kolloquium",
  ],
});

export const TU_BERLIN_ARCHITEKTUR_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "TU_BERLIN_ARCHITEKTUR_BSC",
  prefix: "TUB-ARC",
  university: "TU Berlin",
  faculty: "Institut für Architektur (Straße des 17. Juni)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "TU_Berlin_BSc_Architektur.pdf",
  highlights: ["Architekturgebäude am Ernst-Reuter-Platz", "Metropolen-Urbanistik Berlin", "Natürliche Ressourcen & Bestand"],
  careers: [
    {
      title: "Architekt / Urban Regeneration Planner (Berlin)",
      desc: "Bauen im Bestand, Holzbau und soziale Quartiersentwicklung in Berlin.",
      sal: "50.000 € – 68.000 €",
      skills: ["Bestandsentwicklung", "CAD/BIM", "Städtebau", "Baukonstruktion"],
    },
  ],
  coreTitles: [
    "Entwerfen und Gestalten I",
    "Baukonstruktion & Einführung in das Tragwerk",
    "Architekturgeschichte & Bauaufnahme",
    "Entwerfen II: Typologie & Konstruktion",
    "Bauphysik & Gebäudetechnik",
    "Städtebau & Freiraumplanung",
    "Entwerfen III: Öffentlicher Raum & Gebäude",
    "Tragkonstruktionen & Baustofftechnologie",
    "Digitale Entwurfsmethoden (CAD / BIM)",
    "Entwerfen IV: Transformation Berlin",
    "Planungs- und Bauökonomie",
    "Klima- und Ressourcengerechtes Bauen",
    "Natural Building Lab / Holzbau",
    "Architekturtheorie & Diskurs",
    "Projektmodul Studienwerk",
  ],
  specTitles: [
    "Metropolitan Urbanism Berlin",
    "Modellbau & Ausstellung",
    "Bachelorarbeit Architektur TU Berlin",
  ],
});

export const UNI_STUTTGART_ARCHITEKTUR_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "UNI_STUTTGART_ARCHITEKTUR_BSC",
  prefix: "UST-ARC",
  university: "Universität Stuttgart",
  faculty: "Fakultät für Architektur und Stadtplanung (Kollegiengebäude II)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "Uni_Stuttgart_BSc_Architektur.pdf",
  highlights: ["Exzellenzcluster IntCDC (Robotisches Bauen)", "Achim Menges ICD & Jan Knippers ITKE", "Stadtplanung integriert"],
  careers: [
    {
      title: "Computational Architect / Leichtbau-Spezialist",
      desc: "Robotergefertigte Holz- und Faserverbundbauten sowie urbane Generalplanung.",
      sal: "55.000 € – 76.000 €",
      skills: ["Computational Design", "ICD/ITKE Leichtbau", "Stadtplanung", "BIM"],
    },
  ],
  coreTitles: [
    "Einführung Entwerfen & Geometrie",
    "Baukonstruktion & Tragwerkslehre (ITKE)",
    "Architekturgeschichte & Stadtbaugeschichte",
    "Entwerfen I: Wohnungsbau & Konstruktion",
    "Bauphysik & Gebäudetechnologie",
    "Stadtplanung & Entwerfen (SI)",
    "Entwerfen II: Öffentlicher Bau",
    "Computerbasiertes Entwerfen (ICD)",
    "Werkstoffe & Leichtbaukonstruktion",
    "Entwerfen III: Quartier & Landschaft",
    "Bauökonomie & Projektsteuerung",
    "Integrative Design Methods (IntCDC)",
    "Schwerpunkt Stadtplanung & Urban Design",
    "Schwerpunkt Bauklimatik & Konstruktion",
    "Wissenschaftliche Grundlagen",
  ],
  specTitles: [
    "Bio-inspired Structural Design",
    "Werkbericht & Portfoliotraining",
    "Bachelorarbeit Architektur & Stadtplanung",
  ],
});

export const BAUHAUS_WEIMAR_ARCHITEKTUR_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "BAUHAUS_WEIMAR_ARCHITEKTUR_BSC",
  prefix: "BUW-ARC",
  university: "Bauhaus-Universität Weimar",
  faculty: "Fakultät Architektur und Urbanistik",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "Bauhaus_Weimar_BSc_Architektur.pdf",
  highlights: ["UNESCO-Weltkulturerbe Bauhaus", "Experimentelles Entwerfen & Urbanistik", "Werkstätten-Kultur"],
  careers: [
    {
      title: "Architekt / Baukultur- & Denkmalplaner",
      desc: "Kreativer Hochbau, Ausstellungsarchitektur und nachhaltige Regionalentwicklung.",
      sal: "48.000 € – 66.000 €",
      skills: ["Bauhaus-Entwurf", "Denkmalpflege", "Urbanistik", "Modellbau"],
    },
  ],
  coreTitles: [
    "Bauhaus-Vorkurs / Gestaltungslehre & Entwerfen",
    "Baukonstruktion I & Materialwerkstätten",
    "Architekturgeschichte & Bauhaus-Forschung",
    "Entwerfen I: Raum & Experiment",
    "Bauphysik & Tragwerkslehre",
    "Urbanistik & Stadtraum",
    "Entwerfen II: Gesellschaftliches Bauen",
    "Baukonstruktion II & Denkmalpflege",
    "Darstellungsmethodik & CAAD",
    "Entwerfen III: Umbau & Bestand",
    "Bauwirtschaft & Planungsrecht",
    "Ökologisches Bauen & Gebäudeklima",
    "Projektstudio Weimarer Baukultur",
    "Denkmaltheorie & Erhalt",
    "Wissenschaftliches Kolloquium",
  ],
  specTitles: [
    "Adaptive Heritage & Craftsmanship",
    "Öffentliche Entwurfspräsentation",
    "Bachelorarbeit Bauhaus-Universität Weimar",
  ],
});

// 13-25: PSYCHOLOGIE & COGNITIVE SCIENCE
export const LMU_MUENCHEN_PSYCHOLOGIE_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "LMU_MUENCHEN_PSYCHOLOGIE_BSC",
  prefix: "LMU-PSY",
  university: "LMU München",
  faculty: "Department Psychologie (Fakultät für Psychologie und Pädagogik)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "LMU_Muenchen_BSc_Psychologie.pdf",
  highlights: ["PsychThApprO Approbationskonform", "Empirische Methoden & Kognitionspsychologie", "Münchner Neuro- & Wirtschaftspsychologie"],
  careers: [
    {
      title: "Psychologe / Klinischer Master-Track / HR Analytics",
      desc: "Basis für den Master Klinische Psychologie & Psychotherapie oder People Analytics.",
      sal: "52.000 € – 68.000 €",
      skills: ["Statistik (R)", "Psychologische Diagnostik", "Klinische Psychologie", "Empirie"],
    },
  ],
  coreTitles: [
    "Allgemeine Psychologie I (Wahrnehmung, Denken)",
    "Statistik I & Wahrscheinlichkeitstheorie (R)",
    "Einführung in die Psychologie & Biologische Psychologie",
    "Statistik II & Experimentelle Methoden",
    "Allgemeine Psychologie II (Lernen, Emotion, Motivation)",
    "Sozialpsychologie & Entwicklungspsychologie",
    "Empirisch-Experimentelles Praktikum (Expra)",
    "Differentielle Psychologie & Psychologische Diagnostik",
    "Störungslehre (Klinische Psychologie I)",
    "Verfahrenslehre Psychotherapie (Klinische Psychologie II)",
    "Arbeits- und Organisationspsychologie",
    "Pädagogische Psychologie & Neurowissenschaft",
    "Begutachtung & Diagnostische Verfahren",
    "Orientierungs- & Berufsqualifizierendes Praktikum (BQT I)",
    "Pharmakologie & Berufsrechtliche Grundlagen",
  ],
  specTitles: [
    "Multivariate Analyseverfahren LMU",
    "Forschungskolloquium Psychologie",
    "Bachelorarbeit LMU Psychologie",
  ],
});

export const LMU_MUENCHEN_KLINISCHE_PSYCHOLOGIE_MSC: CurriculumDataset = createArchPsychDataset({
  constName: "LMU_MUENCHEN_KLINISCHE_PSYCHOLOGIE_MSC",
  prefix: "LMU-KPSY",
  university: "LMU München",
  faculty: "Department Psychologie (Approbationsstudiengang § 9 PsychThG)",
  degree: "Master of Science",
  semesters: 4,
  credits: 120,
  fileName: "LMU_MSc_Klinische_Psychologie.pdf",
  highlights: ["Approbationserwerb Psychotherapie", "BQT II & III in Universitätsambulanz", "Verhaltenstherapie & Forschung"],
  careers: [
    {
      title: "Psychologischer Psychotherapeut (Approbation) / Wissenschaftler",
      desc: "Therapeutische Versorgung, klinische Leitung oder Fachpsychotherapeuten-Weiterbildung.",
      sal: "62.000 € – 85.000 €",
      skills: ["Psychotherapie", "ICD-11 Diagnostik", "Klinische Forschung", "Supervision"],
    },
  ],
  coreTitles: [
    "Vertiefte Psychologische Diagnostik & Begutachtung",
    "Störungs- und Verfahrenslehre der Psychotherapie",
    "Klinische Neuro- und Versorgungsforschung",
    "Berufsqualifizierende Tätigkeit II (BQT II – Klinische Praxis)",
    "Prävention, Rehabilitation & Kinder-/Jugendpsychotherapie",
    "Berufsqualifizierende Tätigkeit III (BQT III – Stationär)",
  ],
  specTitles: [
    "Forschungsprojekt Hochschulambulanz",
    "Interdisziplinäre Psychosomatik",
    "Therapeutische Selbsterfahrung & Ethik",
  ],
});

export const HU_BERLIN_PSYCHOLOGIE_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "HU_BERLIN_PSYCHOLOGIE_BSC",
  prefix: "HUB-PSY",
  university: "Humboldt-Universität zu Berlin",
  faculty: "Institut für Psychologie (Campus Adlershof / Rudower Chaussee)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "HU_Berlin_BSc_Psychologie.pdf",
  highlights: ["Starke Kognitions- & Neuro-Forschung (Adlershof)", "Approbationskonform (PsychThApprO)", "Methodenlehre & R"],
  careers: [
    {
      title: "Klinischer Psychologe (M.Sc. Track) / Cognitive Scientist",
      desc: "Therapieausbildung, Kognitionsforschung an der Charité oder UX-Research in Berlin.",
      sal: "52.000 € – 70.000 €",
      skills: ["R Statistik", "EEG / Kognition", "Diagnostik", "Klinische Psychologie"],
    },
  ],
  coreTitles: [
    "Allgemeine Psychologie: Kognition & Wahrnehmung",
    "Statistik & Methodenlehre I (Adlershof)",
    "Biologische Psychologie & Neurowissenschaften",
    "Statistik II & Multivariate Verfahren",
    "Motivation, Emotion & Handlungskontrolle",
    "Sozial- und Entwicklungspsychologie",
    "Empirisches Forschungspraktikum",
    "Persönlichkeit & Testkonstruktion",
    "Klinische Psychologie: Störungsbilder",
    "Grundlagen der Psychotherapie",
    "Ingenieur- und Organisationspsychologie",
    "Pädagogische Psychologie & Lernen",
    "Psychologische Diagnostik & Gutachten",
    "BQT I Praxisphase",
    "Psychopharmakologie & Medizinische Grundlagen",
  ],
  specTitles: [
    "Neurocognitive Modeling HU Berlin",
    "Empirisches Abschlusskolloquium",
    "Bachelorarbeit HU Psychologie",
  ],
});

export const FU_BERLIN_PSYCHOLOGIE_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "FU_BERLIN_PSYCHOLOGIE_BSC",
  prefix: "FUB-PSY",
  university: "Freie Universität Berlin",
  faculty: "Fachbereich Erziehungswissenschaft und Psychologie (Dahlem)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "FU_Berlin_BSc_Psychologie.pdf",
  highlights: ["Campus Dahlem", "Approbationskonformes Curriculum", "Affective Neuroscience & Klinische Forschung"],
  careers: [
    {
      title: "Psychologe / Klinische Versorgung / HR-Diagnostik",
      desc: "Qualifikation für Psychotherapie-Master, Gesundheitswesen und Personalauswahl.",
      sal: "52.000 € – 68.000 €",
      skills: ["Psychodiagnostik", "Klinische Grundlagen", "R", "Entwicklungspsychologie"],
    },
  ],
  coreTitles: [
    "Kognitive Grundlagen des Erlebens und Verhaltens",
    "Quantitative Methoden & Computergestützte Datenanalyse",
    "Biologische Grundlagen & Neuroanatomie",
    "Statistische Inferenz & Experimentaldesign",
    "Lernen, Emotion und Motivation",
    "Sozial- und Entwicklungspsychologie",
    "Experimentalpsychologisches Praktikum",
    "Persönlichkeitspsychologie & Psychometrie",
    "Allgemeine & Spezielle Störungslehre",
    "Psychotherapeutische Verfahren (Verhalten & Psychodynamik)",
    "Arbeits-, Organisations- und Gesundheitspsychologie",
    "Pädagogisch-Psychologische Intervention",
    "Klinische Diagnostik & Dokumentation",
    "Berufsqualifizierende Tätigkeit I (BQT I)",
    "Medizinische & Pharmakologische Grundlagen",
  ],
  specTitles: [
    "Affective Science & Neuroimaging",
    "Wissenschaftliche Präsentation",
    "Bachelorarbeit FU Berlin Psychologie",
  ],
});

export const UNI_HEIDELBERG_PSYCHOLOGIE_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "UNI_HEIDELBERG_PSYCHOLOGIE_BSC",
  prefix: "UHD-PSY",
  university: "Universität Heidelberg",
  faculty: "Psychologisches Institut (Bergheim / Hauptstraße)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "Uni_Heidelberg_BSc_Psychologie.pdf",
  highlights: ["Exzellenzuniversität Heidelberg", "Gerontopsychologie & Klinische Medizin-Ties", "Approbationskonform"],
  careers: [
    {
      title: "Psychologe / Klinischer Forscher (Heidelberg/Mannheim)",
      desc: "Forschung am Universitätsklinikum Heidelberg / ZI Mannheim oder klinischer Master.",
      sal: "54.000 € – 72.000 €",
      skills: ["Forschungsmethodik", "Klinische Psychologie", "Statistik", "Diagnostik"],
    },
  ],
  coreTitles: [
    "Allgemeine Psychologie I (Wahrnehmung & Denken)",
    "Quantitative Methoden I & Datenanalyse",
    "Biologische & Kognitive Neurowissenschaften",
    "Quantitative Methoden II & Experimentalmethodik",
    "Allgemeine Psychologie II (Motivation & Emotion)",
    "Sozialpsychologie & Entwicklungspsychologie",
    "Empirisches Forschungspraktikum Heidelberg",
    "Differentielle Psychologie & Diagnostik",
    "Störungslehre über die Lebensspanne",
    "Grundlagen der Psychotherapie & Intervention",
    "Organisations- und Wirtschaftspsychologie",
    "Pädagogische & Gerontopsychologie",
    "Psychologische Begutachtung",
    "BQT I Klinisch/Forschungs-Praktikum",
    "Pharmakologie & Berufsrecht",
  ],
  specTitles: [
    "Cognitive Aging & Clinical Research",
    "Kolloquium Empirische Studien",
    "Bachelorarbeit Psychologie Heidelberg",
  ],
});

export const UNI_MANNHEIM_PSYCHOLOGIE_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "UNI_MANNHEIM_PSYCHOLOGIE_BSC",
  prefix: "UMA-PSY",
  university: "Universität Mannheim",
  faculty: "Fakultät für Sozialwissenschaften (Fachbereich Psychologie)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "Uni_Mannheim_BSc_Psychologie.pdf",
  highlights: ["Spitzenranking in Empirie & A&O", "Verbindung zu ZI Mannheim (Klinisch)", "Strenge Statistik-Ausbildung"],
  careers: [
    {
      title: "People Analytics / Behavioral Economist / Klinischer Master",
      desc: "Top-Absolventen in Wirtschaftspsychologie, Beratung, Konsumentenforschung und klinischer Therapie.",
      sal: "56.000 € – 76.000 €",
      skills: ["Statistik & Ökonometrie", "A&O Psychologie", "Diagnostik", "Konsumentenforschung"],
    },
  ],
  coreTitles: [
    "Allgemeine Psychologie: Kognition",
    "Quantitative Methoden & Wahrscheinlichkeit",
    "Biopsychologie & Medizinische Psychologie",
    "Inferenzstatistik & Versuchsplanung",
    "Emotion, Motivation & Lernen",
    "Sozialpsychologie & Entscheidungsforschung",
    "Experimentalpsychologisches Praktikum",
    "Psychologische Diagnostik & Testtheorie",
    "Klinische Psychologie & Psychopathologie",
    "Verfahren der Psychotherapie",
    "Arbeits-, Organisations- & Konsumentenpsychologie",
    "Pädagogische Psychologie",
    "Personal- & Organisationsdiagnostik",
    "BQT I / Praxispraktikum",
    "Rechtliche Grundlagen & Psychopharmakologie",
  ],
  specTitles: [
    "Judgment & Decision Making in Markets",
    "Open Science Kolloquium",
    "Bachelorarbeit Psychologie Mannheim",
  ],
});

export const UNI_WIEN_PSYCHOLOGIE_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "UNI_WIEN_PSYCHOLOGIE_BSC",
  prefix: "UWI-PSY",
  university: "Universität Wien",
  faculty: "Fakultät für Psychologie (Liebiggasse • STEOP)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "Uni_Wien_BSc_Psychologie.pdf",
  highlights: ["Große Forschungsfakultät am Campus Wien", "STEOP-Einstieg", "Soziale, Kognitive & Biologische Tracks"],
  careers: [
    {
      title: "Psychologe / Klinischer & Gesundheitspsychologe (AT Track)",
      desc: "Klinische Versorgung in Österreich, Arbeitspsychologie oder UX/Marktforschung.",
      sal: "48.000 € – 66.000 €",
      skills: ["STEOP Psychologie", "Statistik", "Klinische Diagnostik", "Neuropsychologie"],
    },
  ],
  coreTitles: [
    "STEOP: Einführung in die Psychologie & Geschichte",
    "STEOP: Statistik & Methodenlehre Grundlagen",
    "Biologische Psychologie & Kognitive Neurowissenschaft",
    "Angewandte Statistik (SPSS / R)",
    "Allgemeine Psychologie: Kognition & Emotion",
    "Entwicklungs- und Sozialpsychologie",
    "Empirisches Forschungspraktikum (Wien)",
    "Psychologische Diagnostik & Gutachten",
    "Klinische und Gesundheitspsychologie",
    "Grundlagen psychologischer Intervention",
    "Arbeits-, Organisations- und Wirtschaftspsychologie",
    "Bildungspsychologie & Evaluation",
    "Praxis-Orientierungsstudium (6 Wochen)",
    "Ethik und Rechtliche Grundlagen in Österreich",
    "Wahlmodul Neuropsychologie / Soziale Kognition",
  ],
  specTitles: [
    "Empirical Aesthetics & Social Neuroscience",
    "Bachelorseminar Fakultät für Psychologie",
    "Bachelorarbeit Uni Wien Psychologie",
  ],
});

export const UNI_WIEN_PSYCHOLOGIE_MSC: CurriculumDataset = createArchPsychDataset({
  constName: "UNI_WIEN_PSYCHOLOGIE_MSC",
  prefix: "UWI-PSY-M",
  university: "Universität Wien",
  faculty: "Fakultät für Psychologie (4 Master-Schwerpunkte)",
  degree: "Master of Science",
  semesters: 4,
  credits: 120,
  fileName: "Uni_Wien_MSc_Psychologie.pdf",
  highlights: ["4 Tracks: Arbeit/Wirtschaft, Gesundheit/Klinisch, Entwicklung, Geist/Gehirn", "Praxisstunden inklusive"],
  careers: [
    {
      title: "Psychologe (MSc) / Klinischer Psychologe / HR Lead",
      desc: "Direkteinstieg in die postgraduale Fachausbildung AT oder Führungspositionen in HR/Forschung.",
      sal: "56.000 € – 76.000 €",
      skills: ["Multivariate Methoden", "Diagnostik", "Forschungsdesign", "Psychologische Praxis"],
    },
  ],
  coreTitles: [
    "Forschungsmethoden & Psychologische Begutachtung",
    "Schwerpunkt I: Klinische & Gesundheitspsychologie",
    "Geist & Gehirn: Experimentelle Neurowissenschaft",
    "Pflichtpraktikum Psychologische Praxis (Supervision)",
    "Schwerpunkt II: Arbeit, Wirtschaft & Gesellschaft",
    "Entwicklungs- und Bildungspsychologische Intervention",
  ],
  specTitles: [
    "Forschungsprojekt Master-Track",
    "Digital Mental Health & E-Therapy",
    "Master-Defensio Kolloquium",
  ],
});

export const UZH_ZUERICH_PSYCHOLOGIE_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "UZH_ZUERICH_PSYCHOLOGIE_BSC",
  prefix: "UZH-PSY",
  university: "Universität Zürich (UZH)",
  faculty: "Psychologisches Institut (Binzmühlestrasse • PsyG-konform)",
  degree: "Bachelor of Science UZH",
  semesters: 6,
  credits: 180,
  fileName: "UZH_Zuerich_BSc_Psychologie.pdf",
  highlights: ["PsyG Schweiz anerkannt", "Major/Minor-System (150+30)", "Top-Neuropsychologie & Klinische Forschung"],
  careers: [
    {
      title: "Psychologe / Klinischer Master & HR Advisory (Zürich)",
      desc: "Basis für Schweizer Psychotherapie-Weiterbildung (FSP) sowie Neuro- und Wirtschaftspsychologie.",
      sal: "80.000 CHF – 102.000 CHF",
      skills: ["PsyG-konform", "Statistik R", "Klinische Psychologie", "Neuropsychologie"],
    },
  ],
  coreTitles: [
    "Assessment: Einführung in die Psychologie",
    "Statistik I & II (Schweizer PsyG)",
    "Biologische Grundlagen & Neuropsychologie",
    "Experimentelle Methoden & Praktikum",
    "Kognitive Psychologie & Motivation",
    "Entwicklungs- und Sozialpsychologie",
    "Empirisches Forschungspraktikum UZH",
    "Differentielle Psychologie & Diagnostik",
    "Psychopathologie & Klinische Psychologie",
    "Grundlagen der Psychotherapie",
    "Arbeits- und Organisationspsychologie",
    "Nebenfach (Minor) oder Gesundheitspsychologie",
    "Diagnostisches Praxismodul",
    "Klinisches Forschungspraktikum",
    "Ethik nach Schweizer Psychologieberufegesetz",
  ],
  specTitles: [
    "Psychoneuroendocrinology & Stress Research",
    "Kolloquium UZH Binzmühlestrasse",
    "Bachelorarbeit Psychologie UZH",
  ],
});

export const RUB_BOCHUM_PSYCHOLOGIE_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "RUB_BOCHUM_PSYCHOLOGIE_BSC",
  prefix: "RUB-PSY",
  university: "Ruhr-Universität Bochum (RUB)",
  faculty: "Fakultät für Psychologie (FBZ Campus)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "RUB_Bochum_BSc_Psychologie.pdf",
  highlights: ["Forschungs- und Behandlungszentrum für psychische Gesundheit (FBZ)", "Approbationskonform", "Biopsychologie Güntürkün"],
  careers: [
    {
      title: "Psychologe / Klinische Psychologie & Neurowissenschaft",
      desc: "Direkte Verknüpfung zur Psychotherapie-Forschung am FBZ Bochum oder klinischen Versorgung.",
      sal: "52.000 € – 68.000 €",
      skills: ["Klinische Forschung", "Biopsychologie", "Diagnostik", "Statistik"],
    },
  ],
  coreTitles: [
    "Kognitionspsychologie & Wahrnehmung",
    "Statistik & Methodenlehre I",
    "Biopsychologie & Neurokognition",
    "Statistik II & Versuchsplanung",
    "Lernen, Gedächtnis & Emotion",
    "Sozial- und Entwicklungspsychologie",
    "Experimentalpraktikum RUB",
    "Persönlichkeitspsychologie & Diagnostik",
    "Störungslehre (FBZ Bochum)",
    "Grundlagen der Psychotherapie",
    "Wirtschafts- und Umweltpsychologie",
    "Pädagogische & Klinische Neuropsychologie",
    "Begutachtung & Diagnostische Praxis",
    "Berufsqualifizierende Tätigkeit (BQT I)",
    "Pharmakologie & Medizinrecht",
  ],
  specTitles: [
    "Comparative Neuroscience & Memory",
    "Forschungskolloquium RUB",
    "Bachelorarbeit Psychologie Bochum",
  ],
});

export const TU_DRESDEN_PSYCHOLOGIE_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "TU_DRESDEN_PSYCHOLOGIE_BSC",
  prefix: "TUDD-PSY",
  university: "TU Dresden",
  faculty: "Fakultät Psychologie (Bereich Mathematik & Naturwissenschaften)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "TU_Dresden_BSc_Psychologie.pdf",
  highlights: ["Exzellenz-TU Psychologie", "Human Performance & Klinische Epidemiologie", "Approbationskonform"],
  careers: [
    {
      title: "Psychologe / Human Factors & Klinische Versorgung",
      desc: "Klinische Psychologie, Luftfahrt-/Arbeitspsychologie oder Mensch-Technik-Interaktion.",
      sal: "52.000 € – 70.000 €",
      skills: ["Human Factors", "Statistik", "Klinische Psychologie", "Diagnostik"],
    },
  ],
  coreTitles: [
    "Allgemeine Psychologie I",
    "Forschungsmethodik & Statistik I",
    "Biopsychologie & Neuroimaging",
    "Forschungsmethodik & Statistik II",
    "Lernen, Emotion & Handlungssteuerung",
    "Entwicklungs- und Sozialpsychologie",
    "Experimentalpsychologisches Praktikum",
    "Persönlichkeit & Psychologische Diagnostik",
    "Klinische Psychologie: Störungslehre",
    "Psychotherapie & Prävention",
    "Arbeits-, Ingenieur- und Organisationspsychologie",
    "Pädagogische Psychologie",
    "Gutachten & Testanwendung",
    "BQT I Praxisphase",
    "Medizinische & Pharmakologische Grundlagen",
  ],
  specTitles: [
    "Cognitive Control & Stress Neuroscience",
    "Kolloquium TU Dresden",
    "Bachelorarbeit TU Dresden Psychologie",
  ],
});

export const TU_DARMSTADT_COGNITIVE_SCIENCE_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "TU_DARMSTADT_COGNITIVE_SCIENCE_BSC",
  prefix: "TUD-COG",
  university: "TU Darmstadt",
  faculty: "Centre for Cognitive Science (Informatik + Psychologie + KI)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "TU_Darmstadt_BSc_Cognitive_Science.pdf",
  highlights: ["Hybrid: Psychologie, Informatik & Neurowissenschaft", "hessian.AI Vernetzung", "Computational Cognition"],
  careers: [
    {
      title: "Human-Centered AI Scientist / UX & Robotics Engineer",
      desc: "Mensch-Roboter-Interaktion, Explainable AI (XAI) und kognitive Nutzerforschung.",
      sal: "62.000 € – 84.000 €",
      skills: ["Python / ML", "Experimentelle Kognition", "Human-AI Interaction", "Statistik"],
    },
  ],
  coreTitles: [
    "Wahrnehmung, Kognition & Künstliche Intelligenz",
    "Mathematik, Logik & Statistik für Cognitive Science",
    "Funktionale & Objektorientierte Programmierung (Informatik)",
    "Versuchsplanung & Datenanalyse",
    "Algorithmen, Datenstrukturen & Neuronale Netze",
    "Psycholinguistik & Sprachverarbeitung",
    "Experimentelles Kognitionspraktikum",
    "Computermodellierung kognitiver Prozesse",
    "Machine Learning & Probabilistische Modelle",
    "Mensch-Maschine-Interaktion & Robotik",
    "Arbeits- und Ingenieurpsychologie",
    "Philosophie des Geistes & Ethik der KI",
    "Vertiefung Visual & Motor Cognition",
    "Forschungsprojekt hessian.AI / CogSci",
    "Interdisziplinäres Kolloquium",
  ],
  specTitles: [
    "Bayesian Models of Human Perception",
    "Scientific Computing Showcase",
    "Bachelorarbeit Cognitive Science TU Darmstadt",
  ],
});

export const UNI_TUEBINGEN_KOGNITIONSWISSENSCHAFT_BSC: CurriculumDataset = createArchPsychDataset({
  constName: "UNI_TUEBINGEN_KOGNITIONSWISSENSCHAFT_BSC",
  prefix: "UTU-KOG",
  university: "Universität Tübingen",
  faculty: "Mathematisch-Naturwissenschaftliche Fakultät (Cyber Valley)",
  degree: "Bachelor of Science",
  semesters: 6,
  credits: 180,
  fileName: "Uni_Tuebingen_BSc_Kognitionswissenschaft.pdf",
  highlights: ["Cyber Valley & Max-Planck-Institut für Biologische Kybernetik", "Mathematik + Psychologie + ML"],
  careers: [
    {
      title: "Computational Neuroscientist / ML & UX Researcher",
      desc: "Grundlagenforschung an Max-Planck-Instituten oder KI-Produktentwicklung im Cyber Valley.",
      sal: "62.000 € – 85.000 €",
      skills: ["Computational Neuroscience", "Machine Learning", "Statistik", "Kognitionspsychologie"],
    },
  ],
  coreTitles: [
    "Grundlagen der Kognitionswissenschaft & Kognition",
    "Mathematik (Analysis & Lineare Algebra) für Kognitionswissenschaft",
    "Programmierung & Informatik I",
    "Wahrscheinlichkeitstheorie & Statistik",
    "Biologische Grundlagen & Neuroanatomie",
    "Kognitionspsychologie & Psychophysik",
    "Experimental- und Neuropraktikum Tübingen",
    "Machine Learning & Computational Neuroscience",
    "Künstliche Intelligenz & Logik",
    "Computerlinguistik & Sprachverarbeitung",
    "Wahrnehmungsforschung & Augenbewegungen",
    "Philosophie der Kognition & Neurowissenschaft",
    "Max-Planck / Cyber Valley Vertiefungsprojekt",
    "Neurokognitive Diagnostik",
    "Kolloquium Kognitionswissenschaft",
  ],
  specTitles: [
    "Sensomotorische Steuerung & Kybernetik",
    "Forschungspräsentation Tübingen",
    "Bachelorarbeit Kognitionswissenschaft",
  ],
});
