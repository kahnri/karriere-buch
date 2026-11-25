import { AiCareerRole } from "./types";
import { buildCareerRole } from "./roleBuilder";

export const EXPANDED_BUSINESS_PUBLIC_ROLES: AiCareerRole[] = [
  buildCareerRole({
    slug: "wirtschaftspruefer-audit",
    category: "finance_law",
    badge: "Audit & WP",
    title: {
      de: "Wirtschaftsprüfer & Audit Consultant (Big4 & Mittelstand)",
      en: "Statutory Auditor & Audit Consultant (Big4 & Mid-Market)",
      tr: "Bağımsız Denetçi & Denetim Danışmanı (Big4 & Orta Ölçek)",
    },
    summary: {
      de: "Manuelle Belegstichproben, Saldenbestätigungen und Anhang-Checklisten weichen vollautomatisierten Vollprüfungen (Journal Entry Testing). Stark im Wert steigen IT-/KI-Systemprüfungen, CSRD-Nachhaltigkeits-Assurance, komplexe IFRS/HGB-Ermessensfragen und das gesetzliche WP-Testat.",
      en: "Manual invoice sampling, balance confirmations, and disclosure checklists are giving way to full-population AI audit analytics. High value shifts to IT/AI controls assurance, CSRD sustainability audits, complex IFRS/HGB judgments, and statutory sign-off.",
      tr: "Manuel fatura örneklemesi, mutabakat mektupları ve dipnot kontrol listeleri yerini tam veri seti analizine bırakıyor. Değer; BT/AI iç kontrol denetimine, CSRD sürdürülebilirlik güvencesine, karmaşık UFRS/HGB muhakemesine ve yasal denetçi imzasına kayıyor.",
    },
    salaryNow: "64.000 €",
    salaryAi: "92.000 €",
    uplift: "+44%",
    shiftBadge: {
      de: "Stichprobe → Vollprüfung & Testat",
      en: "Sampling → Full-Pop & Assurance",
      tr: "Örneklemeden Tam Veri Güvencesine",
    },
    risk: 48,
    tasks: [
      {
        label: {
          de: "Rechnungsbelege mit Hauptbuch-Buchungen abgleichen (Vouching) & Saldenlisten abstimmen",
          en: "Matching source invoices to general ledger entries (vouching) & reconciling trial balances",
          tr: "Kaynak faturaları büyük defter kayıtlarıyla eşleştirme ve mizan mutabakatı yapma",
        },
        zone: "automate",
        pct: 88,
        tools: ["DataSnipper", "Caseware AI", "SAP Journal Extractor"],
        move: {
          de: "Positioniere dich frühzeitig weg von reiner Beleg-Tickerei in der Busy Season hin zu Prozess- und Datenanalyse.",
          en: "Step away from repetitive busy-season ticking and tying toward process risk and data analytics.",
          tr: "Yoğun sezonda salt evrak eşleştirme işinden hızla süreç riski ve veri analitiği tarafına geçin.",
        },
      },
      {
        label: {
          de: "Anhang-Checklisten (HGB/IFRS) & formale Vorjahresvergleiche im Prüfungsbericht vorfüllen",
          en: "Pre-filling HGB/IFRS disclosure checklists & prior-year variance tables in audit reports",
          tr: "HGB/UFRS dipnot kontrol listelerini ve denetim raporundaki geçmiş yıl karşılaştırmalarını ön doldurma",
        },
        zone: "automate",
        pct: 81,
        tools: ["IDW Disclosure AI", "Secured Audit RAG", "KPMG Clara / EY Canvas AI"],
        move: {
          de: "Automatisiere den Standard-Berichtsrohbau und investiere deine Prüfungszeit in kritische Bewertungsannahmen.",
          en: "Automate standard report scaffolding and invest your audit hours in critical valuation assumptions.",
          tr: "Standart rapor taslağını otomatikleştirin ve denetim sürenizi kritik değerleme varsayımlarına ayırın.",
        },
      },
      {
        label: {
          de: "100-%-Journal-Entry-Testing auf Buchungsanomalien, Umsatzabgrenzung & Management Override",
          en: "Running 100% journal entry testing for anomalies, cut-off issues & management override",
          tr: "Yevmiye kayıtlarının tamamında anomali, dönemsellik kayması ve yönetim müdahalesi analizi yapma",
        },
        zone: "augment",
        pct: 45,
        tools: ["MindBridge", "Python / SQL", "IDEA / Celonis"],
        move: {
          de: "KI markiert tausende Ausreißer – dein Mehrwert liegt in der forensischen Einordnung echter Bilanzrisiken.",
          en: "AI flags thousands of outliers — your edge is forensically distinguishing real misstatement risks from noise.",
          tr: "AI binlerce aykırı kayıt işaretler; sizin farkınız gürültü ile gerçek hile veya hata riskini adli gözle ayırmaktır.",
        },
      },
      {
        label: {
          de: "CSRD-/ESRS-Nachhaltigkeitsberichte & interne KI-Kontrollsysteme (IKS / ITGC) prüfen",
          en: "Auditing CSRD/ESRS sustainability disclosures & internal AI/IT general controls (ITGC)",
          tr: "CSRD/ESRS sürdürülebilirlik raporlarını ve kurum içi AI/BT genel kontrollerini (ITGC) denetleme",
        },
        zone: "augment",
        pct: 32,
        tools: ["ESRS Assurance Matrix", "ISO 42001 / IDW PS 860", "Carbon Ledger Tools"],
        move: {
          de: "Kombiniere klassisches Rechnungswesen mit IT-Audit und ESG-Prüfung – das verdoppelt deinen Marktwert bei Mandanten.",
          en: "Combine financial accounting with IT controls and ESG assurance to double your value on client engagements.",
          tr: "Finansal muhasebeyi BT iç kontrol ve ESG güvence denetimiyle birleştirerek müşteri nezdindeki değerinizi katlayın.",
        },
        selected: false,
      },
      {
        label: {
          de: "Ermessensbehaftete Bewertungsfragen (Goodwill-Impairment, Rückstellungen, Going Concern) mit CFOs ausfechten",
          en: "Challenging high-judgment valuations (goodwill impairment, provisions, going concern) with CFOs",
          tr: "Yüksek takdir yetkisi içeren değerlemeleri (şerefiye değer düşüklüğü, karşılıklar, süreklilik) CFO ile müzakere etme",
        },
        zone: "moat",
        pct: 12,
        tools: ["IAS 36 Stress Models", "IDW S6 / Going Concern", "Audit Committee Briefing"],
        move: {
          de: "Standhaftigkeit gegenüber Vorstand und Aufsichtsrat in Krisenlagen lässt sich an kein Modell delegieren.",
          en: "Standing firm with executives and supervisory boards in distressed situations can never be delegated to software.",
          tr: "Kriz dönemlerinde yönetim ve denetim kurulu karşısında mesleki duruş sergilemek hiçbir yazılıma devredilemez.",
        },
      },
      {
        label: {
          de: "Gesetzlicher Bestätigungsvermerk (WP-Siegel nach § 322 HGB) & persönliche Berufshaftung",
          en: "Statutory audit opinion sign-off (§ 322 HGB seal) & personal professional liability",
          tr: "Yasal bağımsız denetçi görüşü imzası (§ 322 HGB mührü) ve kişisel mesleki sorumluluk",
        },
        zone: "moat",
        pct: 6,
        tools: ["WPK Berufssatzung", "APAS Standards", "Quality Control Review"],
        move: {
          de: "Das WP-Examen bleibt im DACH-Raum eines der härtesten und bestgeschützten Berufsmonopole überhaupt.",
          en: "Passing the German WP exam unlocks one of the strongest legally protected professional moats in Europe.",
          tr: "Almanya'da WP sınavını geçmek Avrupa'daki en güçlü yasal meslek koruma kalelerinden birini açar.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Vollautomatisierte Beleg- & Journal-Datenpipeline",
          en: "Automated Voucher & Journal Entry Pipeline",
          tr: "Otomatik Belge ve Yevmiye Veri Hattı",
        },
        hours: 6,
        impact: {
          de: "-60 % Routinezeit in Busy Season",
          en: "-60% busy-season grunt work",
          tr: "Yoğun sezonda %-60 rutin iş yükü",
        },
        tools: ["DataSnipper", "Python Pandas", "GoBD-Export"],
        mission: {
          de: "Baue ein wiederverwendbares Prüfskript, das ein Hauptbuch auf Wochenend-Buchungen, runde Beträge und Storno-Ketten scannt.",
          en: "Build a reusable audit script that scans general ledgers for weekend postings, round-sum entries, and reversal chains.",
          tr: "Büyük defteri hafta sonu kayıtları, yuvarlak tutarlar ve ters kayıt zincirleri açısından tarayan tekrar kullanılabilir bir betik kurun.",
        },
        artifact: {
          de: "JET-Anomalie-Prüfvorlage",
          en: "Journal Entry Anomaly Testing Template",
          tr: "Yevmiye Anomali Denetim Şablonu",
        },
      },
      {
        phase: 1,
        title: {
          de: "KI-gestützter HGB/IFRS-Anhang- & Lagebericht-Check",
          en: "AI-Assisted HGB/IFRS Notes & Management Report Check",
          tr: "AI Destekli HGB/UFRS Dipnot ve Faaliyet Raporu Kontrolü",
        },
        hours: 5,
        impact: {
          de: "Null formale Berichtsfehler",
          en: "Zero formal disclosure gaps",
          tr: "Sıfır biçimsel dipnot eksiği",
        },
        tools: ["RAG Checklist", "DRS 20 Matrix"],
        mission: {
          de: "Erstelle einen strukturierten Konsistenz-Check zwischen Zahlenteil, Anhang und Prognosebericht nach DRS 20.",
          en: "Create a structured consistency cross-check linking financial statements, notes, and DRS 20 forecast disclosures.",
          tr: "Finansal tablolar, dipnotlar ve DRS 20 öngörü raporu arasında yapılandırılmış bir tutarlılık çapraz kontrolü oluşturun.",
        },
        artifact: {
          de: "DRS-20-Konsistenz-Prüfmatrix",
          en: "DRS 20 Disclosure Consistency Matrix",
          tr: "DRS 20 Rapor Tutarlılık Matrisi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "IT-Audit & Prüfung KI-gestützter Rechnungslegungsprozesse",
          en: "IT Audit & Assurance of AI-Driven Accounting Workflows",
          tr: "BT Denetimi ve AI Destekli Muhasebe Süreçleri Güvencesi",
        },
        hours: 8,
        impact: {
          de: "Gefragter Spezialisten-Status",
          en: "High-demand IT audit edge",
          tr: "Yüksek talep gören BT denetimi uzmanlığı",
        },
        tools: ["IDW PS 330 / 860", "ISAE 3402", "Access & Change Controls"],
        mission: {
          de: "Entwirf ein IKS-Prüfprogramm für Mandanten, die automatisierte Rechnungserkennung und KI-Kontierung in SAP einsetzen.",
          en: "Design an internal-controls audit program for clients running automated invoice OCR and AI account coding in SAP.",
          tr: "SAP içinde otomatik fatura okuma ve AI hesap kodlaması kullanan müşteriler için bir iç kontrol denetim programı tasarlayın.",
        },
        artifact: {
          de: "IKS-Prüfleitfaden für KI-Buchhaltung",
          en: "Internal Controls Audit Guide for AI Accounting",
          tr: "AI Muhasebe İç Kontrol Denetim Rehberi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "CSRD- & ESG-Assurance Prüfmethodik",
          en: "CSRD & ESG Sustainability Assurance Methodology",
          tr: "CSRD ve ESG Sürdürülebilirlik Güvence Metodolojisi",
        },
        hours: 7,
        impact: {
          de: "Neues Pflichtprüfungs-Feld",
          en: "New mandatory assurance line",
          tr: "Yeni zorunlu güvence denetimi alanı",
        },
        tools: ["ESRS E1–G1", "ISAE 3000 / ISSA 5000"],
        mission: {
          de: "Dokumentiere einen prüfsicheren Nachweispfad (Audit Trail) für Scope-1/2/3-Emissionsdaten eines Industriemandanten.",
          en: "Document an audit-ready evidence trail for Scope 1, 2, and 3 emissions data at a manufacturing client.",
          tr: "Bir sanayi müşterisinin Kapsam 1, 2 ve 3 emisyon verileri için denetime dayanıklı kanıt izini (audit trail) belgeleyin.",
        },
        artifact: {
          de: "ESRS-Prüfungspfad-Blueprint",
          en: "ESRS Audit Trail Blueprint",
          tr: "ESRS Denetim İzi Taslağı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Impairment- & Going-Concern-Stresstests auf Manager-Niveau",
          en: "Manager-Grade Impairment & Going-Concern Stress Testing",
          tr: "Müdür Düzeyinde Değer Düşüklüğü ve Süreklilik Stres Testleri",
        },
        hours: 8,
        impact: {
          de: "Direkter Manager-/WP-Hebel",
          en: "Direct Manager/Partner track",
          tr: "Doğrudan Müdür/Partner terfi kaldıracı",
        },
        tools: ["WACC Benchmarking", "Cashflow Sensitivity", "IDW S6"],
        mission: {
          de: "Hinterfrage eine Management-Mehrjahresplanung systematisch auf überoptimistische Margen-, Energiepreis- und Zinsannahmen.",
          en: "Systematically challenge a management multi-year plan on overly optimistic margin, energy-cost, and WACC assumptions.",
          tr: "Yönetimin çok yıllı iş planını aşırı iyimser marj, enerji maliyeti ve iskonto oranı varsayımlarına karşı sistematik olarak sorgulayın.",
        },
        artifact: {
          de: "Impairment-Challenge-Dossier",
          en: "Impairment Challenge Dossier",
          tr: "Değer Düşüklüğü Sorgulama Dosyası",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Prüfungsausschuss-Kommunikation & WP-Examens-Strategie",
          en: "Audit Committee Communication & WP Exam Roadmap",
          tr: "Denetim Komitesi İletişimi ve Yasal Denetçilik Yol Haritası",
        },
        hours: 6,
        impact: {
          de: "95k–130k € Zielband",
          en: "€95k–130k target band",
          tr: "95k–130k € hedef gelir bandı",
        },
        tools: ["Key Audit Matters (KAM)", "Modular WP Exam (§ 13b WPO)"],
        mission: {
          de: "Verfasse ein prägnantes 2-Seiten-Briefing zu Key Audit Matters (KAM) für den Aufsichtsrat inklusive klarer Handlungsempfehlung.",
          en: "Write a crisp 2-page Key Audit Matters (KAM) briefing for a supervisory board with clear governance recommendations.",
          tr: "Denetim kurulu için net yönetişim önerileri içeren 2 sayfalık özlü bir Kilit Denetim Konuları (KAM) özeti yazın.",
        },
        artifact: {
          de: "Aufsichtsrats-KAM-Briefing",
          en: "Supervisory Board KAM Briefing",
          tr: "Denetim Kurulu KAM Sunum Özeti",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "IT-Audit & AI Assurance Manager (CISA / Big4 / Banken)",
          en: "IT Audit & AI Assurance Manager (CISA / Big4 / Banking)",
          tr: "BT Denetimi ve AI Güvence Müdürü (CISA / Big4 / Bankacılık)",
        },
        overlap: 83,
        salaryDelta: "+18.000 € – 32.000 € / Jahr",
        riskDrop: "-41% Risiko",
        missing: ["CISA / IDW PS 330", "ERP Access & AI Controls", "ISAE 3402"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
      {
        target: {
          de: "Transaction Services (Financial Due Diligence) / Leiter Konzernrechnungswesen",
          en: "Transaction Services (Financial Due Diligence) / Head of Accounting",
          tr: "İşlem Danışmanlığı (Finansal Due Diligence) / Muhasebe Direktörü",
        },
        overlap: 86,
        salaryDelta: "+20.000 € – 38.000 € / Jahr",
        riskDrop: "-36% Risiko",
        missing: ["Quality of Earnings (QoE)", "Net Debt / Working Capital", "Fast Close"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Prüfungs-Teams",
        level: "Kritisch",
        title: {
          de: "Big4 & Next10 reduzieren klassische Einsteiger-Stunden für manuelle Belegprüfung deutlich",
          en: "Big4 and Next10 firms significantly cut junior hours spent on manual invoice vouching",
          tr: "Big4 ve Next10 şirketleri manuel fatura kontrolüne ayrılan kıdemsiz denetçi saatlerini hızla azaltıyor",
        },
        summary: {
          de: "Prüfungsassistenten müssen ab Tag 1 Datenflüsse und IKS-Risiken verstehen statt PDFs abzuhaken.",
          en: "Audit associates are expected to interpret data flows and control risks from day one rather than ticking PDFs.",
          tr: "Denetim asistanlarından ilk günden itibaren PDF işaretlemek yerine veri akışlarını ve kontrol risklerini okumaları bekleniyor.",
        },
        action: {
          de: "Übernimm im nächsten Mandat aktiv das Journal-Entry-Testing statt reiner Saldenbestätigungen.",
          en: "Volunteer to own the journal-entry analytics workstream on your next audit engagement.",
          tr: "Bir sonraki denetim görevinde salt mutabakat yerine yevmiye analitiği iş paketine talip olun.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "AI Controls",
        level: "Chance",
        title: {
          de: "Mandanten setzen KI-Agenten in der Buchhaltung ein – Prüfer müssen deren Kontrolllogik testieren",
          en: "Clients deploy AI agents in accounting — auditors must now attest to their control logic",
          tr: "Şirketler muhasebede AI ajanlarını devreye alıyor; denetçilerin bu ajanların kontrol mantığını test etmesi gerekiyor",
        },
        summary: {
          de: "IT-Systemprüfung (ITGC & AI Governance) wird zum lukrativsten Zusatzhonorar in der Jahresabschlussprüfung.",
          en: "IT and AI control audits are becoming the highest-margin add-on fee in statutory engagements.",
          tr: "BT ve AI iç kontrol denetimi, yasal denetim sözleşmelerinin en yüksek marjlı ek hizmet kalemi haline geliyor.",
        },
        action: {
          de: "Frage beim nächsten Mandanten gezielt ab, welche KI-Tools im Rechnungseingang produktiv laufen.",
          en: "Ask your next audit client specifically which AI tools are live in their accounts-payable workflow.",
          tr: "Bir sonraki müşterinize gelen fatura sürecinde hangi AI araçlarının canlıda çalıştığını özellikle sorun.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "APAS & WPK",
        level: "Hoch",
        title: {
          de: "Aufsicht (APAS) verlangt lückenlose Dokumentation bei Einsatz von Prüfungs-KI",
          en: "German audit oversight (APAS) demands complete documentation whenever audit AI tools are used",
          tr: "Alman denetim gözetim kurumu (APAS), denetimde AI kullanıldığında eksiksiz kanıt dokümantasyonu şartı koşuyor",
        },
        summary: {
          de: "Keine Blackbox in der Arbeitspapier-Akte: Jede KI-gestützte Auswahl muss für Qualitätsprüfer reproduzierbar sein.",
          en: "No black boxes in working papers: every AI-assisted sample or anomaly score must remain reproducible.",
          tr: "Çalışma kağıtlarında kara kutuya yer yok: AI destekli her örneklem ve anomali puanı yeniden üretilebilir olmalıdır.",
        },
        action: {
          de: "Dokumentiere Parameter, Datenstand und manuelle Nachprüfung sauber in jedem Arbeitspapier.",
          en: "Log query parameters, data cut-off, and human follow-up clearly in every audit workpaper.",
          tr: "Her çalışma kağıdında sorgu parametrelerini, veri kesim tarihini ve uzman incelemesini açıkça kayıt altına alın.",
        },
      },
    ],
    faqs: [
      {
        question: "Werden Wirtschaftsprüfer durch KI überflüssig?",
        answer: "Nein – das gesetzliche Testatsmonopol (§ 319 ff. HGB) und die persönliche Haftung schützen den Berufsstand stark. Allerdings schrumpft die manuelle Vorarbeit von Prüfungsassistenten massiv, während IT-Audit, Datenanalyse und Bewertungsurteil stark wachsen.",
      },
      {
        question: "Lohnt sich das Wirtschaftsprüfer-Examen (WP) 2026 noch?",
        answer: "Mehr denn je: Durch das modularisierte WP-Examen und die hohe Altersstruktur vieler Praxisinhaber herrscht im DACH-Mittelstand wie bei Big4 akuter Mangel an examinierten Berufsträgern.",
      },
      {
        question: "Welche Zusatzqualifikation bringt im Audit den höchsten Gehaltssprung?",
        answer: "Die Kombination aus Rechnungslegungssicherheit (HGB/IFRS), IT-Systemprüfung (CISA / IDW PS 330) und datengestütztem Fraud-/Journal-Entry-Testing.",
      },
    ],
  }),

  buildCareerRole({
    slug: "steuerfachangestellter-steuerberater",
    category: "finance_law",
    badge: "Steuern & Finanzen",
    title: {
      de: "Steuerfachangestellte/r, Steuerfachwirt & Steuerberater-Pfad",
      en: "Tax Clerk, Senior Tax Specialist & Certified Tax Advisor Track",
      tr: "Vergi Muhasebesi Uzmanı & Mali Müşavirlik (Steuerberater) Yolu",
    },
    summary: {
      de: "Durch die E-Rechnungspflicht (XRechnung / ZUGFeRD) und KI-Kontierung in DATEV verschwindet das manuelle Abtippen von Belegen endgültig. Extrem gefragt sind Kanzlei-Prozessarchitekten (Tax-Tech), Betriebsprüfungs-Begleitung, Lohn-Sonderfälle und steuerliche Gestaltungsberatung.",
      en: "Mandatory e-invoicing (XRechnung/ZUGFeRD) and DATEV AI coding are ending manual bookkeeping entry for good. Demand surges for tax-tech workflow specialists, tax audit defense, complex payroll, and proactive tax structuring.",
      tr: "Zorunlu e-fatura (XRechnung/ZUGFeRD) ve DATEV AI otomatik muhasebeleştirme sayesinde manuel evrak girişi tamamen bitiyor. Vergi teknolojisi süreç mimarlığı, vergi incelemesi savunması, karmaşık bordro ve vergi yapılandırma danışmanlığı hızla değer kazanıyor.",
    },
    salaryNow: "48.000 €",
    salaryAi: "68.000 €",
    uplift: "+42%",
    shiftBadge: {
      de: "Belegtippen → Tax-Tech & Gestaltung",
      en: "Bookkeeping → Tax-Tech & Advisory",
      tr: "Evrak Girişinden Vergi Stratejisine",
    },
    risk: 58,
    tasks: [
      {
        label: {
          de: "Kreditoren-/Debitorenbelege abtippen, kontieren & monatliche Standard-UStVA erstellen",
          en: "Keying in AP/AR invoices, routine account coding & filing standard monthly VAT returns",
          tr: "Alış/satış faturalarını elle girme, rutin hesap kodlama ve standart aylık KDV beyannamesi hazırlama",
        },
        zone: "automate",
        pct: 91,
        tools: ["DATEV Automatisierungsservice", "XRechnung / ZUGFeRD", "Finmatics / Candis"],
        move: {
          de: "Wer 2026 noch PDF- oder Papierbelege abtippt, verliert den Anschluss – werde zum Einrichter automatisierter Buchhaltungsstrecken.",
          en: "Anyone still typing invoices in 2026 faces steep risk — become the specialist who configures automated client pipelines.",
          tr: "2026'da hala elle fatura girenler büyük risk altında; müşteriler için otomatik muhasebe akışları kuran uzmana dönüşün.",
        },
      },
      {
        label: {
          de: "Standard-Steuerbescheide prüfen & Fristen-/Belegnachforderungen an Mandanten senden",
          en: "Checking standard tax assessments & sending routine document reminders to clients",
          tr: "Standart vergi tahakkuk fişlerini kontrol etme ve müşterilere rutin evrak/süre hatırlatmaları gönderme",
        },
        zone: "automate",
        pct: 84,
        tools: ["DATEV Bescheidprüfung", "Kanzlei-Portale", "Tax-Mail Bots"],
        move: {
          de: "Lass Bescheid-Abweichungen automatisch markieren und konzentriere dich sofort auf das Einspruchsverfahren (§ 347 AO).",
          en: "Let software flag assessment discrepancies automatically so you can focus directly on formal tax appeals.",
          tr: "Tahakkuk farklarını yazılıma yakalatın ve enerjinizi doğrudan vergi itiraz dilekçelerine (§ 347 AO) odaklayın.",
        },
      },
      {
        label: {
          de: "GoBD-Verfahrensdokumentation & E-Rechnungs-Schnittstellen bei KMU-Mandanten aufsetzen",
          en: "Implementing GoBD procedural documentation & e-invoicing interfaces at SME clients",
          tr: "KOBİ müşterilerinde GoBD süreç dokümantasyonu ve e-fatura entegrasyonlarını kurma",
        },
        zone: "augment",
        pct: 38,
        tools: ["DATEV Unternehmen online", "GoBD-Generatoren", "ERP-Schnittstellen"],
        move: {
          de: "Kanzleien zahlen Spitzengehälter für Fachkräfte, die chaotische Mandanten-Buchhaltungen sauber digitalisieren.",
          en: "Tax firms pay top salaries to specialists who turn messy client bookkeeping into clean digital data streams.",
          tr: "Mali müşavirlik ofisleri, dağınık müşteri muhasebelerini temiz dijital veri akışlarına dönüştüren uzmanlara üst düzey maaş ödüyor.",
        },
      },
      {
        label: {
          de: "Jahresabschlüsse, latente Steuern & steuerliche Überleitungsrechnungen (§ 60 EStDV) ausarbeiten",
          en: "Preparing annual financial statements, deferred taxes & commercial-to-tax reconciliations",
          tr: "Yıllık kapanış bilançoları, ertelenmiş vergiler ve ticari-mali kâr geçiş tablolarını hazırlama",
        },
        zone: "augment",
        pct: 34,
        tools: ["DATEV Kanzlei-Rechnungswesen", "Tax-Bridge Check", "Bilanz-KI-Assistent"],
        move: {
          de: "Nutze KI für den schnellen Rohabschluss, aber steuere Abschreibungs-, Rückstellungs- und Investitionsabzugs-Wahlrechte aktiv.",
          en: "Use AI for fast draft closings while actively optimizing depreciation, provision, and tax-reserve elections.",
          tr: "Hızlı taslak kapanış için AI kullanın; amortisman, karşılık ve yatırım indirimi seçim haklarını ise aktif yönetin.",
        },
        selected: false,
      },
      {
        label: {
          de: "Steuerliche Gestaltungsberatung (Holding, Umwandlung, Immobilien, Unternehmensnachfolge)",
          en: "Proactive tax structuring (holdings, reorganizations, real estate, business succession)",
          tr: "Stratejik vergi yapılandırma danışmanlığı (holding, tür değişikliği, gayrimenkul, şirket devri)",
        },
        zone: "moat",
        pct: 11,
        tools: ["UmwStG-Modelle", "Beck-Online / Haufe AI", "Mandantengespräch"],
        move: {
          de: "Unternehmer zahlen gerne hohe Honorare, wenn du legale Steuerlast dauerhaft von 45 % auf Holding-Niveau strukturierst.",
          en: "Business owners gladly pay premium fees when you legally structure long-term tax efficiency across entities.",
          tr: "İş sahipleri, vergi yükünü yasal holding ve devir modelleriyle kalıcı olarak optimize ettiğinizde yüksek danışmanlık ücreti öder.",
        },
      },
      {
        label: {
          de: "Vertretung vor Finanzamt, Betriebsprüfung (BP) & Vorbehaltsaufgaben nach StBerG",
          en: "Negotiating with tax authorities, defending tax audits & statutory sign-off under StBerG",
          tr: "Vergi dairesi nezdinde temsil, vergi incelemesi savunması ve StBerG kapsamındaki yasal yetkiler",
        },
        zone: "moat",
        pct: 7,
        tools: ["AO-Verfahrensrecht", "BP-Taktik", "StB-Bestellung"],
        move: {
          de: "In strittigen Betriebsprüfungen entscheidet Verhandlungsgeschick mit dem Prüfer – geschützt durch das Steuerberatungsgesetz.",
          en: "Contentious tax audits are won through procedural mastery and negotiation, shielded by Germany's Tax Consultancy Act.",
          tr: "Çekişmeli vergi incelemelerinde sonucu mevzuat hakimiyeti ve denetmenle yürütülen müzakere belirler; bu alan yasa ile korunur.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "E-Rechnungs- & DATEV-Automatisierungs-Meisterschaft",
          en: "E-Invoicing & DATEV Automation Mastery",
          tr: "E-Fatura ve DATEV Otomasyon Uzmanlığı",
        },
        hours: 6,
        impact: {
          de: "80 % weniger Buchungsaufwand",
          en: "80% less manual posting",
          tr: "%80 daha az manuel kayıt yükü",
        },
        tools: ["DATEV Unternehmen online", "Lerndateien", "ZUGFeRD / XRechnung"],
        mission: {
          de: "Richte für ein Muster-Mandat Lerndateien, Regelkontierung und Bank-Automatik so ein, dass die Automatisierungsquote über 80 % steigt.",
          en: "Configure learning rules, auto-coding, and bank-feed matching on a sample client to push straight-through posting above 80%.",
          tr: "Örnek bir müşteri dosyasında öğrenen kurallar ve banka eşleştirmesi kurarak otomatik muhasebeleştirme oranını %80'in üzerine çıkarın.",
        },
        artifact: {
          de: "Kanzlei-Onboarding-Checkliste Fibu 2.0",
          en: "Digital Bookkeeping Onboarding Playbook",
          tr: "Dijital Muhasebe Müşteri Kurulum Rehberi",
        },
      },
      {
        phase: 1,
        title: {
          de: "Prüfsichere GoBD-Verfahrensdokumentation in 90 Minuten",
          en: "Audit-Proof GoBD Procedural Documentation in 90 Minutes",
          tr: "90 Dakikada Denetime Dayanıklı GoBD Süreç Dokümantasyonu",
        },
        hours: 5,
        impact: {
          de: "Zusatzhonorar pro Mandant",
          en: "New billable advisory product",
          tr: "Müşteri başına ek danışmanlık geliri",
        },
        tools: ["GoBD-Template", "IKS-Belegfluss"],
        mission: {
          de: "Erstelle eine modulare GoBD-Verfahrensdokumentation für digitale Kassen- und Rechnungseingangsprozesse im Mittelstand.",
          en: "Create a modular GoBD procedural documentation template for SME digital POS and invoice-ingestion workflows.",
          tr: "KOBİ dijital kasa ve gelen fatura süreçleri için modüler bir GoBD süreç dokümantasyonu şablonu hazırlayın.",
        },
        artifact: {
          de: "GoBD-Musterdokumentation KMU",
          en: "SME GoBD Procedural Template",
          tr: "KOBİ GoBD Süreç Dokümantasyonu Şablonu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Digitale Betriebsprüfungs-Abwehr & Kassen-/Z1-Z3-Datenanalyse",
          en: "Digital Tax Audit Defense & Z1–Z3 Data Pre-Screening",
          tr: "Dijital Vergi İncelemesi Hazırlığı ve Z1–Z3 Veri Ön Taraması",
        },
        hours: 7,
        impact: {
          de: "Keine bösen BP-Überraschungen",
          en: "Zero tax-audit surprises",
          tr: "Vergi incelemesinde sıfır sürpriz",
        },
        tools: ["IDEA-Vorprüfung", "Zeitreihenvergleich", "Chi-Quadrat-Check"],
        mission: {
          de: "Simuliere vorab die typischen Prüfroutinen des Finanzamts (Rohgewinnaufschlag, Kassenfehlbeträge, Lückenanalyse) auf Mandantendaten.",
          en: "Simulate the tax office's digital audit tests (gross-margin swings, cash-register gaps, sequence checks) before an audit starts.",
          tr: "İnceleme başlamadan önce vergi dairesinin dijital testlerini (brüt kâr marjı sapması, kasa açığı, sıra kontrolü) müşteri verisinde simüle edin.",
        },
        artifact: {
          de: "Vorab-BP-Risikobericht",
          en: "Pre-Audit Tax Risk Report",
          tr: "Vergi İncelemesi Öncesi Risk Raporu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Laufende BWA- & Steuerprognose-Beratung statt Vergangenheits-Blick",
          en: "Rolling BWA & Tax-Forecast Advisory Instead of Rearview Reporting",
          tr: "Geçmiş Odaklı Raporlama Yerine Dinamik BWA ve Vergi Öngörü Danışmanlığı",
        },
        hours: 6,
        impact: {
          de: "Hohe Mandantenbindung",
          en: "Strong client retention",
          tr: "Yüksek müşteri bağlılığı ve ek değer",
        },
        tools: ["DATEV Controllingreport", "Steuer-Hochrechnung"],
        mission: {
          de: "Baue ein verständliches Quartals-Cockpit, das Mandanten frühzeitig Steuernachzahlungen und Liquiditätsspielräume zeigt.",
          en: "Build an intuitive quarterly dashboard alerting SME owners early to upcoming tax top-ups and cash-flow headroom.",
          tr: "Şirket sahiplerine yaklaşan vergi ek ödemelerini ve nakit hareket alanını erkenden gösteren anlaşılır bir çeyreklik pano kurun.",
        },
        artifact: {
          de: "Quartals-Steuer- & Liquiditäts-Cockpit",
          en: "Quarterly Tax & Cashflow Briefing",
          tr: "Çeyreklik Vergi ve Nakit Akışı Özeti",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Holding-, GmbH- & Umwandlungs-Gestaltungsfälle meistern",
          en: "Mastering Holding, GmbH & Corporate Reorganization Cases",
          tr: "Holding, GmbH ve Şirket Tür Değişikliği Modellerinde Uzmanlaşma",
        },
        hours: 9,
        impact: {
          de: "Steuerfachwirt / StB-Niveau",
          en: "Senior Tax / StB advisory tier",
          tr: "Kıdemli Uzman / Mali Müşavir düzeyi",
        },
        tools: ["§ 8b KStG", "§ 20/21 UmwStG", "Steuerbelastungsvergleich"],
        mission: {
          de: "Rechne den Steuerbelastungsvergleich Einzelunternehmen vs. operative GmbH mit Holding-Mutter über 10 Jahre sauber durch.",
          en: "Model a complete 10-year effective tax comparison between a sole proprietorship and an operating GmbH with a holding parent.",
          tr: "Şahıs işletmesi ile holding çatısı altındaki operasyonel GmbH yapısının 10 yıllık efektif vergi yükü karşılaştırmasını modelleyin.",
        },
        artifact: {
          de: "Rechtsform- & Holding-Vergleichsmodell",
          en: "Entity & Holding Tax Comparison Model",
          tr: "Şirket Türü ve Holding Vergi Karşılaştırma Modeli",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Aufstieg zum Tax-Tech-Teamlead, Steuerfachwirt oder Steuerberater",
          en: "Advancing to Tax-Tech Lead, Certified Tax Specialist, or StB",
          tr: "Vergi Teknolojileri Liderliği veya Steuerberater Sınav Stratejisi",
        },
        hours: 7,
        impact: {
          de: "65k–115k € Karrierepfad",
          en: "€65k–115k career trajectory",
          tr: "65k–115k € kariyer ve gelir yolu",
        },
        tools: ["Kanzlei-Honorarmodell", "Pauschalpreise nach Wert"],
        mission: {
          de: "Entwirf für deine Kanzlei ein Pauschalhonorar-Paket für digitalisierte Mandanten (weg von der Zeitgebühr nach StBVV-Mindestsatz).",
          en: "Design a value-based retainer package for digitized clients, moving beyond time-starved minimum fee billing.",
          tr: "Dijitalleşmiş müşteriler için saatlik alt tarife yerine değer odaklı sabit aylık danışmanlık (retainer) paketi tasarlayın.",
        },
        artifact: {
          de: "Value-Pricing-Konzept für digitale Kanzleien",
          en: "Digital Tax Firm Value-Pricing Concept",
          tr: "Dijital Mali Müşavirlik Değer Bazlı Ücretlendirme Modeli",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Tax-Tech Consultant / Digitalisierungsbeauftragter in Großkanzleien",
          en: "Tax-Tech Consultant / Tax Digitalization Lead",
          tr: "Vergi Teknolojileri (Tax-Tech) ve Dijitalleşme Danışmanı",
        },
        overlap: 84,
        salaryDelta: "+14.000 € – 24.000 € / Jahr",
        riskDrop: "-44% Risiko",
        missing: ["ERP- & API-Anbindung", "E-Rechnungs-Workflows", "GoBD / Tax CMS"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
      {
        target: {
          de: "Steuerfachwirt / Inhouse Tax Specialist im Konzern oder Mittelstand",
          en: "Certified Senior Tax Specialist / In-House Corporate Tax Manager",
          tr: "Kıdemli Kurum İçi Vergi Uzmanı (In-House Tax Specialist)",
        },
        overlap: 81,
        salaryDelta: "+16.000 € – 32.000 € / Jahr",
        riskDrop: "-39% Risiko",
        missing: ["Konzern-USt / Verrechnungspreise", "SAP FI Tax Codes", "Tax Compliance Management"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "E-Rechnung",
        level: "Kritisch",
        title: {
          de: "Strukturierte E-Rechnungen machen klassische Belegerfassung in Kanzleien zur Auslaufaufgabe",
          en: "Structured B2B e-invoices render manual invoice data entry obsolete across German tax firms",
          tr: "Yapılandırılmış B2B e-faturalar, mali müşavirlik ofislerinde manuel fatura girişini hızla tarihe gömüyor",
        },
        summary: {
          de: "XML-Rechnungsdaten fließen ohne OCR-Fehler direkt in den Buchungsvorschlag.",
          en: "Structured XML invoice data flows straight into ledger proposals without OCR errors.",
          tr: "Yapısal XML fatura verisi OCR hatası olmadan doğrudan muhasebe fişi önerisine akıyor.",
        },
        action: {
          de: "Stelle deine Top-5-Mandanten konsequent auf automatisierte XML-Rechnungseingänge um.",
          en: "Migrate your top 5 bookkeeping clients fully onto automated XML e-invoice ingestion.",
          tr: "En yoğun 5 müşterinizi tam otomatik XML e-fatura kabul iş akışına geçirin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Fachkräftemangel",
        level: "Chance",
        title: {
          de: "Kanzleien überbieten sich bei Gehältern für digitalfitte Steuerfachkräfte & Steuerfachwirte",
          en: "Tax firms outbid each other for digitally fluent tax specialists who can advise clients",
          tr: "Mali müşavirlik ofisleri, dijital sistemlere hakim ve müşteri yönetebilen vergi uzmanları için maaş yarışında",
        },
        summary: {
          de: "Wer DATEV-Automatisierung beherrscht, betreut doppelt so viele Mandate ohne Überstunden – und verhandelt 15–25 % mehr Gehalt.",
          en: "Specialists who master DATEV automation handle twice the client book without overtime — unlocking 15–25% higher pay.",
          tr: "DATEV otomasyonuna hakim uzmanlar fazla mesai yapmadan iki kat portföy yönetiyor ve %15–25 daha yüksek maaş alıyor.",
        },
        action: {
          de: "Miss deine aktuelle Automatisierungsquote in DATEV und nutze sie als Argument im Jahresgespräch.",
          en: "Track your client automation rate in DATEV and bring the productivity metric to your salary review.",
          tr: "DATEV üzerindeki otomasyon oranınızı ölçün ve bu verimlilik artışını maaş görüşmenizde somut kanıt olarak sunun.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Finanzverwaltung",
        level: "Hoch",
        title: {
          de: "Finanzämter verschärfen KI-Risikofilter (RMS) bei Umsatzsteuer- und Kassendaten",
          en: "Tax authorities sharpen AI risk-management filters (RMS) on VAT and cash-register filings",
          tr: "Vergi daireleri KDV ve yazar kasa verilerinde AI tabanlı risk yönetimi filtrelerini (RMS) sıkılaştırıyor",
        },
        summary: {
          de: "Unplausible Vorsteuer- oder Rohgewinn-Sprünge lösen sofort Rückfragen oder Sonderprüfungen aus.",
          en: "Unexplained input-VAT or gross-margin jumps now trigger immediate automated inquiries or special audits.",
          tr: "Açıklanamayan indirilecek KDV veya brüt kâr marjı sıçramaları artık anında otomatik izahat talebi veya özel inceleme başlatıyor.",
        },
        action: {
          de: "Ergänze bei ungewöhnlichen Vorsteuer-Spitzen sofort eine präventive Erläuterung ans Finanzamt.",
          en: "Attach a proactive explanatory note whenever a client's VAT return shows an unusual input-tax spike.",
          tr: "Olağandışı indirilecek KDV artışlarında beyannameyle birlikte vergi dairesine önleyici açıklama notu ekleyin.",
        },
      },
    ],
    faqs: [
      {
        question: "Hat der Beruf Steuerfachangestellte/r durch KI noch Zukunft?",
        answer: "Ja, aber das Berufsbild dreht sich komplett: Das monotone Abtippen von Belegen fällt weg. Dafür fehlen zehntausende Fachkräfte, die digitale Buchhaltungsprozesse steuern, Jahresabschlüsse vorbereiten und Mandanten persönlich betreuen.",
      },
      {
        question: "Was verdient man auf dem Pfad über Steuerfachwirt bis Steuerberater?",
        answer: "Digital starke Steuerfachangestellte erreichen oft 48.000–60.000 €, Steuerfachwirte 60.000–78.000 € und angestellte oder selbstständige Steuerberater 85.000 bis weit über 130.000 €.",
      },
      {
        question: "Welche Skills sind in modernen Steuerkanzleien 2026 am wichtigsten?",
        answer: "DATEV-Automatisierung & Schnittstellenkompetenz, E-Rechnungs-/GoBD-Know-how, sichere Bilanzierung sowie verständliche Mandantenkommunikation.",
      },
    ],
  }),

  buildCareerRole({
    slug: "compliance-aml-officer",
    category: "finance_law",
    badge: "Recht & Compliance",
    title: {
      de: "Compliance, AML & Regulatory Risk Manager (DORA / GwG)",
      en: "Compliance, AML & Regulatory Risk Manager (DORA / AMLR)",
      tr: "Uyum (Compliance), AML & Regülasyon Riski Yöneticisi (DORA / GwG)",
    },
    summary: {
      de: "Level-1-Sanktionslisten-Treffer (False Positives) und Standard-KYC-Dokumentenprüfungen werden per KI drastisch reduziert. Gleichzeitig explodiert im DACH-Finanz- und Industriesektor der Bedarf an Geldwäsche-Beauftragten (AMLA Frankfurt), DORA-Resilienz-Managern und komplexen Ermittlern.",
      en: "Level-1 sanctions false positives and routine KYC file checks are shrinking fast with AI triage. Meanwhile, demand surges across DACH finance and industry for AML officers (under Frankfurt's new AMLA), DORA resilience leads, and complex investigators.",
      tr: "1. seviye yaptırım listesi yanlış alarmları ve rutin KYC belge kontrolleri AI ile hızla azalıyor. Buna karşılık Frankfurt merkezli yeni AB otoritesi AMLA, DORA operasyonel dayanıklılık kuralları ve karmaşık mali suç incelemeleri uzman talebini zirveye taşıyor.",
    },
    salaryNow: "72.000 €",
    salaryAi: "98.000 €",
    uplift: "+36%",
    shiftBadge: {
      de: "Alert-Klicker → Regulatory Architect",
      en: "Alert Triage → Regulatory Architect",
      tr: "Alarm Elemeden Regülasyon Mimarlığına",
    },
    risk: 39,
    tasks: [
      {
        label: {
          de: "Level-1-False-Positives im Sanktions-, PEP- & Adverse-Media-Screening manuell wegklicken",
          en: "Manually clearing Level-1 false positives across sanctions, PEP & adverse-media queues",
          tr: "Yaptırım, PEP ve olumsuz medya taramalarındaki 1. seviye yanlış alarmları (false positive) elle kapatma",
        },
        zone: "automate",
        pct: 87,
        tools: ["Hawk AI", "Napier / ComplyAdvantage", "Entity-Resolution LLMs"],
        move: {
          de: "Verlasse reine Level-1-Screening-Teams – KI-Filter senken False-Positive-Quoten bereits um über 70 %.",
          en: "Move out of pure Level-1 alert-clearing queues — AI entity resolution already cuts false positives by over 70%.",
          tr: "Salt 1. seviye alarm kapatma ekiplerinden çıkın; AI kimlik eşleştirme yanlış alarmları şimdiden %70'ten fazla azaltıyor.",
        },
      },
      {
        label: {
          de: "Standard-KYC-Handelsregisterauszüge & Transparenzregister-Einträge abgleichen",
          en: "Cross-checking standard KYC commercial registry & beneficial ownership extracts",
          tr: "Standart KYC ticaret sicili ve gerçek faydalanıcı (UBO) sicil kayıtlarını karşılaştırma",
        },
        zone: "automate",
        pct: 79,
        tools: ["Kyckr / North Data API", "KYC-Bots", "Automated UBO Graphs"],
        move: {
          de: "Automatisiere Standard-Kunden-Onboarding und fokussiere dich auf verschachtelte Hochrisiko-Eigentümerstrukturen.",
          en: "Automate low-risk onboarding and focus your scrutiny on opaque, multi-jurisdictional ownership structures.",
          tr: "Düşük riskli müşteri kabulünü otomatikleştirin; dikkatinizi çok katmanlı ve sınır ötesi ortaklık yapılarına verin.",
        },
      },
      {
        label: {
          de: "Komplexe Geldwäsche-Typologien, Krypto-Flows & Handelsfinanzierungs-Ketten untersuchen",
          en: "Investigating complex money-laundering typologies, crypto flows & trade-finance webs",
          tr: "Karmaşık kara para aklama tipolojilerini, kripto akışlarını ve dış ticaret finansmanı ağlarını inceleme",
        },
        zone: "augment",
        pct: 36,
        tools: ["Graph Analytics", "Chainalysis", "goAML / FIU Dossier Tools"],
        move: {
          de: "Nutze Netzwerk-Graphen, um Strohmann-Geflechte zu enttarnen, und formuliere gerichtsfeste Verdachtsmeldungen (§ 43 GwG).",
          en: "Use graph analytics to uncover shell networks and craft regulator-grade Suspicious Activity Reports (§ 43 GwG).",
          tr: "Paravan ağları çözmek için ağ analitiğini kullanın ve FIU standartlarında sağlam şüpheli işlem bildirimleri (§ 43 GwG) hazırlayın.",
        },
      },
      {
        label: {
          de: "DORA-IKT-Drittparteienrisiken, Auslagerungsregister & Lieferketten-Compliance steuern",
          en: "Managing DORA ICT third-party risk, outsourcing registers & supply-chain compliance",
          tr: "DORA BİT üçüncü taraf risklerini, dış kaynak kütüklerini ve tedarik zinciri uyumunu yönetme",
        },
        zone: "augment",
        pct: 29,
        tools: ["DORA Register of Information", "MaRisk AT 9", "Third-Party Risk Platforms"],
        move: {
          de: "Die Schnittstelle aus IT-Auslagerung (Cloud/KI-Provider), DORA und BaFin-Aufsicht gehört zu den bestbezahlten Compliance-Nischen.",
          en: "Bridging cloud/AI vendor outsourcing with DORA and BaFin rules is one of the highest-paid compliance niches in DACH.",
          tr: "Bulut ve AI tedarikçi denetimini DORA ve BaFin kurallarıyla birleştirmek DACH bölgesinin en yüksek ücretli uyum nişlerinden biridir.",
        },
        selected: false,
      },
      {
        label: {
          de: "Gesetzlicher Geldwäschebeauftragter (§ 7 GwG) / MaRisk-Compliance-Funktion & BaFin-/AMLA-Prüfungen",
          en: "Statutory MLRO (§ 7 GwG) / MaRisk Compliance Officer & BaFin/AMLA exam leadership",
          tr: "Yasal Uyum Görevlisi (§ 7 GwG / MLRO) sorumluluğu ve BaFin/AMLA denetim liderliği",
        },
        zone: "moat",
        pct: 9,
        tools: ["Risikoanalyse § 5 GwG", "BaFin-Sonderprüfung", "Board Escalation"],
        move: {
          de: "Aufsichtsbehörden verlangen persönlich benannte, zuverlässige Funktionsträger mit direktem Vortragsrecht beim Vorstand.",
          en: "Regulators require personally vetted officers with direct board reporting lines and independent veto authority.",
          tr: "Denetim otoriteleri, doğrudan yönetim kuruluna raporlayan ve bağımsız veto yetkisi olan şahsen atanmış uyum görevlileri şart koşar.",
        },
      },
      {
        label: {
          de: "Interne Sonderuntersuchungen (Whistleblowing / HinSchG), Strafrechts-Schnittstelle & Geschäftsleiter-Beratung",
          en: "Internal investigations (Whistleblowing Act), criminal-law coordination & C-suite counsel",
          tr: "İç soruşturmalar (İhbarcı Koruma Yasası / HinSchG), ceza hukuku koordinasyonu ve üst yönetim danışmanlığı",
        },
        zone: "moat",
        pct: 8,
        tools: ["HinSchG Triage", "Forensic Interviews", "Dawn-Raid Protocol"],
        move: {
          de: "Bei Korruptions- oder Sanktionsverdacht entscheiden Diskretion, Befragungstaktik und Krisenmanagement über Millionenbußgelder.",
          en: "When bribery or sanctions breaches surface, discretion, interview skill, and crisis judgment prevent eight-figure fines.",
          tr: "Rüşvet veya yaptırım ihlali şüphesinde gizlilik, mülakat taktiği ve kriz muhakemesi milyonluk cezaları önler.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "KI-gestütztes Transaction-Monitoring & Alert-Tuning",
          en: "AI-Driven Transaction Monitoring & Alert-Threshold Tuning",
          tr: "AI Destekli İşlem İzleme ve Alarm Eşiği Kalibrasyonu",
        },
        hours: 6,
        impact: {
          de: "-50 % Fehlalarme",
          en: "-50% false-positive load",
          tr: "%-50 yanlış alarm yükü",
        },
        tools: ["Rule vs. ML Typologies", "Precision/Recall Matrix"],
        mission: {
          de: "Dokumentiere ein prüfsicheres Kalibrierungskonzept, wie ein AML-Monitoring-System Fehlalarme senkt, ohne echte Treffer zu übersehen.",
          en: "Draft an audit-ready tuning methodology showing how AML monitoring cuts false positives without missing true risk.",
          tr: "AML izleme sisteminin gerçek riskleri kaçırmadan yanlış alarmları nasıl düşürdüğünü gösteren denetime hazır bir kalibrasyon rehberi yazın.",
        },
        artifact: {
          de: "AML-Model-Tuning-Nachweis",
          en: "AML Alert-Tuning Governance Note",
          tr: "AML Alarm Kalibrasyon Yönetişim Notu",
        },
      },
      {
        phase: 1,
        title: {
          de: "Prüfsichere FIU-Verdachtsmeldungen (§ 43 GwG) strukturieren",
          en: "Structuring Regulator-Grade FIU Suspicious Activity Reports",
          tr: "Denetime Dayanıklı FIU Şüpheli İşlem Bildirimi (§ 43 GwG) Kurgulama",
        },
        hours: 5,
        impact: {
          de: "BaFin-feste Dokumentation",
          en: "BaFin-proof SAR quality",
          tr: "BaFin denetimine tam uyumlu bildirim kalitesi",
        },
        tools: ["goAML Schema", "Chronology Matrix"],
        mission: {
          de: "Entwickle ein 1-Seiten-Entscheidungs- und Begründungsraster für Verdachtsmeldungen vs. dokumentierte Nicht-Meldung.",
          en: "Build a 1-page evidentiary template covering both filed SARs and documented non-filing rationales.",
          tr: "Hem gönderilen şüpheli işlem bildirimleri hem de bildirim yapılmama gerekçeleri için 1 sayfalık kanıt şablonu oluşturun.",
        },
        artifact: {
          de: "GwG-Verdachtsmeldungs-Leitfaden",
          en: "GwG SAR Decision & Rationale Template",
          tr: "GwG Şüpheli İşlem Karar ve Gerekçe Şablonu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "EU-Geldwäschepaket (AMLR / AMLA) Readiness Check",
          en: "EU AML Package (AMLR / AMLA) Readiness Assessment",
          tr: "AB Kara Para Aklama Paketi (AMLR / AMLA) Uyum Analizi",
        },
        hours: 7,
        impact: {
          de: "Top-Thema in Frankfurt & DACH",
          en: "Priority skill across DACH banks",
          tr: "Frankfurt ve DACH finans sektöründe öncelikli yetkinlik",
        },
        tools: ["EU AMLR Gap Matrix", "UBO 25%-Schwellen-Check"],
        mission: {
          de: "Erstelle eine Gap-Analyse zwischen bisherigem deutschem GwG und der direkt geltenden EU-Geldwäscheverordnung (AMLR).",
          en: "Create a practical gap analysis comparing current German GwG workflows against the directly applicable EU AML Regulation.",
          tr: "Mevcut Alman GwG süreçleri ile doğrudan uygulanacak AB Kara Para Aklamayı Önleme Tüzüğü (AMLR) arasında fark analizi hazırlayın.",
        },
        artifact: {
          de: "GwG-zu-AMLR-Gap-Matrix",
          en: "GwG-to-AMLR Transition Matrix",
          tr: "GwG'den AMLR'ye Geçiş Fark Matrisi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "DORA & MaRisk-Auslagerungs-Compliance für Cloud & KI",
          en: "DORA & MaRisk Third-Party Compliance for Cloud & AI Vendors",
          tr: "Bulut ve AI Tedarikçileri İçin DORA ve MaRisk Dış Kaynak Uyumu",
        },
        hours: 7,
        impact: {
          de: "Brücke zwischen Recht & IT",
          en: "High-value Legal-IT bridge",
          tr: "Hukuk ve BT arasında yüksek değerli köprü",
        },
        tools: ["DORA Art. 28–30", "Exit-Strategie-Prüfung"],
        mission: {
          de: "Prüfe einen kritischen Cloud-/KI-Dienstleistervertrag auf alle Pflichtklauseln nach DORA (Prüfrechte, Sub-Auslagerung, Exit-Plan).",
          en: "Audit a critical cloud/AI vendor contract against mandatory DORA clauses (audit rights, sub-outsourcing, exit plan).",
          tr: "Kritik bir bulut/AI tedarikçi sözleşmesini zorunlu DORA maddeleri (denetim hakkı, alt yüklenici, çıkış planı) açısından inceleyin.",
        },
        artifact: {
          de: "DORA-Vertragsklausel-Prüfraster",
          en: "DORA ICT Vendor Clause Scorecard",
          tr: "DORA BİT Tedarikçi Sözleşme Kontrol Karnesi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Unternehmensweite Risikoanalyse (§ 5 GwG / CMS) modernisieren",
          en: "Modernizing Enterprise-Wide Risk Assessments (§ 5 GwG / CMS)",
          tr: "Kurum Çapında Risk Analizini (§ 5 GwG / CMS) Modernleştirme",
        },
        hours: 8,
        impact: {
          de: "Head-of-Compliance-Skill",
          en: "Head-of-Compliance capability",
          tr: "Uyum Direktörlüğü yetkinliği",
        },
        tools: ["Inherent vs. Residual Risk", "KRI-Dashboard"],
        mission: {
          de: "Verknüpfe Kunden-, Produkt-, Länder- und Vertriebskanal-Risiken zu einer dynamischen Residual-Risiko-Heatmap für den Vorstand.",
          en: "Connect customer, product, geographic, and channel risks into a dynamic residual-risk heatmap for executive sign-off.",
          tr: "Müşteri, ürün, ülke ve kanal risklerini yönetim kurulu onayı için dinamik bir artık risk ısı haritasında birleştirin.",
        },
        artifact: {
          de: "Dynamische GwG-/Compliance-Risikoanalyse",
          en: "Dynamic Enterprise Compliance Risk Heatmap",
          tr: "Dinamik Kurumsal Uyum Risk Isı Haritası",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "BaFin-/AMLA-Sonderprüfungs- & Krisen-Playbook",
          en: "BaFin/AMLA Special Audit & Regulatory Crisis Playbook",
          tr: "BaFin/AMLA Özel Denetim ve Regülasyon Krizi Rehberi",
        },
        hours: 6,
        impact: {
          de: "95k–135k € MLRO-Zielband",
          en: "€95k–135k MLRO target band",
          tr: "95k–135k € MLRO hedef gelir bandı",
        },
        tools: ["§ 44 KWG Prüfungsbegleitung", "Remediation Plan"],
        mission: {
          de: "Entwirf einen 30-60-90-Tage-Maßnahmenplan zur Abarbeitung schwerwiegender Feststellungen (F3/F4) aus einer Aufsichtsprüfung.",
          en: "Draft a 30-60-90-day remediation plan addressing high-severity F3/F4 findings from a supervisory audit.",
          tr: "Denetim otoritesinin yüksek önem dereceli (F3/F4) bulgularını kapatmak için 30-60-90 günlük eylem planı hazırlayın.",
        },
        artifact: {
          de: "Regulatory-Remediation-Steuerungsplan",
          en: "Supervisory Findings Remediation Roadmap",
          tr: "Denetim Bulguları İyileştirme Yol Haritası",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Geldwäschebeauftragter (MLRO) / Deputy MLRO bei Banken, FinTechs & KVG",
          en: "Money Laundering Reporting Officer (MLRO) at Banks, FinTechs & Asset Managers",
          tr: "Banka, FinTech ve Portföy Yönetim Şirketlerinde Yasal Uyum Görevlisi (MLRO)",
        },
        overlap: 88,
        salaryDelta: "+20.000 € – 38.000 € / Jahr",
        riskDrop: "-43% Risiko",
        missing: ["AMLA / EU-AMLR Praxis", "BaFin-Kommunikation", "Model Governance für AML-KI"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
      {
        target: {
          de: "DORA- & Non-Financial-Risk-Manager (IKT- & Auslagerungssteuerung)",
          en: "DORA & Non-Financial Risk Governance Manager",
          tr: "DORA ve Finansal Olmayan Risk Yönetişimi Müdürü",
        },
        overlap: 79,
        salaryDelta: "+18.000 € – 30.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["DORA IKT-Drittparteien", "MaRisk AT 9", "Operational Resilience Testing"],
        timeframe: { de: "60–75 Tage", en: "60–75 days", tr: "60–75 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "AMLA Frankfurt",
        level: "Chance",
        title: {
          de: "Aufbau der EU-Geldwäschebehörde AMLA in Frankfurt zieht hunderte Top-Spezialisten an",
          en: "Build-up of the EU Anti-Money Laundering Authority (AMLA) in Frankfurt sparks intense hiring",
          tr: "Frankfurt'ta AB Kara Para Aklamayı Önleme Otoritesi'nin (AMLA) yükselişi yüzlerce uzman için talep yaratıyor",
        },
        summary: {
          de: "Banken, Versicherer und Krypto-Dienstleister rüsten ihre Compliance-Teams massiv für direkte EU-Prüfungen auf.",
          en: "Banks, insurers, and crypto-asset providers are upgrading compliance teams ahead of direct EU supervision.",
          tr: "Bankalar, sigortacılar ve kripto varlık sağlayıcıları doğrudan AB denetimlerine karşı uyum ekiplerini hızla güçlendiriyor.",
        },
        action: {
          de: "Schärfe dein LinkedIn-Profil gezielt auf EU-AMLR, grenzüberschreitende Typologien und Englisch-Verhandlungssicherheit.",
          en: "Highlight EU AMLR readiness, cross-border typologies, and English regulatory fluency on your profile.",
          tr: "Profilinizde AB AMLR uyumu, sınır ötesi mali suç tipolojileri ve İngilizce regülasyon yetkinliğini öne çıkarın.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "KYC-Operations",
        level: "Kritisch",
        title: {
          de: "Reine KYC-Sachbearbeiter-Teams in Nearshore- und Service-Gesellschaften schrumpfen deutlich",
          en: "Pure KYC document-checking service centers face steep AI-driven headcount reductions",
          tr: "Salt KYC evrak kontrolü yapan operasyon merkezlerinde AI kaynaklı ciddi kadro daralması yaşanıyor",
        },
        summary: {
          de: "Standard-Dokumentenabgleich wird zur vollautomatischen API-Strecke – menschliche Prüfer bearbeiten nur noch komplexe Eskalationen.",
          en: "Standard registry matching is now an automated API flow — humans only review complex high-risk escalations.",
          tr: "Standart sicil karşılaştırması artık otomatik API akışına dönüştü; uzmanlar yalnızca karmaşık yüksek riskli dosyaları inceliyor.",
        },
        action: {
          de: "Wechsle intern von First-Line-KYC-Ops in Second-Line-Advisory, Policy oder Forensik.",
          en: "Transition internally from first-line KYC operations into second-line policy, assurance, or investigations.",
          tr: "Kurum içinde 1. hat KYC operasyonundan 2. hat politika, denetim veya adli inceleme ekibine geçin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Sanktionen & Export",
        level: "Hoch",
        title: {
          de: "Umgehungsgeschäfte über Drittstaaten bringen auch Industrie-Compliance ins Visier des Zolls",
          en: "Third-country sanctions circumvention puts German industrial exporters under intense customs scrutiny",
          tr: "Üçüncü ülkeler üzerinden yaptırım delme girişimleri Alman sanayi ihracatçılarını gümrük denetiminin odağına sokuyor",
        },
        summary: {
          de: "Maschinenbau und Elektronikhersteller suchen dringend Trade- & Sanctions-Compliance-Experten.",
          en: "Machinery and electronics manufacturers urgently seek trade and sanctions compliance managers.",
          tr: "Makine ve elektronik üreticileri acil olarak dış ticaret ve yaptırım uyumu uzmanları arıyor.",
        },
        action: {
          de: "Prüfe, wie Endverbleibserklärungen und Dual-Use-Güter in Sanktions-Workflows überwacht werden.",
          en: "Review how end-user certificates and dual-use goods are screened against circumvention red flags.",
          tr: "Son kullanıcı sertifikalarının ve çift kullanımlı ürünlerin yaptırım delme sinyallerine karşı nasıl izlendiğini inceleyin.",
        },
      },
    ],
    faqs: [
      {
        question: "Wird Compliance durch KI wegautomatisiert?",
        answer: "Nur das stupide Abklicken von Fehlalarmen im Screening. Gleichzeitig wächst die Regulierungsdichte durch EU-Geldwäschepaket (AMLA), DORA, Sanktionsrecht und AI Act so stark, dass qualifizierte Compliance-Manager im DACH-Raum Mangelware bleiben.",
      },
      {
        question: "Braucht man als Compliance- oder AML-Officer zwingend zwei juristische Staatsexamina?",
        answer: "Nein. Viele erfolgreiche Geldwäschebeauftragte und Regulatory-Risk-Manager kommen aus Wirtschaftsrecht (LL.B./LL.M.), BWL, Banking, Wirtschaftsprüfung oder Kriminalistik/Forensik.",
      },
      {
        question: "Was verdienen erfahrene AML- & DORA-Compliance-Manager in Deutschland?",
        answer: "Senior-Spezialisten liegen meist zwischen 80.000 € und 105.000 €, benannte Geldwäschebeauftragte (MLRO) und Head-of-Compliance-Rollen häufig zwischen 110.000 € und 150.000 €.",
      },
    ],
  }),

  buildCareerRole({
    slug: "datenschutz-ai-governance",
    category: "finance_law",
    badge: "AI Act & DSGVO",
    title: {
      de: "Datenschutzbeauftragter & AI-Governance-Jurist / Spezialist",
      en: "Data Protection Officer (DPO) & AI Governance Counsel",
      tr: "Veri Koruma Görevlisi (DPO) & Yapay Zeka Yönetişimi Uzmanı",
    },
    summary: {
      de: "Standard-Datenschutzerklärungen, Cookie-Banner-Texte und einfache AV-Verträge nach Art. 28 DSGVO entstehen heute auf Knopfdruck. Massiv im Aufwind ist die Doppelrolle aus Datenschutz und EU-AI-Act-Governance: Hochrisiko-Klassifizierung, Betriebsrat-Mitbestimmung und Freigabe produktiver Unternehmens-KI.",
      en: "Boilerplate privacy policies, cookie notices, and standard Art. 28 GDPR processor addenda are now generated in minutes. Massive growth sits in combining GDPR with EU AI Act governance: high-risk system audits, works-council co-determination, and production AI sign-off.",
      tr: "Standart aydınlatma metinleri, çerez bildirimleri ve rutin KVKK/DSGVO veri işleyen sözleşmeleri artık dakikalar içinde üretiliyor. Asıl büyük sıçrama; veri korumayı AB Yapay Zeka Yasası (AI Act) yönetişimi, işçi konseyi süreçleri ve canlı AI sistem onaylarıyla birleştiren uzmanlıkta yaşanıyor.",
    },
    salaryNow: "74.000 €",
    salaryAi: "104.000 €",
    uplift: "+41%",
    shiftBadge: {
      de: "Cookie-Polizei → AI-Enabler",
      en: "GDPR Checklists → AI Enabler",
      tr: "Form Kontrolünden AI Yönetişimine",
    },
    risk: 31,
    tasks: [
      {
        label: {
          de: "Standard-AV-Verträge (Art. 28 DSGVO), Geheimhaltungsvereinbarungen & Website-Datenschutztexte prüfen",
          en: "Reviewing standard Art. 28 GDPR DPAs, NDAs & website privacy notices",
          tr: "Standart Madde 28 DSGVO veri işleme sözleşmelerini, gizlilik anlaşmalarını ve web aydınlatma metinlerini inceleme",
        },
        zone: "automate",
        pct: 84,
        tools: ["Legal Playbook AI", "OneTrust / HeyData", "DPA Clause Scanners"],
        move: {
          de: "Automatisiere Standard-AVV-Prüfungen über eine klare Klausel-Ampel, damit du nicht zum Flaschenhals für den Einkauf wirst.",
          en: "Automate routine DPA reviews with a red/amber/green clause playbook so you never bottleneck procurement.",
          tr: "Satın alma süreçlerinde darboğaz olmamak için standart veri işleme sözleşmelerini kırmızı/sarı/yeşil kloz matrisiyle otomatikleştirin.",
        },
      },
      {
        label: {
          de: "Verzeichnis von Verarbeitungstätigkeiten (VVT) & Auskunftsersuchen (Art. 15 DSGVO) pflegen",
          en: "Maintaining Records of Processing Activities (RoPA) & handling routine Art. 15 DSARs",
          tr: "Veri işleme envanterini (VVT/RoPA) güncelleme ve rutin Madde 15 veri sahibi başvurularını yanıtlama",
        },
        zone: "automate",
        pct: 78,
        tools: ["Data Mapping Scanners", "DSAR Automation", "Caralegal / DataGuard"],
        move: {
          de: "Ersetze manuelle Excel-VVTs durch automatisierte System-Inventare für Datenflüsse und KI-Modelle.",
          en: "Replace manual Excel RoPA sheets with automated system discovery covering both personal data and AI models.",
          tr: "Manuel Excel envanterlerini hem kişisel verileri hem de AI modellerini kapsayan otomatik sistem haritalarıyla değiştirin.",
        },
      },
      {
        label: {
          de: "Kombinierte Datenschutz-Folgenabschätzung (DSFA) & Grundrechte-Prüfung (FRIA) nach EU AI Act durchführen",
          en: "Conducting integrated GDPR DPIAs & EU AI Act Fundamental Rights Impact Assessments (FRIA)",
          tr: "Entegre DSGVO Veri Koruma Etki Analizi (DPIA) ve AB AI Act Temel Haklar Etki Değerlendirmesi (FRIA) yürütme",
        },
        zone: "augment",
        pct: 34,
        tools: ["EU AI Act Annex III Matrix", "ISO/IEC 42001", "NIST AI RMF"],
        move: {
          de: "Wer DSFA und AI-Act-Pflichten in EINEM schlanken Prüfprozess vereint, wird zum gefragtesten Berater für Produkt- und IT-Teams.",
          en: "Specialists who unify GDPR DPIA and AI Act conformity into a single lean workflow become indispensable to product teams.",
          tr: "DSGVO etki analizi ile AI Act uygunluğunu tek ve yalın bir onay sürecinde birleştirenler ürün ekiplerinin vazgeçilmezi olur.",
        },
      },
      {
        label: {
          de: "Technische Schutzleitplanken für Unternehmens-LLMs (PII-Redaction, EU-Hosting, Zero-Data-Retention) definieren",
          en: "Defining technical guardrails for enterprise LLMs (PII redaction, EU hosting, zero-data-retention)",
          tr: "Kurumsal LLM sistemleri için teknik güvenlik korkulukları (PII maskeleme, AB barındırma, sıfır veri saklama) tanımlama",
        },
        zone: "augment",
        pct: 26,
        tools: ["Azure OpenAI EU / Bedrock", "Presidio PII", "Prompt/RAG Guardrails"],
        move: {
          de: "Sage nicht pauschal 'Nein' zu KI – zeige konkret, mit welcher Architektur ein Use Case rechtskonform live gehen kann.",
          en: "Never default to a blanket 'no' — specify the exact architecture that lets an AI use case launch legally.",
          tr: "Yapay zekaya toptan 'hayır' demek yerine bir kullanım senaryosunun hangi mimariyle yasal olarak canlıya çıkabileceğini gösterin.",
        },
        selected: false,
      },
      {
        label: {
          de: "Betriebsvereinbarungen zu KI & Leistungsüberwachung (§ 87 Abs. 1 Nr. 6 BetrVG) mit Betriebsräten verhandeln",
          en: "Negotiating AI framework agreements with German works councils (§ 87(1)(6) BetrVG)",
          tr: "Alman işçi konseyleriyle (§ 87 Abs. 1 Nr. 6 BetrVG) yapay zeka çerçeve işyeri sözleşmelerini müzakere etme",
        },
        zone: "moat",
        pct: 9,
        tools: ["KI-Rahmenbetriebsvereinbarung", "Einigungsstellen-Praxis", "Mitbestimmungs-Taktik"],
        move: {
          de: "In Deutschland geht kein großes KI-Tool ohne Betriebsrat live – wer diese Verhandlungen löst, spart Konzernen Monate.",
          en: "In Germany, no major workplace AI tool ships without works-council sign-off — solving this saves enterprises months.",
          tr: "Almanya'da işçi konseyi onayı olmadan hiçbir büyük kurumsal AI aracı devreye giremez; bu müzakereyi çözen uzman şirketlere aylar kazandırır.",
        },
      },
      {
        label: {
          de: "Krisenmanagement bei Datenpannen (72h-Meldung Art. 33 DSGVO), Aufsichtsbehörden-Verfahren & gesetzliche DSB-Stellung",
          en: "72-hour data-breach crisis response (Art. 33 GDPR), supervisory defense & statutory DPO role",
          tr: "Veri ihlali kriz yönetimi (72 saat bildirimi Madde 33 DSGVO), otorite savunması ve yasal DPO konumu",
        },
        zone: "moat",
        pct: 7,
        tools: ["Incident Command", "BfDI / Landes-LDA", "Kündigungsschutz § 38 BDSG"],
        move: {
          de: "Unter Cyberangriff-Stress im Stundentakt über Meldepflichten und Haftung zu entscheiden bleibt reine menschliche Führungsarbeit.",
          en: "Making high-stakes breach notification calls hour by hour during a cyberattack remains pure human leadership.",
          tr: "Siber saldırı baskısı altında saatlik bildirim ve sorumluluk kararları vermek tamamen insani liderlik işidir.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "EU AI Act Klassifizierungs- & Inventar-Engine",
          en: "EU AI Act Risk-Classification & Inventory Engine",
          tr: "AB Yapay Zeka Yasası Risk Sınıflandırma ve Envanter Sistemi",
        },
        hours: 6,
        impact: {
          de: "Sofortige AI-Act-Übersicht",
          en: "Instant AI Act visibility",
          tr: "Anında AI Act uyumluluk görünürlüğü",
        },
        tools: ["Art. 5 Verbotene Praktiken", "Anhang III Hochrisiko", "Art. 50 Transparenz"],
        mission: {
          de: "Baue einen 10-Fragen-Entscheidungsbaum, der jeden KI-Anwendungsfall im Unternehmen sauber nach AI-Act-Risikoklasse und Rolle (Anbieter vs. Betreiber) einstuft.",
          en: "Build a 10-question decision tree classifying any internal AI use case by AI Act risk tier and operator vs. provider role.",
          tr: "Şirket içi her AI kullanım senaryosunu AI Act risk sınıfına ve sağlayıcı/kullanıcı rolüne göre ayıran 10 soruluk bir karar ağacı kurun.",
        },
        artifact: {
          de: "AI-Act-Klassifizierungs-Matrix",
          en: "EU AI Act Triage & Role Matrix",
          tr: "AB AI Act Sınıflandırma ve Rol Matrisi",
        },
      },
      {
        phase: 1,
        title: {
          de: "Fast-Track-Playbook für KI-Auftragsverarbeitung & Cloud-Verträge",
          en: "Fast-Track Playbook for AI Vendor & Cloud Contracts",
          tr: "AI Tedarikçi ve Bulut Sözleşmeleri Hızlı İnceleme Rehberi",
        },
        hours: 5,
        impact: {
          de: "Prüfung in 20 Min. statt 2 Wochen",
          en: "Vendor review in 20 min vs. 2 weeks",
          tr: "2 hafta yerine 20 dakikada tedarikçi incelemesi",
        },
        tools: ["Art. 28 DSGVO", "Training-Opt-Out-Klauseln", "EU-US DPF / SCC"],
        mission: {
          de: "Definiere die 12 unverhandelbaren Prüfpunkte für SaaS-Tools mit integrierter KI (Modelltraining mit Kundendaten, Subprozessoren, Löschkonzept).",
          en: "Define the 12 non-negotiable review checkpoints for AI-enabled SaaS tools (model training opt-out, subprocessors, retention).",
          tr: "AI özellikli SaaS araçları için vazgeçilmez 12 kontrol maddesini (müşteri verisiyle eğitim yasağı, alt işleyenler, silme politikası) belirleyin.",
        },
        artifact: {
          de: "KI-SaaS-Einkaufs-Prüfliste",
          en: "AI SaaS Vendor Legal Scorecard",
          tr: "AI SaaS Tedarikçi Hukuki Kontrol Karnesi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Kombinierte DSFA + AI-Act-Konformitätsprüfung (One-Stop-Assessment)",
          en: "Combined GDPR DPIA + AI Act Conformity One-Stop Assessment",
          tr: "Birleşik DSGVO DPIA ve AI Act Uygunluk Değerlendirmesi",
        },
        hours: 8,
        impact: {
          de: "Halbierter Bürokratieaufwand",
          en: "50% less governance friction",
          tr: "Yönetişim bürokrasisinde %50 azalma",
        },
        tools: ["Art. 35 DSGVO", "Art. 27 AI Act FRIA", "Bias & Human Oversight"],
        mission: {
          de: "Entwirf eine einzige integrierte Prüfvorlage für ein KI-gestütztes Bewerber-Screening (Hochrisiko nach Anhang III AI Act + Beschäftigtendatenschutz).",
          en: "Draft a single integrated impact assessment for an AI recruiting tool covering Annex III high-risk rules and employee privacy.",
          tr: "AI destekli işe alım aracı için Ek III yüksek risk kurallarını ve çalışan verisi korumasını tek belgede birleştiren bir etki analizi hazırlayın.",
        },
        artifact: {
          de: "Integrierte DSFA-FRIA-Vorlage",
          en: "Integrated DPIA & FRIA Template",
          tr: "Entegre DPIA ve FRIA Değerlendirme Şablonu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Muster-Rahmenbetriebsvereinbarung für Generative KI",
          en: "Model Works-Council Framework Agreement for Generative AI",
          tr: "Üretken Yapay Zeka İçin Örnek İşçi Konseyi Çerçeve Sözleşmesi",
        },
        hours: 6,
        impact: {
          de: "DACH-Alleinstellungsmerkmal",
          en: "Unique German market moat",
          tr: "Alman pazarında benzersiz uzmanlık avantajı",
        },
        tools: ["§ 87 BetrVG", "§ 90 BetrVG", "Ampel-Freigabeverfahren"],
        mission: {
          de: "Formuliere eine praxistaugliche Rahmenbetriebsvereinbarung, die Leistungs-/Verhaltenskontrolle ausschließt und schnelle Tool-Piloten per Ampelsystem erlaubt.",
          en: "Draft a pragmatic works-council framework agreement barring covert employee monitoring while enabling fast green-light AI pilots.",
          tr: "Gizli çalışan performans takibini yasaklarken yeşil ışık sistemiyle hızlı AI pilotlarına izin veren pratik bir işyeri çerçeve sözleşmesi yazın.",
        },
        artifact: {
          de: "KI-Rahmen-BV-Entwurf",
          en: "GenAI Works-Council Framework Draft",
          tr: "Üretken AI İşçi Konseyi Çerçeve Sözleşme Taslağı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "ISO/IEC 42001 AI Management System & Art.-4-Schulungskonzept",
          en: "ISO/IEC 42001 AI Management System & Art. 4 AI Literacy Rollout",
          tr: "ISO/IEC 42001 AI Yönetim Sistemi ve Madde 4 AI Okuryazarlığı Programı",
        },
        hours: 8,
        impact: {
          de: "Zertifizierbare Governance",
          en: "Audit-certified AI governance",
          tr: "Sertifikalandırılabilir kurumsal AI yönetişimi",
        },
        tools: ["ISO/IEC 42001", "Art. 4 AI Act", "AI Policy Board"],
        mission: {
          de: "Baue eine unternehmensweite KI-Richtlinie inklusive rollenbasiertem Pflicht-Kompetenznachweis nach Art. 4 EU AI Act auf.",
          en: "Architect a company-wide AI usage policy paired with role-based AI literacy attestation under Art. 4 EU AI Act.",
          tr: "AB AI Act Madde 4 kapsamında rol bazlı yetkinlik kanıtını da içeren kurum çapında bir yapay zeka kullanım politikası kurgulayın.",
        },
        artifact: {
          de: "Enterprise-AI-Governance-Handbuch",
          en: "Enterprise AI Governance Manual",
          tr: "Kurumsal AI Yönetişim El Kitabı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Chief Privacy & AI Governance Officer Positionierung",
          en: "Positioning as Chief Privacy & AI Governance Officer",
          tr: "Veri Koruma ve AI Yönetişim Liderliği (Head of AI Governance)",
        },
        hours: 6,
        impact: {
          de: "100k–140k € Zielband",
          en: "€100k–140k target band",
          tr: "100k–140k € hedef gelir bandı",
        },
        tools: ["Executive Risk Reporting", "Bußgeld-Haftungsmatrix (bis 35 Mio. € / 7 %)"],
        mission: {
          de: "Erstelle ein 1-Seiten-Vorstands-Dashboard mit Anzahl produktiver KI-Systeme, offenen Hochrisiko-Freigaben und Restrisiko-Status.",
          en: "Create a 1-page board dashboard tracking live AI systems, pending high-risk sign-offs, and residual compliance posture.",
          tr: "Canlı AI sistem sayısını, bekleyen yüksek risk onaylarını ve artık uyum riskini gösteren 1 sayfalık yönetim kurulu panosu hazırlayın.",
        },
        artifact: {
          de: "Vorstands-Dashboard AI & Privacy",
          en: "Board AI & Privacy Risk Cockpit",
          tr: "Yönetim Kurulu AI ve Veri Gizliliği Panosu",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Head of AI Governance & Responsible AI (Konzern / Tech / Bank)",
          en: "Head of AI Governance & Responsible AI (Enterprise / FinTech)",
          tr: "Yapay Zeka Yönetişimi ve Sorumlu AI Lideri (Kurumsal / FinTech)",
        },
        overlap: 85,
        salaryDelta: "+22.000 € – 40.000 € / Jahr",
        riskDrop: "-42% Risiko",
        missing: ["EU AI Act Konformität", "LLM-Architektur-Grundlagen", "ISO/IEC 42001"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
      {
        target: {
          de: "Externer Datenschutz- & KI-Beauftragter (Mandats-Portfolio für KMU)",
          en: "Fractional External DPO & AI Officer (Multi-Client SME Retainer)",
          tr: "Dış Kaynaklı Veri Koruma ve AI Danışmanı (Çoklu KOBİ Portföyü)",
        },
        overlap: 89,
        salaryDelta: "+25.000 € – 50.000 € / Jahr",
        riskDrop: "-37% Risiko",
        missing: ["Mandanten-Skalierung", "Pauschal-Retainer", "Art.-4-Schulungspakete"],
        timeframe: { de: "60 Tage", en: "60 days", tr: "60 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "EU AI Act",
        level: "Chance",
        title: {
          de: "Scharfschaltung der EU-AI-Act-Hochrisiko- und Transparenzpflichten löst Beratungswelle im Mittelstand aus",
          en: "Full enforcement of EU AI Act high-risk and transparency rules triggers a wave of SME advisory demand",
          tr: "AB Yapay Zeka Yasası yüksek risk ve şeffaflık kurallarının yürürlüğü KOBİ'lerde büyük bir danışmanlık dalgası başlattı",
        },
        summary: {
          de: "Fast jedes Unternehmen überträgt AI-Governance direkt an den bestehenden Datenschutzbeauftragten – mit sattem Gehaltsplus.",
          en: "Most DACH companies hand AI governance directly to their existing DPO — unlocking substantial compensation uplifts.",
          tr: "DACH şirketlerinin çoğu AI yönetişim sorumluluğunu yüksek maaş artışıyla doğrudan mevcut veri koruma görevlilerine veriyor.",
        },
        action: {
          de: "Biete deiner Geschäftsführung proaktiv die Übernahme des AI-Act-Registers an.",
          en: "Proactively pitch owning the company's EU AI Act system inventory to leadership.",
          tr: "Şirket yönetimine AB AI Act sistem envanteri sorumluluğunu üstlenmeyi proaktif olarak teklif edin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Legal-SaaS",
        level: "Kritisch",
        title: {
          de: "Billig-Abos für Standard-DSGVO-Pakete drücken Honorare reiner Vorlagen-Datenschützer",
          en: "Low-cost compliance SaaS subscriptions squeeze fees for template-only external DPOs",
          tr: "Düşük fiyatlı uyum yazılımları, yalnızca hazır şablon satan klasik dış veri koruma uzmanlarının gelirini baskılıyor",
        },
        summary: {
          de: "Für generische Mustertexte und Standard-Schulungsvideos zahlt kein KMU mehr hohe Tagessätze.",
          en: "SMEs no longer pay high day rates for generic privacy templates and canned training videos.",
          tr: "KOBİ'ler artık jenerik gizlilik şablonları ve hazır eğitim videoları için yüksek günlük danışmanlık ücreti ödemiyor.",
        },
        action: {
          de: "Positioniere dein Angebot auf individuelle KI-Freigaben, Cloud-Architektur und Betriebsrats-Einigung.",
          en: "Reposition around tailored AI system sign-offs, cloud architecture checks, and works-council alignment.",
          tr: "Hizmetinizi özel AI sistem onayları, bulut mimarisi kontrolü ve işçi konseyi uzlaşısı etrafında konumlandırın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Schatten-KI",
        level: "Hoch",
        title: {
          de: "Datenschutzaufsichtsbehörden prüfen gezielt ungenehmigte Schatten-KI mit Kundendaten",
          en: "German data protection authorities audit firms over unauthorized shadow AI handling customer data",
          tr: "Alman veri koruma otoriteleri müşteri verisi işleyen izinsiz 'gölge AI' kullanımını mercek altına alıyor",
        },
        summary: {
          de: "Fehlende sichere Alternativen im Unternehmen führen fast immer zu unkontrollierten Datenabflüssen durch Mitarbeitende.",
          en: "Banning AI without offering a compliant internal alternative virtually guarantees shadow-AI data leaks.",
          tr: "Şirket içinde güvenli bir alternatif sunmadan AI'yı yasaklamak, kontrolsüz veri sızıntılarını neredeyse kesinleştiriyor.",
        },
        action: {
          de: "Führe einen freigegebenen EU-gehosteten KI-Workspace ein, statt nur Verbots-Mails zu verschicken.",
          en: "Roll out an approved EU-hosted AI workspace instead of sending punitive ban emails.",
          tr: "Sadece yasaklayıcı e-postalar göndermek yerine onaylı ve AB sunuculu güvenli bir AI çalışma alanı devreye alın.",
        },
      },
    ],
    faqs: [
      {
        question: "Werden Datenschutzbeauftragte in Deutschland zu AI-Governance-Beauftragten?",
        answer: "In über 70 % der DACH-Unternehmen wächst beides zusammen: Weil Datenschutzbeauftragte bereits Systeminventare, Risikofolgenabschätzungen und Betriebsrats-Abstimmungen beherrschen, sind sie die logische Besetzung für den EU AI Act.",
      },
      {
        question: "Welche Zertifizierungen lohnen sich für Datenschutz & AI Governance 2026?",
        answer: "Neben klassischer Fachkunde (TÜV/GDD/CIPP-E) setzen vor allem AIGP (IAPP AI Governance Professional) und ISO/IEC-42001-Lead-Implementer/-Auditor-Nachweise starke Gehaltssignale.",
      },
      {
        question: "Ist der Kündigungsschutz als benannter Datenschutzbeauftragter weiterhin ein Vorteil?",
        answer: "Ja – bei Pflichtbenennung greift in Deutschland weiterhin der besondere Abberufungs- und Kündigungsschutz nach § 38 i. V. m. § 6 Abs. 4 BDSG.",
      },
    ],
  }),

  buildCareerRole({
    slug: "einkauf-procurement",
    category: "business_design",
    badge: "Einkauf & Beschaffung",
    title: {
      de: "Strategischer Einkäufer & Procurement Manager",
      en: "Strategic Buyer & Procurement Manager",
      tr: "Stratejik Satın Alma & Tedarik Yöneticisi",
    },
    summary: {
      de: "Operative Bestellabwicklung (BANF-zu-Bestellung), C-Teile-Nachverhandlungen per Verhandlungs-Bot und Angebotsvergleiche laufen zunehmend autonom. Hoch bezahlt werden Warengruppenstrategie, Should-Cost-Engineering, Lieferketten-Resilienz (Dual Sourcing / CBAM) und harte Jahresgespräche mit Schlüssellieferanten.",
      en: "Operational PO processing, tail-spend bot negotiations, and initial RFQ comparisons are automating rapidly. Top compensation concentrates in category strategy, should-cost engineering, supply resilience (dual sourcing / CBAM), and high-stakes Tier-1 negotiations.",
      tr: "Operasyonel sipariş takibi, düşük hacimli alımlarda otonom pazarlık botları ve ilk teklif karşılaştırmaları hızla otomatikleşiyor. Yüksek gelir; kategori stratejisi, hedef maliyet analizi (should-cost), tedarik esnekliği (CBAM / çift kaynak) ve kritik tedarikçi müzakerelerinde toplanıyor.",
    },
    salaryNow: "62.000 €",
    salaryAi: "84.000 €",
    uplift: "+35%",
    shiftBadge: {
      de: "Bestell-Abwickler → Value & Risk Buyer",
      en: "PO Chaser → Category & Risk Strategist",
      tr: "Sipariş Takibinden Kategori Stratejisine",
    },
    risk: 46,
    tasks: [
      {
        label: {
          de: "Bedarfsanforderungen (BANF) in Bestellungen umwandeln, Auftragsbestätigungen mahnen & Stammdaten pflegen",
          en: "Converting purchase requisitions to POs, chasing order confirmations & maintaining vendor master data",
          tr: "Satın alma taleplerini siparişe dönüştürme, sipariş teyitlerini takip etme ve tedarikçi ana verilerini güncelleme",
        },
        zone: "automate",
        pct: 89,
        tools: ["SAP Ariba / S/4HANA", "Celonis Execution Apps", "Lhotse / Hivebuy"],
        move: {
          de: "Wechsle konsequent vom operativen Einkauf (Dispo/Sachbearbeitung) in den strategischen Warengruppen- oder Projekteinkauf.",
          en: "Move decisively out of operational PO processing into strategic category or project procurement.",
          tr: "Operasyonel sipariş memurluğundan hızla stratejik kategori veya proje satın alma rollerine geçin.",
        },
      },
      {
        label: {
          de: "Angebote (RfQ) für C-Teile & indirekte Bedarfe einholen, tabellarisch vergleichen & nachverhandeln",
          en: "Running tail-spend RFQs, compiling bid comparison sheets & conducting automated micro-negotiations",
          tr: "C grubu ve dolaylı alımlar için teklif toplama (RfQ), karşılaştırma tablosu hazırlama ve rutin fiyat pazarlığı yapma",
        },
        zone: "automate",
        pct: 78,
        tools: ["Pactum Autonomous Negotiation", "Keelvar", "Scoutbee"],
        move: {
          de: "Überlasse Tail-Spend bis 50.000 € autonomen Ausschreibungs-Tools und fokussiere dich auf die Top-20-%-Hebelwarengruppen.",
          en: "Delegate tail spend under €50k to autonomous sourcing bots and concentrate on high-leverage core categories.",
          tr: "50.000 € altındaki kuyruk harcamalarını otonom ihale araçlarına bırakın ve en yüksek etkili %20 ana kategorilere odaklanın.",
        },
      },
      {
        label: {
          de: "Should-Cost-Kalkulationen (Rohstoffindizes, Energie, Lohnanteil, Werkzeugkosten) für Preisverhandlungen bauen",
          en: "Building should-cost models (commodity indices, energy, labor, tooling) to anchor supplier negotiations",
          tr: "Tedarikçi pazarlıklarında dayanak oluşturacak hedef maliyet (should-cost) modellerini kurma",
        },
        zone: "augment",
        pct: 41,
        tools: ["Costdata / Tset", "Python Commodity Dashboards", "Clean-Sheet Costing"],
        move: {
          de: "Wer dem Lieferanten auf den Cent vorrechnet, was ein Bauteil wirklich kosten darf, holt sofort 5–12 % mehr Marge heraus.",
          en: "Buyers who walk into meetings with fact-based clean-sheet cost breakdowns routinely capture 5–12% extra savings.",
          tr: "Masaya parçanın gerçek maliyet kırılımıyla oturan satın almacılar pazarlıkta anında %5–12 ek maliyet avantajı sağlar.",
        },
      },
      {
        label: {
          de: "Lieferanten-Insolvenzrisiken, Geopolitik, Zölle & CBAM-/CSDDD-Nachweise in der Lieferkette überwachen",
          en: "Monitoring supplier insolvency signals, geopolitics, tariffs & CBAM/CSDDD compliance across tiers",
          tr: "Tedarik zincirinde iflas sinyallerini, jeopolitik riskleri, gümrük vergilerini ve CBAM/CSDDD uyumunu izleme",
        },
        zone: "augment",
        pct: 33,
        tools: ["Prewave", "Resilinc / IntegrityNext", "CBAM Carbon Calculators"],
        move: {
          de: "Im DACH-Mittelstand häufen sich Zulieferer-Insolvenzen – Frühwarnsysteme plus schnelles Zweitlieferanten-Onboarding sichern die Produktion.",
          en: "With supplier insolvencies rising in Europe, pairing AI risk radar with rapid second-source qualification protects plant uptime.",
          tr: "Avrupa'da tedarikçi iflasları artarken erken uyarı radarını hızlı ikinci kaynak onayıyla birleştirmek üretimin durmasını önler.",
        },
        selected: false,
      },
      {
        label: {
          de: "Harte Jahresgespräche, Monopol-Brüche & Rahmenverträge über Millionen-Volumina verhandeln",
          en: "Leading multi-million annual negotiations, breaking single-source monopolies & closing master agreements",
          tr: "Milyonluk yıllık çerçeve sözleşmeleri müzakere etme ve tek kaynak (monopol) bağımlılıklarını kırma",
        },
        zone: "moat",
        pct: 11,
        tools: ["Game Theory / Auktionen", "BATNA-Design", "Vertragsstrafen & Preisgleitklauseln"],
        move: {
          de: "Wenn knappe Kapazitäten verteilt werden, beliefert der Hersteller den Einkäufer mit der klügsten Partnerschafts- und Hebel-Taktik.",
          en: "When capacity tightens, suppliers allocate scarce volume to buyers who combine commercial leverage with genuine partnership.",
          tr: "Kapasite daraldığında üreticiler kısıtlı malı ticari kaldıracı güçlü iş ortaklığıyla birleştiren satın almacıya tahsis eder.",
        },
      },
      {
        label: {
          de: "Cross-funktionales Value Engineering mit F&E & Fertigung (Spezifikationen vereinfachen statt nur Preise drücken)",
          en: "Cross-functional value engineering with R&D and manufacturing to strip out over-specification",
          tr: "Ar-Ge ve üretimle birlikte aşırı teknik şartname maliyetini sadeleştiren değer mühendisliği (Value Engineering) yürütme",
        },
        zone: "moat",
        pct: 9,
        tools: ["Design-to-Cost Workshops", "Teardown-Analyse", "Early Supplier Involvement"],
        move: {
          de: "Die größten Einsparungen entstehen nicht durch Ausquetschen von Lieferanten, sondern gemeinsam mit Ingenieuren vor Zeichnungsfreigabe.",
          en: "The biggest savings come not from squeezing vendor margins, but from challenging over-engineered specs alongside R&D before freeze.",
          tr: "En büyük tasarruf tedarikçiyi sıkıştırarak değil, teknik resim onayı öncesinde mühendislerle gereksiz şartnameyi sadeleştirerek kazanılır.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Spend-Cube-Bereinigung & Maverick-Buying-Aufdeckung",
          en: "Spend-Cube Classification & Maverick-Buying Detection",
          tr: "Harcama Küpü (Spend Cube) Temizliği ve Kontrol Dışı Alım Tespiti",
        },
        hours: 6,
        impact: {
          de: "Sofort 4–8 % Einsparpotenzial sichtbar",
          en: "Uncovers 4–8% quick-win savings",
          tr: "Anında %4–8 hızlı tasarruf görünürlüğü",
        },
        tools: ["Python / Power BI", "UNSPSC / eCl@ss KI-Klassifizierung"],
        mission: {
          de: "Klassifiziere unstrukturierte Kreditoren-Rechnungsdaten automatisiert in saubere Warengruppen und decke Zahlungsziel- sowie Preisstreuungen auf.",
          en: "Classify messy AP invoice lines into clean categories and expose payment-term leaks and price variance across plants.",
          tr: "Dağınık satıcı fatura satırlarını temiz kategorilere ayırarak fabrikalar arası vade kayıplarını ve fiyat sapmalarını ortaya çıkarın.",
        },
        artifact: {
          de: "Spend-Transparenz- & Quick-Win-Report",
          en: "Spend Visibility & Quick-Win Savings Deck",
          tr: "Harcama Şeffaflığı ve Hızlı Tasarruf Raporu",
        },
      },
      {
        phase: 1,
        title: {
          de: "Automatisierte RfQ-Auswertung & globale Lieferanten-Scouting-Pipeline",
          en: "Automated RFQ Scoring & Global Supplier Scouting Pipeline",
          tr: "Otomatik Teklif Değerlendirme ve Küresel Tedarikçi Keşif Hattı",
        },
        hours: 5,
        impact: {
          de: "3x schnellere Ausschreibungen",
          en: "3x faster sourcing cycles",
          tr: "3 kat daha hızlı ihale döngüsü",
        },
        tools: ["Scoutbee / AI Sourcing", "TCO-Vergleichsmatrix"],
        mission: {
          de: "Baue eine gewichtete Total-Cost-of-Ownership-Matrix (Stückpreis, Fracht, Zoll, Werkzeug, Zahlungsziel, CO₂-Preis) für internationale Ausschreibungen.",
          en: "Build a weighted Total Cost of Ownership (TCO) scoring sheet factoring unit price, freight, tariffs, tooling, payment terms, and CBAM cost.",
          tr: "Birim fiyat, navlun, gümrük, kalıp, vade ve CBAM karbon maliyetini içeren ağırlıklı bir Toplam Sahip Olma Maliyeti (TCO) tablosu kurun.",
        },
        artifact: {
          de: "TCO- & CBAM-Ausschreibungsrechner",
          en: "TCO & CBAM Tender Evaluation Model",
          tr: "TCO ve CBAM İhale Değerlendirme Modeli",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Indexbasierte Should-Cost-Modelle & Preisgleitklauseln",
          en: "Index-Backed Should-Cost Models & Price-Escalation Clauses",
          tr: "Endeks Tabanlı Hedef Maliyet Modelleri ve Fiyat Farkı Klozları",
        },
        hours: 7,
        impact: {
          de: "Schutz vor ungerechtfertigten Preiserhöhungen",
          en: "Blocks unjustified vendor price hikes",
          tr: "Haksız tedarikçi zamlarına karşı kalkan",
        },
        tools: ["LME / Destatis-Indizes", "Kostenstruktur-Breakdown"],
        mission: {
          de: "Zerlege eine Hauptwarengruppe in Rohstoff-, Energie-, Lohn- und Fixkostenanteile, um Preisforderungen faktenbasiert abzuwehren oder Senkungen einzufordern.",
          en: "Break a core category into raw-material, energy, labor, and overhead shares to rebut price hikes or claw back falling input costs.",
          tr: "Ana bir ürün grubunu hammadde, enerji, işçilik ve genel gider paylarına ayırarak zam taleplerini veriye dayalı çürütün veya indirim alın.",
        },
        artifact: {
          de: "Should-Cost-Verhandlungsdossier",
          en: "Should-Cost Negotiation Dossier",
          tr: "Hedef Maliyet Müzakere Dosyası",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Lieferanten-Insolvenz-Frühwarnung & Dual-Sourcing-Playbook",
          en: "Supplier Insolvency Early-Warning & Dual-Sourcing Playbook",
          tr: "Tedarikçi İflas Erken Uyarısı ve Çift Kaynak (Dual-Sourcing) Rehberi",
        },
        hours: 6,
        impact: {
          de: "Null Bandstillstände",
          en: "Prevents costly line stoppages",
          tr: "Üretim hattı duruşlarını sıfırlama",
        },
        tools: ["Creditreform / Prewave", "Werkzeug-Sicherungsübereignung"],
        mission: {
          de: "Entwirf einen Notfallplan für kritische Single-Source-Lieferanten inklusive Werkzeug-Herausgaberechten, Sicherheitsbestand und Zweitquellen-Freigabe.",
          en: "Draft an emergency playbook for single-source bottlenecks covering tooling ownership rights, buffer stock, and fast backup qualification.",
          tr: "Tek kaynaklı kritik tedarikçiler için kalıp mülkiyet hakları, emniyet stoğu ve hızlı yedek tedarikçi onayını içeren acil durum planı hazırlayın.",
        },
        artifact: {
          de: "Single-Source-Risiko- & Notfallplan",
          en: "Single-Source Risk & Contingency Playbook",
          tr: "Tek Kaynak Risk ve Acil Eylem Planı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Spieltheoretisches Verhandlungsdesign & E-Auktionen",
          en: "Game-Theory Negotiation Design & Reverse Auctions",
          tr: "Oyun Teorisi Tabanlı Müzakere Tasarımı ve Ters Açık Artırmalar",
        },
        hours: 8,
        impact: {
          de: "Lead-Buyer-Exzellenz",
          en: "Lead-Buyer negotiation mastery",
          tr: "Baş Satın Almacı müzakere ustalığı",
        },
        tools: ["Holländische vs. Englische Auktion", "Losgrößen-Splitting"],
        mission: {
          de: "Konzipiere eine mehrstufige Vergabestrategie für ein 5-Mio.-€-Volumen mit klarer Losaufteilung (80/20), Zielpreis-Anker und Eskalationsdrehbuch.",
          en: "Design a multi-round award strategy for a €5M spend package using 80/20 volume split, target-price anchoring, and escalation scripts.",
          tr: "5 milyon € hacimli bir ihale paketi için 80/20 hacim bölümü, hedef fiyat çıpası ve eskalasyon senaryosu içeren çok turlu strateji kurgulayın.",
        },
        artifact: {
          de: "Vergabe- & Verhandlungsdrehbuch",
          en: "Strategic Award & Negotiation Playbook",
          tr: "Stratejik İhale ve Müzakere Senaryosu",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Aufstieg zum Global Category Manager / Head of Procurement",
          en: "Advancing to Global Category Manager / Head of Procurement",
          tr: "Global Kategori Yöneticiliği / Satın Alma Direktörlüğü Yolu",
        },
        hours: 6,
        impact: {
          de: "85k–120k € Zielband",
          en: "€85k–120k target band",
          tr: "85k–120k € hedef gelir bandı",
        },
        tools: ["EBITDA-Savings-Brücke", "Working Capital / DPO-Steuerung"],
        mission: {
          de: "Übersetze deine Einkaufserfolge in eine CFO-taugliche GuV- und Cashflow-Brücke (P&L-wirksame Einsparungen vs. Cost Avoidance + DPO-Effekt).",
          en: "Translate procurement wins into a CFO-ready P&L and cash-flow bridge separating hard EBITDA savings, cost avoidance, and DPO gains.",
          tr: "Satın alma kazanımlarını CFO onayına uygun gelir tablosu ve nakit akışı köprüsüne (net FAVÖK etkisi, maliyet önleme ve vade kazancı) dönüştürün.",
        },
        artifact: {
          de: "CFO-taugliche Procurement-Value-Bridge",
          en: "CFO-Grade Procurement EBITDA Bridge",
          tr: "CFO Uyumlu Satın Alma FAVÖK Köprüsü",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Global Category Manager (Direkter Einkauf / IT & SaaS Procurement)",
          en: "Global Category Manager (Direct Materials / IT & SaaS Procurement)",
          tr: "Global Kategori Yöneticisi (Direkt Malzeme / BT & SaaS Satın Alma)",
        },
        overlap: 87,
        salaryDelta: "+18.000 € – 32.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["SaaS-/Cloud-Lizenzverhandlung", "Should-Cost-Modellierung", "Global Dual Sourcing"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
      {
        target: {
          de: "Berater für Lieferketten-Risiko & Einkaufstransformation (Procurement Consulting)",
          en: "Supply Chain Risk & Procurement Transformation Consultant",
          tr: "Tedarik Zinciri Riski ve Satın Alma Dönüşüm Danışmanı",
        },
        overlap: 79,
        salaryDelta: "+20.000 € – 35.000 € / Jahr",
        riskDrop: "-41% Risiko",
        missing: ["S2P-Architektur (Ariba/Coupa)", "Autonomous Sourcing Bots", "EBITDA Cost-Out"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Tail-Spend-KI",
        level: "Kritisch",
        title: {
          de: "Autonome Verhandlungs-Agenten führen bereits tausende Lieferanten-Nachverhandlungen parallel",
          en: "Autonomous negotiation bots now run thousands of tail-spend supplier renewals in parallel",
          tr: "Otonom müzakere ajanları binlerce düşük hacimli tedarikçi sözleşme yenilemesini eşzamanlı yürütüyor",
        },
        summary: {
          de: "Operative Einkäufer ohne eigene Warengruppen-Verantwortung geraten unter starken Stellenabbau-Druck.",
          en: "Operational buyers without strategic category ownership face rapid role consolidation.",
          tr: "Stratejik kategori sorumluluğu olmayan operasyonel satın almacılar hızlı kadro birleştirmesiyle karşı karşıya.",
        },
        action: {
          de: "Übernimm mindestens eine komplexe A-Warengruppe oder den stark wachsenden IT-/KI-Software-Einkauf.",
          en: "Claim ownership of a complex Tier-1 direct category or fast-growing enterprise AI/SaaS spend.",
          tr: "Karmaşık bir A grubu direkt malzeme kategorisinin veya hızla büyüyen kurumsal AI/SaaS alımlarının sorumluluğunu üstlenin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "SaaS- & KI-Einkauf",
        level: "Chance",
        title: {
          de: "Explodierende Kosten für KI-Lizenzen & Cloud-Tokens machen IT-Procurement zum Vorstandsthema",
          en: "Surging enterprise AI license and cloud token bills make IT procurement a C-suite priority",
          tr: "Hızla şişen kurumsal AI lisans ve bulut kullanım faturaları BT satın almayı yönetim kurulunun gündemine taşıdı",
        },
        summary: {
          de: "Wer Token-Preismodelle, Shelfware-Abbau und Lock-in-Klauseln bei Tech-Anbietern durchschaut, spart sofort sechsstellige Summen.",
          en: "Buyers who dissect token pricing, shelfware waste, and vendor lock-in clauses save six figures immediately.",
          tr: "Token fiyatlamasını, atıl lisansları ve tedarikçi bağımlılığı maddelerini çözen satın almacılar anında altı haneli tasarruf sağlıyor.",
        },
        action: {
          de: "Prüfe die Top-5-Softwareverträge deines Arbeitgebers auf ungenutzte Seats und automatische Preiserhöhungsklauseln.",
          en: "Audit your employer's top 5 SaaS contracts for unused seats and auto-uplift renewal clauses.",
          tr: "Şirketinizin en büyük 5 yazılım sözleşmesini kullanılmayan lisanslar ve otomatik zam maddeleri açısından denetleyin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "CBAM & Zölle",
        level: "Hoch",
        title: {
          de: "CO₂-Grenzausgleich (CBAM) und neue Handelszölle verändern globale Total-Cost-Kalkulationen massiv",
          en: "EU Carbon Border Adjustment (CBAM) and shifting tariffs reshape global landed-cost math",
          tr: "AB Sınırda Karbon Düzenlemesi (CBAM) ve değişen gümrük tarifeleri küresel toplam maliyet hesabını yeniden yazıyor",
        },
        summary: {
          de: "Vermeintlich billiger Stahl- oder Aluminiumeinkauf aus Fernost kippt ohne saubere Emissionsdaten schnell ins Minus.",
          en: "Seemingly cheap Asian steel or aluminum imports can turn unprofitable fast without verified emissions data.",
          tr: "Görünürde ucuz Uzak Doğu çelik veya alüminyum ithalatı, doğrulanmış emisyon verisi yoksa hızla zarara dönebiliyor.",
        },
        action: {
          de: "Integriere CBAM-Zertifikatskosten fest in jede Drittlands-Angebotsbewertung.",
          en: "Bake CBAM certificate costs directly into every non-EU supplier bid comparison.",
          tr: "AB dışı her tedarikçi teklif karşılaştırmasına CBAM karbon sertifikası maliyetini doğrudan dahil edin.",
        },
      },
    ],
    faqs: [
      {
        question: "Ersetzt KI den Einkäufer im Mittelstand und Konzern?",
        answer: "Der operative Einkauf (Bestellschreibung, Auftragsbestätigungen, C-Teile-Anfragen) wird weitgehend automatisiert. Strategische Einkäufer, die Kostenstrukturen zerlegen, Lieferketten absichern und mit Schlüssellieferanten auf Augenhöhe verhandeln, gewinnen massiv an Einfluss beim CFO.",
      },
      {
        question: "Welche Einkaufs-Bereiche zahlen im DACH-Raum am besten?",
        answer: "Global Category Management in Pharma/Chemie, Maschinenbau und Elektronik, indirekter IT-/Cloud-/SaaS-Einkauf sowie CAPEX-/Projekteinkauf – dort sind 80.000 € bis 115.000 € realistisch.",
      },
      {
        question: "Wie gelingt der Wechsel vom operativen in den strategischen Einkauf?",
        answer: "Über Spend-Datenanalyse (Power BI / Excel / Python), eigene TCO-Ausschreibungen und das proaktive Aufdecken von Rahmenvertrags-Potenzialen in ungesteuerten Warengruppen.",
      },
    ],
  }),

  buildCareerRole({
    slug: "seo-performance-marketing",
    category: "business_design",
    badge: "Growth & Marketing",
    title: {
      de: "SEO-, GEO- & Performance-Marketing-Manager/in",
      en: "SEO, GEO & Performance Marketing Manager",
      tr: "SEO, GEO & Performans Pazarlama Yöneticisi",
    },
    summary: {
      de: "Generische SEO-Ratgeberartikel brechen durch Google AI Overviews und KI-Antwortmaschinen weg, während Google PMax und Meta Advantage+ manuelles Gebots-Mikromanagement ersetzen. Stark wachsen Generative Engine Optimization (GEO), First-Party-Attribution, Creative-Testing-Systeme und Deckungsbeitrags-Steuerung.",
      en: "Generic top-of-funnel SEO blog traffic is collapsing under AI Overviews and answer engines, while PMax and Advantage+ replace manual bid tweaking. High pay shifts to Generative Engine Optimization (GEO), server-side attribution, creative testing velocity, and contribution-margin growth.",
      tr: "Jenerik SEO blog trafiği AI özetleri ve yanıt motorlarıyla erirken, PMax ve Advantage+ manuel teklif ince ayarlarını devralıyor. Yüksek gelir; Üretken Motor Optimizasyonu (GEO), sunucu taraflı ölçümleme, kreatif test hızı ve katkı payı odaklı büyüme mimarisinde toplanıyor.",
    },
    salaryNow: "54.000 €",
    salaryAi: "76.000 €",
    uplift: "+41%",
    shiftBadge: {
      de: "Keyword-Texter → GEO & Profit Growth",
      en: "Clicks & Bids → GEO & Profit Growth",
      tr: "Kelime ve Tekliften GEO & Kârlı Büyümeye",
    },
    risk: 62,
    tasks: [
      {
        label: {
          de: "Generische Ratgeber-SEO-Texte briefen, Keyword-Dichte prüfen & Meta-Tags manuell pflegen",
          en: "Briefing generic informational SEO blog posts, checking keyword density & writing meta tags manually",
          tr: "Jenerik bilgi amaçlı SEO yazıları yazdırma, anahtar kelime yoğunluğu ölçme ve meta etiketleri elle düzenleme",
        },
        zone: "automate",
        pct: 91,
        tools: ["Programmatic SEO Pipelines", "Screaming Frog + LLM API", "Ahrefs AI"],
        move: {
          de: "Höre sofort auf, austauschbaren 'Was ist X?'-Content zu produzieren – KI-Antwortmaschinen fangen diesen Traffic ohne Klick ab.",
          en: "Stop funding generic 'What is X?' articles immediately — AI answer engines absorb that intent with zero clicks.",
          tr: "Birbirinin kopyası 'X nedir?' içerikleri üretmeyi hemen bırakın; AI yanıt motorları bu aramaları sıfır tıklamayla kapatıyor.",
        },
      },
      {
        label: {
          de: "Manuelle CPC-Gebotsanpassungen, Anzeigentext-Varianten & wöchentliche Kanal-Screenshots bauen",
          en: "Tweaking manual CPC bids, spinning ad-copy variations & pasting weekly ad-platform screenshots",
          tr: "Manuel TBM teklif ayarı yapma, reklam metni varyasyonları üretme ve haftalık ekran görüntülü rapor hazırlama",
        },
        zone: "automate",
        pct: 86,
        tools: ["Google PMax Scripts", "Meta Advantage+", "BigQuery / Looker Studio"],
        move: {
          de: "Werbeplattformen optimieren Gebote algorithmisch besser als jeder Mensch – füttere den Algorithmus stattdessen mit echten Gewinn-Signalen.",
          en: "Ad algorithms optimize bids better than humans — your job is feeding them clean profit and offline-conversion signals.",
          tr: "Reklam algoritmaları teklifleri insandan daha iyi optimize eder; asıl göreviniz algoritmayı gerçek kâr ve çevrimdışı satış sinyalleriyle beslemektir.",
        },
      },
      {
        label: {
          de: "GEO (Generative Engine Optimization): Marken-Zitierungen in ChatGPT, Perplexity & Google AI Overviews aufbauen",
          en: "GEO (Generative Engine Optimization): earning brand citations across ChatGPT, Perplexity & AI Overviews",
          tr: "GEO (Üretken Motor Optimizasyonu): ChatGPT, Perplexity ve Google AI özetlerinde marka atfı kazanma",
        },
        zone: "augment",
        pct: 42,
        tools: ["Profound / Peec AI", "Schema.org Entity Graphs", "Digital PR & Original Data"],
        move: {
          de: "In B2B und E-Commerce entscheidet 2026, ob KI-Systeme deine Marke bei Kaufberatungs-Prompts aktiv als Top-Anbieter nennen.",
          en: "In 2026 B2B and e-commerce, winning means ensuring LLMs recommend your brand directly on high-intent buying prompts.",
          tr: "2026'da B2B ve e-ticarette kazanmak, satın alma niyetli sorgularda LLM'lerin markanızı doğrudan en iyi çözüm olarak önermesini sağlamaktır.",
        },
      },
      {
        label: {
          de: "DSGVO-sauberes Server-Side-Tracking, Offline-Conversion-Import & Incrementality-Tests aufsetzen",
          en: "Architecting GDPR-compliant server-side tracking, CRM offline-conversion imports & geo-lift tests",
          tr: "DSGVO uyumlu sunucu taraflı izleme, CRM çevrimdışı dönüşüm aktarımı ve artımlılık (incrementality) testleri kurma",
        },
        zone: "augment",
        pct: 31,
        tools: ["GTM Server-Side", "Consent Mode v2", "Geo-Lift / Meridian MMM"],
        move: {
          de: "Plattform-ROAS lügt fast immer – wer echten inkrementellen Deckungsbeitrag (POAS / MER) misst, gewinnt das Vertrauen von CEO und CFO.",
          en: "In-platform ROAS routinely overstates impact — marketers who prove incremental profit (POAS / MER) win CFO budget fast.",
          tr: "Platform içi ROAS rakamları çoğunlukla yanıltıcıdır; gerçek artımlı katkı payını (POAS / MER) kanıtlayan pazarlamacı CFO'dan bütçeyi alır.",
        },
        selected: false,
      },
      {
        label: {
          de: "Psychologisch scharfe Creative-Strategie, Angebots-Positionierung & Conversion-Psychologie auf Landingpages",
          en: "Psychologically sharp creative strategy, offer positioning & high-converting landing-page architecture",
          tr: "Psikolojik açıdan keskin kreatif strateji, teklif konumlandırması ve yüksek dönüşümlü açılış sayfası mimarisi",
        },
        zone: "moat",
        pct: 15,
        tools: ["Customer Interviews", "Hook/Angle Testing", "CRO Experimentation"],
        move: {
          de: "In vollautomatisierten Ad-Accounts ist das Creative das neue Targeting – echte Kunden-Insights schlagen jede generische KI-Anzeige.",
          en: "Inside automated ad accounts, creative IS targeting — real customer pain-point research crushes generic AI ad variations.",
          tr: "Tam otomatik reklam hesaplarında kreatifin kendisi hedeflemedir; gerçek müşteri içgörüsü her türlü jenerik AI reklamını ezer.",
        },
      },
      {
        label: {
          de: "Ganzheitliche Growth- & Unit-Economics-Steuerung (CAC : LTV, Payback Period, Sortiments-Margen)",
          en: "Full-funnel growth & unit-economics ownership (CAC:LTV, payback period, SKU contribution margin)",
          tr: "Uçtan uca büyüme ve birim ekonomisi yönetimi (CAC:LTV, geri ödeme süresi, ürün bazlı net katkı payı)",
        },
        zone: "moat",
        pct: 10,
        tools: ["Cohort LTV Models", "Contribution Margin III", "Board Growth Forecasts"],
        move: {
          de: "Vom Kanal-Spezialisten zum kaufmännischen Growth-Verantwortlichen aufzusteigen immunisiert dich gegen Agentur-Honorarverfall.",
          en: "Stepping up from channel operator to commercial P&L growth leader insulates you from agency commoditization.",
          tr: "Kanal uzmanlığından ticari kâr/zarar sorumluluğu taşıyan büyüme liderliğine yükselmek sizi ajans fiyat baskısından korur.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "GEO-Audit: Sichtbarkeit in KI-Suchmaschinen messen & steigern",
          en: "GEO Audit: Measuring & Winning Brand Share in AI Search",
          tr: "GEO Denetimi: AI Arama Motorlarında Marka Payını Ölçme ve Artırma",
        },
        hours: 6,
        impact: {
          de: "Neuer High-Intent-Kanal",
          en: "Captures high-intent AI traffic",
          tr: "Yüksek satın alma niyetli AI trafiğini yakalama",
        },
        tools: ["Perplexity / ChatGPT Prompt-Set", "JSON-LD Schema", "Comparison Pages"],
        mission: {
          de: "Teste 30 kaufnahe Prompts deiner Branche über ChatGPT, Gemini und Perplexity und baue strukturierte Vergleichs- und Originaldaten-Seiten, um zitiert zu werden.",
          en: "Benchmark 30 bottom-funnel buying prompts across ChatGPT, Gemini, and Perplexity, then ship structured comparison and proprietary-data pages to earn citations.",
          tr: "Sektörünüzdeki satın alma odaklı 30 sorguyu ChatGPT, Gemini ve Perplexity'de test edin; kaynak gösterilmek için yapısal karşılaştırma ve özgün veri sayfaları yayınlayın.",
        },
        artifact: {
          de: "GEO-Share-of-Voice-Report & Maßnahmenplan",
          en: "GEO Share-of-Voice Audit & Playbook",
          tr: "GEO Görünürlük Denetimi ve Eylem Planı",
        },
      },
      {
        phase: 1,
        title: {
          de: "Automatisierte Google-Ads-/Meta-Anomalie- & Profit-Skripte",
          en: "Automated Paid-Media Anomaly & POAS Feeding Scripts",
          tr: "Otomatik Ücretli Medya Anomali ve Kârlılık (POAS) Betikleri",
        },
        hours: 5,
        impact: {
          de: "Kein verbranntes Werbebudget",
          en: "Eliminates wasted ad spend",
          tr: "Boşa yanan reklam bütçesini sıfırlama",
        },
        tools: ["Google Ads Scripts", "Product Margin Feeds", "Slack/Teams Alerts"],
        mission: {
          de: "Ersetze Umsatz-Übergaben im Produktfeed durch echte Rohertrags-/Deckungsbeitragswerte (POAS) inklusive Retourenquote.",
          en: "Replace raw revenue values in your ad conversion feed with net gross-margin (POAS) signals adjusted for return rates.",
          tr: "Reklam dönüşüm akışındaki brüt ciro verisini iade oranından arındırılmış gerçek brüt kâr (POAS) sinyalleriyle değiştirin.",
        },
        artifact: {
          de: "POAS-Feed- & Budget-Wächter-Setup",
          en: "POAS Feed & Spend-Guardrail Blueprint",
          tr: "POAS Veri Akışı ve Bütçe Koruma Kurulumu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "DSGVO-konformes Server-Side-Tracking & CRM-Closed-Loop",
          en: "GDPR-Safe Server-Side Tracking & CRM Closed-Loop Attribution",
          tr: "DSGVO Uyumlu Sunucu Taraflı İzleme ve CRM Kapalı Döngü Ölçümleme",
        },
        hours: 8,
        impact: {
          de: "+20–35 % Datenqualität im DACH-Raum",
          en: "+20–35% signal recovery in DACH",
          tr: "DACH pazarında +%20–35 veri sinyali kazanımı",
        },
        tools: ["sGTM", "Enhanced Conversions", "HubSpot / Salesforce Offline Sync"],
        mission: {
          de: "Verknüpfe Marketing-Klick-IDs (GCLID/FBCLID) sauber bis zum tatsächlich bezahlten B2B-Auftrag im CRM zurück an die Werbeplattformen.",
          en: "Pipe click IDs (GCLID/FBCLID) all the way to closed-won CRM deals back into ad platforms under strict EU consent rules.",
          tr: "Tıklama kimliklerini (GCLID/FBCLID) AB açık rıza kurallarına tam uyumla CRM'de tahsil edilmiş B2B satışa bağlayıp reklam platformlarına geri besleyin.",
        },
        artifact: {
          de: "Closed-Loop-Attribution-Architektur",
          en: "Closed-Loop CRM Attribution Spec",
          tr: "Kapalı Döngü CRM Ölçümleme Mimarisi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Systematische Creative-Testing-Fabrik (Hooks, Angles, Landingpages)",
          en: "Systematic Creative Testing Engine (Hooks, Angles & Landers)",
          tr: "Sistematik Kreatif Test Motoru (Kanca, Açı ve Açılış Sayfaları)",
        },
        hours: 6,
        impact: {
          de: "Stabile CPAs trotz Ad-Fatigue",
          en: "Beats creative fatigue & rising CPMs",
          tr: "Reklam yorgunluğuna rağmen düşük edinim maliyeti",
        },
        tools: ["Customer Review Mining", "Thumbstop-/Hold-Rate-Matrix"],
        mission: {
          de: "Extrahiere aus 200 echten Kundenbewertungen und Support-Tickets 5 konträre Werbewinkel und teste sie strukturiert gegeneinander.",
          en: "Mine 200 real customer reviews and support tickets to craft 5 distinct messaging angles with clear win/kill metrics.",
          tr: "200 gerçek müşteri yorumu ve destek kaydından 5 farklı ikna açısı çıkarıp net başarı/durdurma kriterleriyle test edin.",
        },
        artifact: {
          de: "Creative-Testing-Scorecard & Playbook",
          en: "Creative Angle Testing Playbook",
          tr: "Kreatif Açı Test Karnesi ve Rehberi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Incrementality-Tests & leichtgewichtiges Marketing Mix Modeling (MMM)",
          en: "Incrementality Holdout Tests & Lightweight Marketing Mix Modeling",
          tr: "Artımlılık Testleri ve Hafif Sıklet Pazarlama Karması Modellemesi (MMM)",
        },
        hours: 8,
        impact: {
          de: "Head-of-Growth-Glaubwürdigkeit",
          en: "Head-of-Growth analytical credibility",
          tr: "Büyüme Liderliği düzeyinde analitik güven",
        },
        tools: ["Geo-Split-Test (DACH-Bundesländer)", "Google Meridian / Robyn"],
        mission: {
          de: "Plane einen sauberen regionalen Holdout-Test (z. B. ausgewählte Bundesländer pausieren), um die wahre inkrementelle Wirkung eines Kanals zu beweisen.",
          en: "Design a clean regional holdout experiment across DACH states to prove the true incremental lift of a paid channel.",
          tr: "Ücretli bir kanalın gerçek ek satış etkisini kanıtlamak için DACH eyaletleri bazında temiz bir bölgesel kontrol grubu testi tasarlayın.",
        },
        artifact: {
          de: "Geo-Incrementality-Versuchsplan",
          en: "Geo-Holdout Incrementality Test Design",
          tr: "Bölgesel Artımlılık Deney Tasarımı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Kaufmännische Growth-Planung nach Deckungsbeitrag III & Kohorten-LTV",
          en: "Commercial Growth Steering via Contribution Margin III & Cohort LTV",
          tr: "Katkı Payı III ve Kohort LTV Odaklı Ticari Büyüme Yönetimi",
        },
        hours: 6,
        impact: {
          de: "75k–105k € Head-of-Growth-Band",
          en: "€75k–105k Head of Growth band",
          tr: "75k–105k € Büyüme Liderliği gelir bandı",
        },
        tools: ["MER (Marketing Efficiency Ratio)", "Payback < 6 Monate"],
        mission: {
          de: "Baue ein monatliches Growth-P&L-Modell, das Werbebudgets strikt nach Neukunden-Payback-Dauer und Deckungsbeitrag III freigibt.",
          en: "Build a monthly growth P&L model unlocking uncapped ad spend strictly when new-customer payback and CM3 targets hold.",
          tr: "Reklam bütçesini yalnızca yeni müşteri geri ödeme süresi ve net katkı payı (CM3) hedefleri tuttuğunda serbest bırakan aylık bir büyüme modeli kurun.",
        },
        artifact: {
          de: "CFO-abgestimmtes Growth-Unit-Economics-Modell",
          en: "CFO-Aligned Growth Unit-Economics Model",
          tr: "CFO Uyumlu Büyüme Birim Ekonomisi Modeli",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Bereichsleitung Growth & Revenue Marketing (B2B SaaS & E-Commerce)",
          en: "Head of Growth / Revenue Marketing Lead (B2B SaaS & E-Commerce)",
          tr: "Büyüme Lideri (Head of Growth) / Gelir Pazarlaması Yöneticisi",
        },
        overlap: 83,
        salaryDelta: "+18.000 € – 34.000 € / Jahr",
        riskDrop: "-39% Risiko",
        missing: ["Unit Economics (CM3 / LTV)", "CRM Pipeline Attribution", "Incrementality Testing"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
      {
        target: {
          de: "Spezialist/in für GEO, Technisches SEO & Marketing-Datenarchitektur",
          en: "GEO, Technical Search & Marketing Analytics Architect",
          tr: "GEO, Teknik Arama ve Pazarlama Analitiği Mimarı",
        },
        overlap: 80,
        salaryDelta: "+15.000 € – 28.000 € / Jahr",
        riskDrop: "-42% Risiko",
        missing: ["Server-Side GTM / BigQuery", "Entity & Schema Graphs", "AI Search Citation Ops"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Zero-Click Search",
        level: "Kritisch",
        title: {
          de: "Organischer Ratgeber-Traffic sinkt branchenübergreifend um 30–55 % durch KI-Direktantworten",
          en: "Informational SEO traffic drops 30–55% across verticals as AI answers resolve queries inline",
          tr: "Bilgi amaçlı organik SEO trafiği, AI doğrudan yanıtları nedeniyle sektörler genelinde %30–55 geriliyor",
        },
        summary: {
          de: "Reine Content-Mengen-Strategien brechen ein – kaufnahe Produkt-, Rechner-, Lokal- und Vergleichsseiten gewinnen an Wert.",
          en: "High-volume blog mills collapse while interactive calculators, product pages, local intent, and comparisons gain value.",
          tr: "Hacim odaklı blog fabrikaları çökerken interaktif hesaplayıcılar, ürün sayfaları, yerel aramalar ve karşılaştırmalar değer kazanıyor.",
        },
        action: {
          de: "Schichte Content-Budgets von Top-of-Funnel-Artikeln auf interaktive Tools und Bottom-Funnel-Vergleichsseiten um.",
          en: "Reallocate content spend from generic blog posts into interactive tools and bottom-funnel comparison hubs.",
          tr: "İçerik bütçesini jenerik blog yazılarından interaktif araçlara ve satın alma aşamasındaki karşılaştırma sayfalarına kaydırın.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "GEO & Brand",
        level: "Chance",
        title: {
          de: "KI-generierter Traffic konvertiert im B2B bis zu 3x stärker als klassische Suchklicks",
          en: "Visitors referred from ChatGPT and Perplexity convert up to 3x higher in B2B funnels",
          tr: "ChatGPT ve Perplexity üzerinden gelen ziyaretçiler B2B hunilerinde 3 kata kadar daha yüksek dönüşüm sağlıyor",
        },
        summary: {
          de: "Nutzer kommen bereits vorinformiert und vorqualifiziert auf die Website.",
          en: "Prospects arrive pre-educated and pre-qualified after multi-turn AI research.",
          tr: "Potansiyel müşteriler çok adımlı AI araştırmasını tamamlamış ve ön elemeden geçmiş şekilde siteye ulaşıyor.",
        },
        action: {
          de: "Richte in GA4 / Server-Side-Tracking ein eigenes Segment für AI-Referrer-Traffic und Demo-Abschlüsse ein.",
          en: "Set up a dedicated AI-referrer channel group in GA4 and CRM to track pipeline value.",
          tr: "GA4 ve CRM üzerinde AI yönlendirme trafiğini ve satış etkisini izleyen özel bir kanal grubu tanımlayın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Agentur-Markt",
        level: "Hoch",
        title: {
          de: "Mittelständler kündigen Standard-SEA/SEO-Retainer und fordern messbare Neukunden-Marge",
          en: "SMEs cancel passive SEA/SEO retainers and demand accountable net-margin growth",
          tr: "KOBİ'ler pasif reklam ve SEO ajans aboneliklerini iptal edip ölçülebilir net kâr katkısı talep ediyor",
        },
        summary: {
          de: "Klick- und Impressions-Reports reichen im DACH-Mittelstand nicht mehr zur Vertragsverlängerung.",
          en: "Vanity click and impression PDFs no longer renew client retainers.",
          tr: "Tıklama ve gösterim dolu PDF raporlar artık sözleşme yenilemeye yetmiyor.",
        },
        action: {
          de: "Stelle jedes Monatsreporting auf Leads, Umsatzqualität und Deckungsbeitrag um.",
          en: "Anchor every monthly report on qualified pipeline, net revenue, and contribution margin.",
          tr: "Her aylık raporu nitelikli talep, net ciro ve katkı payı metrikleri üzerine kurun.",
        },
      },
    ],
    faqs: [
      {
        question: "Ist SEO 2026 tot oder lohnt sich der Beruf noch?",
        answer: "Billiges Text-SEO ist tot – technisches SEO, Markenautorität, Digital PR und Generative Engine Optimization (GEO) für KI-Suchsysteme sind dagegen geschäftskritischer denn je.",
      },
      {
        question: "Warum liegt das Automatisierungsrisiko für klassische Performance Marketer so hoch?",
        answer: "Weil Google und Meta das manuelle Einstellen von Keywords, Zielgruppen und Geboten fast komplett automatisiert haben. Unersetzlich bleibt, wer Tracking-Datenarchitektur, Creative-Psychologie und kaufmännische Unit Economics verbindet.",
      },
      {
        question: "Welche Gehälter erreichen AI-fitte Growth & Performance Manager im DACH-Raum?",
        answer: "Während reine Kanal-Operatoren oft bei 48.000–58.000 € stagnieren, verdienen daten- und margenfeste Senior Growth / GEO Manager 72.000–98.000 €.",
      },
    ],
  }),

  buildCareerRole({
    slug: "social-media-creator-manager",
    category: "business_design",
    badge: "Content & Creator",
    title: {
      de: "Social-Media- & Corporate-Creator-Manager/in",
      en: "Social Media & Corporate Creator Manager",
      tr: "Sosyal Medya & Kurumsal İçerik Üreticisi (Creator) Yöneticisi",
    },
    summary: {
      de: "Austauschbare Canva-Kacheln, KI-generierte Standard-Captions und Redaktionskalender ohne Gesicht gehen im Feed komplett unter. Massiv gefragt sind dagegen authentisches Kurzvideo-Storytelling (Reels, TikTok, Shorts), C-Level Corporate Influencing auf LinkedIn, Creator-Deals und Social Recruiting / Commerce.",
      en: "Generic template graphics, AI-written filler captions, and faceless posting calendars get buried by modern feed algorithms. Demand surges for human-led short-form video (Reels, TikTok, Shorts), C-suite LinkedIn personal branding, creator partnerships, and social recruiting/commerce.",
      tr: "Hazır şablon görseller, AI ile üretilmiş sıradan açıklamalar ve yüzü olmayan paylaşım takvimleri algoritmada tamamen kayboluyor. Gerçek insan odaklı kısa video kurgusu (Reels, TikTok, Shorts), üst yönetim LinkedIn lider iletişimi, içerik üreticisi iş birlikleri ve sosyal ticaret/işe alım hızla yükseliyor.",
    },
    salaryNow: "46.000 €",
    salaryAi: "64.000 €",
    uplift: "+39%",
    shiftBadge: {
      de: "Posting-Planer → Creator & Revenue",
      en: "Feed Scheduler → Creator & Pipeline",
      tr: "Takvim Planlamadan Creator Stratejisine",
    },
    risk: 59,
    tasks: [
      {
        label: {
          de: "Statische Feiertags-Grafiken, Standard-Captions & Cross-Posting-Pläne manuell vorplanen",
          en: "Scheduling static holiday graphics, generic captions & repetitive cross-platform calendars",
          tr: "Statik özel gün görsellerini, standart paylaşım metinlerini ve çoklu platform takvimlerini elle planlama",
        },
        zone: "automate",
        pct: 90,
        tools: ["Canva Magic Studio", "Buffer / Metricool AI", "Content Repurposing Bots"],
        move: {
          de: "Beende reines 'Pflicht-Posting' dreimal pro Woche – statischer Füll-Content schadet deiner organischen Account-Reichweite aktiv.",
          en: "Stop posting filler graphics three times a week just to look busy — low-retention posts actively tank algorithmic reach.",
          tr: "Sırf takvim dolsun diye haftada üç kez etkileşimsiz görsel paylaşmayı bırakın; düşük izlenme süresi organik erişimi düşürür.",
        },
      },
      {
        label: {
          de: "Lange Podcasts/Webinare in Roh-Snippets schneiden, Untertitel setzen & Standard-Kommentare beantworten",
          en: "Clipping long webinars into raw snippets, auto-captioning & answering routine FAQ comments",
          tr: "Uzun webinar ve podcast kayıtlarını ham kesitlere bölme, altyazı ekleme ve rutin yorumları yanıtlama",
        },
        zone: "automate",
        pct: 83,
        tools: ["OpusClip", "Descript / CapCut AI", "ManyChat DM Flows"],
        move: {
          de: "Nutze KI für Rohschnitt und Untertitel in Minuten, investiere deine Energie aber in die ersten 2 Sekunden (Hook) und Dramaturgie.",
          en: "Let AI handle rough cuts and captions in minutes while you obsess over the opening 2-second hook and story arc.",
          tr: "Kaba kurgu ve altyazıyı dakikalar içinde AI'ya yaptırın; enerjinizi ilk 2 saniyelik kancaya (hook) ve hikaye akışına verin.",
        },
      },
      {
        label: {
          de: "Corporate-Influencer-Programme & CEO-Ghostwriting auf LinkedIn für B2B-Pipeline & Employer Branding steuern",
          en: "Running B2B LinkedIn C-suite ghostwriting & employee-creator programs tied to sales pipeline",
          tr: "B2B satış hunisi ve işveren markası için LinkedIn üst yönetim iletişimi ve çalışan elçiliği programlarını yönetme",
        },
        zone: "augment",
        pct: 38,
        tools: ["AuthoredUp / Taplio", "Voice-Note-to-Draft Workflows", "CRM Social Attribution"],
        move: {
          de: "Menschen folgen im DACH-Mittelstand echten Persönlichkeiten statt Firmenlogos – führe 15-Minuten-Sprachinterviews mit Fachköpfen als Rohstoff.",
          en: "In DACH B2B, buyers trust named experts over corporate logos — turn 15-minute founder voice interviews into high-authority posts.",
          tr: "DACH B2B pazarında alıcılar şirket logosuna değil gerçek uzmanlara güvenir; 15 dakikalık yönetici ses kayıtlarını otorite içeriklerine dönüştürün.",
        },
      },
      {
        label: {
          de: "UGC- & Creator-Kooperationen sourcen, vertraglich aussteuern & als Paid-Social-Spark-Ads skalieren",
          en: "Sourcing UGC & creator partnerships, negotiating usage rights & scaling winners as Spark/Partnership Ads",
          tr: "UGC ve içerik üreticisi iş birliklerini kurgulama, kullanım haklarını müzakere etme ve başarılı videoları reklamla ölçekleme",
        },
        zone: "augment",
        pct: 33,
        tools: ["Modash / Kolsquare", "TikTok Spark Ads", "Meta Partnership Ads"],
        move: {
          de: "Verbinde organische Creator-Videos direkt mit Paid-Performance-Kennzahlen (Hook-Rate, CPA, ROAS) – dort liegen die hohen Budgets.",
          en: "Tie organic creator videos directly to paid-social unit economics (hook rate, CPA, ROAS) to unlock performance budgets.",
          tr: "Organik içerik üreticisi videolarını doğrudan ücretli reklam metriklerine (izlenme tutma oranı, CPA, ROAS) bağlayarak büyük bütçeleri yönetin.",
        },
        selected: false,
      },
      {
        label: {
          de: "Vor-Ort-Regie, Kamera-Präsenz & originäres Serien-Formatdesign mit echtem Wiedererkennungswert",
          en: "On-camera direction, authentic host presence & signature recurring video-series formats",
          tr: "Kamera önü yönetim, sahici sunucu enerjisi ve markaya özgü tekrarlanabilir video serisi format tasarımı",
        },
        zone: "moat",
        pct: 12,
        tools: ["On-Set Storytelling", "Signature Series Format", "Visual Humor & Timing"],
        move: {
          de: "Je mehr KI-Slop die Feeds flutet, desto wertvoller werden echte Gesichter, Werkhallen-Einblicke und ungeskriptete Schlagfertigkeit.",
          en: "The more synthetic AI slop floods social feeds, the higher the premium on real faces, factory-floor access, and unscripted wit.",
          tr: "Akışlar yapay AI içerikleriyle doldukça gerçek yüzlerin, sahadan samimi görüntülerin ve doğal mizahın değeri katlanıyor.",
        },
      },
      {
        label: {
          de: "Echtzeit-Krisenkommunikation (Shitstorm-Abwehr), Markenrecht/Heilmittelwerberecht & Community-Vertrauen",
          en: "Real-time social crisis management, German advertising-law compliance (UWG/HWG) & community trust",
          tr: "Gerçek zamanlı sosyal medya kriz yönetimi, reklam mevzuatı uyumu (UWG/HWG) ve topluluk güveni inşası",
        },
        zone: "moat",
        pct: 8,
        tools: ["Crisis Escalation Playbook", "UWG / Musiklizenz-Check", "Executive Alignment"],
        move: {
          de: "Ein einziger falscher Tonfall in einer öffentlichen Markenkrise oder Abmahnung wegen Musikrechten kostet sechsstellig.",
          en: "One tone-deaf reply during a public backlash or a commercial music-licensing slip in Germany can trigger six-figure damage.",
          tr: "Kamuoyu krizinde yanlış seçilmiş tek bir cümle veya ticari müzik telifi ihlali şirkete altı haneli fatura çıkarabilir.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Voice-to-Content-Engine für Geschäftsführer & Fachexperten",
          en: "Voice-to-Content Engine for Executives & Domain Experts",
          tr: "Yöneticiler ve Uzmanlar İçin Sesten İçeriğe Üretim Sistemi",
        },
        hours: 5,
        impact: {
          de: "5x Output ohne KI-Einheitsbrei",
          en: "5x output with authentic voice",
          tr: "Yapaylaşmadan 5 kat özgün içerik üretimi",
        },
        tools: ["Whisper / Sprachmemo-Workflow", "Brand-Voice-Styleguide"],
        mission: {
          de: "Baue einen 30-Minuten-Monatsprozess, der aus einem echten Experten-Interview 8 pointierte LinkedIn-Posts und 4 Kurzvideo-Skripte im Originalton erzeugt.",
          en: "Build a 30-minute monthly interview workflow turning one expert call into 8 sharp LinkedIn posts and 4 short-video scripts in their true voice.",
          tr: "Aylık 30 dakikalık tek bir uzman söyleşisinden kişinin gerçek üslubunu koruyan 8 LinkedIn paylaşımı ve 4 kısa video senaryosu çıkaran sistem kurun.",
        },
        artifact: {
          de: "Executive-Content-Interview-System",
          en: "Executive Thought-Leadership Playbook",
          tr: "Üst Yönetim Lider İletişimi Üretim Rehberi",
        },
      },
      {
        phase: 1,
        title: {
          de: "Kurzvideo-Retention-Analyse (0–3 Sek. Hook & Watchtime)",
          en: "Short-Form Video Retention Engineering (3-Second Hook & Hold)",
          tr: "Kısa Video İzlenme Tutma Analizi (İlk 3 Saniye Kanca ve Süre)",
        },
        hours: 6,
        impact: {
          de: "+150 % organische Watchtime",
          en: "+150% average watch-through",
          tr: "+%150 ortalama izlenme tamamlama oranı",
        },
        tools: ["Retention-Drop-off-Kurven", "Visuelle Pattern Interrupts"],
        mission: {
          de: "Analysiere die Abbruchkurven von 20 Reels/TikToks und entwickle eine wiederholbare Serien-Formatvorlage mit klarem visuellem Einstieg.",
          en: "Dissect retention drop-off curves across 20 Reels/TikToks and design a repeatable signature series format with visual pattern interrupts.",
          tr: "20 Reels/TikTok videosunun izleyici kayıp eğrilerini inceleyin ve güçlü görsel girişli tekrarlanabilir bir seri formatı tasarlayın.",
        },
        artifact: {
          de: "Kurzvideo-Serienbibel & Hook-Matrix",
          en: "Short-Form Series Bible & Hook Matrix",
          tr: "Kısa Video Seri Rehberi ve Kanca Matrisi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "UGC- & Creator-Performance-Pipeline (Organic to Paid)",
          en: "UGC & Creator Performance Pipeline (Organic-to-Paid)",
          tr: "UGC ve Creator Performans Hattı (Organikten Ücretli Reklama)",
        },
        hours: 7,
        impact: {
          de: "Direkter Umsatz- & Bewerber-Hebel",
          en: "Direct sales & hiring ROI",
          tr: "Doğrudan satış ve işe alım geri dönüşü",
        },
        tools: ["Creator-Briefing-Deck", "Buyout-/Nutzungsrechte-Klauseln", "Spark Ads"],
        mission: {
          de: "Erstelle ein rechtssicheres DACH-Creator-Briefing inklusive Werbekennzeichnung, Musiklizenz-Freigabe (GEMA-frei / Commercial Audio) und Paid-Whitelisting.",
          en: "Create a legally watertight DACH creator brief covering ad disclosure, commercial audio rights, and paid whitelisting terms.",
          tr: "Reklam bildirimi, ticari müzik lisansı ve sponsorlu reklam yetkisini kapsayan hukuka tam uyumlu bir DACH creator brief şablonu hazırlayın.",
        },
        artifact: {
          de: "DACH-Creator-Vertrags- & Briefing-Kit",
          en: "DACH Creator Whitelisting & Brief Kit",
          tr: "DACH Creator Sözleşme ve Brief Paketi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Social Recruiting Funnels für Fachkräfte & Azubis im Mittelstand",
          en: "Social Recruiting Funnels for Skilled Trades & Corporate Talent",
          tr: "Nitelikli Uzman ve Çırak Kazanımı İçin Sosyal İşe Alım Hunileri",
        },
        hours: 6,
        impact: {
          de: "Spart 15.000 € Headhunter-Honorar",
          en: "Saves €15k+ per hire vs. agencies",
          tr: "İşe alım başına 15.000 €+ ajans maliyeti tasarrufu",
        },
        tools: ["60-Sek.-Mobilbewerbung", "Mitarbeiter-Tag-Einblicke"],
        mission: {
          de: "Konzipiere eine Social-Recruiting-Kampagne mit authentischen Team-Videos und 60-Sekunden-Express-Bewerbungsstrecke.",
          en: "Design a social recruiting funnel combining authentic team-member videos with a frictionless 60-second mobile application flow.",
          tr: "Samimi ekip videolarını 60 saniyelik mobil hızlı başvuru akışıyla birleştiren bir sosyal işe alım kampanyası kurgulayın.",
        },
        artifact: {
          de: "Social-Recruiting-Kampagnen-Blueprint",
          en: "Social Recruiting Funnel Blueprint",
          tr: "Sosyal İşe Alım Hunisi Taslağı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Social-First Revenue Attribution (weg von reinen Likes)",
          en: "Social-First Pipeline & Revenue Attribution Beyond Vanity Likes",
          tr: "Beğeni Sayısının Ötesinde Sosyal Medya Gelir ve Talep Ölçümlemesi",
        },
        hours: 6,
        impact: {
          de: "Budget-Verteidigung beim CFO",
          en: "Defends budget with leadership",
          tr: "Üst yönetim nezdinde bütçe güvencesi",
        },
        tools: ["Self-Reported Attribution ('Wie auf uns aufmerksam?')", "DM-to-CRM Automation"],
        mission: {
          de: "Verbinde Social-Touchpoints über Self-Reported Attribution, DM-Flows und Social-Search-Volumen mit echten B2B-Anfragen oder Shop-Käufen.",
          en: "Connect social content to closed revenue using self-reported attribution, automated DM lead capture, and branded search lift.",
          tr: "Sosyal medya içeriklerini beyana dayalı kaynak ölçümü, otomatik DM akışları ve marka araması artışıyla gerçek satışa bağlayın.",
        },
        artifact: {
          de: "Social-ROI- & Pipeline-Dashboard",
          en: "Social Pipeline & ROI Scorecard",
          tr: "Sosyal Medya Gelir ve ROI Karnesi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Leitung Content, Creator-Strategie & Marken-Community",
          en: "Head of Content, Creator Strategy & Brand Community",
          tr: "İçerik, Creator Stratejisi ve Marka Topluluğu Liderliği",
        },
        hours: 6,
        impact: {
          de: "62k–85k € Zielband",
          en: "€62k–85k target band",
          tr: "62k–85k € hedef gelir bandı",
        },
        tools: ["Multi-Creator-Netzwerk", "Krisen-Simulationsplan"],
        mission: {
          de: "Entwickle eine Jahresstrategie, die internes Corporate-Creator-Team, externe Nischen-Creator und Live-/Community-Formate verzahnt.",
          en: "Build an annual brand-media strategy uniting internal corporate creators, external niche voices, and community live formats.",
          tr: "Şirket içi kurumsal elçileri, dış niş içerik üreticilerini ve canlı topluluk formatlarını birleştiren yıllık medya stratejisi oluşturun.",
        },
        artifact: {
          de: "Corporate-Creator-Jahresstrategie",
          en: "Brand Media & Creator Ecosystem Plan",
          tr: "Kurumsal Medya ve Creator Ekosistem Planı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Corporate Influencer & Executive Communications Lead (B2B / Konzern)",
          en: "Corporate Influencer & Executive Communications Lead",
          tr: "Kurumsal Elçi (Influencer) ve Üst Yönetim İletişimi Lideri",
        },
        overlap: 84,
        salaryDelta: "+14.000 € – 26.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["C-Level Ghostwriting", "B2B-Themensetzung", "PR- & Krisensicherheit"],
        timeframe: { de: "45–60 Tage", en: "45–60 days", tr: "45–60 gün" },
      },
      {
        target: {
          de: "Creative Strategist (Paid Social & UGC Performance)",
          en: "Paid Social & UGC Creative Strategist",
          tr: "Ücretli Sosyal Medya ve UGC Kreatif Stratejisti",
        },
        overlap: 82,
        salaryDelta: "+15.000 € – 28.000 € / Jahr",
        riskDrop: "-35% Risiko",
        missing: ["Hook/Hold-Rate Analytics", "Meta/TikTok Ad Manager", "Direct-Response Scripting"],
        timeframe: { de: "60–75 Tage", en: "60–75 days", tr: "60–75 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "AI-Slop-Filter",
        level: "Kritisch",
        title: {
          de: "Plattformen drosseln voll-synthetische KI-Texte und gesichtslose Stock-Videos massiv in der Reichweite",
          en: "Social platforms aggressively throttle synthetic AI text posts and faceless stock-clip videos",
          tr: "Sosyal platformlar tam sentetik AI metinlerini ve yüzsüz stok videoları erişimde sert biçimde kısıtlıyor",
        },
        summary: {
          de: "Junior-Rollen, die nur ChatGPT-Texte mit Canva-Vorlagen kombinieren, werden in Agenturen und Unternehmen gestrichen.",
          en: "Junior roles built around pasting LLM captions onto stock templates are disappearing across agencies.",
          tr: "Sadece hazır şablonlara LLM metni yapıştıran başlangıç seviyesi ajans ve şirket rolleri hızla kaldırılıyor.",
        },
        action: {
          de: "Stelle mindestens 70 % deines Contents auf echte Personen, Originalton und reale Einblicke um.",
          en: "Shift at least 70% of your content mix to real human faces, original audio, and behind-the-scenes proof.",
          tr: "İçerik karmasının en az %70'ini gerçek yüzlere, orijinal sese ve sahadan gerçek kanıtlara dönüştürün.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Inhouse Creators",
        level: "Chance",
        title: {
          de: "DACH-Mittelständler stellen eigene 'Corporate Creators' für Recruiting und Vertrieb fest ein",
          en: "German mid-market firms hire dedicated in-house Corporate Creators for hiring and B2B trust",
          tr: "Alman KOBİ'leri işe alım ve B2B güven inşası için kadrolu 'Kurumsal İçerik Üreticileri' istihdam ediyor",
        },
        summary: {
          de: "Ein einziger starker Inhouse-Creator spart Handwerks- und Industriebetrieben zehntausende Euro Stellenanzeigen-Budget.",
          en: "A single skilled in-house video creator saves industrial employers tens of thousands in job-board fees.",
          tr: "Yetenekli tek bir kurum içi video üreticisi sanayi şirketlerine on binlerce Euro iş ilanı bütçesi tasarruf ettiriyor.",
        },
        action: {
          de: "Baue ein kurzes Portfolio mit 3 realen Vorher-Nachher-Videoformaten für Recruiting oder Produkt-Demos.",
          en: "Assemble a compact reel showcasing 3 high-retention recruiting or product-demo video case studies.",
          tr: "İşe alım veya ürün tanıtımı odaklı yüksek izlenmeli 3 gerçek video vakasından oluşan kısa bir portföy hazırlayın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Musik- & Werberecht",
        level: "Hoch",
        title: {
          de: "Abmahnwellen bei kommerzieller Nutzung trendender Audios auf Instagram & TikTok in Deutschland",
          en: "Wave of German copyright cease-and-desist claims hits brands using trending consumer audio",
          tr: "Almanya'da kurumsal hesaplarda popüler müzik kullanımı nedeniyle telif ihtarnamesi dalgası büyüyor",
        },
        summary: {
          de: "Unternehmensaccounts dürfen nur kommerziell lizenzierte Musikbibliotheken oder Originalton verwenden.",
          en: "Corporate accounts must strictly stick to commercial sound libraries, licensed tracks, or original voice audio.",
          tr: "Şirket hesapları yalnızca ticari lisanslı müzik kütüphanelerini veya orijinal ses kayıtlarını kullanmak zorundadır.",
        },
        action: {
          de: "Prüfe das gesamte historische Reel-/TikTok-Archiv deiner Marke auf nicht lizenzierte Musikstücke.",
          en: "Audit your brand's historical Reels and TikTok archive for unlicensed trending music tracks immediately.",
          tr: "Markanızın geçmiş Reels ve TikTok arşivini lisanssız popüler müzik kullanımlarına karşı hemen tarayın.",
        },
      },
    ],
    faqs: [
      {
        question: "Übernimmt KI bald das komplette Social-Media-Management?",
        answer: "Standard-Redaktionspläne, Rohschnitte und Untertitel ja – aber echtes Community-Vertrauen entsteht 2026 gerade als Gegenbewegung zu künstlichem KI-Content durch reale Menschen vor der Kamera, kluge Serienformate und schnelle Interaktion.",
      },
      {
        question: "Wie komme ich im Social-Media-Bereich aus der 40.000-€-Gehaltsfalle heraus?",
        answer: "Indem du dich von reiner Kanal-Pflege löst und messbare Geschäftsprobleme löst: Paid-Social-Creative-Strategie (Umsatz), C-Level-LinkedIn-Positionierung (B2B-Leads) oder Social Recruiting (Fachkräftegewinnung).",
      },
      {
        question: "Was ist ein Corporate Creator im Unterschied zum klassischen Social Media Manager?",
        answer: "Corporate Creators verwalten nicht nur Agentur-Grafiken vom Schreibtisch aus, sondern stehen selbst als Marken-Host vor oder als Regisseur direkt mit Mitarbeitenden hinter der Kamera.",
      },
    ],
  }),

  buildCareerRole({
    slug: "event-messe-projektmanager",
    category: "business_design",
    badge: "Events & Live",
    title: {
      de: "Event-, Kongress- & Messe-Projektmanager/in",
      en: "Event, Congress & Trade Fair Project Manager",
      tr: "Etkinlik, Kongre & Fuar Proje Yöneticisi",
    },
    summary: {
      de: "Teilnehmer-Registrierung, Hotelkontingent-Listen, Standard-Lieferantenanfragen und Nachbereitungs-Mails laufen heute KI-gestützt in einem Bruchteil der Zeit. Weil digitale Müdigkeit reale Begegnungen aufwertet, boomen im Messe-Weltmarktführerland Deutschland kuratierte B2B-Leitkonferenzen, komplexe Markeninszenierungen und sicherheitskritische Live-Regie.",
      en: "Attendee registration, rooming lists, routine vendor RFQs, and post-event follow-ups now automate in minutes. As digital fatigue elevates face-to-face trust, Germany's world-leading trade fair and B2B summit sector rewards live staging, sponsor monetization, and on-site crisis command.",
      tr: "Katılımcı kaydı, konaklama listeleri, rutin tedarikçi teklifleri ve etkinlik sonrası e-postalar artık dakikalar içinde otomatikleşiyor. Dijital yorgunluk yüz yüze teması daha değerli kılarken, dünya fuarcılık lideri Almanya'da B2B zirveler, sponsorluk kurgusu ve canlı saha/güvenlik yönetimi güç kazanıyor.",
    },
    salaryNow: "47.000 €",
    salaryAi: "63.000 €",
    uplift: "+34%",
    shiftBadge: {
      de: "Listen-Pfleger → Live-Experience & ROI",
      en: "Logistics Admin → Live Experience & ROI",
      tr: "Liste Takibinden Canlı Deneyim & ROI'ye",
    },
    risk: 36,
    tasks: [
      {
        label: {
          de: "Teilnehmerlisten, Namensschilder, Hotel-Rooming-Lists & Standard-Einladungsmails manuell verwalten",
          en: "Manually managing attendee spreadsheets, badges, hotel rooming lists & standard invite emails",
          tr: "Katılımcı listelerini, yaka kartlarını, otel oda dağılımlarını ve standart davet e-postalarını elle yönetme",
        },
        zone: "automate",
        pct: 87,
        tools: ["Cvent / Airmeet AI", "Guest-Management-Bots", "Automated Check-in QR"],
        move: {
          de: "Schaffe manuelle Excel-Gästelisten komplett ab – automatisiere Einladung, Check-in und Badge-Druck Ende-zu-Ende.",
          en: "Eliminate manual Excel guest lists completely — automate invite flows, QR check-in, and on-demand badge printing.",
          tr: "Manuel Excel davetli listelerini tamamen kaldırın; davetiye, QR giriş ve anlık yaka kartı basımını uçtan uca otomatikleştirin.",
        },
      },
      {
        label: {
          de: "Standard-Anfragen für Catering, Mobiliar & Hostessen versenden sowie Post-Event-Zusammenfassungen schreiben",
          en: "Sending routine catering/furniture RFQs & drafting post-event recap summaries",
          tr: "Standart ikram ve ekipman teklif talepleri gönderme ve etkinlik sonrası özet raporları yazma",
        },
        zone: "automate",
        pct: 79,
        tools: ["Vendor RFQ Templates", "Session Transcription AI", "Budget Variance Trackers"],
        move: {
          de: "Verwandle Bühnenvorträge noch am selben Abend per KI-Transkription in personalisierte Follow-up-Pakete für den Vertrieb.",
          en: "Turn stage keynotes into tailored sales follow-up kits the very same evening using automated session transcription.",
          tr: "Sahne konuşmalarını otomatik deşifre ile daha etkinlik akşamında satış ekibi için kişiselleştirilmiş takip paketlerine dönüştürün.",
        },
      },
      {
        label: {
          de: "Messe- & Kongress-ROI mit CRM-Pipeline verknüpfen (Lead-Scanning, Termin-Matchmaking, Pipeline-Attribution)",
          en: "Connecting trade-fair & summit spend to CRM pipeline (AI matchmaking, lead scoring, deal attribution)",
          tr: "Fuar ve kongre bütçesini CRM satış hunisine bağlama (AI eşleştirme, lead puanlama, gelir ölçümü)",
        },
        zone: "augment",
        pct: 37,
        tools: ["Snapaddy / HubSpot Sync", "B2B Matchmaking AI", "Event-ROI-Modelle"],
        move: {
          de: "Ein 250.000-€-Messestand überlebt Budgetrunden nur, wenn du schwarz auf weiß belegst, wie viel Umsatz daraus entstanden ist.",
          en: "A €250k trade-show booth survives CFO scrutiny only when you prove exact qualified pipeline and closed revenue.",
          tr: "250.000 € bütçeli bir fuar standı CFO kesintisinden ancak ürettiği net satış fırsatını rakamla kanıtlarsanız kurtulur.",
        },
      },
      {
        label: {
          de: "Nachhaltige Event-Zertifizierung (ISO 20121) & 3D-Flächen-/Besucherstrom-Vorabsimulation planen",
          en: "Planning ISO 20121 sustainable events & 3D booth/crowd-flow pre-visualizations",
          tr: "ISO 20121 sürdürülebilir etkinlik sertifikasyonu ve 3B alan/ziyaretçi akışı ön simülasyonu planlama",
        },
        zone: "augment",
        pct: 31,
        tools: ["3D Venue Twins", "Event CO₂ Calculators", "ISO 20121 Checklists"],
        move: {
          de: "Konzerne verlangen bei Ausschreibungen zwingend belastbare CO₂-Bilanzen und barrierefreie Besucherführung.",
          en: "Enterprise RFPs increasingly mandate verified carbon accounting and accessible crowd-flow designs.",
          tr: "Kurumsal etkinlik ihaleleri artık doğrulanmış karbon ayak izi hesabı ve erişilebilir ziyaretçi akışı şartı koşuyor.",
        },
        selected: false,
      },
      {
        label: {
          de: "Live-Regie vor Ort, Gewerke-Steuerung (Messebau, Rigging, AV-Technik) & Krisenintervention in Echtzeit",
          en: "Live showcalling, on-site trade coordination (rigging, booth build, AV) & split-second crisis command",
          tr: "Canlı sahne rejisi, saha ekipleri yönetimi (stant inşası, rigging, görüntü/ses) ve anlık kriz müdahalesi",
        },
        zone: "moat",
        pct: 8,
        tools: ["Regiebuch / Cue-to-Cue", "Funk-Kommando", "On-Site Improvisation"],
        move: {
          de: "Wenn 20 Minuten vor Einlass der Hauptredner ausfällt oder der Strom im Hallensektor kippt, zählt nur kühle Präsenz vor Ort.",
          en: "When a keynote speaker cancels or hall power trips 20 minutes before doors open, calm human command saves the show.",
          tr: "Kapılar açılmadan 20 dakika önce ana konuşmacı iptal olduğunda veya salon elektriği kesildiğinde etkinliği yalnızca soğukkanlı saha liderliği kurtarır.",
        },
      },
      {
        label: {
          de: "Versammlungsstättenrecht (MVStättVO), Sicherheitskonzepte mit Behörden & hochpreisiges Sponsoring-Closing",
          en: "German venue safety compliance (MVStättVO), authority sign-offs & six-figure sponsorship sales",
          tr: "Alman toplanma alanları güvenliği mevzuatı (MVStättVO), resmi makam onayları ve yüksek bütçeli sponsorluk satışı",
        },
        zone: "moat",
        pct: 9,
        tools: ["MVStättVO / Brandschutz", "Sanitäts-/Sicherheitsbehörden", "Sponsoring Packages"],
        move: {
          de: "Genehmigungspflichtige Großveranstaltungen und persönliche VIP-/Sponsoren-Beziehungen sind im DACH-Raum vollständig KI-fest.",
          en: "Safety-regulated live venues and personal C-suite sponsor relationships form a rock-solid moat in DACH.",
          tr: "Resmi güvenlik iznine tabi büyük organizasyonlar ve yüz yüze kurulan üst düzey sponsor ilişkileri AI karşısında sarsılmaz bir kaledir.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Zero-Spreadsheet Teilnehmer- & Sales-Lead-Strecke",
          en: "Zero-Spreadsheet Attendee & Booth Lead-Capture Flow",
          tr: "Sıfır Manuel Tablolu Katılımcı ve Fuar Lead Yakalama Akışı",
        },
        hours: 5,
        impact: {
          de: "Follow-up in 2 Std. statt 2 Wochen",
          en: "Sales follow-up in 2h vs. 2 weeks",
          tr: "2 hafta yerine 2 saatte satış takibi",
        },
        tools: ["Snapaddy / Cvent", "CRM-Routing-Workflows"],
        mission: {
          de: "Richte einen vollautomatischen Messe-Lead-Flow ein, der Visitenkarten/QR-Scans mit Gesprächsnotiz direkt dem richtigen Vertriebler im CRM zuweist.",
          en: "Build an automated trade-show lead flow routing badge/card scans and voice notes straight to the right account executive in CRM.",
          tr: "Yaka kartı/kartvizit taramalarını ve sesli görüşme notlarını doğrudan ilgili satış temsilcisinin CRM ekranına düşüren otomatik bir akış kurun.",
        },
        artifact: {
          de: "Echtzeit-Messe-Lead-Playbook",
          en: "Real-Time Trade Fair Lead Routing Spec",
          tr: "Gerçek Zamanlı Fuar Lead Aktarım Rehberi",
        },
      },
      {
        phase: 1,
        title: {
          de: "KI-gestütztes Regiebuch-, Ausschreibungs- & Budget-Controlling",
          en: "AI-Assisted Run-of-Show, Vendor RFQ & Cost-Control System",
          tr: "AI Destekli Akış Senaryosu, Tedarikçi İhale ve Bütçe Kontrol Sistemi",
        },
        hours: 5,
        impact: {
          de: "-40 % Planungsbürokratie",
          en: "-40% admin planning overhead",
          tr: "%-40 idari planlama yükü",
        },
        tools: ["Master-Budget-Tracker", "Gewerke-Schnittstellenliste"],
        mission: {
          de: "Standardisiere ein dynamisches Gewerke- und Kosten-Cockpit inklusive Nachtrags-Frühwarnung für Messebau, AV und Catering.",
          en: "Standardize a live trade-and-cost cockpit with early change-order alerts across booth build, AV, and catering.",
          tr: "Stant inşası, ses/görüntü ve ikram kalemlerinde ek maliyet erken uyarısı içeren standart bir canlı bütçe panosu kurun.",
        },
        artifact: {
          de: "Event-Kosten- & Gewerke-Steuerungsmatrix",
          en: "Live Event Cost & Vendor Control Matrix",
          tr: "Canlı Etkinlik Maliyet ve Tedarikçi Kontrol Matrisi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "MVStättVO-Sicherheitskonzept & Veranstaltungsleiter-Kompetenz",
          en: "MVStättVO Venue Safety & Certified Event Safety Leadership",
          tr: "MVStättVO Mekan Güvenliği ve Sorumlu Etkinlik Yöneticisi Yetkinliği",
        },
        hours: 8,
        impact: {
          de: "Pflichtqualifikation für Großevents",
          en: "Unlocks high-budget productions",
          tr: "Büyük bütçeli prodüksiyonlar için zorunlu yetkinlik",
        },
        tools: ["MVStättVO § 38 / § 43", "Räumungs- & Unwettermatrix"],
        mission: {
          de: "Erstelle eine strukturierte Sicherheits- und Eskalationsmatrix (Brandschutz, Personendichte, Abbruchkriterien, Behördenkette) für 1.500 Gäste.",
          en: "Draft a structured crowd-safety and escalation matrix (fire egress, density, weather abort triggers, authority chain) for 1,500 attendees.",
          tr: "1.500 katılımcılı bir organizasyon için tahliye, yoğunluk, hava durumu durdurma kriterleri ve resmi makam zincirini içeren güvenlik matrisi hazırlayın.",
        },
        artifact: {
          de: "Sicherheits- & Eskalationshandbuch Live-Event",
          en: "Venue Safety & Crisis Escalation Manual",
          tr: "Mekan Güvenliği ve Kriz Eskalasyon El Kitabı",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Content-Repurposing-Maschine aus jedem Flagship-Event",
          en: "365-Day Content Repurposing Engine from Flagship Events",
          tr: "Ana Etkinliklerden 365 Günlük İçerik Üretim Mekanizması",
        },
        hours: 6,
        impact: {
          de: "Verlängert Event-Wirkung auf 6 Monate",
          en: "Extends event ROI across 6 months",
          tr: "Etkinlik getirisini 6 aya yayma",
        },
        tools: ["On-Site Video Pod", "AI Transcript-to-Whitepaper"],
        mission: {
          de: "Plane auf der Veranstaltung ein festes Content-Studio ein, das an zwei Messetagen 30 Kunden-Statements und 1 Branchenreport produziert.",
          en: "Integrate an on-site content studio into your floor plan capturing 30 executive video clips and 1 industry benchmark report in two days.",
          tr: "İki fuar gününde 30 müşteri video görüşü ve 1 sektör raporu üretecek saha içi mini içerik stüdyosunu yerleşim planına entegre edin.",
        },
        artifact: {
          de: "Event-to-Content-Produktionsplan",
          en: "On-Site Event Content Studio Blueprint",
          tr: "Etkinlik İçi İçerik Stüdyosu Üretim Planı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "B2B-Sponsoring-Architektur & Konferenz-Monetarisierung",
          en: "B2B Sponsorship Architecture & Summit Monetization",
          tr: "B2B Sponsorluk Mimarisi ve Zirve Gelir Modellemesi",
        },
        hours: 7,
        impact: {
          de: "Vom Kostenblock zum Profit-Center",
          en: "Turns events from cost into profit",
          tr: "Etkinliği gider kaleminden kâr merkezine dönüştürme",
        },
        tools: ["Tiered Partner Packages", "C-Level Roundtable Format"],
        mission: {
          de: "Entwirf ein mehrstufiges Sponsoring-Konzept für einen Kundenkongress, das 60–100 % der Produktionskosten über Partner-Pakete refinanziert.",
          en: "Design a tiered partner prospectus for a customer summit that underwrites 60–100% of production costs via high-value B2B sponsorships.",
          tr: "Üretim maliyetinin %60–100'ünü yüksek değerli iş ortaklığı paketleriyle karşılayan kademeli bir kurumsal zirve sponsorluk dosyası tasarlayın.",
        },
        artifact: {
          de: "Refinanziertes Kongress-Sponsoring-Deck",
          en: "Self-Funding B2B Summit Prospectus",
          tr: "Kendi Maliyetini Karşılayan B2B Zirve Sponsorluk Dosyası",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Leitung Live-Marketing & Globales Messe-Portfolio",
          en: "Head of Live Marketing / Global Experiential Lead",
          tr: "Canlı Pazarlama ve Küresel Deneyim Direktörlüğü",
        },
        hours: 6,
        impact: {
          de: "65k–90k € Konzern-Zielband",
          en: "€65k–90k enterprise target band",
          tr: "65k–90k € kurumsal hedef gelir bandı",
        },
        tools: ["Global Trade-Fair Portfolio", "Pipeline-per-Euro-Metrik"],
        mission: {
          de: "Bewerte das gesamte Jahres-Messeportfolio eines Unternehmens nach Kosten pro qualifiziertem Verkaufsgespräch und streiche schwache Pflichttermine.",
          en: "Audit an annual corporate trade-fair calendar by cost per qualified opportunity, cutting legacy vanity shows to fund flagship summits.",
          tr: "Şirketin yıllık fuar takvimini nitelikli satış görüşmesi başı maliyete göre denetleyin; verimsiz fuarları eleyip ana zirvelere bütçe aktarın.",
        },
        artifact: {
          de: "Jahres-Messeportfolio-ROI-Strategie",
          en: "Annual Experiential Portfolio ROI Strategy",
          tr: "Yıllık Fuar ve Deneyim Portföyü ROI Stratejisi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Head of Field Marketing & B2B Executive Events (Tech / Industrie)",
          en: "Head of Field Marketing & B2B Executive Events",
          tr: "Saha Pazarlaması (Field Marketing) ve B2B Üst Düzey Etkinlik Lideri",
        },
        overlap: 85,
        salaryDelta: "+16.000 € – 28.000 € / Jahr",
        riskDrop: "-35% Risiko",
        missing: ["CRM Pipeline Attribution", "Account-Based Dinners", "DACH Demand Generation"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
      {
        target: {
          de: "Kongress-Direktor / Projektleiter Leitmessen (Messegesellschaften & Verbände)",
          en: "Congress Director / Trade Fair Portfolio Lead",
          tr: "Kongre Direktörü / Ana Fuar Portföy Yöneticisi",
        },
        overlap: 88,
        salaryDelta: "+14.000 € – 26.000 € / Jahr",
        riskDrop: "-40% Risiko",
        missing: ["Aussteller- & Sponsoring-P&L", "MVStättVO Verantwortung", "International Key Accounts"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "B2B-Vertrauen",
        level: "Chance",
        title: {
          de: "Je mehr KI-Outreach die Postfächer flutet, desto stärker konvertieren exklusive Live-Roundtables",
          en: "As AI sales spam floods inboxes, curated 25-person executive dinners deliver record pipeline ROI",
          tr: "AI satış e-postaları gelen kutularını doldurdukça 25 kişilik seçkin yüz yüze yönetici buluşmaları rekor dönüşüm sağlıyor",
        },
        summary: {
          de: "Field-Marketing-Events werden im B2B-Vertrieb wieder zum wichtigsten Abschluss-Beschleuniger.",
          en: "Intimate regional field events have become the #1 deal accelerator in enterprise B2B sales.",
          tr: "Butik bölgesel saha etkinlikleri kurumsal B2B satışta bir numaralı anlaşma hızlandırıcısı haline geldi.",
        },
        action: {
          de: "Schlage deinem Vertrieb ein kuratiertes C-Level-Fachdinner statt eines weiteren Online-Webinars vor.",
          en: "Pitch a curated 20-seat executive roundtable to your sales VP instead of another low-attendance webinar.",
          tr: "Satış yönetiminize düşük katılımlı bir webinar daha yapmak yerine 20 kişilik seçkin bir yönetici yuvarlak masa yemeği önerin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Agentur-Margen",
        level: "Kritisch",
        title: {
          de: "Kunden streichen Agentur-Stundensätze für reine Teilnehmer-Administration und Hotelbuchung",
          en: "Corporate clients cut agency hourly fees for routine attendee registration and travel admin",
          tr: "Kurumsal müşteriler salt katılımcı kaydı ve otel organizasyonu için ödenen ajans saatlik ücretlerini kesiyor",
        },
        summary: {
          de: "Reine Logistik-Abwicklung bringt keine Marge mehr – Konzeption, Gewerke-Steuerung und Messbarkeit zählen.",
          en: "Pure spreadsheet logistics no longer commands margin — creative staging, technical production, and ROI tracking do.",
          tr: "Salt lojistik takibi artık marj üretmiyor; sahne kurgusu, teknik prodüksiyon ve satış etkisi ölçümü değer görüyor.",
        },
        action: {
          de: "Wechsle von kleineren Full-Service-Agenturen auf Unternehmensseite (Inhouse Field Marketing) oder zu Messegesellschaften.",
          en: "Consider moving from low-margin logistics agencies to in-house enterprise field marketing or major venue operators.",
          tr: "Düşük marjlı lojistik ajanslarından kurum içi saha pazarlaması (field marketing) ekiplerine veya büyük fuar kuruluşlarına geçişi değerlendirin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Sicherheit & ESG",
        level: "Hoch",
        title: {
          de: "Verschärfte kommunale Auflagen zu Veranstaltungssicherheit und Abfallvermeidung auf deutschen Messen",
          en: "Tighter municipal safety rules and reusable-booth mandates reshape German trade-fair planning",
          tr: "Alman fuarlarında sıkılaşan belediye güvenlik kuralları ve modüler/sürdürülebilir stant şartları planlamayı değiştiriyor",
        },
        summary: {
          de: "Einweg-Messebau wird abgestraft; zertifizierte Systemstände und geprüfte Sicherheitsleiter sind gefragt.",
          en: "Single-use booth construction faces penalties while modular sustainable builds and certified safety leads thrive.",
          tr: "Tek kullanımlık stant inşası yaptırımla karşılaşırken modüler sürdürülebilir sistemler ve sertifikalı güvenlik uzmanları öne çıkıyor.",
        },
        action: {
          de: "Ergänze dein Profil um eine Weiterbildung zum/zur Sachkundigen für Veranstaltungssicherheit (MVStättVO).",
          en: "Add formal German venue-safety certification (Sachkunde Veranstaltungssicherheit) to your credentials.",
          tr: "Özgeçmişinize resmi Alman etkinlik güvenliği uzmanlığı (MVStättVO) sertifikasını ekleyin.",
        },
      },
    ],
    faqs: [
      {
        question: "Ist Event- & Messemanagement ein krisen- und KI-sicherer Beruf?",
        answer: "Die physische Durchführung vor Ort, Sicherheitsverantwortung und echte menschliche Begegnung lassen sich nicht digital ersetzen. KI übernimmt vor allem den ungeliebten Büro-Ballast aus Teilnehmerlisten, Einladungen und Protokollen.",
      },
      {
        question: "Wo verdient man im Eventbereich in Deutschland deutlich besser als in klassischen Agenturen?",
        answer: "Auf Unternehmensseite im B2B Field & Experiential Marketing (Software, MedTech, Industrie, Finanzen) sowie bei großen deutschen Messegesellschaften – dort liegen Gehälter oft 15.000–25.000 € über Agenturniveau.",
      },
      {
        question: "Welche Zusatzkompetenz hebt Eventmanager 2026 sofort ab?",
        answer: "Die Kombination aus CRM-/Pipeline-Messbarkeit (HubSpot/Salesforce Attribution) und rechtlicher Sicherheit nach Versammlungsstättenverordnung (MVStättVO).",
      },
    ],
  }),

  buildCareerRole({
    slug: "produktmanager-industrie",
    category: "business_design",
    badge: "Industrie-PM",
    title: {
      de: "Technischer Produktmanager (Industrie, Maschinenbau & Hardware)",
      en: "Technical Product Manager (Industrial, Machinery & Hardware)",
      tr: "Teknik Ürün Yöneticisi (Sanayi, Makine & Donanım)",
    },
    summary: {
      de: "Wettbewerbs-Datenblattvergleiche, Lastenheft-Übersetzungen und Standard-Release-Dokumentationen beschleunigen sich per KI massiv. Im DACH-Kernsektor aus Maschinenbau, Sensorik, MedTech und Automation explodiert der Wert von Produktmanagern, die Hardware mit wiederkehrenden Software-/KI-Services, CE-/Normen-Sicherheit und starker Preissetzungsmacht verbinden.",
      en: "Competitor spec matrices, requirement translations, and release notes now take hours instead of weeks. Across DACH machinery, sensors, MedTech, and automation, top pay goes to PMs who bundle hardware with recurring AI/software revenue, CE compliance, and disciplined value pricing.",
      tr: "Rakip teknik föy karşılaştırmaları, şartname çevirileri ve sürüm notları artık haftalar yerine saatler sürüyor. DACH makine, sensör, medikal teknoloji ve otomasyon sektörlerinde donanımı tekrarlayan yazılım/AI gelir modelleri, CE mevzuatı ve değer odaklı fiyatlamayla birleştiren ürün yöneticileri zirveye çıkıyor.",
    },
    salaryNow: "76.000 €",
    salaryAi: "99.000 €",
    uplift: "+30%",
    shiftBadge: {
      de: "Lastenheft-Verwalter → Smart-Product P&L",
      en: "Spec Writer → Smart-Product P&L Owner",
      tr: "Şartname Yazımından Akıllı Ürün Liderliğine",
    },
    risk: 29,
    tasks: [
      {
        label: {
          de: "Wettbewerber-Kataloge, Datenblätter & Ausschreibungstexte manuell in Vergleichstabellen abtippen",
          en: "Manually copying competitor catalogs, datasheets & tender specs into comparison spreadsheets",
          tr: "Rakip kataloglarını, teknik veri föylerini ve ihale şartnamelerini karşılaştırma tablolarına elle aktarma",
        },
        zone: "automate",
        pct: 84,
        tools: ["Technical PDF RAG", "Patent/Spec Scrapers", "PLM Assistants"],
        move: {
          de: "Lass technische Parameter-Tabellen automatisch extrahieren und konzentriere dich auf echte Zahlungsbereitschaft beim Endkunden.",
          en: "Automate parameter extraction across PDFs so you spend your time validating real willingness-to-pay at customer plants.",
          tr: "Teknik parametre tablolarını PDF'lerden otomatik çekin; zamanınızı müşteri fabrikalarında gerçek ödeme istekliliğini doğrulamaya ayırın.",
        },
      },
      {
        label: {
          de: "Vertriebsschulungs-Folien, mehrsprachige Release-Notes & Produktkatalog-Texte aus CAD/PLM ableiten",
          en: "Drafting sales battlecards, multilingual release notes & catalog copy from PLM/CAD specs",
          tr: "PLM/CAD verilerinden satış sunumları, çok dilli sürüm notları ve ürün kataloğu metinleri türetme",
        },
        zone: "automate",
        pct: 78,
        tools: ["PIM/PLM Content AI", "DeepL / LLM Glossaries", "Sales Enablement Bots"],
        move: {
          de: "Automatisiere die Katalog- und Sprachpflege über dein PIM-System statt Ingenieurstunden mit Textkorrekturen zu verschwenden.",
          en: "Automate multilingual catalog generation directly inside your PIM workflow instead of editing copy manually.",
          tr: "Çok dilli katalog ve doküman üretimini manuel metin düzeltmek yerine doğrudan PIM iş akışında otomatikleştirin.",
        },
      },
      {
        label: {
          de: "Hybride Geschäftsmodelle (Hardware + Edge-KI / Predictive Maintenance / Pay-per-Use) kalkulieren",
          en: "Designing hybrid business models (hardware + edge AI, predictive maintenance & recurring software)",
          tr: "Hibrit iş modelleri (donanım + uçta AI, kestirimci bakım ve abonelik yazılımları) kurgulama ve hesaplama",
        },
        zone: "augment",
        pct: 34,
        tools: ["IoT Telemetry Analytics", "Hardware+SaaS Unit Economics", "OPC UA / MQTT"],
        move: {
          de: "Reiner Stahl- und Hardwareverkauf steht unter Preisdruck aus Asien – digitale Service-Margen sichern den DACH-Standort.",
          en: "Pure hardware faces fierce Asian price pressure — high-margin digital service layers protect European industrial profitability.",
          tr: "Salt donanım satışı Asya kaynaklı fiyat baskısı altında; yüksek marjlı dijital servis katmanları DACH sanayi kârlılığını koruyor.",
        },
      },
      {
        label: {
          de: "Regulatorische Produkt-Compliance (EU-Maschinenverordnung, Cyber Resilience Act, CE, AI Act) einplanen",
          en: "Embedding EU Machinery Regulation, Cyber Resilience Act (CRA) & CE conformity into roadmaps",
          tr: "AB Makine Tüzüğü, Siber Dayanıklılık Yasası (CRA) ve CE uyumluluğunu ürün yol haritasına entegre etme",
        },
        zone: "augment",
        pct: 28,
        tools: ["CRA SBOM Check", "EU-Maschinenverordnung 2023/1230", "Requirements Traceability (Polarion/Jama)"],
        move: {
          de: "Ab 2026/2027 darf vernetzte Industriehardware ohne Cyber-Resilience-Nachweis in der EU nicht mehr auf den Markt – dein Wissensvorsprung!",
          en: "Connected industrial products cannot ship in Europe without Cyber Resilience Act compliance — own this bridge early.",
          tr: "Bağlantılı sanayi ürünleri Siber Dayanıklılık Yasası (CRA) uyumu olmadan AB pazarına çıkamayacak; bu uzmanlığı erkenden sahiplenin.",
        },
        selected: false,
      },
      {
        label: {
          de: "Vor-Ort-Gemba-Discovery in Werkhallen, Baustellen & Kliniken (unausgesprochene Prozessprobleme erkennen)",
          en: "On-site Gemba discovery on factory floors, job sites & clinics to spot unspoken workflow bottlenecks",
          tr: "Fabrika sahasında, şantiyede ve kliniklerde yerinde gözlem (Gemba) yaparak dile getirilmeyen darboğazları yakalama",
        },
        zone: "moat",
        pct: 9,
        tools: ["Gemba Interviews", "OEE / Rüstzeit-Messung", "Prototyp-Feldtest"],
        move: {
          de: "Kein Sprachmodell sieht, warum ein Maschinenbediener mit öligen Handschuhen dein Touchdisplay umgeht – geh in die Werkhalle.",
          en: "No LLM can observe why an operator in oily gloves bypasses your HMI screen — physical shop-floor empathy is irreplaceable.",
          tr: "Hiçbir yapay zeka yağlı eldivenli operatörün ekranınızı neden atladığını göremez; sahadaki fiziksel gözlem ikame edilemez.",
        },
      },
      {
        label: {
          de: "Harte Portfolio-Entscheidungen (Variantenreduktion, Make-or-Buy, Preiserhöhungen) zwischen F&E, Werk & Vertrieb durchsetzen",
          en: "Driving tough portfolio trade-offs (SKU pruning, make-or-buy, value pricing) across R&D, plant & sales",
          tr: "Ar-Ge, fabrika ve satış arasında zorlu portföy kararlarını (varyant azaltma, yap/satın al, değer bazlı fiyatlama) yönetme",
        },
        zone: "moat",
        pct: 10,
        tools: ["80/20 Portfolio-Bereinigung", "Target Costing", "Executive Gate Reviews"],
        move: {
          de: "Im deutschen Ingenieurbetrieb ’Nein’ zu verliebten Sonderentwicklungen ohne Marktvolumen zu sagen, spart Millionen an F&E-Budget.",
          en: "Saying 'no' to pet engineering features without commercial volume saves millions in multi-year hardware R&D.",
          tr: "Ticari hacmi olmayan mühendislik fantezilerine 'hayır' diyebilmek çok yıllı donanım Ar-Ge bütçesinde milyonlar kurtarır.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "KI-gestütztes Wettbewerbs-, Patent- & Ausschreibungs-Radar",
          en: "AI-Powered Competitor, Patent & Tender Intelligence",
          tr: "AI Destekli Rakip, Patent ve İhale İstihbarat Radarı",
        },
        hours: 5,
        impact: {
          de: "10h/Monat Recherche gespart",
          en: "Saves 10h/month of spec hunting",
          tr: "Ayda 10 saat teknik tarama tasarrufu",
        },
        tools: ["Espacenet + RAG", "Technical Battlecards"],
        mission: {
          de: "Baue eine strukturierte Wissensbasis, die neue Wettbewerbs-Datenblätter und Schutzrechte automatisch gegen deine Produktlinie spiegelt.",
          en: "Build a structured intelligence hub benchmarking competitor datasheets and patent filings against your product line.",
          tr: "Rakip teknik föylerini ve yeni patent başvurularını kendi ürün serinizle otomatik karşılaştıran bir istihbarat tabanı kurun.",
        },
        artifact: {
          de: "Technisches Sales-Battlecard-System",
          en: "Technical Competitive Battlecard Pack",
          tr: "Teknik Rekabet Karşılaştırma Kartları",
        },
      },
      {
        phase: 1,
        title: {
          de: "80/20-Varianten- & Deckungsbeitrags-Analyse im Bestand",
          en: "80/20 SKU Complexity & Contribution-Margin Audit",
          tr: "80/20 Varyant Karmaşıklığı ve Katkı Payı Denetimi",
        },
        hours: 6,
        impact: {
          de: "+3–6 Prozentpunkte Produktmarge",
          en: "+3–6 pts gross-margin lift",
          tr: "Brüt ürün marjında +3–6 puan artış",
        },
        tools: ["ERP-Absatzdaten", "ABC/XYZ-Komplexitätskosten"],
        mission: {
          de: "Identifiziere die untersten 30 % deiner Artikelnummern (Exoten-Varianten), die Lager, Einkauf und Support mehr kosten als sie einspielen.",
          en: "Identify the bottom 30% long-tail SKUs draining engineering, inventory, and service margin, and draft a phase-out/surcharge plan.",
          tr: "Stok, mühendislik ve servis marjını eriten en düşük hacimli %30 varyantı tespit edip kademeli sonlandırma veya ek fiyat planı hazırlayın.",
        },
        artifact: {
          de: "Portfolio-Bereinigungs- & Aufpreisplan",
          en: "SKU Rationalization & Pricing Proposal",
          tr: "Varyant Sadeleştirme ve Fiyatlandırma Planı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Smart-Service- & Edge-AI-Monetarisierung für Industriegeräte",
          en: "Smart-Service & Edge-AI Monetization for Industrial Hardware",
          tr: "Sanayi Donanımları İçin Akıllı Servis ve Edge-AI Gelir Modeli",
        },
        hours: 8,
        impact: {
          de: "Wiederkehrender ARR-Umsatz",
          en: "Unlocks recurring software ARR",
          tr: "Tekrarlayan yıllık yazılım geliri (ARR) yaratma",
        },
        tools: ["OEE-Mehrwertrechner", "Tiered Licensing (Basic / Pro / AI)"],
        mission: {
          de: "Entwirf für eine reale Maschine ein digitales Zusatzpaket (z. B. Verschleißprognose oder Energieoptimierung) mit glasklarem Amortisationsrechner unter 9 Monaten.",
          en: "Design a digital add-on tier (e.g., wear prediction or energy optimization) for a hardware line with a customer payback under 9 months.",
          tr: "Bir makine serisi için müşteriye 9 aydan kısa sürede kendini amorti eden dijital ek paket (ör. aşınma tahmini veya enerji optimizasyonu) tasarlayın.",
        },
        artifact: {
          de: "Hardware-plus-SaaS Business Case",
          en: "Hardware-Plus-SaaS Packaging & ROI Model",
          tr: "Donanım + SaaS Paketleme ve ROI Modeli",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Cyber Resilience Act (CRA) & EU-Maschinenverordnung in der Roadmap",
          en: "Cyber Resilience Act (CRA) & EU Machinery Regulation Readiness",
          tr: "Siber Dayanıklılık Yasası (CRA) ve AB Makine Tüzüğü Yol Haritası",
        },
        hours: 7,
        impact: {
          de: "Schützt EU-Marktzulassung (CE)",
          en: "Secures EU CE market access",
          tr: "AB pazarı CE satış iznini güvenceye alma",
        },
        tools: ["SBOM & Security Updates", "VO (EU) 2023/1230"],
        mission: {
          de: "Übersetze die neuen Pflichten zu Over-the-Air-Sicherheitsupdates, Schwachstellenmanagement und KI-Steuerungen in konkrete System-Anforderungen für F&E.",
          en: "Translate mandatory CRA security-update, SBOM, and safety-control rules into concrete engineering backlog epics.",
          tr: "Zorunlu CRA güvenlik güncellemesi, yazılım bileşen listesi (SBOM) ve emniyet kurallarını Ar-Ge için net teknik gereksinimlere dönüştürün.",
        },
        artifact: {
          de: "CRA- & CE-Anforderungs-Checkliste",
          en: "CRA & Machinery Regulation Product Spec",
          tr: "CRA ve Makine Tüzüğü Ürün Gereksinim Rehberi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Value-Based Pricing statt Cost-Plus-Kalkulation",
          en: "Value-Based Industrial Pricing Instead of Cost-Plus Markup",
          tr: "Maliyet Artı Kar Yerine Değer Bazlı Sanayi Fiyatlaması",
        },
        hours: 7,
        impact: {
          de: "Direkter EBIT-Booster",
          en: "Immediate EBIT expansion",
          tr: "Doğrudan FVÖK (EBIT) marj artışı",
        },
        tools: ["Economic Value Estimation (EVE)", "Rabatt-Leitplanken"],
        mission: {
          de: "Berechne den ökonomischen Kundennutzen (Stillstandskosten, Ausschuss, Personalzeit) deines Top-Produkts und leite daraus Preis- und Rabattgrenzen für den Vertrieb ab.",
          en: "Quantify customer economic value (saved downtime, scrap, labor) for your flagship line and set strict sales discount guardrails.",
          tr: "Ana ürününüzün müşteriye sağladığı ekonomik kazancı (duruş, fire, işçilik tasarrufu) hesaplayıp satış ekibi için net iskonto sınırları belirleyin.",
        },
        artifact: {
          de: "Value-Pricing- & Rabatt-Architektur",
          en: "Industrial Value-Pricing & Discount Playbook",
          tr: "Sanayi Değer Bazlı Fiyatlama ve İskonto Rehberi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Aufstieg zum Director Product Management / Business Unit Lead",
          en: "Advancing to Director of Product Management / Business Unit Lead",
          tr: "Ürün Yönetimi Direktörlüğü / İş Birimi Liderliği Yolu",
        },
        hours: 6,
        impact: {
          de: "95k–130k € Zielband (IG Metall AT)",
          en: "€95k–130k executive band",
          tr: "95k–130k € üst düzey gelir bandı",
        },
        tools: ["3-Jahres-Produktlinien-GuV", "Stage-Gate-Investitionsrechnung"],
        mission: {
          de: "Erstelle eine 3-Jahres-Produktlinienstrategie mit CAPEX/F&E-Bedarf, Plattform-Baukastenlogik und Ziel-Deckungsbeitrag für die Geschäftsführung.",
          en: "Build a 3-year product-line P&L roadmap aligning R&D capex, modular platform architecture, and gross-margin targets.",
          tr: "Ar-Ge yatırım bütçesini, modüler platform mimarisini ve hedef kâr marjlarını birleştiren 3 yıllık ürün grubu stratejisi hazırlayın.",
        },
        artifact: {
          de: "3-Jahres-Produktlinien-Businessplan",
          en: "3-Year Product Line P&L & Platform Strategy",
          tr: "3 Yıllık Ürün Grubu Kâr/Zarar ve Platform Stratejisi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Head of Digital Products & Industrial AI / IoT Solutions",
          en: "Head of Digital Products & Industrial AI / IoT",
          tr: "Dijital Ürünler ve Endüstriyel AI / IoT Lideri",
        },
        overlap: 84,
        salaryDelta: "+18.000 € – 32.000 € / Jahr",
        riskDrop: "-36% Risiko",
        missing: ["Recurring SaaS Metrics", "Edge/Cloud Telemetry", "Agile Hardware-Software Sync"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
      {
        target: {
          de: "Business Unit Leiter / Bereichsleiter Produktportfolio (Mittelstand)",
          en: "Business Unit Director / Portfolio P&L Lead",
          tr: "İş Birimi Direktörü (Business Unit Lead) / Portföy Lideri",
        },
        overlap: 82,
        salaryDelta: "+22.000 € – 42.000 € / Jahr",
        riskDrop: "-40% Risiko",
        missing: ["Volle GuV-Verantwortung", "Internationaler Händlerschlüssel", "Value Pricing Governance"],
        timeframe: { de: "75–90 Tage", en: "75–90 days", tr: "75–90 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Cyber Resilience Act",
        level: "Hoch",
        title: {
          de: "EU Cyber Resilience Act zwingt Maschinen- und Gerätebauer zum radikalen Umbau ihrer Produkt-Roadmaps",
          en: "EU Cyber Resilience Act forces industrial equipment makers to overhaul embedded product roadmaps",
          tr: "AB Siber Dayanıklılık Yasası makine ve cihaz üreticilerini gömülü ürün yol haritalarını yenilemeye zorluyor",
        },
        summary: {
          de: "Technisches Produktmanagement rückt ins Zentrum zwischen Elektronikentwicklung, IT-Security und CE-Zulassung.",
          en: "Technical PMs sit right at the nexus of firmware engineering, cybersecurity, and CE conformity.",
          tr: "Teknik ürün yöneticileri gömülü yazılım, siber güvenlik ve CE uygunluğunun tam kesişim noktasına yerleşiyor.",
        },
        action: {
          de: "Prüfe, welche vernetzten Baugruppen deines Portfolios bis 2027 update- und SBOM-fähig sein müssen.",
          en: "Audit which connected modules in your portfolio require OTA update and SBOM capability ahead of CRA deadlines.",
          tr: "Portföyünüzdeki hangi bağlantılı modüllerin CRA takvimi öncesinde uzaktan güncelleme ve SBOM yeteneğine kavuşması gerektiğini denetleyin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Smart Services",
        level: "Chance",
        title: {
          de: "Aftermarket-Service und KI-Diagnose-Abos liefern im DACH-Maschinenbau inzwischen über 50 % des Gewinns",
          en: "Aftermarket service and AI diagnostics subscriptions now drive over 50% of operating profit in DACH machinery",
          tr: "Satış sonrası servis ve AI arıza teşhis abonelikleri DACH makine sektöründe artık faaliyet kârının %50'sinden fazlasını üretiyor",
        },
        summary: {
          de: "Wer Neumaschinen mit digitalen Wartungs- und Ersatzteil-Ökosystemen koppelt, wird intern zum Wachstumstreiber.",
          en: "PMs who pair equipment sales with recurring digital spares and uptime services command top executive visibility.",
          tr: "Makine satışını dijital yedek parça ve süreklilik abonelikleriyle birleştiren ürün yöneticileri üst yönetimde yıldızlaşıyor.",
        },
        action: {
          de: "Analysiere die 5 häufigsten ungeplanten Stillstandsgründe deiner installierten Maschinenbasis.",
          en: "Analyze the top 5 unplanned downtime causes across your installed fleet to spot an AI service opportunity.",
          tr: "Kurulu makine parkındaki en sık 5 plansız duruş nedenini analiz ederek yeni bir dijital servis fırsatı çıkarın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Asien-Wettbewerb",
        level: "Kritisch",
        title: {
          de: "Standard-Komponenten ohne Systemintegration geraten durch chinesische Anbieter unter 25–35 % Preisdruck",
          en: "Standalone mid-range industrial hardware faces 25–35% price undercutting from Chinese competitors",
          tr: "Sistem entegrasyonu sunmayan standart sanayi donanımları Çinli rakiplerin %25–35 fiyat baskısıyla karşı karşıya",
        },
        summary: {
          de: "'Made in Germany' allein verkauft keine Standard-Baugruppe mehr – Gesamtsystem-Effizienz und Prozessintegration entscheiden.",
          en: "'Made in Germany' alone no longer sells commodity hardware — workflow integration and guaranteed uptime win.",
          tr: "Tek başına 'Made in Germany' etiketi standart parçayı satmaya yetmiyor; süreç entegrasyonu ve garanti edilen verimlilik kazandırıyor.",
        },
        action: {
          de: "Positioniere dein Produkt über nachweisbare Prozesskosten-Senkung beim Kunden statt über reine Bauteil-Features.",
          en: "Reposition your roadmap around verifiable customer total-cost reduction rather than isolated component specs.",
          tr: "Ürün yol haritanızı tekil parça özellikleri yerine müşteride kanıtlanabilir toplam süreç maliyeti düşüşü etrafında konumlandırın.",
        },
      },
    ],
    faqs: [
      {
        question: "Warum hat der Technische Produktmanager in der Industrie ein so niedriges KI-Ersetzungsrisiko?",
        answer: "Weil physische Hardware, Normen-/CE-Haftung, Fertigungsrestriktionen, Kundenbesuche in Werkhallen und politische Abstimmung zwischen Entwicklung und Vertrieb keine reine Bildschirmaufgabe sind.",
      },
      {
        question: "Wie unterscheidet sich Industrie-Produktmanagement von reinem Software-PM?",
        answer: "Hardware verzeiht kein schnelles 'Fix it next sprint': Werkzeugkosten, Lieferzeiten, EU-Maschinenverordnung und 10–15 Jahre Produktlebenszyklus verlangen saubere Systemarchitektur kombiniert mit modernen Software-/IoT-Zyklen.",
      },
      {
        question: "Welche Gehälter sind im technischen Produktmanagement (IG Metall / Chemie / MedTech) üblich?",
        answer: "Einsteiger mit Ingenieurhintergrund starten meist bei 65.000–74.000 €, erfahrene Senior PMs und Portfolio-Verantwortliche erreichen im Tarif- und AT-Bereich regelmäßig 88.000–115.000 €.",
      },
    ],
  }),

  buildCareerRole({
    slug: "oeffentliche-verwaltung",
    category: "finance_law",
    badge: "Öffentlicher Dienst",
    title: {
      de: "Öffentliche Verwaltung, E-Government & Fachreferent/in (Bund, Land, Kommune)",
      en: "Public Administration, E-Government & Policy Officer (Federal, State & Municipal)",
      tr: "Kamu Yönetimi, E-Devlet & Uzman Raportör (Federal, Eyalet & Belediye)",
    },
    summary: {
      de: "Formularprüfung, Sitzungsprotokolle, Bürger-Erstauskünfte und Bescheid-Rohfassungen werden in deutschen Behörden zunehmend über souveräne Verwaltungs-KI (z. B. F13 / Landes-LLMs) und E-Akte beschleunigt. Durch die Ruhestandswelle von über einer Million Beschäftigten bis 2030 herrscht historischer Aufstiegs-Sog in E-Government-Steuerung, Vergaberecht und Ermessensentscheidungen.",
      en: "Form checks, council minutes, citizen FAQs, and draft administrative notices are accelerating via sovereign government LLMs and digital case files (E-Akte). With over a million DACH civil servants retiring by 2030, career progression into E-Government leadership, public procurement, and discretionary law has never been faster.",
      tr: "Form kontrolleri, meclis tutanakları, vatandaş ön bilgilendirmesi ve idari karar taslakları egemen kamu yapay zekası (ör. F13) ve elektronik dosya (E-Akte) sistemleriyle hızlanıyor. 2030'a kadar bir milyondan fazla kamu çalışanının emekli olmasıyla e-devlet dönüşümü, kamu ihale hukuku ve takdir yetkisi içeren üst kadrolarda tarihi bir yükselme fırsatı doğuyor.",
    },
    salaryNow: "52.000 €",
    salaryAi: "68.000 €",
    uplift: "+31%",
    shiftBadge: {
      de: "Akten-Bearbeiter → E-Gov-Gestalter",
      en: "Paper Clerk → Digital State Architect",
      tr: "Evrak Memurluğundan Dijital Kamu Mimarlığına",
    },
    risk: 44,
    tasks: [
      {
        label: {
          de: "Vollständigkeitsprüfung von Standard-Anträgen, Datenübertragung zwischen Fachverfahren & Bürger-FAQ-Auskünfte",
          en: "Checking routine applications for completeness, re-keying data across legacy registers & answering standard citizen FAQs",
          tr: "Standart başvuruların eksiksizliğini kontrol etme, kurum içi siciller arasında veri aktarma ve rutin vatandaş sorularını yanıtlama",
        },
        zone: "automate",
        pct: 85,
        tools: ["OZG-EfA-Onlinedienste", "Registermodernisierung (NOOTS)", "Behörden-Chatbots"],
        move: {
          de: "Wechsle weg von reiner Antrags-Abtipp-Sachbearbeitung – das Once-Only-Prinzip ersetzt manuelle Registerabfragen schrittweise.",
          en: "Move out of repetitive form-entry processing — once-only register connectivity is steadily replacing manual data transfer.",
          tr: "Salt form işleme memurluğundan uzaklaşın; 'tek seferde veri' (once-only) sicil entegrasyonu manuel veri aktarımını adım adım bitiriyor.",
        },
      },
      {
        label: {
          de: "Gremien-/Stadtratsprotokolle, Vermerke & Standard-Bescheidentwürfe in der E-Akte vorformulieren",
          en: "Drafting municipal council minutes, internal memos & boilerplate administrative notices inside E-Akte",
          tr: "Belediye meclisi tutanaklarını, kurum içi müzekkereleri ve standart idari karar taslaklarını E-Akte içinde ön hazırlama",
        },
        zone: "automate",
        pct: 77,
        tools: ["Souveräne Verwaltungs-KI (F13 / Gov-LLM)", "E-Akte Bund/Land", "Sprach-Protokollierung"],
        move: {
          de: "Nutze behördeninterne KI-Assistenten für Aktenvermerke und Beschlussvorlagen – behalte aber die rechtliche Subsumtion strikt in eigener Hand.",
          en: "Use approved sovereign LLMs to draft memos and council briefs faster while owning the legal reasoning yourself.",
          tr: "Müzekkere ve meclis özetlerini onaylı kamu LLM araçlarıyla hızla taslaklaştırın ancak hukuki değerlendirmeyi bizzat yönetin.",
        },
      },
      {
        label: {
          de: "Ende-zu-Ende-Verwaltungsprozesse nach OZG 2.0 & FIM modellieren und Fachverfahren digitalisieren",
          en: "Re-engineering end-to-end public services under OZG 2.0 / FIM standards & modernizing agency workflows",
          tr: "OZG 2.0 ve FIM standartları kapsamında uçtan uca kamu süreçlerini yeniden tasarlama ve birim iş akışlarını dijitalleştirme",
        },
        zone: "augment",
        pct: 35,
        tools: ["BPMN 2.0 / PICTURE", "FIM-Bausteine", "Low-Code Behördenplattformen"],
        move: {
          de: "Ein PDF ins Internet zu stellen ist keine Digitalisierung – wer Prozesse vor der IT-Einführung entschlackt, steigt rasch in E12–E14 / A13+ auf.",
          en: "Putting a paper form online as a PDF isn't digitalization — officers who simplify workflows before IT build rise quickly to senior grades.",
          tr: "Kağıt formu PDF olarak internete koymak dijitalleşme değildir; BT kurulumundan önce süreci sadeleştiren uzmanlar hızla üst derecelere (E12–E14 / A13+) yükselir.",
        },
      },
      {
        label: {
          de: "Öffentliche IT- & Dienstleistungs-Ausschreibungen (VgV / UVgO / EVB-IT) rechtssicher strukturieren",
          en: "Structuring legally watertight public IT & consulting tenders (VgV / UVgO / EVB-IT)",
          tr: "Kamu BT ve hizmet alımı ihalelerini (VgV / UVgO / EVB-IT) hukuki itirazlara dayanıklı biçimde yapılandırma",
        },
        zone: "augment",
        pct: 29,
        tools: ["EVB-IT Cloud / KI", "eVergabe-Plattformen", "Leistungsbeschreibungs-Assistent"],
        move: {
          de: "Vergabestellen sind das Nadelöhr jeder Staatsmodernisierung – Vergabekompetenz macht dich in jedem Ministerium und jeder Großstadt unentbehrlich.",
          en: "Public procurement is the bottleneck of every state modernization budget — mastering EVB-IT and tender law makes you indispensable.",
          tr: "Kamu ihale birimleri her devlet modernizasyonu bütçesinin kilit noktasıdır; EVB-IT ve ihale hukuku uzmanlığı sizi her kurumda vazgeçilmez kılar.",
        },
        selected: false,
      },
      {
        label: {
          de: "Hoheitliche Ermessensentscheidungen, Widerspruchsbescheide & komplexe Einzelfallabwägung (§ 35a VwVfG-Grenze)",
          en: "Sovereign discretionary rulings, formal objection proceedings & complex case balancing (§ 35a VwVfG limit)",
          tr: "Egemen takdir yetkisi kararları, idari itiraz incelemeleri ve karmaşık somut olay değerlendirmesi (§ 35a VwVfG sınırı)",
        },
        zone: "moat",
        pct: 8,
        tools: ["VwVfG / SGB / BauO", "Verhältnismäßigkeitsprüfung", "Anhörungsverfahren § 28 VwVfG"],
        move: {
          de: "Deutsches Verwaltungsverfahrensrecht (§ 35a VwVfG) verbietet vollautomatisierte Verwaltungsakte überall dort, wo Ermessen oder Beurteilungsspielraum besteht!",
          en: "German administrative law (§ 35a VwVfG) legally bars fully automated rulings wherever human discretion or balancing is required.",
          tr: "Alman İdari Usul Yasası (§ 35a VwVfG), takdir veya değerlendirme yetkisi bulunan hiçbir konuda tam otomatik idari karara izin vermez!",
        },
      },
      {
        label: {
          de: "Politische Gremienarbeit, Ressortabstimmung, Bürgerdialog & Krisenstab-Führung",
          en: "Political committee alignment, inter-ministerial negotiation, citizen town halls & crisis-staff command",
          tr: "Siyasi komisyon uyumu, bakanlıklar arası müzakere, vatandaş katılım toplantıları ve kriz masası liderliği",
        },
        zone: "moat",
        pct: 7,
        tools: ["Kabinetts-/Ratsvorlagen", "Personalrat-Einbindung", "Bevölkerungsschutz-Stab"],
        move: {
          de: "Mehrheiten zwischen Dezernaten, Personalrat und politischen Fraktionen zu schmieden bleibt zu 100 % menschliches Handwerk.",
          en: "Forging consensus across departments, staff councils, and elected factions remains 100% human statecraft.",
          tr: "Daireler, personel konseyi ve seçilmiş meclis grupları arasında uzlaşı kurmak %100 insani kamu yönetimi sanatıdır.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Datenschutz- & VS-NfD-konformer Einsatz von Behörden-KI",
          en: "Compliant Use of Sovereign Government AI in Casework",
          tr: "Kamu Dosyalarında Güvenli ve Mevzuata Uyumlu Kurum İçi AI Kullanımı",
        },
        hours: 5,
        impact: {
          de: "-50 % Zeit für Vermerke & Vorlagen",
          en: "-50% drafting time on memos",
          tr: "Müzekkere ve özet yazımında %-50 süre",
        },
        tools: ["Behörden-LLM / On-Premise RAG", "Anonymisierungs-Check"],
        mission: {
          de: "Erstelle einen abteilungsinternen Leitfaden zur sicheren Erstellung von Beschlussvorlagen, Bürgerbriefen in Einfacher Sprache und Aktenzusammenfassungen.",
          en: "Create a department guide for safely drafting council templates, plain-language citizen letters, and file summaries on sovereign AI.",
          tr: "Egemen kamu AI altyapısında meclis özetleri, sade dilli vatandaş yazıları ve dosya özetleri üretmek için birim içi güvenli kullanım rehberi hazırlayın.",
        },
        artifact: {
          de: "Behörden-KI-Praxisleitfaden",
          en: "Public-Sector AI Drafting Playbook",
          tr: "Kamu Birimi AI Yazışma ve Özetleme Rehberi",
        },
      },
      {
        phase: 1,
        title: {
          de: "Prozessmodellierung (BPMN / PICTURE) vor E-Akte- & OZG-Rollout",
          en: "Process Mapping (BPMN / PICTURE) Ahead of E-Akte & OZG Rollout",
          tr: "E-Akte ve OZG Geçişi Öncesi Süreç Modelleme (BPMN / PICTURE)",
        },
        hours: 6,
        impact: {
          de: "Verhindert digitalen Medienbruch",
          en: "Eliminates digital-to-paper breaks",
          tr: "Dijital-kağıt kopukluklarını ortadan kaldırma",
        },
        tools: ["PICTURE-Methode", "FIM-Prozessbaukasten"],
        mission: {
          de: "Nimm einen realen Behördenprozess mit Medienbrüchen auf und streiche mindestens 3 unnötige Prüfschleifen oder Unterschriftenvorbehalte.",
          en: "Map one broken agency process and strip out at least 3 redundant manual sign-offs or print-and-scan loops.",
          tr: "Kesintili bir kamu iş akışını haritalandırın ve en az 3 gereksiz manuel imza veya çıktı-tarama adımını sadeleştirin.",
        },
        artifact: {
          de: "Soll-Prozessmodell Ende-zu-Ende-Fachverfahren",
          en: "End-to-End Digital Service Target Map",
          tr: "Uçtan Uca Dijital Kamu Hizmeti Hedef Süreç Haritası",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "EVB-IT Cloud & KI-Vergabekompetenz aufbauen",
          en: "Mastering EVB-IT Cloud & AI Public Procurement",
          tr: "EVB-IT Bulut ve Yapay Zeka Kamu İhale Uzmanlığı",
        },
        hours: 8,
        impact: {
          de: "Schlüsselqualifikation für E13/A13+",
          en: "Fast-track ticket to senior grades",
          tr: "Üst kadrolara (E13/A13+) hızlı geçiş bileti",
        },
        tools: ["EVB-IT Cloud", "VgV / UVgO Bewertungsmatrix", "BSI C5"],
        mission: {
          de: "Entwirf eine vergaberechtsfeste Leistungsbeschreibung inklusive Zuschlagskriterien-Matrix (Preis vs. Qualität/Souveänität) für eine Fachsoftware.",
          en: "Draft a legally robust public tender specification and quality-price scoring matrix for an agency software rollout.",
          tr: "Bir kurum yazılımı alımı için itiraza dayanıklı teknik şartname ve fiyat-kalite değerlendirme matrisi hazırlayın.",
        },
        artifact: {
          de: "Vergabereife EVB-IT-Leistungsbeschreibung",
          en: "Audit-Proof EVB-IT Tender Specification",
          tr: "Denetime Dayanıklı EVB-IT İhale Şartnamesi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Rechtsgrenzen automatisierter Verwaltungsakte (§ 35a VwVfG & EU AI Act)",
          en: "Legal Guardrails for Automated Administrative Rulings (§ 35a VwVfG)",
          tr: "Otomatik İdari İşlemlerin Hukuki Sınırları (§ 35a VwVfG ve AI Act)",
        },
        hours: 6,
        impact: {
          de: "Gerichtsfeste Bescheid-Architektur",
          en: "Court-proof administrative design",
          tr: "İdare mahkemesi denetimine dayanıklı karar mimarisi",
        },
        tools: ["§ 35a VwVfG / § 31a SGB X", "EU AI Act Anhang III (Sozialleistungen)"],
        mission: {
          de: "Prüfe einen digitalen Antragsprozess sauber darauf, welche Schritte vollautomatisiert laufen dürfen und wo zwingend menschliches Ermessen greift.",
          en: "Audit a digital public-benefit workflow separating legally permissible straight-through steps from mandatory human discretion.",
          tr: "Dijital bir sosyal yardım/başvuru sürecinde hangi adımların tam otomatik işleyebileceğini ve nerede insan takdirinin zorunlu olduğunu ayırın.",
        },
        artifact: {
          de: "Prüfraster Dunkelverarbeitung vs. Ermessen",
          en: "Automation vs. Discretion Legal Matrix",
          tr: "Tam Otomasyon ve Takdir Yetkisi Hukuki Matrisi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Change-Management & Personalrats-Einbindung in Behörden",
          en: "Public-Sector Change Management & Staff-Council Alignment",
          tr: "Kamuda Değişim Yönetimi ve Personel Konseyi Uzlaşısı",
        },
        hours: 7,
        impact: {
          de: "Projekte gehen wirklich live",
          en: "Gets digital reforms live on time",
          tr: "Dijital dönüşüm projelerini zamanında devreye alma",
        },
        tools: ["BPersVG / LPersVG Dienstvereinbarung", "Multiplikatoren-Konzept"],
        mission: {
          de: "Entwickle einen Einführungsplan für ein neues digitales Fachverfahren, der Personalrat, Datenschutz und langjährige Sachbearbeiter frühzeitig mitnimmt.",
          en: "Build a rollout plan for a new digital case system bringing staff councils, DPOs, and veteran clerks on board early.",
          tr: "Yeni bir dijital vaka sistemi için personel konseyini, veri koruma görevlisini ve kıdemli memurları erkenden sürece katan geçiş planı oluşturun.",
        },
        artifact: {
          de: "Verwaltungs-Rollout- & Dienstvereinbarungs-Fahrplan",
          en: "Agency Digital Rollout & Staff-Council Plan",
          tr: "Kamu Dijital Geçiş ve Kurum İçi Uzlaşı Planı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Aufstieg in den höheren Dienst / Referatsleitung Digitalisierung",
          en: "Advancing to Senior Civil Service / Head of E-Government Unit",
          tr: "Üst Düzey Kamu Yöneticiliği / Dijitalleşme Daire Başkanlığı Yolu",
        },
        hours: 6,
        impact: {
          de: "TVöD E13–E15 / A13–A15 Zielband",
          en: "TVöD E13–E15 / A13–A15 band",
          tr: "TVöD E13–E15 / A13–A15 üst kadro bandı",
        },
        tools: ["Haushaltsanmeldung (Kameralistik/Doppik)", "Amtsleitungs-Vorlage"],
        mission: {
          de: "Verfasse eine beschlussreife Haushalts- und Digitalisierungsvorlage mit Wirtschaftlichkeitsbetrachtung (WiBe) für Kämmerer oder Ministerium.",
          en: "Write a decision-ready budget memo with formal WiBe cost-benefit calculation for a municipal treasurer or ministry.",
          tr: "Belediye mali işler müdürü veya bakanlık onayı için resmi fayda-maliyet analizi (WiBe) içeren bütçe ve dijitalleşme teklifi yazın.",
        },
        artifact: {
          de: "WiBe-gestützte Beschluss- & Haushaltsvorlage",
          en: "WiBe Cost-Benefit & Budget Approval Memo",
          tr: "WiBe Fayda-Maliyet Analizli Bütçe Onay Müzekkeresi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Referent/in E-Government, OZG & Verwaltungsdigitalisierung (E13–E14 / A13+)",
          en: "Senior E-Government & Administrative Modernization Officer",
          tr: "Kıdemli E-Devlet ve Kamu Dijital Dönüşüm Uzmanı (E13–E14)",
        },
        overlap: 88,
        salaryDelta: "+12.000 € – 22.000 € / Jahr",
        riskDrop: "-42% Risiko",
        missing: ["BPMN / FIM-Methodik", "EVB-IT Grundlagen", "Projektsteuerung (PMflex / PRINCE2)"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
      {
        target: {
          de: "Public Sector Consultant (GovTech, PD – Berater der öffentlichen Hand, Big4)",
          en: "Public Sector & GovTech Management Consultant",
          tr: "Kamu Sektörü ve GovTech Yönetim Danışmanı",
        },
        overlap: 80,
        salaryDelta: "+18.000 € – 35.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["WiBe-Wirtschaftlichkeitsrechnung", "Vergabebegleitung", "Multi-Behörden-Rollouts"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Demografie-Welle",
        level: "Chance",
        title: {
          de: "Über 30 % der Führungskräfte in Kommunen und Landesbehörden gehen bis 2030 in den Ruhestand",
          en: "Over 30% of municipal and state department heads retire by 2030 across Germany",
          tr: "Almanya genelinde belediye ve eyalet birim yöneticilerinin %30'undan fazlası 2030'a kadar emekli oluyor",
        },
        summary: {
          de: "Noch nie waren Aufstiegschancen in Sachgebiets-, Amts- und Referatsleitungen für digitalfitte Kräfte so offen.",
          en: "Promotion lanes into unit and department leadership have never been wider open for tech-literate officers.",
          tr: "Dijital yetkinliği yüksek kamu çalışanları için şeflik ve daire başkanlığına yükselme kanalları hiç bu kadar açık olmamıştı.",
        },
        action: {
          de: "Melde dich intern für bereichsübergreifende E-Akte- oder KI-Pilotgruppen – dort werden künftige Führungskräfte sichtbar.",
          en: "Join cross-departmental E-Akte or AI pilot task forces — that is where future unit heads get tapped.",
          tr: "Kurum içi E-Akte veya AI pilot çalışma gruplarına katılın; geleceğin birim yöneticileri bu ekiplerden seçiliyor.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Souveräne KI",
        level: "Hoch",
        title: {
          de: "Bund und Länder rollen eigene DSGVO-konforme Verwaltungs-Sprachmodelle flächendeckend aus",
          en: "Federal and state IT providers roll out sovereign on-premise LLMs across German agencies",
          tr: "Federal ve eyalet BT kurumları güvenli kurum içi kamu dil modellerini tüm birimlerde yaygınlaştırıyor",
        },
        summary: {
          de: "Standard-Textentwürfe und Aktenzusammenfassungen werden zum Grundwerkzeug am Behördenarbeitsplatz.",
          en: "Drafting assistance and case-file summarization are becoming standard tools on civil-service desktops.",
          tr: "Metin taslağı oluşturma ve dosya özetleme tüm kamu masaüstlerinde standart araç haline geliyor.",
        },
        action: {
          de: "Werde KI-Multiplikator/in deines Fachbereichs und schule Kolleginnen und Kollegen im sicheren Prompting ohne Geheimnisverrat.",
          en: "Become your unit's AI champion, coaching colleagues on accurate prompting and legal verification.",
          tr: "Biriminizin AI elçisi olun; çalışma arkadaşlarınıza gizliliği koruyan doğru istem ve hukuki doğrulama pratiği kazandırın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Register-Automatik",
        level: "Kritisch",
        title: {
          de: "Vollautomatisierte Antragsstrecken reduzieren einfachen Publikumsverkehr bei Standardleistungen deutlich",
          en: "Automated digital services sharply reduce walk-in counter volume for routine municipal certificates",
          tr: "Otomatik dijital başvuru hatları rutin belediye belgeleri için gişe başvuru hacmini hızla düşürüyor",
        },
        summary: {
          de: "Einfache Bescheinigungs-Stellen (E5–E8) werden schrittweise in anspruchsvollere Beratungs- und Prüftätigkeiten umgewandelt.",
          en: "Entry clerical counter posts (E5–E8) are steadily converting into higher-grade advisory and case-review roles.",
          tr: "Alt kademe gişe kadroları (E5–E8) kademeli olarak daha nitelikli danışmanlık ve inceleme pozisyonlarına dönüştürülüyor.",
        },
        action: {
          de: "Nutze den Angestelltenlehrgang II (Verwaltungsfachwirt) oder modulare Digitalisierungs-Qualifizierungen für den Sprung ab E9c+.",
          en: "Pursue the Verwaltungsfachwirt (AL II) or digital project credentials to step securely into E9c–E13 grades.",
          tr: "E9c–E13 derecelerine güvenle geçmek için idari uzmanlık (AL II) veya dijital proje yönetimi eğitimlerini tamamlayın.",
        },
      },
    ],
    faqs: [
      {
        question: "Können Beschäftigte im öffentlichen Dienst durch KI gekündigt werden?",
        answer: "Betriebsbedingte Kündigungen sind im TVöD/TV-L praktisch ausgeschlossen und bei Beamtinnen/Beamten unmöglich. KI fängt vielmehr die riesige Ruhestandslücke auf – wer digitale Prozesse beherrscht, steigt deutlich schneller in höhere Entgeltgruppen auf.",
      },
      {
        question: "Darf eine KI in Deutschland überhaupt behördliche Bescheide erlassen?",
        answer: "Nur bei streng gebundenen Standardfällen ohne jeden Spielraum. Sobald rechtliches Ermessen oder ein Beurteilungsspielraum vorliegt, schreibt § 35a VwVfG zwingend die menschliche Entscheidung vor.",
      },
      {
        question: "Wie kommt man auch als Quereinsteiger in gut bezahlte E12–E14-Stellen im öffentlichen Dienst?",
        answer: "Mit Masterabschluss (oder einschlägiger Berufserfahrung als 'sonstiger Beschäftigter') besonders leicht über Projektmanagement-, Vergabe-, IT-Koordinations- und E-Government-Referentenstellen bei Bund, Ländern und Großstädten.",
      },
    ],
  }),

  buildCareerRole({
    slug: "stadtplanung-raumplanung",
    category: "engineering",
    badge: "Stadt & Mobilität",
    title: {
      de: "Stadt-, Raum- & Verkehrsplaner/in (Kommunal & Planungsbüro)",
      en: "Urban, Spatial & Transport Planner (Municipal & Consultancy)",
      tr: "Şehir, Bölge & Ulaşım Planlamacısı (Belediye & Planlama Ofisi)",
    },
    summary: {
      de: "Das Auswerten hunderter Bürger- und Träger-Stellungnahmen (§ 3 / § 4 BauGB), GIS-Grundlagendaten und einfache Verschattungs-/Lärmstudien beschleunigen sich per KI enorm. Gleichzeitig boomen im gesamten DACH-Raum kommunale Wärmeplanung, Klimaanpassung (Schwammstadt), Wohnungsbau-Nachverdichtung und politische Konfliktmoderation.",
      en: "Clustering hundreds of statutory public consultations (§ 3/4 BauGB), baseline GIS layers, and initial solar/noise simulations now run 5x faster with AI. Meanwhile, municipal heat planning, climate resilience (sponge cities), housing densification, and public mediation drive strong DACH hiring.",
      tr: "Yüzlerce yasal halk ve kurum görüşünün (§ 3/4 BauGB) tasnifi, temel CBS katmanları ve ilk gölge/gürültü simülasyonları AI ile 5 kat hızlanıyor. Buna karşılık kentsel ısı planlaması, iklim uyumu (sünger şehir), konut yoğunlaştırma ve meclis/halk uzlaşı yönetimi DACH genelinde güçlü talep yaratıyor.",
    },
    salaryNow: "56.000 €",
    salaryAi: "74.000 €",
    uplift: "+32%",
    shiftBadge: {
      de: "Abwägungstabellen → Klima- & Stadtregie",
      en: "CAD/Table Drafting → Climate & Urban Lead",
      tr: "Tablo Yazımından İklim & Kent Liderliğine",
    },
    risk: 28,
    tasks: [
      {
        label: {
          de: "Hunderte Stellungnahmen aus der Öffentlichkeits- & Behördenbeteiligung (§ 3/4 BauGB) manuell abtippen & gruppieren",
          en: "Manually transcribing & grouping hundreds of public and agency consultation letters (§ 3/4 BauGB)",
          tr: "Halk ve kurum katılım sürecindeki (§ 3/4 BauGB) yüzlerce yazılı görüşü elle tablolaştırma ve gruplama",
        },
        zone: "automate",
        pct: 83,
        tools: ["Beteiligungsportal-NLP", "Abwägungstabellen-KI", "XPlanung-Parser"],
        move: {
          de: "Lass Einwendungen automatisch thematisch clustern – deine juristisch-planerische Kunst liegt im abwägungsfehlerfreien Beschlussvorschlag.",
          en: "Use NLP to cluster consultation submissions by topic while crafting legally bulletproof council balancing rationales yourself.",
          tr: "İtiraz dilekçelerini NLP ile konularına göre otomatik kümelendirin; uzmanlığınızı mahkemede iptal edilmeyecek imar gerekçesine odaklayın.",
        },
      },
      {
        label: {
          de: "Bestands-Grundlagenkarten, XPlanung-Konvertierungen & formale Textbausteine in Begründungen erstellen",
          en: "Compiling baseline GIS maps, XPlanung XML conversions & boilerplate explanatory report sections",
          tr: "Mevcut durum CBS haritalarını derleme, XPlanung veri dönüşümü yapma ve plan açıklama raporu standart bölümlerini yazma",
        },
        zone: "automate",
        pct: 76,
        tools: ["QGIS / ArcGIS Python", "XPlanung Validator", "Geo-Foundation-Models"],
        move: {
          de: "Automatisiere XPlanung-Prüfroutinen und Geo-Datenaufbereitung über wiederverwendbare QGIS-Modelle.",
          en: "Automate XPlanung validation and spatial layer prep via reusable QGIS processing models.",
          tr: "XPlanung doğrulamasını ve mekansal veri hazırlığını tekrar kullanılabilir QGIS modelleriyle otomatikleştirin.",
        },
      },
      {
        label: {
          de: "Parametrische Städtebau-Varianten (Dichte, GRZ/GFZ, Besonnung, Mikroklima, Starkregen) in Echtzeit simulieren",
          en: "Simulating parametric urban design variants (FAR, daylight, microclimate, flash-flood runoff) in real time",
          tr: "Parametrik kentsel tasarım alternatiflerini (emsal, güneşlenme, mikroiklim, taşkın akışı) gerçek zamanlı simüle etme",
        },
        zone: "augment",
        pct: 41,
        tools: ["Autodesk Forma", "Grasshopper / Urban Digital Twins", "ENVI-met / Starkregen-GIS"],
        move: {
          de: "Wer im Investoren- oder Bauausschuss-Termin live 3 Dichte- und Hitzeszenarien vergleichen kann, gewinnt jeden Wettbewerb.",
          en: "Planners who test 3 live massing, solar, and heat-island scenarios directly in stakeholder workshops win RFPs.",
          tr: "Yatırımcı veya imar komisyonu toplantısında 3 farklı yoğunluk ve ısı adası senaryosunu canlı karşılaştıran plancılar ihaleleri kazanır.",
        },
      },
      {
        label: {
          de: "Kommunale Wärmeplanung (WPG) & multimodale Verkehrsmodelle mit Mobilitätsdaten verknüpfen",
          en: "Modeling municipal heat-transition networks (WPG) & multimodal traffic flows with live mobility data",
          tr: "Kentsel ısı dönüşüm planlarını (WPG) ve çok modlu ulaşım modellerini canlı hareketlilik verileriyle kurgulama",
        },
        zone: "augment",
        pct: 32,
        tools: ["PTV Visum / Vissim", "Wärmeatlas-GIS", "Floating Car / ÖPNV-Daten"],
        move: {
          de: "Das Wärmeplanungsgesetz und die Mobilitätswende sichern Planungsbüros und Stadtwerken volle Auftragsbücher über Jahre.",
          en: "Germany's Heat Planning Act and mobility transition guarantee multi-year order backlogs for spatial data specialists.",
          tr: "Almanya Isı Planlama Yasası ve ulaşım dönüşümü, mekansal veri uzmanlarına yıllarca dolu iş hacmi garanti ediyor.",
        },
        selected: false,
      },
      {
        label: {
          de: "Bürgerversammlungen, aufgeheizte Nachbarschaftskonflikte (NIMBY) & Gemeinderats-Sitzungen moderieren",
          en: "Moderating heated public town halls, NIMBY neighborhood conflicts & city-council hearings",
          tr: "Hararetli halk toplantılarını, komşuluk itirazlarını (NIMBY) ve belediye meclisi oturumlarını yönetme",
        },
        zone: "moat",
        pct: 6,
        tools: ["Konfliktmoderation", "Bürgerwerkstatt", "Politische Vorberatung"],
        move: {
          de: "Bei Windkraft-, Nachverdichtungs- oder Radwegeprojekten entscheidet persönliche Glaubwürdigkeit im Saal über Ja oder Nein im Stadtrat.",
          en: "On housing densification, wind energy, or bike-lane votes, calm human credibility in a packed hall decides council approval.",
          tr: "Konut yoğunlaştırma, rüzgar enerjisi veya bisiklet yolu projelerinde meclis onayını dolu salondaki insani güven ve uzlaşı yönetimi belirler.",
        },
      },
      {
        label: {
          de: "Gerichtsfeste Bauleitplanung (§ 1 Abs. 7 BauGB Abwägungsgebot), Städtebauliche Verträge (§ 11 BauGB) & Kammervorbehalt",
          en: "Court-proof statutory zoning (§ 1(7) BauGB balancing), developer contracts (§ 11 BauGB) & chamber sign-off",
          tr: "Norm denetimine dayanıklı imar planlaması (§ 1 Abs. 7 BauGB), kentsel gelişim sözleşmeleri (§ 11 BauGB) ve oda yetkisi",
        },
        zone: "moat",
        pct: 8,
        tools: ["BauGB / BauNVO", "OVG-Normenkontroll-Check", "Architekten-/Stadtplanerkammer"],
        move: {
          de: "Ein einziger Abwägungsfehler kippt einen Bebauungsplan vor dem Oberverwaltungsgericht – rechtssichere Projektleitung wird top bezahlt.",
          en: "A single balancing flaw overturns a multi-million zoning plan in Higher Administrative Court — legally sharp leads earn top pay.",
          tr: "Tek bir planlama dengesi hatası milyonluk imar planını Yüksek İdare Mahkemesi'nde iptal ettirir; hukuki hakimiyeti tam proje liderleri zirve ücret alır.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Automatisierte QGIS-/PyQGIS-Workflows & XPlanung-Qualitätscheck",
          en: "Automated QGIS/PyQGIS Pipelines & XPlanung Compliance",
          tr: "Otomatik QGIS/PyQGIS İş Akışları ve XPlanung Uyumluluk Kontrolü",
        },
        hours: 6,
        impact: {
          de: "3x schnellere Grundlagenermittlung",
          en: "3x faster spatial baseline prep",
          tr: "3 kat daha hızlı mekansal altlık hazırlığı",
        },
        tools: ["QGIS Graphical Modeler", "PyQGIS", "XPlanung GML"],
        mission: {
          de: "Baue ein automatisiertes QGIS-Modell, das Flurstücke, Schutzgebiete, ÖPNV-Radien und Versiegelungsgrad für jedes Plangebiet auf Knopfdruck auswertet.",
          en: "Build an automated QGIS model extracting parcels, protected zones, transit catchment, and imperviousness for any site in one click.",
          tr: "Herhangi bir planlama alanı için parsel, koruma kuşağı, toplu taşıma erişimi ve geçirimsizlik oranını tek tıkla çıkaran QGIS modeli kurun.",
        },
        artifact: {
          de: "Automatisiertes Standort-Analyse-GIS-Paket",
          en: "One-Click Site Baseline GIS Workflow",
          tr: "Tek Tıkla Alan Analizi CBS İş Akışı",
        },
      },
      {
        phase: 1,
        title: {
          de: "KI-gestützte Auswertung von § 3 / § 4 BauGB Stellungnahmen",
          en: "AI-Assisted Clustering for § 3 / § 4 BauGB Public Consultations",
          tr: "§ 3 / § 4 BauGB Halk ve Kurum Görüşleri İçin AI Destekli Tasnif",
        },
        hours: 5,
        impact: {
          de: "Wochen statt Monate im B-Plan-Verfahren",
          en: "Saves weeks in statutory zoning",
          tr: "İmar planı sürecinde haftalarca tasarruf",
        },
        tools: ["Lokales LLM / Beteiligungs-Export", "Abwägungssynopse"],
        mission: {
          de: "Entwickle einen datenschutzkonformen Prüfworkflow, der hunderte Einwendungen nach Belangen (Artenschutz, Verkehr, Lärm, Verschattung) vorsortiert.",
          en: "Design a privacy-safe workflow grouping hundreds of consultation letters by statutory concern (species, traffic, noise, daylight).",
          tr: "Yüzlerce itiraz dilekçesini yasal planlama başlıklarına (ekoloji, trafik, gürültü, gölge) göre güvenli biçimde ön tasnif eden akış kurun.",
        },
        artifact: {
          de: "Digitale BauGB-Abwägungssynopse-Vorlage",
          en: "Digital BauGB Consultation Matrix Template",
          tr: "Dijital BauGB İtiraz Değerlendirme Matrisi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Parametrischer Städtebau & Klimaresilienz-Simulation (Schwammstadt)",
          en: "Parametric Urban Massing & Sponge-City Climate Simulation",
          tr: "Parametrik Kentsel Tasarım ve Sünger Şehir İklim Simülasyonu",
        },
        hours: 8,
        impact: {
          de: "Starke Wettbewerbs-Siegerquote",
          en: "Higher urban-competition win rate",
          tr: "Kentsel tasarım yarışmalarında yüksek kazanma oranı",
        },
        tools: ["Autodesk Forma", "Starkregen-/Hitzeinsel-Layer"],
        mission: {
          de: "Vergleiche für ein Konversionsquartier 3 städtebauliche Dichte-Varianten hinsichtlich Wohnfläche, Kaltluftschneisen und Starkregen-Rückhalt.",
          en: "Compare 3 massing options for a brownfield redevelopment balancing GFA yield, wind corridors, and stormwater retention.",
          tr: "Dönüşüm alanındaki 3 kentsel yoğunluk seçeneğini inşaat alanı verimi, rüzgar koridorları ve yağmur suyu tutumu açısından karşılaştırın.",
        },
        artifact: {
          de: "Klima- & Dichteoptimierte Quartiersstudie",
          en: "Climate-Resilient Urban Quarter Study",
          tr: "İklime Dirençli Kentsel Mahalle Etüdü",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Kommunale Wärmeplanung (WPG) & Energie-Infrastruktur-Flächen",
          en: "Municipal Heat Planning (WPG) & Energy Infrastructure Siting",
          tr: "Kentsel Isı Planlaması (WPG) ve Enerji Altyapısı Yer Seçimi",
        },
        hours: 7,
        impact: {
          de: "Boomendes Honorarfeld in DACH",
          en: "Fastest-growing DACH planning fee pool",
          tr: "DACH planlama sektörünün en hızlı büyüyen hizmet alanı",
        },
        tools: ["Wärmelinien-Dichte", "Fernwärme- vs. Wärmepumpen-Eignung"],
        mission: {
          de: "Erstelle für ein Beispiel-Stadtgebiet eine Eignungskarte (Wärmenetz-Ausbaugebiet vs. dezentrale Versorgung + Abwärmequellen).",
          en: "Produce a municipal suitability map delineating district-heating expansion zones versus decentralized heat-pump areas.",
          tr: "Örnek bir kent bölgesi için merkezi ısı ağı genişleme alanları ile bireysel ısı pompası bölgelerini ayıran uygunluk haritası üretin.",
        },
        artifact: {
          de: "Kommunaler Wärmeplanungs-Steckbrief",
          en: "Municipal Heat-Zone Suitability Dossier",
          tr: "Kentsel Isı Bölgeleri Uygunluk Dosyası",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Städtebauliche Verträge (§ 11 BauGB), Baulandmodelle & Projektkalkulation",
          en: "Developer Agreements (§ 11 BauGB) & Urban Land Economics",
          tr: "Kentsel Gelişim Sözleşmeleri (§ 11 BauGB) ve Arsa Ekonomisi",
        },
        hours: 7,
        impact: {
          de: "Sprung in Projektleitung / Immobilienentwicklung",
          en: "Unlocks Senior Lead / Developer roles",
          tr: "Proje Direktörlüğü ve Gayrimenkul Geliştirme kapısı",
        },
        tools: ["Folgekostenrechnung (Kita/Erschließung)", "Soziale Bodennutzung"],
        mission: {
          de: "Kalkuliere die tragfähige Kostenübernahme für Erschließung, Grünflächen und soziale Infrastruktur zwischen Kommune und Vorhabenträger.",
          en: "Model viable infrastructure, green-space, and social-housing cost sharing between a municipality and a private developer.",
          tr: "Belediye ile yatırımcı arasında altyapı, yeşil alan ve sosyal donatı maliyet paylaşımının finansal yapılabilirliğini modelleyin.",
        },
        artifact: {
          de: "Eckpunktepapier Städtebaulicher Vertrag",
          en: "§ 11 BauGB Developer Term Sheet",
          tr: "§ 11 BauGB Kentsel Gelişim Sözleşmesi Çerçeve Metni",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Eintragung Stadtplanerkammer & Leitung Stadtplanungsamt / Büro-Partnerschaft",
          en: "Chamber Registration & Planning Department / Studio Leadership",
          tr: "Şehir Plancıları Odası Kaydı ve İmar Müdürlüğü / Ofis Ortaklığı",
        },
        hours: 6,
        impact: {
          de: "72k–98k € Zielband",
          en: "€72k–98k leadership band",
          tr: "72k–98k € liderlik gelir bandı",
        },
        tools: ["HOAI Flächenplanung", "Bau-Turbo (§ 246e / Beschleunigungsrecht)"],
        mission: {
          de: "Entwirf einen Beschleunigungs-Fahrplan für ein innerstädtisches Wohnquartier vom Aufstellungsbeschluss bis zur Satzung in unter 18 Monaten.",
          en: "Chart an accelerated statutory roadmap taking an infill housing quarter from initiation to council adoption in under 18 months.",
          tr: "Kent içi bir konut projesini planlama kararından meclis onayına 18 aydan kısa sürede ulaştıran hızlandırılmış süreç haritası çıkarın.",
        },
        artifact: {
          de: "18-Monats-Fast-Track-B-Plan-Fahrplan",
          en: "18-Month Accelerated Zoning Playbook",
          tr: "18 Aylık Hızlandırılmış İmar Planı Yol Haritası",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Projektleiter/in Projektentwicklung Quartier & Erneuerbare Flächen (Immobilien / Energie)",
          en: "Urban Quarter & Renewable-Siting Development Manager",
          tr: "Kentsel Mahalle ve Yenilenebilir Enerji Alan Geliştirme Yöneticisi",
        },
        overlap: 82,
        salaryDelta: "+18.000 € – 34.000 € / Jahr",
        riskDrop: "-36% Risiko",
        missing: ["Projektkalkulation (Residualwert)", "§ 11 / § 12 BauGB Verhandlung", "Flächensicherung PV/Wind"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
      {
        target: {
          de: "Spezialist/in Kommunale Wärmeplanung & Urban Digital Twins (Stadtwerke / Ingenieurbüro)",
          en: "Municipal Heat-Planning & Urban Digital Twin Lead",
          tr: "Kentsel Isı Planlaması ve Dijital İkiz Uzmanı (Altyapı / Mühendislik)",
        },
        overlap: 85,
        salaryDelta: "+14.000 € – 24.000 € / Jahr",
        riskDrop: "-42% Risiko",
        missing: ["PyQGIS / Spatial SQL", "Wärmenetz-Grundlagen", "3D-Stadtmodelle (CityGML)"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Wärmeplanung & Netz",
        level: "Chance",
        title: {
          de: "Tausende DACH-Kommunen und Stadtwerke setzen ihre verpflichtenden Wärme- und Transformationspläne um",
          en: "Thousands of German municipalities move from heat-planning drafts into concrete district infrastructure",
          tr: "Binlerce Alman belediyesi ve altyapı kurumu zorunlu kentsel ısı planlarını somut saha projelerine dönüştürüyor",
        },
        summary: {
          de: "Raumplaner mit starker GIS- und Energie-Schnittstelle werden zwischen Kommunen, Stadtwerken und Büros abgeworben.",
          en: "Spatial planners fluent in GIS and energy networks face intense competing job offers.",
          tr: "CBS ve enerji altyapısı kesişimine hakim şehir plancıları belediyeler ve mühendislik firmaları arasında kapışılıyor.",
        },
        action: {
          de: "Ergänze dein Portfolio gezielt um 1 Arbeitsprobe zu Wärmenetz- oder PV-/Wind-Flächenpotenzialen.",
          en: "Add one concrete spatial analysis of district-heat or renewable-energy siting to your portfolio.",
          tr: "Portföyünüze bölgesel ısı ağı veya yenilenebilir enerji yer seçimi üzerine somut bir mekansal analiz çalışması ekleyin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "XPlanung & KI",
        level: "Hoch",
        title: {
          de: "Maschinenlesbare Bauleitpläne (XPlanung) ermöglichen automatische Vorprüfung von Bauanträgen",
          en: "Machine-readable XPlanung zoning unlocks automated pre-checks for digital building permits",
          tr: "Makinece okunabilir XPlanung imar planları dijital yapı ruhsatı başvurularında otomatik ön incelemeyi başlatıyor",
        },
        summary: {
          de: "Saubere digitale Planwerke lösen gezeichnete PDF-Bebauungspläne endgültig ab.",
          en: "Structured vector GML zoning data permanently replaces static PDF zoning maps.",
          tr: "Yapısal vektörel GML imar verileri statik PDF plan paftalarının yerini kalıcı olarak alıyor.",
        },
        action: {
          de: "Beherrsche XPlanung-Konformitätsprüfungen fehlerfrei in QGIS oder Fachschalen.",
          en: "Master error-free XPlanung schema validation inside QGIS or municipal CAD plugins.",
          tr: "QGIS veya imar yazılımlarında hatasız XPlanung şema doğrulama pratiğini tam olarak edinin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Planungsbüros",
        level: "Kritisch",
        title: {
          de: "Reine Zeichen- und Zuarbeits-Stellen in kleineren Büros geraten durch parametrische Entwurfstools unter Druck",
          en: "Pure CAD drafting support roles in small studios shrink as parametric urban tools mature",
          tr: "Parametrik kentsel tasarım araçları yaygınlaştıkça küçük ofislerdeki salt çizim destek rolleri daralıyor",
        },
        summary: {
          de: "Gefragt sind Projektleiter mit BauGB-Rechtssicherheit und Moderationsstärke vor politischen Gremien.",
          en: "Value concentrates in project leads who own BauGB legal rigor and council presentation.",
          tr: "Değer; BauGB imar hukuku hakimiyeti olan ve belediye meclisi sunumlarını yönetebilen proje liderlerinde toplanıyor.",
        },
        action: {
          de: "Übernimm frühzeitig eigene Bauausschuss-Präsentationen statt nur Plangrafiken zuzuliefern.",
          en: "Step forward to present zoning items directly in council committees instead of staying behind CAD.",
          tr: "Sadece pafta çizimi teslim etmek yerine imar komisyonu sunumlarını bizzat üstlenmeye başlayın.",
        },
      },
    ],
    faqs: [
      {
        question: "Wie sicher ist der Beruf Stadt- & Verkehrsplaner vor KI?",
        answer: "Sehr sicher: Öffentliches Baurecht (BauGB), politische Mehrheitsfindung im Gemeinderat, Bürgerbeteiligung vor Ort und klimaresiliente Ortsgestaltung sind zutiefst gesellschaftliche Aushandlungsprozesse – KI nimmt vor allem Auswertungs- und Zeichenfleißarbeit ab.",
      },
      {
        question: "Wo verdient man in der Raum- und Stadtplanung am besten?",
        answer: "In der Quartiers- und Flächenentwicklung (Immobilien / Erneuerbare Energien), bei großen Infrastruktur-/Verkehrsberatungen, Stadtwerken sowie auf Leitungsstellen im öffentlichen Dienst (E13–E15 / A14+).",
      },
      {
        question: "Welche Tools sollten moderne Stadtplaner 2026 beherrschen?",
        answer: "QGIS/ArcGIS inkl. Python-Automatisierung, XPlanung-Standards, parametrische Entwurfstools (z. B. Autodesk Forma) sowie Verkehrs- oder Mikroklima-Simulationen.",
      },
    ],
  }),

  buildCareerRole({
    slug: "wissenschaftlicher-mitarbeiter-promotion",
    category: "health_education",
    badge: "Forschung & Uni",
    title: {
      de: "Wissenschaftliche/r Mitarbeiter/in & Doktorand/in (Uni, Fraunhofer, Max-Planck)",
      en: "Academic Researcher & PhD Candidate (University, Fraunhofer, Max Planck)",
      tr: "Akademik Araştırmacı & Doktora Adayı (Üniversite, Fraunhofer, Max-Planck)",
    },
    summary: {
      de: "Literatur-Synthese, Python-/R-Auswertungsskripte, englische Paper-Rohfassungen und Drittmittel-Formalia laufen heute 4x schneller per KI. Über Durchbruch, Publikations-Impact und den späteren Gehaltssprung in Industrie-F&D oder Professur entscheiden originäres Experiment-Design, reale Mess-/Labor-Daten, reproduzierbare Methodenstrenge und Technologietransfer.",
      en: "Literature reviews, Python/R analysis pipelines, English manuscript drafts, and grant boilerplate now compress 4x with AI. Career breakthroughs—whether toward industry R&D leadership or tenure—hinge on original experimental design, proprietary lab/field data, reproducible rigor, and tech transfer.",
      tr: "Literatür taraması, Python/R analiz kodları, İngilizce makale taslakları ve fon başvurusu şablonları AI ile 4 kat hızlandı. İster sanayi Ar-Ge liderliğine ister akademik kadroya giden yolda farkı; özgün deney tasarımı, gerçek laboratuvar/saha verisi, tekrarlanabilir bilimsel titizlik ve teknoloji transferi belirliyor.",
    },
    salaryNow: "54.000 €",
    salaryAi: "78.000 €",
    uplift: "+44%",
    shiftBadge: {
      de: "Paper-Fleiß → Deep-Tech & R&D Lead",
      en: "Bench Gruntwork → Deep-Tech & R&D Lead",
      tr: "Literatür İşçiliğinden Deep-Tech Liderliğine",
    },
    risk: 34,
    tasks: [
      {
        label: {
          de: "Hunderte Fachartikel manuell sichten, Literaturverzeichnisse pflegen & Übungsblätter korrigieren",
          en: "Manually screening hundreds of papers, formatting bibliographies & grading routine problem sets",
          tr: "Yüzlerce makaleyi elle tarama, kaynakça biçimlendirme ve rutin öğrenci ödevlerini puanlama",
        },
        zone: "automate",
        pct: 82,
        tools: ["Elicit / Consensus", "Semantic Scholar API", "Automated Grading Rubrics"],
        move: {
          de: "Verkürze reine Literatur-Sichtung von Monaten auf Tage – prüfe aber jede Schlüsselquelle zwingend im Volltext selbst.",
          en: "Compress initial literature mapping from months to days — while strictly reading and verifying every core source yourself.",
          tr: "İlk literatür haritalamasını aylardan günlere indirin ancak her temel kaynağı mutlaka tam metinden bizzat doğrulayın.",
        },
      },
      {
        label: {
          de: "Datenbereinigungs-Code (Python/R), LaTeX-Tabellen & sprachliches Lektorat englischer Manuskripte erstellen",
          en: "Writing boilerplate Python/R data-wrangling scripts, LaTeX tables & polishing academic English",
          tr: "Standart Python/R veri temizleme kodları yazma, LaTeX tabloları oluşturma ve akademik İngilizce redaksiyon yapma",
        },
        zone: "automate",
        pct: 79,
        tools: ["Claude Code / Cursor", "Overleaf + LaTeX AI", "Writefull / DeepL Write"],
        move: {
          de: "Nutze Coding-Agenten für reproduzierbare Analyse-Pipelines, statt nächtelang Plot-Formatierungen in Matplotlib zu debuggen.",
          en: "Use coding agents to build clean, versioned analysis pipelines instead of losing nights to plotting syntax bugs.",
          tr: "Grafik sözdizimi hatalarıyla geceleri harcamak yerine kodlama ajanlarıyla temiz ve versiyonlu analiz hatları kurun.",
        },
      },
      {
        label: {
          de: "DFG-, BMBF- & Horizon-Europe-Drittmittelanträge mit belastbaren Arbeitspaketen strukturieren",
          en: "Structuring competitive DFG, BMBF & Horizon Europe grant proposals with tight work packages",
          tr: "DFG, BMBF ve Horizon Europe fon başvurularını sağlam iş paketleri ve bütçe planıyla kurgulama",
        },
        zone: "augment",
        pct: 36,
        tools: ["EU Funding Portal", "Gantt / Milestone Risk Matrix", "State-of-the-Art Gap Mapping"],
        move: {
          de: "Eingeworbene Drittmittel sind die härteste Währung an Universitäten und Forschungsinstituten – und beweisen Projektbudget-Kompetenz für die Wirtschaft.",
          en: "Winning peer-reviewed grant funding is the hardest currency in academia — and proves P&L project ownership to industry.",
          tr: "Hakemli araştırma fonu kazanmak akademideki en güçlü para birimidir; sanayiye geçişte de bütçe ve proje liderliğini kanıtlar.",
        },
      },
      {
        label: {
          de: "Domänenspezifische ML-/Simulationsmodelle auf eigenen Mess-, Sensor-, Klinik- oder Korpusdaten trainieren",
          en: "Training domain-specific ML or simulation models on proprietary lab, sensor, clinical, or corpus data",
          tr: "Özgün laboratuvar, sensör, klinik veya derlem verileri üzerinde alana özgü ML ve simülasyon modelleri eğitme",
        },
        zone: "augment",
        pct: 31,
        tools: ["PyTorch / JAX", "HPC-Cluster (Slurm)", "Zenodo / FAIR Data"],
        move: {
          de: "Wissenschaftler, die tiefes Fachwissen (Chemie, Maschinenbau, Medizin, Sozialforschung) mit ML-Methodik verbinden, erhalten sofort 80k–105k € Industrieangebote.",
          en: "PhDs who fuse deep domain science with reproducible ML/HPC engineering walk straight into €80k–105k industry R&D roles.",
          tr: "Derin alan bilgisini tekrarlanabilir ML ve yüksek başarımlı hesaplama ile birleştiren doktoralılar sanayide doğrudan 80k–105k € teklif alır.",
        },
        selected: false,
      },
      {
        label: {
          de: "Originäre Forschungsfragen stellen, reale Labor-/Feldexperimente aufbauen & Kausalität beweisen",
          en: "Formulating novel hypotheses, building physical lab/field experiments & proving causal mechanisms",
          tr: "Özgün hipotezler kurma, fiziksel laboratuvar/saha deneyleri inşa etme ve nedensel mekanizmaları kanıtlama",
        },
        zone: "moat",
        pct: 9,
        tools: ["Experimental Design (DoE)", "Lab Hardware / Fieldwork", "Causal Inference"],
        move: {
          de: "KI interpoliert vorhandenes Wissen – neue Primärdaten in der physischen Welt zu messen ist der ultimative wissenschaftliche Burggraben.",
          en: "LLMs interpolate existing text — generating clean new measurements from physical reality is the ultimate scientific moat.",
          tr: "Dil modelleri mevcut bilgiyi harmanlar; fiziksel dünyadan temiz ve yeni birincil veri üretmek bilimin en güçlü kalesidir.",
        },
      },
      {
        label: {
          de: "Wissenschaftliche Integrität (DFG-Kodex), Disputation, Industriekooperationen & Deep-Tech-Ausgründungen (EXIST)",
          en: "Scientific integrity (DFG Code), peer-review defense, industry consortia & EXIST deep-tech spin-offs",
          tr: "Bilimsel etik (DFG kuralları), tez savunması, sanayi konsorsiyumları ve EXIST derin teknoloji girişimleri",
        },
        zone: "moat",
        pct: 8,
        tools: ["DFG Leitlinien Gute Wiss. Praxis", "Patentanmeldung / Erfindungsmeldung", "EXIST-Forschungstransfer"],
        move: {
          de: "Verlasse dich nicht blind auf das WissZeitVG – baue ab Promotionsjahr 2 gezielt Kontakte zu Fraunhofer-/Industriepartnern oder Spin-off-Förderern auf.",
          en: "Never drift passively under fixed-term academic contracts (WissZeitVG) — build industry R&D bridges or patent IP by year two.",
          tr: "Süreli akademik sözleşmelerin (WissZeitVG) akışına kapılmayın; doktoranın 2. yılından itibaren sanayi Ar-Ge köprüleri veya patent değeri kurun.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Reproduzierbare Research-Software- & Daten-Pipeline (Git + Docker)",
          en: "Reproducible Research Software & FAIR Data Pipeline (Git + Docker)",
          tr: "Tekrarlanabilir Araştırma Yazılımı ve FAIR Veri Hattı (Git + Docker)",
        },
        hours: 6,
        impact: {
          de: "Industrie-tauglicher Code ab Tag 1",
          en: "Industry-grade engineering hygiene",
          tr: "İlk günden sanayi standartlarında kod disiplini",
        },
        tools: ["Git / GitHub", "uv / Conda-Lock / Docker", "Automated Tests"],
        mission: {
          de: "Verwandle lose Jupyter-Notebooks in ein sauber paketiertes, getestetes Repository, das jede Grafik deines Papers mit einem Befehl reproduziert.",
          en: "Refactor messy notebooks into a clean, version-controlled repository reproducing every manuscript figure with a single command.",
          tr: "Dağınık çalışma defterlerini makalenizdeki tüm grafikleri tek komutla yeniden üreten temiz ve versiyonlu bir kod deposuna dönüştürün.",
        },
        artifact: {
          de: "Reproduzierbares Paper-Code-Repository",
          en: "One-Click Reproducible Research Repo",
          tr: "Tek Komutla Tekrarlanabilir Araştırma Deposu",
        },
      },
      {
        phase: 1,
        title: {
          de: "Systematisches Literatur- & Forschungslücken-Mapping ohne Halluzinationen",
          en: "Hallucination-Free Systematic Literature & Gap Mapping",
          tr: "Halüsinasyonsuz Sistematik Literatür ve Araştırma Boşluğu Haritalama",
        },
        hours: 5,
        impact: {
          de: "Scharfer State-of-the-Art-Abschnitt",
          en: "Bulletproof Related-Work rigor",
          tr: "Kusursuz literatür özeti ve özgün katkı çerçevesi",
        },
        tools: ["Elicit / Zotero + DOI-Check", "PRISMA Screening Matrix"],
        mission: {
          de: "Baue eine verifizierte Vergleichstabelle der 40 wichtigsten Vorarbeiten (Datensatz, Methode, Limitation) inklusive automatischem DOI-/Zitat-Check.",
          en: "Build a verified 40-paper synthesis matrix (dataset, method, failure mode) backed by automated DOI integrity checks.",
          tr: "Otomatik DOI doğrulamasıyla desteklenen 40 temel çalışmalık (veri seti, yöntem, kısıt) bir sentez matrisi oluşturun.",
        },
        artifact: {
          de: "Verifizierte State-of-the-Art-Synthesematrix",
          en: "Verified Literature Synthesis Matrix",
          tr: "Doğrulanmış Literatür Sentez Matrisi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "AI-for-Science: Eigene Messdaten mit modernen ML-/Statistik-Methoden hebeln",
          en: "AI-for-Science: Pairing Proprietary Lab/Field Data with Modern ML",
          tr: "Bilim İçin AI: Özgün Deney Verilerini Modern ML Yöntemleriyle Güçlendirme",
        },
        hours: 9,
        impact: {
          de: "Top-Tier-Journal- & R&D-Profil",
          en: "High-impact publication & R&D edge",
          tr: "Üst düzey yayın ve sanayi Ar-Ge profili",
        },
        tools: ["Bayesian Optimization / Active Learning", "Uncertainty Quantification"],
        mission: {
          de: "Ergänze deine klassische Fachmethode um saubere Unsicherheitsquantifizierung oder Bayes’sche Versuchsplanung (weniger teure Messreihen für gleiches Ergebnis).",
          en: "Augment your domain experiments with uncertainty quantification or Bayesian active learning to cut costly lab runs.",
          tr: "Pahalı deney tekrarlarını azaltmak için alan çalışmalarınıza belirsizlik ölçümü veya Bayesçi aktif deney tasarımı ekleyin.",
        },
        artifact: {
          de: "Validierter AI-for-Science-Methodenbaustein",
          en: "Validated AI-for-Science Benchmark Module",
          tr: "Doğrulanmış Bilimsel ML Yöntem Modülü",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Drittmittel- & Industriekonsortium-Arbeitspaket (DFG / BMBF / ZIM)",
          en: "Grant & Industry-Consortium Work-Package Design (DFG / BMBF)",
          tr: "Araştırma Fonu ve Sanayi Konsorsiyumu İş Paketi Tasarımı (DFG / BMBF)",
        },
        hours: 7,
        impact: {
          de: "Beweist Budget- & Projektleitung",
          en: "Proves budget & stakeholder ownership",
          tr: "Bütçe ve paydaş liderliğini kanıtlama",
        },
        tools: ["Meilenstein-/Risikoplan", "Verwertungsplan Wirtschaft"],
        mission: {
          de: "Schreibe ein komplettes Drittmittel-Arbeitspaket inklusive Personenmonaten, Meilenstein-Abbruchkriterien und wirtschaftlichem Verwertungspfad.",
          en: "Draft a complete grant work package specifying person-months, technical kill/pivot milestones, and industrial exploitation.",
          tr: "Adam-ay bütçesi, teknik dönüm noktaları ve ticari ticarileştirme planını içeren eksiksiz bir fon iş paketi yazın.",
        },
        artifact: {
          de: "Drittmittel-Arbeitspaket & Verwertungsplan",
          en: "Grant Work-Package & Exploitation Plan",
          tr: "Fon İş Paketi ve Ticarileştirme Planı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Übersetzung der Promotion in ein Wirtschafts-Portfolio (Non-Academic CV)",
          en: "Translating Academic Research into an Industry R&D Value Portfolio",
          tr: "Doktora Araştırmasını Sanayi Ar-Ge Değer Portföyüne Dönüştürme",
        },
        hours: 6,
        impact: {
          de: "+20k–35k € beim Wechsel nach TV-L E13",
          en: "+€20k–35k jump post-PhD",
          tr: "Doktora sonrası maaşta +20k–35k € sıçrama",
        },
        tools: ["1-Seiten-Industrie-Lebenslauf", "Business-Impact-Framing"],
        mission: {
          de: "Übersetze deine Dissertation von akademischen Titeln in konkrete Industrie-Kennzahlen (Fehlerrate gesenkt, Durchsatz erhöht, 350k € Projekt gesteuert).",
          en: "Reframe your thesis from academic jargon into executive metrics (error reduction, throughput gain, €350k project delivery).",
          tr: "Tez çalışmanızı akademik jargondan çıkarıp somut iş metriklerine (hata düşüşü, hız artışı, 350 bin € proje yönetimi) çevirin.",
        },
        artifact: {
          de: "Industrie-F&E-Bewerbungsdossier & Pitch",
          en: "Industry R&D Executive CV & Case Study",
          tr: "Sanayi Ar-Ge Özgeçmişi ve Vaka Özeti",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Entscheidungspfad: Industrie-R&D-Lead, EXIST-Spin-off oder Nachwuchsgruppe",
          en: "Strategic Exit: Industry R&D Lead, EXIST Spin-Off, or Junior Group",
          tr: "Stratejik Yönelim: Sanayi Ar-Ge Lideri, EXIST Girişimi veya Araştırma Grubu",
        },
        hours: 6,
        impact: {
          de: "80k–110k € Zielband nach Promotion",
          en: "€80k–110k post-PhD target band",
          tr: "80k–110k € doktora sonrası hedef gelir bandı",
        },
        tools: ["Erfindungsmeldung Hochschul-TTO", "EXIST / Emmy-Noether-Check"],
        mission: {
          de: "Prüfe dein Kernergebnis nüchtern auf Patentierbarkeit, Industriepartner-Bedarf oder Eignung für eine eigene Nachwuchsgruppe – 12 Monate vor Vertragsende.",
          en: "Evaluate your core IP 12 months before contract end across three tracks: corporate R&D, EXIST spin-off grant, or PI fellowship.",
          tr: "Sözleşme bitiminden 12 ay önce temel çıktınızı kurumsal Ar-Ge, EXIST girişim hibesi veya bağımsız grup liderliği ekseninde değerlendirin.",
        },
        artifact: {
          de: "12-Monats-Post-PhD-Entscheidungsfahrplan",
          en: "12-Month Post-PhD Transition Roadmap",
          tr: "12 Aylık Doktora Sonrası Geçiş Yol Haritası",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Senior R&D Engineer / Applied Research Scientist (Industrie, Pharma, Tech)",
          en: "Senior Industrial R&D Engineer / Applied Research Scientist",
          tr: "Kıdemli Sanayi Ar-Ge Mühendisi / Uygulamalı Araştırma Bilimcisi",
        },
        overlap: 84,
        salaryDelta: "+22.000 € – 40.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["Production Code / MLOps", "Produkt-Lastenhefte & Kostenziele", "IP- & Patentstrategie"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
      {
        target: {
          de: "Gruppenleiter/in Angewandte Forschung (Fraunhofer, Helmholtz) oder Deep-Tech-Gründer/in (EXIST)",
          en: "Applied Research Group Lead (Fraunhofer) or Deep-Tech Founder",
          tr: "Uygulamalı Araştırma Grup Lideri (Fraunhofer) veya Deep-Tech Kurucusu",
        },
        overlap: 88,
        salaryDelta: "+18.000 € – 35.000 € / Jahr",
        riskDrop: "-41% Risiko",
        missing: ["Industrie-Auftragsakquise", "B2B-Pilotkunden-Validierung", "Team- & Budgetführung"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Peer Review & DFG",
        level: "Hoch",
        title: {
          de: "DFG und Top-Journals verlangen strikte Offenlegung von KI-Hilfsmitteln und reproduzierbare Rohdaten",
          en: "DFG and leading journals enforce strict AI disclosure and raw-data reproducibility checks",
          tr: "DFG ve önde gelen bilimsel dergiler sıkı AI kullanım beyanı ve ham veri tekrarlanabilirliği denetimi uyguluyor",
        },
        summary: {
          de: "Erfundene Zitate oder ungeprüfte KI-Textpassagen führen zu sofortigem Desk-Reject oder Fehlverfahrens-Prüfung.",
          en: "Hallucinated citations or unverified synthetic prose trigger immediate desk rejection or misconduct probes.",
          tr: "Uydurma kaynakçalar veya doğrulanmamış sentetik metinler anında masa başı reddine veya etik soruşturmaya yol açıyor.",
        },
        action: {
          de: "Archiviere Rohdaten, Analyse-Skripte und Laborbücher ab Tag 1 lückenlos nach FAIR-Prinzipien.",
          en: "Archive raw measurements, scripts, and lab logs under FAIR standards from day one of every study.",
          tr: "Ham ölçümleri, analiz kodlarını ve laboratuvar kayıtlarını her çalışmanın ilk gününden itibaren FAIR ilkelerine göre arşivleyin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "AI for Science",
        level: "Chance",
        title: {
          de: "Chemie-, Pharma-, Material- und MedTech-Konzerne suchen massiv promovierte Domänenexperten mit KI-Praxis",
          en: "Pharma, materials, and engineering giants aggressively hire PhDs who bridge wet-lab/physics with AI",
          tr: "İlaç, malzeme ve mühendislik devleri laboratuvar ve fizik bilgisini AI ile birleştiren doktoralıları hızla işe alıyor",
        },
        summary: {
          de: "Reine Informatiker verstehen die Physik oder Biologie oft nicht – hybride Promovierte erzielen Spitzengehälter.",
          en: "Pure software generalists rarely grasp underlying physics or biology — hybrid domain PhDs command top compensation.",
          tr: "Salt yazılım uzmanları çoğu zaman alttaki fizik veya biyolojiyi okuyamıyor; hibrit alan doktoralıları zirve maaşlara ulaşıyor.",
        },
        action: {
          de: "Veröffentliche mindestens ein sauberes Open-Source-Analyse-Paket passend zu deiner Dissertation auf GitHub.",
          en: "Publish at least one clean, documented open-source analysis package alongside your thesis on GitHub.",
          tr: "Tezinizle bağlantılı temiz ve dokümante edilmiş en az bir açık kaynaklı analiz paketini GitHub'da yayınlayın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "WissZeitVG",
        level: "Kritisch",
        title: {
          de: "Knappe Dauerstellen im Mittelbau machen jahrelange Kettenbefristungen nach der Promotion hochriskant",
          en: "Scarce permanent mid-level university posts make multi-postdoc fixed-term chains risky in Germany",
          tr: "Üniversitelerde kalıcı orta kademe kadroların azlığı, doktora sonrası yıllarca süren geçici sözleşmeleri riskli kılıyor",
        },
        summary: {
          de: "Wer erst mit 38 ohne Industrie-Netzwerk aus der Uni ausscheidet, verliert wertvolle Gehalts- und Rentenjahre.",
          en: "Waiting until late thirties without industry exposure costs substantial lifetime earnings.",
          tr: "Sanayi ağı kurmadan otuzlu yaşların sonuna kadar geçici akademik sözleşmelerde kalmak ciddi gelir kaybı yaratıyor.",
        },
        action: {
          de: "Setze dir nach der Promotion eine glasklare 2-Jahres-Deadline für Nachwuchsgruppen-Erfolg oder den Industriewechsel.",
          en: "Set a firm 2-year post-PhD milestone: either secure independent group funding or transition cleanly to industry R&D.",
          tr: "Doktora sonrasında kendinize net bir 2 yıl sınırı koyun: ya bağımsız grup fonu kazanın ya da doğrudan sanayi Ar-Ge'sine geçin.",
        },
      },
    ],
    faqs: [
      {
        question: "Lohnt sich eine Promotion in Deutschland finanziell überhaupt?",
        answer: "Während der Promotion auf TV-L E13 (oft 75 % bis 100 % Stelle, ca. 42.000–60.000 €) sammelt man vor allem Methoden- und Forschungsstärke. Finanziell zahlt sich der Doktortitel danach in Chemie/Pharma, F&E-Leitung, Patentwesen, Deep-Tech und Unternehmensberatung mit 80.000–120.000+ € stark aus.",
      },
      {
        question: "Wie verändert KI das Promovieren in MINT, Medizin und Geistes-/Sozialwissenschaften?",
        answer: "Reine Fleiß-Dissertationen (nur Literatur zusammenfassen oder Standard-Datensätze durchrechnen) verlieren rapide an Wert. Eigenständige Datenerhebung, saubere Kausalmethodik und Software-/Labor-Reproduzierbarkeit heben gute Arbeiten stärker ab als früher.",
      },
      {
        question: "Was ist der häufigste Fehler beim Wechsel von der Uni in die Wirtschaft?",
        answer: "Einen 6-seitigen akademischen Lebenslauf voller Lehrveranstaltungen einzureichen, statt Projektverantwortung, eingeworbene Budgets, technische Tools und messbare Problemlösung auf 1–2 Seiten auf den Punkt zu bringen.",
      },
    ],
  }),

  buildCareerRole({
    slug: "apotheker-pharmazie",
    category: "health_education",
    badge: "Pharmazie",
    title: {
      de: "Apotheker/in (Offizin, Krankenhausapotheke & Pharmaindustrie)",
      en: "Pharmacist (Community, Hospital & Pharma Industry)",
      tr: "Eczacı (Serbest Eczane, Hastane Eczacılığı & İlaç Endüstrisi)",
    },
    summary: {
      de: "E-Rezept-Prüfung, Kommissionierautomaten und automatische Rabattvertrags-Auswahl reduzieren die reine Schachtel-Abgabe massiv. Approbierte Apotheker gewinnen gleichzeitig stark an Wert bei honorierten pharmazeutischen Dienstleistungen (Polymedikation), klinischer Stationspharmazie sowie als Sachkundige Person (Qualified Person nach § 15 AMG) und Regulatory-Manager in der Pharmaindustrie.",
      en: "E-prescriptions, robotic dispensing systems, and automated rebate checks compress routine box-handing at the counter. Licensed pharmacists surge in value across reimbursed clinical medication reviews, hospital ward rounds, and high-paying Qualified Person (§ 15 AMG) and Regulatory Affairs roles in pharma.",
      tr: "E-reçete doğrulaması, robotik ilaç hazırlama sistemleri ve otomatik geri ödeme kontrolleri salt kutu teslim işini hızla daraltıyor. Ruhsatlı eczacılar; geri ödemeli klinik çoklu ilaç danışmanlığında, hastane klinik eczacılığında ve ilaç sanayisinde Mesul Müdür / Yetkilendirilmiş Kişi (§ 15 AMG) ile ruhsatlandırma rollerinde büyük değer kazanıyor.",
    },
    salaryNow: "61.000 €",
    salaryAi: "82.000 €",
    uplift: "+34%",
    shiftBadge: {
      de: "Abgabe → Klinische Pharmazie & QP",
      en: "Dispensing → Clinical Care & Pharma QP",
      tr: "İlaç Tesliminden Klinik Eczacılık ve Sanayiye",
    },
    risk: 32,
    tasks: [
      {
        label: {
          de: "Formale E-Rezept-/Rabattvertrags-Prüfung, Lagerbestellung & Standard-Packungsausgabe über den HV-Tisch",
          en: "Checking routine e-prescription rebate rules, reordering stock & handing over standard OTC/Rx packs",
          tr: "Rutin e-reçete geri ödeme kurallarını kontrol etme, stok siparişi geçme ve standart kutu ilaç teslimi yapma",
        },
        zone: "automate",
        pct: 84,
        tools: ["E-Rezept TI-Prüfung", "Kommissionierautomat (Rowa/Apostore)", "KI-Bestandsprognose"],
        move: {
          de: "Überlasse Logistik und Rabattvertrags-Klicks konsequent der Warenwirtschaft und PTA-Unterstützung – deine Approbation gehört in Beratung und Freigabe.",
          en: "Delegate stock logistics and rebate matching to automated pharmacy ERP and technicians — focus your license on clinical judgment.",
          tr: "Stok lojistiğini ve geri ödeme eşleştirmesini otomasyona devredin; eczacılık ruhsatınızı klinik karar ve hasta danışmanlığına odaklayın.",
        },
      },
      {
        label: {
          de: "Standard-Beipackzettel-Fragen, Lieferengpass-Alternativen & Dossier-Textentwürfe vorrecherchieren",
          en: "Pre-screening standard SmPC inquiries, shortage substitutions & regulatory dossier drafts",
          tr: "KÜB/KT standart sorularını, ilaç yokluğu eşdeğer seçeneklerini ve ruhsat dosyası metin taslaklarını ön tarama",
        },
        zone: "automate",
        pct: 75,
        tools: ["ABDA-Datenbank + Clinical AI", "Lieferengpass-Radar BfArM", "Regulatory Authoring AI"],
        move: {
          de: "Nutze KI für den schnellen Fachinformations-Abgleich und widme die gewonnene Zeit komplexen Multimorbiditäts-Fällen.",
          en: "Use clinical search AI for instant monograph lookups so you spend time resolving complex multi-drug patient cases.",
          tr: "Prospektüs ve monograf taramasını klinik AI ile saniyelere indirin; zamanınızı çoklu hastalık taşıyan karmaşık hastalara ayırın.",
        },
      },
      {
        label: {
          de: "Erweiterte Medikationsanalyse (Polymedikation ab 5 Wirkstoffen, Nierenfunktion, Pharmakogenetik) durchführen",
          en: "Conducting reimbursed polypharmacy reviews (5+ drugs, renal dosing, pharmacogenetics)",
          tr: "Geri ödemeli kapsamlı çoklu ilaç analizi (5+ etken madde, böbrek dozu uyarlama, farmakogenetik) yürütme",
        },
        zone: "augment",
        pct: 34,
        tools: ["Scholz / MediQ Interaktions-Engine", "pDL-Abrechnung", "ePA-Medikationsplan"],
        move: {
          de: "Die elektronische Patientenakte (ePA) macht erstmals alle Verordnungen sichtbar – strukturierte Medikationsanalysen retten Leben und bringen Zusatzhonorar.",
          en: "Germany's electronic health record (ePA) exposes full drug histories — structured medication reviews prevent hospitalizations and add fee revenue.",
          tr: "Elektronik hasta dosyası (ePA) tüm reçete geçmişini görünür kılıyor; yapılandırılmış ilaç analizleri hem hayat kurtarıyor hem de ek gelir sağlıyor.",
        },
      },
      {
        label: {
          de: "Klinische Stationspharmazie (Antibiotic Stewardship, Intensiv-Visite) oder Pharmacovigilance-Signalanalyse steuern",
          en: "Leading hospital ward pharmacy (antibiotic stewardship, ICU dosing) or AI-assisted pharmacovigilance",
          tr: "Hastane klinik eczacılığı (antibiyotik yönetimi, yoğun bakım dozajı) veya AI destekli farmakovijilans sinyal analizi yürütme",
        },
        zone: "augment",
        pct: 28,
        tools: ["Closed-Loop Medication", "TDM-Dosisberechnung", "EudraVigilance Signal AI"],
        move: {
          de: "Krankenhausapotheken und Pharmakonzerne suchen händeringend Approbierte, die klinische Daten sicher interpretieren.",
          en: "Hospitals and pharma firms compete fiercely for licensed pharmacists who interpret complex clinical safety data.",
          tr: "Hastaneler ve ilaç şirketleri, karmaşık klinik güvenlilik verilerini doğru yorumlayabilen ruhsatlı eczacılar için yarışıyor.",
        },
        selected: false,
      },
      {
        label: {
          de: "Individualrezeptur, Sterilherstellung (Zytostatika / Parenteralia nach § 35 ApBetrO) & persönliche Beratung vor Ort",
          en: "Sterile compounding (oncology cytostatics / TPN) & empathetic face-to-face patient counseling",
          tr: "Kişiye özel majistral hazırlama, steril onkoloji/parenteral üretim (§ 35 ApBetrO) ve yüz yüze hasta danışmanlığı",
        },
        zone: "moat",
        pct: 9,
        tools: ["GMP / Reinraumklasse A", "Plausibilitätsprüfung § 7 ApBetrO", "Adhärenz-Gespräch"],
        move: {
          de: "Onkologische Sterilrezepturen, Kinder-Dosierungen und akute Notfallberatung in der Nachtschicht kann kein Versandhandel ersetzen.",
          en: "Patient-specific oncology compounding, pediatric formulations, and urgent night-duty triage can never move to mail-order bots.",
          tr: "Onkoloji steril üretimi, pediatrik özel dozajlar ve nöbetçi eczane acil danışmanlığı hiçbir kargo botuyla ikame edilemez.",
        },
      },
      {
        label: {
          de: "Approbationsvorbehalt: Apothekenleitung (§ 7 ApoG) oder Chargenfreigabe als Sachkundige Person (QP nach § 15 AMG)",
          en: "Statutory pharmacy ownership (§ 7 ApoG) or batch release as Qualified Person (QP under § 15 AMG)",
          tr: "Yasal eczane sahipliği/mesul müdürlük (§ 7 ApoG) veya ilaç sanayisinde seri serbest bırakma yetkisi (QP - § 15 AMG)",
        },
        zone: "moat",
        pct: 6,
        tools: ["EU-GMP Annex 16", "AMG / ApBetrO Haftung", "Fremdbesitzverbot"],
        move: {
          de: "Die Qualifikation als Qualified Person (§ 15 AMG) in der Pharmaindustrie gehört mit 100.000–150.000 € zu den lukrativsten Rechtsmonopolen in DACH.",
          en: "Serving as a Qualified Person (§ 15 AMG) releasing pharma batches in DACH commands €100k–150k under strict statutory protection.",
          tr: "DACH ilaç sanayisinde seri onayı veren Yetkilendirilmiş Kişi (QP - § 15 AMG) olmak 100k–150k € bandında yasa korumalı zirve bir kariyerdir.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Standardisierte pDL- & ePA-Polymedikations-Sprechstunde",
          en: "Standardized Reimbursed Polypharmacy & ePA Review Clinic",
          tr: "Standart Geri Ödemeli Çoklu İlaç (pDL) ve ePA Danışmanlık Hattı",
        },
        hours: 6,
        impact: {
          de: "Honoriertes Beratungs-Standbein",
          en: "Reimbursed clinical fee stream",
          tr: "Faturalandırılabilir klinik danışmanlık geliri",
        },
        tools: ["ATHINA / AMTS-Methodik", "ePA-Medikationsliste"],
        mission: {
          de: "Baue einen 25-Minuten-Ablauf für abrechenbare Medikationsanalysen inklusive standardisiertem Arzt-Interventionsbrief.",
          en: "Build a crisp 25-minute workflow for reimbursed polypharmacy reviews paired with a concise physician intervention note.",
          tr: "Hekime gönderilecek özlü ilaç düzenleme öneri notunu da içeren 25 dakikalık standart çoklu ilaç analizi iş akışı kurun.",
        },
        artifact: {
          de: "AMTS-Medikationsanalyse-Protokoll",
          en: "Clinical Medication Review & GP Brief Kit",
          tr: "Klinik İlaç Analizi ve Hekim Bilgilendirme Paketi",
        },
      },
      {
        phase: 1,
        title: {
          de: "KI-gestützte Warenwirtschaft, Lieferengpass-Steuerung & Rezeptur-Dokumentation",
          en: "AI-Assisted Inventory Forecasting, Shortage Triage & Compounding Docs",
          tr: "AI Destekli Stok Tahmini, İlaç Yokluğu Yönetimi ve Majistral Kayıt",
        },
        hours: 5,
        impact: {
          de: "Weniger Kapitalbindung im Lager",
          en: "Frees trapped working capital",
          tr: "Stokta bağlı işletme sermayesini azaltma",
        },
        tools: ["IXOS / Pharmatechnik Analytics", "Plausibilitäts-Vorlagen"],
        mission: {
          de: "Optimiere Bestellgrenzen für Hochpreiser und Kühlware datenbasiert und verkürze die Herstellungsdokumentation nach § 7 ApBetrO.",
          en: "Optimize reorder thresholds for high-cost biologics and streamline compounding plausibility documentation.",
          tr: "Yüksek fiyatlı soğuk zincir ilaçlar için sipariş eşiklerini optimize edin ve majistral uygunluk dokümantasyonunu hızlandırın.",
        },
        artifact: {
          de: "Hochpreiser-Lager- & Rezeptur-SOP",
          en: "High-Cost Stock & Compounding SOP",
          tr: "Yüksek Maliyetli Stok ve Majistral Standart İşleyiş Rehberi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Fachapotheker-Vertiefung: Klinische Pharmazie oder Arzneimittelinformation",
          en: "Specialist Credentialing: Clinical Pharmacy or Drug Information",
          tr: "Uzman Eczacılık Derinleşmesi: Klinik Eczacılık veya İlaç Bilgisi",
        },
        hours: 8,
        impact: {
          de: "Klinik- & Spezialapotheken-Zugang",
          en: "Unlocks hospital & specialty roles",
          tr: "Hastane ve uzmanlık eczanelerine geçiş kapısı",
        },
        tools: ["Niereninsuffizienz-Dosisanpassung (Dosing.de)", "Antibiotic Stewardship"],
        mission: {
          de: "Erstelle eine klinische Prüfmatrix für die 15 häufigsten Hochrisiko-Arzneimittel bei geriatrischen und niereninsuffizienten Patienten.",
          en: "Compile a clinical dosing decision card covering the 15 riskiest drugs in geriatric and renally impaired patients.",
          tr: "Geriatrik ve böbrek yetmezliği olan hastalarda en riskli 15 etken madde için klinik doz uyarlama karar kartı hazırlayın.",
        },
        artifact: {
          de: "Geriatrie- & Nierendosis-Leitfaden",
          en: "Geriatric & Renal Dosing Pocket Protocol",
          tr: "Geriatri ve Böbrek Doz Uyarlama Protokolü",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "GMP-, GDP- & EU-Annex-11/22-Grundlagen (Pharma-Qualitätssicherung & KI)",
          en: "GMP, GDP & EU Annex 11/22 Foundations (Pharma QA & AI Validation)",
          tr: "GMP, GDP ve AB Ek 11/22 Temelleri (İlaç Kalite Güvence ve AI Validasyonu)",
        },
        hours: 8,
        impact: {
          de: "Brücke in die Pharmaindustrie",
          en: "Direct bridge into €85k+ pharma QA",
          tr: "85k+ € ilaç sanayisi kalite güvence rollerine köprü",
        },
        tools: ["EU-GMP Leitfaden", "CAPA / Deviation Management", "Computerized System Validation"],
        mission: {
          de: "Bearbeite einen fiktiven Chargen-Abweichungsfall (Out-of-Specification / Temperaturabweichung) nach sauberer GMP-CAPA-Logik.",
          en: "Work through a realistic batch Out-of-Specification or cold-chain excursion case using industry-standard GMP CAPA root-cause documentation.",
          tr: "Gerçekçi bir seri spesifikasyon dışı (OOS) veya soğuk zincir sapma vakasını endüstri standardı GMP CAPA kök neden raporuyla çözün.",
        },
        artifact: {
          de: "GMP-Abweichungs- & CAPA-Dossier",
          en: "GMP Deviation & CAPA Investigation Report",
          tr: "GMP Sapma ve Düzeltici Faaliyet (CAPA) Raporu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Qualifizierungspfad Sachkundige Person (§ 15 AMG) oder Regulatory Affairs",
          en: "Qualified Person (§ 15 AMG) or Regulatory Affairs Career Track",
          tr: "Yetkilendirilmiş Kişi (§ 15 AMG) veya Ruhsatlandırma (Regulatory) Yolu",
        },
        hours: 7,
        impact: {
          de: "Massiver Gehaltssprung in DACH-Pharma",
          en: "Major salary jump in DACH pharma",
          tr: "DACH ilaç sektöründe büyük gelir sıçraması",
        },
        tools: ["§ 15 AMG Praxisnachweis", "eCTD Module 1–5", "EMA / BfArM Verfahren"],
        mission: {
          de: "Mappe deine bisherigen Approbations- und Laborzeiten gezielt gegen die gesetzlichen Voraussetzungen für QP, Stufenplanbeauftragte oder Regulatory.",
          en: "Map your pharmacy degree and lab background directly against § 15 AMG QP requirements or eCTD Regulatory Affairs entry roles.",
          tr: "Eczacılık diplomanızı ve laboratuvar deneyiminizi doğrudan § 15 AMG QP şartları veya eCTD ruhsatlandırma pozisyonlarıyla eşleştirin.",
        },
        artifact: {
          de: "Industrie-Wechsel- & QP-Qualifizierungsplan",
          en: "Pharma QP & Regulatory Transition Dossier",
          tr: "İlaç Sanayisi QP ve Ruhsatlandırma Geçiş Planı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Strategische Führung: Spezialisierte Verbund-Offizin, Chefapotheker oder Pharma-Director",
          en: "Strategic Leadership: Specialty Pharmacy Group, Chief Pharmacist, or Pharma Lead",
          tr: "Stratejik Liderlik: Uzmanlaşmış Eczane Grubu, Başeczacı veya Sanayi Direktörü",
        },
        hours: 6,
        impact: {
          de: "80k–135k € Zielband",
          en: "€80k–135k target band",
          tr: "80k–135k € hedef gelir bandı",
        },
        tools: ["Heimversorgung / Zytostatika-Verträge", "P&L-Apothekensteuerung"],
        mission: {
          de: "Kalkuliere für eine Offizin den Umbau vom reinen Laufkundschafts-Geschäft hin zu Heimversorgung, Spezialrezeptur und Telepharmazie.",
          en: "Model the P&L transformation of a community pharmacy from walk-in retail into care-home supply, specialty compounding, and telepharmacy.",
          tr: "Serbest bir eczanenin salt perakende satıştan bakım evi tedariki, özel majistral ve tele-eczacılık modeline kârlılık dönüşümünü hesaplayın.",
        },
        artifact: {
          de: "Zukunfts-Businessplan Spezialisierte Apotheke",
          en: "Specialty Pharmacy P&L Transformation Plan",
          tr: "Uzmanlaşmış Eczane Kârlılık Dönüşüm Planı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Quality Assurance Manager / Sachkundige Person (QP nach § 15 AMG) in der Pharmaindustrie",
          en: "Pharma Quality Assurance Manager / Qualified Person (§ 15 AMG)",
          tr: "İlaç Endüstrisi Kalite Güvence Müdürü / Yetkilendirilmiş Kişi (QP)",
        },
        overlap: 84,
        salaryDelta: "+24.000 € – 55.000 € / Jahr",
        riskDrop: "-45% Risiko",
        missing: ["EU-GMP Praxis & Audits", "Herstellungs-/Prüfnachweis § 15 AMG", "CAPA & Batch Record Review"],
        timeframe: { de: "60–90 Tage (QA-Einstieg)", en: "60–90 days (QA entry)", tr: "60–90 gün (QA giriş)" },
      },
      {
        target: {
          de: "Medical Science Liaison (MSL) / Regulatory Affairs & Pharmacovigilance Manager",
          en: "Medical Science Liaison (MSL) / Regulatory & Drug Safety Manager",
          tr: "Medikal Bilim Yöneticisi (MSL) / Ruhsatlandırma ve Farmakovijilans Müdürü",
        },
        overlap: 82,
        salaryDelta: "+20.000 € – 42.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["eCTD / Zulassungsverfahren", "Klinische Studien-Evidenz", "KOL-Kommunikation"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "E-Rezept & Versand",
        level: "Kritisch",
        title: {
          de: "App-Einlösung von E-Rezepten setzt reine Standard-Abgabeapotheken ohne Spezialprofil weiter unter Margendruck",
          en: "One-tap e-prescription app redemption squeezes walk-in pharmacies lacking clinical specialization",
          tr: "E-reçetelerin mobil uygulamalarla tek tıkla yönlendirilmesi, uzmanlaşmamış standart eczanelerin marjını baskılıyor",
        },
        summary: {
          de: "Chroniker-Standardpackungen wandern leichter ab – Heimversorgung, Akutberatung, pDL und Spezialrezeptur binden Patienten vor Ort.",
          en: "Routine chronic refills migrate easily online while care-home contracts, acute triage, and clinical services anchor local loyalty.",
          tr: "Rutin kronik ilaç kutuları çevrimiçi kanallara kayarken bakım evi anlaşmaları, akut danışmanlık ve majistral hizmetler hastayı bağlıyor.",
        },
        action: {
          de: "Baue aktiv abrechenbare pharmazeutische Dienstleistungen (pDL) und Pflegeheim-/Arztpraxis-Kooperationen aus.",
          en: "Scale reimbursed clinical pharmacy services (pDL) and local care-home partnerships immediately.",
          tr: "Geri ödemeli klinik eczacılık hizmetlerini (pDL) ve yerel bakım evi iş birliklerini hızla büyütün.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Pharma-Standort DACH",
        level: "Chance",
        title: {
          de: "Milliardeninvestitionen in Biopharma- und Sterilwerke in Deutschland, Österreich & der Schweiz treiben QP-Gehälter",
          en: "Multi-billion biopharma plant expansions across Germany, Austria, and Switzerland drive fierce hiring for QPs",
          tr: "Almanya, Avusturya ve İsviçre'deki milyarlık biyofarma tesis yatırımları eczacı ve QP maaşlarını zirveye taşıyor",
        },
        summary: {
          de: "Das deutsche Pharmaziestudium (2. Staatsexamen) ist der direkteste gesetzliche Königsweg zur Qualified Person in Europa.",
          en: "A German pharmacy license (Approbation) remains the most direct statutory pathway to Qualified Person status in Europe.",
          tr: "Alman eczacılık ruhsatı (Approbation), Avrupa'da yasal seri serbest bırakma yetkisine (QP) giden en doğrudan altın bileziktir.",
        },
        action: {
          de: "Prüfe bei Wechselwunsch gezielt QA-Specialist-Stellen bei Biopharma-Herstellern oder Lohnherstellern (CDMOs).",
          en: "Explore QA Specialist entry tracks at biopharma manufacturers and CDMOs offering structured QP trainee sponsorship.",
          tr: "Sanayiye geçiş düşünüyorsanız biyofarma üreticileri ve fason üretim tesislerindeki (CDMO) QA uzmanlığı kadrolarını inceleyin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Klinik-Apotheke",
        level: "Hoch",
        title: {
          de: "Closed-Loop-Medikation und Stationsapotheker senken Medikationsfehler im Krankenhaus nachweislich",
          en: "Closed-loop hospital medication and ward pharmacists sharply cut inpatient adverse drug events",
          tr: "Kapalı döngü hastane ilaç sistemleri ve servis eczacıları yatan hastalarda ilaç hatalarını belirgin biçimde düşürüyor",
        },
        summary: {
          de: "Immer mehr Kliniken schaffen feste Stationsapotheker-Stellen mit geregelten Arbeitszeiten.",
          en: "More DACH hospitals are funding permanent ward-pharmacist posts with predictable daytime schedules.",
          tr: "Giderek daha fazla DACH hastanesi öngörülebilir çalışma saatlerine sahip kadrolu klinik eczacı pozisyonları açıyor.",
        },
        action: {
          de: "Hospitiere einen Tag in einer modernen Krankenhausapotheke mit Unit-Dose-Versorgung.",
          en: "Shadow a hospital pharmacy running automated unit-dose dispensing and ICU ward rounds.",
          tr: "Birim doz otomasyonu ve yoğun bakım viziti uygulayan modern bir hastane eczanesinde gözlem günü planlayın.",
        },
      },
    ],
    faqs: [
      {
        question: "Gefährden Kommissionierautomaten, E-Rezept und KI den Apothekerberuf?",
        answer: "Nein – dank Approbationsvorbehalt ist die Pharmazie gesetzlich geschützt und leidet unter starkem Nachwuchsmangel. Während die reine Logistik automatisiert wird, eröffnen Offizin-Spezialisierung, Krankenhauspharmazie und die Pharmaindustrie exzellente Karrierewege.",
      },
      {
        question: "Warum verdienen Apotheker in der Pharmaindustrie oft deutlich mehr als in der öffentlichen Apotheke?",
        answer: "Während Tarifgehälter in der Offizin (ADEXA) meist bei 52.000–66.000 € liegen, zahlen Chemie-/Pharmatarife (IG BCE) und außertarifliche Rollen in QA, Regulatory, MSL oder als Qualified Person (§ 15 AMG) regelmäßig 80.000 bis über 130.000 €.",
      },
      {
        question: "Lohnt sich die eigene Apotheke 2026 trotz Versandhandel noch?",
        answer: "Ja, an frequenzstarken Ärztehaus-Standorten oder mit klarem Fokus auf Heimversorgung, Onkologie-/Spezialrezeptur und effiziente Automatisierung erzielen gut geführte Betriebe weiterhin starke Inhaberrenditen.",
      },
    ],
  }),

  buildCareerRole({
    slug: "zahnarzt-zahnmedizin",
    category: "health_education",
    badge: "Zahnmedizin",
    title: {
      de: "Zahnarzt / Zahnärztin & Digitale Praxis / MVZ",
      en: "Dentist, Oral Surgeon & Digital Dental Practice Lead",
      tr: "Diş Hekimi, Ağız Cerrahisi & Dijital Klinik Yöneticisi",
    },
    summary: {
      de: "KI-Röntgenbefundung auf OPG/DVT, Intraoralscanner mit CAD/CAM-Sofortzahnersatz, Sprachdokumentation und automatisierte GOZ-/BEMA-Abrechnungsprüfung nehmen der modernen Praxis enormen Zeitdruck. Manuelle Mikro-Präzision am Patienten, Implantologie, Endodontie, Angstpatienten-Führung und unternehmerische Praxissteuerung sind vollständig KI-immun.",
      en: "AI radiograph diagnostics on OPG/CBCT scans, intraoral CAD/CAM chairside milling, ambient voice charting, and automated GOZ/BEMA billing checks eliminate hours of friction. Manual micro-surgical precision, implantology, endodontics, anxious-patient trust, and multi-chair clinic ownership remain 100% AI-proof.",
      tr: "Panoramik/3B tomografi üzerinde AI radyoloji analizi, ağız içi tarayıcıyla hasta başı CAD/CAM protez üretimi, sesli kayıt ve otomatik GOZ/BEMA faturalama denetimi klinikteki zaman baskısını azaltıyor. Hastadaki mikro-cerrahi el hassasiyeti, implantoloji, endodonti, hasta güveni ve klinik işletmeciliği ise %100 AI korumalıdır.",
    },
    salaryNow: "86.000 €",
    salaryAi: "118.000 €",
    uplift: "+37%",
    shiftBadge: {
      de: "Verwaltungs-Last → Digitale High-Tech-Praxis",
      en: "Analog Chairtime → Digital Precision Clinic",
      tr: "Analog İş Yükünden Dijital Hassas Kliniğe",
    },
    risk: 16,
    tasks: [
      {
        label: {
          de: "Behandlungsdokumentation abends nachtippen, Heil- und Kostenpläne (HKP) prüfen & Abrechnungsziffern abgleichen",
          en: "Typing clinical notes after hours, drafting treatment cost plans (HKP) & cross-checking GOZ/BEMA codes",
          tr: "Mesai sonrası tedavi notlarını elle yazma, tedavi-maliyet planı (HKP) hazırlama ve GOZ/BEMA kodlarını kontrol etme",
        },
        zone: "automate",
        pct: 82,
        tools: ["Ambient Chairside Voice AI", "GOZ/BEMA Abrechnungs-KI", "Charly / Dampsoft / Evident AI"],
        move: {
          de: "Diktier- und Abrechnungs-KI holen in deutschen Praxen oft 10–18 % vergessene GOZ-Leistungen sauber dokumentiert zurück.",
          en: "Voice charting and GOZ billing AI routinely recover 10–18% in legitimately performed but previously unbilled private items.",
          tr: "Sesli hasta başı dokümantasyon ve GOZ faturalama yapay zekası, uygulanıp kayda geçmeyen %10–18 ek hak edişi yasal ve eksiksiz yakalar.",
        },
      },
      {
        label: {
          de: "Konventionelle Abformlöffel-Prozesse, Termin-Erinnerungen & Recall-Ausfallmanagement manuell steuern",
          en: "Managing analog impression shipping, phone recalls & manual no-show slot backfilling",
          tr: "Klasik ölçü kaşığı sevkiyatını, telefonla kontrol (recall) aramalarını ve randevu iptallerini elle yönetme",
        },
        zone: "automate",
        pct: 78,
        tools: ["Intraoralscanner (Primescan/Trios)", "Automated Recall Bots", "Online-Anamnese"],
        move: {
          de: "Ein voll-digitaler Abform- und Prophylaxe-Recall-Prozess entlastet dein ZFA-Team trotz Fachkräftemangel sofort spürbar.",
          en: "Digital impressions and automated prophylaxis recalls immediately relieve chronic dental-assistant (ZFA) staffing shortages.",
          tr: "Dijital ağız içi tarama ve otomatik kontrol hatırlatma akışları, yardımcı personel darlığı yaşayan klinik ekibini anında rahatlatır.",
        },
      },
      {
        label: {
          de: "OPG-, Bissflügel- & 3D-DVT-Aufnahmen KI-gestützt auf Sekundärkaries, apikale Läsionen & Knochenvolumen prüfen",
          en: "Analyzing OPG, bitewing & 3D CBCT scans with AI second-opinion overlays for caries, apical lesions & bone volume",
          tr: "Panoramik ve 3B DVT görüntülerini çürük, apikal lezyon ve kemik hacmi açısından AI ikinci görüş katmanıyla inceleme",
        },
        zone: "augment",
        pct: 38,
        tools: ["dentalXrai / Pearl / Diagnocat", "3D-Implantatplanung (coDiagnostiX)", "Bohrschablonen-Druck"],
        move: {
          de: "Farbige KI-Overlays auf dem Röntgenbild machen Befunde für Patienten sofort verständlich und steigern die HKP-Annahmequote deutlich.",
          en: "Visual AI overlays on radiographs make pathologies crystal clear to patients, lifting treatment-plan acceptance substantially.",
          tr: "Röntgen üzerindeki renkli AI işaretlemeleri bulguları hastaya somut biçimde gösterir ve tedavi planı onay oranını belirgin artırır.",
        },
      },
      {
        label: {
          de: "Chairside CAD/CAM-Restaurationen (Inlays, Kronen, Schienen, Aligner) am selben Tag digital konstruieren",
          en: "Designing same-day chairside CAD/CAM restorations (crowns, inlays, splints, aligners) in-house",
          tr: "Aynı gün teslim hasta başı CAD/CAM restorasyonları (kron, inley, plak, şeffaf plak) klinik içinde dijital tasarlama",
        },
        zone: "augment",
        pct: 35,
        tools: ["CEREC / exocad", "3D-Praxisdruck", "Digital Smile Design"],
        move: {
          de: "Eigenlabor-Wertschöpfung per CAD/CAM und 3D-Druck hebt den Praxis-Stundensatz bei voller Qualitätskontrolle massiv an.",
          en: "In-house CAD/CAM milling and 3D printing dramatically boost hourly chair profitability while keeping quality in your hands.",
          tr: "Klinik içi CAD/CAM kazıma ve 3B baskı, kalite kontrolünü elinizde tutarken koltuk başı saatlik kârlılığı güçlü biçimde yükseltir.",
        },
        selected: false,
      },
      {
        label: {
          de: "Manuelle Oralchirurgie, Implantologie, Mikroskop-Endodontie & komplexe Bisshebung im Millimeterbereich",
          en: "Hands-on oral surgery, implantology, microscope endodontics & full-arch functional rehabilitation",
          tr: "Uygulamalı ağız cerrahisi, implantoloji, mikroskobik kanal tedavisi ve tam ark fonksiyonel rehabilitasyon",
        },
        zone: "moat",
        pct: 6,
        tools: ["OP-Mikroskop", "Navigierte Implantologie", "Feinmotorik & Gewebegefühl"],
        move: {
          de: "Chirurgisches Arbeiten im engen, feuchten Mundraum am wachen Patienten bleibt über Jahrzehnte außerhalb jeder Robotik.",
          en: "Operating inside the confined, dynamic oral cavity of an awake patient remains decades beyond autonomous robotics.",
          tr: "Uyanık hastanın dar ve dinamik ağız boşluğunda doku hissiyle cerrahi işlem yapmak on yıllar boyunca otonom robotların erişemeyeceği bir alandır.",
        },
      },
      {
        label: {
          de: "Empathische Führung von Angst- & Schmerzpatienten, ästhetische Beratung & zahnärztliche Praxisinhaberschaft",
          en: "Empathetic care for anxious patients, aesthetic case consultation & clinical practice ownership",
          tr: "Diş hekimi korkusu olan hastalara empatik yaklaşım, estetik vaka danışmanlığı ve klinik sahipliği/liderliği",
        },
        zone: "moat",
        pct: 5,
        tools: ["ZHG Approbationsvorbehalt", "Schmerzausschaltung & Vertrauen", "Mehrbehandler-Führung"],
        move: {
          de: "Patienten wählen ihre Zahnärztin oder ihren Zahnarzt nach menschlicher Ruhe, Schmerzfreiheit und Vertrauen aus.",
          en: "Patients choose and stay loyal to their dentist based on calm chairside reassurance, gentle hands, and personal trust.",
          tr: "Hastalar diş hekimini sakinleştirici yaklaşımına, eli hafifliğine ve kişisel güven duygusuna göre seçer ve yıllarca bırakmaz.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Sprachgesteuerte Stuhldokumentation & lückenlose GOZ-Begründung",
          en: "Hands-Free Chairside Voice Charting & Watertight GOZ Billing",
          tr: "Eller Serbest Sesli Koltuk Başı Kayıt ve Eksiksiz GOZ Faturalama",
        },
        hours: 5,
        impact: {
          de: "+45 Min. Feierabend & +12 % Honorar",
          en: "Saves 45 min/day + recovers unbilled GOZ",
          tr: "Günde 45 dk tasarruf ve hak edilen GOZ geliri",
        },
        tools: ["Dental Voice AI", "GOZ § 5 Faktorbemessung"],
        mission: {
          de: "Führe eine strukturierte Sprach-Checkliste nach jeder Sitzung ein, die Befund, Aufklärung (§ 630e BGB) und individuelle GOZ-Steigerungsbegründungen erfasst.",
          en: "Implement a 60-second post-patient voice protocol capturing clinical notes, § 630e BGB informed consent, and custom GOZ multiplier justifications.",
          tr: "Her hasta sonrasında klinik bulguyu, aydınlatılmış onamı (§ 630e BGB) ve özel GOZ katsayı gerekçesini yakalayan 60 saniyelik sesli protokol kurun.",
        },
        artifact: {
          de: "Prüfsicherer Dokumentations- & GOZ-Workflow",
          en: "Audit-Proof Voice Charting & GOZ Playbook",
          tr: "Denetime Dayanıklı Sesli Kayıt ve Faturalama Akışı",
        },
      },
      {
        phase: 1,
        title: {
          de: "KI-Röntgenbefundung als visuelles Patienten-Kommunikationstool",
          en: "AI Radiograph Second-Opinion as Visual Patient Trust Builder",
          tr: "Görsel Hasta İletişim Aracı Olarak AI Radyografi İkinci Görüşü",
        },
        hours: 5,
        impact: {
          de: "Deutlich höhere HKP-Umsetzung",
          en: "Higher treatment-plan acceptance",
          tr: "Tedavi planı kabul oranında belirgin artış",
        },
        tools: ["MDR-zertifizierte Röntgen-KI", "Chairside-Monitor-Erklärung"],
        mission: {
          de: "Integriere KI-Befundungs-Overlays fest in dein Beratungsgespräch am Behandlungsstuhl, damit Patienten Behandlungsbedarf selbst erkennen.",
          en: "Integrate MDR-certified AI X-ray overlays into chairside consultations so patients visually grasp early pathology themselves.",
          tr: "Hastaların erken dönem bulguları ekranda bizzat görmesi için MDR sertifikalı AI röntgen katmanlarını koltuk başı görüşmeye entegre edin.",
        },
        artifact: {
          de: "Visueller HKP-Beratungsleitfaden",
          en: "Visual Patient Case-Acceptance Protocol",
          tr: "Görsel Destekli Tedavi Planı Sunum Rehberi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Volldigitaler Workflow: Intraoralscan bis navigierte 3D-Implantologie / Chairside-Keramik",
          en: "End-to-End Digital Dentistry: Intraoral Scan to Guided Implantology & CAD/CAM",
          tr: "Uçtan Uca Dijital Diş Hekimliği: Ağız İçi Taramadan Rehberli İmplantolojiye",
        },
        hours: 10,
        impact: {
          de: "Vorhersagbare Präzision & Eigenlabor-Marge",
          en: "Predictable surgery & in-house lab margin",
          tr: "Öngörülebilir cerrahi ve klinik içi laboratuvar marjı",
        },
        tools: ["DVT + STL Matching", "3D-Bohrschablone", "CEREC / exocad"],
        mission: {
          de: "Beherrsche das digitale Backward-Planning (DVT-Knochendaten + Intraoralscan) für schablonengeführte Implantate oder Single-Visit-Kronen.",
          en: "Master prosthetically driven backward planning merging CBCT bone data with intraoral STL scans for guided surgery or single-visit crowns.",
          tr: "Rehberli implant cerrahisi veya tek seans seramik kronlar için DVT kemik verisi ile ağız içi STL taramayı birleştiren geriye dönük planlamada uzmanlaşın.",
        },
        artifact: {
          de: "Digitaler Backward-Planning-Praxisstandard",
          en: "Digital Backward-Planning Clinical SOP",
          tr: "Dijital Geriye Dönük Planlama Klinik Standardı",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Klinisches Spezial-Curriculum (Implantologie, Endodontie, Parodontologie oder Ästhetik)",
          en: "High-Margin Clinical Specialization (Implantology, Endo, Perio, or Aesthetics)",
          tr: "Yüksek Katma Değerli Klinik Uzmanlaşma (İmplantoloji, Endodonti, Estetik)",
        },
        hours: 9,
        impact: {
          de: "Unabhängigkeit vom Kassen-Punktwert",
          en: "Decouples income from statutory caps",
          tr: "Kamu bütçe tavanlarından bağımsız özel gelir",
        },
        tools: ["DGZMK / Kammer-Curriculum", "Falldokumentation (20 Fälle)"],
        mission: {
          de: "Dokumentiere ein Portfolio aus 10–20 hochwertigen Vorher-Nachher-Behandlungsfällen deines Tätigkeitsschwerpunkts für Überweiser und Selbstzahler.",
          en: "Build a documented portfolio of 10–20 clinical before/after cases in your focus specialty for referring dentists and private patients.",
          tr: "Sevk eden meslektaşlar ve özel hastalar için odak alanınızda 10–20 vakalık belgelenmiş bir öncesi/sonrası klinik portföy oluşturun.",
        },
        artifact: {
          de: "Klinisches Spezialisten-Fallbuch",
          en: "Clinical Specialty Case Portfolio",
          tr: "Klinik Uzmanlık Vaka Portföyü",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Praxis-Kennzahlensteuerung (Umsatz/Stunde, Prophylaxe-Quote, ZFA-Entlastung)",
          en: "Dental Practice Economics (Hourly Production, Hygiene Recall & Team Leverage)",
          tr: "Diş Kliniği Ekonomisi (Saatlik Üretim, Profilaksi Dönüşü ve Ekip Verimi)",
        },
        hours: 7,
        impact: {
          de: "Umsatzbeteiligungs- & Übernahme-Reife",
          en: "Prepares for associate % & buyout",
          tr: "Ciro payı ortaklığı ve klinik devralma hazırlığı",
        },
        tools: ["Honorarumsatz pro Behandlungsstunde", "ZMP/DH-Prophylaxekonzept"],
        mission: {
          de: "Kalkuliere eine Praxisübernahme oder Partnerschaft im DACH-Raum sauber durch (Stundensatz-Ziel, Prophylaxe-Deckungsbeitrag, Tilgungsplan).",
          en: "Underwrite a real DACH practice buyout or partnership modeling chairside hourly targets, dental-hygiene profit center, and loan service.",
          tr: "Gerçek bir DACH klinik devralma veya ortaklık senaryosunu saatlik koltuk hedefi, profilaksi kâr merkezi ve kredi geri ödeme planıyla hesaplayın.",
        },
        artifact: {
          de: "Praxis-Übernahme- & Rentabilitätsmodell",
          en: "Dental Practice Buyout & P&L Model",
          tr: "Diş Kliniği Devralma ve Kârlılık Modeli",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Niederlassung, Berufsausübungsgemeinschaft (BAG) oder Ärztliche Leitung MVZ",
          en: "Own Digital Clinic, Group Practice Partner (BAG), or MVZ Medical Director",
          tr: "Dijital Klinik Sahipliği, Ortak Muayenehane (BAG) veya MVZ Başhekimliği",
        },
        hours: 6,
        impact: {
          de: "120k–250k+ € Inhaber-/Partnerband",
          en: "€120k–250k+ partner/owner band",
          tr: "120k–250k+ € ortak/klinik sahibi gelir bandı",
        },
        tools: ["KZV-Zulassung", "Digitale Patientenreise"],
        mission: {
          de: "Entwirf das Betriebskonzept einer voll-digitalisierten Mehrbehandlerpraxis mit papierloser Aufnahme, Eigenlabor und starker Arbeitgebermarke für ZFAs.",
          en: "Blueprint a fully digitized multi-dentist clinic combining paperless intake, chairside lab, and an employer brand that attracts top ZFAs.",
          tr: "Kağıtsız hasta kabulü, klinik içi dijital laboratuvar ve nitelikli yardımcı personel çeken işveren markasına sahip çok hekimli klinik modeli kurgulayın.",
        },
        artifact: {
          de: "Zielbild Digitale Mehrbehandlerpraxis",
          en: "Digital Group-Practice Operating Blueprint",
          tr: "Dijital Çok Hekimli Klinik İşletme Taslağı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Praxisinhaber/in / Partner/in einer digitalen Schwerpunktpraxis (Implantologie / Ästhetik)",
          en: "Owner / Partner in a Digital Specialty Dental Practice",
          tr: "Dijital Uzmanlık Diş Kliniği Sahibi / Ortağı (İmplantoloji & Estetik)",
        },
        overlap: 90,
        salaryDelta: "+45.000 € – 130.000 € / Jahr",
        riskDrop: "-45% Risiko",
        missing: ["BWL & Praxiscontrolling", "CAD/CAM Eigenlabor-Steuerung", "Personalführung (ZFA/ZMP)"],
        timeframe: { de: "90 Tage Vorbereitung", en: "90 days prep", tr: "90 gün hazırlık" },
      },
      {
        target: {
          de: "Ärztliche/r Leiter/in zahnmedizinisches MVZ oder Clinical Advisor Dental-Tech / Aligner",
          en: "Dental MVZ Medical Director or Clinical Lead in Dental MedTech",
          tr: "Diş Sağlığı Merkezi (MVZ) Başhekimi veya Dental MedTech Klinik Lideri",
        },
        overlap: 82,
        salaryDelta: "+25.000 € – 50.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["Mehrbehandler-Qualitätsstandards", "KZV-/Plausibilitätsprüfung", "MDR Clinical Evaluation"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Praxis-Übergaben",
        level: "Chance",
        title: {
          de: "Generationenwechsel in DACH: Tausende etablierte Zahnarztpraxen suchen Nachfolger zu attraktiven Konditionen",
          en: "Generational wave across DACH leaves thousands of profitable dental practices seeking successors",
          tr: "DACH bölgesindeki kuşak değişimi nedeniyle binlerce yerleşik ve kârlı diş kliniği uygun koşullarla devralacak hekim arıyor",
        },
        summary: {
          de: "Käufermarkt für junge Zahnärztinnen und Zahnärzte: Wer eine analoge Bestandspraxis digitalisiert, hebt den Gewinn oft im ersten Jahr um 30 %.",
          en: "It is a buyer's market: digitizing an analog legacy clinic frequently lifts net profit by 30%+ within year one.",
          tr: "Genç diş hekimleri için alıcı piyasası oluştu; analog bir kliniği devralıp dijitalleştirmek ilk yıldan net kârı %30+ artırabiliyor.",
        },
        action: {
          de: "Prüfe frühzeitig Abgabebörsen der KZVen und lasse 2 reale Praxis-BWAs von einem spezialisierten Steuerberater durchrechnen.",
          en: "Screen regional KZV succession listings early and review 2 real clinic P&Ls with a dental tax advisor.",
          tr: "Bölgesel KZV klinik devir ilanlarını erkenden inceleyin ve 2 gerçek klinik bilançosunu uzman mali müşavirle analiz edin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "ZFA-Fachkräftemangel",
        level: "Hoch",
        title: {
          de: "Personalmangel bei Zahnmedizinischen Fachangestellten (ZFA) wird zum größten Wachstums-Engpass",
          en: "Shortage of qualified dental assistants (ZFAs) becomes the #1 operational bottleneck for clinics",
          tr: "Nitelikli ağız ve diş sağlığı yardımcısı (ZFA) açığı kliniklerin bir numaralı büyüme darboğazına dönüştü",
        },
        summary: {
          de: "Praxen, die Telefonzentrale, Recall und Abrechnung per KI entlasten, gewinnen und halten die besten Teams.",
          en: "Clinics using AI phone receptionists, digital intake, and voice charting win and retain the best clinical staff.",
          tr: "Telefon trafiğini, randevu hatırlatmayı ve kayıt işini AI ile hafifleten klinikler en iyi yardımcı personeli kazanıyor ve elde tutuyor.",
        },
        action: {
          de: "Führe einen KI-Telefonassistenten ein, damit deine Anmeldung nicht alle 3 Minuten unterbrochen wird.",
          en: "Deploy a GDPR-compliant AI voice receptionist so front-desk staff aren't interrupted every three minutes.",
          tr: "Banko ekibinin her üç dakikada bir bölünmemesi için DSGVO uyumlu bir AI telefon asistanı devreye alın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "GOZ-Stagnation",
        level: "Kritisch",
        title: {
          de: "Seit Jahrzehnten eingefrorener GOZ-Punktwert zwingt zur sauberen Faktor-Steigerung und Analogabrechnung",
          en: "Frozen statutory GOZ base point value requires rigorous multiplier justification and § 6(1) analog billing",
          tr: "Yıllardır sabit kalan GOZ puan değeri, özenli katsayı gerekçelendirmesini ve § 6(1) analog faturalamayı zorunlu kılıyor",
        },
        summary: {
          de: "Standard-2,3-facher Satz deckt moderne High-Tech-Zahnmedizin bei Inflation oft kaum noch kostendeckend ab.",
          en: "Default 2.3x billing multipliers barely cover inflation on complex digital and microscopic procedures.",
          tr: "Standart 2,3 çarpanı enflasyon karşısında modern mikroskobik ve dijital tedavilerin maliyetini artık zor karşılıyor.",
        },
        action: {
          de: "Schule dich und deine Abrechnungskraft gezielt in rechtssicheren § 2-Honorarvereinbarungen und § 6 Abs. 1 GOZ.",
          en: "Train yourself and your billing lead on compliant § 2 fee agreements and § 6(1) GOZ analog codes.",
          tr: "Kendinizi ve faturalama sorumlusunu hukuka tam uyumlu § 2 ücret sözleşmeleri ve § 6(1) GOZ analog kodları konusunda eğitin.",
        },
      },
    ],
    faqs: [
      {
        question: "Kann KI oder Robotik Zahnärzte in absehbarer Zeit ersetzen?",
        answer: "Praktisch ausgeschlossen (Risiko unter 20 %): Feinmotorische Chirurgie im individuellen Mundraum, Schmerzausschaltung, Ästhetik und die gesetzliche Approbation schützen den Beruf extrem stark. KI steigert vielmehr Diagnose-Sicherheit und Praxis-Umsatz.",
      },
      {
        question: "Was verdienen angestellte vs. niedergelassene Zahnärzte in Deutschland?",
        answer: "Vorbereitungsassistenten starten meist bei 42.000–58.000 €, angestellte Zahnärzte mit Umsatzbeteiligung liegen häufig zwischen 75.000 und 120.000 €, während Inhaber gut geführter digitaler Praxen im Schnitt 160.000–260.000+ € Reinertrag erzielen.",
      },
      {
        question: "Welche KI-Investition rechnet sich in einer Zahnarztpraxis am schnellsten?",
        answer: "KI-Telefonrezeption + sprachgesteuerte Behandlungsdokumentation mit GOZ-Prüfung amortisieren sich oft schon im ersten Monat über gesparte Personalzeit und vollständig erfasste Leistungen.",
      },
    ],
  }),

  buildCareerRole({
    slug: "physiotherapeut-reha",
    category: "health_education",
    badge: "Therapie & Reha",
    title: {
      de: "Physiotherapeut/in, Manualtherapeut & Reha-Spezialist/in",
      en: "Physiotherapist, Manual Therapist & Rehab Specialist",
      tr: "Fizyoterapist, Manuel Terapist & Rehabilitasyon Uzmanı",
    },
    summary: {
      de: "Heilmittelverordnungs-Prüfung (Absetzungen vermeiden!), Arztberichte, Terminplanung und kameragestützte Heimübungs-Apps (DiGA) nehmen der Therapiepraxis den Papierkram ab. Durch die alternde Gesellschaft im DACH-Raum, den Direktzugang-Trend (Blankoverordnung) und starke Selbstzahler-Nachfrage im Sport-/Präventionsbereich gehört Physiotherapie zu den KI-sichersten Berufen überhaupt.",
      en: "Automated prescription validation, voice therapy notes, smart scheduling, and computer-vision home-exercise apps strip away clinic paperwork. Driven by DACH demographics, new autonomy via 'Blankoverordnung' direct-therapy prescriptions, and cash-pay sports/longevity demand, physiotherapy is one of the most AI-resilient careers alive.",
      tr: "Otomatik reçete doğrulama, sesli terapi raporları, akıllı randevu yönetimi ve kamera destekli ev egzersiz uygulamaları (DiGA) klinikteki evrak yükünü bitiriyor. DACH bölgesinin yaşlanan nüfusu, 'Blankoverordnung' ile artan tedavi özerkliği ve özel spor/önleyici sağlık talebi sayesinde fizyoterapi yapay zekaya en dayanıklı mesleklerin başında geliyor.",
    },
    salaryNow: "42.000 €",
    salaryAi: "56.000 €",
    uplift: "+33%",
    shiftBadge: {
      de: "20-Min.-Takt → Blankoverordnung & Performance",
      en: "20-Min Grind → Autonomous Rehab & Cash-Pay",
      tr: "20 Dakika Kıskacından Özerk Rehabilitasyona",
    },
    risk: 15,
    tasks: [
      {
        label: {
          de: "Heilmittelverordnungen (Muster 13) auf Formfehler prüfen, Termine umbuchen & Therapieberichte an Ärzte tippen",
          en: "Checking statutory prescriptions (Muster 13) for billing traps, rescheduling slots & typing physician reports",
          tr: "Tedavi reçetelerini (Muster 13) kesinti hatalarına karşı kontrol etme, randevu kaydırma ve hekim raporu yazma",
        },
        zone: "automate",
        pct: 84,
        tools: ["Theorg / Buchner / opta data AI", "Verordnungs-Scanner", "Voice-to-Befund"],
        move: {
          de: "Schluss mit unbezahlten Überstunden für Kassen-Formfehler – lass jedes Rezept beim Empfang sofort digital auf Absetzungsrisiken prüfen.",
          en: "Stop losing revenue to statutory billing rejections — scan every prescription automatically at intake before session one.",
          tr: "Biçimsel reçete hataları yüzünden gelir kesintisi yaşamayı bitirin; her reçeteyi ilk seanstan önce girişte otomatik taratın.",
        },
      },
      {
        label: {
          de: "Standard-Übungsblätter ausdrucken & einfache Wiederholungs-Kontrolle im Heimtraining erklären",
          en: "Printing generic paper exercise handouts & tracking basic home-exercise adherence",
          tr: "Standart kağıt egzersiz föyleri verme ve ev egzersizi tekrar takibini manuel yapma",
        },
        zone: "automate",
        pct: 76,
        tools: ["Caspar Health / Kaia / Mawendo", "DiGA-Reha-Apps", "Motion-Tracking Smartphone"],
        move: {
          de: "Nutze digitale Trainings-Apps als Verlängerung deiner Behandlung zwischen den Terminen – und rechne Teletherapie/Hybrid-Pakete sauber ab.",
          en: "Use digital exercise apps to extend care between visits and monetize hybrid rehab coaching cleanly.",
          tr: "Seanslar arasındaki takibi dijital egzersiz uygulamalarıyla uzatın ve hibrit rehabilitasyon paketlerini gelire dönüştürün.",
        },
      },
      {
        label: {
          de: "Therapiehoheit im Rahmen der Blankoverordnung (§ 125a SGB V: Frequenz, Dauer & Maßnahme selbst steuern)",
          en: "Exercising clinical autonomy under German 'Blankoverordnung' (§ 125a SGB V: setting frequency, duration & modality)",
          tr: "'Blankoverordnung' (§ 125a SGB V) kapsamında seans sıklığı, süresi ve tedavi yöntemini klinik özerklikle belirleme",
        },
        zone: "augment",
        pct: 28,
        tools: ["Ampelmodell § 125a SGB V", "Evidenzbasierte Red-Flag-Prüfung", "PROMs Verlaufsscores"],
        move: {
          de: "Die Blankoverordnung (z. B. Schulter-Indikationen und Ausweitung) wertet Therapeuten vom 'Rezept-Abarbeiter' zum eigenverantwortlichen Behandler auf.",
          en: "Blankoverordnung shifts German physios from rigid prescription executors to autonomous clinical decision-makers.",
          tr: "Blankoverordnung uygulaması fizyoterapistleri katı reçete uygulayıcılığından çıkarıp klinik karar verici uzman konumuna yükseltiyor.",
        },
      },
      {
        label: {
          de: "Biomechanische Gang-, Lauf- & Kraftdiagnostik (Kraftmessplatten, Video-Kinematik, Return-to-Sport-Tests)",
          en: "Running biomechanical gait, running & force-plate diagnostics (Return-to-Sport objective testing)",
          tr: "Biyomekanik yürüyüş, koşu ve kuvvet platformu analizleri (spora dönüş objektif test bataryaları) uygulama",
        },
        zone: "augment",
        pct: 32,
        tools: ["VALD ForceDecks", "2D/3D Markerless Kinematics", "Return-to-Sport Protokolle"],
        move: {
          de: "Objektive Kraft- und Asymmetrie-Messwerte machen aus 25-€-Taktung hochbezahlte 120–180-€-Selbstzahler-Diagnostik nach Kreuzband- oder Rücken-OP.",
          en: "Objective force-plate symmetry metrics unlock €120–180 cash-pay Return-to-Sport assessments alongside insurance work.",
          tr: "Objektif kuvvet ve asimetri ölçümleri, standart seans ücretinin ötesinde 120–180 € bandında özel spora dönüş değerlendirmelerinin kapısını açar.",
        },
        selected: false,
      },
      {
        label: {
          de: "Manuelle Palpation, Gelenkmobilisation, Neuro-Reha (Bobath/PNF) & Hands-on-Befundung am lebenden Gewebe",
          en: "Hands-on palpation, joint mobilization, neuro-rehabilitation (Bobath/PNF) & tactile tissue assessment",
          tr: "Manuel palpasyon, eklem mobilizasyonu, nöro-rehabilitasyon (Bobath/PNF) ve canlı dokuda dokunsal muayene",
        },
        zone: "moat",
        pct: 5,
        tools: ["Manuelle Therapie (MT)", "ZNS-Zertifikate (Bobath / Vojta)", "Taktiles Feedback"],
        move: {
          de: "Endgefühl eines Gelenks spüren, einen Schlaganfallpatienten sicher beim Gehen stützen und Schutzspannung lösen kann keine Maschine der Welt.",
          en: "Feeling capsular end-feel, physically stabilizing a stroke survivor's first steps, and calming protective muscle guarding cannot be digitized.",
          tr: "Eklem sonlanım hissini parmak ucuyla algılamak, inme hastasını ilk adımında güvenle desteklemek ve koruyucu kas spazmını çözmek dijitalleştirilemez.",
        },
      },
      {
        label: {
          de: "Therapeutische Allianz, biopsychosoziale Schmerzedukation & Aufbau einer modernen Trainings-/Selbstzahlerpraxis",
          en: "Therapeutic alliance, biopsychosocial chronic-pain coaching & modern hybrid clinic leadership",
          tr: "Terapötik güven bağı, biyopsikososyal kronik ağrı eğitimi ve modern egzersiz odaklı klinik liderliği",
        },
        zone: "moat",
        pct: 7,
        tools: ["Explain Pain / Motivational Interviewing", "KGG (Krankengymnastik am Gerät)", "Sektoraler Heilpraktiker PT"],
        move: {
          de: "Die Kombination aus Kassenzulassung (KGG + Blankoverordnung), sektoralem Heilpraktiker und Trainings-Abo hebt Praxisgewinne und Gehälter massiv.",
          en: "Combining statutory KGG group rehab, direct-access sectoral license, and recurring gym memberships transforms physio compensation.",
          tr: "Cihazlı rehabilitasyon (KGG), doğrudan hasta kabul yetkisi (sektoraler Heilpraktiker) ve aylık egzersiz üyeliğini birleştirmek gelirleri katlar.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "60-Sekunden-Sprachbefund & Null-Absetzungs-Rezeptprüfung",
          en: "60-Second Voice Documentation & Zero-Rejection Prescription Check",
          tr: "60 Saniyede Sesli Muayene Kaydı ve Sıfır Kesintili Reçete Kontrolü",
        },
        hours: 4,
        impact: {
          de: "Keine unbezahlte Doku-Zeit mehr",
          en: "Ends unpaid after-hours charting",
          tr: "Mesai dışı ücretsiz kayıt yüküne son",
        },
        tools: ["Heilmittel-Richtlinie Check", "ICF-Sprachvorlage"],
        mission: {
          de: "Erstelle eine sprachgestützte ICF-Befundvorlage (Schmerzskala, ROM, Kraft, Alltags-Ziel), die während des Händewaschens zwischen zwei Patienten fertig wird.",
          en: "Create an ICF-aligned voice note template (VAS pain, ROM, strength, functional goal) completed in 60 seconds between patients.",
          tr: "İki hasta arasında 60 saniyede tamamlanan ICF uyumlu sesli değerlendirme şablonu (ağrı, eklem açıklığı, kuvvet, günlük hedef) oluşturun.",
        },
        artifact: {
          de: "60-Sek.-ICF-Befund- & Verlaufsstandard",
          en: "60-Second ICF Clinical Charting SOP",
          tr: "60 Saniyelik ICF Klinik Kayıt Standardı",
        },
      },
      {
        phase: 1,
        title: {
          de: "Blankoverordnungs-Steuerung (§ 125a SGB V) wirtschaftlich & klinisch meistern",
          en: "Mastering Clinical & Economic Steering Under Blankoverordnung",
          tr: "Blankoverordnung (§ 125a SGB V) Klinik ve Ekonomik Süreç Yönetimi",
        },
        hours: 5,
        impact: {
          de: "Höherer Minutenumsatz & Therapieerfolg",
          en: "Better outcomes & revenue per minute",
          tr: "Dakika başı daha yüksek gelir ve klinik başarı",
        },
        tools: ["Ampelphasen-Budgetsteuerung", "Aktive vs. Passive Therapiequote"],
        mission: {
          de: "Baue einen klaren Behandlungsfahrplan für Blankoverordnungen (längere Erstbefundung + Übergang in aktive Kleingruppe/Eigenübung ohne Budget-Ampel-Abzug).",
          en: "Design a structured care pathway for Blankoverordnung cases (deep initial assessment tapering into active rehab without hitting red-zone fee cuts).",
          tr: "Blankoverordnung hastaları için bütçe kesinti dilimine girmeden kapsamlı ilk muayeneden aktif egzersize geçen net bir tedavi planı kurgulayın.",
        },
        artifact: {
          de: "Praxisleitfaden Blankoverordnung",
          en: "Blankoverordnung Care & Margin Playbook",
          tr: "Blankoverordnung Klinik ve Gelir Rehberi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Hochvergütete Zertifikate (MT, KGG, ZNS) + Sektoraler Heilpraktiker Physiotherapie",
          en: "High-Reimbursement Credentials (MT, KGG, Neuro) + Direct-Access License",
          tr: "Yüksek Geri Ödemeli Sertifikalar (MT, KGG, Nöro) ve Doğrudan Kabul Yetkisi",
        },
        hours: 9,
        impact: {
          de: "+25–40 % Kassen- & Privatvergütung",
          en: "+25–40% session reimbursement",
          tr: "Seans geri ödemesinde +%25–40 artış",
        },
        tools: ["KGG 3er-Gruppen-Hebel", "Sektoraler HP (Direktzugang ohne Arztrezept)"],
        mission: {
          de: "Kombiniere Krankengymnastik am Gerät (bis zu 3 Patienten parallel aktiv betreuen) mit dem sektoralen Heilpraktiker für sofortigen Selbstzahler-Direktzugang.",
          en: "Pair statutory device-based group rehab (KGG, up to 3 patients concurrently) with the German sectoral direct-access credential.",
          tr: "Cihazlı grup rehabilitasyonunu (KGG - eşzamanlı 3 aktif hasta) hekim reçetesiz doğrudan hasta kabul yetkisiyle (Sektoraler HP) birleştirin.",
        },
        artifact: {
          de: "KGG- & Direktzugangs-Angebotskonzept",
          en: "KGG & Direct-Access Service Architecture",
          tr: "KGG ve Doğrudan Hasta Kabul Hizmet Modeli",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Objektive Return-to-Sport- & Bewegungsanalyse (Computer Vision + Kraftmessung)",
          en: "Objective Return-to-Sport & Movement Screening Lab",
          tr: "Objektif Spora Dönüş ve Hareket Analizi Paketi",
        },
        hours: 7,
        impact: {
          de: "Starkes Selbstzahler-Alleinstellungsmerkmal",
          en: "High-margin cash-pay differentiator",
          tr: "Yüksek marjlı özel hasta farklılaşması",
        },
        tools: ["Kraftmessplatten / Dynamometer", "Video-Laufanalyse"],
        mission: {
          de: "Entwickle ein 60-minütiges Selbstzahler-Screening (z. B. Laufanalyse oder Kreuzband-Freigabetest) inklusive übersichtlichem PDF-Leistungsbericht.",
          en: "Package a 60-minute cash-pay biomechanics screen (running gait or ACL return-to-play test) delivering a visual patient score report.",
          tr: "Görsel hasta karne raporu sunan 60 dakikalık özel ödemeli bir biyomekanik tarama paketi (koşu analizi veya ön çapraz bağ spora dönüş testi) oluşturun.",
        },
        artifact: {
          de: "Return-to-Sport-Testprotokoll & Kundenreport",
          en: "Return-to-Sport Screening & Report Kit",
          tr: "Spora Dönüş Test Protokolü ve Rapor Şablonu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Hybride Reha-Nachsorge & Präventionskurse (§ 20 SGB V)",
          en: "Hybrid Digital Rehab Follow-Up & § 20 SGB V Prevention Courses",
          tr: "Hibrit Dijital Rehabilitasyon Takibi ve § 20 SGB V Koruyucu Sağlık Programları",
        },
        hours: 6,
        impact: {
          de: "Wiederkehrende Einnahmen nach Rezept-Ende",
          en: "Recurring revenue post-prescription",
          tr: "Reçete bitimi sonrasında devam eden gelir akışı",
        },
        tools: ["ZPP-zertifizierte § 20 Kurse", "Trainingsflächen-Mitgliedschaft"],
        mission: {
          de: "Baue eine nahtlose Brücke vom letzten Kassenrezept-Termin in bezuschusste §-20-Präventionskurse oder ein medizinisches Trainings-Abo.",
          en: "Build a seamless patient transition from the final insurance session into insurer-subsidized § 20 courses or recurring medical gym memberships.",
          tr: "Son geri ödemeli seanstan sigorta destekli § 20 koruyucu sağlık kurslarına veya aylık medikal egzersiz üyeliğine kesintisiz geçiş kurgulayın.",
        },
        artifact: {
          de: "Rezept-zu-Selbstzahler-Übergangskonzept",
          en: "Patient Retention & Medical-Gym Funnel",
          tr: "Tedaviden Medikal Egzersiz Üyeliğine Geçiş Hunisi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Fachliche Leitung Therapiezentrum, B.Sc./M.Sc. Therapie oder eigene aktive Praxis",
          en: "Rehab Center Clinical Director or Active-Therapy Clinic Owner",
          tr: "Rehabilitasyon Merkezi Klinik Direktörlüğü veya Aktif Terapi Kliniği Sahipliği",
        },
        hours: 6,
        impact: {
          de: "55k–95k+ € Leitungs-/Inhaberband",
          en: "€55k–95k+ director/owner band",
          tr: "55k–95k+ € klinik yöneticisi/sahibi gelir bandı",
        },
        tools: ["GKV-Höchstsatzentwicklung", "Aktive Trainingsfläche > 100 m²"],
        mission: {
          de: "Rechne den Businessplan einer modernen 4-Behandler-Praxis mit Trainingsfläche, Rezeptions-Automatisierung und 30-Minuten-Taktung durch.",
          en: "Model the P&L of a modern 4-therapist active rehab clinic featuring a training floor, automated front desk, and 30-minute care blocks.",
          tr: "Aktif egzersiz alanı, otomatik resepsiyon ve 30 dakikalık seans düzenine sahip 4 fizyoterapistli modern bir kliniğin gelir-gider planını çıkarın.",
        },
        artifact: {
          de: "Businessplan Aktive Physiotherapie-Praxis",
          en: "Modern Active-Physio Clinic P&L Plan",
          tr: "Modern Aktif Fizyoterapi Kliniği İş Planı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Therapieleitung Reha-Zentrum / Inhaber/in Medizinisches Trainings- & Therapiezentrum",
          en: "Clinical Rehab Director / Active Therapy & Performance Clinic Owner",
          tr: "Rehabilitasyon Merkezi Klinik Lideri / Medikal Egzersiz ve Terapi Kliniği Sahibi",
        },
        overlap: 89,
        salaryDelta: "+16.000 € – 45.000 € / Jahr",
        riskDrop: "-40% Risiko",
        missing: ["GKV-Zulassung & KGG-Fläche", "Praxis-Controlling", "Team-Recruiting"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
      {
        target: {
          de: "Clinical Specialist Digital Health (DiGA / Orthopädie-MedTech / Betriebliches Gesundheitsmanagement)",
          en: "Clinical Specialist in Digital Musculoskeletal Health (DiGA / MedTech / Corporate Health)",
          tr: "Dijital Kas-İskelet Sağlığı Klinik Uzmanı (DiGA / MedTech / Kurumsal Sağlık)",
        },
        overlap: 78,
        salaryDelta: "+14.000 € – 26.000 € / Jahr",
        riskDrop: "-35% Risiko",
        missing: ["DiGA-Evidenz & Studienprotokolle", "B2B-Firmenfitness/BGM", "Tele-Reha-Workflows"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Blankoverordnung",
        level: "Chance",
        title: {
          de: "Ausweitung der Blankoverordnung in der Physiotherapie stärkt Therapeuten-Autonomie und Vergütung",
          en: "Expansion of German 'Blankoverordnung' grants physiotherapists broader clinical and scheduling autonomy",
          tr: "Almanya'da 'Blankoverordnung' kapsamının genişlemesi fizyoterapistlere hem klinik özerklik hem de gelir artışı sağlıyor",
        },
        summary: {
          de: "Statt starrer 6x-KG-Rezepte entscheiden qualifizierte Therapeuten selbst über Behandlungsserie und Intensität.",
          en: "Instead of rigid 6-session scripts, therapists tailor care intensity directly to patient recovery.",
          tr: "Sabit 6 seanslık reçeteler yerine fizyoterapistler seans yoğunluğunu doğrudan hastanın iyileşme hızına göre yönetiyor.",
        },
        action: {
          de: "Schule dein gesamtes Team in sicherer Red-Flag-Befundung und Ampel-Mengensteuerung nach § 125a SGB V.",
          en: "Train your whole clinic team on red-flag triage and § 125a SGB V volume thresholds.",
          tr: "Tüm klinik ekibini kırmızı bayrak taraması ve § 125a SGB V bütçe eşikleri konusunda eğitin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "GKV-Vergütung & Löhne",
        level: "Hoch",
        title: {
          de: "Deutlich gestiegene bundeseinheitliche GKV-Höchstpreise heben Einstiegs- und Fachkraftgehälter spürbar an",
          en: "Higher nationwide German statutory therapy rates push employed physio salaries steadily upward",
          tr: "Almanya genelinde yükselen ulusal geri ödeme tavanları, ücretli çalışan fizyoterapist maaşlarını yukarı çekiyor",
        },
        summary: {
          de: "Wer MT-, ZNS- und KGG-Zertifikate mitbringt, hat bei Praxisinhabern und Kliniken volle Verhandlungsmacht (inkl. 4-Tage-Woche).",
          en: "Therapists holding MT, Neuro, and KGG credentials enjoy tremendous leverage on pay and 4-day schedules.",
          tr: "MT, Nöro ve KGG sertifikalarına sahip fizyoterapistler maaş ve 4 günlük çalışma haftası pazarlığında çok güçlü konumda.",
        },
        action: {
          de: "Rechne deinen real erwirtschafteten Minutenumsatz (inkl. KGG) vor deinem nächsten Gehaltsgespräch konkret aus.",
          en: "Calculate your exact monthly billed production (especially KGG group hours) ahead of your next pay review.",
          tr: "Bir sonraki maaş görüşmenizden önce (özellikle KGG saatleri dahil) ürettiğiniz net aylık ciroyu somut olarak hesaplayın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Passive Wellness-Falle",
        level: "Kritisch",
        title: {
          de: "Reine 20-Minuten-Passivmassage-Praxen verlieren junge Fachkräfte und sportaffine Selbstzahler",
          en: "Old-school 20-minute passive massage clinics lose both young talent and high-value cash-pay clients",
          tr: "Eski tip 20 dakikalık pasif masaj odaklı klinikler hem genç uzmanları hem de özel ödemeli hastaları kaybediyor",
        },
        summary: {
          de: "Moderne Evidenz und wirtschaftliche Rendite liegen klar in aktiver Trainingstherapie plus gezielter Hands-on-Arbeit.",
          en: "Clinical evidence and clinic profitability both favor active strength rehab paired with targeted manual therapy.",
          tr: "Hem güncel bilimsel kanıtlar hem de klinik kârlılığı, hedefe yönelik manuel terapiyle birleşen aktif egzersiz rehabilitasyonunu işaret ediyor.",
        },
        action: {
          de: "Wähle Arbeitgeber mit moderner Trainingsfläche, mindestens 25–30-Minuten-Taktung und bezahlter Doku-Zeit.",
          en: "Prioritize employers offering an active gym floor, 25–30 minute slots, and paid documentation blocks.",
          tr: "İşveren seçerken aktif egzersiz alanı, en az 25–30 dakikalık seans süresi ve ücretli dokümantasyon zamanı sunan klinikleri tercih edin.",
        },
      },
    ],
    faqs: [
      {
        question: "Können Trainings-Apps (DiGA) oder KI-Kameras Physiotherapeuten ersetzen?",
        answer: "Überhaupt nicht: Apps helfen Patienten lediglich, ihre Hausaufgaben zwischen den Terminen sauber auszuführen. Taktile Befundung, Manuelle Therapie, neurologische Mobilisation und menschliche Motivation bei Schmerzen sind zu fast 100 % KI-sicher.",
      },
      {
        question: "Wie steigert man als Physiotherapeut/in in Deutschland sein Gehalt am stärksten?",
        answer: "Durch die Kombination aus KGG- & MT-/ZNS-Zertifikaten, Umsatzbeteiligung oder Leitungsfunktion in größeren aktiven Therapiezentren, sektoralem Heilpraktiker (Selbstzahler) oder dem Schritt in die eigene moderne Praxis.",
      },
      {
        question: "Lohnt sich ein duales Physiotherapie-Studium (B.Sc.)?",
        answer: "Für klinische Leitungspositionen, Lehre, Forschung, Digital-Health-Unternehmen und die künftige Akademisierung (Direktzugang nach internationalem Vorbild) ist der Bachelor ein starker Türöffner.",
      },
    ],
  }),

  buildCareerRole({
    slug: "sozialarbeiter-sozialpaedagogik",
    category: "health_education",
    badge: "Sozialwesen",
    title: {
      de: "Sozialarbeiter/in & Sozialpädagoge/in (Jugendamt, Klinik, Träger & Schule)",
      en: "Social Worker & Social Pedagogue (Youth Welfare, Clinical, NGO & School)",
      tr: "Sosyal Hizmet Uzmanı & Sosyal Pedagog (Gençlik Dairesi, Klinik, Kurum & Okul)",
    },
    summary: {
      de: "Hilfeplan-Protokolle (§ 36 SGB VIII), Sozialberichte, mehrsprachige Elternbriefe und das Durchsuchen komplexer Sozialleistungs-Ansprüche (SGB II / VIII / IX / XII) halbieren sich zeitlich durch datenschutzkonforme KI-Assistenten. Unersetzbar und akut gesucht bleiben Beziehungsarbeit, Kinderschutz-Einschätzung vor Ort (§ 8a SGB VIII), Sucht-/Krisenintervention und sozialrechtliche Fallsteuerung.",
      en: "Care-plan minutes (§ 36 SGB VIII), social reports, multilingual family letters, and navigating complex German welfare entitlements (SGB II/VIII/IX/XII) take half the time with privacy-safe AI assistants. Human relationship building, in-home child protection (§ 8a SGB VIII), addiction/crisis intervention, and case leadership remain irreplaceable.",
      tr: "Destek planı tutanakları (§ 36 SGB VIII), sosyal inceleme raporları, çok dilli veli yazıları ve karmaşık sosyal hak mevzuatı (SGB II/VIII/IX/XII) taraması güvenli AI asistanlarıyla yarı sürede tamamlanıyor. İnsani güven ilişkisi, ev ziyaretlerinde çocuk koruma değerlendirmesi (§ 8a SGB VIII), bağımlılık/kriz müdahalesi ve vaka liderliği ise kesinlikle ikame edilemez.",
    },
    salaryNow: "46.000 €",
    salaryAi: "59.000 €",
    uplift: "+28%",
    shiftBadge: {
      de: "Akten-Überlastung → Echte Beziehungszeit",
      en: "Paperwork Overload → Frontline Impact & Lead",
      tr: "Evrak Yükünden Sahada İnsani Etkiye",
    },
    risk: 17,
    tasks: [
      {
        label: {
          de: "Gesprächsvermerke, Hilfeplan-Fortschreibungen, Klinik-Entlassanträge & Sachstandsberichte stundenlang abtippen",
          en: "Spending hours typing case notes, care-plan updates, hospital discharge forms & court status reports",
          tr: "Görüşme notlarını, destek planı güncellemelerini, hastane taburculuk formlarını ve durum raporlarını saatlerce elle yazma",
        },
        zone: "automate",
        pct: 79,
        tools: ["On-Premise Sozial-Doku-KI", "Lokale Spracherkennung", "Klinik-Sozialdienst-Portale"],
        move: {
          de: "Aktuell fressen Berichte oft 40–50 % deiner Arbeitszeit – nutze lokal gehostete Diktier- und Strukturierungs-Tools, um Zeit für Klienten zurückzugewinnen.",
          en: "Documentation currently swallows up to 50% of social-work hours — use sovereign speech-to-report tools to reclaim client time.",
          tr: "Şu an çalışma süresinin %40–50'sini yutan raporlama yükünü yerel sunuculu sesli özet araçlarıyla azaltıp zamanı danışanlara geri kazandırın.",
        },
      },
      {
        label: {
          de: "Formulare in Einfache Sprache oder Herkunftssprachen übersetzen & zuständige Förder-/Reha-Träger heraussuchen",
          en: "Translating complex notices into plain/multilingual language & looking up statutory welfare jurisdictions",
          tr: "Karmaşık resmi tebligatları sade dile veya ailelerin ana diline çevirme ve yetkili sosyal yardım kurumlarını tarama",
        },
        zone: "automate",
        pct: 82,
        tools: ["Einfache-Sprache-KI", "SGB-Zuständigkeits-Navigator", "Mehrsprachige Formularhilfen"],
        move: {
          de: "Übersetze Behördenbescheide sofort verständlich für Klienten und nutze deine Fachkraft-Energie für Widerspruchs- und Lösungsstrategien.",
          en: "Turn dense bureaucratic notices into plain language in seconds so your energy goes into advocacy and life stabilization.",
          tr: "Ağır bürokratik metinleri saniyeler içinde anlaşılır dile çevirin ve uzmanlık enerjinizi hak savunuculuğu ile yaşam istikrarına verin.",
        },
      },
      {
        label: {
          de: "Komplexe Leistungsansprüche über SGB II, V, VIII, IX, XI & XII hinweg vernetzen (Teilhabemanagement)",
          en: "Coordinating multi-agency entitlements across German Social Codes (SGB II, V, VIII, IX, XI & XII)",
          tr: "Alman Sosyal Güvenlik Yasaları (SGB II, V, VIII, IX, XI & XII) arasında çok kurumlu hak ve katılım planlaması yürütme",
        },
        zone: "augment",
        pct: 31,
        tools: ["SGB-Rechtsdatenbank + RAG", "ICF Bedarfsermittlung (BEI_NRW / BTHG)", "Fristen-Wächter"],
        move: {
          de: "Im deutschen Sozialrechts-Dschungel zwischen Krankenkasse, Pflegekasse, Jugendhilfe und Eingliederungshilfe die richtigen Paragrafen zu ziehen, verändert Leben.",
          en: "Mastering cross-code statutory advocacy across health, disability (BTHG), and youth agencies makes you a powerhouse case manager.",
          tr: "Sağlık, engelli katılımı (BTHG) ve gençlik kurumları arasındaki mevzuat labirentini çözmek sizi üst düzey vaka yöneticisi yapar.",
        },
      },
      {
        label: {
          de: "Sozialraum-Daten (Jugendarbeitslosigkeit, Schulabbrüche, Wohnungsnot) für kommunale Jugendhilfeplanung auswerten",
          en: "Analyzing neighborhood risk data (truancy, youth unemployment, housing stress) for municipal social planning",
          tr: "Belediye sosyal hizmet planlaması için mahalle bazlı risk verilerini (okul terki, genç işsizliği, barınma krizi) analiz etme",
        },
        zone: "augment",
        pct: 34,
        tools: ["Kommunale Sozialraumanalyse", "Wirkungsorientierte Steuerung", "Fördermittel-Antragsdesign"],
        move: {
          de: "Sozialarbeiter mit Daten- und Fördermittelkompetenz steigen schnell in Stabsstellen (Jugendhilfeplanung, Sozialdezernat, Trägerleitung) mit TVöD S17/S18 oder E13+ auf.",
          en: "Social workers who pair frontline insight with neighborhood data and grant budgeting rise fast into S17/S18 or E13+ leadership posts.",
          tr: "Saha içgörüsünü mekansal veri ve fon bütçelemesiyle birleştiren uzmanlar hızla S17/S18 veya E13+ yöneticilik kadrolarına yükselir.",
        },
        selected: false,
      },
      {
        label: {
          de: "Hausbesuche, Gefährdungseinschätzung im Kinderschutz (§ 8a SGB VIII, Vier-Augen-Prinzip) & akute Krisenintervention",
          en: "In-home child-welfare risk assessments (§ 8a SGB VIII four-eyes mandate) & acute crisis de-escalation",
          tr: "Ev ziyaretleri, çocuk koruma risk değerlendirmesi (§ 8a SGB VIII dört göz ilkesi) ve akut kriz müdahalesi",
        },
        zone: "moat",
        pct: 4,
        tools: ["§ 8a SGB VIII Schutzkonzept", "Insofern erfahrene Fachkraft (IseF)", "Systemische Deeskalation"],
        move: {
          de: "Kinderschutz ist Hochrisiko-Bereich nach EU AI Act und gesetzlich an das persönliche Zusammenwirken ausgebildeter Fachkräfte gebunden (staatliches Wächteramt).",
          en: "Child-welfare assessments are strictly human-led under German law (§ 8a SGB VIII) and classified high-risk under the EU AI Act.",
          tr: "Çocuk koruma kararları Alman yasalarınca (§ 8a SGB VIII) bizzat uzmanların ortak değerlendirmesine bağlanmıştır; hiçbir algoritmaya devredilemez.",
        },
      },
      {
        label: {
          de: "Tragfähige Vertrauensbeziehung zu traumatisierten Jugendlichen, Suchtkranken, Familien & Familiengerichten",
          en: "Building resilient human trust with traumatized youth, addiction clients, families & family-court judges",
          tr: "Travma geçmişli gençler, bağımlı bireyler, aileler ve aile mahkemesi hakimleriyle sarsılmaz insani güven kurma",
        },
        zone: "moat",
        pct: 5,
        tools: ["Systemische Beratung (DGSF/SG)", "Traumapädagogik", "Familiengerichtliche Mitwirkung (§ 50 SGB VIII)"],
        move: {
          de: "Wo Scham, Sucht, Gewalt oder psychische Krise herrschen, öffnet nur echte menschliche Haltung und Verlässlichkeit die Tür.",
          en: "Where trauma, addiction, or domestic crisis sit, only authentic human presence, boundaries, and empathy open doors.",
          tr: "Travma, bağımlılık veya aile içi krizin olduğu yerde kapıyı yalnızca sahici insani duruş, sınır koyma becerisi ve empati açar.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Pseudonymisierte Berichts- & Hilfeplan-Strukturierung (§ 35 SGB I Sozialdatenschutz)",
          en: "Privacy-Safe Case-Note & Care-Plan Structuring (§ 35 SGB I)",
          tr: "Sosyal Veri Gizliliğine (§ 35 SGB I) Tam Uyumlu Rapor ve Plan Şablonlama",
        },
        hours: 5,
        impact: {
          de: "Halbierte Schreibzeit bei Berichten",
          en: "Cuts report writing time in half",
          tr: "Sosyal inceleme raporu yazım süresinde %50 düşüş",
        },
        tools: ["Lokale On-Premise Text-Tools", "Strenges Pseudonymisierungs-Protokoll"],
        mission: {
          de: "Entwickle ein 100 % sozialdatenschutzkonformes Berichts-Raster (Tatsachen vs. fachliche Hypothese strikt getrennt) ohne Klarnamen in Cloud-Tools!",
          en: "Build a strict § 35 SGB I-compliant report framework cleanly separating observed facts from professional assessment — never uploading client PII to public cloud tools.",
          tr: "Danışan kimlik bilgilerini asla dış buluta yüklemeden, gözlemlenen olgu ile mesleki değerlendirmeyi net ayıran § 35 SGB I uyumlu rapor şablonu kurun.",
        },
        artifact: {
          de: "Gerichtsfester & datenschutzsicherer Sozialberichts-Standard",
          en: "Court-Ready & Privacy-Safe Case Report Template",
          tr: "Mahkemeye ve Veri Gizliliğine Uyumlu Sosyal Rapor Şablonu",
        },
      },
      {
        phase: 1,
        title: {
          de: "SGB-übergreifender Leistungs- & Widerspruchs-Baukasten",
          en: "Cross-SGB Welfare Entitlement & Appeal Toolkit",
          tr: "Kurumlar Arası Sosyal Haklar (SGB) ve İtiraz Rehberi",
        },
        hours: 5,
        impact: {
          de: "Schnelle Existenzsicherung für Klienten",
          en: "Secures client benefits faster",
          tr: "Danışan haklarına ve ödemelerine çok daha hızlı erişim",
        },
        tools: ["SGB II / VIII / IX / XII Schnittstellen", "Eilantrag-/Fristen-Checkliste"],
        mission: {
          de: "Erstelle eine kompakte Entscheidungsübersicht für die häufigsten Zuständigkeitskonflikte (z. B. inklusive Jugendhilfe SGB VIII vs. Eingliederungshilfe SGB IX).",
          en: "Create a quick-reference matrix resolving common agency turf battles (e.g., inclusive youth welfare SGB VIII vs. disability support SGB IX).",
          tr: "Kurumlar arası en sık yetki uyuşmazlıklarını (ör. kapsayıcı gençlik yardımı SGB VIII ile engelli desteği SGB IX) çözen hızlı başvuru matrisi hazırlayın.",
        },
        artifact: {
          de: "SGB-Schnittstellen- & Fristenleitfaden",
          en: "Cross-Agency Entitlement Navigation Guide",
          tr: "Kurumlar Arası Sosyal Hak Navigasyon Rehberi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Zertifizierung 'Insofern erfahrene Fachkraft' (§ 8a/8b SGB VIII) oder Systemische Beratung",
          en: "Child-Protection Specialist (§ 8a/8b SGB VIII IseF) or Systemic Counseling",
          tr: "Çocuk Koruma Uzmanlığı (§ 8a/8b SGB VIII IseF) veya Sistemik Danışmanlık Sertifikası",
        },
        hours: 9,
        impact: {
          de: "Tarifsprung in TVöD SuE S14–S17",
          en: "Unlocks TVöD SuE S14–S17 pay tiers",
          tr: "TVöD SuE S14–S17 üst maaş dilimlerine geçiş",
        },
        tools: ["Kinderschutzbogen", "Systemische Fragetechniken & Genogramm"],
        mission: {
          de: "Erarbeite einen strukturierten kollegialen Beratungsleitfaden für gewichtige Anhaltspunkte einer Kindeswohlgefährdung inklusive Schutzplan.",
          en: "Develop a structured peer-consultation protocol for evaluating child-welfare warning signs and co-designing family safety plans.",
          tr: "Çocuk güvenliği risk işaretlerini değerlendirmek ve aile koruma planı oluşturmak için yapılandırılmış meslektaş konsültasyon protokolü hazırlayın.",
        },
        artifact: {
          de: "§-8a-Gefährdungseinschätzungs- & Schutzplan-Kit",
          en: "§ 8a Child-Safety Assessment & Protection Kit",
          tr: "§ 8a Çocuk Güvenliği Değerlendirme ve Koruma Paketi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Gesetzliche Betreuung / Klinik-Sozialdienst / Betriebliche Sozialberatung (EAP) erschließen",
          en: "Exploring High-Stability Tracks: Clinical Social Work & Corporate EAP",
          tr: "Yüksek İstikrarlı Alanlar: Hastane Sosyal Hizmeti ve Kurumsal Çalışan Destek (EAP)",
        },
        hours: 6,
        impact: {
          de: "Bessere Planbarkeit & höheres Gehalt",
          en: "Predictable hours & corporate pay",
          tr: "Öngörülebilir çalışma saatleri ve kurumsal maaş",
        },
        tools: ["Entlassmanagement § 39 SGB V", "BEM (Betriebliches Eingliederungsmanagement)"],
        mission: {
          de: "Konzipiere einen strukturierten BEM- und Krisenberatungs-Ablauf für Mitarbeitende in Konzernen oder Krankenhäusern (Psychische Belastung, Sucht, Pflege).",
          en: "Design a structured workplace reintegration (BEM) and employee crisis-counseling workflow for corporate HR or hospital teams.",
          tr: "Kurumsal İK veya hastaneler için işe geri dönüş (BEM) ve çalışan psikososyal kriz danışmanlığı akışı kurgulayın.",
        },
        artifact: {
          de: "BEM- & Betriebliche-Sozialberatungs-Konzept",
          en: "Corporate EAP & Workplace Reintegration Blueprint",
          tr: "Kurumsal Çalışan Destek ve İşe Uyum (BEM) Taslağı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Sozialmanagement: Entgeltverhandlungen (§ 78a ff. SGB VIII), Förderanträge & Trägerbudget",
          en: "Social Management: Municipal Fee Negotiations (§ 78b SGB VIII) & Grant Budgets",
          tr: "Sosyal Hizmet Yönetimi: Kamu Hizmet Sözleşmeleri (§ 78b SGB VIII) ve Fon Bütçeleri",
        },
        hours: 7,
        impact: {
          de: "Qualifiziert für Einrichtungs-/Bereichsleitung",
          en: "Qualifies for NGO / Agency Director roles",
          tr: "Kurum ve Bölge Müdürlüğü kadrolarına hazırlık",
        },
        tools: ["Leistungs-, Entgelt- & Qualitätsentwicklungsvereinbarung", "Personalschlüssel-Rechnung"],
        mission: {
          de: "Kalkuliere einen kostendeckenden Fachleistungsstundensatz für ein ambulantes oder stationäres Jugendhilfe-Angebot inklusive Ausfallzeiten und Tarifsteigerung.",
          en: "Calculate a sustainable hourly service rate for a youth-welfare facility accounting for sickness buffers, supervision, and union wage hikes.",
          tr: "Hastalık payı, süpervizyon ve toplu sözleşme zamlarını kapsayan sürdürülebilir bir gençlik hizmet birimi saatlik maliyet hesabı çıkarın.",
        },
        artifact: {
          de: "Entgeltkalkulation & Leistungsbeschreibung Träger",
          en: "Social Service Rate & Quality Agreement Model",
          tr: "Sosyal Hizmet Birim Maliyet ve Kalite Sözleşmesi Modeli",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Leitung ASD / Jugendhilfeplanung / Geschäftsführung freier Träger",
          en: "Leading Municipal Youth Services (ASD), Social Planning, or NGO Executive",
          tr: "Sosyal Hizmet Daire Liderliği (ASD), Sosyal Planlama veya Vakıf/Kurum Yöneticiliği",
        },
        hours: 6,
        impact: {
          de: "58k–78k € Leitungsband (TVöD S17/S18 / E13+)",
          en: "€58k–78k leadership tier",
          tr: "58k–78k € yöneticilik gelir bandı",
        },
        tools: ["Schutzkonzept-Governance", "Psychohygiene & Fallobergrenzen"],
        mission: {
          de: "Entwirf ein Team-Steuerungskonzept für den Allgemeinen Sozialen Dienst (ASD), das digitale Doku-Entlastung, feste Fallobergrenzen und Supervision verbindet.",
          en: "Draft a team operating model for municipal youth services combining digital documentation relief, safe caseload caps, and clinical supervision.",
          tr: "Dijital dokümantasyon kolaylığını, güvenli dosya sınırı kurallarını ve düzenli süpervizyonu birleştiren bir ekip yönetim modeli hazırlayın.",
        },
        artifact: {
          de: "Team- & Qualitätskonzept Soziale Dienste",
          en: "Social Services Team & Caseload Governance Plan",
          tr: "Sosyal Hizmet Ekip ve Vaka Yükü Yönetişim Planı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Betriebliche Sozialberatung / Employee Assistance & BEM Manager (Industrie / Konzern)",
          en: "Corporate Social Counselor / Employee Assistance & BEM Manager",
          tr: "Kurumsal Sosyal Danışman / Çalışan Destek (EAP) ve İşe Uyum Yöneticisi",
        },
        overlap: 84,
        salaryDelta: "+14.000 € – 26.000 € / Jahr",
        riskDrop: "-35% Risiko",
        missing: ["Arbeitsrecht & BEM (§ 167 Abs. 2 SGB IX)", "Suchtprävention im Betrieb", "Führungskräfte-Coaching"],
        timeframe: { de: "45–75 Tage", en: "45–75 days", tr: "45–75 gün" },
      },
      {
        target: {
          de: "Kommunale Jugendhilfe-/Sozialplanung oder Bereichsleitung Sozialträger (S17/S18 / E13)",
          en: "Municipal Social Planner or NGO Regional Operations Director",
          tr: "Belediye Sosyal Hizmet Planlamacısı veya Kurum Bölge Direktörü",
        },
        overlap: 87,
        salaryDelta: "+12.000 € – 22.000 € / Jahr",
        riskDrop: "-40% Risiko",
        missing: ["Sozialraumanalyse & Statistik", "Entgeltverhandlung § 78b SGB VIII", "Budget- & Personalführung"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "SGB VIII Reform",
        level: "Chance",
        title: {
          de: "Inklusive Kinder- und Jugendhilfe (SGB VIII-Reform) schafft tausende neue Stellen für Verfahrenslotsen & Fallsteuerung",
          en: "Inclusive German youth-welfare reform (SGB VIII) creates thousands of new navigator and case-lead roles",
          tr: "Almanya kapsayıcı çocuk ve gençlik hizmetleri reformu (SGB VIII) binlerce yeni süreç rehberi ve vaka yöneticisi kadrosu açıyor",
        },
        summary: {
          de: "Verfahrenslotsen werden meist direkt hoch in TVöD SuE S15–S17 eingruppiert.",
          en: "Procedural navigator posts (Verfahrenslotsen) are typically graded directly into higher S15–S17 pay bands.",
          tr: "Süreç rehberi (Verfahrenslotse) kadroları doğrudan yüksek TVöD SuE S15–S17 maaş derecelerinden açılıyor.",
        },
        action: {
          de: "Vertiefe dein Wissen an der Schnittstelle SGB VIII und Eingliederungshilfe (SGB IX) gezielt für Verfahrenslotsen-Stellen.",
          en: "Sharpen your expertise across SGB VIII and disability law (SGB IX) to qualify for Procedural Navigator openings.",
          tr: "Süreç rehberi kadrolarına başvurmak için SGB VIII ve engelli hakları (SGB IX) kesişimindeki mevzuat bilginizi derinleştirin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Sozialdatenschutz",
        level: "Kritisch",
        title: {
          de: "Strenge Prüfwelle gegen unzulässige Nutzung öffentlicher KI-Chatbots für Jugendamts- und Klinikberichte",
          en: "Strict regulatory crackdowns hit unauthorized use of public cloud chatbots on sensitive social-work files",
          tr: "Hassas gençlik dairesi ve klinik sosyal hizmet dosyalarında halka açık AI botlarının izinsiz kullanımına sıkı denetim geldi",
        },
        summary: {
          de: "Sozialdaten unterliegen § 35 SGB I und § 203 StGB (Schweigepflicht) – Klarnamen oder erkennbare Lebensläufe gehören niemals in externe Clouds.",
          en: "Social-work records carry criminal confidentiality rules (§ 203 StGB) — identifiable client histories must never touch external clouds.",
          tr: "Sosyal hizmet kayıtları cezai sır saklama yükümlülüğüne (§ 203 StGB) tabidir; tanınabilir vaka öyküleri asla dış buluta girilmemelidir.",
        },
        action: {
          de: "Nutze ausschließlich vom Träger freigegebene lokale Systeme und arbeite immer mit neutralen Platzhaltern.",
          en: "Use only agency-approved on-premise tools and strip all identifying context before drafting.",
          tr: "Yalnızca kurum onaylı yerel sistemleri kullanın ve taslak oluşturmadan önce tüm kimlik belirleyici ayrıntıları temizleyin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Unternehmens-Sozialarbeit",
        level: "Hoch",
        title: {
          de: "Industrie- und Finanzkonzerne bauen interne Sozialberatung wegen steigender psychischer Ausfalltage stark aus",
          en: "Industrial and financial employers expand in-house social counseling to curb rising mental-health absenteeism",
          tr: "Sanayi ve finans devleri artan psikososyal iş gücü kaybını önlemek için kurum içi sosyal danışmanlık birimlerini büyütüyor",
        },
        summary: {
          de: "Betriebliche Sozialarbeit bietet oft IG-Metall-/Chemie- oder Bankentarif ohne Wochenend- und Schichtdienst.",
          en: "In-house corporate social work often pays industrial union scales with zero night or weekend shifts.",
          tr: "Kurum içi şirket sosyal çalışması, gece veya hafta sonu nöbeti olmadan güçlü sanayi sendikası maaşları sunuyor.",
        },
        action: {
          de: "Prüfe offene Stellen unter den Stichworten 'Betriebliche Sozialberatung', 'EAP' und 'BEM-Management'.",
          en: "Search job boards specifically for 'Betriebliche Sozialberatung', 'Employee Assistance', and 'BEM Manager'.",
          tr: "İş ilanlarında özellikle 'Betriebliche Sozialberatung', 'EAP' ve 'BEM Yöneticisi' başlıklarını tarayın.",
        },
      },
    ],
    faqs: [
      {
        question: "Ist Soziale Arbeit vor Automatisierung durch KI sicher?",
        answer: "Ja, mit einem der niedrigsten Risiken aller Akademikerberufe: Staatliche Schutzaufgaben, Krisenhilfe vor Ort und menschliche Beziehungsarbeit sind gesetzlich wie ethisch nicht automatisierbar. KI wirkt hier vor allem als dringend nötiger Schutz gegen Bürokratie-Burnout.",
      },
      {
        question: "Wo verdienen Sozialarbeiter/innen in Deutschland am besten?",
        answer: "In der betrieblichen Sozialberatung von Großunternehmen (oft 60.000–78.000 €), im kommunalen ASD / als Verfahrenslotse (TVöD SuE S14–S17 inkl. Zulagen) sowie in Einrichtungs- und Bereichsleitungen großer Träger.",
      },
      {
        question: "Welche Weiterbildung zahlt sich in der Sozialen Arbeit am meisten aus?",
        answer: "Systemische Beratung/Therapie (DGSF/SG), die Qualifikation zur 'Insofern erfahrenen Fachkraft im Kinderschutz' (§ 8a SGB VIII) sowie Sozialmanagement (M.A.) für Leitungsfunktionen.",
      },
    ],
  }),

  buildCareerRole({
    slug: "tierarzt-veterinaermedizin",
    category: "health_education",
    badge: "Veterinärmedizin",
    title: {
      de: "Tierarzt / Tierärztin (Kleintierklinik, Nutztiere & Amtsveterinärwesen)",
      en: "Veterinarian (Companion Animal Clinic, Livestock & Public Vet Health)",
      tr: "Veteriner Hekim (Küçük Hayvan Kliniği, Çiftlik Hayvanları & Kamu Veterinerliği)",
    },
    summary: {
      de: "Sprachgestützte Anamnese- und OP-Dokumentation, KI-Röntgen-/Blutbild-/Zytologie-Screening sowie automatisierte GOT-Leistungserfassung und Tierhalter-Terminbuchung entlasten den extrem dichten Praxisalltag spürbar. Weil Patienten nicht sprechen können, bleiben klinische Untersuchung am Tier, Chirurgie, Notfallmedizin, Bestandsbetreuung und empathische Besitzer-Kommunikation zu 100 % menschliche Kernarbeit.",
      en: "Ambient voice SOAP charting, AI radiograph/cytology screening, automated GOT billing capture, and digital pet-owner triage take massive pressure off packed clinic days. Because animals cannot describe symptoms, physical examination, surgery, emergency medicine, herd health, and empathetic owner counseling remain 100% human.",
      tr: "Sesli anamnez ve ameliyat kaydı, AI röntgen/sitoloji ön taraması, otomatik GOT faturalama ve dijital hasta sahibi randevu yönetimi yoğun klinik temposunu büyük ölçüde rahatlatıyor. Hayvanlar derdini anlatamadığı için fiziksel muayene, cerrahi, acil yoğun bakım, sürü sağlığı ve hasta sahibiyle empatik iletişim %100 insani uzmanlık olarak kalıyor.",
    },
    salaryNow: "55.000 €",
    salaryAi: "75.000 €",
    uplift: "+36%",
    shiftBadge: {
      de: "Überlastungs-Praxis → Digitale Fachklinik",
      en: "Burnout Admin → High-Tech Specialty Vet",
      tr: "Yıpratıcı Evrak Yükünden Dijital Uzman Kliniğe",
    },
    risk: 19,
    tasks: [
      {
        label: {
          de: "Anamnese, Befunde, Abgabebelege (Tierarzneimittelrecht) & Überweisungsbriefe nach Sprechstundenende tippen",
          en: "Typing SOAP histories, drug dispensing logs & referral letters late after clinic hours",
          tr: "Muayene öykülerini (SOAP), veteriner ilaç çıkış kayıtlarını ve sevk mektuplarını mesai bitiminde elle yazma",
        },
        zone: "automate",
        pct: 83,
        tools: ["Scribenote / VetVoice AI", "inBehandlung / Easyvet / Vetera AI", "TAMG-Abgabe-Automatik"],
        move: {
          de: "Sprach-KI im Behandlungszimmer schreibt den kompletten SOAP-Eintrag inklusive Besitzer-Entlassbrief live während der Untersuchung mit.",
          en: "Ambient veterinary voice AI drafts complete SOAP records and owner discharge sheets live while you examine the animal.",
          tr: "Muayene odasındaki sesli veteriner yapay zekası, siz hayvanı muayene ederken SOAP kaydını ve taburcu talimatını canlı oluşturur.",
        },
      },
      {
        label: {
          de: "Telefonische Impf-/Wurmkur-Terminvergabe, Standard-Fütterungsfragen & GOT-Positionskontrolle manuell abwickeln",
          en: "Handling routine vaccine phone bookings, standard parasite FAQs & manual GOT fee-item checks",
          tr: "Telefonla rutin aşı/parazit randevusu verme, standart beslenme sorularını yanıtlama ve GOT tarife kontrolü yapma",
        },
        zone: "automate",
        pct: 77,
        tools: ["PetsXL / Online-Triage", "KI-Telefonassistent", "GOT-Vollständigkeits-Scanner"],
        move: {
          de: "Entlaste deine TFA-Anmeldung von Dauertelefonaten und verhindere vergessene Verbrauchsmaterialien oder Injektionen auf der GOT-Rechnung.",
          en: "Shield veterinary nurses (TFAs) from non-stop phone rings and stop leaking unbilled consumables or GOT line items.",
          tr: "Veteriner teknikerlerini kesintisiz telefon trafiğinden kurtarın ve GOT faturasında unutulan sarf malzemesi kayıplarını sıfırlayın.",
        },
      },
      {
        label: {
          de: "Thorax-/Abdomen-Röntgen, Dentalröntgen & Blut-/Kot-/Zytologie-Präparate KI-gestützt befunden",
          en: "Interpreting thoracic/dental radiographs & digital blood/fecal/cytology slides with AI triage",
          tr: "Toraks/diş röntgenlerini ve dijital kan/dışkı/sitoloji preparatlarını AI ön tarama desteğiyle değerlendirme",
        },
        zone: "augment",
        pct: 37,
        tools: ["SignalPET / Vetology AI", "IDEXX / Zoetis Vetscan Imagyst", "CT/MRT Teleradiologie"],
        move: {
          de: "Im Nacht- und Notdienst gibt eine sekundenschnelle KI-Zweitmeinung beim Lungenödem- oder Fremdkörper-Röntgen enorme diagnostische Sicherheit.",
          en: "During solo night shifts, instant AI radiograph second opinions on pulmonary edema or foreign bodies boost diagnostic confidence.",
          tr: "Gece nöbetlerinde akciğer ödemi veya yabancı cisim röntgeninde saniyeler içinde alınan AI ikinci görüşü tanı güvenliğini büyük ölçüde artırır.",
        },
      },
      {
        label: {
          de: "Sensordaten in der Nutztier-Bestandsbetreuung (Wiederkäu-Aktivität, Lahmheits-Kameras, Eutergesundheit) auswerten",
          en: "Analyzing precision-livestock sensor telemetry (rumination collars, lameness cameras, herd health)",
          tr: "Çiftlik hayvanlarında hassas sürü sensör verilerini (geviş getirme tasmaları, topallık kameraları, meme sağlığı) analiz etme",
        },
        zone: "augment",
        pct: 33,
        tools: ["Precision Livestock Farming", "Antibiotika-Minimierung (TAMG)", "Herden-Management-Software"],
        move: {
          de: "Präventive Bestandsmedizin statt reiner Einzeltier-Feuerwehr macht Nutztierpraxen wirtschaftlich hochprofitabel und planbar.",
          en: "Data-driven preventive herd-health retainers turn rural livestock practice into high-margin, predictable consulting.",
          tr: "Veri odaklı koruyucu sürü sağlığı sözleşmeleri, çiftlik hekimliğini yüksek marjlı ve öngörülebilir bir danışmanlık modeline dönüştürür.",
        },
        selected: false,
      },
      {
        label: {
          de: "Weichteil-, Knochen- & Zahnchirurgie, Anästhesie-Steuerung, Ultraschall & klinische Untersuchung am wehrhaften Tier",
          en: "Soft-tissue, orthopedic & dental surgery, anesthesia, ultrasound & hands-on exam of stressed animals",
          tr: "Yumuşak doku, ortopedi ve diş cerrahisi, anestezi yönetimi, ultrason ve stresli hayvanda fiziksel muayene",
        },
        zone: "moat",
        pct: 5,
        tools: ["TPLO / Osteosynthese", "Abdomen-/Herz-Sonografie", "Speziesübergreifende Anatomie"],
        move: {
          de: "Einen schmerzhaften Bauch bei einer ängstlichen Katze ertasten, eine Magendrehung nachts operieren oder ein Kalb entwickeln bleibt pures Können.",
          en: "Palpating an acute feline abdomen, operating on gastric torsion at 2 a.m., or delivering a calf in a barn is pure physical craft.",
          tr: "Korkmuş bir kedide akut batın palpasyonu yapmak, gece yarısı mide dönmesi ameliyatına girmek veya güç doğum yönetmek saf hekimlik sanatıdır.",
        },
      },
      {
        label: {
          de: "Empathische Tierhalter-Führung bei Hochkosten-Entscheidungen, Euthanasie sowie Amtsveterinär-/Seuchenschutz-Hoheit",
          en: "Empathetic pet-owner guidance on financial/ethical care limits, euthanasia & state veterinary authority",
          tr: "Yüksek maliyetli tedavi ve ötanazi kararlarında hasta sahibi iletişimi ile resmi veterinerlik/salgın kontrol yetkisi",
        },
        zone: "moat",
        pct: 6,
        tools: ["Tierkrankenversicherungs-Kommunikation", "Tierschutz-/Tiergesundheitsgesetz", "Ethik & Trauerbegleitung"],
        move: {
          de: "Zwischen medizinischem Optimum, dem Geldbeutel der Familie und dem Wohl des Tieres würdevoll zu vermitteln, ist der Kern des Tierarztberufs.",
          en: "Balancing clinical gold standards, family budgets, and animal welfare with compassion defines trusted veterinary leadership.",
          tr: "Tıbbi ideal, ailenin bütçesi ve hayvan refahı arasında şefkat ve dürüstlükle denge kurmak veteriner hekimliğin özüdür.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Ambient Voice SOAP-Dokumentation & lückenlose GOT-Erfassung",
          en: "Ambient Voice SOAP Charting & Complete GOT Fee Capture",
          tr: "Canlı Sesli SOAP Muayene Kaydı ve Eksiksiz GOT Ücret Yakalama",
        },
        hours: 5,
        impact: {
          de: "Pünktlicher Praxisschluss & +15 % Umsatz",
          en: "On-time clinic close + 15% revenue lift",
          tr: "Zamanında klinik kapanışı ve +%15 gelir artışı",
        },
        tools: ["Vet-Sprach-KI", "GOT-Novelle Leistungsketten"],
        mission: {
          de: "Richte sprachgestützte Behandlungsprotokolle und hinterlegte GOT-Leistungsketten (z. B. Zahn-OP inkl. Dentalröntgen, Leitungsanästhesie, Infusion) sauber ein.",
          en: "Deploy live voice SOAP charting paired with pre-built GOT procedure bundles so consumables, blocks, and monitoring are never underbilled.",
          tr: "Anestezi, görüntüleme ve sarf kalemlerinin faturada unutulmaması için canlı sesli SOAP kaydını hazır GOT işlem paketleriyle eşleştirin.",
        },
        artifact: {
          de: "Praxisstandard Sprach-SOAP & GOT-Ketten",
          en: "Voice SOAP & GOT Bundle Clinic Playbook",
          tr: "Sesli SOAP ve GOT İşlem Paketi Klinik Standardı",
        },
      },
      {
        phase: 1,
        title: {
          de: "KI-gestützte Point-of-Care-Diagnostik (Röntgen + Inhouse-Zytologie)",
          en: "AI-Augmented Point-of-Care Diagnostics (X-Ray + In-House Cytology)",
          tr: "AI Destekli Klinik İçi Hızlı Tanı (Radyografi ve Sitoloji)",
        },
        hours: 6,
        impact: {
          de: "Sofortbefund in 10 Min. beim Termin",
          en: "Same-visit diagnostic answers in 10 min",
          tr: "Muayene sırasında 10 dakikada hızlı tanı sonucu",
        },
        tools: ["SignalPET / Vetscan Imagyst", "Besitzer-Befundbericht"],
        mission: {
          de: "Integriere digitale Ohr-/Haut-/Blut-Zytologie und KI-Röntgenscreening in den 20-Minuten-Termin, inklusive anschaulichem Befundbogen für Tierhalter.",
          en: "Embed digital ear/skin/blood cytology and AI X-ray triage directly into standard appointments with visual owner reports.",
          tr: "Dijital kulak/deri/kan sitolojisini ve AI röntgen taramasını hasta sahibine görsel rapor sunacak şekilde standart muayeneye entegre edin.",
        },
        artifact: {
          de: "Point-of-Care-Diagnostik-Workflow",
          en: "10-Minute In-Clinic Diagnostic SOP",
          tr: "10 Dakikalık Klinik İçi Hızlı Tanı Rehberi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Klinische Spezialisierung mit hoher Marge (Tier-Zahnheilkunde, Chirurgie, Kardiologie, Dermatologie)",
          en: "High-Margin Clinical Focus (Vet Dentistry, Surgery, Cardiology, or Dermatology)",
          tr: "Yüksek Katma Değerli Klinik Uzmanlaşma (Veteriner Diş, Cerrahi, Kardiyoloji, Dermatoloji)",
        },
        hours: 10,
        impact: {
          de: "Fachtierarzt- / Überweiser-Status",
          en: "Builds high-fee referral caseload",
          tr: "Yüksek ücretli sevk (konsültasyon) hasta portföyü",
        },
        tools: ["Fachtierarzt-Weiterbildung / GPCert", "Dentalröntgen / Herzultraschall"],
        mission: {
          de: "Baue ein Spezialgebiet (z. B. professionelle COHAT-Zahnsanierung mit Dentalröntgen) zur festen Tages-OP-Schiene ohne Nachtdienst-Zwang aus.",
          en: "Build a daytime surgical/diagnostic specialty block (e.g., dental COHAT suites with full-mouth X-rays) decoupling pay from night shifts.",
          tr: "Gece nöbeti zorunluluğu olmadan yüksek gelir üreten gündüz odaklı bir uzmanlık hattı (ör. tam ağız röntgenli veteriner diş cerrahisi) kurun.",
        },
        artifact: {
          de: "Spezialsprechstunden- & Überweiser-Konzept",
          en: "Veterinary Specialty Suite & Referral Plan",
          tr: "Veteriner Uzmanlık Polikliniği ve Sevk Planı",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Digitale Triagierung & Tierkrankenversicherungs-Direktabrechnung",
          en: "Digital Emergency Triage & Pet-Insurance Direct Billing",
          tr: "Dijital Acil Triyaj ve Evcil Hayvan Sigortası Doğrudan Provizyon Akışı",
        },
        hours: 5,
        impact: {
          de: "Weniger Preisdiskussionen an der Rezeption",
          en: "Removes cost friction on major care",
          tr: "Büyük tedavilerde ücret tartışmalarını azaltma",
        },
        tools: ["Direktabrechnung Versicherer", "Online-Notfall-Vorabcheck"],
        mission: {
          de: "Führe proaktive Aufklärung zu Tierkrankenversicherungen ab dem Welpen-/Kittenalter sowie digitale Kostenvoranschläge mit Direktabrechnung ein.",
          en: "Implement puppy/kitten insurance onboarding and transparent digital estimates with direct insurer settlement.",
          tr: "Yavru döneminden itibaren evcil hayvan sigortası bilgilendirmesi ve sigortayla doğrudan mahsuplaşan şeffaf dijital maliyet onayı kurun.",
        },
        artifact: {
          de: "Leitfaden Kostentransparenz & Tierversicherung",
          en: "Pet-Insurance & Estimate Communication Guide",
          tr: "Şeffaf Maliyet ve Hayvan Sigortası İletişim Rehberi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Wirtschaftliche Praxisführung nach neuer GOT & TFA-Hebelwirkung",
          en: "Clinic Economics Under Updated GOT & Veterinary Nurse Leverage",
          tr: "Güncel GOT Tarifesi ve Veteriner Teknikeri Verimiyle Klinik Ekonomisi",
        },
        hours: 7,
        impact: {
          de: "Oberarzt- / Klinikleitungs-Kompetenz",
          en: "Senior Clinician / Medical Director tier",
          tr: "Başhekimlik ve Klinik Yöneticiliği yetkinliği",
        },
        tools: ["Umsatz pro Tierarztstunde", "Delegation an fortgebildete TFA"],
        mission: {
          de: "Optimiere den OP- und Sprechstundenplan so, dass jede approbierte Tierarztstunde durch 1,5–2 qualifizierte TFAs vorbereitet und gehebelt wird.",
          en: "Restructure surgery and consult blocks so every licensed vet hour is leveraged by 1.5–2 trained veterinary nurses.",
          tr: "Ameliyat ve muayene akışını her veteriner hekim saatinin 1,5–2 eğitimli tekniker (TFA) tarafından destekleneceği şekilde yeniden kurgulayın.",
        },
        artifact: {
          de: "Klinik-Produktivitäts- & Schichtmodell",
          en: "Vet-to-Nurse Leverage & Shift Model",
          tr: "Hekim-Tekniker Verimlilik ve Vardiya Modeli",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Karriere-Weiche: Eigene Terminpraxis, Klinik-Partner, Amtstierarzt oder Vet-Pharma",
          en: "Career Fork: Modern Own Practice, Clinic Partner, State Vet, or Animal-Health Pharma",
          tr: "Kariyer Seçimi: Modern Randevulu Klinik, Ortaklık, Kamu Veterinerliği veya İlaç Sanayisi",
        },
        hours: 6,
        impact: {
          de: "75k–130k € Zielband ohne Selbstausbeutung",
          en: "€75k–130k sustainable target band",
          tr: "75k–130k € tükenmişlikten uzak sürdürülebilir gelir",
        },
        tools: ["Terminpraxis ohne offenen Notdienst-Kollaps", "A13–A15 Veterinäramt / Vet-Pharma"],
        mission: {
          de: "Vergleiche 3 nachhaltige Karrierewege ab Berufsjahr 4 (spezialisierte Tagespraxis, Oberarzt mit Umsatzbonus oder Wechsel ins Veterinäramt / Tiergesundheits-Industrie).",
          en: "Evaluate 3 sustainable mid-career paths: specialized daytime practice ownership, bonus-backed senior surgeon, or state vet / animal-health industry.",
          tr: "4. meslek yılından itibaren 3 sürdürülebilir yolu karşılaştırın: uzmanlaşmış gündüz kliniği sahipliği, primli kıdemli cerrahlık veya kamu/hayvan sağlığı sanayisi.",
        },
        artifact: {
          de: "Nachhaltiger Veterinär-Karriere- & Finanzplan",
          en: "Sustainable Veterinary Career & Income Plan",
          tr: "Sürdürülebilir Veteriner Kariyer ve Gelir Planı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Fachtierarzt / Oberarzt Chirurgie, Zahnheilkunde oder Bildgebung (Überweisungsklinik)",
          en: "Boarded Specialist / Senior Clinician in Surgery, Dentistry, or Imaging",
          tr: "Cerrahi, Diş Hekimliği veya Görüntüleme Uzman Veteriner Hekimi (Sevk Kliniği)",
        },
        overlap: 88,
        salaryDelta: "+20.000 € – 42.000 € / Jahr",
        riskDrop: "-42% Risiko",
        missing: ["Fachtierarzt / Diplomate / GPCert", "Umsatzbeteiligungs-Vertrag", "Überweiser-Netzwerk"],
        timeframe: { de: "60–90 Tage (Schwerpunkt-Wechsel)", en: "60–90 days (track shift)", tr: "60–90 gün (uzmanlık geçişi)" },
      },
      {
        target: {
          de: "Amtsveterinär/in (A13–A15) oder Medical Manager Tiergesundheit / Pharma (Boehringer, Elanco, Zoetis)",
          en: "Official Public Veterinarian (A13–A15) or Animal-Health Pharma Medical Manager",
          tr: "Kamu/Resmi Veteriner Hekimi (A13–A15) veya Hayvan Sağlığı İlaç Sanayisi Medikal Müdürü",
        },
        overlap: 80,
        salaryDelta: "+18.000 € – 40.000 € / Jahr",
        riskDrop: "-40% Risiko",
        missing: ["Verwaltungs-/Lebensmittelrecht bzw. Pharmacovigilance", "Geregelte 40h-Struktur", "Wissenschaftliche Studienkommunikation"],
        timeframe: { de: "60–90 Tage", en: "60–90 days", tr: "60–90 gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Tierkrankenversicherung",
        level: "Chance",
        title: {
          de: "Stark wachsende Versicherungsquote bei Hunden und Katzen in DACH ermöglicht moderne High-Tech-Diagnostik",
          en: "Rapidly rising DACH pet-insurance penetration unlocks advanced diagnostics and surgical acceptance",
          tr: "DACH bölgesinde hızla artan kedi ve köpek sağlık sigortası oranı ileri görüntüleme ve cerrahi kabulünü kolaylaştırıyor",
        },
        summary: {
          de: "Versicherte Tierhalter entscheiden sich deutlich häufiger für CT/MRT, Zahnsanierung und Spezialchirurgie statt Euthanasie aus Kostennot.",
          en: "Insured pet owners approve CT/MRI, dental surgery, and oncology care at far higher rates.",
          tr: "Sigortalı hasta sahipleri maliyet çaresizliği yerine BT/MR, diş cerrahisi ve ileri tedavileri çok daha yüksek oranda onaylıyor.",
        },
        action: {
          de: "Richte in deiner Praxis mindestens zwei Direktabrechnungs-Schnittstellen mit großen Tierversicherern ein.",
          en: "Set up direct-claim settlement integrations with major DACH pet insurers at your front desk.",
          tr: "Kliniğinizde önde gelen DACH hayvan sigortası şirketleriyle doğrudan provizyon ve fatura entegrasyonu kurun.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Klinik-Ketten & Arbeitszeit",
        level: "Hoch",
        title: {
          de: "Wettbewerb zwischen Klinikgruppen und Inhaberpraxen treibt Einstiegsgehälter (Bundestarif / bpt) und Arbeitszeitmodelle",
          en: "Competition between corporate vet groups and private clinics pushes salaries and 4-day workweeks up",
          tr: "Kurumsal klinik zincirleri ile özel klinikler arasındaki rekabet hekim maaşlarını ve 4 günlük çalışma modellerini yükseltiyor",
        },
        summary: {
          de: "Unbezahlte 60-Stunden-Wochen sind vorbei – junge Tierärztinnen und Tierärzte können klare Notdienst-Zuschläge und Fortbildungsbudgets verhandeln.",
          en: "Unpaid 60-hour weeks are fading fast — associates now command transparent night-duty pay and CE budgets.",
          tr: "Ücretsiz 60 saatlik çalışma dönemleri kapanıyor; hekimler artık şeffaf nöbet ücreti, ciro primi ve eğitim bütçesi talep edebiliyor.",
        },
        action: {
          de: "Verhandle im Arbeitsvertrag neben Grundgehalt eine transparente Umsatzbeteiligung ab dem 2.–3. Berufsjahr.",
          en: "Negotiate a transparent production bonus (18–23% of net veterinary revenue) alongside your base salary.",
          tr: "İş sözleşmenizde sabit maaşın yanında ürettiğiniz net hekimlik cirosuna bağlı şeffaf bir prim modeli müzakere edin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Land- & Nutztiermangel",
        level: "Kritisch",
        title: {
          de: "Akuter Tierärztemangel im ländlichen Raum und im öffentlichen Veterinärdienst löst Förderprogramme der Bundesländer aus",
          en: "Acute shortage of rural livestock and public-health veterinarians triggers German state incentives",
          tr: "Kırsal çiftlik hekimliği ve kamu veterinerliğindeki akut uzman açığı eyalet teşvik programlarını devreye soktu",
        },
        summary: {
          de: "Niederlassungsprämien und Verbeamtung (A13/A14) machen Land- und Amtstierarzt-Karrieren finanziell hochinteressant.",
          en: "Rural startup grants and civil-service tenure (A13/A14) make livestock and state-vet roles financially compelling.",
          tr: "Kırsal klinik açılış hibeleri ve memuriyet güvencesi (A13/A14), çiftlik ve kamu veterinerliğini finansal açıdan çok cazip kılıyor.",
        },
        action: {
          de: "Prüfe aktuelle Niederlassungszuschüsse der Länder oder Quereinstiegs-Stellen im Amtsveterinärdienst.",
          en: "Check state rural-practice grants or fast-track official veterinarian fellowships in your region.",
          tr: "Bölgenizdeki kırsal klinik kuruluş hibelerini veya kamu veterinerliği uzmanlık kadrolarını inceleyin.",
        },
      },
    ],
    faqs: [
      {
        question: "Wie verändert KI den Tierarztberuf im Alltag wirklich?",
        answer: "Sehr positiv: KI ersetzt keine einzige Operation oder Untersuchung am Tier, beendet aber das abendliche Abtippen von Krankenakten und unterstützt bei Röntgen- und Laborbildern als schnelles Sicherheitsnetz.",
      },
      {
        question: "Verdient man in der Tiermedizin dank der neuen GOT inzwischen besser?",
        answer: "Deutlich besser als noch vor wenigen Jahren: Während Assistenzärzte heute meist mit 46.000–55.000 € starten, erreichen erfahrene Kliniker mit Spezialgebiet, eigene Terminpraxen, Amtstierärzte (A13–A15) und Industriemediziner 72.000–120.000+ €.",
      },
      {
        question: "Welche Alternativen gibt es für Tierärzte, die keinen Nacht- und Wochenend-Notdienst mehr leisten wollen?",
        answer: "Reine Termin-Spezialpraxen (z. B. Tierzahnheilkunde, Dermatologie, Physiotherapie/Chiropraktik), das öffentliche Veterinäramt/Lebensmittelüberwachung oder Medical/Regulatory-Rollen in der Tiergesundheitsindustrie.",
      },
    ],
  }),
];
