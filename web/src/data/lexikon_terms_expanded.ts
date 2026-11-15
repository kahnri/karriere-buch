import type { LexikonTerm } from "./lexikon_terms";

export const EXPANDED_LEXIKON_TERMS: LexikonTerm[] = [
  // =========================================================================
  // PRÜFUNGSORDNUNG (16)
  // =========================================================================
  {
    slug: "basispruefung-eth-zuerich-schweiz",
    term: "Basisprüfung (ETH Zürich & Schweizer Universitäten)",
    shortTitle: "Basisprüfung (ETH/CH)",
    category: "Prüfungsordnung",
    metaTitle: "Basisprüfung (ETH Zürich / Schweiz) einfach erklärt | KarriereBuch",
    metaDescription:
      "Wie funktioniert die Block-Basisprüfung an der ETH Zürich und EPFL? Regeln zu Notenschnitt 4,0, Kompensationsprinzip, Wiederholung und Ausscheiden.",
    definitionSummary:
      "Die Basisprüfung ist die zentrale Hürde am Ende des ersten Studienjahres an Schweizer Universitäten wie der ETH Zürich oder EPFL. Mehrere Grundlagenfächer (z. B. Analysis, Lineare Algebra, Informatik/Physik) werden als ein gemeinsamer Prüfungsblock abgelegt.",
    keyFacts: [
      "Die Fächer eines Prüfungsblocks (Basisprüfung 1 bzw. 2) müssen im gewichteten Durchschnitt mindestens die Note 4,0 (auf der 6er-Skala) erreichen.",
      "Einzelne schwächere Teilnoten lassen sich innerhalb desselben Blocks durch sehr gute Noten in anderen Grundlagenfächern kompensieren.",
      "Wird der erforderliche Gesamtschnitt von 4,0 verfehlt, muss der gesamte Prüfungsblock (auch einzeln bestandene Fächer!) wiederholt werden.",
      "In der Regel gibt es maximal zwei Versuche (Erstversuch + eine Wiederholung). Bei zweimaligem Nichtbestehen erfolgt der Ausschluss aus dem Studiengang.",
    ],
    sections: [
      {
        heading: "Block-Prinzip statt Einzelfach-Denken",
        paragraphs: [
          "Anders als an den meisten deutschen Universitäten zählt bei der ETH-Basisprüfung nicht das Bestehen jeder einzelnen Klausur für sich allein, sondern der gewichtete Notendurchschnitt über den definierten Fächerblock. Wer z. B. in Analysis I eine 3,5 schreibt, kann dies mit einer 4,5 oder 5,0 in Diskreter Mathematik oder Programmierung ausgleichen.",
          "Die Kehrseite ist allerdings erheblich: Fällt der gewichtete Schnitt des Blocks unter 4,0, gilt der gesamte Block als nicht bestanden — selbst eine 5,5 in einem einzelnen Teilfach verfällt und muss im nächsten Jahr erneut geschrieben werden.",
        ],
      },
      {
        heading: "Strategie für die Session nach dem 2. Semester",
        paragraphs: [
          "Da an Schweizer Hochschulen die Klausuren oft gebündelt in der Sommer-Prüfungssession (August) geschrieben werden, entscheidet frühes, kontinuierliches Übungsblatt-Training ab Woche 1 über das Weiterkommen.",
        ],
      },
    ],
    relatedToolPath: "/vergleich?a=eth-zurich-informatik-bsc&b=tum-informatik-bsc",
    relatedToolLabel: "ETH Zürich Basisprüfung vs. TUM GOP im Hochschulvergleich",
  },
  {
    slug: "assessmentjahr-hsg-st-gallen",
    term: "Assessmentjahr (Universität St. Gallen / HSG)",
    shortTitle: "Assessmentjahr (HSG)",
    category: "Prüfungsordnung",
    metaTitle: "Assessmentjahr (HSG St. Gallen) – Aufbau & Bestehensgrenzen | KarriereBuch",
    metaDescription:
      "Was ist das Assessmentjahr an der Universität St. Gallen (HSG)? Alles zu 60 ECTS, Minuspunkten, Pflichtfächern und dem Übergang in den Major.",
    definitionSummary:
      "Das Assessmentjahr bildet an der Universität St. Gallen (HSG) und ähnlichen Schweizer Wirtschaftsuniversitäten das verbindliche erste Studienjahr (60 ECTS). Erst das erfolgreiche Bestehen berechtigt zum Eintritt in die Fachstufe (Major in BWL, VWL, Recht oder International Affairs).",
    keyFacts: [
      "Umfasst genau 60 ECTS über Herbst- und Frühlingssemester (BWL, VWL, Recht, Mathematik, Sprachen, Reflexionskompetenz).",
      "Es gilt ein striktes Minuspunkte-/Defizitpunkte-System: Wer über zu viele unter 4,0 liegende Prüfungen hinausschießt, scheidet aus.",
      "Die zentrale Orientierungsfunktion liegt auf quantitativen Methoden (Mathe/Statistik), Ökonomie und juristischem Gutachtenstil.",
      "Ein einmaliges Wiederholen des gesamten Assessmentjahrs ist nur bei Erfüllung der jeweiligen Übergangsbedingungen möglich.",
    ],
    sections: [
      {
        heading: "Vom Assessmentjahr in den BWL- oder VWL-Major",
        paragraphs: [
          "An der HSG wählen Studierende ihren konkreten Major offiziell erst nach dem Assessmentjahr. Alle Erstsemester durchlaufen denselben anspruchsvollen Kern aus Betriebswirtschaftslehre, Volkswirtschaftslehre, Rechtswissenschaft und quantitativen Methoden.",
          "Die Bestehensquote variiert zwischen ca. 65 % und 75 % — eine saubere Semesterplanung verhindert Überraschungen in den zentralen Assessment-Sessions.",
        ],
      },
    ],
    relatedToolPath: "/studiengaenge/hsg-st-gallen-bwl-ba",
    relatedToolLabel: "HSG St. Gallen Assessmentjahr & B.A.-Verlauf ansehen",
  },
  {
    slug: "orientierungspruefung-kit-baden-wuerttemberg",
    term: "Orientierungsprüfung (KIT & Baden-Württemberg)",
    shortTitle: "Orientierungsprüfung",
    category: "Prüfungsordnung",
    metaTitle: "Orientierungsprüfung (KIT, Uni Stuttgart, BaWü) erklärt | KarriereBuch",
    metaDescription:
      "Welche Fristen gelten bei der Orientierungsprüfung am KIT und in Baden-Württemberg? Typische Fächer, Drittversuch vs. Fristablauf & Anträge.",
    definitionSummary:
      "Die Orientierungsprüfung ist eine gesetzlich im Landeshochschulgesetz Baden-Württemberg verankerte Zwischenhürde (z. B. am KIT, an der Uni Stuttgart oder der Uni Tübingen). Bestimmte Grundlagenklausuren müssen spätestens nach dem 2. bzw. 3. Fachsemester bestanden sein.",
    keyFacts: [
      "Bestandteile sind meist 2 bis 4 Kernmodule des 1. und 2. Semesters (z. B. Höhere Mathematik I, Technische Mechanik I oder Programmieren).",
      "Die Regel-Frist endet häufig mit dem 2. Fachsemester; inklusive automatischer Nachfrist muss die Prüfung oft bis Ende des 3. Fachsemesters bestanden sein.",
      "Achtung Fristversäumnis: Auch ohne 3 Fehlversuche führt das Überschreiten der OP-Frist (ohne genehmigte Fristverlängerung) zum Verlust des Prüfungsanspruchs!",
      "Unverzügliche Anträge bei Krankheit, Behinderung oder Gremienarbeit sind vor Fristablauf beim Prüfungsausschuss einzureichen.",
    ],
    sections: [
      {
        heading: "Unterschied zwischen GOP (Bayern) und Orientierungsprüfung (BaWü)",
        paragraphs: [
          "Während die bayerische GOP (z. B. an der TUM) häufig auf der Anhäufung einer Mindest-ECTS-Zahl oder spezifischer Klausuren nach zwei Semestern basiert, knüpft die baden-württembergische Orientierungsprüfung an konkrete benannte Pflichtklausuren (z. B. Lineare Algebra I + Grundbegriffe der Informatik am KIT) mit harter Maximalfrist am Ende des 3. Semesters an.",
        ],
      },
    ],
    relatedToolPath: "/vergleich?a=kit-informatik-bsc&b=tum-informatik-bsc",
    relatedToolLabel: "KIT Orientierungsprüfung vs. TUM GOP direkt vergleichen",
  },
  {
    slug: "drittversuch-endgueltig-nicht-bestanden-exmatrikulation",
    term: "Drittversuch & Endgültig nicht bestanden (EN / ENB)",
    shortTitle: "Drittversuch & ENB",
    category: "Prüfungsordnung",
    metaTitle: "Drittversuch nicht bestanden (ENB) – Konsequenzen & Rettung | KarriereBuch",
    metaDescription:
      "Was bedeutet 'endgültig nicht bestanden' im Drittversuch? Folgen für Studiengangwechsel, bundesweite Fachsperre, MEP und Härtefallantrag.",
    definitionSummary:
      "Als Drittversuch bezeichnet man an deutschen Hochschulen üblicherweise den letzten regulären Wiederholungsversuch einer Pflichtprüfung. Wird auch dieser nicht bestanden (ohne bestandene mündliche Ergänzungsprüfung), ergeht der Bescheid 'endgültig nicht bestanden' (ENB) mit Zwangsexmatrikulation.",
    keyFacts: [
      "Mit Rechtskraft des ENB-Bescheids erlischt der Prüfungsanspruch für diesen Studiengang sowie bundesweit für fachlich verwandte Studiengänge an deutschen Hochschulen.",
      "Vor Rechtskraft greift an vielen Fakultäten automatisch oder auf Antrag eine Mündliche Ergänzungsprüfung (MEP) auf Note 4,0.",
      "Ein Studiengangswechsel in ein nicht-verwandtes Fach (oder ein Wechsel ins Ausland / auf eine Private ohne identische Sperre je nach Landesrecht) bleibt möglich.",
      "Vor dem Drittversuch unbedingt Urlaubssemester, Prüfungsrücktritt nur mit qualifiziertem Attest und Lernstrategie absichern!",
    ],
    sections: [
      {
        heading: "Wann ein Fachwechsel rechtzeitig Sinn ergibt",
        paragraphs: [
          "Wer einen Zweitversuch knapp verfehlt hat, sollte das Modul vor dem Drittversuch nicht 'auf Risiko' mitschreiben. Ein vorheriger Wechsel in einen anderen Studiengang ohne bestandspflichtiges identisches Pflichtmodul verhindert den endgültigen Verlust des Prüfungsanspruchs.",
        ],
      },
    ],
    relatedToolPath: "/vorlagen",
    relatedToolLabel: "Muster für Härtefallantrag & Widerspruch öffnen",
  },
  {
    slug: "maluspunkte-kreditpunktekonto-pruefungsordnung",
    term: "Maluspunkte-System in Prüfungsordnungen",
    shortTitle: "Maluspunkte",
    category: "Prüfungsordnung",
    metaTitle: "Maluspunkte im Studium: Berechnung & Höchstgrenzen | KarriereBuch",
    metaDescription:
      "Wie funktioniert ein Maluspunkte-Konto in der Prüfungsordnung? Berechnung bei nicht bestandenen Klausuren und Exmatrikulationsgrenzen.",
    definitionSummary:
      "Statt klassisch maximal 3 Versuchen pro Einzelmodul nutzen manche Hochschulen (oder ältere bzw. schweizer/technische Prüfungsordnungen) ein Maluspunkte-Konto: Jede nicht bestandene Prüfung addiert ihre ECTS-Zahl auf das Maluskonto, bis ein Maximalbudget erreicht ist.",
    keyFacts: [
      "Besteht man eine 6-ECTS-Klausur nicht, erhöht sich das Maluskonto um 6 Maluspunkte — auch bei späterer Wiederholung bleiben gesammelte Maluspunkte oft stehen.",
      "Übliche Obergrenze im 180-ECTS-Bachelor liegt häufig bei ca. 60 bis 90 Maluspunkten (oder gestaffelt je Studienabschnitt).",
      "Vorteil: In einem extrem schwierigen Einzelfach sind theoretisch auch mehr als drei Versuche möglich, sofern man sonst kaum durchfällt.",
      "Nachteil: Viele kleine Fehlversuche über verschiedene Semester summieren sich unbemerkt bis zur Grenze.",
    ],
    sections: [
      {
        heading: "Risikomanagement beim Malus-Modell",
        paragraphs: [
          "Da unvorbereitete 'Probe-Klausuren' direkt teure Maluspunkte verbrennen, gilt beim Malus-System dasselbe Prinzip wie bei Drittversuchen: Melde dich nur für Module an, auf die du realistisch vorbereitet bist.",
        ],
      },
    ],
    relatedToolPath: "/",
    relatedToolLabel: "Semesterlast im Studienplaner ausbalancieren",
  },
  {
    slug: "studienleistung-vs-pruefungsleistung",
    term: "Studienleistung vs. Prüfungsleistung (SL vs. PL)",
    shortTitle: "SL vs. PL",
    category: "Prüfungsordnung",
    metaTitle: "Unterschied Studienleistung (SL) vs. Prüfungsleistung (PL) | KarriereBuch",
    metaDescription:
      "Was unterscheidet unbenotete Studienleistungen (SL) von Prüfungsleistungen (PL)? Alles zu unbegrenzten Versuchen, Hausaufgaben-Pflicht und Endnote.",
    definitionSummary:
      "Im Modulhandbuch trennen Hochschulen streng zwischen Studienleistungen (SL / Prüfungsvorleistung / Testat) und benoteten Prüfungsleistungen (PL). Studienleistungen zählen meist nicht in die Abschlussnote und dürfen oft unbegrenzt wiederholt werden, sind aber häufig Voraussetzung für die Klausurzulassung.",
    keyFacts: [
      "Prüfungsleistungen (PL): Benotet (1,0–5,0), begrenzte Wiederholungsversuche (meist max. 3), fließen in die Bachelornote ein.",
      "Studienleistungen (SL / PVL): Meist unbenotet (bestanden/nicht bestanden), z. B. 50 % der Übungsblätter, Labor-Testat oder Kurzvortrag.",
      "Fehlt eine Prüfungsvorleistung (PVL) am Semesterende, wird man für die anschließende Modulprüfung (PL) nicht zugelassen.",
      "Einmal erworbene Übungsschein-Vorleistungen bleiben je nach Prüfungsordnung oft für Folgesemester erhalten — im Zweifel beim Dozenten bestätigen lassen.",
    ],
    sections: [
      {
        heading: "Übungsbonus und Klausurzulassung im Blick behalten",
        paragraphs: [
          "Gerade in großen Erstsemestervorlesungen scheitern Studierende seltener am Stoff selbst, sondern verpassen die 50%-Schwelle der wöchentlichen Übungsabgaben — und verlieren damit direkt die Zulassung zur Hauptklausur.",
        ],
      },
    ],
    relatedToolPath: "/abschlussnoten-rechner",
    relatedToolLabel: "Gewichtung benoteter Prüfungsleistungen berechnen",
  },
  {
    slug: "pruefungsanmeldung-fristen-ruecktritt",
    term: "Prüfungsanmeldung & Rücktrittsfrist (Ausschlussfrist)",
    shortTitle: "An- & Abmeldefrist",
    category: "Prüfungsordnung",
    metaTitle: "Prüfungsanmeldung & Rücktritt: Ausschlussfristen beachten | KarriereBuch",
    metaDescription:
      "Wie funktionieren Prüfungsanmelde- und Rücktrittsfristen im Prüfungsportal? Warum Ausschlussfristen gnadenlos sind und wie der Rücktritt gelingt.",
    definitionSummary:
      "Nahezu alle Klausuren erfordern eine fristgerechte elektronische Anmeldung im Campus-Portal (z. B. TUMonline, RWTHonline, HISinOne, Studis). Sowohl Anmeldefrist als auch kostenfreie Abmeldefrist (oft 3 bis 7 Tage vor der Klausur) sind gesetzliche Ausschlussfristen.",
    keyFacts: [
      "Wer die Anmeldefrist verpasst, hat keinen Anspruch auf Mitschreiben — selbst bei lückenlosem Besuch der Vorlesung.",
      "Bis zum Ablauf der Rücktrittsfrist (je nach Uni 24 h bis 7 Tage vor dem Termin) ist eine Abmeldung ohne Begründung und ohne Fehlversuch möglich.",
      "Nach Verstreichen der Rücktrittsfrist gilt ein Nichterscheinen ohne gültiges Attest als 'nicht ausreichend (5,0)' bzw. Fehlversuch.",
      "Achtung bei Automatik-Anmeldung: In Pflichtmodulen des 1. Semesters oder bei Wiederholungen melden manche Prüfungsämter Studierende automatisch zur Nachklausur an!",
    ],
    sections: [
      {
        heading: "Vorab prüfen: Pflichtanmeldung zur Wiederholung",
        paragraphs: [
          "Ein häufiger Stolperstein ist die Zwangsanmeldung zum Zweitversuch innerhalb der nächsten 1–2 Semester. Prüfe in deiner Prüfungsordnung, ob du die Wiederholung frei terminieren darfst oder automatisch gesetzt bist.",
        ],
      },
    ],
    relatedToolPath: "/",
    relatedToolLabel: "Prüfungsphasen & Kalender im Studienplaner exportieren (.ics)",
  },
  {
    slug: "krankmeldung-pruefung-amtsaerztliches-attest",
    term: "Krankmeldung bei Prüfungen & Attestpflicht",
    shortTitle: "Krankmeldung / Attest",
    category: "Prüfungsordnung",
    metaTitle: "Krank am Klausurtag: Attest, Fristen & Amtsarzt erklärt | KarriereBuch",
    metaDescription:
      "Was tun bei Krankheit vor oder während einer Hochschulprüfung? Richtige Attest-Formulare, unverzügliche Vorlage und Rücktrittsverbot nach Klausur.",
    definitionSummary:
      "Wird ein Studierender vor oder am Tag einer angemeldeten Prüfung prüfungsunfähig krank, ist ein wirksamer Rücktritt nur durch unverzügliche Meldung und ein ärztliches (im Drittversuch oft amtsärztliches) Attest möglich.",
    keyFacts: [
      "Unverzüglich heißt in der Regel: spätestens am Prüfungstag (oft vor Prüfungsbeginn) Arzt aufsuchen und Formblatt des Prüfungsamts ausfüllen lassen.",
      "Eine bloße Arbeitsunfähigkeitsbescheinigung (eAU / gelber Schein für den Arbeitgeber) reicht bei fast keiner Universität aus — verlangt wird der Nachweis der 'Prüfungsunfähigkeit'.",
      "Im Drittversuch oder bei wiederholten Erkrankungen fordern viele Prüfungsordnungen ein (vertrauens- oder amts-)ärztliches Attest.",
      "Gefährlich: Wer sich trotz erkennbarer Krankheit in den Hörsaal setzt, die Klausur mitschreibt und erst danach bei schlechtem Gefühl ein Attest einreicht, scheitert fast immer vor Gericht.",
    ],
    sections: [
      {
        heading: "Checkliste für den Krankheitsfall",
        paragraphs: [
          "Lade dir bereits zu Semesterbeginn das offizielle Attest-Formular deiner Fakultät herunter. Im Ernstfall zählst du jede Stunde: Arzttermin am selben Tag wahrnehmen, Prüfungsamt per Portal/E-Mail sofort informieren und Original binnen 3 Werktagen nachreichen.",
        ],
      },
    ],
    relatedToolPath: "/vorlagen",
    relatedToolLabel: "Rechtssichere Vorlagen für Prüfungsamt-Anträge ansehen",
  },
  {
    slug: "nachteilsausgleich-studium-pruefung",
    term: "Nachteilsausgleich im Studium & bei Prüfungen",
    shortTitle: "Nachteilsausgleich",
    category: "Prüfungsordnung",
    metaTitle: "Nachteilsausgleich bei Prüfungen (Schreibzeitverlängerung & mehr) | KarriereBuch",
    metaDescription:
      "Wann steht Studierenden ein Nachteilsausgleich zu? Antrag, Schreibzeitverlängerung, eigener Prüfungsraum, chronische Krankheiten & Fristen.",
    definitionSummary:
      "Studierende mit Behinderung, chronischer Erkrankung, ADHS, Legasthenie oder Pflege-/Schwangerschaftsbelastungen haben einen gesetzlichen Anspruch auf Nachteilsausgleich. Ziel ist es, ungleiche Prüfungsbedingungen ohne Herabsetzung der fachlichen Anforderungen auszugleichen.",
    keyFacts: [
      "Typische Maßnahmen: 15–50 % Schreibzeitverlängerung, separater ruhiger Prüfungsraum, Pausen ohne Zeitabzug, Laptop-Nutzung oder modifizierte Abgabeformate.",
      "Der Nachteilsausgleich darf NICHT im Abschlusszeugnis oder Transcript of Records vermerkt werden.",
      "Der Antrag muss frühzeitig vor der Prüfungsphase (oft mindestens 4 bis 6 Wochen vor der Klausur) inklusive fachärztlichem Attest beim Prüfungsausschuss gestellt werden.",
      "Auch eine Fristverlängerung für die Bachelorarbeit oder Orientierungsprüfung ist als Nachteilsausgleich möglich.",
    ],
    sections: [
      {
        heading: "Chancengleichheit frühzeitig beantragen",
        paragraphs: [
          "Jede DACH-Hochschule unterhält eine Beauftragte oder ein Beratungsbüro für Studium mit Beeinträchtigung. Ein gemeinsames Vorgespräch sorgt dafür, dass der Antrag beim Prüfungsausschuss lückenlos durchgeht.",
        ],
      },
    ],
    relatedToolPath: "/vorlagen",
    relatedToolLabel: "Musterantrag für Prüfungsamt & Fristverlängerung",
  },
  {
    slug: "klausureinsicht-pruefungsanfechtung-widerspruch",
    term: "Klausureinsicht & Prüfungsanfechtung (Widerspruch)",
    shortTitle: "Klausureinsicht & Widerspruch",
    category: "Prüfungsordnung",
    metaTitle: "Klausureinsicht richtig nutzen & Widerspruch gegen Note | KarriereBuch",
    metaDescription:
      "Wie hole ich in der Klausureinsicht Punkte raus? Protokoll führen, Bewertungsfehler erkennen, Frist (1 Monat) und förmlicher Widerspruch.",
    definitionSummary:
      "Die Klausureinsicht ist dein verfassungsrechtliches Recht, die eigene korrigierte Klausur samt Musterlösung und Punktevergabe einzusehen. Ergeben sich Rechenfehler oder sachlich unvertretbare Korrekturen, kannst du formell Remonstration oder Widerspruch einlegen.",
    keyFacts: [
      "Immer teilnehmen — gerade bei knappen Ergebnissen (4,0 vs. 5,0) oder im Grenzbereich zur nächsten Notenstufe finden sich oft 1 bis 5 fehlende Teilpunkte.",
      "Zulässig sind typischerweise handschriftliche Notizen, bei manchen Unis (DSGVO-Auskunft) auch Scans/Fotos nach der offiziellen Regel.",
      "Argumentiere niemals emotional ('Ich brauche die 4,0 für BAföG'), sondern rein fachlich anhand der Musterlösung, von Folgefehlern und Additionsfehlern.",
      "Gegen einen offiziellen Prüfungsbescheid läuft meist eine einmonatige Widerspruchsfrist (Rechtsbehelfsbelehrung beachten!).",
    ],
    sections: [
      {
        heading: "Typische Fehlerquellen bei der Korrektur",
        paragraphs: [
          "Häufige Treffer bei Einsichten sind schlichte Rechenfehler beim Zusammenzählen der Teilaufgaben, übersehene Rückseiten von Klausurbögen sowie korrekt gedachte Alternativ-Lösungswege (z. B. anderer Beweis oder Algorithmus).",
        ],
      },
    ],
    relatedToolPath: "/vorlagen",
    relatedToolLabel: "Vorlage für Remonstration & Punkte-Überprüfung nutzen",
  },
  {
    slug: "haertefallantrag-vierter-pruefungsversuch",
    term: "Härtefallantrag (4. Prüfungsversuch retten)",
    shortTitle: "Härtefallantrag",
    category: "Prüfungsordnung",
    metaTitle: "Härtefallantrag im Studium: 4. Versuch richtig begründen | KarriereBuch",
    metaDescription:
      "Wann genehmigt der Prüfungsausschuss einen 4. Versuch per Härtefallantrag? Erfolgsfaktoren, Fortschrittsnachweis und typische Fehler.",
    definitionSummary:
      "Ein Härtefallantrag ermöglicht in eng begrenzten Ausnahmefällen einen weiteren (meist 4.) Prüfungsversuch, um eine Zwangsexmatrikulation nach dem letzten regulären Versuch abzuwenden — sofern persönliche Ausnahmeumstände und eine positive Abschlussprognose vorliegen.",
    keyFacts: [
      "Erfolgsentscheidend sind zwei Säulen: (1) unverschuldete außergewöhnliche Belastung (z. B. schwere Krankheit, Todesfall nahestehender Person) und (2) weit fortgeschrittenes Studium (oft ≥ 120–150 ECTS bestanden).",
      "Muss nach Erhalt des ENB-Bescheids fristgerecht (meist innerhalb von 2–4 Wochen) beim Prüfungsausschuss gestellt werden.",
      "Alle Behauptungen müssen lückenlos mit Attesten, Sterbeurkunden, psychologischen Gutachten oder Nachweisen belegt werden.",
      "Wichtig: Nicht jede Prüfungsordnung kennt einen allgemeinen Härtefall für Zweit-/Drittversuche — Fachschaft oder AStA-Rechtsberatung sofort einschalten.",
    ],
    sections: [
      {
        heading: "Studienprognose glaubhaft belegen",
        paragraphs: [
          "Je mehr ECTS bereits sauber erbracht wurden (z. B. 165 von 180 ECTS bis auf eine einzige offene Klausur), desto höher die Bereitschaft vieler Ausschüsse, über einen letztmaligen Versuch zu entscheiden.",
        ],
      },
    ],
    relatedToolPath: "/vorlagen",
    relatedToolLabel: "Formulierungs-Vorlage für Härtefallantrag ansehen",
  },
  {
    slug: "streichresultat-schlechteste-note-streichen",
    term: "Streichresultat / Notenstreichung in der PO",
    shortTitle: "Streichresultat",
    category: "Prüfungsordnung",
    metaTitle: "Streichresultat im Studium: Schlechteste Note streichen | KarriereBuch",
    metaDescription:
      "Wie funktionieren Streichresultate in deutschen Bachelor- und Master-Prüfungsordnungen? Typische ECTS-Kontingente und Auswirkungen auf die Gesamtnote.",
    definitionSummary:
      "Viele moderne Prüfungsordnungen gewähren ein Notenstreichungs-Kontingent (Streichresultat): Bestandene Prüfungen im Umfang von z. B. 10 bis 30 ECTS bleiben bei der Berechnung der Abschlussnote unberücksichtigt oder gehen nur unbenotet ein.",
    keyFacts: [
      "Typischer Umfang in Deutschland: 12 bis 30 ECTS im Bachelor (z. B. das schwächste Wahlpflichtmodul oder zwei Grundlagen-Klausuren).",
      "Meist müssen die Module dennoch bestanden sein (mindestens Note 4,0) — durchgefallene Versuche werden dadurch nicht geheilt.",
      "Einige Hochschulen (z. B. RWTH, KIT, TU Berlin) streichen bestimmte schwache Module automatisch über den besten Algorithmus, andere fordern einen expliziten Antrag vor Zeugnisausstellung.",
      "Ausgeschlossen vom Streichresultat sind in aller Regel die Bachelor-/Masterarbeit sowie bestimmte benotete Kernpflichtmodule.",
    ],
    sections: [
      {
        heading: "Effekt auf den Schnitt vorher durchrechnen",
        paragraphs: [
          "Ein einzelner Ausrutscher mit 3,7 bei 9 ECTS kann die Endnote um 0,1 bis 0,2 Notenstufen verschlechtern — genau hier entfaltet eine gezielte Notenstreichung enorme Wirkung auf den Master-NC.",
        ],
      },
    ],
    relatedToolPath: "/abschlussnoten-rechner",
    relatedToolLabel: "Effekt eines Streichresultats im Notenrechner simulieren",
  },
  {
    slug: "bestehensquote-bestehensgrenze-gleitklausel",
    term: "Bestehensgrenze & Gleitklausel bei Klausuren",
    shortTitle: "Bestehensgrenze & Gleitklausel",
    category: "Prüfungsordnung",
    metaTitle: "Bestehensgrenze (50 % vs. Gleitklausel) in Hochschulklausuren | KarriereBuch",
    metaDescription:
      "Wann gilt in der Uni die 50%-Bestehensgrenze und wie schützt die Gleitklausel (z. B. 22 % unter Schnitt) vor unfairen Siebklausuren?",
    definitionSummary:
      "Die Bestehensgrenze legt fest, ab welcher Mindestpunktzahl eine Prüfung mit 'ausreichend (4,0)' bestanden ist. Häufig gilt eine fixe 50%-Grenze, doch viele Hochschul-Rahmenordnungen enthalten ergänzend eine relative Gleitklausel.",
    keyFacts: [
      "Standardgrenze in technischen und wirtschaftswissenschaftlichen Studiengängen liegt häufig bei 50 % der Maximalpunktzahl (in Jura teils ab 4/18 Punkten).",
      "Gleitklausel (z. B. bei Staatsexamina oder einzelnen Uni-Satzungen): Die Grenze sinkt auf einen Prozentsatz unter dem Durchschnitt aller Teilnehmenden (z. B. Schnitt minus 22 %), falls die Klausur extrem schwer ausfiel.",
      "Im Nachhinein wird die Bestehensgrenze durch Korrektoren manchmal herab-, aber rechtlich niemals über die angekündigte 50%-Marke heraufgesetzt.",
      "Einzelne Lehrende kündigen vorab gestaffelte Bestehensgrenzen oder Bonuspunkt-Anrechnungen von max. 0,3/0,4 Notenstufen an.",
    ],
    sections: [
      {
        heading: "Warum 'Durchfallquoten' oft schwanken",
        paragraphs: [
          "Hohe Durchfallquoten (40–65 %) in Erstsemester-Siebklausuren spiegeln oft weniger die reine Schwierigkeit, sondern eine Unterschätzung der unverschulten Klausurvorbereitung ohne permanente Anwesenheitskontrolle wider.",
        ],
      },
    ],
    relatedToolPath: "/studiengaenge",
    relatedToolLabel: "Typische Siebfächer & Engpassmodule nach Studiengang prüfen",
  },
  {
    slug: "exmatrikulation-fachwechsel-sperre-verwandte-faecher",
    term: "Fachsperre & Exmatrikulation für verwandte Fächer",
    shortTitle: "Fachsperre nach ENB",
    category: "Prüfungsordnung",
    metaTitle: "Fachsperre nach Exmatrikulation: Was gilt als 'verwandtes Fach'? | KarriereBuch",
    metaDescription:
      "Wann greift die Sperre für verwandte Studiengänge nach endgültigem Nichtbestehen? Vergleich B.Sc. Informatik, Wirtschaftsinformatik, Data Science & FH.",
    definitionSummary:
      "Wer endgültig durch ein Pflichtmodul gefallen ist, erhält nicht nur für exakt diesen Studiengang, sondern oft auch für 'verwandte Studiengänge' mit wesentlicher inhaltlicher Überschneidung (z. B. Informatik <-> Technische Informatik oder BWL <-> Wirtschaftswissenschaften) keine Zulassung mehr.",
    keyFacts: [
      "Prüfungsämter bewerten die Verwandtschaft oft ab ca. 50–60 % identischer Pflichtmodule im Grundstudium.",
      "Zwischen Uni-B.Sc. Informatik und Wirtschaftsinformatik bzw. Medieninformatik gibt es je nach Hochschule teils Spielräume, wenn das durchgefallene Theorie-Modul kein Pflichtfach im Zielstudiengang ist.",
      "Vor einer Bewerbung nach ENB unbedingt beim Ziel-Prüfungsamt schriftlich eine Unbedenklichkeitsbescheinigung / Vorabprüfung einholen.",
      "Wer sich RECHTZEITIG vor dem finalen Nichtbestehen exmatrikuliert und wechselt, vermeidet jede Sperre!",
    ],
    sections: [
      {
        heading: "Unbedenklichkeitsbescheinigung beim Hochschulwechsel",
        paragraphs: [
          "Jede deutsche Hochschule verlangt bei der Einschreibung ins höhere Fachsemester oder bei Vorstudienzeiten eine Erklärung bzw. Bescheinigung, dass im angestrebten Fach kein Prüfungsanspruch endgültig verloren wurde.",
        ],
      },
    ],
    relatedToolPath: "/vergleich",
    relatedToolLabel: "Alternativen & verwandte Curricula im Vergleich prüfen",
  },
  {
    slug: "plagiatspruefung-wissenschaftliches-fehlverhalten",
    term: "Plagiatsprüfung & Eigenständigkeitserklärung",
    shortTitle: "Plagiat & KI-Regeln",
    category: "Prüfungsordnung",
    metaTitle: "Plagiatsprüfung & KI-Nutzung in Seminar- & Bachelorarbeiten | KarriereBuch",
    metaDescription:
      "Was gilt bei Seminar-, Bachelor- und Masterarbeiten als Plagiat oder unzulässige KI-Nutzung? Konsequenzen von Note 5,0 bis Exmatrikulation.",
    definitionSummary:
      "Bei jeder Hausarbeit, Seminararbeit oder Abschlussarbeit versichern Studierende mittels Eigenständigkeitserklärung, alle fremden Gedanken, Zitate und zugelassenen Hilfsmittel (inklusive KI-Tools nach Lehrstuhl-Vorgabe) vollständig gekennzeichnet zu haben.",
    keyFacts: [
      "Automatisierte Software (z. B. Turnitin, PlagScan) vergleicht eingereichte PDFs mit Webquellen, Publikationen und früheren Abgaben.",
      "Bereits unmarkiertes Paraphrasieren ('Bauernopfer-Plagiat') ohne saubere Quellenangabe im Text gilt als Täuschungsversuch.",
      "KI-Tools (ChatGPT, Claude, DeepL): Viele Hochschulen erlauben sie als Schreibhilfe/Korrektur bei transparenter Dokumentation im Anhang, verbieten aber ungeprüfte Textgenerierung.",
      "Rechtsfolge eines nachgewiesenen Täuschungsversuchs: Bewertung mit 5,0, im Wiederholungs- oder schweren Fall sofortiger Ausschluss vom Studium.",
    ],
    sections: [
      {
        heading: "Saubere Dokumentation schützt vor Vorwürfen",
        paragraphs: [
          "Erfrage zu Beginn der Bearbeitungszeit direkt beim betreuenden Lehrstuhl das aktuelle Merkblatt zu Literaturverwaltung (BibTeX/Zotero) und zulässigen KI-Hilfsmitteln.",
        ],
      },
    ],
    relatedToolPath: "/vorlagen",
    relatedToolLabel: "Thesis-Checkliste & Eigenständigkeits-Muster ansehen",
  },
  {
    slug: "kolloquium-disputation-verteidigung-thesis",
    term: "Kolloquium / Verteidigung der Abschlussarbeit",
    shortTitle: "Kolloquium / Thesis",
    category: "Prüfungsordnung",
    metaTitle: "Kolloquium & Verteidigung (Bachelor- & Masterarbeit) Tipps | KarriereBuch",
    metaDescription:
      "Wie läuft das Abschluss-Kolloquium ab? ECTS-Gewichtung, Dauer (20–45 Min.), typische Fragen der Gutachter und Notenanteil.",
    definitionSummary:
      "Das Kolloquium (an manchen Hochschulen Disputation oder Verteidigung genannt) ist die abschließende mündliche Prüfung zur Bachelor- oder Masterarbeit. Es verbindet einen Kurzvortrag über die Ergebnisse mit einer fachlichen Fragerunde der Erst- und Zweitgutachter.",
    keyFacts: [
      "Typischer Umfang: 15 bis 25 Minuten Präsentation + 15 bis 30 Minuten Diskussion/Verteidigung.",
      "Gewichtung: Je nach PO zählt das Kolloquium mit 2 bis 5 eigenen ECTS oder zu 20–25 % in die Gesamtnote der Abschlussarbeit.",
      "Geprüft werden sowohl das tiefere Verständnis der eigenen Methodik/Limitationen als auch Bezüge zu verwandten Grundmodulen.",
      "Bestehensvoraussetzung: Schriftliche Arbeit UND Kolloquium müssen meist unabhängig voneinander mit mindestens 4,0 bestanden sein.",
    ],
    sections: [
      {
        heading: "Worauf Gutachter in der Verteidigung achten",
        paragraphs: [
          "Präsentiere nicht jede Codezeile oder Tabelle einzeln, sondern fokussiere Problemstellung, Forschungsfrage, gewählte Methodik, Hauptergebnisse und ehrliche kritische Würdigung ('Limitations & Future Work').",
        ],
      },
    ],
    relatedToolPath: "/abschlussnoten-rechner",
    relatedToolLabel: "Thesis + Kolloquium im Abschlussnoten-Rechner gewichten",
  },

  // =========================================================================
  // BOLOGNA & ECTS (12)
  // =========================================================================
  {
    slug: "ects-leistungspunkte-workload-berechnung",
    term: "ECTS-Leistungspunkte (Workload & 30-Stunden-Regel)",
    shortTitle: "ECTS & Workload",
    category: "Bologna & ECTS",
    metaTitle: "ECTS-Punkte einfach erklärt: Wie viel Stunden sind 1 ECTS? | KarriereBuch",
    metaDescription:
      "Was bedeuten ECTS-Credits im Bologna-System? Berechnung von Präsenzzeit, Selbststudium, Vollzeitstudium (30 ECTS/Semester) und realer Wochenarbeitszeit.",
    definitionSummary:
      "ECTS (European Credit Transfer and Accumulation System) misst den gesamten zeitlichen Arbeitsaufwand (Workload) eines Moduls — nicht die Schwierigkeit und nicht die bloßen Präsenzstunden im Hörsaal. Ein ECTS-Punkt entspricht im europäischen Durchschnitt 25 bis 30 Arbeitsstunden.",
    keyFacts: [
      "In Deutschland gilt meist 1 ECTS = 30 Zeitstunden (in Österreich exakt 25 Zeitstunden laut Universitätsgesetz).",
      "Regelpensum pro Semester: 30 ECTS = ca. 750 bis 900 Stunden Workload pro Halbjahr (ca. 35–42 Wochenstunden in Vollzeit).",
      "Ein 6-ECTS-Modul (180 h) umfasst z. B. 60 h Vorlesung/Übung + 120 h Übungsblätter, Literatur & Klausurvorbereitung.",
      "ECTS sagen nichts über die Note aus — sie werden nur vollständig bei Bestehen (≥ 4,0) gutgeschrieben.",
    ],
    sections: [
      {
        heading: "Warum Vorlesungsstunden nur die halbe Miete sind",
        paragraphs: [
          "Wer seinen Stundenplan rein nach SWS (Vorlesung + Übung = vielleicht 18–20 Stunden pro Woche) beurteilt, unterschätzt die 60–70 % eingeplante Selbststudienzeit für Übungszettel und Klausurphase.",
        ],
      },
    ],
    relatedToolPath: "/",
    relatedToolLabel: "Reale ECTS-Balance pro Semester interaktiv planen",
  },
  {
    slug: "bologna-stufen-bachelor-master-promotion",
    term: "Bologna-System: Bachelor, Master & Promotion",
    shortTitle: "Bologna-Stufenmodell",
    category: "Bologna & ECTS",
    metaTitle: "Bologna-System erklärt: 1., 2. & 3. Zyklus (Bachelor bis PhD) | KarriereBuch",
    metaDescription:
      "Wie ist das dreistufige Bologna-System (Bachelor 180–240 ECTS, Master 60–120 ECTS, Doktorat) im DACH-Raum aufgebaut?",
    definitionSummary:
      "Die Bologna-Reform vereinheitlichte Hochschulabschlüsse in Europa in drei aufeinander aufbauende Zyklen: Erster Zyklus (Bachelor, 180–240 ECTS), Zweiter Zyklus (Master, 60–120 ECTS) und Dritter Zyklus (Promotion / Doktorat).",
    keyFacts: [
      "1. Zyklus (Bachelor): Beruflich qualifizierender Erstabschluss (Deutschland/Schweiz/Österreich meist 6 Semester = 180 ECTS an Unis oder 7 Semester = 210 ECTS an FHs).",
      "2. Zyklus (Master): Wissenschaftliche oder anwendungsorientierte Vertiefung (meist 4 Semester = 120 ECTS oder 3 Semester = 90 ECTS).",
      "Bachelor + Master ergeben für den vollen Bologna-Abschluss in der Regel 300 ECTS.",
      "Staatsexamen (Medizin, Rechtswissenschaft, Pharmazie, Lehramt z. T.) laufen weiterhin parallel außerhalb des Bachelor-/Master-Schemas.",
    ],
    sections: [
      {
        heading: "Vorteile der Modularisierung über Landesgrenzen hinweg",
        paragraphs: [
          "Dank einheitlicher ECTS-Struktur lassen sich Studienphasen flexibel zwischen Deutschland, Österreich, der Schweiz und 45+ europäischen Partnerstaaten kombinieren.",
        ],
      },
    ],
    relatedToolPath: "/master-check",
    relatedToolLabel: "Bachelor + Master im 300-ECTS-Simulator prüfen",
  },
  {
    slug: "diploma-supplement-transcript-of-records",
    term: "Diploma Supplement & Transcript of Records (ToR)",
    shortTitle: "Diploma Supplement & ToR",
    category: "Bologna & ECTS",
    metaTitle: "Diploma Supplement vs. Transcript of Records erklärt | KarriereBuch",
    metaDescription:
      "Wofür braucht man Transcript of Records (ToR) und Diploma Supplement bei Masterbewerbung, Auslandsstudium oder Jobeinstieg?",
    definitionSummary:
      "Das Transcript of Records (Notenspiegel / Leistungsübersicht) dokumentiert fortlaufend alle absolvierten Module mit ECTS und Einzelnoten. Das Diploma Supplement ist die standardisierte, meist englischsprachige Anlage zum Abschlusszeugnis zur Einordnung im internationalen Bildungssystem.",
    keyFacts: [
      "Das Transcript of Records (ToR) ist während des laufenden Studiums das wichtigste Dokument für Masterbewerbungen (oft mit mindestens 120–150 erreichten ECTS), Praktika und Stipendien.",
      "Achte beim Download aus dem Prüfungsportal auf den Verifizierungs-QR-Code bzw. das Siegel des Prüfungsamts.",
      "Das Diploma Supplement erklärt ausländischen Arbeitgebern und Unis das lokale Notensystem, das Abschlussprofil und enthält meist eine relative ECTS-Einstufung.",
    ],
    sections: [
      {
        heading: "Unterschied bei vorläufiger Masterbewerbung",
        paragraphs: [
          "Da das finale Bachelorzeugnis oft erst Monate nach der letzten Prüfung vorliegt, bewerben sich die meisten Studierenden mit einem aktuellen Transcript of Records bis zum Stichtag und reichen das Zeugnis fristgerecht nach Immatrikulation nach.",
        ],
      },
    ],
    relatedToolPath: "/master-check",
    relatedToolLabel: "Voraussetzungen anhand deines ToR im Master-Check prüfen",
  },
  {
    slug: "ects-grading-table-relative-note",
    term: "ECTS Grading Table (Relative Note / Prozentrang)",
    shortTitle: "ECTS Grading Table",
    category: "Bologna & ECTS",
    metaTitle: "ECTS Grading Table & Prozentrang: Wie fair ist deine Note? | KarriereBuch",
    metaDescription:
      "Was zeigt die ECTS-Einstufungstabelle im Zeugnis? Vergleich von 'sehr gut' in verschiedenen Fächern mittels Prozentrang (Top 10 % / A–E).",
    definitionSummary:
      "Weil eine 1,7 in manchen Studiengängen überdurchschnittlich und in anderen (Noteninflation) nur Mittelfeld ist, weist die ECTS Grading Table statistisch aus, wie viel Prozent der Absolventen der letzten Jahrgänge besser oder schlechter abgeschlossen haben.",
    keyFacts: [
      "Einstufung nach dem prozentualen Ranking des Abschlussjahrgangs (früher ECTS-Noten A–E, heute als prozentuale Verteilungstabelle dargestellt).",
      "Beispiel: Zählt man zu den besten 10 % der Referenzkohorte (Grad A-Äquivalent), belegt dies Top-Leistung auch bei strengem Prüfungsniveau wie an TU9 oder ETH.",
      "Viele Top-Masterstudiengänge (z. B. HSG, Mannheim, internationale Business Schools) nutzen den Prozentrang zur Objektivierung zwischen Hochschulen.",
    ],
    sections: [
      {
        heading: "Schutz gegen harte Bewertungskulturen",
        paragraphs: [
          "Wer etwa im Maschinenbau oder an der ETH Zürich mit einer 2,1 zu den Top 15 % gehört, belegt über die ECTS Grading Table gegenüber Personalern und Auswahlkommissionen eindeutig seine Spitzenleistung.",
        ],
      },
    ],
    relatedToolPath: "/abschlussnoten-rechner",
    relatedToolLabel: "Aktuelle Durchschnittsnote im Abschlussnoten-Rechner prüfen",
  },
  {
    slug: "bayerische-formel-notenumrechnung-ausland",
    term: "Bayerische Formel (Auslandsnoten umrechnen)",
    shortTitle: "Bayerische Formel",
    category: "Bologna & ECTS",
    metaTitle: "Bayerische Formel: Auslandsnoten in deutsches System umrechnen | KarriereBuch",
    metaDescription:
      "Wie funktioniert die offizielle Bayerische Formel (Modifizierte Bayerische Formel) der KMK zur Umrechnung von US-, UK-, AT- und CH-Noten?",
    definitionSummary:
      "Die Modifizierte Bayerische Formel ist das von der Kultusministerkonferenz (KMK) festgelegte Standardverfahren, um ausländische Abschlussnoten (z. B. US-GPA, UK Honours, Schweizer 6er-Skala oder österreichische Noten) einheitlich auf das deutsche System (1,0–4,0) umzurechnen.",
    keyFacts: [
      "Formel: Note = 1 + 3 × ((N_max − N_d) / (N_max − N_min)). N_max = bestmögliche Note, N_min = kleinste Bestehensnote, N_d = deine Note.",
      "Beispiel Schweiz (Bestnote 6,0, Bestehensnote 4,0): Eine Schweizer 5,0 ergibt 1 + 3 × ((6,0 − 5,0) / (6,0 − 4,0)) = 1 + 1,5 = 2,5 im deutschen System.",
      "Beispiel USA (4,0-Skala, Bestehensnote oft 2,0 C für Graduate/Master): Ein GPA von 3,5 wird zu 1 + 3 × (0,5 / 2,0) = 1,75.",
      "uni-assist und deutsche Zulassungsbüros wenden genau diese Formel bei Masterbewerbungen mit Auslandsabschluss an.",
    ],
    sections: [
      {
        heading: "Besonderheit bei Österreich (1 bis 5)",
        paragraphs: [
          "Da Österreich (1 = Sehr gut, 4 = Genügend, 5 = Nicht genügend) dieselbe Bestehensgrenze und Ausrichtung von 1 nach 4 verwendet, lassen sich österreichische Einzel- und Durchschnittsnoten faktisch 1:1 in deutsche Noten übertragen.",
        ],
      },
    ],
    relatedToolPath: "/abschlussnoten-rechner",
    relatedToolLabel: "DACH-Noten (DE / AT / CH) direkt im Notenrechner umrechnen",
  },
  {
    slug: "anrechnung-anerkennung-pruefungsleistungen-lissabon",
    term: "Anerkennung von Prüfungsleistungen (Lissabon-Konvention)",
    shortTitle: "Modulanerkennung",
    category: "Bologna & ECTS",
    metaTitle: "Modulanerkennung nach Hochschulwechsel & Ausland (Lissabon-Konvention) | KarriereBuch",
    metaDescription:
      "Wann müssen Universitäten Module aus dem Ausland oder nach einem Uniwechsel anerkennen? Beweislastumkehr und 'wesentlicher Unterschied'.",
    definitionSummary:
      "Nach der Lissabon-Konvention und den Landeshochschulgesetzen müssen im In- oder Ausland erbrachte Hochschulleistungen anerkannt werden, sofern kein 'wesentlicher Unterschied' hinsichtlich der erworbenen Kompetenzen nachgewiesen werden kann.",
    keyFacts: [
      "Wichtig: Entscheidend ist nicht die 100-%ige Titelgleichheit, sondern die Vergleichbarkeit der Lernergebnisse (Learning Outcomes) und des Niveaus.",
      "Beweislastumkehr: Lehnt ein Prüfungsausschuss die Anerkennung ab, muss ER schriftlich darlegen, worin der wesentliche Unterschied besteht.",
      "Anträge müssen meist unmittelbar nach Immatrikulation (oder nach Rückkehr aus dem Auslandssemester) gestellt werden.",
      "Fehlversuche aus einem früheren Studium in demselben Modul werden beim Hochschulwechsel innerhalb Deutschlands oft auf das Versuchskonto angerechnet!",
    ],
    sections: [
      {
        heading: "Sauber vorbereitete Antragsunterlagen",
        paragraphs: [
          "Füge jedem Anerkennungsantrag neben dem Leistungsnachweis unbedingt die vollständige Modulbeschreibung (Lernziele, ECTS, Workload, Literatur) der Herkunftshochschule bei.",
        ],
      },
    ],
    relatedToolPath: "/vorlagen",
    relatedToolLabel: "Anerkennungs-Antrag & Formulierungs-Checkliste aufrufen",
  },
  {
    slug: "learning-agreement-erasmus-auslandssemester",
    term: "Learning Agreement (Erasmus+ & Auslandssemester)",
    shortTitle: "Learning Agreement",
    category: "Bologna & ECTS",
    metaTitle: "Learning Agreement für Erasmus+: Schritt-für-Schritt-Erklärung | KarriereBuch",
    metaDescription:
      "Was gehört ins Digital Learning Agreement (OLA)? Pflicht-ECTS bei Erasmus, Kurswahl vorab genehmigen lassen und Änderungen vor Ort.",
    definitionSummary:
      "Das Online Learning Agreement (OLA) ist die rechtsverbindliche Vereinbarung zwischen dir, deiner Heimatuniversität und der Gasthochschule im Ausland. Es legt vorab genau fest, welche Auslands-Kurse nach Rückkehr als Pflicht- oder Wahlpflichtmodule anerkannt werden.",
    keyFacts: [
      "Muss vor Abreise (Section 'Before the Mobility') von allen drei Parteien digital signiert sein — sonst erfolgt oft keine Auszahlung des Erasmus-Stipendiums.",
      "Für die volle Förderung verlangen viele Hochschulen, dass im Auslandssemester ca. 15–20 (bzw. 30) ECTS belegt und auch bestanden werden.",
      "Werden Kurse vor Ort verschoben oder entfallen sie, lässt sich das Agreement binnen der ersten 4 Wochen über 'During the Mobility' anpassen.",
      "Wähle vorab möglichst Wahlpflichtmodule oder freie Ergänzungsbereiche, da harte Grundlagen-Pflichtmodule seltener 1:1 passen.",
    ],
    sections: [
      {
        heading: "Ohne Urlaubssemester vs. mit Urlaubssemester ins Ausland",
        paragraphs: [
          "Mit genehmigtem Urlaubssemester im Ausland zählst du kein weiteres Fachsemester — kannst aber vielerorts trotzdem im Ausland erworbene ECTS später regulär anerkennen lassen. Prüfe die spezifische Regelung deiner Hochschule vorab.",
        ],
      },
    ],
    relatedToolPath: "/",
    relatedToolLabel: "Auslandssemester-Puffer im Studienplaner markieren",
  },
  {
    slug: "schweizer-notensystem-6er-skala-umrechnung",
    term: "Schweizer Notensystem (6,0 bis 1,0) & Umrechnung",
    shortTitle: "Schweizer Noten (6–1)",
    category: "Bologna & ECTS",
    metaTitle: "Schweizer Notensystem an ETH, HSG & Uni Zürich erklärt | KarriereBuch",
    metaDescription:
      "Wie funktioniert die Schweizer Notenskala von 6,0 (Bestnote) bis 1,0? Bestehensnote 4,0, Viertel-/Halbnoten und Umrechnung in deutsche Noten.",
    definitionSummary:
      "Anders als in Deutschland und Österreich steht in der Schweiz die höhere Zahl für die bessere Leistung: 6,0 ist die Bestnote, 4,0 die unterste Bestehensnote und alles unter 4,0 gilt als ungenügend.",
    keyFacts: [
      "6,0 = hervorragend / sehr gut, 5,5 = sehr gut bis gut, 5,0 = gut, 4,5 = befriedigend, 4,0 = ausreichend (bestanden).",
      "Zwischenschritte werden je nach Universität in Viertel- (4,25; 4,75) oder Zehntelnoten vergeben.",
      "Eine Schweizer Note von 5,0 entspricht nach KMK-Formel ungefähr einer deutschen 2,5 (und 5,5 ≈ 1,75).",
      "Viele deutsche Personaler kennen die umgekehrte Skala nicht sofort — auf deutschen Bewerbungen lohnt sich ein kurzer Hinweis '(CH 6,0–4,0 ≈ DE 2,0)'!",
    ],
    sections: [
      {
        heading: "Schnellformel im Kopf",
        paragraphs: [
          "Als Faustregel zur Orientierung gilt: DE-Note ≈ 1 + 1,5 × (6 − CH-Note). Wer in der Schweiz eine 5,25 erreicht, landet im deutschen Notenraum bei starken 2,1.",
        ],
      },
    ],
    relatedToolPath: "/abschlussnoten-rechner",
    relatedToolLabel: "Schweizer Note sofort ins DACH-System umrechnen",
  },
  {
    slug: "oesterreichisches-notensystem-1-bis-5-universitaet",
    term: "Österreichisches Notensystem (1 = Sehr gut bis 5 = Nicht genügend)",
    shortTitle: "Österreich Notensystem",
    category: "Bologna & ECTS",
    metaTitle: "Notensystem Universität Österreich (TU Wien, WU Wien, Uni Wien) | KarriereBuch",
    metaDescription:
      "Die 5 Notenstufen an österreichischen Hochschulen, Vergleich zu deutschen Komma-Noten und Umrechnung bei Masterbewerbungen.",
    definitionSummary:
      "An österreichischen Universitäten (z. B. TU Wien, WU Wien, Universität Wien, ETH-Nachbar Uni Innsbruck) wird nach dem Universitätsgesetz (UG) ausschließlich in fünf ganzen Notenstufen von 1 (Sehr gut) bis 5 (Nicht genügend) benotet.",
    keyFacts: [
      "1 = Sehr gut (hervorragend), 2 = Gut, 3 = Befriedigend, 4 = Genügend (bestanden), 5 = Nicht genügend (durchgefallen).",
      "Für den Gesamtschnitt werden die ganzzahligen Einzelnoten nach ECTS-Credits gewichtet — daher entsteht im Abschlusszeugnis dennoch ein präziser Dezimalschnitt (z. B. 1,64).",
      "Aufnahme in eine Prüfung nach negativem Ergebnis (5): Nach dem UG stehen für eine Lehrveranstaltung grundsätzlich 4 Antritte (Erstantritt + 3 Wiederholungen) zu.",
      "Bei der 4. Wiederholung ist der letzte Antritt an vielen Fakultäten zwingend als kommissionelle Prüfung abzulegen.",
    ],
    sections: [
      {
        heading: "Wichtig für DACH-Bewerbungen: Einzelnoten ohne Zwischenstufen",
        paragraphs: [
          "Weil einzelne Klausuren nur als 1, 2, 3 oder 4 bewertet werden, streut ein österreichisches Zeugnis manchmal stärker zwischen 1 und 2 — erst über 180 ECTS mittelt sich das Ergebnis exakt aus.",
        ],
      },
    ],
    relatedToolPath: "/abschlussnoten-rechner",
    relatedToolLabel: "ECTS-gewichteten Schnitt auf AT-Skala berechnen",
  },
  {
    slug: "180-vs-210-ects-bachelor-unterschied",
    term: "180 vs. 210 ECTS Bachelor (Universität vs. FH/HAW)",
    shortTitle: "180 vs. 210 ECTS",
    category: "Bologna & ECTS",
    metaTitle: "180 ECTS oder 210 ECTS Bachelor – Was ist besser für den Master? | KarriereBuch",
    metaDescription:
      "Vor- und Nachteile von 6-semestrigen (180 ECTS) und 7-semestrigen (210 ECTS) Bachelorstudiengängen beim Berufseinstieg und Masterwechsel.",
    definitionSummary:
      "Während klassische Universitäts-Bachelor im DACH-Raum fast durchgängig 6 Semester (180 ECTS) umfassen, planen viele Hochschulen für angewandte Wissenschaften (FH/HAW) 7 Semester (210 ECTS) — inklusive eines vollen 30-ECTS-Praxissemesters.",
    keyFacts: [
      "180 ECTS (6 Semester): Schnellerer Einstieg in einen 4-semestrigen 120-ECTS-Master (gesamt 300 ECTS in 10 Semestern).",
      "210 ECTS (7 Semester): Tiefere Praxiserfahrung durch 20- bis 26-wöchiges Pflichtpraktikum im Unternehmen — ideal für direkten Jobeinstieg oder 90-ECTS-Master (210 + 90 = 300 ECTS).",
      "Beim Wechsel von einer 210-ECTS-FH an eine 120-ECTS-Universität prüfen Ausschüsse oft fehlende theoretische Grundlagen (bis zu 30 ECTS Auflagen).",
      "Einige 120-ECTS-Master erlauben umgekehrt eine pauschale Anerkennung von 30 ECTS aus dem 210er-Bachelor.",
    ],
    sections: [
      {
        heading: "Strategie für FH-Absolvent*innen und Uni-Wechsler",
        paragraphs: [
          "Prüfe bereits im 5. Semester, ob dein gewünschter Ziel-Master 90 oder 120 ECTS verlangt und welche Mindestquoten für Mathematik und theoretische Informatik gelten.",
        ],
      },
    ],
    relatedToolPath: "/master-check",
    relatedToolLabel: "180 vs. 210 ECTS direkt im Master-Check simulieren",
  },
  {
    slug: "eignungsverfahren-master-punkte-auflagen",
    term: "Eignungsverfahren & Master-Auflagen im Detail",
    shortTitle: "Eignungsverfahren",
    category: "Bologna & ECTS",
    metaTitle: "Master-Eignungsverfahren (TUM, RWTH, LMU): Punkte & Auflagen | KarriereBuch",
    metaDescription:
      "Wie funktioniert ein Master-Eignungsfeststellungsverfahren? Punkteskalen für Bachelornote, Curriculumsabgleich, Essay, Eignungstest & Auflagen-Grenzen.",
    definitionSummary:
      "Viele deutsche Spitzenhochschulen verzichten im Master auf einen simplen NC und prüfen Bewerbende über ein mehrstufiges Eignungsfeststellungsverfahren (EFV). Dabei werden Fachinhalte des Bachelors, Bachelornote und Zusatzqualifikationen nach einer festen Satzung bepunktet.",
    keyFacts: [
      "Stufe 1 (Punktevergabe): Curriculums-Mapping (oft 40–60 Punkte) + Bachelornote (oft 20–40 Punkte) + Motivationsschreiben/GMAT/Essay.",
      "Ab einer hohen Gesamtpunktzahl folgt die Direktzulassung; im Mittelfeld entscheidet ein Auswahlgespräch oder schriftlicher Test.",
      "Unterscheiden sich wenige Pflichtinhalte von der Heimat-Uni, kann eine Zulassung 'unter Auflagen' (meist max. 18–30 ECTS im ersten Jahr nachzuholen) erfolgen.",
      "Wichtig: Bei zu vielen fehlenden Basis-Modulen scheidet man vor der Punktevergabe aus — auch bei einer Bachelornote von 1,0!",
    ],
    sections: [
      {
        heading: "Wahlpflichtmodule rechtzeitig strategisch wählen",
        paragraphs: [
          "Wer einen Uni-Master anpeilt, sollte freie Wahlbereiche im 5. und 6. Semester gezielt mit fehlenden theoretischen Grundlagen (z. B. Theoretische Informatik, Ökonometrie, Höhere Mathematik) füllen.",
        ],
      },
    ],
    relatedToolPath: "/master-check",
    relatedToolLabel: "Auflagen-Risiko für Wunsch-Master jetzt testen",
  },
  {
    slug: "konsekutiver-vs-weiterbildender-master",
    term: "Konsekutiver vs. nicht-konsekutiver / weiterbildender Master",
    shortTitle: "Konsekutiver Master",
    category: "Bologna & ECTS",
    metaTitle: "Unterschied konsekutiver vs. nicht-konsekutiver Master (Gebühren) | KarriereBuch",
    metaDescription:
      "Wann gilt ein Master als konsekutiv? Unterschiede bei Studiengebühren, BAföG-Förderfähigkeit, Berufserfahrungspflicht und Quereinstieg.",
    definitionSummary:
      "Ein konsekutiver Master baut fachlich direkt auf einem vorangegangenen Bachelorstudiengang auf und ist an staatlichen deutschen Hochschulen in der Regel gebührenfrei (nur Semesterbeitrag). Nicht-konsekutive oder weiterbildende Master richten sich oft an Quereinsteiger oder Berufstätige.",
    keyFacts: [
      "Konsekutiver Master: Baut inhaltlich auf verwandtem Bachelor auf, verlangt KEINE Berufserfahrung und wird bei Erfüllung der Alters-/Regelgrenzen durch BAföG gefördert.",
      "Weiterbildender Master (z. B. MBA, Executive Master): Setzt zwingend mindestens 1–2 Jahre qualifizierte Berufserfahrung voraus und kostet häufig 5.000–35.000 € Studiengebühren.",
      "Nicht-konsekutiver Master (selten an staatlichen Unis, z. B. manche Management-Master für Ingenieure): Ermöglicht Fachwechsel auch ohne einschlägigen Bachelor.",
    ],
    sections: [
      {
        heading: "Finanzielle und rechtliche Weichenstellung",
        paragraphs: [
          "Für Bachelorabsolventen ohne längere Berufspraxis kommen faktisch fast ausschließlich konsekutive (bzw. spezialisierte geöffnete konsekutive) Masterprogramme infrage — sowohl kosten- als auch BAföG-technisch.",
        ],
      },
    ],
    relatedToolPath: "/studiengaenge",
    relatedToolLabel: "Alle konsekutiven Master im Verzeichnis filtern",
  },

  // =========================================================================
  // STUDIENPLANUNG (12)
  // =========================================================================
  {
    slug: "bafoeg-leistungsnachweis-4-semester-formblatt-5",
    term: "BAföG-Leistungsnachweis nach dem 4. Semester (Formblatt 5)",
    shortTitle: "BAföG Formblatt 5",
    category: "Studienplanung",
    metaTitle: "BAföG Formblatt 5 (Leistungsnachweis 4. Semester) meistern | KarriereBuch",
    metaDescription:
      "Wie viele ECTS braucht man für den BAföG-Leistungsnachweis nach dem 4. Semester? Fristen, Alternativen bei Corona-/Krankheits-Aufschub & Tipps.",
    definitionSummary:
      "Ab dem 5. Fachsemester erhalten BAföG-Empfänger nur dann weiterhin Förderung, wenn sie bis zum Ende des 4. Fachsemesters die bei geordnetem Studienverlauf üblichen Leistungen nachweisen (Formblatt 5 — meist ca. 80–100 ECTS, je nach Hochschulvorgabe).",
    keyFacts: [
      "Die konkrete Mindest-ECTS-Grenze nach dem 4. Semester legt nicht das BAföG-Amt pauschal fest, sondern jede Hochschule/Fakultät (häufig zwischen 75 und 100 ECTS, teils 90 ECTS).",
      "Das Formblatt 5 wird vom Prüfungsamt / BAföG-Beauftragten des Fachbereichs unterschrieben — nicht von dir selbst.",
      "Neu/Wichtig: Bei einmaligem Nichtbestehen des Leistungsnachweises kann im Rahmen der aktuellen Flexibilisierungsregelungen oft ein Flexibilitätssemester genutzt oder bei schwerwiegenden Gründen ein Aufschub beantragt werden.",
      "Achtung bei Studienfachwechsel: Ein später Fachwechsel nach dem 3./4. Semester gefährdet ohne 'wichtigen/unabweisbaren Grund' den weiteren BAföG-Anspruch.",
    ],
    sections: [
      {
        heading: "ECTS rechtzeitig in Semester 1 bis 4 einsammeln",
        paragraphs: [
          "Plane deinen Semesterplan bereits ab Semester 2 so, dass eventuelle geschobene Erstsemester-Prüfungen vor Beginn des 5. Fachsemesters ausgeglichen werden — so gerät das Formblatt 5 niemals in Gefahr.",
        ],
      },
    ],
    relatedToolPath: "/",
    relatedToolLabel: "ECTS bis Semester 4 im interaktiven Planer checken",
  },
  {
    slug: "bafoeg-foerderungshoechstdauer-verlaengerung",
    term: "BAföG-Förderungshöchstdauer & Verlängerungsgründe",
    shortTitle: "Förderungshöchstdauer",
    category: "Studienplanung",
    metaTitle: "BAföG-Förderungshöchstdauer überschritten: Verlängerung & Hilfe | KarriereBuch",
    metaDescription:
      "Wie lange zahlt das BAföG? Regelstudienzeit, Flexibilitätssemester, Verlängerung wegen Gremienarbeit/Krankheit und Hilfe zum Studienabschluss.",
    definitionSummary:
      "Die BAföG-Förderungshöchstdauer entspricht grundsätzlich der Regelstudienzeit deines Studiengangs (z. B. 6 Semester Bachelor = 36 Monate, 4 Semester Master = 24 Monate). Darüber hinaus gibt es unter strengen Voraussetzungen Verlängerungen und das Flexibilitätssemester.",
    keyFacts: [
      "Gesetzlich anerkannte Verlängerungsgründe (§ 15 Abs. 3 BAföG): Schwere Erkrankung, Schwangerschaft/Kindererziehung, Gremientätigkeit (AStA/Fachschaft/Senat), einmaliges Nichtbestehen der Abschlussprüfung.",
      "Ein einmaliges Flexibilitätssemester ohne Begründung ermöglicht seit der Reform 2024 die Verlängerung um ein Semester über die Höchstdauer hinaus.",
      "Greifen keine Verlängerungsgründe, steht bei unmittelbarer Abschlussnähe (z. B. Bachelorarbeit in den nächsten 12 Monaten) oft 'Hilfe zum Studienabschluss' als verzinsliches Staatsdarlehen zu.",
    ],
    sections: [
      {
        heading: "Antrag immer mindestens 2 Monate vor Ablauf stellen",
        paragraphs: [
          "Dokumentiere bereits während der Krise (Arztbesuche, Gremienbestätigungen, Prüfungsamt) alle Verzögerungsursachen schriftlich — eine rückwirkende Glaubhaftmachung zwei Jahre später scheitert häufig.",
        ],
      },
    ],
    relatedToolPath: "/vorlagen",
    relatedToolLabel: "Antrag auf Verlängerung / Prüfungsamt-Schreiben vorbreiten",
  },
  {
    slug: "urlaubssemester-vorteile-pruefungsanspruch",
    term: "Urlaubssemester (Beurlaubung, Fachsemester & Fristenstopp)",
    shortTitle: "Urlaubssemester",
    category: "Studienplanung",
    metaTitle: "Urlaubssemester im Studium: Wirkung auf Prüfungen & BAföG | KarriereBuch",
    metaDescription:
      "Wann darf man ein Urlaubssemester nehmen? Alles zu Fachsemester-Stopp, Praktikum, Auslandsstudium, Wiederholungsprüfungen & Kindergeld.",
    definitionSummary:
      "Während eines genehmigten Urlaubssemesters (Beurlaubung) bleibst du als Student*in eingeschrieben, deine Fachsemester-Uhr wird jedoch angehalten (kein Weiterzählen für Regelstudienzeit oder GOP-Fristen). Nötig ist stets ein anerkannter Beurlaubungsgrund.",
    keyFacts: [
      "Anerkannte Gründe: Freiwilliges Praktikum, Auslandsstudium, eigene Krankheit, Kinderbetreuung/Pflege oder Gremienarbeit.",
      "Vorteil: Urlaubssemester zählen als Hochschul-, aber NICHT als Fachsemester — Orientierungsfristen pausieren meist.",
      "Achtung Prüfungsrecht: Während eines Urlaubssemesters dürfen in vielen Bundesländern KEINE Erstablegungen neuer Prüfungen stattfinden (Wiederholungsprüfungen teils ausgenommen, je nach Landeshochschulgesetz!).",
      "Finanzen: Während eines Urlaubssemesters ruht in aller Regel der BAföG-Anspruch (und als Werkstudent*in entfallen teils die SV-Privilegien — prüfe deinen Arbeitsstatus!).",
    ],
    sections: [
      {
        heading: "Unterschied je nach Bundesland bei Wiederholungen",
        paragraphs: [
          "Während einige Länder wie Bayern Wiederholungsprüfungen im Urlaubssemester erlauben (oder teils verlangen!), schließen andere Bundesländer jegliche Prüfungsleistungen bei Beurlaubung aus. Vor Antragstellung immer Satzung checken.",
        ],
      },
    ],
    relatedToolPath: "/vorlagen",
    relatedToolLabel: "Antrags-Muster für Urlaubssemester & Fristpause ansehen",
  },
  {
    slug: "voraussetzungskette-engpassmodul-kritischer-pfad",
    term: "Voraussetzungsketten & Kritischer Pfad im Studium",
    shortTitle: "Voraussetzungskette",
    category: "Studienplanung",
    metaTitle: "Voraussetzungsketten & Engpassmodule rechtzeitig erkennen | KarriereBuch",
    metaDescription:
      "Warum ein einziges durchgefallenes Modul schnell 2 Semester Verzögerung kostet: Harte vs. empfohlene Voraussetzungen und Engpass-Planung.",
    definitionSummary:
      "Eine Voraussetzungskette entsteht, wenn Modul B das formelle Bestehen (oder die Anmeldung) von Modul A verlangt und auf B wiederum ein Labor oder die Bachelorarbeit aufbaut. Fällt ein Glied im Jahresturnus (nur WiSe oder nur SoSe) weg, verlängert sich das Studium oft sofort um ein volles Jahr.",
    keyFacts: [
      "Harte Voraussetzung (Prüfungsordnung): Das Campus-Portal blockiert die Prüfungsanmeldung automatisch bis zur Verbuchung der Vorgängernote.",
      "Empfohlene Voraussetzung (Modulhandbuch): Inhaltlich dringend angeraten, technisch aber ohne Blockade anmeldbar.",
      "Besonders kritisch bei Jahresturnus (Turnus: nur WiSe oder nur SoSe): Ein Scheitern wirft das Folge-Modul um 12 Monate nach hinten.",
      "Die Bachelorarbeit erfordert häufig eine Mindest-ECTS-Schwelle (z. B. ≥ 120–135 ECTS) PLUS abgeschlossene Pflicht-Basismodule.",
    ],
    sections: [
      {
        heading: "Den kritischen Pfad vor Semesterbeginn sichtbar machen",
        paragraphs: [
          "Im KarriereBuch Studienplaner sind alle harten und empfohlenen Voraussetzungsketten der 650 Curricula grafisch verknüpft: Du erkennst Engpassmodule schon im 1. Semester an ihren ausgehenden Abhängigkeiten.",
        ],
      },
    ],
    relatedToolPath: "/",
    relatedToolLabel: "Voraussetzungsketten im interaktiven Graphen simulieren",
  },
  {
    slug: "modulbeschreibungen-syllabus-unterschied",
    term: "Modulbeschreibung vs. Syllabus vs. Vorlesungsverzeichnis",
    shortTitle: "Modul vs. Syllabus",
    category: "Studienplanung",
    metaTitle: "Unterschied Modulbeschreibung, Syllabus & Vorlesungsverzeichnis | KarriereBuch",
    metaDescription:
      "Welches Dokument enthält verbindliche Prüfungsregeln und was steht im aktuellen Semester-Syllabus? Leitfaden für Erstsemester & Masterbewerber.",
    definitionSummary:
      "Studierende verwechseln häufig Prüfungsordnung, Modulhandbuch, Syllabus und Vorlesungsverzeichnis. Während die Prüfungsordnung rechtliche Rahmenregeln vorgibt, beschreibt das Modulhandbuch langfristige Lernziele und der Syllabus regelt das laufende Semester.",
    keyFacts: [
      "Prüfungsordnung (PO): Rechtlich bindende Satzung (Fristen, Versuche, Notenberechnung).",
      "Modulhandbuch: Langfristige Beschreibung jedes Moduls (ECTS, Turnus, Inhalt, Voraussetzungen — wichtig für Master- und Auslandsanerkennung).",
      "Syllabus / Kurs-Leitfaden: Vom Dozierenden zu Semesterbeginn ausgegeben — enthält exakte Termine, Literatur, Bonusregeln und Abgabefristen.",
      "Vorlesungsverzeichnis (VVZ / Campusportal): Zeigt nur aktuelle Raumzeiten, Gruppen-Links und die konkret im aktuellen Semester stattfindenden Wahlveranstaltungen.",
    ],
    sections: [
      {
        heading: "PDFs für spätere Master- oder Jobbewerbungen sichern",
        paragraphs: [
          "Lade dir die aktuelle Fassung deiner Modulbeschreibungen herunter und speichere sie ab — bei einer Masterbewerbung drei Jahre später verlangen Zulassungsbüros oft die Modulbeschreibungen exakt deines Jahrgangs.",
        ],
      },
    ],
    relatedToolPath: "/studiengaenge",
    relatedToolLabel: "Strukturierte Modul-Daten von 650 Studiengängen durchsuchen",
  },
  {
    slug: "praxissemester-pflichtpraktikum-bafoeg-mindestlohn",
    term: "Praxissemester & Pflichtpraktikum (Mindestlohn & BAföG)",
    shortTitle: "Praxissemester",
    category: "Studienplanung",
    metaTitle: "Praxissemester & Pflichtpraktikum: Mindestlohn, ECTS & BAföG | KarriereBuch",
    metaDescription:
      "Was gilt rechtlich beim im Studienplan verankerten Pflichtpraktikum? Mindestlohn-Ausnahme, BAföG-Anrechnung und Vergleich zum freiwilligen Praktikum.",
    definitionSummary:
      "Ein Praxissemester (meist 20 bis 26 Wochen mit 18–30 ECTS, Standard an FHs/HAWs) ist ein verbindlich in der Prüfungsordnung vorgesehener Ausbildungsabschnitt im Unternehmen. Es unterliegt anderen arbeits- und sozialrechtlichen Regeln als ein freiwilliges Praktikum.",
    keyFacts: [
      "Mindestlohn-Ausnahme (§ 22 MiLoG): Bei einem echten Pflichtpraktikum gemäß Studien-/Prüfungsordnung besteht gesetzlich KEIN Anspruch auf den Mindestlohn — in MINT/BWL zahlen Unternehmen dennoch meist 1.000–2.200 €/Monat.",
      "Freiwillige Praktika länger als 3 Monate müssen dagegen regulär mit dem gesetzlichen Mindestlohn vergütet werden.",
      "Werkstudentenstatus / Sozialversicherung: Im vorgeschriebenen Zwischenpraktikum fallen keine Beiträge zur Renten- oder Arbeitslosenversicherung an — selbst über 20 h/Woche.",
      "BAföG-Falle: Eine Vergütung während des Pflichtpraktikums wird nahezu ohne klassischen Freibetrag stark auf den BAföG-Satz angerechnet!",
    ],
    sections: [
      {
        heading: "Rechtzeitig vor dem Praxissemester bewerben",
        paragraphs: [
          "Für große Industriekonzerne, Beratungen und Tech-Firmen beginnen die Bewerbungsphasen für das Praxissemester oft 5 bis 7 Monate vor Start (z. B. Oktober/November für das Sommersemester).",
        ],
      },
    ],
    relatedToolPath: "/gehaltsrechner",
    relatedToolLabel: "Einstiegsgehälter & Netto nach dem Studium berechnen",
  },
  {
    slug: "studentische-krankenversicherung-altersgrenze-werkstudent",
    term: "Werkstudentenprivileg (20-Stunden-Regel) & Krankenversicherung",
    shortTitle: "Werkstudent & GKV",
    category: "Studienplanung",
    metaTitle: "Werkstudenten-20h-Regel & Krankenversicherung ab 25/30 erklärt | KarriereBuch",
    metaDescription:
      "Wann verliert man den Werkstudentenstatus und die günstige studentische Krankenversicherung? 20h-Wochengrenze, Semesterferien-Ausnahme und Altersgrenze 30.",
    definitionSummary:
      "Ordentlich eingeschriebene Vollzeitstudierende genießen in Deutschland das Werkstudentenprivileg (volle Befreiung von Kranken-, Pflege- und Arbeitslosenversicherungsbeiträgen im Job — lediglich Rentenversicherung fällt an), solange das Studium eindeutig im Vordergrund steht.",
    keyFacts: [
      "20-Stunden-Grenze: Während der Vorlesungszeit darf die reguläre Wochenarbeitszeit 20 Stunden nicht überschreiten.",
      "Ausnahme vorlesungsfreie Zeit (Semesterferien) sowie Abend-/Wochenendarbeit: Innerhalb von 26 Wochen im Zeitjahr darf die 20-h-Grenze in den Ferien auf bis zu 40 h erhöht werden.",
      "Familienversicherung endet spätestens mit Vollendung des 25. Lebensjahres (oder ab eigener Einkommensgrenze deutlich unter Werkstudenten-Verdienst); danach greift die günstige studentische GKV (KVdS) bis zum 30. Geburtstag.",
      "Ab dem 30. Lebensjahr (oder nach Promotion/Zweitstudium) wechselt man in die deutlich teurere freiwillige gesetzliche Versicherung.",
    ],
    sections: [
      {
        heading: "Vorsicht bei Thesis-Verzögerung und Überstunden",
        paragraphs: [
          "Auch bezahlte Schreibzeit während einer Unternehmens-Bachelorarbeit zählt in aller Regel voll gegen die 20-h-Woche, sofern kein reguläres Pflichtpraktikum nach Studienordnung vorliegt.",
        ],
      },
    ],
    relatedToolPath: "/gehaltsrechner",
    relatedToolLabel: "Netto-Einkommen nach Werkstudent & Berufseinstieg prüfen",
  },
  {
    slug: "duales-studium-praxisphasen-ausbildungsvertrag",
    term: "Duales Studium: Ausbildungs- vs. Praxisintegriert",
    shortTitle: "Duales Studium",
    category: "Studienplanung",
    metaTitle: "Duales Studium erklärt: Ausbildungsintegriert vs. Praxisintegriert | KarriereBuch",
    metaDescription:
      "Unterschied zwischen ausbildungsintegriertem (IHK-Abschluss) und praxisintegriertem dualen Studium (DHBW, HAW) sowie Kündigungs- & Rückzahlungsklauseln.",
    definitionSummary:
      "Ein duales Studium kombiniert reguläre Hochschulphasen mit verbindlichen Praxisblöcken in einem Partnerunternehmen — oft gegen monatliche Vergütung. Man unterscheidet vor allem ausbildungsintegrierte und praxisintegrierte Modelle.",
    keyFacts: [
      "Ausbildungsintegriert: Am Ende stehen ZWEI Abschlüsse — ein IHK-/HWK-Berufsabschluss PLUS der Bachelor (hohe Arbeitsbelastung, aber doppelte Qualifikation).",
      "Praxisintegriert (z. B. DHBW oder kooperative FH-Modelle): Kein IHK-Beruf, sondern wechselnde Theorie- und Praxisphasen alle 3–6 Monate bis zum vollwertigen Bachelor (oft 210 ECTS).",
      "Arbeitsrecht: Anders als beim Werkstudenten besteht meist volle Sozialversicherungspflicht und feste Urlaubsregelung durch den Unternehmensvertrag.",
      "Wichtig im Vertrag prüfen: Manche Verträge enthalten Bindungs- oder Rückzahlungsklauseln bei selbstverschuldetem Abbruch oder Nicht-Übernahme (rechtlich oft eng begrenzt).",
    ],
    sections: [
      {
        heading: "Passt das kompakte Tempo zu dir?",
        paragraphs: [
          "Da es im dualen Studium keine langen vorlesungsfreien Semesterferien gibt (stattdessen feste Praxisphasen mit 30 Urlaubstagen), erfordert das Modell exakte Termin- und Lernplanung.",
        ],
      },
    ],
    relatedToolPath: "/hochschulen",
    relatedToolLabel: "Hochschulen & praxisnahe Curricula im Verzeichnis ansehen",
  },
  {
    slug: "thesis-anmeldung-bearbeitungszeit-verlaengerung",
    term: "Abschlussarbeit anmelden & Bearbeitungszeit verlängern",
    shortTitle: "Thesis anmelden",
    category: "Studienplanung",
    metaTitle: "Bachelorarbeit / Masterarbeit anmelden: Fristen & Verlängerung | KarriereBuch",
    metaDescription:
      "Welche Voraussetzungen gelten zur Thesis-Anmeldung? Bearbeitungszeit (8–26 Wochen), offizieller Starttermin und Verlängerungsantrag bei Krankheit oder Datenverzug.",
    definitionSummary:
      "Die offizielle Anmeldung der Bachelor- oder Masterarbeit beim Prüfungsamt setzt erst die gesetzlich laufende Bearbeitungsfrist in Gang. Viele Hochschulen verlangen als Zulassungsvoraussetzung eine Mindest-ECTS-Zahl (z. B. 120–150 ECTS im Bachelor).",
    keyFacts: [
      "Typische Bearbeitungszeit Bachelorarbeit: 8 bis 16 Wochen (10–15 ECTS). Masterarbeit: 4 bis 6 Monate (meist 25–30 ECTS).",
      "Vor Anmeldung bereits das Exposé, die Forschungsfrage und Literatur/Datenzugang klären — unbezahlte 'Vorphase' vor dem offiziellen Stichtag spart Stress.",
      "Verlängerung ist nur bei nachweislich unverschuldeten Gründen (Krankheit mit Attest, Hardware-/Laborausfall am Lehrstuhl) möglich — Antrag zwingend VOR Ablauf der Abgabefrist stellen!",
      "Mit fristgerechter Abgabe (Upload PDF + ggf. gebundene Exemplare) endet für viele Studiengänge auf Antrag die Semesterbeitrags-Pflicht, falls alle Leistungen erbracht sind.",
    ],
    sections: [
      {
        heading: "Wichtig bei Unternehmens-Abschlussarbeiten",
        paragraphs: [
          "Bei externen Arbeiten in einem Unternehmen muss immer ein hauptamtlicher Professor deiner Hochschule offiziell als Erstprüfer (und das Thema als prüfungsamtstauglich) vor Beginn zustimmen — inklusive Klärung eventueller Sperrvermerke.",
        ],
      },
    ],
    relatedToolPath: "/vorlagen",
    relatedToolLabel: "Thesis-Zeitplan & Verlängerungsantrag (Muster) öffnen",
  },
  {
    slug: "notengewichtung-bachelornote-thesis-faktor",
    term: "Notengewichtung im Studium (ECTS-Gewicht vs. Thesis-Faktor)",
    shortTitle: "Notengewichtung",
    category: "Studienplanung",
    metaTitle: "Wie berechnet sich die Bachelornote? ECTS-Gewicht & Faktoren | KarriereBuch",
    metaDescription:
      "Zählen Erstsemester-Noten genauso stark wie die Bachelorarbeit? Alles zu ECTS-Gewichtung, doppelter Thesis-Gewichtung und unbenoteten Modulen.",
    definitionSummary:
      "Die Abschlussnote eines Bachelor- oder Masterstudiums ist fast nie ein simples arithmetisches Mittel aller Klausuren, sondern ein nach ECTS-Credits und oft nach Studienabschnitten (Grundstudium 0–0,5x vs. Vertiefung 1x vs. Thesis 2x) gewichteter Durchschnitt.",
    keyFacts: [
      "Standardformel: Summe(Modulnote × Modul-ECTS × Gewichtungsfaktor) ÷ Summe(Modul-ECTS × Gewichtungsfaktor).",
      "Unbenotete Module (z. B. 30-ECTS-Praxissemester mit 'bestanden' oder Softskills) fließen mit 0 Gewicht in die Gesamtnote ein.",
      "An vielen Hochschulen zählen Module der ersten zwei Semester entweder gar nicht, nur zu 50 %, oder die Abschlussarbeit geht mit doppeltem ECTS-Faktor (z. B. 12 ECTS × 2 = 24 Gewichtspunkte) ein.",
      "Durch diesen Hebel kann eine sehr gute Bachelorarbeit im 6. Semester den Gesamtschnitt noch spürbar über eine kritische Master-Grenze (z. B. 2,5 oder 2,0) ziehen.",
    ],
    sections: [
      {
        heading: "Gezielte Notenstrategie in der Endphase",
        paragraphs: [
          "Wer weiß, welche Module doppelt gewichtet sind und welche nur 'bestanden' verlangen, investiert seine Energie strategisch genau dort, wo der Hebel auf die Zeugnisnote am größten ist.",
        ],
      },
    ],
    relatedToolPath: "/abschlussnoten-rechner",
    relatedToolLabel: "Eigene Wunsch-Endnote exakt mit Thesis-Faktor simulieren",
  },
  {
    slug: "studienabbruch-fachwechsel-urlaubssemester-timing",
    term: "Studiengangswechsel & Einstieg ins höhere Fachsemester",
    shortTitle: "Fachwechsel & Einstufung",
    category: "Studienplanung",
    metaTitle: "Studiengang oder Uni wechseln: Einstufung & Fristen erklärt | KarriereBuch",
    metaDescription:
      "Wie wechselt man ohne Zeitverlust an eine andere Hochschule oder in ein verwandtes Fach? Anrechnung von ECTS, höheres Fachsemester & NC.",
    definitionSummary:
      "Ein Hochschul- oder Fachwechsel gelingt am reibungslosesten, wenn mindestens 20–30 anrechenbare ECTS vorliegen, mit denen eine Einstufung direkt ins 2. oder 3. höhere Fachsemester (oft zulassungsfrei oder mit anderen Quoten) erfolgen kann.",
    keyFacts: [
      "Bei der Bewerbung fürs 1. Fachsemester zählt die Abiturnote — beim Antrag auf Einstufung ins höhere Fachsemester zählen bisherige Hochschulleistungen (oder freie Restplätze).",
      "Kündige/exmatrikuliere dich an der alten Hochschule NIEMALS zu früh, solange keine schriftliche neue Immatrikulationszusage vorliegt!",
      "Achte auf unterschiedliche Bewerbungsfristen (höheres Fachsemester oft abweichend vom 15. Juli / 15. Januar bei Hochschulstart).",
      "Bei BAföG gilt der Wechsel nach dem 3. Semester als späte Änderung und verlangt einen besonders gut begründeten 'unabweisbaren' Grund.",
    ],
    sections: [
      {
        heading: "Vor dem Wechsel Curricula abgleichen",
        paragraphs: [
          "Vergleiche vorab die Modulhandbücher von Herkunfts- und Zieluniversität: Je mehr Pflichtmodule aus Mathematik, Grundlagen-BWL oder Informatik inhaltlich matchen, desto höher steigt die direkte Semestereinstufung.",
        ],
      },
    ],
    relatedToolPath: "/vergleich",
    relatedToolLabel: "Herkunfts- und Ziel-Studiengang direkt im Vergleich abgleichen",
  },
  {
    slug: "semesterbeitrag-studierendenwerk-deutschlandticket",
    term: "Semesterbeitrag, Rückmeldung & Säumniszuschlag",
    shortTitle: "Rückmeldung & Beitrag",
    category: "Studienplanung",
    metaTitle: "Rückmeldung & Semesterbeitrag: Frist verpasst – was tun? | KarriereBuch",
    metaDescription:
      "Woraus setzt sich der Semesterbeitrag zusammen (Studierendenwerk, AStA, Semesterticket)? Folgen einer verspäteten Rückmeldung & Exmatrikulation.",
    definitionSummary:
      "Mit der Überweisung des Semesterbeitrags vor Ende der Rückmeldefrist erklärst du für das folgende Halbjahr verbindlich deinen Verbleib an der Hochschule. Der Beitrag enthält keine Studiengebühr im eigentlichen Sinne, sondern Kosten für Studierendenwerk, Studierendenschaft (AStA/ÖH) und meist das Semesterticket.",
    keyFacts: [
      "Typischer Semesterbeitrag in Deutschland: ca. 120 € bis 420 € (abhängig vom enthaltenen Deutschland-Semesterticket); in Österreich ÖH-Beitrag ca. 24,70 € (+ ggf. Studienbeitrag nach Toleranzsemester).",
      "Rückmeldefrist verpasst? Oft gewähren Hochschulen gegen eine geringe Säumnisgebühr (10–30 €) eine kurze Nachfrist von 2–4 Wochen.",
      "Läuft auch die Nachfrist ungenutzt ab, droht die automatische Exmatrikulation zum Semesterende — im Extremfall mit Verlust bereits angemeldeter Prüfungen.",
      "Tipp: Verwendungszweck (Matrikelnummer!) exakt nach Vorschrift des Campusportals angeben — Zahlendreher verhindern die automatische Verbuchung.",
    ],
    sections: [
      {
        heading: "Dauerauftrag vermeiden, Termin-Reminder setzen",
        paragraphs: [
          "Da sich die Beträge des Semestertickets und Studierendenwerks fast jedes Jahr um wenige Euro ändern, führen veraltete Daueraufträge zu Unterzahlungen und blockierter Rückmeldung.",
        ],
      },
    ],
    relatedToolPath: "/",
    relatedToolLabel: "Studienplanung & Fristenkalender verwalten",
  },
];
