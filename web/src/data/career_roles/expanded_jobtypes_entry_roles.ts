import { AiCareerRole } from "./types";
import { buildCareerRole } from "./roleBuilder";

export const EXPANDED_JOBTYPES_ENTRY_ROLES: AiCareerRole[] = [
  buildCareerRole({
    slug: "werkstudent-software-data",
    category: "early_career",
    badge: "Werkstudent · Tech",
    title: {
      de: "Werkstudent/in Software, Data & KI (20 Std./Woche)",
      en: "Working Student in Software, Data & AI (20h/Week)",
      tr: "Yazılım, Veri & AI Öğrenci Çalışan – Werkstudent (Haftada 20 Saat)",
    },
    summary: {
      de: "Isolierte Bugfix-Tickets, CSV-Skripte und einfache Unit-Tests erledigt Cursor heute schneller als ein Briefing. Übernahme-Angebote ab 68.000 € sichern sich Werkstudierende, die eigenständig Features, E2E-Tests und KI-Evals in Produktion liefern.",
      en: "Isolated bug tickets, CSV cleanup scripts, and basic unit tests now run faster in Cursor than writing a student handoff. Return offers above €68k go to working students who ship complete features, E2E tests, and AI evals into production.",
      tr: "İzole hata kayıtları, CSV temizleme betikleri ve basit birim testleri artık Cursor ile görev aktarımından daha hızlı çözülüyor. Mezuniyette 68.000 € üzeri kadrolu teklifler; uçtan uca özellik, E2E test ve AI değerlendirme (eval) hatlarını canlıya taşıyan öğrencilere gidiyor.",
    },
    salaryNow: "21.600 €",
    salaryAi: "29.500 €",
    uplift: "+37%",
    shiftBadge: {
      de: "Ticket-Hilfe → Junior-Builder",
      en: "Ticket Helper → Product Shipper",
      tr: "Görev Çırağından Ürün Kurucuya",
    },
    risk: 49,
    tasks: [
      {
        label: {
          de: "Einfache CRUD-Endpunkte, Text-Korrekturen & Boilerplate-Unit-Tests tippen",
          en: "Coding simple CRUD endpoints, copy tweaks & boilerplate unit tests",
          tr: "Basit CRUD uç noktaları, metin düzeltmeleri ve şablon birim testleri yazma",
        },
        zone: "automate",
        pct: 86,
        tools: ["Cursor", "GitHub Copilot", "Vitest"],
        move: {
          de: "Generiere Standard-Code in Minuten und übernimm stattdessen Fehlerfälle, Auth-Prüfungen und saubere PR-Beschreibungen.",
          en: "Generate boilerplate in minutes and spend your hours on edge cases, auth checks, and crisp pull-request reviews.",
          tr: "Standart kodu dakikalar içinde üretin; mesainizi sınır durumlarına, yetki kontrollerine ve temiz PR açıklamalarına ayırın.",
        },
      },
      {
        label: {
          de: "Einmalige CSV-/Excel-Bereinigungen & manuelle Daten-Exporte für Fachabteilungen",
          en: "One-off CSV/Excel cleanups & manual data exports for business teams",
          tr: "İş birimleri için tek seferlik CSV/Excel temizliği ve manuel veri dışa aktarma",
        },
        zone: "automate",
        pct: 82,
        tools: ["DuckDB", "Polars", "Claude Code"],
        move: {
          de: "Baue statt manueller Exporte einen reproduzierbaren SQL-/dbt-Job inklusive Datenqualitäts-Check.",
          en: "Replace ad-hoc manual exports with a reproducible SQL/dbt job and automated schema validation.",
          tr: "Tek seferlik manuel çıktılar yerine şema doğrulamalı, tekrarlanabilir bir SQL/dbt veri hattı kurun.",
        },
      },
      {
        label: {
          de: "Interne KI-Workflows, RAG-Prototypen & Gold-Eval-Sets für das Team aufbauen",
          en: "Building internal AI workflows, RAG prototypes & golden eval sets for the team",
          tr: "Ekip için dahili AI iş akışları, RAG prototipleri ve altın eval veri setleri kurma",
        },
        zone: "augment",
        pct: 34,
        tools: ["Promptfoo", "FastAPI", "Langfuse"],
        move: {
          de: "Senioren fehlt oft die Zeit für saubere Eval-Datasets – wer die Messstrecke baut, wird sofort unverzichtbar.",
          en: "Senior engineers rarely have time to curate eval datasets — building the benchmark harness makes you indispensable.",
          tr: "Kıdemli mühendislerin temiz eval veri seti hazırlamaya vakti olmaz; ölçüm altyapısını kuran öğrenci anında vazgeçilmez olur.",
        },
      },
      {
        label: {
          de: "Deterministische Playwright-E2E-Tests & CI-Qualitäts-Gates pflegen",
          en: "Maintaining deterministic Playwright E2E suites & CI quality gates",
          tr: "Deterministik Playwright uçtan uca test paketlerini ve CI kalite kapılarını yönetme",
        },
        zone: "augment",
        pct: 39,
        tools: ["Playwright", "GitHub Actions", "Docker"],
        move: {
          de: "Flaky Tests kosten Teams Stunden; stabile E2E-Checks für kritische User-Flows fallen jedem Tech Lead positiv auf.",
          en: "Flaky tests drain engineering hours; rock-solid E2E guards on core user flows win instant Tech Lead trust.",
          tr: "Kararsız testler ekibin saatlerini yer; kritik kullanıcı akışlarını sağlam E2E testlerle korumak Tech Lead güvenini anında kazandırır.",
        },
        selected: false,
      },
      {
        label: {
          de: "Abgegrenzte Produkt-Features eigenverantwortlich mit Fachbereich & UX umsetzen",
          en: "Owning scoped product features end-to-end alongside domain experts & UX",
          tr: "Kapsamı belirlenmiş ürün özelliklerini iş birimi ve UX ile uçtan uca sahiplenme",
        },
        zone: "moat",
        pct: 14,
        tools: ["Linear/Jira", "Sentry", "PostHog"],
        move: {
          de: "Verhalte dich an 2,5 Arbeitstagen wie ein Teilzeit-Product-Engineer statt wie eine studentische Aushilfe.",
          en: "Operate on your 2.5 workdays like a part-time Product Engineer rather than a temporary student helper.",
          tr: "Haftalık 2,5 çalışma gününüzde geçici bir yardımcı gibi değil, yarı zamanlı bir Ürün Mühendisi gibi sorumluluk alın.",
        },
      },
      {
        label: {
          de: "Bachelor-/Masterarbeit direkt an ein produktives Engineering-Problem koppeln",
          en: "Tying your Bachelor/Master thesis directly to a live production bottleneck",
          tr: "Lisans/yüksek lisans tezini doğrudan canlıdaki bir mühendislik darboğazına bağlama",
        },
        zone: "moat",
        pct: 10,
        tools: ["Engineering RFC", "Benchmarking", "Übernahme-Pitch"],
        move: {
          de: "Nutze die Abschlussarbeit als bezahlte 6-Monats-Arbeitsprobe für den direkten Einstieg auf Mid-Level-Niveau.",
          en: "Treat your thesis as a paid 6-month audition to step straight into a full-time role above entry-level pay.",
          tr: "Bitirme tezinizi, mezuniyette doğrudan üst kademe maaşla kadroya geçmek için 6 aylık gerçek bir iş sınavı olarak kullanın.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Lokales Repo-Setup, Cursor-Rules & saubere PR-Disziplin",
          en: "Local Repo Mastery, Cursor Rules & Crisp PR Discipline",
          tr: "Yerel Repo Hâkimiyeti, Cursor Kuralları & Temiz PR Disiplini",
        },
        hours: 5,
        impact: {
          de: "0 Review-Reibung",
          en: "Zero review friction",
          tr: "Sıfır inceleme sürtünmesi",
        },
        tools: ["Git", "Cursor Rules", "TypeScript/Python"],
        mission: {
          de: "Liefere in deinen ersten 2 Wochen 3 kleine Pull Requests mit Tests, Screenshots und null Nachbesserungsrunden.",
          en: "Ship 3 small pull requests in your first 2 weeks complete with tests, screenshots, and zero revision rounds.",
          tr: "İlk 2 haftanızda testleri, ekran görüntüleri hazır ve ek düzeltme gerektirmeyen 3 küçük Pull Request teslim edin.",
        },
        artifact: {
          de: "PR-Checkliste & Repo-Kontext-Datei",
          en: "Personal PR Checklist & Repo Context Rules",
          tr: "Kişisel PR Kontrol Listesi & Repo Bağlam Kuralları",
        },
      },
      {
        phase: 1,
        title: {
          de: "Automatisiertes Daten- oder Test-Bottleneck im Team lösen",
          en: "Eliminate One Painful Team Data or Testing Bottleneck",
          tr: "Ekipteki Zahmetli Bir Veri veya Test Darboğazını Çözme",
        },
        hours: 6,
        impact: {
          de: "3 Std./Woche Team-Gewinn",
          en: "3h/week saved for team",
          tr: "Ekibe haftada 3 saat kazanç",
        },
        tools: ["Playwright", "DuckDB", "GitHub Actions"],
        mission: {
          de: "Frage deinen Senior-Buddy nach der lästigsten manuellen Prüfaufgabe und automatisiere sie in der CI-Pipeline.",
          en: "Ask your senior mentor for the team's most annoying manual check and automate it inside the CI pipeline.",
          tr: "Kıdemli mentorunuza ekipteki en can sıkıcı manuel kontrol işini sorun ve bunu CI hattında otomatikleştirin.",
        },
        artifact: {
          de: "Grüner CI-Workflow im Team-Repository",
          en: "Live Green CI Workflow in Team Repo",
          tr: "Ekip Reposunda Çalışan Yeşil CI İş Akışı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "LLM-Eval-Harness für ein internes KI-Feature bauen",
          en: "Build an LLM Eval Harness for an Internal AI Feature",
          tr: "Dahili Bir AI Özelliği İçin LLM Eval Altyapısı Kurma",
        },
        hours: 8,
        impact: {
          de: "Sichtbarkeit beim CTO",
          en: "High CTO visibility",
          tr: "CTO nezdinde yüksek görünürlük",
        },
        tools: ["Promptfoo", "JSON Schema", "Python"],
        mission: {
          de: "Erstelle 30 reale Testfälle mit erwarteten Outputs, damit Prompt- und Modellwechsel automatisch geprüft werden.",
          en: "Curate 30 real test cases with expected outputs so prompt and model swaps are regression-tested automatically.",
          tr: "Komut ve model değişikliklerinin otomatik test edilmesi için beklenen çıktılarıyla 30 gerçek test senaryosu oluşturun.",
        },
        artifact: {
          de: "Automatisiertes Eval-Benchmark-Dashboard",
          en: "Automated Eval Benchmark Report",
          tr: "Otomatik Eval Kıyaslama Raporu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Asynchrone 20h-Kommunikation & Mini-RFC-Ownership",
          en: "Async 20h Communication & Mini-RFC Feature Ownership",
          tr: "Asenkron 20 Saat İletişimi & Mini-RFC Özellik Sahipliği",
        },
        hours: 5,
        impact: {
          de: "Verlässlichkeit wie Vollzeit",
          en: "Full-timer reliability",
          tr: "Tam zamanlı güvenilirliği",
        },
        tools: ["Notion/Confluence", "Slack Updates", "OpenTelemetry"],
        mission: {
          de: "Schreibe vor deinem nächsten größeren Ticket ein 1-seitiges Mini-RFC und poste vor freien Uni-Tagen klare Übergabe-Status.",
          en: "Write a 1-page mini-RFC before your next medium feature and post crisp handoff updates before university days.",
          tr: "Bir sonraki orta ölçekli özelliğinizden önce 1 sayfalık mini-RFC yazın ve ders günlerinizden önce net devir notları paylaşın.",
        },
        artifact: {
          de: "Genehmigtes Mini-RFC & Live-Feature",
          en: "Approved Mini-RFC & Shipped Feature",
          tr: "Onaylanmış Mini-RFC & Canlıya Çıkan Özellik",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Produktions-Monitoring, Kosten-Check & Bug-Triage übernehmen",
          en: "Own Post-Deploy Monitoring, API Cost Checks & Triage",
          tr: "Yayın Sonrası İzleme, API Maliyet Kontrolü & Hata Triyajı",
        },
        hours: 6,
        impact: {
          de: "Echte Produktionsreife",
          en: "True production grit",
          tr: "Gerçek canlı ortam olgunluğu",
        },
        tools: ["Sentry", "Grafana", "Token Logging"],
        mission: {
          de: "Instrumentiere dein gebautes Feature mit Fehlermetriken sowie Latenz-/Kosten-Logging und behebe die ersten Live-Kanten.",
          en: "Instrument your shipped feature with error metrics and latency/cost logging, then resolve the first live edge cases.",
          tr: "Geliştirdiğiniz özelliğe hata metrikleri ile gecikme/maliyet logları ekleyin ve ilk canlı uç senaryoları çözün.",
        },
        artifact: {
          de: "Feature-Health- & Kosten-Übersicht",
          en: "Feature Health & Cost Telemetry Card",
          tr: "Özellik Sağlığı & Maliyet Telemetri Kartı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Abschlussarbeit & Übernahme-Verhandlung (Return Offer)",
          en: "Capstone Thesis Alignment & Return-Offer Negotiation",
          tr: "Bitirme Tezi Kurgusu & Kadrolu Geçiş (Return Offer) Pazarlığı",
        },
        hours: 5,
        impact: {
          de: "68k–78k € Direkteinstieg",
          en: "€68k–78k direct entry",
          tr: "68k–78k € doğrudan başlangıç",
        },
        tools: ["Impact-Dossier", "Tarif-/Marktdaten"],
        mission: {
          de: "Dokumentiere 4 Monate vor Studienende alle gelieferten PRs, eingesparten Stunden und Produktions-Features auf einer Seite.",
          en: "Compile all shipped PRs, team hours saved, and live features onto a 1-page dossier 4 months before graduation.",
          tr: "Mezuniyetten 4 ay önce teslim ettiğiniz tüm PR'ları, kazandırdığınız saatleri ve canlı özellikleri tek sayfada belgeleyin.",
        },
        artifact: {
          de: "1-Seiten Return-Offer Impact-Dossier",
          en: "1-Page Return-Offer Impact Dossier",
          tr: "1 Sayfalık Kadro Geçişi Etki Dosyası",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "AI Product / Full-Stack Engineer (Direkteinstieg)",
          en: "AI Product / Full-Stack Engineer (Full-Time Entry)",
          tr: "AI Ürün / Full-Stack Mühendisi (Tam Zamanlı Geçiş)",
        },
        overlap: 88,
        salaryDelta: "+42.000 € – 50.000 € / Jahr (Vollzeit)",
        riskDrop: "-36% Risiko",
        missing: ["System Design Basics", "Eval CI", "Cloud Deployment"],
        timeframe: {
          de: "Zum Studienabschluss",
          en: "At graduation",
          tr: "Mezuniyet döneminde",
        },
      },
      {
        target: {
          de: "Analytics- & Datenplattform-Engineer (Junior–Mid)",
          en: "Analytics / Data Platform Engineer (Junior–Mid)",
          tr: "Analitik / Veri Platform Mühendisi (Junior–Mid)",
        },
        overlap: 80,
        salaryDelta: "+38.000 € – 46.000 € / Jahr (Vollzeit)",
        riskDrop: "-34% Risiko",
        missing: ["dbt Core", "Data Modeling", "Orchestration (Dagster/Airflow)"],
        timeframe: {
          de: "60 Tage vor Abschluss",
          en: "60 days pre-graduation",
          tr: "Mezuniyetten 60 gün önce",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Junior-Markt",
        level: "Kritisch",
        title: {
          de: "Externe Junior-Stellen schrumpfen – interne Werkstudenten-Übernahmen werden zum Königsweg",
          en: "External junior job postings shrink while internal working-student conversions dominate",
          tr: "Dışarıdan junior ilanları azalırken şirket içi Werkstudent kadro geçişleri ana kapı haline geliyor",
        },
        summary: {
          de: "DACH-Tech-Teams stellen kaum noch unbekannte Absolventen ohne Produktionsnachweis ein, übernehmen aber Top-Werkstudierende direkt.",
          en: "DACH tech teams rarely gamble on untested graduates anymore, preferring to convert proven working students directly.",
          tr: "DACH teknoloji ekipleri artık canlı ürün kanıtı olmayan yeni mezun riskine girmiyor; kendini kanıtlamış öğrenci çalışanları doğrudan kadroya alıyor.",
        },
        action: {
          de: "Kläre im nächsten 1:1 konkret, welche Skills deinem Team für eine Übernahme nach dem Abschluss wichtig sind.",
          en: "Ask in your next 1:1 exactly what milestones would unlock a full-time conversion at graduation.",
          tr: "Bir sonraki bire bir görüşmenizde mezuniyet sonrası kadroya geçiş için hangi somut hedeflerin beklendiğini netleştirin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Stundenlohn",
        level: "Chance",
        title: {
          de: "Werkstudierende mit KI-Eval- und Full-Stack-Skills knacken 24–28 € Stundenlohn",
          en: "Working students with AI eval and full-stack skills reach €24–28/hour",
          tr: "AI eval ve full-stack yetkinliği olan öğrenci çalışanlar saatlik 24–28 € bandını aşıyor",
        },
        summary: {
          de: "Wer im Semester 20 Stunden echten Produktionscode liefert, verhandelt nach 6 Monaten deutlich über dem Standard-Tarif.",
          en: "Students shipping real production code 20h/week negotiate well above standard student rates after 6 months.",
          tr: "Dönem içinde haftada 20 saat gerçek canlı kod üreten öğrenciler 6 ay sonunda standart öğrenci ücretlerinin çok üzerine çıkıyor.",
        },
        action: {
          de: "Sammle Links zu deinen 5 wichtigsten gemergten Pull Requests in einem privaten Leistungs-Log.",
          en: "Save links to your 5 highest-impact merged pull requests in a private brag document.",
          tr: "Birleştirilmiş en etkili 5 Pull Request bağlantınızı kişisel başarı günlüğünüzde toplayın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Qualität",
        level: "Hoch",
        title: {
          de: "Ungeprüfter KI-Code von Studierenden sorgt für strengere PR-Gates in Tech-Teams",
          en: "Unverified AI-generated code from juniors triggers stricter PR review gates",
          tr: "Genç geliştiricilerin doğrulanmamış AI kodları ekiplerde daha sıkı PR inceleme kapılarına yol açıyor",
        },
        summary: {
          de: "Nichts zerstört Vertrauen schneller als ein riesiger KI-PR, den du im Code-Review Zeile für Zeile nicht erklären kannst.",
          en: "Nothing burns senior trust faster than opening a huge AI-generated PR you cannot explain line by line.",
          tr: "Hiçbir şey kıdemli ekip güvenini, satır satır açıklayamadığınız devasa bir AI üretimi PR kadar hızlı yıkamaz.",
        },
        action: {
          de: "Lies jeden selbst eingereichten Diff vor dem Review-Request einmal komplett ohne KI-Hilfe gegen.",
          en: "Read every diff you submit top-to-bottom without AI before requesting a senior review.",
          tr: "İnceleme istemeden önce gönderdiğiniz her kod farkını (diff) AI yardımı olmadan baştan sona kendiniz okuyun.",
        },
      },
    ],
    faqs: [
      {
        question: "Was verdienen Werkstudierende in Software, Data & KI 2026 im DACH-Raum?",
        answer: "Bei 20 Wochenstunden im Semester (und optional mehr in den Semesterferien) liegen Einstiegsgehälter meist bei 18–21 € pro Stunde (ca. 21.600 € aufs Jahr gerechnet). Mit nachweisbarer Full-Stack-, Cloud- oder KI-Praxis sind 24–28 € pro Stunde (rund 26.000–30.000 € p. a.) realistisch.",
      },
      {
        question: "Wie sichere ich mir als Werkstudent/in trotz Junior-Einstellungsstopp die Übernahme?",
        answer: "Vermeide isolierte Hilfsaufgaben: Übernimm Verantwortung für E2E-getestete Features, löse nervige CI-/Daten-Engpässe des Teams und schreibe deine Abschlussarbeit über ein reales Produktionsproblem im selben Fachbereich.",
      },
      {
        question: "Worauf muss ich beim Werkstudentenprivileg (20-Stunden-Regel) achten?",
        answer: "Während der Vorlesungszeit dürfen maximal 20 Stunden pro Woche gearbeitet werden (Ausnahmen gelten für Abend-/Wochenendarbeit in engen Grenzen sowie bis zu 26 Wochen Vollzeit in den Semesterferien), damit die Befreiung in der Arbeitslosen-, Kranken- und Pflegeversicherung erhalten bleibt.",
      },
    ],
  }),

  buildCareerRole({
    slug: "werkstudent-bwl-marketing-finance",
    category: "early_career",
    badge: "Werkstudent · BWL",
    title: {
      de: "Werkstudent/in BWL, Controlling & Marketing",
      en: "Working Student in Business, Controlling & Marketing",
      tr: "İşletme, Controlling & Pazarlama Öğrenci Çalışan (Werkstudent)",
    },
    summary: {
      de: "Wöchentliches Excel-Abtippen, Folien-Formatieren und generische Social-Media-Texte verschwinden als klassische BWL-Studentenjobs. Gefragt sind Werkstudierende, die Power-BI-Pipelines, CRM-Automationen und saubere Kampagnen-/Finanz-Analysen bauen.",
      en: "Weekly Excel copy-pasting, slide formatting, and generic social captions are vanishing as classic business student jobs. Teams eagerly hire students who build Power BI pipelines, CRM automations, and rigorous financial or campaign analytics.",
      tr: "Haftalık Excel kopyala-yapıştır işleri, slayt hizalama ve sıradan sosyal medya metinleri klasik işletme öğrencisi işi olmaktan çıkıyor. Şirketler Power BI veri hatları, CRM otomasyonları ve sağlam finans/kampanya analizleri kuran öğrencileri tercih ediyor.",
    },
    salaryNow: "18.800 €",
    salaryAi: "25.400 €",
    uplift: "+35%",
    shiftBadge: {
      de: "Excel-Tippen → RevOps & BI",
      en: "Spreadsheet Admin → RevOps & BI",
      tr: "Tablo İşçiliğinden RevOps & BI'a",
    },
    risk: 58,
    tasks: [
      {
        label: {
          de: "Wöchentliche CSV-Exporte in Excel zusammenkopieren & Standard-Charts aktualisieren",
          en: "Copy-pasting weekly CSV exports into Excel & refreshing standard charts",
          tr: "Haftalık CSV çıktılarını Excel'de birleştirme ve standart grafikleri güncelleme",
        },
        zone: "automate",
        pct: 89,
        tools: ["Power Query", "Power BI", "Copilot in Excel"],
        move: {
          de: "Ersetze manuelles Montags-Reporting durch einen automatisierten Power-Query-/SQL-Refresh und erkläre lieber die Abweichungen.",
          en: "Replace manual Monday reporting with an automated Power Query/SQL refresh and spend your time explaining variances.",
          tr: "Pazartesi sabahı manuel raporlamayı otomatik bir Power Query/SQL akışıyla değiştirin; zamanınızı sapmaları açıklamaya ayırın.",
        },
      },
      {
        label: {
          de: "Generische LinkedIn-/Blog-Texte vorschreiben & CRM-Kontakte abtippen",
          en: "Drafting generic LinkedIn/blog copy & manually entering CRM contacts",
          tr: "Genel LinkedIn/blog metinleri yazma ve CRM kişilerini elle girme",
        },
        zone: "automate",
        pct: 85,
        tools: ["HubSpot AI", "Clay", "Make/n8n"],
        move: {
          de: "Automatisiere Lead-Anreicherung DSGVO-konform per Workflow und konzentriere dich auf Conversion-Messung.",
          en: "Automate GDPR-safe lead enrichment via workflows and focus your energy on conversion experiments.",
          tr: "Potansiyel müşteri zenginleştirmeyi GDPR uyumlu iş akışlarıyla otomatikleştirin ve dönüşüm deneylerine odaklanın.",
        },
      },
      {
        label: {
          de: "Automatisierte Controlling-Dashboards (Soll-Ist, Deckungsbeitrag, Cash) bauen",
          en: "Building automated controlling dashboards (budget vs. actuals, margin, cash)",
          tr: "Otomatik controlling panelleri (bütçe-gerçekleşen, katkı payı, nakit) kurma",
        },
        zone: "augment",
        pct: 36,
        tools: ["Power BI", "DAX", "SQL"],
        move: {
          de: "Ein BWL-Werkstudent, der sauberes DAX und SQL beherrscht, schlägt im Mittelstand oft externe Berater beim Tempo.",
          en: "A business student fluent in clean DAX and SQL often outpaces external consultants inside German mid-market firms.",
          tr: "Temiz DAX ve SQL bilen bir işletme öğrencisi, DACH KOBİ'lerinde hız açısından dış danışmanları bile geride bırakır.",
        },
      },
      {
        label: {
          de: "Paid-Ads-, Newsletter- & Funnel-Experimente mit klaren CAC-/ROAS-Hypothesen testen",
          en: "Running paid-ads, lifecycle & funnel tests with strict CAC/ROAS hypotheses",
          tr: "Net CAC/ROAS hipotezleriyle reklam, bülten ve dönüşüm hunisi deneyleri yürütme",
        },
        zone: "augment",
        pct: 41,
        tools: ["GA4", "HubSpot", "Looker Studio"],
        move: {
          de: "Nutze KI für 10 Creative-Varianten, aber bewerte knallhart nach Deckungsbeitrag statt Klickrate.",
          en: "Use AI to spin up 10 creative variants, then judge winners strictly on contribution margin rather than clicks.",
          tr: "10 farklı kreatif varyasyonu AI ile üretin ama kazananı tıklama oranına göre değil, net katkı payına göre seçin.",
        },
        selected: false,
      },
      {
        label: {
          de: "Kunden-Interviews führen, Churn-Gründe aufdecken & Preisfeedback strukturieren",
          en: "Conducting customer calls, uncovering churn drivers & structuring pricing insights",
          tr: "Müşteri görüşmeleri yapma, kayıp (churn) nedenlerini ortaya çıkarma ve fiyat geri bildirimlerini yapılandırma",
        },
        zone: "moat",
        pct: 14,
        tools: ["Win/Loss Calls", "Cohort Analysis"],
        move: {
          de: "Echte Gespräche mit abgewanderten oder kaufenden Kunden liefern Erkenntnisse, die in keinem Dashboard stehen.",
          en: "Direct conversations with churned or newly won buyers reveal truths no analytics dashboard can guess.",
          tr: "Ayrılan veya yeni kazanılan müşterilerle yapılan gerçek görüşmeler, hiçbir panelde görünmeyen içgörüler sunar.",
        },
      },
      {
        label: {
          de: "Fachbereichs-Prozesse zwischen Vertrieb, Finance & Einkauf im ERP sauber abstimmen",
          en: "Aligning cross-team workflows across sales, finance & procurement inside ERP",
          tr: "Satış, finans ve satın alma arasındaki departmanlar arası süreçleri ERP içinde uyumlulaştırma",
        },
        zone: "moat",
        pct: 12,
        tools: ["SAP/Datev Schnittstellen", "Prozess-Mapping"],
        move: {
          de: "Wer versteht, wie aus einem HubSpot-Deal eine korrekte SAP-/Datev-Rechnung wird, sichert sich sofort den Berufseinstieg.",
          en: "Understanding how a HubSpot deal turns into a clean SAP/DATEV invoice unlocks immediate full-time job offers.",
          tr: "Bir HubSpot fırsatının hatasız bir SAP/DATEV faturasına nasıl dönüştüğünü bilen öğrenci mezuniyette işini garantiler.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Excel-Hölle durch Power Query & SQL ablösen",
          en: "Replace Manual Excel Drudgery With Power Query & SQL",
          tr: "Manuel Excel Yükünü Power Query & SQL ile Bitirme",
        },
        hours: 6,
        impact: {
          de: "80 % weniger Copy-Paste",
          en: "80% less copy-pasting",
          tr: "%80 daha az kopyala-yapıştır",
        },
        tools: ["Power Query", "SQL", "Excel"],
        mission: {
          de: "Automatisiere einen wiederkehrenden Monats- oder Wochenbericht deiner Abteilung auf Knopfdruck inklusive Plausibilitäts-Summen.",
          en: "Automate one recurring weekly or monthly department report into a one-click refresh with built-in sanity checks.",
          tr: "Departmanınızdaki tekrarlayan bir haftalık veya aylık raporu sağlamlık kontrolleriyle tek tıkla yenilenir hale getirin.",
        },
        artifact: {
          de: "1-Click Controlling-/Marketing-Report",
          en: "One-Click Refreshable Report Template",
          tr: "Tek Tıkla Yenilenen Rapor Şablonu",
        },
      },
      {
        phase: 1,
        title: {
          de: "DSGVO-saubere Workflow-Automation mit n8n / Make",
          en: "GDPR-Safe Workflow Automation With n8n / Make",
          tr: "n8n / Make ile GDPR Uyumlu İş Akışı Otomasyonu",
        },
        hours: 5,
        impact: {
          de: "Saubere CRM-Daten",
          en: "Clean CRM pipeline",
          tr: "Temiz CRM veri hattı",
        },
        tools: ["n8n", "Make", "HubSpot/Pipedrive"],
        mission: {
          de: "Verknüpfe Formular-Eingänge, Dubletten-Prüfung und Slack-/Teams-Benachrichtigung ohne personenbezogene Daten-Lecks.",
          en: "Connect inbound form leads, deduplication, and Slack/Teams alerts without leaking personal customer data.",
          tr: "Form kayıtlarını, mükerrer kontrolünü ve Slack/Teams bildirimlerini kişisel veri sızıntısı olmadan birbirine bağlayın.",
        },
        artifact: {
          de: "Dokumentierter Lead-/Beleg-Workflow",
          en: "Documented Lead/Invoice Automation Flow",
          tr: "Dokümante Edilmiş Lead/Belge Otomasyon Akışı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Deckungsbeitrags- & Unit-Economics-Dashboard in Power BI",
          en: "Contribution Margin & Unit Economics Dashboard in Power BI",
          tr: "Power BI'da Katkı Payı & Birim Ekonomisi Paneli",
        },
        hours: 8,
        impact: {
          de: "CFO-/CMO-Relevanz",
          en: "CFO/CMO visibility",
          tr: "CFO/CMO düzeyinde görünürlük",
        },
        tools: ["Power BI", "DAX", "Star Schema"],
        mission: {
          de: "Baue ein sauberes Datenmodell, das Umsatz, Rabatte, Retouren und Werbekosten auf echter Deckungsbeitragsbasis zeigt.",
          en: "Model revenue, discounts, returns, and ad spend in a clean star schema showing true contribution margin.",
          tr: "Ciro, indirim, iade ve reklam giderlerini gerçek katkı payı bazında gösteren temiz bir yıldız şema modeli kurun.",
        },
        artifact: {
          de: "Interaktives Power-BI-Management-Board",
          en: "Interactive Power BI Executive View",
          tr: "Etkileşimli Power BI Yönetici Paneli",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Strukturierte Abweichungs- & Kohorten-Analyse schreiben",
          en: "Write Decision-Ready Variance & Cohort Memos",
          tr: "Karar Odaklı Sapma & Kohort Analizi Notları Yazma",
        },
        hours: 5,
        impact: {
          de: "Vom Helfer zum Analysten",
          en: "Helper to analyst leap",
          tr: "Yardımcıdan analistliğe geçiş",
        },
        tools: ["Cohort Retention", "Price-Volume-Mix"],
        mission: {
          de: "Liefere zu deinen Zahlen immer 3 klare Ursachen (Preis-, Mengen- oder Mix-Effekt) plus 1 konkreten Handlungsvorschlag.",
          en: "Pair every metric update with 3 clear drivers (price, volume, or mix effect) plus 1 concrete action proposal.",
          tr: "Paylaştığınız her veri güncellemesine 3 net neden (fiyat, hacim veya ürün karması etkisi) ve 1 somut aksiyon önerisi ekleyin.",
        },
        artifact: {
          de: "Monatliches 1-Page Executive Briefing",
          en: "Monthly 1-Page Variance Briefing",
          tr: "Aylık 1 Sayfalık Sapma Özeti",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "ERP-Grundlagen (SAP / DATEV) im echten Belegfluss meistern",
          en: "Master Real Order-to-Cash Flows in SAP / DATEV",
          tr: "SAP / DATEV İçinde Gerçek Siparişten Tahsilata Akışı Öğrenme",
        },
        hours: 7,
        impact: {
          de: "DACH-Praxisvorsprung",
          en: "Huge DACH resume edge",
          tr: "DACH özgeçmişinde büyük fark",
        },
        tools: ["SAP FI/CO", "DATEV", "E-Rechnung"],
        mission: {
          de: "Verfolge 10 echte Geschäftsvorfälle vom Angebot über Kostenstelle bis Buchungssatz und dokumentiere typische Fehlerquellen.",
          en: "Trace 10 real transactions from quote through cost center to ledger posting and document common error traps.",
          tr: "10 gerçek ticari işlemi tekliften maliyet merkezine ve muhasebe kaydına kadar izleyin, tipik hata kaynaklarını belgeleyin.",
        },
        artifact: {
          de: "Order-to-Cash Prozess- & Fehlerkarte",
          en: "Order-to-Cash Process & Error Map",
          tr: "Siparişten Tahsilata Süreç & Hata Haritası",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Übernahme-Business-Case für FP&A, RevOps oder Growth pitchen",
          en: "Pitch Your Full-Time Conversion in FP&A, RevOps or Growth",
          tr: "FP&A, RevOps veya Büyüme Rolüne Kadrolu Geçiş Sunumu",
        },
        hours: 4,
        impact: {
          de: "54k–64k € Einstieg",
          en: "€54k–64k entry offer",
          tr: "54k–64k € başlangıç teklifi",
        },
        tools: ["ROI-Nachweis", "Zielrollen-Pitch"],
        mission: {
          de: "Zeige deiner Führungskraft schwarz auf weiß, welche Reports, Workflows und Euro-Effekte du nach Studienende voll verantworten kannst.",
          en: "Present a quantified summary of the reports, workflows, and revenue/cost levers you can own full-time upon graduation.",
          tr: "Mezuniyet sonrası tam zamanlı üstlenebileceğiniz raporları, otomasyonları ve gelir/maliyet etkisini yöneticinize rakamlarla sunun.",
        },
        artifact: {
          de: "Quantifiziertes Werkstudenten-Impact-Deck",
          en: "Quantified Conversion Pitch One-Pager",
          tr: "Sayısallaştırılmış Kadroya Geçiş Özeti",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Junior FP&A / Business Controller (Vollzeit-Einstieg)",
          en: "Junior FP&A / Business Controller (Full-Time Entry)",
          tr: "Junior FP&A / İşletme Kontrolörü (Tam Zamanlı Başlangıç)",
        },
        overlap: 86,
        salaryDelta: "+34.000 € – 42.000 € / Jahr (Vollzeit)",
        riskDrop: "-35% Risiko",
        missing: ["SQL/DAX", "SAP CO / DATEV", "Rolling Cash Forecast"],
        timeframe: {
          de: "Zum Studienabschluss",
          en: "At graduation",
          tr: "Mezuniyet döneminde",
        },
      },
      {
        target: {
          de: "Revenue-Operations- (RevOps) & Growth-Spezialist/in",
          en: "Revenue Operations (RevOps) & Growth Specialist",
          tr: "Gelir Operasyonları (RevOps) & Büyüme Uzmanı",
        },
        overlap: 82,
        salaryDelta: "+33.000 € – 44.000 € / Jahr (Vollzeit)",
        riskDrop: "-38% Risiko",
        missing: ["CRM Architecture", "n8n/API Workflows", "Attribution Modeling"],
        timeframe: {
          de: "45–60 Tage",
          en: "45–60 days",
          tr: "45–60 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Arbeitsmarkt",
        level: "Kritisch",
        title: {
          de: "Klassische Marketing- & Backoffice-Werkstudentenstellen für reine Text-/Folienpflege brechen ein",
          en: "Routine marketing and back-office student roles focused on copy and slides drop sharply",
          tr: "Yalnızca metin ve slayt düzenlemeye dayalı klasik pazarlama ve ofis öğrenci ilanları sert düşüyor",
        },
        summary: {
          de: "Abteilungen streichen reine Fleiß-Stunden, suchen aber händeringend Studierende mit BI-, CRM- und Daten-Kompetenz.",
          en: "Departments cut manual admin hours while competing fiercely for students with BI, CRM, and data skills.",
          tr: "Departmanlar manuel ofis saatlerini kısarken BI, CRM ve veri yetkinliği olan öğrenciler için birbiriyle yarışıyor.",
        },
        action: {
          de: "Streiche ‚MS Office‘ als Top-Skill im CV und ersetze es durch ein konkretes Power-BI- oder SQL-Arbeitsbeispiel.",
          en: "Drop generic 'MS Office' from the top of your CV and feature a concrete Power BI or SQL work artifact instead.",
          tr: "Özgeçmişinizin tepesindeki genel 'MS Office' ifadesini kaldırıp yerine somut bir Power BI veya SQL proje çıktısı koyun.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "RevOps",
        level: "Chance",
        title: {
          de: "DACH-Mittelstand sucht BWL-Talente, die Vertrieb, CRM und Buchhaltung digital verbinden",
          en: "DACH SMEs hunt business students who connect sales, CRM, and accounting digitally",
          tr: "DACH KOBİ'leri satış, CRM ve muhasebeyi dijital olarak birbirine bağlayan işletme yeteneklerini arıyor",
        },
        summary: {
          de: "Schnittstellen-Kompetenz (RevOps & FinOps) wird höher vergütet als klassisches Generalisten-BWL.",
          en: "Cross-system fluency (RevOps & FinOps) now pays significantly more than generalist business coursework.",
          tr: "Sistemler arası süreç hâkimiyeti (RevOps & FinOps), genel işletme teorisinden çok daha yüksek ücretlendiriliyor.",
        },
        action: {
          de: "Lass dir diese Woche 30 Minuten lang den echten Rechnungs- und CRM-Prozess deiner Firma zeigen.",
          en: "Ask a colleague for a 30-minute walkthrough of your company's real CRM-to-invoice workflow this week.",
          tr: "Bu hafta bir iş arkadaşınızdan şirketin gerçek CRM'den faturaya geçiş sürecini 30 dakikada göstermesini isteyin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Datenschutz",
        level: "Hoch",
        title: {
          de: "Kundendaten in privaten KI-Accounts führen zu sofortigen Abmahnungen bei Werkstudierenden",
          en: "Pasting customer lists into personal AI accounts triggers compliance warnings for students",
          tr: "Müşteri listelerini kişisel AI hesaplarına yapıştırmak öğrenci çalışanlar için ciddi uyum ihlaline yol açıyor",
        },
        summary: {
          de: "Gerade in Controlling, HR und Vertrieb gilt: Nur freigegebene Enterprise-Tools oder anonymisierte Daten nutzen.",
          en: "Especially in finance, HR, and sales, strictly use approved enterprise AI workspaces or anonymized sample rows.",
          tr: "Özellikle controlling, İK ve satışta yalnızca onaylı kurumsal AI araçlarını veya anonimleştirilmiş örnek satırları kullanın.",
        },
        action: {
          de: "Prüfe die interne KI-Richtlinie deines Arbeitgebers, bevor du Excel-Tabellen mit Klarnamen hochlädst.",
          en: "Check your employer's AI policy before uploading any spreadsheet containing real client names.",
          tr: "Gerçek müşteri isimleri içeren herhangi bir tabloyu yüklemeden önce işvereninizin dahili AI yönergesini kontrol edin.",
        },
      },
    ],
    faqs: [
      {
        question: "Welche Skills heben BWL-Werkstudierende 2026 am stärksten vom Durchschnitt ab?",
        answer: "Power Query, SQL, Power BI (inkl. DAX), CRM-Workflow-Automatisierung (z. B. HubSpot/n8n) sowie praktische Kenntnisse in SAP S/4HANA oder DATEV schlagen theoretische Noten im Bewerbungsgespräch deutlich.",
      },
      {
        question: "Wie hoch ist das Gehalt für BWL-Werkstudierende in Deutschland?",
        answer: "Je nach Stadt und Branche (Mittelstand vs. Konzern/Beratung/Finanzen) liegen Werkstudierende meist zwischen 16 € und 22 € pro Stunde – hochgerechnet auf 20 Wochenstunden etwa 17.500 € bis 25.500 € brutto im Jahr.",
      },
      {
        question: "Controlling oder Marketing als Werkstudent – was ist zukunftssicherer?",
        answer: "Reines Content-Marketing hat ein hohes Automatisierungsrisiko. Controlling/FP&A sowie datengetriebenes Revenue Operations (RevOps) bieten die höchsten Übernahmequoten und stärksten Einstiegsgehälter.",
      },
    ],
  }),

  buildCareerRole({
    slug: "praktikant-consulting-strategy",
    category: "early_career",
    badge: "Praktikum · Beratung",
    title: {
      de: "Praktikant/in Management Consulting & M&A",
      en: "Management Consulting & M&A Intern (Visiting Associate)",
      tr: "Yönetim Danışmanlığı & M&A Stajyeri (Visiting Associate)",
    },
    summary: {
      de: "Wettbewerber-Profile, Pressearchive und Public-Comps-Tabellen liefern KI-Research-Tools heute in Minuten. Visiting Associates in München, Frankfurt und Zürich sichern ihr Return-Offer durch harte Modell-Plausibilität, Experten-Interviews und präzise Storylines.",
      en: "Competitor profiles, press scans, and public comps tables now generate in minutes via AI research stacks. Visiting Associates in Munich, Frankfurt, and Zurich win return offers through bulletproof models, primary expert calls, and crisp storylines.",
      tr: "Rakip profilleri, basın taramaları ve çarpan tabloları AI araştırma araçlarıyla dakikalar içinde üretiliyor. Münih, Frankfurt ve Zürih'te tam zamanlı teklif (Return Offer) kazanmanın yolu hatasız finansal modeller, birincil uzman mülakatları ve keskin hikâye kurgusundan geçiyor.",
    },
    salaryNow: "28.800 €",
    salaryAi: "38.400 €",
    uplift: "+33%",
    shiftBadge: {
      de: "Slide-Support → Deal-Hypothese",
      en: "Deck Support → Hypothesis Owner",
      tr: "Slayt Desteğinden Hipotez Sahipliğine",
    },
    risk: 52,
    tasks: [
      {
        label: {
          de: "Wettbewerber-Steckbriefe, Marktgrößen-Quellen & Longlists zusammentragen",
          en: "Compiling competitor one-pagers, market-sizing sources & target longlists",
          tr: "Rakip tanıtım kartları, pazar büyüklüğü kaynakları ve hedef uzun listeleri toplama",
        },
        zone: "automate",
        pct: 87,
        tools: ["Hebbia", "Perplexity Pro", "CapitalIQ"],
        move: {
          de: "Nutze Deep-Research für den Erstaufschlag, aber verifiziere jede Zahl direkt im Geschäftsbericht oder Bundesanzeiger.",
          en: "Use deep-research AI for the first pass, then verify every single figure directly inside primary filings or Bundesanzeiger.",
          tr: "İlk tarama için derin araştırma AI araçlarını kullanın ama her rakamı doğrudan faaliyet raporu veya resmi sicilden doğrulayın.",
        },
      },
      {
        label: {
          de: "Folien-Layouts formatieren, Logos ausrichten & Meeting-Notizen zusammenfassen",
          en: "Formatting slide layouts, aligning logos & summarizing call notes",
          tr: "Slayt düzeni hizalama, logo yerleştirme ve toplantı notlarını özetleme",
        },
        zone: "automate",
        pct: 83,
        tools: ["Think-Cell", "PowerPoint Copilot", "Enterprise Transcribers"],
        move: {
          de: "Spare dir nächtliches Boxen-Schieben – investiere die gewonnene Stunde in knackige Action-Titles mit klarer Aussage.",
          en: "Cut late-night box-aligning and invest that saved hour into sharp action titles backed by hard evidence.",
          tr: "Gece yarısı kutu hizalamayı bırakın; kazandığınız saati kanıta dayalı net aksiyon başlıkları (Action Title) yazmaya ayırın.",
        },
      },
      {
        label: {
          de: "Dynamische Markt-, Treiber- & 3-Statement-/LBO-Teilmodelle in Excel/Python bauen",
          en: "Building dynamic market-driver & 3-statement/LBO modules in Excel and Python",
          tr: "Excel ve Python ile dinamik pazar sürücüleri ve 3 tablolu/LBO alt modelleri kurma",
        },
        zone: "augment",
        pct: 38,
        tools: ["Excel Shortcuts", "Python/Pandas", "Alteryx"],
        move: {
          de: "Projektleiter testen Praktikanten sofort auf saubere Formeln ohne Hardcodes – null Rechenfehler schlagen jede Grafik.",
          en: "Engagement managers test interns immediately on zero-hardcode formula hygiene — error-free math beats pretty slides.",
          tr: "Proje yöneticileri stajyerleri ilk olarak sabit sayı içermeyen temiz formül disipliniyle sınar; sıfır işlem hatası süslü slaytlardan üstündür.",
        },
      },
      {
        label: {
          de: "Datenraum-Dokumente (VDR) & Kunden-Rohdaten auf Anomalien durchkämmen",
          en: "Combing virtual data rooms (VDR) & raw client exports for hidden anomalies",
          tr: "Sanal veri odası (VDR) belgelerini ve ham müşteri verilerini anomaliler için tarama",
        },
        zone: "augment",
        pct: 42,
        tools: ["Datasite AI", "DuckDB", "Cohort Scripts"],
        move: {
          de: "Finde in 500.000 Transaktionszeilen das echte Klumpen- oder Churn-Risiko, das in der Management-Präsentation fehlt.",
          en: "Spot the customer concentration or churn cliff buried in 500k transaction rows that the pitchbook glossed over.",
          tr: "Yönetim sunumunda gizlenen müşteri yoğunlaşması veya kayıp (churn) riskini 500 bin işlem satırı içinden çıkarın.",
        },
        selected: false,
      },
      {
        label: {
          de: "Experten- & Kunden-Interviews strukturiert führen und kritisch gegenprüfen",
          en: "Leading structured expert & customer calls and triangulating conflicting claims",
          tr: "Yapılandırılmış uzman ve müşteri mülakatları yürütme ve çelişkili iddiaları çapraz doğrulama",
        },
        zone: "moat",
        pct: 14,
        tools: ["Expert Networks", "Issue Trees", "Triangulation"],
        move: {
          de: "Primär-Insights aus 8 echten Branchen-Telefonaten sind im Commercial-Due-Diligence-Projekt durch kein LLM ersetzbar.",
          en: "Primary insights from 8 sharp industry calls cannot be synthesized by any LLM without real-world questioning.",
          tr: "8 gerçek sektör görüşmesinden çıkan birincil içgörüler, doğru soruları soran insan olmadan hiçbir LLM tarafından üretilemez.",
        },
      },
      {
        label: {
          de: "Eigenes Workstream-Modul vor Projektleiter, Partner oder Klienten vertreten",
          en: "Owning and defending a complete workstream module in front of partners or clients",
          tr: "Tam bir iş paketi (workstream) modülünü şirket ortağı veya müşteri önünde savunma",
        },
        zone: "moat",
        pct: 9,
        tools: ["Pyramid Principle", "Partner Check-ins"],
        move: {
          de: "Übernahme-Entscheidungen fallen, wenn du unter kritischen Partner-Nachfragen ruhig und zahlenfest bleibst.",
          en: "Return offers are sealed when you stay calm, structured, and numbers-ready under tough partner pushback.",
          tr: "Tam zamanlı teklif kararı, ortakların sert soruları karşısında sakin, yapılandırılmış ve rakamlara hâkim kaldığınız anda verilir.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "MECE Issue-Trees & Halluzinations-freies Quell-Auditing",
          en: "MECE Issue Trees & Zero-Hallucination Source Auditing",
          tr: "MECE Problem Ağaçları & Halüsinasyonsuz Kaynak Denetimi",
        },
        hours: 6,
        impact: {
          de: "100 % Zahlen-Vertrauen",
          en: "100% partner trust in numbers",
          tr: "Rakamlarda %100 ortak güveni",
        },
        tools: ["Bundesanzeiger", "Statista/Destatis", "Footnote Log"],
        mission: {
          de: "Baue einen 3-stufigen Hypothesenbaum für einen DACH-Nischenmarkt und belege jede Zahl mit überprüfbarer Primärquelle.",
          en: "Build a 3-layer hypothesis tree for a DACH niche market and back every metric with an auditable primary filing.",
          tr: "Bir DACH niş pazarı için 3 katmanlı hipotez ağacı kurun ve her veriyi denetlenebilir birincil kaynakla kanıtlayın.",
        },
        artifact: {
          de: "Auditierbares Market-Sizing-Paket",
          en: "Audit-Proof Market-Sizing Pack",
          tr: "Denetime Hazır Pazar Büyüklüğü Dosyası",
        },
      },
      {
        phase: 1,
        title: {
          de: "Mausfreies Financial Modeling & dynamische Sensitivitäten",
          en: "Mouse-Free Financial Modeling & Dynamic Sensitivities",
          tr: "Faresiz Finansal Modelleme & Dinamik Duyarlılık Tabloları",
        },
        hours: 8,
        impact: {
          de: "2x Modellier-Tempo",
          en: "2x modeling speed",
          tr: "2 kat modelleme hızı",
        },
        tools: ["Excel", "INDEX/XMATCH", "Balance-Check"],
        mission: {
          de: "Erstelle ein fehlerfreies Treiber- und Cashflow-Modell mit automatischer Fehler-Flagge und 3 Szenario-Schaltern.",
          en: "Build a clean driver and cashflow model featuring automated balance/error flags and a 3-case scenario switch.",
          tr: "Otomatik denge/hata bayrakları ve 3 senaryolu anahtar içeren hatasız bir sürücü ve nakit akışı modeli kurun.",
        },
        artifact: {
          de: "Zero-Hardcode Treiber-Modell",
          en: "Zero-Hardcode Driver Model Template",
          tr: "Sabit Sayısız (Zero-Hardcode) Sürücü Modeli",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Große Rohdaten-Exporte mit Python/DuckDB in 15 Minuten knacken",
          en: "Crunch Million-Row Client Exports in 15 Minutes With Python/DuckDB",
          tr: "Milyon Satırlık Müşteri Verilerini Python/DuckDB ile 15 Dakikada Çözme",
        },
        hours: 7,
        impact: {
          de: "Superkraft im Case-Team",
          en: "Case-team superpower",
          tr: "Proje ekibinde süper güç",
        },
        tools: ["Python", "DuckDB", "Think-Cell Export"],
        mission: {
          de: "Analysiere einen großen ERP-Transaktionsdatensatz nach Preis-Mengen-Mix und Kundenabwanderung ohne Excel-Absturz.",
          en: "Run a price-volume-mix and customer-churn cut on a massive transaction dataset that would crash standard Excel.",
          tr: "Standart Excel'i kilitleyecek büyüklükte bir işlem veri setinde fiyat-hacim-karma ve müşteri kaybı analizi çalıştırın.",
        },
        artifact: {
          de: "Reproduzierbares CDD-Analyse-Skript",
          en: "Reusable CDD Cohort & PVM Script",
          tr: "Yeniden Kullanılabilir CDD Kohort & PVM Betiği",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Experten-Call-Leitfaden & Primärrecherche-Synthese",
          en: "Expert Interview Guide & Primary Research Synthesis",
          tr: "Uzman Mülakat Rehberi & Birincil Araştırma Sentezi",
        },
        hours: 5,
        impact: {
          de: "Echte Deal-Insights",
          en: "Proprietary deal insights",
          tr: "Özgün işlem içgörüleri",
        },
        tools: ["Interview Matrix", "Compliance Rules"],
        mission: {
          de: "Entwirf 12 offene, nicht-suggestive Interviewfragen für Einkäufer/Wettbewerber und verdichte 5 Gespräche auf 1 Entscheidungs-Slide.",
          en: "Draft 12 non-leading interview questions for buyers and competitors, then synthesize 5 calls onto 1 decision slide.",
          tr: "Satın almacılar ve rakipler için yönlendirmesiz 12 mülakat sorusu hazırlayın ve 5 görüşmeyi tek karar slaytında sentezleyin.",
        },
        artifact: {
          de: "CDD-Experten-Synthese-Slide",
          en: "CDD Expert Triangulation Slide",
          tr: "CDD Uzman Çapraz Doğrulama Slaytı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Pyramiden-Prinzip & Partner-taugliche Storyline-Ghostdecks",
          en: "Pyramid Principle & Partner-Ready Ghost Decks",
          tr: "Piramit İlkesi & Ortak Onayına Hazır Hayalet Sunumlar (Ghost Deck)",
        },
        hours: 6,
        impact: {
          de: "Associate-Reife",
          en: "Associate-level polish",
          tr: "Associate düzeyi olgunluk",
        },
        tools: ["Minto Pyramid", "Think-Cell"],
        mission: {
          de: "Baue ein 8-Folien-Ghostdeck, dessen Action-Titles allein gelesen eine lückenlose Investitions- oder Strategie-Empfehlung ergeben.",
          en: "Draft an 8-slide ghost deck whose action titles alone read as a complete, airtight strategy or investment recommendation.",
          tr: "Yalnızca üst aksiyon başlıkları okunduğunda bile eksiksiz bir strateji veya yatırım önerisi sunan 8 slaytlık taslak hazırlayın.",
        },
        artifact: {
          de: "8-Slide Executive Ghostdeck",
          en: "8-Slide Executive Ghost Deck",
          tr: "8 Slaytlık Yönetici Karar Taslağı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Mid-Internship-Feedback & Return-Offer-Conversion steuern",
          en: "Steer Mid-Internship Feedback Into a Signed Return Offer",
          tr: "Ara Değerlendirmeyi İmzalı Tam Zamanlı Teklife Dönüştürme",
        },
        hours: 4,
        impact: {
          de: "80k–115k € Einstiegs-Offer",
          en: "€80k–115k return offer",
          tr: "80k–115k € tam zamanlı teklif",
        },
        tools: ["Feedback-Matrix", "Case Prep"],
        mission: {
          de: "Hole in Woche 4 aktiv strukturiertes Feedback vom Projektleiter ein und zeige bis Woche 8 messbaren Fortschritt in genau diesen Punkten.",
          en: "Request structured manager feedback in week 4 and demonstrate unmistakable progress on every item by week 8.",
          tr: "4. haftada proje yöneticisinden yapılandırılmış geri bildirim isteyin ve 8. haftaya kadar her maddede net ilerleme gösterin.",
        },
        artifact: {
          de: "Praktikums-Scorecard & Case-Log",
          en: "Visiting Associate Impact Scorecard",
          tr: "Visiting Associate Etki Karnesi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Associate / Consultant Strategy & Management Consulting",
          en: "Associate / Consultant in Strategy Consulting",
          tr: "Strateji Danışmanlığı Associate / Danışman (Tam Zamanlı)",
        },
        overlap: 92,
        salaryDelta: "+52.000 € – 76.000 € / Jahr (Vollzeit)",
        riskDrop: "-32% Risiko",
        missing: ["Client Workstream Ownership", "Python Data Cuts", "AI Transformation Cases"],
        timeframe: {
          de: "Nach 10–12 Wochen Praktikum",
          en: "After 10–12 week internship",
          tr: "10–12 haftalık staj sonunda",
        },
      },
      {
        target: {
          de: "M&A-, Private-Equity- & Corporate-Development-Analyst/in",
          en: "M&A / Private Equity / Corporate Development Analyst",
          tr: "M&A / Private Equity / Kurumsal Gelişim Analisti",
        },
        overlap: 84,
        salaryDelta: "+58.000 € – 85.000 € / Jahr (Vollzeit)",
        riskDrop: "-35% Risiko",
        missing: ["LBO & Merger Modeling", "Accounting Bridges (QoE)", "SPA Mechanics"],
        timeframe: {
          de: "1 weiteres Deal-Praktikum (3 Monate)",
          en: "1 follow-on deal internship (3 mo)",
          tr: "1 ek M&A stajı (3 ay)",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Case-Alltag",
        level: "Kritisch",
        title: {
          de: "Beratungen setzen ab Tag 1 KI-Research voraus – Praktikanten starten direkt mit Hypothesen-Tests",
          en: "Consultancies expect day-1 AI research fluency — interns jump straight to hypothesis testing",
          tr: "Danışmanlık şirketleri ilk günden AI araştırma hızı bekliyor — stajyerler doğrudan hipotez testinden başlıyor",
        },
        summary: {
          de: "Wofür früher 3 Tage Google-Recherche eingeplant waren, erwartet der Projektleiter heute vor dem Mittagessen eine geprüfte Kurzsynthese.",
          en: "Work that once took 3 days of manual desk research is now expected before lunch as a verified synthesis.",
          tr: "Eskiden 3 günlük masa başı araştırma ayrılan işler için artık öğleden önce doğrulanmış kısa sentez bekleniyor.",
        },
        action: {
          de: "Gewöhne dir an, jede KI-generierte Marktzahl sofort mit Originaldokument und Seitenzahl zu verlinken.",
          en: "Build the reflex to link every AI-surfaced market stat directly to its primary report and page number.",
          tr: "AI ile bulunan her pazar verisini anında orijinal rapora ve sayfa numarasına bağlama alışkanlığı edinin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Recruiting",
        level: "Chance",
        title: {
          de: "Python- und DuckDB-Skills verschaffen BWL-Praktikanten in CDD- & Pricing-Projekten Sonderstatus",
          en: "Python and DuckDB fluency gives business interns standout status on CDD and pricing cases",
          tr: "Python ve DuckDB becerisi, işletme stajyerlerine CDD ve fiyatlandırma projelerinde ayrıcalıklı konum sağlıyor",
        },
        summary: {
          de: "Wer Kundendaten-Rohfiles ohne Warten aufs Data-Team selbst auswertet, bekommt sofort die spannendsten Module.",
          en: "Interns who crunch raw client files without waiting on central data teams win the highest-visibility modules.",
          tr: "Merkezi veri ekibini beklemeden ham müşteri dosyalarını analiz edebilen stajyerler en görünür modülleri alıyor.",
        },
        action: {
          de: "Übe einen kompletten Preis-Mengen-Mix-Cut in Python oder DuckDB an einem Beispiel-Transaktionsfile.",
          en: "Practice a full price-volume-mix analysis in Python or DuckDB on a sample retail transaction dataset.",
          tr: "Örnek bir perakende işlem veri setinde Python veya DuckDB ile tam bir fiyat-hacim-karma analizi çalışın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Vertraulichkeit",
        level: "Hoch",
        title: {
          de: "Strikte Clean-Room-Regeln bei M&A-Mandaten: Null Toleranz für externe KI-Tools",
          en: "Strict clean-room rules on M&A mandates mean zero tolerance for unapproved external AI tools",
          tr: "M&A projelerinde sıkı temiz oda (clean-room) kuralları: onaysız harici AI araçlarına sıfır tolerans",
        },
        summary: {
          de: "Ein einziger Upload vertraulicher Datenraum-Auszüge in ein privates Tool kostet sofort Praktikum und Return-Offer.",
          en: "Uploading a single confidential VDR excerpt into a personal AI tool instantly ends both internship and return offer.",
          tr: "Gizli veri odası (VDR) belgelerinden tek bir kesiti bile kişisel AI aracına yüklemek stajı ve teklifi anında bitirir.",
        },
        action: {
          de: "Nutze ausschließlich die vom Case-Team freigegebene Enterprise-Sandbox mit Mandats-Trennung.",
          en: "Use strictly the firm's approved, tenant-isolated enterprise AI sandbox cleared for your specific case code.",
          tr: "Yalnızca proje kodunuz için onaylanmış, müşteri izolasyonlu kurumsal AI ortamını kullanın.",
        },
      },
    ],
    faqs: [
      {
        question: "Was verdienen Praktikant/innen im Management Consulting & M&A 2026?",
        answer: "Tier-1/Tier-2-Strategieberatungen, Investmentbanken und führende M&A-Boutiquen in Frankfurt, München oder Düsseldorf zahlen meist 2.200 € bis 3.500 € brutto pro Monat (hochgerechnet ca. 26.400 € bis 42.000 € p. a.), in Zürich deutlich darüber.",
      },
      {
        question: "Nehmen Beratungen und Banken wegen KI weniger Praktikanten auf?",
        answer: "Die Praktikumsplätze bleiben das wichtigste Recruiting-Nadelöhr für Festeinstellungen (oft >70 % der Einstiegsstellen laufen über Return-Offers), allerdings ist die Messlatte bei analytischer Tiefe, Tempo und Datenkompetenz spürbar gestiegen.",
      },
      {
        question: "Brauche ich ein Pflichtpraktikum oder geht auch ein freiwilliges Gap-Year-Praktikum?",
        answer: "Im DACH-Raum sind 10–12-wöchige Praktika zwischen Bachelor und Master (Gap Year) im Consulting und M&A absolut üblich; ab 3 Monaten greift bei freiwilligen Praktika mindestens der gesetzliche Mindestlohn, Top-Häuser zahlen ohnehin feste Visiting-Associate-Sätze.",
      },
    ],
  }),

  buildCareerRole({
    slug: "praktikant-engineering-industrie",
    category: "early_career",
    badge: "Praktikum · Industrie",
    title: {
      de: "Pflichtpraktikant/in & Bachelorand/in Engineering (IG Metall)",
      en: "Engineering Intern & Thesis Student in Industry (IG Metall)",
      tr: "Sanayi & Mühendislik Zorunlu Stajyeri / Tez Öğrencisi (IG Metall)",
    },
    summary: {
      de: "Manuelle Messdaten-Tabellen, Normen-Zusammenfassungen und einfache Zeichnungsänderungen laufen im Entwicklungszentrum heute automatisiert. Wer im Industriebetrieb echte Prüfstands-, SPS- oder Fertigungspraxis mit Python-Datenanalyse verbindet, umgeht externe Einstellungsstopps.",
      en: "Manual test-bench spreadsheets, norm summaries, and routine drawing updates now automate across R&D centers. Engineering interns who combine hands-on test rigs, PLC/shopfloor reality, and Python data pipelines bypass external hiring freezes.",
      tr: "Manuel test düzeneği tabloları, standart özetleri ve basit teknik resim revizyonları Ar-Ge merkezlerinde otomatikleşiyor. Fiziksel test düzeneği, PLC/üretim sahası pratiği ve Python veri analizini birleştiren mühendislik stajyerleri dış işe alım kısıtlarını aşıyor.",
    },
    salaryNow: "20.400 €",
    salaryAi: "27.600 €",
    uplift: "+35%",
    shiftBadge: {
      de: "Messprotokoll → Prüfstands-Code",
      en: "Test Logs → Automated Rig Analytics",
      tr: "Ölçüm Kaydından Akıllı Test Analizine",
    },
    risk: 36,
    tasks: [
      {
        label: {
          de: "Prüfstands-CSV-Dateien manuell in Excel kopieren & Standard-Diagramme erstellen",
          en: "Manually copying test-bench CSV logs into Excel & plotting standard charts",
          tr: "Test düzeneği CSV kayıtlarını elle Excel'e kopyalama ve standart grafik çizme",
        },
        zone: "automate",
        pct: 85,
        tools: ["Python", "Pandas/Polars", "Jupyter"],
        move: {
          de: "Schreibe ein automatisches Auswerte-Skript für Roh-Sensordaten und gewinne Stunden für die physikalische Ursachenanalyse.",
          en: "Write an automated parser for raw sensor logs and invest your saved hours into physical root-cause analysis.",
          tr: "Ham sensör kayıtları için otomatik bir analiz betiği yazın; kazandığınız saatleri fiziksel kök neden analizine ayırın.",
        },
      },
      {
        label: {
          de: "Literatur-/Normen-Exzerpte erstellen & Versuchsberichte vorformulieren",
          en: "Summarizing technical standards/literature & drafting routine test reports",
          tr: "Teknik standart/literatür özetleri çıkarma ve rutin deney raporlarını taslaklama",
        },
        zone: "automate",
        pct: 78,
        tools: ["Local RAG", "LaTeX/Word Templates"],
        move: {
          de: "Nutze interne KI zum Durchsuchen alter Versuchsberichte, prüfe Grenzwerte aber immer direkt in der DIN-/ISO-Originalnorm.",
          en: "Use internal search AI across legacy test reports, while verifying every tolerance directly in the official DIN/ISO standard.",
          tr: "Eski deney raporlarını taramak için dahili AI kullanın ama her sınır değeri doğrudan orijinal DIN/ISO standardından doğrulayın.",
        },
      },
      {
        label: {
          de: "Simulations-, FEM- oder Regler-Varianten per Python/MATLAB-Skript automatisiert fahren",
          en: "Automating simulation, FEA, or control-loop parameter sweeps via Python/MATLAB",
          tr: "Python/MATLAB betikleriyle simülasyon, FEM veya kontrolcü parametre taramalarını otomatikleştirme",
        },
        zone: "augment",
        pct: 33,
        tools: ["MATLAB/Simulink", "Python", "Ansys Scripting"],
        move: {
          de: "Verbinde physikalisches Domänenwissen mit Parameter-Sweeps und gleiche Simulationsergebnisse hart am realen Bauteil ab.",
          en: "Combine physics fundamentals with scripted parameter sweeps and validate simulation outputs strictly against real hardware.",
          tr: "Fizik temellerini betikli parametre taramalarıyla birleştirin ve simülasyon çıktılarını gerçek donanım üzerinde doğrulayın.",
        },
      },
      {
        label: {
          de: "Shopfloor-Taktzeiten, Ausschussquoten (OEE) & Rüstprozesse mit Kameras/Sensoren analysieren",
          en: "Analyzing shopfloor cycle times, scrap rates (OEE) & changeover bottlenecks with sensor data",
          tr: "Üretim sahası çevrim sürelerini, fire oranlarını (OEE) ve kalıp değişim darboğazlarını sensör verisiyle analiz etme",
        },
        zone: "augment",
        pct: 31,
        tools: ["OPC UA", "Python", "Six Sigma / 8D"],
        move: {
          de: "Wer in der Werkhalle gemeinsam mit Anlagenführern echte Ausschusskosten senkt, wird vom Werkleiter sofort vorgemerkt.",
          en: "Interns who cut real scrap costs on the shopfloor alongside machine operators get flagged directly by plant leadership.",
          tr: "Üretim sahasında operatörlerle birlikte gerçek fire maliyetini düşüren stajyerler fabrika yönetiminin doğrudan dikkatini çeker.",
        },
        selected: false,
      },
      {
        label: {
          de: "Reale Prüfstands-Aufbauten, Messtechnik-Verkabelung & Hardware-Debugging im Labor",
          en: "Physical test-rig setup, sensor wiring, calibration & live hardware debugging in the lab",
          tr: "Laboratuvarda fiziksel test düzeneği kurulumu, sensör kablolama, kalibrasyon ve donanım hata ayıklama",
        },
        zone: "moat",
        pct: 9,
        tools: ["Oszilloskop", "CAN-Bus/DAQ", "Prüfstand"],
        move: {
          de: "EMV-Störungen, falsch kalibrierte Drucksensoren oder thermische Drift im Labor löst kein Sprachmodell aus der Ferne.",
          en: "EMI noise, miscalibrated pressure sensors, and thermal drift on a hardware rig can never be debugged by a remote LLM.",
          tr: "Elektromanyetik parazit, yanlış kalibre edilmiş basınç sensörü veya ısıl kayma uzaktan hiçbir dil modeliyle çözülemez.",
        },
      },
      {
        label: {
          de: "Bachelor-/Masterthesis mit Patentpotenzial oder direkter Serien-Kostensenkung im Werk",
          en: "Delivering a Bachelor/Master thesis with patent potential or measurable unit-cost savings",
          tr: "Patent potansiyeli veya seri üretimde ölçülebilir birim maliyet düşüşü sağlayan bitirme tezi yürütme",
        },
        zone: "moat",
        pct: 11,
        tools: ["Erfindungsmeldung", "Design-to-Cost", "Werks-Netzwerk"],
        move: {
          de: "Eine Abschlussarbeit, die 0,40 € pro Bauteil spart oder Ausschuss halbiert, öffnet trotz Einstellungsbremse den Talent-Pool.",
          en: "A thesis that trims €0.40 per unit or halves line scrap unlocks internal talent pools even during external hiring freezes.",
          tr: "Parça başı 0,40 € tasarruf sağlayan veya hat firesini yarıya indiren bir tez, işe alım kısıtlarında bile iç yetenek havuzunu açar.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Automatische Messdaten-Pipeline in Python statt Excel-Handarbeit",
          en: "Automated Sensor Log Pipeline in Python Instead of Manual Excel",
          tr: "Manuel Excel Yerine Python ile Otomatik Sensör Veri Hattı",
        },
        hours: 6,
        impact: {
          de: "10x schnellere Auswertung",
          en: "10x faster test evaluation",
          tr: "10 kat hızlı deney analizi",
        },
        tools: ["Python", "Polars/Pandas", "Plotly"],
        mission: {
          de: "Baue ein Skript, das rohe Prüfstands-Logs (TDMS, CSV, MDF4) automatisch einliest, Ausreißer markiert und Norm-Plots exportiert.",
          en: "Write a script that ingests raw test-bench logs (TDMS, CSV, MDF4), flags sensor outliers, and exports report-ready plots.",
          tr: "Ham test kayıtlarını (TDMS, CSV, MDF4) otomatik okuyan, aykırı değerleri işaretleyen ve rapora hazır grafik üreten bir betik yazın.",
        },
        artifact: {
          de: "Wiederverwendbares Prüfstands-Auswertetool",
          en: "Reusable Test-Bench Evaluation Repo",
          tr: "Yeniden Kullanılabilir Test Düzeneği Analiz Aracı",
        },
      },
      {
        phase: 1,
        title: {
          de: "Sicherheitsunterweisung, Messtechnik & Shopfloor-Präsenz meistern",
          en: "Master Lab Safety, DAQ Calibration & Shopfloor Credibility",
          tr: "Laboratuvar Güvenliği, Ölçüm Kalibrasyonu & Saha Güvenilirliği",
        },
        hours: 5,
        impact: {
          de: "Respekt bei Meistern & Technikern",
          en: "Instant technician trust",
          tr: "Usta ve teknisyenlerin güveni",
        },
        tools: ["DAQ/CAN", "Kalibrierprotokoll", "Gemba Walk"],
        mission: {
          de: "Verbringe bewusst 2 volle Schichten mit den Prüfstands-Technikern oder Anlagenführern und dokumentiere die 3 häufigsten realen Störgrößen.",
          en: "Spend 2 full shifts alongside lab technicians or line operators and document the top 3 physical failure modes.",
          tr: "Laboratuvar teknisyenleri veya hat operatörleriyle 2 tam vardiya geçirin ve en sık görülen 3 fiziksel arıza kaynağını belgeleyin.",
        },
        artifact: {
          de: "Fehlerbild- & Messketten-Protokoll",
          en: "Measurement Chain & Failure-Mode Log",
          tr: "Ölçüm Zinciri & Hata Modu Kaydı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Simulation-zu-Realität-Abgleich (Digital Twin / Hardware Validation)",
          en: "Simulation-to-Hardware Validation Loop",
          tr: "Simülasyon ve Gerçek Donanım Doğrulama Döngüsü",
        },
        hours: 8,
        impact: {
          de: "R&D-Kernkompetenz",
          en: "Core R&D engineering skill",
          tr: "Çekirdek Ar-Ge yetkinliği",
        },
        tools: ["MATLAB/Simulink", "FEM/CFD", "Prüfstand"],
        mission: {
          de: "Vergleiche ein Simulationsmodell über mindestens 5 Lastpunkte mit echten Prüfstandsdaten und erkläre die physikalische Abweichung.",
          en: "Benchmark a simulation model across 5 real load points on the test rig and explain every physical deviation.",
          tr: "Bir simülasyon modelini test düzeneğindeki 5 gerçek yük noktasında kıyaslayın ve fiziksel sapmaları açıklayın.",
        },
        artifact: {
          de: "Validierungsbericht Simulation vs. Messung",
          en: "Simulation vs. Rig Validation Report",
          tr: "Simülasyon – Ölçüm Doğrulama Raporu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Anomalie-Erkennung für Qualitäts- oder Verschleißdaten",
          en: "Lightweight Anomaly Detection on Quality or Wear Data",
          tr: "Kalite veya Aşınma Verilerinde Hafif Anomali Tespiti",
        },
        hours: 7,
        impact: {
          de: "Ausschuss messbar senken",
          en: "Measurable scrap reduction",
          tr: "Ölçülebilir fire düşüşü",
        },
        tools: ["Scikit-learn", "Signal Processing", "SPC"],
        mission: {
          de: "Kombiniere klassische statistische Prozesskontrolle (SPC) mit einfacher Feature-Extraktion (z. B. Vibration/Stromaufnahme) zur Frühwarnung.",
          en: "Pair statistical process control (SPC) with simple signal features (vibration or motor current) to catch tool wear early.",
          tr: "Takım aşınmasını erken yakalamak için istatistiksel süreç kontrolünü (SPC) titreşim veya akım sinyali öznitelikleriyle birleştirin.",
        },
        artifact: {
          de: "Frühwarn-Prototyp mit Fehlalarm-Analyse",
          en: "Early-Warning Prototype & False-Alarm Matrix",
          tr: "Erken Uyarı Prototipi & Yanlış Alarm Analizi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Design-to-Cost & Wirtschaftlichkeitsrechnung für Ingenieure",
          en: "Design-to-Cost & Industrial ROI Framing for Engineers",
          tr: "Mühendisler İçin Maliyet Odaklı Tasarım (Design-to-Cost) & ROI Hesabı",
        },
        hours: 5,
        impact: {
          de: "Sprache der Werksleitung",
          en: "Speaks plant-manager ROI",
          tr: "Fabrika yönetiminin dili",
        },
        tools: ["Stückkosten-Kalkulation", "Amortisationsrechnung"],
        mission: {
          de: "Übersetze dein technisches Praktikums- oder Thesis-Ergebnis in Euro pro Stück, Taktzeitgewinn und Amortisationsdauer.",
          en: "Translate your technical internship or thesis improvement into Euros saved per unit, cycle-time gain, and payback months.",
          tr: "Teknik staj veya tez iyileştirmenizi parça başı Euro tasarrufuna, çevrim süresi kazancına ve geri ödeme süresine çevirin.",
        },
        artifact: {
          de: "1-Seiten Engineering Business Case",
          en: "1-Page Engineering ROI Summary",
          tr: "1 Sayfalık Mühendislik ROI Özeti",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Abschlusskolloquium vor Abteilungsleitern & Hidden-Champion-Netzwerk",
          en: "Final Presentation to Department Heads & Talent-Pool Entry",
          tr: "Bölüm Yöneticilerine Bitirme Sunumu & Yetenek Havuzuna Giriş",
        },
        hours: 4,
        impact: {
          de: "IG-Metall EG 9–11 Einstieg",
          en: "IG Metall EG 9–11 entry track",
          tr: "IG Metall EG 9–11 başlangıç yolu",
        },
        tools: ["Abschlusspräsentation", "Arbeitszeugnis-Check"],
        mission: {
          de: "Lade zum Abschlussvortrag gezielt Nachbarabteilungen (Versuch, Fertigung, Software) ein, die offene Planstellen haben.",
          en: "Invite leads from adjacent teams with open headcount (testing, manufacturing, embedded software) to your final talk.",
          tr: "Bitirme sunumunuza açık kadrosu bulunan komşu departmanların (test, üretim, gömülü yazılım) yöneticilerini davet edin.",
        },
        artifact: {
          de: "Übergabepaket + Top-Praktikumszeugnis",
          en: "Handover Repo + Top Reference Letter",
          tr: "Devir Paketi + Üst Düzey Staj Referansı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Entwicklungs-, Versuchs- oder Applikationsingenieur/in (Berufseinstieg)",
          en: "R&D, Test, or Application Engineer (Full-Time Entry)",
          tr: "Ar-Ge, Test veya Uygulama Mühendisi (Tam Zamanlı Başlangıç)",
        },
        overlap: 90,
        salaryDelta: "+44.000 € – 54.000 € / Jahr (Vollzeit)",
        riskDrop: "-30% Risiko",
        missing: ["Python DAQ Automation", "HIL/SIL Basics", "ISO/Norm Compliance"],
        timeframe: {
          de: "Nach Praxissemester + Thesis",
          en: "Post internship + thesis",
          tr: "Zorunlu staj + tez sonrası",
        },
      },
      {
        target: {
          de: "Automation / Industrial AI & Operational Excellence Engineer",
          en: "Automation / Industrial AI & OpEx Engineer",
          tr: "Otomasyon / Endüstriyel AI & Operasyonel Mükemmellik Mühendisi",
        },
        overlap: 82,
        salaryDelta: "+46.000 € – 56.000 € / Jahr (Vollzeit)",
        riskDrop: "-36% Risiko",
        missing: ["OPC UA / MQTT", "PLC/SPS Basics", "Vision / Edge Analytics"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Industrie-Wandel",
        level: "Chance",
        title: {
          de: "Hidden Champions in Energietechnik, MedTech, Bahn & Defense werben Top-Praktikanten von Auto-OEMs ab",
          en: "Hidden champions in grid tech, MedTech, rail, and defense recruit top engineering interns away from auto OEMs",
          tr: "Enerji şebekesi, MedTech, raylı sistemler ve savunma sanayii şirketleri en iyi mühendislik stajyerlerini otomotivden çekiyor",
        },
        summary: {
          de: "Während klassische Verbrenner-Zulieferer sparen, boomen Netztechnik, Wärmegroßpumpen, Robotik und Sicherheitstechnik im Mittelstand.",
          en: "While legacy combustion suppliers tighten budgets, power-grid hardware, industrial heat pumps, robotics, and defense engineering boom.",
          tr: "Geleneksel otomotiv tedarikçileri kemer sıkarken enerji şebekeleri, endüstriyel ısı pompaları, robotik ve savunma mühendisliği büyüyor.",
        },
        action: {
          de: "Bewirb dich für Thesis oder Folgestelle gezielt bei 3 wachsenden DACH-Weltmarktführern abseits reiner Pkw-Zulieferer.",
          en: "Target 3 growing DACH niche world-leaders outside legacy passenger-car supply chains for your thesis or entry role.",
          tr: "Tez veya ilk tam zamanlı iş için binek otomotiv yan sanayii dışındaki büyüyen 3 DACH dünya liderini hedefleyin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Prüfstand & Code",
        level: "Hoch",
        title: {
          de: "Maschinenbau- und E-Technik-Praktikanten mit Python-Messdaten-Skills erhalten 2x häufiger Thesis-Verträge",
          en: "Mechanical and electrical interns fluent in Python test-data automation win thesis contracts at 2x the rate",
          tr: "Python ölçüm otomasyonu bilen makine ve elektrik stajyerleri 2 kat daha fazla bitirme tezi sözleşmesi alıyor",
        },
        summary: {
          de: "Versuchsabteilungen sitzen auf Terabytes ungenutzter Prüfstandsdaten und suchen Studierende, die Physik UND Code verstehen.",
          en: "Testing departments sit on terabytes of underused rig logs and prize students who speak both physics and Python.",
          tr: "Test departmanları terabaytlarca işlenmemiş ölçüm verisi üzerinde oturuyor ve hem fizik hem Python bilen öğrencileri arıyor.",
        },
        action: {
          de: "Rüste dein nächstes Laborprotokoll von Excel auf ein sauberes, versioniertes Python-Auswerte-Skript um.",
          en: "Upgrade your next lab analysis from manual Excel tabs to a clean, version-controlled Python script.",
          tr: "Bir sonraki laboratuvar analizinizi manuel Excel sayfalarından temiz ve versiyonlu bir Python betiğine taşıyın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Vergütung",
        level: "Hoch",
        title: {
          de: "Kombination aus Pflichtpraktikum + Werkstudent + Abschlussarbeit sichert nahtlose Finanzierung & Betriebszugehörigkeit",
          en: "Stacking mandatory internship, working-student contract, and paid thesis builds internal seniority",
          tr: "Zorunlu staj + Werkstudent sözleşmesi + ücretli bitirme tezi kombinasyonu kesintisiz gelir ve şirket içi kıdem sağlıyor",
        },
        summary: {
          de: "Wer 12 Monate durchgehend im selben Entwicklungsbereich sichtbar liefert, steht bei freiwerdenden Planstellen ganz oben.",
          en: "Students who deliver visibly across 12 continuous months inside one R&D unit top the internal hiring list when headcount opens.",
          tr: "Aynı Ar-Ge biriminde 12 ay kesintisiz görünür çıktı üreten öğrenciler kadro açıldığında listenin en başına yerleşiyor.",
        },
        action: {
          de: "Sprich spätestens in Monat 3 deines Pflichtpraktikums eine anschließende Werkstudenten- oder Thesis-Verlängerung an.",
          en: "Raise a follow-on working-student or thesis extension with your supervisor no later than month 3 of your internship.",
          tr: "Zorunlu stajınızın en geç 3. ayında devamında öğrenci çalışma (Werkstudent) veya tez uzatmasını yöneticinizle konuşun.",
        },
      },
    ],
    faqs: [
      {
        question: "Gilt beim Pflichtpraktikum im Ingenieurstudium der Mindestlohn?",
        answer: "Rein rechtlich sind hochschulrechtlich vorgeschriebene Pflichtpraktika vom gesetzlichen Mindestlohn ausgenommen. Tarifgebundene IG-Metall-, Chemie- und Energieunternehmen zahlen dennoch meist 1.400 € bis 2.100 € pro Monat (plus Erfolgsprämien bei Abschlussarbeiten).",
      },
      {
        question: "Wie komme ich trotz Einstellungsstopp als Ingenieur-Absolvent in einen Konzern oder Mittelständler?",
        answer: "Über die Kombination aus Praxissemester und praxisnaher Abschlussarbeit im Werk, bei der du ein konkretes Kosten-, Prüfstands- oder Automatisierungsproblem löst – interne Übernahmen aus dem Studentenpool werden oft vor externen Ausschreibungen genehmigt.",
      },
      {
        question: "Welche Tools sollte ich vor einem Industrie-Praktikum beherrschen?",
        answer: "Neben sauberem 3D-CAD oder E-Technik-Grundlagen vor allem Python zur Messdaten-Auswertung (Pandas/Polars), MATLAB/Simulink sowie Grundverständnis für Fertigungsprozesse, Toleranzen und SPS/Bus-Systeme (CAN, OPC UA).",
      },
    ],
  }),

  buildCareerRole({
    slug: "trainee-konzern-management",
    category: "early_career",
    badge: "Trainee-Programm",
    title: {
      de: "Konzern-Trainee (Graduate Program Business & Tech)",
      en: "Corporate Management & Tech Graduate Trainee",
      tr: "Kurumsal Yönetim & Teknoloji Trainee Programı (Graduate)",
    },
    summary: {
      de: "Klassische PMO-Statusfolien und Lenkungskreis-Protokolle sichern Trainees in DAX-, MDAX- und SMI-Konzernen keinen Schnellaufstieg mehr. Top-Absolventen nutzen ihre Rotationen, um KI- und Digital-Piloten durch Betriebsrat, IT-Security und Werkshallen in echte GuV-Wirkung zu steuern.",
      en: "Routine PMO status decks and steering-committee minutes no longer fast-track corporate trainees across DAX, MDAX, or SMI groups. Standout graduates use rotations to push AI and digital pilots past works councils, IT security, and plant floors into real P&L impact.",
      tr: "Klasik PMO durum sunumları ve yönlendirme komitesi tutanakları artık DAX, MDAX ve SMI gruplarında hızlı yükseliş sağlamıyor. Öne çıkan Trainee'ler rotasyonlarını kullanarak AI ve dijital pilotları işçi konseyi, BT güvenliği ve üretim sahasından geçirip gerçek kâr-zarar etkisine dönüştürüyor.",
    },
    salaryNow: "58.000 €",
    salaryAi: "76.000 €",
    uplift: "+31%",
    shiftBadge: {
      de: "PMO-Rotation → Transformations-Lead",
      en: "PMO Tourist → P&L Transformation",
      tr: "PMO Rotasyonundan Dönüşüm Liderliğine",
    },
    risk: 38,
    tasks: [
      {
        label: {
          de: "Lenkungskreis-Protokolle tippen, Projektpläne nachfärben & Status-Updates einsammeln",
          en: "Typing steering-committee minutes, coloring RAG status slides & chasing project updates",
          tr: "Yönlendirme komitesi tutanaklarını yazma, durum slaytlarını renklendirme ve güncelleme toplama",
        },
        zone: "automate",
        pct: 84,
        tools: ["Copilot in Teams", "Jira/Planview AI", "Automated Briefings"],
        move: {
          de: "Lass dich in keiner Rotation als reiner Folien-Sekretär parken – automatisiere das PMO-Reporting in Woche 1.",
          en: "Never let a rotation park you as a slide secretary — automate status aggregation in week 1 and tackle real blockers.",
          tr: "Hiçbir rotasyonda yalnızca slayt sekreteri konumunda kalmayın; durum raporlamayı ilk haftada otomatikleştirip gerçek engelleri çözün.",
        },
      },
      {
        label: {
          de: "Interne Benchmark-Recherchen & Townhall-Präsentationen vorformulieren",
          en: "Drafting internal benchmark summaries & townhall presentation decks",
          tr: "Dahili kıyaslama özetleri ve şirket geneli (townhall) sunum taslakları hazırlama",
        },
        zone: "automate",
        pct: 79,
        tools: ["Enterprise GPT", "SharePoint Copilot"],
        move: {
          de: "Nutze Konzern-KI für Entwürfe und investiere deine Zeit in echte Abstimmungsrunden mit Werkleitern und Vertrieb.",
          en: "Generate first drafts via enterprise AI and spend your hours aligning plant managers, finance, and regional sales.",
          tr: "İlk taslakları kurumsal AI ile üretin; zamanınızı fabrika müdürleri, finans ve bölge satış ekipleriyle gerçek mutabakata ayırın.",
        },
      },
      {
        label: {
          de: "Abteilungsübergreifende KI- & Prozess-Piloten mit messbarem Business-Case aufsetzen",
          en: "Launching cross-silo AI & workflow pilots backed by a hard P&L business case",
          tr: "Birimler arası AI ve süreç pilotlarını net kâr-zarar (P&L) iş planıyla hayata geçirme",
        },
        zone: "augment",
        pct: 32,
        tools: ["Process Mining (Celonis)", "Power BI", "Enterprise AI Studio"],
        move: {
          de: "Verbinde in 4-Monats-Stationen Prozessdaten aus Celonis/SAP mit einem schlanken Piloten, der vor Rotationsende live geht.",
          en: "Use 4-month rotations to pair Celonis/SAP process mining with a lean pilot that ships live before you rotate out.",
          tr: "4 aylık rotasyonlarda Celonis/SAP süreç madenciliği verisini, rotasyon bitmeden canlıya çıkan yalın bir pilotla birleştirin.",
        },
      },
      {
        label: {
          de: "Freigaben durch Datenschutz, IT-Architektur, Einkauf & EU AI Act Governance steuern",
          en: "Navigating GDPR, enterprise IT security, procurement & EU AI Act approvals",
          tr: "GDPR, kurumsal BT güvenliği, satın alma ve EU AI Act onay süreçlerini yönetme",
        },
        zone: "augment",
        pct: 29,
        tools: ["DPIA/DSFA Checklisten", "EU AI Act Register"],
        move: {
          de: "Im Konzern scheitern 80 % aller KI-Ideen an Governance-Hürden – wer den Freigabepfad kennt, wird zum Beschleuniger.",
          en: "In large corporations, 80% of AI ideas stall in governance — knowing the exact approval fast-track makes you a hero.",
          tr: "Büyük gruplarda AI fikirlerinin %80'i yönetişim engellerine takılır; onay koridorunu bilen Trainee dönüşümün kilit hızlandırıcısı olur.",
        },
        selected: false,
      },
      {
        label: {
          de: "Change-Management auf dem Shopfloor, im Außendienst & mit dem Betriebsrat verhandeln",
          en: "Driving adoption across plants, field sales & works-council stakeholders",
          tr: "Üretim sahası, saha satışı ve işçi konseyi (Betriebsrat) paydaşlarıyla değişim yönetimini yürütme",
        },
        zone: "moat",
        pct: 10,
        tools: ["Stakeholder Mapping", "Betriebsrats-Dialog", "Pilot-Training"],
        move: {
          de: "Vertrauen bei Schichtleitern, Betriebsräten und Landesgesellschaften entsteht nur persönlich vor Ort.",
          en: "Trust with shift supervisors, works councils, and foreign subsidiaries is built strictly face-to-face on site.",
          tr: "Vardiya amirleri, işçi konseyleri ve yurt dışı iştiraklerle güven yalnızca sahada yüz yüze kurulur.",
        },
      },
      {
        label: {
          de: "Auslands- & Werksrotation nutzen, um nach 18–24 Monaten eine P&L-nahe Zielrolle zu sichern",
          en: "Leveraging plant & international rotations to land a P&L-adjacent lead role at month 18–24",
          tr: "Fabrika ve yurt dışı rotasyonlarını kullanarak 18–24. ayda P&L'e yakın bir liderlik rolüne yerleşme",
        },
        zone: "moat",
        pct: 8,
        tools: ["Vorstands-Sponsoring", "P&L Ownership"],
        move: {
          de: "Ziele auf operative Linien-, Produkt- oder Werkseinheiten mit Ergebnisverantwortung statt auf reine Zentral-Stabsstellen.",
          en: "Aim your post-trainee landing at revenue, product, or plant operations rather than purely advisory headquarters staff.",
          tr: "Program sonrası yerleşiminizi salt merkez kurmay kadrolar yerine gelir, ürün veya fabrika operasyon sorumluluğu olan birimlere hedefleyin.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "4-Monats-Rotations-Scoping: 1 echtes Engpassproblem statt 10 Hilfsaufgaben",
          en: "4-Month Rotation Scoping: 1 Measurable Bottleneck Over 10 Errands",
          tr: "4 Aylık Rotasyon Kurgusu: 10 Ayak İşi Yerine 1 Ölçülebilir Darboğaz",
        },
        hours: 4,
        impact: {
          de: "Sichtbarer Rotations-Erfolg",
          en: "Clear rotation legacy",
          tr: "Kalıcı rotasyon çıktısı",
        },
        tools: ["1-Page Charter", "KPI-Baseline"],
        mission: {
          de: "Vereinbare in Woche 2 jeder Station schriftlich ein konkretes Lieferobjekt mit Vorher-Nachher-Kennzahl.",
          en: "Lock in a written 1-page deliverable with a clear before/after metric by week 2 of every rotation.",
          tr: "Her rotasyonun 2. haftasında öncesi/sonrası metriği net olan 1 sayfalık yazılı bir teslimat hedefi üzerinde anlaşın.",
        },
        artifact: {
          de: "Rotations-Impact-Charter",
          en: "Signed Rotation Impact Charter",
          tr: "Onaylı Rotasyon Etki Sözleşmesi",
        },
      },
      {
        phase: 1,
        title: {
          de: "Process Mining & ERP-Datenkompetenz aufbauen",
          en: "Build Hands-On Process Mining & ERP Data Fluency",
          tr: "Uygulamalı Süreç Madenciliği & ERP Veri Yetkinliği Kazanma",
        },
        hours: 7,
        impact: {
          de: "Fakten statt Bauchgefühl",
          en: "Data over corporate politics",
          tr: "Kurum politikası yerine veri kanıtı",
        },
        tools: ["Celonis/Signavio", "SQL/Power BI", "SAP"],
        mission: {
          de: "Identifiziere in einem Einkaufs-, Service- oder Logistikprozess die 3 teuersten manuellen Schleifen anhand echter Buchungsdaten.",
          en: "Pinpoint the 3 costliest manual rework loops in a procurement, service, or logistics flow using real ERP event logs.",
          tr: "Gerçek ERP işlem kayıtlarını kullanarak satın alma, servis veya lojistik akışındaki en maliyetli 3 manuel tekrar döngüsünü bulun.",
        },
        artifact: {
          de: "Prozess-Engpass-Diagnose mit Euro-Wert",
          en: "Quantified Process Bottleneck Brief",
          tr: "Euro Etkili Süreç Darboğazı Analizi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Konzern-Governance-Fast-Track (DSGVO, Betriebsrat, IT-Sec)",
          en: "Enterprise Governance Fast-Track (GDPR, Works Council, IT-Sec)",
          tr: "Kurumsal Yönetişim Hızlı Koridoru (GDPR, İşçi Konseyi, BT Güvenliği)",
        },
        hours: 6,
        impact: {
          de: "Pilot in 6 statt 24 Wochen",
          en: "Ship pilots in 6 weeks, not 24",
          tr: "24 yerine 6 haftada canlı pilot",
        },
        tools: ["DSFA-Vorlage", "Betriebsrats-Infopaket", "AI Act Check"],
        mission: {
          de: "Erstelle eine wiederverwendbare Freigabe-Checkliste mit allen internen Ansprechpartnern für neue KI-/Automatisierungs-Tools.",
          en: "Map a reusable internal clearance checklist with named contacts across privacy, security, and works council.",
          tr: "Veri gizliliği, güvenlik ve işçi konseyindeki ilgili kişilerle yeniden kullanılabilir bir dahili onay kontrol listesi çıkarın.",
        },
        artifact: {
          de: "Konzern-Pilot-Freigabe-Playbook",
          en: "Enterprise Pilot Clearance Playbook",
          tr: "Kurumsal Pilot Onay Rehberi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Operative Station im Werk, Vertrieb oder Auslandsmarkt meistern",
          en: "Deliver Inside a Frontline Plant, Sales, or Country Rotation",
          tr: "Üretim Tesisi, Saha Satış veya Yurt Dışı Rotasyonunda Somut Sonuç Üretme",
        },
        hours: 8,
        impact: {
          de: "Glaubwürdigkeit in der Linie",
          en: "Frontline operational street cred",
          tr: "Operasyon sahasında tam güven",
        },
        tools: ["Shopfloor KPIs", "CRM Rollout", "Local Training"],
        mission: {
          de: "Führe eine Prozessverbesserung direkt mit den Nutzern im Werk oder einer Auslandsniederlassung bis >70 % aktiver Nutzung ein.",
          en: "Roll out a workflow improvement directly alongside frontline plant or country users to >70% active weekly adoption.",
          tr: "Doğrudan fabrika veya ülke ofisi kullanıcılarıyla birlikte bir süreç iyileştirmesini %70 üzeri haftalık aktif kullanıma taşıyın.",
        },
        artifact: {
          de: "Rollout- & Nutzungsquote-Nachweis",
          en: "Frontline Adoption & ROI Case",
          tr: "Saha Benimseme & ROI Vaka Kanıtı",
        },
        dependsOnIndex: [2],
      },
      {
        phase: 3,
        title: {
          de: "Vorstands-/Bereichsvorstands-Vorlage (Decision Memo) schreiben",
          en: "Author Board-Grade Decision Memos With Clear Trade-Offs",
          tr: "Net Ödünleşimler İçeren Yönetim Kurulu Karar Notu Yazma",
        },
        hours: 5,
        impact: {
          de: "Executive-Sichtbarkeit",
          en: "C-suite sponsor trust",
          tr: "Üst yönetim sponsor güveni",
        },
        tools: ["2-Page Board Memo", "CAPEX/OPEX Modell"],
        mission: {
          de: "Verdichte ein komplexes Investitions- oder Transformationsprojekt auf 2 Seiten inklusive Risiken, Kosten und klarer Entscheidungsoption.",
          en: "Condense a complex transformation proposal into 2 crisp pages covering CAPEX/OPEX, risks, and a clear recommendation.",
          tr: "Karmaşık bir dönüşüm önerisini CAPEX/OPEX, riskler ve net karar seçeneğiyle 2 yalın sayfaya indirin.",
        },
        artifact: {
          de: "Entscheidungsreife Bereichsvorstands-Vorlage",
          en: "Executive Committee Decision Memo",
          tr: "İcra Kurulu Karar Memorandumu",
        },
        dependsOnIndex: [3],
      },
      {
        phase: 3,
        title: {
          de: "Zielposition mit Ergebnis- oder Teamverantwortung ab Monat 15 sichern",
          en: "Lock In Your Post-Program P&L or Team Role by Month 15",
          tr: "15. Aydan İtibaren P&L veya Ekip Sorumluluğu Olan Hedef Rolü Bağlama",
        },
        hours: 4,
        impact: {
          de: "75k–92k € Zielband nach Programm",
          en: "€75k–92k post-program band",
          tr: "Program sonrası 75k–92k € bandı",
        },
        tools: ["Mentoren-Netzwerk", "Interne Stellensuche"],
        mission: {
          de: "Nutze deinen Vorstands-/Bereichs-Mentor aktiv, um 3 Monate vor Programmende eine Rolle mit messbarem Produkt- oder Kosten-Mandat zu besetzen.",
          en: "Engage your executive sponsor 3 months before graduation to secure a role owning real product, revenue, or cost KPIs.",
          tr: "Program bitiminden 3 ay önce üst düzey sponsorunuzu devreye sokarak gerçek ürün, gelir veya maliyet KPI'ları taşıyan bir rolü netleştirin.",
        },
        artifact: {
          de: "90-Tage-Antrittsplan für die Zielrolle",
          en: "Target-Role 90-Day Ownership Plan",
          tr: "Hedef Rol 90 Günlük Sahiplenme Planı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "AI Transformation / Digital Operations Lead im Konzern",
          en: "Enterprise AI Transformation / Digital Operations Lead",
          tr: "Kurumsal AI Dönüşüm / Dijital Operasyon Lideri",
        },
        overlap: 88,
        salaryDelta: "+16.000 € – 26.000 € / Jahr",
        riskDrop: "-36% Risiko",
        missing: ["Process Mining", "EU AI Act & BetrVG", "Vendor ROI Governance"],
        timeframe: {
          de: "Direkt nach Trainee-Ende",
          en: "Right after graduate program",
          tr: "Trainee programı bitiminde",
        },
      },
      {
        target: {
          de: "Vorstandsassistent/in (Chief of Staff) / Commercial Product Manager",
          en: "Executive Assistant to the Board (Chief of Staff) / Product Manager",
          tr: "Yönetim Kurulu Özel Kalemi (Chief of Staff) / Ticari Ürün Yöneticisi",
        },
        overlap: 84,
        salaryDelta: "+18.000 € – 30.000 € / Jahr",
        riskDrop: "-34% Risiko",
        missing: ["P&L Financial Modeling", "Board Memo Writing", "Cross-BU Negotiation"],
        timeframe: {
          de: "18–24 Monate Programm",
          en: "18–24 month program",
          tr: "18–24 aylık program sonunda",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Konzern-Umbau",
        level: "Kritisch",
        title: {
          de: "DAX- und MDAX-Konzerne verschlanken zentrale Stabsstellen – operative Werks- und Produktrollen gewinnen",
          en: "DAX and MDAX groups trim central headquarters staff while protecting frontline product and plant roles",
          tr: "DAX ve MDAX grupları genel merkez kurmay kadrolarını daraltırken ürün ve fabrika rollerini koruyor",
        },
        summary: {
          de: "Reine Strategie- und Koordinations-Posten ohne eigene GuV stehen bei Sparprogrammen zuerst auf dem Prüfstand.",
          en: "Purely coordinative HQ roles without direct P&L accountability face the sharpest scrutiny during cost programs.",
          tr: "Doğrudan kâr-zarar sorumluluğu olmayan salt koordinasyon rolleri tasarruf paketlerinde ilk incelemeye alınan pozisyonlar oluyor.",
        },
        action: {
          de: "Wähle mindestens 2 deiner Trainee-Stationen im operativen Kerngeschäft (Vertrieb, Produkt, Werk) statt in der Zentrale.",
          en: "Place at least 2 of your trainee rotations inside core revenue, product, or plant units rather than HQ staff.",
          tr: "Trainee rotasyonlarınızdan en az ikisini genel merkez yerine doğrudan satış, ürün veya fabrika operasyonlarında seçin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Fast-Track",
        level: "Chance",
        title: {
          de: "Tech- & AI-Graduate-Programme überholen klassische General-Management-Tracks beim Einstiegsgehalt",
          en: "Tech and AI graduate tracks now outpay traditional generalist trainee programs",
          tr: "Teknoloji ve AI odaklı Trainee programları başlangıç maaşında klasik genel yönetim programlarını geride bırakıyor",
        },
        summary: {
          de: "Konzerne zahlen deutliche Aufschläge für Trainees, die BWL-Steuerung mit Daten-, Cloud- oder Automatisierungs-Praxis verbinden.",
          en: "Corporations pay noticeable premiums for graduates who blend commercial acumen with hands-on data, cloud, or automation execution.",
          tr: "Kurumsal gruplar, ticari bakış açısını uygulamalı veri, bulut veya otomasyon becerisiyle birleştiren mezunlara belirgin prim ödüyor.",
        },
        action: {
          de: "Baue in jeder Rotation einen funktionierenden Prototypen oder ein Live-Dashboard statt einer reinen Konzept-Präsentation.",
          en: "Leave behind a working workflow or live dashboard in every rotation instead of a static concept deck.",
          tr: "Her rotasyonda statik bir konsept sunumu yerine çalışan bir iş akışı veya canlı bir veri paneli bırakın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Mitbestimmung",
        level: "Hoch",
        title: {
          de: "Betriebsrats-Kompetenz wird zur Schlüsselqualifikation für KI-Rollouts in deutschen Konzernen",
          en: "Works-council fluency emerges as a decisive skill for corporate AI rollouts in Germany",
          tr: "Alman şirketlerinde AI yaygınlaştırmaları için işçi konseyi (Betriebsrat) uzlaşma yetkinliği kilit beceri haline geliyor",
        },
        summary: {
          de: "Wer früh transparent auf Leistungs- und Verhaltenskontrolle (§ 87 BetrVG) achtet, bringt Tools Monate schneller live.",
          en: "Leaders who proactively address employee-monitoring rules (§ 87 BetrVG) deploy tools months faster than peers.",
          tr: "Çalışan performans izleme kurallarını (§ 87 BetrVG) baştan şeffaf yöneten liderler, araçları aylarca daha hızlı devreye alıyor.",
        },
        action: {
          de: "Lies eine bestehende IT-Rahmenbetriebsvereinbarung deines Konzerns, um typische rote Linien zu verstehen.",
          en: "Read one existing IT framework agreement in your company to understand works-council red lines early.",
          tr: "İşçi konseyinin kırmızı çizgilerini erken anlamak için şirketinizdeki mevcut bir BT çerçeve sözleşmesini inceleyin.",
        },
      },
    ],
    faqs: [
      {
        question: "Wie hoch ist das Einstiegsgehalt in einem Konzern-Trainee-Programm 2026?",
        answer: "In Deutschland und Österreich liegen Konzern-Trainee-Gehälter meist zwischen 54.000 € und 68.000 € brutto (in Banken, Chemie, Pharma und Tech-Tracks oft 65.000–75.000 €; in der Schweiz 85.000–105.000 CHF). Nach Abschluss nach 18–24 Monaten folgt meist ein Sprung auf 72.000–90.000 €.",
      },
      {
        question: "Lohnt sich ein Trainee-Programm gegenüber dem Direkteinstieg?",
        answer: "Ja, wenn das Programm echte Auslands- und Werksrotationen, Vorstands-Mentoring und freie Zielstellenwahl bietet. Vorsicht ist geboten, wenn ‚Trainee‘ in Stellenanzeigen kleinerer Firmen nur als Etikett für unterbezahlte Junior-Stellen genutzt wird.",
      },
      {
        question: "Wie hebe ich mich im Assessment Center für Top-Graduate-Programme ab?",
        answer: "Kombiniere sauberes unternehmerisches Rechnen in Case Studies mit konkreten Praxisbeispielen, wie du bereits KI-/Daten-Workflows im Praktikum oder als Werkstudent produktiv eingesetzt hast.",
      },
    ],
  }),

  buildCareerRole({
    slug: "fachinformatiker-ihk",
    category: "tech",
    badge: "IHK-Fachkraft · IT",
    title: {
      de: "Fachinformatiker/in (Anwendungsentwicklung & Systemintegration)",
      en: "IT Specialist – App Development & Systems Integration (IHK)",
      tr: "BT Uzmanı – Uygulama Geliştirme & Sistem Entegrasyonu (IHK)",
    },
    summary: {
      de: "Passwort-Resets, Standard-Ticket-Routing und einfache Skripte wandern in Self-Service-Bots. Gleichzeitig suchen Mittelstand, Systemhäuser und Kritische Infrastrukturen händeringend IHK-Fachinformatiker für NIS2-Security, Hybrid-Cloud, OT-Werksnetze und saubere ERP-Schnittstellen.",
      en: "Password resets, L1 ticket routing, and routine scripts are shifting to self-service bots. Meanwhile, German SMEs, MSPs, and critical-infrastructure operators urgently seek IHK-certified IT specialists for NIS2 security, hybrid cloud, plant OT networks, and clean ERP APIs.",
      tr: "Parola sıfırlama, 1. seviye destek yönlendirmesi ve basit betikler self-servis botlara taşınıyor. Buna karşılık DACH KOBİ'leri, sistem evleri ve kritik altyapı kurumları; NIS2 güvenliği, hibrit bulut, fabrika OT ağları ve temiz ERP API entegrasyonları için IHK belgeli uzmanları arıyor.",
    },
    salaryNow: "52.000 €",
    salaryAi: "72.000 €",
    uplift: "+38%",
    shiftBadge: {
      de: "Helpdesk → Security & Integration",
      en: "L1 Helpdesk → NIS2 & Integration",
      tr: "Yardım Masasından NIS2 & Entegrasyona",
    },
    risk: 41,
    tasks: [
      {
        label: {
          de: "1st-Level-Support: Passwort-Resets, Drucker-/Client-Klickanleitungen & Ticket-Triage",
          en: "1st-level support: password resets, routine client setup & manual ticket triage",
          tr: "1. seviye destek: parola sıfırlama, rutin istemci kurulumu ve manuel çağrı yönlendirme",
        },
        zone: "automate",
        pct: 84,
        tools: ["Jira Service Management AI", "Intune Autopilot", "Self-Service Portal"],
        move: {
          de: "Raus aus der manuellen Turnschuh-Administration: Automatisiere Client-Rollouts per Intune/Autopilot komplett.",
          en: "Exit manual desk-side admin by automating zero-touch device provisioning end-to-end via Intune/Autopilot.",
          tr: "Masa başı manuel kurulumdan çıkın; cihaz dağıtımını Intune/Autopilot ile sıfır dokunuşlu hale getirin.",
        },
      },
      {
        label: {
          de: "Einfache PowerShell-/Bash-Skripte, SQL-Abfragen & CRUD-Masken per Hand tippen",
          en: "Writing basic PowerShell/Bash scripts, routine SQL queries & simple CRUD forms by hand",
          tr: "Basit PowerShell/Bash betiklerini, rutin SQL sorgularını ve temel CRUD ekranlarını elle yazma",
        },
        zone: "automate",
        pct: 79,
        tools: ["Cursor", "GitHub Copilot", "Ansible"],
        move: {
          de: "Lass Skript-Rohfassungen generieren, teste sie in Staging und versioniere jede Infrastruktur-Änderung sauber in Git.",
          en: "Generate initial scripts with AI, test them strictly in staging, and track every config change cleanly in Git.",
          tr: "Betik taslaklarını AI ile üretin, staging ortamında titizlikle test edin ve her yapılandırma değişikliğini Git'te versiyonlayın.",
        },
      },
      {
        label: {
          de: "ERP-, Shop- & Produktionssysteme über saubere REST-/Webhook-APIs verbinden (FIAE)",
          en: "Integrating ERP, e-commerce & shopfloor systems via resilient REST/webhook APIs (FIAE)",
          tr: "ERP, e-ticaret ve üretim sistemlerini dayanıklı REST/webhook API'leriyle entegre etme (FIAE)",
        },
        zone: "augment",
        pct: 33,
        tools: ["C#/.NET", "TypeScript/Python", "Docker", "Message Queues"],
        move: {
          de: "Im deutschen Mittelstand sind stabile Schnittstellen zwischen gewachsenem ERP, Lager und Webshop pures Gold wert.",
          en: "Across German mid-market firms, rock-solid middleware bridging legacy ERPs, warehouses, and webshops is pure gold.",
          tr: "Alman KOBİ'lerinde köklü ERP sistemleri, depo ve e-ticaret arasında sağlam entegrasyon kurmak altın değerindedir.",
        },
      },
      {
        label: {
          de: "Hybrid-Cloud, Entra ID, Zero-Trust-Policies & automatisiertes Patch-/Backup-Management (FISI)",
          en: "Managing hybrid cloud, Entra ID, Zero Trust policies & immutable backup automation (FISI)",
          tr: "Hibrit bulut, Entra ID, Sıfır Güven (Zero Trust) politikaları ve değiştirilemez yedekleme otomasyonu (FISI)",
        },
        zone: "augment",
        pct: 31,
        tools: ["Microsoft Entra", "Terraform", "Veeam Immutable", "Linux"],
        move: {
          de: "Härte Identitäten, Conditional Access und unveränderbare Offline-Backups – Cyberversicherungen prüfen genau das.",
          en: "Harden identities, conditional access, and immutable backups — cyber insurers audit these controls line by line.",
          tr: "Kimlik yönetimini, koşullu erişimi ve değiştirilemez yedekleri sıkılaştırın; siber sigortacılar tam olarak bunları denetliyor.",
        },
        selected: false,
      },
      {
        label: {
          de: "NIS2-Umsetzung, BSI-Grundschutz & OT-/IT-Netzwerksegmentierung in Werk und Klinik",
          en: "NIS2 compliance, BSI Grundschutz & physical OT/IT network segmentation in plants and clinics",
          tr: "Üretim tesisleri ve kliniklerde NIS2 uyumu, BSI Grundschutz ve fiziksel OT/IT ağ segmentasyonu",
        },
        zone: "moat",
        pct: 12,
        tools: ["VLAN/Firewalls", "SIEM/EDR", "BSI IT-Grundschutz"],
        move: {
          de: "Seit dem NIS2-Umsetzungsgesetz müssen Tausende Mittelständler ihre Netze umbauen – praktische Fachinformatiker fehlen überall.",
          en: "Under NIS2 mandates, thousands of DACH mid-market firms must segment legacy networks — hands-on specialists are scarce.",
          tr: "NIS2 yasasıyla birlikte binlerce DACH şirketi ağlarını yeniden bölmek zorunda; sahayı bilen uygulama uzmanları her yerde aranıyor.",
        },
      },
      {
        label: {
          de: "Lokale KI-Gateways / On-Prem-Inferenz datenschutzkonform für Fachabteilungen bereitstellen",
          en: "Deploying GDPR-compliant enterprise AI gateways & private inference for business teams",
          tr: "İş birimleri için GDPR uyumlu kurumsal AI geçitleri ve yerel (on-prem/EU) çıkarım altyapısı kurma",
        },
        zone: "moat",
        pct: 14,
        tools: ["Azure OpenAI EU", "LiteLLM/API Gateway", "SSO & Audit Logs"],
        move: {
          de: "Werde im Betrieb oder Systemhaus der Ansprechpartner, der sichere Firmen-KI mit Rollenrechten aufsetzt statt Verbote zu verteilen.",
          en: "Become the specialist at your employer or MSP who deploys governed, SSO-secured company AI instead of blocking users.",
          tr: "Şirketinizde veya sistem evinde kullanıcıları yasaklamak yerine SSO ve yetki kontrollü güvenli kurum içi AI kuran uzman olun.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Alles als Code: Git, Ansible/Terraform & reproduzierbare Deployments",
          en: "Everything as Code: Git, Ansible/Terraform & Reproducible Deploys",
          tr: "Her Şey Kod Olarak: Git, Ansible/Terraform & Tekrarlanabilir Dağıtım",
        },
        hours: 6,
        impact: {
          de: "Schluss mit Klick-Doku",
          en: "End manual click-ops",
          tr: "Manuel tıklama devrine son",
        },
        tools: ["Git", "Docker", "Ansible/Terraform"],
        mission: {
          de: "Überführe einen bisher manuell gepflegten Server- oder App-Rollout in ein versioniertes, jederzeit wiederholbares Setup.",
          en: "Convert one manually configured server or internal app deployment into a versioned, one-command setup.",
          tr: "Daha önce elle kurulan bir sunucu veya dahili uygulama dağıtımını tek komutla tekrarlanabilir versiyonlu yapıya taşıyın.",
        },
        artifact: {
          de: "Versioniertes Infrastruktur-/Deploy-Repo",
          en: "Versioned Infrastructure/Deploy Repo",
          tr: "Versiyonlanmış Altyapı/Dağıtım Deposu",
        },
      },
      {
        phase: 1,
        title: {
          de: "Zero-Touch Client- & Identity-Härtung (Entra ID / Intune / MFA)",
          en: "Zero-Touch Endpoint & Identity Hardening (Entra ID / Intune)",
          tr: "Sıfır Dokunuşlu Uç Nokta & Kimlik Sıkılaştırması (Entra ID / Intune)",
        },
        hours: 6,
        impact: {
          de: "-70 % Helpdesk-Tickets",
          en: "-70% routine L1 tickets",
          tr: "Rutin destek çağrılarında -%70",
        },
        tools: ["Intune", "Conditional Access", "Phishing-Resistant MFA"],
        mission: {
          de: "Konfiguriere einen sauberen Autopilot-Onboarding-Flow inklusive Least-Privilege-Rechten und Admin-Trennung.",
          en: "Configure a clean Autopilot onboarding profile enforcing least-privilege access and dedicated admin accounts.",
          tr: "En az yetki ilkesi ve ayrılmış yönetici hesaplarını zorunlu kılan temiz bir Autopilot kurulum profili hazırlayın.",
        },
        artifact: {
          de: "Identity- & Endpoint-Hardening-Blueprint",
          en: "Identity & Endpoint Hardening Blueprint",
          tr: "Kimlik & Uç Nokta Sıkılaştırma Taslağı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "NIS2-Readiness & Ransomware-sichere Restore-Übung",
          en: "NIS2 Readiness & Ransomware Recovery Drill",
          tr: "NIS2 Hazırlığı & Fidye Yazılımı Kurtarma Tatbikatı",
        },
        hours: 8,
        impact: {
          de: "Top-Skill für Systemhäuser & KMU",
          en: "High-margin MSP/SME skill",
          tr: "KOBİ ve sistem evlerinde yüksek prim",
        },
        tools: ["Immutable Backups", "VLAN Segmentation", "Incident Runbook"],
        mission: {
          de: "Teste in einer isolierten Umgebung den kompletten Restore einer kritischen Datenbank/VM und miss die reale Wiederanlaufzeit.",
          en: "Run a full bare-metal/VM restore of a critical service inside an isolated sandbox and clock true recovery time.",
          tr: "İzole bir ortamda kritik bir servisin tam geri yükleme tatbikatını yapın ve gerçek kurtarma süresini ölçün.",
        },
        artifact: {
          de: "Geprüftes NIS2-Backup- & Notfallprotokoll",
          en: "Verified NIS2 Backup & Recovery Protocol",
          tr: "Doğrulanmış NIS2 Yedekleme & Kurtarma Protokolü",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Fehlertolerante ERP-/API-Middleware mit Monitoring bauen",
          en: "Build Fault-Tolerant ERP/API Middleware With Alerting",
          tr: "Uyarı Mekanizmalı Hataya Dayanıklı ERP/API Ara Katmanı Kurma",
        },
        hours: 8,
        impact: {
          de: "Geschäftskritischer Mehrwert",
          en: "Business-critical reliability",
          tr: "İş kritik güvenilirlik",
        },
        tools: ["FastAPI/.NET", "Retry/Dead-Letter Queue", "OpenTelemetry"],
        mission: {
          de: "Baue einen API-Connector (z. B. CRM ↔ ERP) mit Idempotenz, sauberem Fehler-Logging und automatischer Wiederholung.",
          en: "Build an API connector (e.g., CRM ↔ ERP) featuring idempotency keys, structured logs, and dead-letter retries.",
          tr: "Tekrarlanabilirlik (idempotency) anahtarları, yapılandırılmış loglama ve hata kuyruğu içeren bir CRM ↔ ERP bağlayıcısı geliştirin.",
        },
        artifact: {
          de: "Produktionsreifer API-Integration-Service",
          en: "Production-Grade API Integration Service",
          tr: "Canlıya Hazır API Entegrasyon Servisi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "DSGVO-konformes Firmen-AI-Gateway auf EU-Infrastruktur",
          en: "GDPR-Compliant Internal AI Gateway on EU Infrastructure",
          tr: "AB Altyapısında GDPR Uyumlu Kurum İçi AI Geçidi",
        },
        hours: 7,
        impact: {
          de: "Interner KI-Architekt",
          en: "Internal AI enabler status",
          tr: "Kurum içi AI mimarı konumu",
        },
        tools: ["LiteLLM", "Azure EU / Hetzner", "SSO + Cost Quotas"],
        mission: {
          de: "Setze einen zentralen KI-Proxy mit Entra-SSO, Abteilungs-Kostenlimit und deaktiviertem Modell-Training für den Mittelstand auf.",
          en: "Deploy a central AI gateway with Entra SSO, department spend caps, and zero-data-retention guarantees.",
          tr: "Entra SSO, departman harcama sınırı ve sıfır veri saklama garantisi içeren merkezi bir AI geçidi kurun.",
        },
        artifact: {
          de: "Mittelstands-AI-Gateway-Referenzarchitektur",
          en: "SME Sovereign AI Gateway Stack",
          tr: "KOBİ Egemen AI Geçidi Referans Mimarisi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Aufstieg zum Senior Engineer / IT-Security-Spezialist / Operative Professional (IHK)",
          en: "Step Up to Senior Systems/Integration Lead or IHK IT Professional",
          tr: "Kıdemli Sistem/Entegrasyon Liderliğine veya IHK Uzmanlığına Yükseliş",
        },
        hours: 5,
        impact: {
          de: "70k–88k € ohne Studium",
          en: "€70k–88k without a uni degree",
          tr: "Üniversite diplomasız 70k–88k € bandı",
        },
        tools: ["Security-Zertifizierung", "Architektur-Verantwortung"],
        mission: {
          de: "Positioniere dich über dokumentierte Security-, Cloud- oder Integrationsprojekte gezielt für Senior-Bandbreiten auf Bachelor-/Master-Niveau.",
          en: "Use documented NIS2, cloud, or integration wins to negotiate senior pay bands equal to university-track peers.",
          tr: "Belgelenmiş NIS2, bulut veya entegrasyon başarılarınızla üniversite mezunlarıyla eşdeğer kıdemli maaş bantlarını müzakere edin.",
        },
        artifact: {
          de: "Projekt- & Sicherheits-Referenzmappe",
          en: "Senior Systems & Integration Dossier",
          tr: "Kıdemli Sistem & Entegrasyon Referans Dosyası",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Cloud & IT-Security Engineer (NIS2 / DevSecOps)",
          en: "Cloud & IT Security Engineer (NIS2 / DevSecOps)",
          tr: "Bulut & BT Güvenlik Mühendisi (NIS2 / DevSecOps)",
        },
        overlap: 84,
        salaryDelta: "+16.000 € – 26.000 € / Jahr",
        riskDrop: "-42% Risiko",
        missing: ["SIEM/EDR Tuning", "Terraform/IaC", "NIS2 / ISO 27001 Audits"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
      {
        target: {
          de: "Backend- & Enterprise-Integrations-Engineer (KI-Automation)",
          en: "Backend / Enterprise Integration & AI Automation Engineer",
          tr: "Backend / Kurumsal Entegrasyon & AI Otomasyon Mühendisi",
        },
        overlap: 82,
        salaryDelta: "+15.000 € – 25.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["Event-Driven APIs", "Docker/K8s", "Enterprise RAG/Agents"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "NIS2-Pflicht",
        level: "Chance",
        title: {
          de: "NIS2-Umsetzungsgesetz löst Nachfrageschub nach Systemintegratoren im deutschen Mittelstand aus",
          en: "German NIS2 enforcement triggers a hiring wave for hands-on systems integrators across SMEs",
          tr: "Almanya'da NIS2 yaptırımları KOBİ'lerde uygulamalı sistem entegratörlerine olan talebi patlatıyor",
        },
        summary: {
          de: "Produzierende Betriebe, Logistiker und Gesundheitsversorger brauchen Praktiker, die Netzwerke, MFA und Backups real absichern.",
          en: "Manufacturers, logistics firms, and healthcare providers urgently need practitioners who harden networks, MFA, and backups.",
          tr: "Üreticiler, lojistik şirketleri ve sağlık kurumları ağları, MFA'yı ve yedekleri gerçekten sıkılaştıracak uygulayıcılar arıyor.",
        },
        action: {
          de: "Prüfe heute, ob eure Backup-Kopien wirklich unveränderbar (immutable) und vom Produktiv-AD getrennt sind.",
          en: "Verify today that your backup repositories are truly immutable and isolated from production Active Directory.",
          tr: "Yedekleme kopyalarınızın gerçekten değiştirilemez (immutable) ve üretim Active Directory'sinden izole olduğunu bugün kontrol edin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "IT-Support",
        level: "Kritisch",
        title: {
          de: "Reine 1st-Level-Helpdesk-Rollen schrumpfen durch Intune Autopilot und KI-Ticket-Agenten",
          en: "Pure 1st-level helpdesk roles shrink rapidly under Intune Autopilot and AI ticket agents",
          tr: "Salt 1. seviye yardım masası rolleri Intune Autopilot ve AI destek ajanlarıyla hızla daralıyor",
        },
        summary: {
          de: "Wer nach der Ausbildung im Passwort- und Drucker-Support hängen bleibt, riskiert Gehaltsstagnation unter 45.000 €.",
          en: "Specialists who stay stuck in password and printer tickets after apprenticeship risk stagnating below €45k.",
          tr: "Mesleki eğitim sonrası parola ve yazıcı desteğinde takılı kalan uzmanlar 45.000 € altında maaş durgunluğu riski taşıyor.",
        },
        action: {
          de: "Übernimm im nächsten Quartal gezielt ein Infrastruktur-, Security- oder API-Projekt im 2nd/3rd-Level.",
          en: "Volunteer next quarter for a concrete 2nd/3rd-level security, cloud, or API integration project.",
          tr: "Önümüzdeki çeyrekte somut bir 2./3. seviye güvenlik, bulut veya API entegrasyon projesine talip olun.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Karrierepfad",
        level: "Hoch",
        title: {
          de: "Skills schlagen Titel: Erfahrene Fachinformatiker verdienen in Cloud & Security gleichauf mit Master-Absolventen",
          en: "Skills beat degrees: seasoned IHK IT specialists match Master's graduates in cloud and security pay",
          tr: "Beceri diplomayı geçiyor: deneyimli IHK BT uzmanları bulut ve güvenlikte yüksek lisans mezunlarıyla aynı maaşı alıyor",
        },
        summary: {
          de: "Ab 3–4 Jahren harter Produktionspraxis zählen im DACH-IT-Markt nachweisbare Systeme mehr als akademische Abschlüsse.",
          en: "After 3–4 years of production ownership, DACH tech employers reward proven uptime and architecture over academic titles.",
          tr: "3–4 yıllık gerçek canlı sistem deneyiminden sonra DACH BT pazarında akademik unvanlardan çok kanıtlanmış mimari konuşuyor.",
        },
        action: {
          de: "Dokumentiere Verfügbarkeit, Sicherheits-Audits und eingesparte Lizenzkosten deiner betreuten Systeme für das Jahresgespräch.",
          en: "Track uptime, passed security audits, and license savings across your systems ahead of your next pay review.",
          tr: "Bir sonraki maaş görüşmeniz öncesinde yönettiğiniz sistemlerin çalışma süresini, geçilen denetimleri ve lisans tasarruflarını belgeleyin.",
        },
      },
    ],
    faqs: [
      {
        question: "Welche Fachrichtung der Fachinformatik hat 2026 die besten Chancen?",
        answer: "Systemintegration (FISI) mit Fokus auf IT-Security/NIS2, Cloud und Werksnetze sowie Daten- und Prozessanalyse und Anwendungsentwicklung (FIAE) mit Fokus auf komplexe Systemintegration/Backend sind extrem gefragt. Reine Standard-Webseiten- oder 1st-Level-Support-Tätigkeiten stehen dagegen unter Automatisierungsdruck.",
      },
      {
        question: "Kann ich als Fachinformatiker/in ohne Studium über 75.000 € verdienen?",
        answer: "Ja, absolut. Mit 3–5 Jahren Berufserfahrung in Cloud-Plattformen, Cybersecurity, DevOps oder ERP-/Industrie-Integration erreichen IHK-Fachinformatiker im DACH-Raum regelmäßig 70.000 € bis 90.000 € – optional flankiert durch Zertifizierungen oder den IHK Operative Professional (DQR 6, Bachelor-Niveau).",
      },
      {
        question: "Ersetzt KI Fachinformatiker für Anwendungsentwicklung?",
        answer: "KI schreibt Codebausteine deutlich schneller, ersetzt aber niemanden, der im Mittelstand gewachsene Datenbanken, Schnittstellen, Berechtigungen, Datenschutz und Fachabteilungs-Logik zuverlässig zusammenhält.",
      },
    ],
  }),

  buildCareerRole({
    slug: "industriekaufmann-ihk",
    category: "business_design",
    badge: "IHK-Fachkraft · BWL",
    title: {
      de: "Industriekaufmann / Industriekauffrau (Mittelstand & Industrie)",
      en: "Industrial Management Specialist (SME & Manufacturing, IHK)",
      tr: "Endüstriyel İşletme Uzmanı – Industriekaufmann/-frau (IHK)",
    },
    summary: {
      de: "Auftragsbestätigungen abtippen, PDF-Rechnungen abgleichen und Standard-Anfragen laufen durch E-Rechnungspflicht und ERP-Agenten vollautomatisch. Unverzichtbar und stark bezahlt werden Industriekaufleute als S/4HANA-Key-User, technische Einkäufer und Zoll-/Supply-Chain-Steuerer.",
      en: "Typing order confirmations, matching PDF invoices, and sending standard RFQs are automating fast under mandatory e-invoicing and ERP agents. Industrial clerks become high-value specialists as S/4HANA key users, technical buyers, and customs/supply-chain leads.",
      tr: "Sipariş teyidi yazma, PDF fatura eşleştirme ve standart teklif istemleri zorunlu e-fatura ve ERP ajanlarıyla tam otomatik hale geliyor. Endüstriyel işletme uzmanları; S/4HANA anahtar kullanıcısı, teknik satın almacı ve gümrük/tedarik zinciri yöneticisi olarak yüksek değer kazanıyor.",
    },
    salaryNow: "46.000 €",
    salaryAi: "63.000 €",
    uplift: "+37%",
    shiftBadge: {
      de: "Beleg-Erfassung → ERP & Einkauf",
      en: "Document Entry → ERP & Sourcing",
      tr: "Evrak Girişinden ERP & Satın Almaya",
    },
    risk: 59,
    tasks: [
      {
        label: {
          de: "Kundenbestellungen, Auftragsbestätigungen & Lieferscheine manuell ins ERP abtippen",
          en: "Manually keying customer orders, confirmations & delivery notes into ERP",
          tr: "Müşteri siparişlerini, sipariş teyitlerini ve irsaliyeleri ERP'ye elle girme",
        },
        zone: "automate",
        pct: 91,
        tools: ["EDI", "SAP Document AI", "E-Rechnung (XRechnung/ZUGFeRD)"],
        move: {
          de: "Reine Belegerfassung schrumpft rasant – übernimm die Steuerung der Ausnahmefälle und Stammdaten-Regeln dahinter.",
          en: "Pure document keying is vanishing — step up to own exception workflows and master-data validation rules.",
          tr: "Salt evrak girişi hızla eriyor; arka plandaki istisna akışlarının ve ana veri (master data) kurallarının sahipliğine geçin.",
        },
      },
      {
        label: {
          de: "Eingangsrechnungen per Auge prüfen (3-Way-Match) & Standard-Liefermahnungen senden",
          en: "Visually checking incoming invoices (3-way match) & sending routine delivery chasers",
          tr: "Gelen faturaları gözle kontrol etme (üçlü eşleştirme) ve rutin teslimat hatırlatmaları gönderme",
        },
        zone: "automate",
        pct: 86,
        tools: ["Purchase-to-Pay Automation", "SAP Joule", "Coupa/eskimos"],
        move: {
          de: "Lass glatte Bestellbezüge dunkel buchen und kläre gezielt Preisabweichungen, Qualitätsmängel und Skonto-Hebel.",
          en: "Automate touchless 3-way matching and focus your time on price variances, quality claims, and early-pay discounts.",
          tr: "Sorunsuz sipariş eşleşmelerini tam otomatik muhasebeleştirin; vaktinizi fiyat farklarına, kalite kesintilerine ve erken ödeme iskontolarına ayırın.",
        },
      },
      {
        label: {
          de: "Disposition, Sicherheitsbestände & Wiederbeschaffungszeiten datengestützt optimieren",
          en: "Optimizing MRP parameters, safety stocks & lead times with clean analytics",
          tr: "MRP parametrelerini, emniyet stoklarını ve tedarik sürelerini veri analiziyle optimize etme",
        },
        zone: "augment",
        pct: 37,
        tools: ["SAP MM/PP", "Power BI", "Bestands-Simulation"],
        move: {
          de: "Falsch gepflegte Dispo-Parameter binden Millionen im Lager – wer Working Capital senkt, wird sofort befördert.",
          en: "Stale MRP parameters trap millions in warehouse cash — trimming dead stock without line stops earns fast promotions.",
          tr: "Güncellenmemiş MRP parametreleri depoda milyonlarca Euro bağlar; hattı durdurmadan ölü stoğu eriten uzman hızla terfi alır.",
        },
      },
      {
        label: {
          de: "Zollabwicklung (ATLAS), Präferenzkalkulation, CBAM-Berichte & Exportkontrolle steuern",
          en: "Managing customs clearance (ATLAS), origin preferences, CBAM reporting & export control",
          tr: "Gümrük işlemleri (ATLAS), menşe tercih hesaplamaları, CBAM karbon raporlaması ve ihracat kontrolünü yönetme",
        },
        zone: "augment",
        pct: 34,
        tools: ["AEB / ATLAS", "CBAM Portal", "Zolltarifnummern-Prüfung"],
        move: {
          de: "Außenwirtschaft, CBAM-CO₂-Nachweise und Sanktionslisten sind für Export-Mittelständler geschäftskritische Spezialgebiete.",
          en: "Export control, CBAM carbon data, and customs tariff compliance are mission-critical specialties across DACH exporters.",
          tr: "İhracat kontrolü, CBAM karbon verileri ve gümrük tarife uyumu DACH ihracatçıları için iş kritik uzmanlık alanlarıdır.",
        },
        selected: false,
      },
      {
        label: {
          de: "Strategischer / Technischer Einkauf: Rahmenverträge, Zweitquellen & Preise hart verhandeln",
          en: "Strategic & technical procurement: negotiating frame contracts, dual sourcing & unit prices",
          tr: "Stratejik ve teknik satın alma: çerçeve sözleşmeleri, alternatif tedarikçileri ve birim fiyatları müzakere etme",
        },
        zone: "moat",
        pct: 13,
        tools: ["Should-Cost Kalkulation", "Lieferanten-Audits", "Verhandlungsführung"],
        move: {
          de: "Kein Bot holt beim Zulieferer 6 % Preisnachlass plus bevorzugte Zuteilung bei Materialengpässen heraus.",
          en: "No bot secures a 6% supplier discount alongside priority allocation when raw components tighten.",
          tr: "Hammadde darlığında hiçbir bot tedarikçiden %6 fiyat indirimiyle birlikte öncelikli sevkiyat kotası koparamaz.",
        },
      },
      {
        label: {
          de: "S/4HANA-Key-User & Prozess-Brücke zwischen Fertigung, Vertrieb und Buchhaltung",
          en: "Acting as S/4HANA Key User & process owner across production, sales, and finance",
          tr: "Üretim, satış ve muhasebe arasında S/4HANA Anahtar Kullanıcısı ve süreç sahibi olarak görev alma",
        },
        zone: "moat",
        pct: 11,
        tools: ["SAP S/4HANA", "Stammdaten-Governance", "Fachbereichs-Workshops"],
        move: {
          de: "Externe SAP-Berater kennen euer Werk nicht – als interner Prozess-Owner steigst du schnell über 60.000 € auf.",
          en: "External SAP consultants do not know your plant nuances — internal process owners quickly climb past €60k.",
          tr: "Dış SAP danışmanları fabrikanızın inceliklerini bilmez; kurum içi süreç sahipleri hızla 60.000 € üzerine çıkar.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "E-Rechnung (XRechnung/ZUGFeRD) & Dunkelbuchungs-Quote steigern",
          en: "Master Mandatory E-Invoicing & Touchless P2P Matching",
          tr: "Zorunlu E-Fatura & Dokunuşsuz P2P Eşleştirme Oranını Artırma",
        },
        hours: 5,
        impact: {
          de: "Pflicht-Thema im Mittelstand",
          en: "Mandatory DACH SME priority",
          tr: "DACH KOBİ'lerinde zorunlu gündem",
        },
        tools: ["ZUGFeRD/XRechnung", "ERP-Workflow"],
        mission: {
          de: "Analysiere die 20 häufigsten Klärfälle bei Eingangs- oder Kundenbelegen und stelle die Stammdatenursache dauerhaft ab.",
          en: "Audit the top 20 recurring invoice or order exceptions and fix the underlying master-data root causes.",
          tr: "En sık tekrarlanan 20 fatura veya sipariş istisnasını inceleyin ve alttaki ana veri kök nedenlerini kalıcı olarak düzeltin.",
        },
        artifact: {
          de: "Stammdaten-Bereinigungs- & Dunkelbuchungs-Report",
          en: "Master-Data Fix & Touchless Rate Log",
          tr: "Ana Veri Temizliği & Otomatik Eşleşme Raporu",
        },
      },
      {
        phase: 1,
        title: {
          de: "Power Query & Power BI für Einkauf, Lager und Auftragsbestand",
          en: "Power Query & Power BI for Procurement, Inventory & Backlog",
          tr: "Satın Alma, Stok ve Sipariş Bakiyesi İçin Power Query & Power BI",
        },
        hours: 6,
        impact: {
          de: "Sofortige Transparenz",
          en: "Instant management visibility",
          tr: "Yönetim için anında şeffaflık",
        },
        tools: ["Power Query", "Power BI", "ERP-Tabellen"],
        mission: {
          de: "Baue eine automatische Übersicht über Liefertreue (OTIF), Reichweiten-Ausreißer und Preisentwicklungen deiner Top-50-Artikel.",
          en: "Build an auto-refreshing view tracking supplier OTIF delivery, stockout risks, and price drift across your top 50 SKUs.",
          tr: "En kritik 50 kalem için tedarikçi zamanında teslimatını (OTIF), stoksuz kalma riskini ve fiyat kaymalarını izleyen otomatik panel kurun.",
        },
        artifact: {
          de: "Einkaufs- & Bestands-Cockpit",
          en: "Procurement & Inventory Control Cockpit",
          tr: "Satın Alma & Stok Kontrol Kokpiti",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Should-Cost-Vorbereitung & KI-gestützte Lieferanten-Verhandlung",
          en: "Should-Cost Prep & AI-Backed Supplier Negotiation",
          tr: "Maliyet Kırılımı (Should-Cost) Hazırlığı & AI Destekli Tedarikçi Pazarlığı",
        },
        hours: 7,
        impact: {
          de: "3–8 % Einkaufs-Ersparnis",
          en: "3–8% direct sourcing savings",
          tr: "Doğrudan satın almada %3–8 tasarruf",
        },
        tools: ["Rohstoff-Indizes", "Kostenstruktur-Analyse", "Verhandlungsleitfaden"],
        mission: {
          de: "Prüfe vor deiner nächsten Preisrunde Rohstoff-, Energie- und Lohnindizes und gehe mit 2 geprüften Alternativlieferanten ins Gespräch.",
          en: "Benchmark raw-material, energy, and wage indices ahead of your next renewal and enter talks with 2 vetted backup suppliers.",
          tr: "Bir sonraki sözleşme yenilemesinden önce hammadde, enerji ve işçilik endekslerini analiz edin ve masaya 2 doğrulanmış alternatif tedarikçiyle oturun.",
        },
        artifact: {
          de: "Verhandlungs-Dossier mit Einspar-Nachweis",
          en: "Supplier Negotiation Brief & Savings Log",
          tr: "Tedarikçi Müzakere Dosyası & Tasarruf Kaydı",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Zoll-, Ursprungs- & CBAM-Compliance rechtssicher beherrschen",
          en: "Master Customs Origin, Export Control & CBAM Compliance",
          tr: "Gümrük Menşe, İhracat Kontrolü & CBAM Uyumunda Uzmanlaşma",
        },
        hours: 7,
        impact: {
          de: "Bußgelder & Lieferstopps verhindern",
          en: "Prevent fines & border holds",
          tr: "Cezaları ve gümrük beklemelerini önleme",
        },
        tools: ["ATLAS", "Lieferantenerklärungen", "CBAM-Meldebogen"],
        mission: {
          de: "Strukturiere einen sauberen Prüfprozess für Langzeit-Lieferantenerklärungen, Warentarifnummern und CBAM-Emissionsdaten.",
          en: "Set up a clean verification workflow for long-term supplier declarations, HS tariff codes, and CBAM emissions files.",
          tr: "Uzun dönem tedarikçi beyanları, GTİP/HS kodları ve CBAM emisyon verileri için denetlenebilir bir kontrol akışı kurun.",
        },
        artifact: {
          de: "Zoll- & CBAM-Prüfmatrix",
          en: "Customs & CBAM Compliance Checklist",
          tr: "Gümrük & CBAM Uyum Kontrol Matrisi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "SAP S/4HANA Key-User-Verantwortung übernehmen",
          en: "Step Into Official SAP S/4HANA Key-User Ownership",
          tr: "Resmi SAP S/4HANA Anahtar Kullanıcı Sorumluluğunu Üstlenme",
        },
        hours: 8,
        impact: {
          de: "Unersetzlich im Werk",
          en: "Irreplaceable plant backbone",
          tr: "Fabrikada vazgeçilmez omurga rolü",
        },
        tools: ["SAP S/4HANA MM/SD/FI", "Testfall-Katalog", "Berechtigungskonzept"],
        mission: {
          de: "Übernimm für deine Abteilung die Testfall-Abnahme und Prozessdokumentation beim nächsten ERP-Release oder Digitalisierungsprojekt.",
          en: "Own user-acceptance testing and workflow sign-off for your department during the next ERP release or rollout.",
          tr: "Bir sonraki ERP sürümü veya dijitalleşme projesinde departmanınızın kullanıcı kabul testlerini ve süreç onayını üstlenin.",
        },
        artifact: {
          de: "Abgenommener S/4HANA-Fachbereichs-Testkatalog",
          en: "Signed-Off S/4HANA UAT Suite",
          tr: "Onaylanmış S/4HANA Kullanıcı Kabul Test Paketi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Fachwirt (IHK) / Spezialisierung auf Strategischen Einkauf oder Supply Chain",
          en: "Advance to Strategic Buyer, Supply Chain Lead or IHK Fachwirt",
          tr: "Stratejik Satın Alma, Tedarik Zinciri Liderliği veya IHK Fachwirt Seviyesine Geçiş",
        },
        hours: 5,
        impact: {
          de: "60k–78k € Gehaltskorridor",
          en: "€60k–78k salary band",
          tr: "60k–78k € maaş koridoru",
        },
        tools: ["Industriefachwirt / Einkaufs-Zertifikat", "Working-Capital-KPIs"],
        mission: {
          de: "Wechsle konsequent von der Sachbearbeitung auf eine Stelle mit eigenem Einkaufsvolumen, Dispo-Verantwortung oder ERP-Projektleitung.",
          en: "Transition deliberately out of clerical order entry into a role owning direct spend, inventory KPIs, or ERP rollouts.",
          tr: "Evrak memurluğundan bilinçli biçimde çıkarak doğrudan satın alma hacmi, stok KPI'ı veya ERP proje sorumluluğu taşıyan bir role geçin.",
        },
        artifact: {
          de: "Einspar- & Prozess-Leistungsbilanz",
          en: "Savings & ERP Ownership Portfolio",
          tr: "Tasarruf & ERP Sahiplik Portfolyosu",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Strategischer / Technischer Einkäufer (Procurement Specialist)",
          en: "Strategic / Technical Buyer (Procurement Specialist)",
          tr: "Stratejik / Teknik Satın Alma Uzmanı",
        },
        overlap: 85,
        salaryDelta: "+12.000 € – 22.000 € / Jahr",
        riskDrop: "-44% Risiko",
        missing: ["Vertragswesen & Verhandlung", "Zeichnungs-/Werkstoff-Basics", "Should-Costing"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
      {
        target: {
          de: "ERP-Inhouse-Berater/in & S/4HANA-Prozessspezialist/in",
          en: "ERP Inhouse Consultant / S/4HANA Process Specialist",
          tr: "Kurum İçi ERP Danışmanı / S/4HANA Süreç Uzmanı",
        },
        overlap: 80,
        salaryDelta: "+18.000 € – 30.000 € / Jahr",
        riskDrop: "-46% Risiko",
        missing: ["SAP Customizing Basics", "SQL/Data Migration", "Requirements Engineering"],
        timeframe: {
          de: "90–120 Tage",
          en: "90–120 days",
          tr: "90–120 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "E-Rechnung",
        level: "Kritisch",
        title: {
          de: "B2B-E-Rechnungspflicht und KI-Belegleser machen reine Rechnungs- und Auftragserfassung überflüssig",
          en: "Mandatory B2B e-invoicing and AI document parsers eliminate manual order and invoice keying",
          tr: "Zorunlu B2B e-fatura ve AI belge okuyucular manuel sipariş ve fatura girişini ortadan kaldırıyor",
        },
        summary: {
          de: "Strukturierte XML-Rechnungen fließen direkt ins ERP; Sachbearbeiter ohne Analyse- oder Einkaufsfokus verlieren Aufgaben.",
          en: "Structured XML invoices flow straight into ERPs, shrinking clerical roles that lack sourcing or analytics scope.",
          tr: "Yapılandırılmış XML faturalar doğrudan ERP'ye akıyor; analiz veya satın alma odağı olmayan evrak rolleri hızla daralıyor.",
        },
        action: {
          de: "Melde dich im Betrieb freiwillig für die Stammdaten- und Workflow-Betreuung der E-Rechnungsstrecke.",
          en: "Volunteer inside your firm to co-own the master-data and exception rules for the e-invoicing pipeline.",
          tr: "Şirketinizde e-fatura hattının ana veri ve istisna kurallarını yönetmeye gönüllü olun.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Zoll & CBAM",
        level: "Chance",
        title: {
          de: "Export-Mittelstand zahlt Spitzengehälter für Industriekaufleute mit Zoll- und CBAM-Expertise",
          en: "Exporting SMEs pay top salaries for industrial clerks skilled in customs and CBAM reporting",
          tr: "İhracatçı KOBİ'ler gümrük ve CBAM karbon raporlaması bilen endüstriyel işletme uzmanlarına yüksek maaş ödüyor",
        },
        summary: {
          de: "Ab der regulären CBAM-Phase ab 2026 fehlen in Metall-, Maschinenbau- und Handelsbetrieben überall geschulte Fachkräfte.",
          en: "With definitive EU CBAM rules active in 2026, metal, machinery, and trading firms face an acute shortage of trained staff.",
          tr: "2026 kesinleşmiş AB CBAM kurallarıyla birlikte metal, makine ve ticaret şirketlerinde eğitimli uzman açığı zirve yaptı.",
        },
        action: {
          de: "Prüfe, ob dein Arbeitgeber Eisen, Stahl, Aluminium oder Komponenten aus Nicht-EU-Staaten importiert, und übernimm das Thema.",
          en: "Check whether your firm imports steel, aluminum, or fasteners from non-EU countries and step up to own CBAM data.",
          tr: "Şirketinizin AB dışından çelik, alüminyum veya bağlantı elemanları ithal edip etmediğini kontrol edin ve CBAM veri sahipliğini alın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "ERP-Wandel",
        level: "Hoch",
        title: {
          de: "Tausende Mittelständler migrieren vor Wartungsende auf S/4HANA oder moderne Cloud-ERPs",
          en: "Thousands of DACH mid-market manufacturers migrate to S/4HANA or cloud ERPs ahead of legacy cutoffs",
          tr: "Binlerce DACH üreticisi eski sistem destek sonu öncesi S/4HANA veya bulut ERP'ye geçiyor",
        },
        summary: {
          de: "Interne Key-User aus Einkauf, Vertrieb und Arbeitsvorbereitung steigen häufig direkt in gut bezahlte Inhouse-ERP-Rollen auf.",
          en: "Internal key users from purchasing, sales, and scheduling regularly step straight into high-paid inhouse ERP roles.",
          tr: "Satın alma, satış ve üretim planlamadan çıkan anahtar kullanıcılar doğrudan yüksek maaşlı kurum içi ERP rollerine yükseliyor.",
        },
        action: {
          de: "Dokumentiere einen fehleranfälligen ERP-Ablauf deiner Abteilung sauber als Soll-Prozess für das IT-Team.",
          en: "Map one error-prone ERP workflow in your team as a clean target process for internal IT.",
          tr: "Ekibinizdeki hataya açık bir ERP akışını dahili BT ekibi için temiz bir hedef süreç olarak haritalayın.",
        },
      },
    ],
    faqs: [
      {
        question: "Ist der Beruf Industriekaufmann / Industriekauffrau durch KI gefährdet?",
        answer: "Reine Datenerfassung im Vertriebsinnendienst und in der Kreditorenbuchhaltung ist stark automatisierbar. Wer sich jedoch auf Technischen Einkauf, Disposition/Supply Chain, Außenwirtschaft/Zoll oder SAP-Key-User-Aufgaben spezialisiert, ist im DACH-Mittelstand extrem gefragt.",
      },
      {
        question: "Was verdienen Industriekaufleute mit Weiterbildung oder Spezialisierung?",
        answer: "Während klassische Sachbearbeitung oft bei 40.000–48.000 € stagniert, liegen Strategische Einkäufer, Zoll-Spezialisten, Geprüfte Industriefachwirte (IHK) und ERP-Inhouse-Berater meist zwischen 58.000 € und 78.000 €.",
      },
      {
        question: "Welche Weiterbildung bringt nach der IHK-Ausbildung den größten Gehaltssprung?",
        answer: "Praxisnahe SAP S/4HANA- und Power-BI-Kompetenz kombiniert mit dem Geprüften Industriefachwirt / Fachwirt für Einkauf (IHK) oder einer gezielten Zoll-/Außenwirtschafts-Zertifizierung.",
      },
    ],
  }),

  buildCareerRole({
    slug: "elektroniker-automatisierung-handwerk",
    category: "engineering",
    badge: "Fachkraft & Meister",
    title: {
      de: "Elektroniker/in für Betriebstechnik & Gebäudeautomation",
      en: "Industrial & Building Automation Electrician (Journeyman & Master)",
      tr: "Endüstriyel Tesis & Bina Otomasyonu Elektrik Uzmanı / Usta",
    },
    summary: {
      de: "Keine KI zieht Leistungskabel, unterschreibt VDE-0100-Prüfprotokolle oder behebt Kurzschlüsse im laufenden Schaltschrank. Wer als Elektroniker oder Meister reale Schaltanlagen-Befugnis mit KI-gestützter SPS-/KNX-Diagnose, EPLAN-Automatisierung und Lastmanagement verbindet, gehört zu den Krisengewinnern.",
      en: "No AI pulls power cables, signs legally binding VDE 0100 safety protocols, or clears faults inside live switchgear. Electricians and master craftspeople who combine licensed field authority with AI-assisted PLC/KNX diagnostics, EPLAN automation, and load management command top pay.",
      tr: "Hiçbir yapay zekâ güç kablosu çekemez, yasal bağlayıcılığı olan VDE 0100 güvenlik protokollerini imzalayamaz veya enerjili panoda arıza gideremez. Saha yetkisini AI destekli PLC/KNX teşhisi, EPLAN otomasyonu ve yük yönetimiyle birleştiren elektrik uzmanları ve ustalar kriz döneminin en güçlü kazananlarıdır.",
    },
    salaryNow: "51.000 €",
    salaryAi: "69.000 €",
    uplift: "+35%",
    shiftBadge: {
      de: "Schaltplan → Smart-Grid & SPS",
      en: "Wiring → Smart Grid & PLC Lead",
      tr: "Pano Montajından Akıllı Şebeke & PLC'ye",
    },
    risk: 15,
    tasks: [
      {
        label: {
          de: "Material-Stücklisten abtippen, Aufmaß-Zettel übertragen & Standard-Wartungsberichte schreiben",
          en: "Typing material BOMs, transcribing paper site measurements & writing routine maintenance logs",
          tr: "Malzeme listelerini elle yazma, kağıt metraj notlarını aktarma ve rutin bakım raporları doldurma",
        },
        zone: "automate",
        pct: 78,
        tools: ["Sprach-zu-Bericht Apps", "EPLAN Stücklisten-Export", "Handwerks-ERP"],
        move: {
          de: "Diktiere Prüf- und Baustellenprotokolle direkt am Schaltschrank per Sprache ins System statt abends im Büro zu sitzen.",
          en: "Dictate inspection notes and material usage by voice right at the cabinet instead of typing paperwork after hours.",
          tr: "Akşam ofiste evrak yazmak yerine kontrol notlarını ve malzeme kullanımını doğrudan pano başında sesle sisteme aktarın.",
        },
      },
      {
        label: {
          de: "Wiederkehrende Standard-Schaltplanseiten & Klemmenpläne manuell kopieren",
          en: "Manually copying recurring circuit pages & terminal diagrams",
          tr: "Tekrarlayan standart devre şeması sayfalarını ve klemens planlarını elle kopyalama",
        },
        zone: "automate",
        pct: 72,
        tools: ["EPLAN Cogineer / Macros", "TIA Selection Tool"],
        move: {
          de: "Nutze Makro-Generatoren in EPLAN für Standard-Antriebe und investiere die Zeit in saubere Inbetriebnahme und Selektivität.",
          en: "Use EPLAN macro generators for standard motor feeders and spend saved hours on selectivity and commissioning.",
          tr: "Standart motor beslemeleri için EPLAN makro üreticilerini kullanın; kazandığınız süreyi seçicilik ve devreye almaya yatırın.",
        },
      },
      {
        label: {
          de: "SPS-Programme (TIA Portal / Codesys), Frequenzumrichter & Sicherheitssteuerungen debuggen",
          en: "Commissioning & debugging PLC logic (TIA Portal / Codesys), VFDs & safety relays",
          tr: "PLC yazılımlarını (TIA Portal / Codesys), frekans konvertörlerini ve emniyet rölelerini devreye alma ve hata ayıklama",
        },
        zone: "augment",
        pct: 26,
        tools: ["Siemens TIA Portal", "Codesys", "Simatic AI Assistant"],
        move: {
          de: "Lass Structured-Text-Bausteine per KI vorschlagen, aber prüfe Verriegelungen und Not-Halt-Ketten kompromisslos an der Anlage.",
          en: "Use AI copilot snippets for Structured Text boilerplate, then verify interlocks and E-stop chains strictly on the machine.",
          tr: "Structured Text şablonları için AI yardımcısını kullanın ama kilitlemeleri ve acil durdurma zincirlerini makine başında tavizsiz doğrulayın.",
        },
      },
      {
        label: {
          de: "Gebäudeautomation (KNX, BACnet, Modbus), PV-Speicher, Ladeinfrastruktur & § 14a EnWG steuern",
          en: "Integrating building automation (KNX, BACnet, Modbus), commercial PV storage, EV fleets & § 14a EnWG load control",
          tr: "Bina otomasyonu (KNX, BACnet, Modbus), ticari GES depolama, şarj filoları ve § 14a EnWG yük kontrolünü entegre etme",
        },
        zone: "augment",
        pct: 22,
        tools: ["ETS6 (KNX)", "Modbus TCP", "Energiemanagement-Systeme (EMS)"],
        move: {
          de: "Gewerbekunden brauchen Elektroniker, die Wallboxen, Wärmepumpen und Trafo-Spitzenlast intelligent per Modbus/KNX koppeln.",
          en: "Commercial sites urgently need specialists who link EV chargers, heat pumps, and peak-shaving storage over Modbus/KNX.",
          tr: "Ticari tesisler şarj istasyonlarını, ısı pompalarını ve trafo pik yük depolamasını Modbus/KNX üzerinden akıllıca bağlayan uzmanlar arıyor.",
        },
        selected: false,
      },
      {
        label: {
          de: "Arbeiten an Schaltanlagen, Mittelspannung, VDE 0100 / DGUV V3 Prüfung & Schaltberechtigung",
          en: "Physical switchgear work, medium-voltage switching, VDE 0100 / DGUV V3 sign-off & lockout-tagout",
          tr: "Fiziksel şalt sahası çalışması, orta gerilim manevra yetkisi ve VDE 0100 / DGUV V3 yasal test onayı",
        },
        zone: "moat",
        pct: 4,
        tools: ["VDE-Messgeräte", "Schaltberechtigung MS", "5 Sicherheitsregeln"],
        move: {
          de: "Gesetzliche Elektrofachkraft-Haftung, Freischalten im Rechenzentrum oder Werk und Messprotokoll-Unterschrift sind 100 % KI-immun.",
          en: "Licensed electrical sign-off, live isolation in data centers or factories, and legal safety liability are 100% AI-immune.",
          tr: "Yetkili elektrikçi imzası, veri merkezi veya fabrikada enerji kesme manevrası ve yasal güvenlik sorumluluğu %100 AI korumalıdır.",
        },
      },
      {
        label: {
          de: "Baustellen-/Instandhaltungsleitung, VOB-Nachträge & Konzessionsträger als Elektromeister/Techniker",
          en: "Site & maintenance leadership, VOB change-order negotiation & utility grid concession as Master Electrician",
          tr: "Elektrik Ustası (Meister) olarak şantiye/bakım liderliği, VOB ek iş müzakeresi ve şebeke kayıt yetkisi",
        },
        zone: "moat",
        pct: 7,
        tools: ["TREI-Schein", "VOB/B", "Meisterbrief / Staatlich gepr. Techniker"],
        move: {
          de: "Mit Meisterbrief oder TREI-Eintragung im Installateurverzeichnis besitzt du ein gesetzliches Markteintritts-Monopol.",
          en: "Holding a Master title or TREI grid-installer license gives you a legally protected market moat across DACH.",
          tr: "Ustalık belgesi (Meisterbrief) veya TREI şebeke kayıt lisansı size DACH pazarında yasayla korunan bir yetki tekeli sağlar.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Digitale Prüfprotokolle (VDE / DGUV V3) & LV-Kalkulation per KI beschleunigen",
          en: "Accelerate VDE Inspection Logs & VOB Tender Specs With AI",
          tr: "VDE Test Tutanaklarını & İhale Keşif Listelerini AI ile Hızlandırma",
        },
        hours: 5,
        impact: {
          de: "4 Std. Büro/Woche sparen",
          en: "4h/week less evening admin",
          tr: "Haftada 4 saat daha az büro işi",
        },
        tools: ["Messgeräte-Cloud-Export", "LV-Parser", "Sprachnotizen"],
        mission: {
          de: "Prüfe ein 80-seitiges Leistungsverzeichnis automatisiert auf versteckte Sonderpositionen, Nachtragspotenziale und fehlende Massen.",
          en: "Run an 80-page electrical tender spec through structured checks to flag hidden custom items and change-order levers.",
          tr: "80 sayfalık bir elektrik ihale şartnamesini yapılandırılmış kontrolden geçirerek gizli özel kalemleri ve ek iş fırsatlarını yakalayın.",
        },
        artifact: {
          de: "LV-Risiko- & Nachtrags-Checkliste",
          en: "Tender Risk & Change-Order Matrix",
          tr: "İhale Risk & Ek İş Kontrol Matrisi",
        },
      },
      {
        phase: 1,
        title: {
          de: "Industrielle Netzwerke, Modbus TCP & OPC UA sicher beherrschen",
          en: "Master Industrial Ethernet, Modbus TCP & OPC UA Diagnostics",
          tr: "Endüstriyel Ethernet, Modbus TCP & OPC UA Arıza Teşhisinde Uzmanlaşma",
        },
        hours: 7,
        impact: {
          de: "Brücke zwischen Elektrik & IT",
          en: "Bridge shopfloor & IT",
          tr: "Saha elektriği ile BT arasında köprü",
        },
        tools: ["Wireshark", "Modbus Poll", "Managed Switches"],
        mission: {
          de: "Koppeln und diagnostiziere einen Energiezähler, Wechselrichter oder Antrieb sauber über Modbus TCP / PROFINET inklusive VLAN-Trennung.",
          en: "Connect and troubleshoot a smart meter, inverter, or drive over Modbus TCP / PROFINET with clean VLAN isolation.",
          tr: "Akıllı sayaç, inverter veya sürücüyü temiz VLAN izolasyonuyla Modbus TCP / PROFINET üzerinden bağlayın ve teşhis edin.",
        },
        artifact: {
          de: "Geprüftes Bus- & Register-Protokoll",
          en: "Verified Bus & Register Commissioning Sheet",
          tr: "Doğrulanmış Haberleşme & Register Devreye Alma Formu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "SPS-Fehlersuche & Structured-Text-Bausteine im TIA Portal / Codesys",
          en: "PLC Fault Diagnostics & Structured Text Modules in TIA / Codesys",
          tr: "TIA Portal / Codesys İçinde PLC Arıza Teşhisi & Structured Text Modülleri",
        },
        hours: 9,
        impact: {
          de: "Stillstandszeiten halbieren",
          en: "Cut plant downtime by 50%",
          tr: "Tesis duruş sürelerini yarıya indirme",
        },
        tools: ["TIA Portal", "Codesys", "Structured Text (IEC 61131-3)"],
        mission: {
          de: "Baue einen sauber dokumentierten Diagnose- und Lastabwurf-Funktionsbaustein inklusive Klartext-Störmeldung am HMI.",
          en: "Write a clean diagnostics and peak-load-shedding PLC function block with plain-language HMI fault messages.",
          tr: "HMI ekranında açık arıza mesajları üreten temiz bir teşhis ve pik yük atma PLC fonksiyon bloğu yazın.",
        },
        artifact: {
          de: "Wiederverwendbarer IEC-61131-3-Baustein",
          en: "Reusable IEC 61131-3 Function Block",
          tr: "Yeniden Kullanılabilir IEC 61131-3 Fonksiyon Bloğu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Dynamisches Lastmanagement (§ 14a EnWG, Gewerbe-Speicher, Ladeflotte)",
          en: "Dynamic Commercial Load Management (§ 14a EnWG, Storage, EVs)",
          tr: "Dinamik Ticari Yük Yönetimi (§ 14a EnWG, Depolama, Şarj Filosu)",
        },
        hours: 7,
        impact: {
          de: "Boom-Markt Gewerbeenergie",
          en: "High-margin energy niche",
          tr: "Yüksek marjlı ticari enerji nişi",
        },
        tools: ["EMS-Controller", "KNX/BACnet", "Wandlermessung"],
        mission: {
          de: "Plane und parametriere eine Spitzenlastkappung, die verhindert, dass Ladesäulen und Wärmepumpen den Hausanschluss überlasten.",
          en: "Design and configure peak-shaving controls so EV chargers and heat pumps never trip the site's transformer limit.",
          tr: "Şarj istasyonları ve ısı pompalarının bina trafo sınırını aşmasını önleyen pik yük dengeleme kontrolünü kurgulayın.",
        },
        artifact: {
          de: "Mess- & Lastmanagement-Schema",
          en: "Metering & Load-Control Schematic",
          tr: "Ölçüm & Yük Yönetimi Şeması",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "Schaltberechtigung Mittelspannung (bis 30 kV) oder Rechenzentrums-Kritikalität",
          en: "Medium-Voltage Switching License (Up to 30 kV) or Data-Center Criticality",
          tr: "Orta Gerilim Manevra Yetkisi (30 kV) veya Veri Merkezi Kritik Altyapı Uzmanlığı",
        },
        hours: 8,
        impact: {
          de: "Spitzenlöhne in KRITIS & Cloud",
          en: "Top pay in data centers & grids",
          tr: "Veri merkezleri ve şebekede zirve ücret",
        },
        tools: ["MS-Schaltberechtigung", "USV/Netzersatzanlagen", "Thermografie"],
        mission: {
          de: "Erwirb die Schaltberechtigung für Trafostationen oder spezialisiere dich auf redundante USV-/Notstrom-Anlagen in Rechenzentren und Kliniken.",
          en: "Obtain medium-voltage switching certification or specialize in redundant UPS/generator systems for data centers and hospitals.",
          tr: "Trafo merkezleri için orta gerilim manevra sertifikası alın veya veri merkezleri ve hastanelerde yedekli UPS/jeneratör sistemlerinde uzmanlaşın.",
        },
        artifact: {
          de: "Schaltberechtigungs-Nachweis & Umschalt-Runbook",
          en: "MV Switching Certificate & Blackout Drill Log",
          tr: "OG Manevra Yetki Belgesi & Kesinti Tatbikat Kaydı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Meister / Industriemeister Elektrotechnik oder Projektleiter-Aufstieg",
          en: "Master Electrician / Industrial Master (IHK/HWK) or Project Lead",
          tr: "Elektrik Ustalık Belgesi (Meister IHK/HWK) veya Proje Liderliğine Yükseliş",
        },
        hours: 10,
        impact: {
          de: "65k–88k € oder eigener Betrieb",
          en: "€65k–88k or own high-margin firm",
          tr: "65k–88k € maaş veya kendi işletmeniz",
        },
        tools: ["Aufstiegs-BAföG", "VEFK-Verantwortung", "Nachkalkulation"],
        mission: {
          de: "Nutze das Aufstiegs-BAföG für Meister/Techniker, um Verantwortliche Elektrofachkraft (VEFK), Bauleiter oder Betriebsnachfolger zu werden.",
          en: "Leverage German Aufstiegs-BAföG funding for your Master/Technician credential to step into VEFK, site lead, or firm ownership.",
          tr: "Sorumlu Elektrik Uzmanı (VEFK), şantiye şefi veya işletme devralan konumuna geçmek için Aufstiegs-BAföG desteğiyle ustalık adımını atın.",
        },
        artifact: {
          de: "VEFK-/Projektleiter-Karrierefahrplan",
          en: "VEFK / Master Project-Lead Roadmap",
          tr: "VEFK / Usta Proje Liderliği Yol Haritası",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "SPS-Inbetriebnehmer / Automatisierungstechniker",
          en: "PLC Commissioning & Industrial Automation Specialist",
          tr: "PLC Devreye Alma & Endüstriyel Otomasyon Uzmanı",
        },
        overlap: 84,
        salaryDelta: "+14.000 € – 24.000 € / Jahr",
        riskDrop: "-25% Risiko",
        missing: ["TIA Portal / Codesys", "Safety PLC", "PROFINET / OPC UA"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
      {
        target: {
          de: "Rechenzentrums-Techniker (Data Center Critical Facilities) / VEFK",
          en: "Data Center Critical Facilities Engineer / Licensed Lead (VEFK)",
          tr: "Veri Merkezi Kritik Altyapı Uzmanı / Sorumlu Elektrik Lideri (VEFK)",
        },
        overlap: 86,
        salaryDelta: "+18.000 € – 32.000 € / Jahr",
        riskDrop: "-30% Risiko",
        missing: ["MS-Schaltberechtigung", "USV/Diesel-Redundanz", "BMS/BACnet"],
        timeframe: {
          de: "60–120 Tage",
          en: "60–120 days",
          tr: "60–120 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "KI-Rechenzentren",
        level: "Chance",
        title: {
          de: "KI-Boom selbst schafft massiven Mangel an Elektronikern für Rechenzentren, Trafos und USV-Anlagen",
          en: "The AI boom itself creates a massive shortage of electricians for data centers, transformers, and UPS plants",
          tr: "Yapay zekâ patlamasının bizzat kendisi veri merkezleri, trafolar ve UPS tesisleri için dev bir elektrik uzmanı açığı yaratıyor",
        },
        summary: {
          de: "Rund um Frankfurt, Berlin, München und Zürich zahlen Rechenzentrumsbetreiber Spitzenlöhne für Betriebselektroniker mit Schaltberechtigung.",
          en: "Around Frankfurt, Berlin, Munich, and Zurich, hyperscale data centers pay premium packages for licensed switchgear electricians.",
          tr: "Frankfurt, Berlin, Münih ve Zürih çevresinde veri merkezi işletmecileri orta gerilim yetkili elektrik uzmanlarına rekor paketler sunuyor.",
        },
        action: {
          de: "Prüfe Weiterbildungen zur Mittelspannungs-Schaltberechtigung (10–30 kV) – der schnellste Gehaltshebel im Beruf.",
          en: "Check training dates for medium-voltage switching certification (10–30 kV) — the fastest pay lever in the trade.",
          tr: "Meslekteki en hızlı maaş kaldıracı olan orta gerilim manevra sertifikası (10–30 kV) eğitim tarihlerini inceleyin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Energiewende",
        level: "Chance",
        title: {
          de: "§ 14a EnWG und dynamische Stromtarife machen EMS-/KNX-Systemintegratoren zu den gefragtesten Handwerkern",
          en: "§ 14a EnWG grid rules and dynamic tariffs make EMS/KNX integrators the most sought-after electrical specialists",
          tr: "§ 14a EnWG şebeke kuralları ve dinamik tarifeler, EMS/KNX sistem entegratörlerini en çok aranan uzmanlar haline getiriyor",
        },
        summary: {
          de: "Reines Kabelziehen bringt Standardlohn – die Kopplung von Zählerschrank, Speicher, Wärmepumpe und Ladelast bringt Projektleiter-Margen.",
          en: "Basic cable pulling pays standard wages; commissioning smart meters, storage, heat pumps, and EV load control commands premium rates.",
          tr: "Sadece kablo çekmek standart ücret getirir; akıllı sayaç, depolama, ısı pompası ve şarj yükünü entegre etmek ise proje lideri kazancı sağlar.",
        },
        action: {
          de: "Richte ein Testbrett mit Smart-Meter-Gateway/Modbus-Zähler und lokalem EMS-Controller in der Werkstatt ein.",
          en: "Set up a bench test rig linking a Modbus meter and local EMS controller inside your workshop.",
          tr: "Atölyede bir Modbus sayacı ile yerel EMS kontrolcüsünü birbirine bağlayan bir test panosu kurun.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Nachfolge",
        level: "Hoch",
        title: {
          de: "Tausende profitable Elektro-Meisterbetriebe im DACH-Raum suchen bis 2028 technisch fitte Nachfolger",
          en: "Thousands of profitable DACH electrical contracting firms seek tech-fluent master successors by 2028",
          tr: "DACH bölgesinde binlerce kârlı elektrik taahhüt işletmesi 2028'e kadar teknolojiye hâkim usta halefler arıyor",
        },
        summary: {
          de: "Wer Meisterbrief und KI-gestützte Büro-/Kalkulationsprozesse kombiniert, übernimmt volle Auftragsbücher bei minimalem Overhead.",
          en: "Masters who pair field licenses with AI-automated quoting and invoicing can acquire full order books with lean office overhead.",
          tr: "Ustalık yetkisini AI destekli teklif ve faturalama otomasyonuyla birleştirenler, düşük ofis yüküyle dolu sipariş defterlerini devralabiliyor.",
        },
        action: {
          de: "Informiere dich über Aufstiegs-BAföG (bis zu 75 % Zuschuss für Meister-/Technikerkosten in Deutschland).",
          en: "Review German Aufstiegs-BAföG grants covering up to 75% of Master or State-Certified Technician tuition.",
          tr: "Almanya'da ustalık ve teknikerlik eğitim giderlerinin %75'ine kadarını hibe olarak karşılayan Aufstiegs-BAföG desteğini inceleyin.",
        },
      },
    ],
    faqs: [
      {
        question: "Wie krisen- und KI-sicher ist Elektroniker/in für Betriebstechnik oder Energie- und Gebäudetechnik?",
        answer: "Mit einem Automatisierungsrisiko von rund 15 % gehört der Beruf zu den sichersten im gesamten DACH-Raum: Physische Montage, Fehlersuche vor Ort und gesetzlich vorgeschriebene VDE-Prüfungen durch eingetragene Elektrofachkräfte sind nicht durch KI ersetzbar – gleichzeitig treibt der Ausbau von KI-Rechenzentren und Stromnetzen die Nachfrage massiv an.",
      },
      {
        question: "Was verdienen Elektroniker, SPS-Techniker und Elektromeister 2026?",
        answer: "Gesellen starten meist bei 44.000–54.000 €. Mit Spezialisierung auf SPS/Inbetriebnahme, Mittelspannung, Rechenzentren oder als Industriemeister / Verantwortliche Elektrofachkraft (VEFK) steigen die Gehälter auf 64.000 € bis über 85.000 €.",
      },
      {
        question: "Wie hilft KI konkret im Elektrohandwerk und in der Betriebstechnik?",
        answer: "Vor allem im Büro und bei der Diagnose: Leistungsverzeichnisse prüfen, Angebote kalkulieren, VDE-/Wartungsberichte per Sprache diktieren, EPLAN-Makros generieren und komplexe SPS-Fehlercodes oder Herstellerhandbücher in Sekunden durchsuchen.",
      },
    ],
  }),

  buildCareerRole({
    slug: "shk-waermepumpen-klimatechnik",
    category: "engineering",
    badge: "Handwerk & Energie",
    title: {
      de: "Anlagenmechaniker/in SHK, Wärmepumpen & Klimatechnik",
      en: "HVAC, Heat Pump & Hydronics Specialist (SHK Craft & Master)",
      tr: "Isıtma, Isı Pompası & İklimlendirme (SHK) Sistem Uzmanı",
    },
    summary: {
      de: "Wärmewende, Altbau-Hydraulik und Rechenzentrums-Kühlung machen SHK- und Kältefachkräfte zum engsten Flaschenhals im DACH-Raum. KI übernimmt 3D-Raumscan-Heizlasten, Angebotskalkulation und KfW-Förderanträge – Kundendienst-Spezialisten, Systemplaner und Meister erzielen Rekordlöhne.",
      en: "Heat-pump retrofits, complex hydronics, and data-center cooling make HVAC and refrigeration technicians DACH's tightest bottleneck trade. AI handles 3D LiDAR heat loads, quoting, and KfW grant paperwork — letting field specialists, planners, and masters capture record pay.",
      tr: "Isı dönüşümü, eski bina hidronik dengesi ve veri merkezi soğutması; SHK ve soğutma uzmanlarını DACH bölgesinin en kritik darboğaz mesleği yaptı. AI; 3B taramalı ısı yükü hesabını, tekliflendirmeyi ve KfW hibe evraklarını üstlenirken sistem planlayıcıları ve ustalar rekor kazanç sağlıyor.",
    },
    salaryNow: "49.000 €",
    salaryAi: "68.000 €",
    uplift: "+39%",
    shiftBadge: {
      de: "Kessel-Tausch → Energie-Systembau",
      en: "Boiler Swap → Smart Hydronics",
      tr: "Kazan Değişiminden Akıllı Enerji Sistemine",
    },
    risk: 14,
    tasks: [
      {
        label: {
          de: "Handaufmaß vom Papier abtippen, Standard-Angebote kalkulieren & Wartungszettel ausfüllen",
          en: "Transcribing paper room measurements, typing standard quotes & filling paper service slips",
          tr: "Kağıt üzerindeki oda ölçülerini aktarma, standart teklif yazma ve servis fişi doldurma",
        },
        zone: "automate",
        pct: 80,
        tools: ["iPad LiDAR Raumscan", "Autarc / Heizreport", "Digitale Monteur-App"],
        move: {
          de: "Erfasse Bestandsgebäude in 15 Minuten per Smartphone-LiDAR-Scan statt stundenlang Heizkörper und Fenster abzumessen.",
          en: "Capture existing buildings in 15 minutes via LiDAR room scans instead of measuring radiators and windows manually.",
          tr: "Radyatör ve pencereleri saatlerce elle ölçmek yerine mevcut binaları 15 dakikada LiDAR oda taramasıyla dijitale aktarın.",
        },
      },
      {
        label: {
          de: "KfW-/BEG-Förderformulare, BnD-/BzA-Nummern & Hersteller-Stücklisten zusammenstellen",
          en: "Assembling KfW/BEG subsidy forms, confirmation codes & standard manufacturer BOMs",
          tr: "KfW/BEG teşvik formlarını, onay kodlarını ve standart üretici malzeme listelerini hazırlama",
        },
        zone: "automate",
        pct: 76,
        tools: ["Förder-Automatisierung", "SHK-Großhandels-Schnittstelle (IDS)"],
        move: {
          de: "Automatisiere Fördernachweise und Großhandels-Warenkörbe, damit du auf der Baustelle und in der Systemauslegung glänzt.",
          en: "Automate grant documentation and wholesaler cart exports so your hours go into system sizing and clean commissioning.",
          tr: "Hibe evraklarını ve toptancı sepet aktarımlarını otomatikleştirin; mesainizi doğru sistem boyutlandırma ve devreye almaya ayırın.",
        },
      },
      {
        label: {
          de: "Raumweise Heizlast (DIN EN 12831) & hydraulischen Abgleich (Verfahren B) exakt auslegen",
          en: "Running room-by-room heat loads (DIN EN 12831) & precision hydronic balancing (Method B)",
          tr: "Oda bazlı ısı yükü hesabını (DIN EN 12831) ve hassas hidrolik dengelemeyi (Yöntem B) kurgulama",
        },
        zone: "augment",
        pct: 31,
        tools: ["3D-Heizlast-Software", "Ventil-Auslegung", "Vorlauftemperatur-Check"],
        move: {
          de: "Überdimensionierte Wärmepumpen takten sich kaputt – wer Vorlauftemperatur und Hydraulik exakt trifft, vermeidet teure Reklamationen.",
          en: "Oversized heat pumps short-cycle to death — nailing supply temperatures and hydronics prevents costly callbacks.",
          tr: "Aşırı büyük seçilen ısı pompaları sık dur-kalk yaparak arızalanır; gidiş suyu sıcaklığını ve hidroliği tam tutturan uzman pahalı şikâyetleri önler.",
        },
      },
      {
        label: {
          de: "Wärmepumpen-Regelung, Heizkurven, SG-Ready/PV-Überschuss & Fernwartung optimieren",
          en: "Tuning heat-pump curves, COP telemetry, SG-Ready PV integration & remote diagnostics",
          tr: "Isı pompası eğrilerini, COP telemetrisini, SG-Ready GES entegrasyonunu ve uzaktan arıza teşhisini optimize etme",
        },
        zone: "augment",
        pct: 26,
        tools: ["Hersteller-Cloud-Diagnose", "Modbus/EEBus", "JAZ/COP-Monitoring"],
        move: {
          de: "Löse 40 % aller Winter-Störungsmeldungen per Fern-Telemetrie an der Heizkurve, ohne umsonst im Transporter rauszufahren.",
          en: "Resolve 40% of winter comfort complaints remotely via telemetry and curve tuning without burning van windshield time.",
          tr: "Kış konfor şikâyetlerinin %40'ını servis aracıyla yola çıkmadan uzaktan telemetri ve eğri ayarıyla çözün.",
        },
        selected: false,
      },
      {
        label: {
          de: "Rohrleitungsbau, Hartlöten, Kältemittel-Kreisläufe (R290/F-Gase) & Altbau-Einbringung vor Ort",
          en: "Complex pipefitting, brazing, R290/F-gas refrigerant circuits & tight retrofit installation on site",
          tr: "Sahada borulama, sert lehim, R290/F-gaz soğutucu akışkan devreleri ve eski bina montajı",
        },
        zone: "moat",
        pct: 4,
        tools: ["Kälteschein Kat. I", "Press-/Löttechnik", "Dichtheitsprüfung"],
        move: {
          de: "Enge Heizungskeller, Propan-Sicherheitszonen (R290) und Kältekreis-Eingriffe mit Zertifikat kann kein Roboter übernehmen.",
          en: "Cramped historic basements, R290 propane safety zones, and certified refrigerant work are completely beyond robotics.",
          tr: "Dar bodrum kazan daireleri, R290 propan güvenlik bölgeleri ve sertifikalı soğutucu akışkan müdahalesi robotların tamamen dışındadır.",
        },
      },
      {
        label: {
          de: "Gewerbekälte, Großwärmepumpen, Trinkwasserhygiene (VDI 6023) & SHK-Meisterverantwortung",
          en: "Commercial cooling, industrial heat pumps, potable-water hygiene (VDI 6023) & SHK Master sign-off",
          tr: "Ticari soğutma, endüstriyel ısı pompaları, içme suyu hijyeni (VDI 6023) ve SHK Ustalık yetkisi",
        },
        zone: "moat",
        pct: 6,
        tools: ["SHK-Meisterbrief", "VDI 6023 / DVGW", "Großkälte-Technik"],
        move: {
          de: "Gewerbekälte, Kliniken und Quartiers-Wärmepumpen zahlen die höchsten Stundensätze im gesamten technischen Handwerk.",
          en: "Commercial refrigeration, hospital HVAC, and district heat pumps pay the highest hourly margins across all building trades.",
          tr: "Ticari soğutma, hastane iklimlendirmesi ve bölgesel ısı pompaları tüm yapı meslekleri içinde en yüksek saatlik marjı öder.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "3D-Scan-Heizlast & digitaler Hydraulischer Abgleich in 30 Minuten",
          en: "3D LiDAR Heat-Load & Digital Hydronic Balancing in 30 Minutes",
          tr: "30 Dakikada 3B LiDAR Isı Yükü Hesabı & Dijital Hidrolik Dengeleme",
        },
        hours: 6,
        impact: {
          de: "3x schnellere Systemplanung",
          en: "3x faster system sizing",
          tr: "3 kat hızlı sistem boyutlandırma",
        },
        tools: ["LiDAR App", "DIN EN 12831 Tool", "Abgleich-Protokoll"],
        mission: {
          de: "Nimm ein reales Einfamilien- oder Mehrfamilienhaus per Scan auf und erstelle ein förderfähiges Verfahren-B-Abgleichprotokoll.",
          en: "Scan a real residential building via tablet and generate a subsidy-compliant Method B hydronic balancing report.",
          tr: "Gerçek bir konutu tabletle tarayın ve hibe şartlarına tam uyumlu Yöntem B hidrolik dengeleme protokolü üretin.",
        },
        artifact: {
          de: "Förderfähiges Heizlast- & Hydraulikpaket",
          en: "Subsidy-Ready Heat-Load & Hydronics Pack",
          tr: "Hibeye Hazır Isı Yükü & Hidrolik Dosyası",
        },
      },
      {
        phase: 1,
        title: {
          de: "Kälteschein Kategorie I & Umgang mit natürlichen Kältemitteln (R290)",
          en: "Category I F-Gas Certification & Natural Refrigerant (R290) Safety",
          tr: "Kategori I F-Gaz Sertifikası & Doğal Soğutucu Akışkan (R290) Güvenliği",
        },
        hours: 10,
        impact: {
          de: "Sofort +6.000–10.000 € Marktwert",
          en: "+€6k–10k instant pay bump",
          tr: "Anında +6.000–10.000 € maaş artışı",
        },
        tools: ["ChemKlimaschutzV Kat. I", "R290 Sicherheitskonzept", "Lecksuchtechnik"],
        mission: {
          de: "Erwirb die Sachkunde für Kältemittelkreisläufe und beherrsche Aufstell- und Schutzbereiche für Propan-Wärmepumpen im Bestand.",
          en: "Earn Category I refrigerant certification and master urban clearance rules for R290 propane monoblock installations.",
          tr: "Kategori I soğutucu akışkan yetki belgesini alın ve şehir içi binalarda R290 propan ısı pompası güvenlik mesafelerinde uzmanlaşın.",
        },
        artifact: {
          de: "Sachkundenachweis & R290-Aufstell-Checkliste",
          en: "Refrigerant License & R290 Siting Checklist",
          tr: "Yetki Belgesi & R290 Yerleşim Kontrol Listesi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Smart-Home-/PV-Kopplung (Modbus, SG-Ready, EEBus) sauber einrichten",
          en: "Commission Smart PV/EMS Integration (Modbus, SG-Ready, EEBus)",
          tr: "Akıllı GES/EMS Entegrasyonunu (Modbus, SG-Ready, EEBus) Devreye Alma",
        },
        hours: 6,
        impact: {
          de: "Kunden-Begeisterung & Upsell",
          en: "High-margin system upsell",
          tr: "Yüksek marjlı sistem ek satışı",
        },
        tools: ["Modbus TCP", "PV-Wechselrichter-Kopplung", "Pufferspeicher-Logik"],
        mission: {
          de: "Verbinde eine Wärmepumpe sauber mit einem Energiemanagementsystem, sodass PV-Überschuss thermisch gespeichert wird ohne Takten.",
          en: "Link a heat pump to a home energy manager so solar surplus charges thermal buffers cleanly without short-cycling.",
          tr: "Güneş enerjisi fazlasını sık dur-kalk yaptırmadan termal tankta depolamak için ısı pompasını enerji yönetim sistemine bağlayın.",
        },
        artifact: {
          de: "Inbetriebnahme-Vorlage PV + Wärmepumpe",
          en: "PV + Heat-Pump Commissioning Playbook",
          tr: "GES + Isı Pompası Devreye Alma Rehberi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Ferndiagnose & Jahresarbeitszahl-(JAZ)-Optimierung im Kundendienst",
          en: "Remote Telemetry Diagnostics & Seasonal COP Optimization",
          tr: "Uzaktan Telemetri Teşhisi & Mevsimsel Performans (COP/JAZ) Optimizasyonu",
        },
        hours: 6,
        impact: {
          de: "Spitzen-Kundendiensttechniker",
          en: "Lead service-tech tier",
          tr: "Baş servis teknisyeni kademesi",
        },
        tools: ["Cloud-Serviceportal", "Volumenstrom-/Delta-T-Analyse"],
        mission: {
          de: "Analysiere 5 laufende Bestandsanlagen nach Heizstab-Einsatz, Taktfrequenz und Spreizung und steigere die reale JAZ über 4,0.",
          en: "Audit 5 live installations for backup-heater hours, cycle counts, and delta-T to push seasonal COP above 4.0.",
          tr: "Canlıdaki 5 tesisi elektrikli ısıtıcı süresi, çevrim sayısı ve sıcaklık farkı açısından inceleyip mevsimsel verimi 4,0 üzerine çıkarın.",
        },
        artifact: {
          de: "JAZ-Optimierungs- & Wartungsprotokoll",
          en: "COP Tuning & Remote Maintenance Report",
          tr: "COP İyileştirme & Uzaktan Bakım Raporu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "Gewerbekälte, RLT-Klima oder Quartiers-/Industrie-Großwärmepumpen",
          en: "Scale Into Commercial HVAC, Cleanrooms, or Data-Center Cooling",
          tr: "Ticari İklimlendirme, Temiz Oda veya Veri Merkezi Soğutmasına Ölçeklenme",
        },
        hours: 8,
        impact: {
          de: "Krisensicherer Industrie-Tarif",
          en: "Recession-proof industrial pay",
          tr: "Krize dayanıklı endüstriyel ücret",
        },
        tools: ["Kaltwassersätze", "GLT/BACnet", "VDI 6022 / VDI 6023"],
        mission: {
          de: "Erarbeite dir Praxis an Kaltwassersätzen, Lüftungsanlagen (VDI 6022) oder Kaskaden-Wärmepumpen ab 100 kW Heiz-/Kühlleistung.",
          en: "Build hands-on fluency on chillers, VDI 6022 air-handling units, or cascaded heat pumps above 100 kW capacity.",
          tr: "100 kW üzeri chiller grupları, VDI 6022 klima santralleri veya kaskad ısı pompalarında saha uzmanlığı kazanın.",
        },
        artifact: {
          de: "Gewerbe-Inbetriebnahme- & Hygiene-Nachweis",
          en: "Commercial Chiller/AHU Commissioning Log",
          tr: "Ticari Chiller/Klima Santrali Devreye Alma Kaydı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "SHK-Meister / Projektleiter TGA oder digital schlanker Fachbetrieb",
          en: "SHK Master / MEP Project Manager or Lean Digital Contracting Firm",
          tr: "SHK Ustalık Belgesi / Mekanik Tesisat Proje Liderliği veya Dijital İşletme",
        },
        hours: 9,
        impact: {
          de: "68k–92k € Projektleiter/Meister",
          en: "€68k–92k master / PM income",
          tr: "68k–92k € usta / proje müdürü geliri",
        },
        tools: ["SHK-Meisterprüfung", "VOB-Kalkulation", "Digitale Baustellenakte"],
        mission: {
          de: "Kombiniere Meisterkonzession (Gas/Wasser) mit voll digitalisierter Vor-Ort-Aufnahme, um Großprojekte oder einen Nachfolgebetrieb zu führen.",
          en: "Combine your SHK Master license with paperless AI quoting to run major MEP projects or acquire a retiring owner's firm.",
          tr: "Büyük mekanik projeleri yönetmek veya devredilen bir işletmeyi satın almak için SHK ustalık yetkisini kağıtsız AI tekliflendirmeyle birleştirin.",
        },
        artifact: {
          de: "TGA-Projektleiter- & Nachkalkulations-System",
          en: "MEP Project Margin & Handover Blueprint",
          tr: "Mekanik Proje Marj & Teslimat Sistemi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Kälteanlagenbauer / Service-Spezialist Rechenzentrums- & Industriekühlung",
          en: "Data-Center & Industrial Refrigeration Specialist",
          tr: "Veri Merkezi & Endüstriyel Soğutma Sistem Uzmanı",
        },
        overlap: 82,
        salaryDelta: "+14.000 € – 24.000 € / Jahr",
        riskDrop: "-28% Risiko",
        missing: ["Kälteschein Kat. I", "Kaltwassersätze / Freikühlung", "GLT/BACnet"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
      {
        target: {
          de: "TGA-Projektleiter/in & Technischer Systemplaner Wärmepumpen",
          en: "MEP Project Manager / Heat-Pump System Planner",
          tr: "Mekanik Tesisat (TGA) Proje Yöneticisi / Isı Pompası Planlayıcısı",
        },
        overlap: 84,
        salaryDelta: "+16.000 € – 28.000 € / Jahr",
        riskDrop: "-25% Risiko",
        missing: ["SHK-Meister / Techniker", "VOB/B Nachtragsmanagement", "BIM/Linear Basics"],
        timeframe: {
          de: "90–180 Tage",
          en: "90–180 days",
          tr: "90–180 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Kältetechnik",
        level: "Chance",
        title: {
          de: "Flüssigkeitskühlung für KI-Server und Industriekälte treibt Gehälter für Kälteschein-Inhaber auf Rekordhoch",
          en: "Liquid cooling for AI servers and industrial chillers pushes certified refrigeration pay to record highs",
          tr: "AI sunucuları için sıvı soğutma ve endüstriyel chiller talebi sertifikalı soğutma uzmanlarının maaşlarını zirveye taşıyor",
        },
        summary: {
          de: "SHK-Fachkräfte mit Kälteschein Kategorie I werden von Rechenzentren, Pharmawerken und Wärmepumpen-Herstellern umworben.",
          en: "HVAC technicians holding Category I F-gas licenses are fiercely courted by data centers, pharma plants, and OEM service fleets.",
          tr: "Kategori I sertifikalı SHK teknisyenleri veri merkezleri, ilaç fabrikaları ve ısı pompası üretici servisleri tarafından kapışılıyor.",
        },
        action: {
          de: "Frage deinen Arbeitgeber nach Kostenübernahme für den Kälteschein Kat. I – die Investition amortisiert sich in wenigen Monaten.",
          en: "Ask your employer to sponsor your Category I refrigerant certification — the ROI pays back within months.",
          tr: "İşvereninizden Kategori I soğutucu akışkan sertifikası sponsorluğu isteyin; yatırım birkaç ayda kendini amorti eder.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Planungstools",
        level: "Hoch",
        title: {
          de: "LiDAR-Raumscans halbieren Vor-Ort-Termine bei Bestands-Wärmepumpen – Handwerksbetriebe skalieren Angebote",
          en: "LiDAR room scans halve site-survey time on heat-pump retrofits as digital SHK firms scale quotes",
          tr: "LiDAR oda taramaları ısı pompası keşif süresini yarıya indiriyor — dijitalleşen SHK işletmeleri teklif hacmini katlıyor",
        },
        summary: {
          de: "Moderne SHK-Betriebe schicken Kunden vorab digitale Datenerfassung und gewinnen Aufträge durch sofortige Förder- und Hydraulik-Klarheit.",
          en: "Tech-enabled SHK contractors pre-qualify homes digitally and win bids fast with instant subsidy and hydronic clarity.",
          tr: "Modern SHK firmaları binaları dijital ön taramadan geçirip anında hibe ve hidrolik netliği sunarak ihaleleri kazanıyor.",
        },
        action: {
          de: "Teste beim nächsten Aufmaß eine LiDAR-gestützte Heizlast-App parallel zum klassischen Maßband.",
          en: "Test a LiDAR heat-load app alongside your tape measure on your very next residential site survey.",
          tr: "Bir sonraki keşfinizde klasik şerit metrenin yanında LiDAR destekli bir ısı yükü uygulamasını deneyin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Werkskundendienst",
        level: "Chance",
        title: {
          de: "Wärmepumpen-Hersteller bauen eigene Werkskundendienste mit 60.000–74.000 € Jahresgehalt + Firmenwagen aus",
          en: "Heat-pump OEMs expand factory field-service teams paying €60k–74k plus company vehicle",
          tr: "Isı pompası üreticileri 60.000–74.000 € maaş + şirket aracıyla kendi fabrika saha servis ağlarını büyütüyor",
        },
        summary: {
          de: "Für erfahrene Kundendiensttechniker ohne Baustellen-Schlepperei ist der OEM-Werkskundendienst eine lukrative Alternative.",
          en: "Factory commissioning and diagnostics roles offer seasoned techs higher pay without heavy boiler-hauling.",
          tr: "Üretici devreye alma ve arıza teşhis rolleri, deneyimli teknisyenlere ağır kazan taşıma olmadan yüksek gelir sunuyor.",
        },
        action: {
          de: "Vertiefe dein Wissen in Regelungstechnik, Kältekreis-Messung und Bus-Kommunikation für den Sprung in den Spezialservice.",
          en: "Sharpen your control-board, superheat/subcooling, and Modbus skills to qualify for specialist OEM service.",
          tr: "Üretici uzman servisine geçmek için kontrol kartı, aşırı kızdırma/soğutma ölçümü ve Modbus becerilerinizi derinleştirin.",
        },
      },
    ],
    faqs: [
      {
        question: "Kann KI Anlagenmechaniker SHK oder Kältetechniker ersetzen?",
        answer: "Nein – mit rund 14 % Automatisierungsrisiko ist SHK einer der sichersten Berufe überhaupt. Rohre verlegen, Bestandsgebäude umbauen, Trinkwasserhygiene sichern und Kältekreise warten bleibt reine Facharbeit vor Ort. KI nimmt lediglich ungeliebte Büro-, Aufmaß- und Förderarbeit ab.",
      },
      {
        question: "Was verdient man im Bereich SHK, Wärmepumpen & Klimatechnik 2026?",
        answer: "Klassische Montage liegt meist bei 42.000–52.000 €. Spezialisierte Kundendiensttechniker (Wärmepumpe/Kälte), Werkskundendienstler, TGA-Projektleiter und angestellte SHK-Meister verdienen im DACH-Raum 60.000 € bis über 82.000 €.",
      },
      {
        question: "Welche Zusatzqualifikation lohnt sich nach der SHK-Ausbildung am meisten?",
        answer: "Der Kälteschein Kategorie I, die Berechtigung für Elektroarbeiten im SHK-Handwerk (Elektrofachkraft für festgelegte Tätigkeiten), hydraulische Auslegung nach DIN EN 12831 sowie der SHK-Meister oder Staatlich geprüfte HLK-Techniker.",
      },
    ],
  }),

  buildCareerRole({
    slug: "technischer-produktdesigner-cad",
    category: "engineering",
    badge: "CAD & Konstruktion",
    title: {
      de: "Technische/r Produktdesigner/in (3D-CAD & PLM)",
      en: "Technical Product Designer & 3D CAD / PLM Specialist",
      tr: "Teknik Ürün Tasarımcısı (3B CAD, Tolerans & PLM)",
    },
    summary: {
      de: "2D-Zeichnungsableitungen, Normteil-Platzierung und einfache Stücklisten-Pflege werden in Siemens NX, SolidWorks und Creo rasant automatisiert. Hoch gefragt bleiben Produktdesigner, die parametrische Master-Modelle, ISO-GPS-Tolerierung, fertigungsgerechtes Design (DFM) und saubere PLM-Daten beherrschen.",
      en: "2D drawing derivations, standard fastener placement, and routine BOM edits are automating fast inside Siemens NX, SolidWorks, and Creo. High value concentrates in parametric master models, ISO GPS geometric tolerancing, design for manufacturability (DFM), and clean PLM governance.",
      tr: "2B teknik resim türetme, standart bağlantı elemanı yerleştirme ve rutin ürün ağacı (BOM) düzenlemeleri Siemens NX, SolidWorks ve Creo içinde hızla otomatikleşiyor. Yüksek değer; parametrik ana modeller, ISO GPS geometrik toleranslandırma, üretime uygun tasarım (DFM) ve temiz PLM yönetiminde toplanıyor.",
    },
    salaryNow: "50.000 €",
    salaryAi: "67.000 €",
    uplift: "+34%",
    shiftBadge: {
      de: "2D-Ableitung → Parametrik & PLM",
      en: "2D Drafting → Parametric & PLM",
      tr: "2B Çizimden Parametrik & PLM Mimarisine",
    },
    risk: 47,
    tasks: [
      {
        label: {
          de: "2D-Fertigungszeichnungen bemaßen, Schnittansichten ableiten & Schriftköpfe pflegen",
          en: "Dimensioning routine 2D shop drawings, cutting standard views & updating title blocks",
          tr: "Rutin 2B imalat resimlerini ölçülendirme, standart kesit alma ve antet güncelleme",
        },
        zone: "automate",
        pct: 84,
        tools: ["Model-Based Definition (MBD)", "CAD Drawing Automation", "NX/SolidWorks API"],
        move: {
          de: "Reines ‚Zeichnen nach Zuruf‘ schrumpft stark – wechsle auf Model-Based Definition (PMI am 3D-Modell) und Toleranzketten.",
          en: "Pure 2D drafting on command is shrinking fast — shift toward 3D Model-Based Definition (PMI) and tolerance stacks.",
          tr: "Talimatla salt 2B çizim yapma dönemi kapanıyor; 3B Model Tabanlı Tanımlama (PMI) ve tolerans zinciri analizine geçin.",
        },
      },
      {
        label: {
          de: "Normteile einbauen, Varianten kopieren & Stücklisten manuell ins ERP übertragen",
          en: "Placing standard fasteners, cloning simple variants & manually syncing BOMs to ERP",
          tr: "Standart civata/parça yerleştirme, basit varyant kopyalama ve ürün ağacını ERP'ye elle aktarma",
        },
        zone: "automate",
        pct: 81,
        tools: ["Teamcenter / Windchill", "Tacton / DriveWorks Konfiguratoren"],
        move: {
          de: "Baue regelbasierte CAD-Konfiguratoren statt 30 ähnliche Kunden-Baugruppen von Hand umzukopieren.",
          en: "Build rule-based CAD configurators instead of manually cloning 30 near-identical customer assemblies.",
          tr: "Birbirine benzeyen 30 müşteri montajını elle kopyalamak yerine kural tabanlı CAD konfigüratörleri kurun.",
        },
      },
      {
        label: {
          de: "Parametrische Großbaugruppen, Skelettmodelle & Generative-Design-Topologien aufbauen",
          en: "Architecting parametric master assemblies, skeleton models & generative topology studies",
          tr: "Parametrik ana montajlar, iskelet modeller ve üretken tasarım (generative) topoloji çalışmaları kurma",
        },
        zone: "augment",
        pct: 35,
        tools: ["Siemens NX / Creo / SolidWorks", "nTop / Fusion Generative", "FEM-Vorcheck"],
        move: {
          de: "Nutze Topologie-Optimierung für Leichtbau-Vorschläge, aber übersetze das organische Netz in fräs- oder gussgerechte Geometrie.",
          en: "Use generative topology for lightweight concepts, then rebuild the organic mesh into CNC- or casting-ready geometry.",
          tr: "Hafifletme konseptleri için topoloji optimizasyonunu kullanın, ardından organik ağ yapısını CNC veya döküme uygun geometriye dönüştürün.",
        },
      },
      {
        label: {
          de: "PLM-Datenmodelle, Änderungsdienst (ECM) & CAD-Skripting (Python/VBA) automatisieren",
          en: "Automating PLM workflows, engineering change orders (ECO) & CAD API scripts (Python/C#)",
          tr: "PLM iş akışlarını, mühendislik değişiklik emirlerini (ECO) ve CAD API betiklerini (Python/C#) otomatikleştirme",
        },
        zone: "augment",
        pct: 33,
        tools: ["SAP ECTR / Teamcenter", "Python CAD API", "Freigabe-Workflows"],
        move: {
          de: "Ein Produktdesigner, der CAD-Prüfskripte schreibt und PLM-Stücklistenfehler verhindert, wird zum CAD-/PLM-Key-User befördert.",
          en: "Designers who script CAD model-checkers and eliminate PLM-to-SAP BOM errors advance fast into PLM Lead roles.",
          tr: "CAD model denetim betikleri yazan ve PLM–SAP ürün ağacı hatalarını sıfırlayan tasarımcılar hızla PLM Liderliğine terfi eder.",
        },
        selected: false,
      },
      {
        label: {
          de: "Fertigungsgerechte Konstruktion (Spritzguss, Blech, Zerspanung, 3D-Druck) & Lieferanten-Klärung",
          en: "Design for Manufacturability (injection molding, sheet metal, 5-axis CNC) & toolmaker alignment",
          tr: "Üretime uygun tasarım (plastik enjeksiyon, sac metal, 5 eksen CNC) ve kalıpçı/tedarikçi teknik mutabakatı",
        },
        zone: "moat",
        pct: 12,
        tools: ["DFM/DFA", "Entformungsschrägen", "Werkzeugbau-Abstimmung"],
        move: {
          de: "Ob ein Kunststoffgehäuse ohne Einfallstellen aus dem Werkzeug fällt oder ein Frästeil 3 Aufspannungen spart, entscheidet Fertigungswissen.",
          en: "Knowing whether a molded housing releases cleanly without sink marks or saves 2 CNC setups requires real shopfloor craft.",
          tr: "Bir enjeksiyon gövdenin çökme izi olmadan kalıptan çıkmasını veya CNC parçasının 2 bağlama tasarruf etmesini gerçek imalat bilgisi belirler.",
        },
      },
      {
        label: {
          de: "Funktionsgerechte Form- & Lagetolerierung (ISO GPS) und Toleranzketten-Verantwortung",
          en: "Functional geometric dimensioning & tolerancing (ISO GPS) and assembly stack-up sign-off",
          tr: "Fonksiyonel geometrik boyutlandırma ve toleranslandırma (ISO GPS) ile montaj tolerans zinciri sorumluluğu",
        },
        zone: "moat",
        pct: 10,
        tools: ["ISO 8015 / ISO 1101 (GPS)", "1D/3D Toleranzrechnung", "Erstmusterprüfung"],
        move: {
          de: "Zu enge Toleranzen verdoppeln Fertigungskosten, zu weite blockieren die Montage – präzises ISO-GPS ist pure Expertenarbeit.",
          en: "Over-tight tolerances double machining cost while loose ones jam assembly lines — functional ISO GPS is pure human expertise.",
          tr: "Gereksiz dar toleranslar işleme maliyetini ikiye katlar, gevşek toleranslar ise montaj hattını kilitler; fonksiyonel ISO GPS saf uzmanlık işidir.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Robuste Skelett- & Master-Modell-Methodik für große Baugruppen",
          en: "Bulletproof Skeleton & Master-Model Architecture for Large Assemblies",
          tr: "Büyük Montajlar İçin Sağlam İskelet & Ana Model Mimarisi",
        },
        hours: 6,
        impact: {
          de: "Null kaputte Referenzen",
          en: "Zero broken assembly refs",
          tr: "Sıfır kopan montaj referansı",
        },
        tools: ["Siemens NX / SolidWorks / Creo", "Top-Down Modeling"],
        mission: {
          de: "Strukturiere eine komplexe Baugruppe so über ein Steuerskelett, dass sich Hauptmaße ändern lassen ohne einen einzigen Feature-Abbruch.",
          en: "Rebuild a multi-part assembly around a master skeleton so primary dimensions update cleanly with zero rebuild errors.",
          tr: "Çok parçalı bir montajı ana iskelet etrafında yeniden kurgulayarak temel ölçü değişimlerinde sıfır yenileme hatası elde edin.",
        },
        artifact: {
          de: "Parametrisches Referenz-Baugruppenmodell",
          en: "Parametric Master-Assembly Template",
          tr: "Parametrik Ana Montaj Şablonu",
        },
      },
      {
        phase: 1,
        title: {
          de: "ISO-GPS-Tolerierung & Kosten-Toleranz-Check beherrschen",
          en: "Master Functional ISO GPS Tolerancing & Machining Cost Impact",
          tr: "Fonksiyonel ISO GPS Toleranslandırma & İşleme Maliyeti Etkisi",
        },
        hours: 7,
        impact: {
          de: "-20 % Fertigungsrückfragen",
          en: "-20% supplier RFQ pushback",
          tr: "Tedarikçi teknik sorularında -%20",
        },
        tools: ["ISO 1101 / ISO 5459", "Bezugssysteme", "Toleranzkette"],
        mission: {
          de: "Überarbeite 3 reale Bauteile auf eindeutige Bezugssysteme (A-B-C) und rechne die kritische Spalt-/Passungs-Toleranzkette nach.",
          en: "Re-specify 3 real production parts with unambiguous datum systems (A-B-C) and verify the critical clearance stack-up.",
          tr: "3 gerçek üretim parçasını net referans düzlemleriyle (A-B-C) yeniden tanımlayın ve kritik boşluk/geçme tolerans zincirini doğrulayın.",
        },
        artifact: {
          de: "Geprüfter ISO-GPS- & Toleranzketten-Nachweis",
          en: "Verified ISO GPS & Stack-Up Sheet",
          tr: "Doğrulanmış ISO GPS & Tolerans Zinciri Hesabı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Regelbasierte Varianten-Konstruktion & Python-CAD-Makros",
          en: "Rule-Based CAD Automation & Python/API Model Checkers",
          tr: "Kural Tabanlı CAD Otomasyonu & Python/API Model Denetleyicileri",
        },
        hours: 8,
        impact: {
          de: "5x Varianten-Geschwindigkeit",
          en: "5x custom-variant speed",
          tr: "5 kat hızlı varyant üretimi",
        },
        tools: ["DriveWorks / NX Open / Python", "Parameter-Tabellen"],
        mission: {
          de: "Automatisiere eine wiederkehrende Kunden-Anpassungsbaugruppe inklusive automatischem STEP-, PDF- und Stücklisten-Export.",
          en: "Automate one recurring custom-order assembly complete with automatic STEP, PDF, and clean BOM generation.",
          tr: "Tekrarlayan bir özel sipariş montajını otomatik STEP, PDF ve temiz ürün ağacı çıktısıyla birlikte kurallı hale getirin.",
        },
        artifact: {
          de: "Varianten-Generator + Prüfmakro",
          en: "CAD Variant Generator & Check Macro",
          tr: "CAD Varyant Üreticisi & Denetim Makrosu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Generative Design & konstruktionsbegleitende FEM-Plausibilisierung",
          en: "Generative Topology & Designer-Led FEA Sanity Checks",
          tr: "Üretken Topoloji & Tasarımcı Odaklı Ön FEM Doğrulaması",
        },
        hours: 7,
        impact: {
          de: "Gewicht & Material sparen",
          en: "Cut part mass & material cost",
          tr: "Parça ağırlığı ve malzeme tasarrufu",
        },
        tools: ["Topology Optimization", "CAD-Embedded FEM", "DFM"],
        mission: {
          de: "Reduziere das Gewicht einer Halterung oder Konsole um 25 % bei gleicher Steifigkeit und führe sie in fräs-/gussfähiges CAD zurück.",
          en: "Cut a bracket's mass by 25% at equal stiffness via topology tools and reconstruct clean CNC/castable B-rep surfaces.",
          tr: "Topoloji araçlarıyla bir bağlantı braketinin ağırlığını aynı rijitlikte %25 azaltın ve CNC/döküme uygun temiz yüzeylere dönüştürün.",
        },
        artifact: {
          de: "Vorher/Nachher Leichtbau- & DFM-Studie",
          en: "Before/After Lightweighting & DFM Case",
          tr: "Öncesi/Sonrası Hafifletme & DFM Çalışması",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "Model-Based Definition (3D-PMI) & PLM-zu-ERP-Datenhoheit",
          en: "Model-Based Definition (3D PMI) & PLM-to-ERP BOM Governance",
          tr: "Model Tabanlı Tanımlama (3B PMI) & PLM–ERP Ürün Ağacı Yönetişimi",
        },
        hours: 7,
        impact: {
          de: "Zukunft der digitalen Fertigung",
          en: "Digital-thread authority",
          tr: "Dijital üretim zinciri otoritesi",
        },
        tools: ["3D PMI / STEP AP242", "Teamcenter / Windchill / SAP ECTR"],
        mission: {
          de: "Richte einen medienbruchfreien Prüfablauf vom 3D-Datensatz (STEP AP242) bis zur CAM-/Messmaschinen-Übergabe und ERP-Stückliste ein.",
          en: "Establish a seamless digital thread from annotated STEP AP242 models straight to CAM/CMM inspection and SAP BOMs.",
          tr: "Notasyonlu STEP AP242 3B modelinden doğrudan CAM/CMM ölçümüne ve SAP ürün ağacına kesintisiz dijital akış kurun.",
        },
        artifact: {
          de: "STEP-AP242- & PLM-Freigabe-Leitfaden",
          en: "MBD & PLM Release Governance Spec",
          tr: "MBD & PLM Yayın Yönetişim Rehberi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Aufstieg zum Konstruktionsleiter-Stellvertreter, Staatlich gepr. Techniker oder PLM-Architekt",
          en: "Step Up to Lead Designer, State-Certified Technician, or PLM Architect",
          tr: "Baş Tasarımcı, Devlet Onaylı Tekniker veya PLM Mimarlığına Yükseliş",
        },
        hours: 6,
        impact: {
          de: "64k–82k € Zielgehalt",
          en: "€64k–82k target compensation",
          tr: "64k–82k € hedef ücret bandı",
        },
        tools: ["Maschinenbautechniker / Konstrukteur", "Design Reviews"],
        mission: {
          de: "Übernimm die Leitung von Design-Reviews mit Einkauf und Fertigung oder positioniere dich als CAD/PLM-Systemverantwortlicher.",
          en: "Lead cross-functional DFM design reviews with sourcing and production, or take ownership of CAD/PLM architecture.",
          tr: "Satın alma ve üretimle çapraz fonksiyonlu DFM tasarım incelemelerine liderlik edin veya CAD/PLM mimari sahipliğini üstlenin.",
        },
        artifact: {
          de: "DFM-Review-Checkliste & Kosten-Erfolgsnachweis",
          en: "DFM Design-Review Playbook & Cost Wins",
          tr: "DFM Tasarım İnceleme Rehberi & Maliyet Kazanımları",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "PLM- & CAD-Automatisierungsberater/in (Digital Thread)",
          en: "PLM / CAD Automation Consultant & Digital Thread Specialist",
          tr: "PLM / CAD Otomasyon Danışmanı & Dijital Zincir Uzmanı",
        },
        overlap: 84,
        salaryDelta: "+15.000 € – 26.000 € / Jahr",
        riskDrop: "-40% Risiko",
        missing: ["Teamcenter/Windchill/SAP ECTR", "Python/C# CAD APIs", "BOM Migration"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
      {
        target: {
          de: "Konstrukteur / Systems Engineer Sondermaschinen- & MedTech-Gehäuse",
          en: "Mechanical Design Engineer (Custom Machinery & MedTech)",
          tr: "Mekanik Tasarım Mühendisi / Konstrüktör (Özel Makine & MedTech)",
        },
        overlap: 86,
        salaryDelta: "+12.000 € – 20.000 € / Jahr",
        riskDrop: "-35% Risiko",
        missing: ["Maschinenrichtlinie / CE", "FEM-Festigkeitsnachweis", "Staatl. gepr. Techniker (optional)"],
        timeframe: {
          de: "90 Tage",
          en: "90 days",
          tr: "90 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "CAD-Copilots",
        level: "Kritisch",
        title: {
          de: "Automatische 2D-Bemaßung und Zeichnungs-Ableitung reduziert reine Detailzeichner-Stellen",
          en: "Automated 2D dimensioning and view generation shrinks pure detail-drafting roles",
          tr: "Otomatik 2B ölçülendirme ve görünüş türetme salt detay teknik ressamlığı kadrolarını daraltıyor",
        },
        summary: {
          de: "Konstruktionsbüros vergeben reine 2D-Fleißarbeit nicht mehr neu – gesucht sind 3D-Baugruppen-Profis mit Fertigungstiefe.",
          en: "Engineering offices no longer backfill pure 2D drafting seats, hiring 3D assembly and DFM specialists instead.",
          tr: "Tasarım ofisleri artık salt 2B çizim pozisyonlarını yenilemiyor; yerine imalat derinliği olan 3B montaj uzmanları alıyor.",
        },
        action: {
          de: "Lerne in deinem CAD-System diese Woche PMI-/MBD-Annotationen direkt am 3D-Modell sauber anzulegen.",
          en: "Practice applying clean 3D PMI/MBD tolerances directly onto a 3D part inside your CAD suite this week.",
          tr: "Bu hafta CAD yazılımınızda doğrudan 3B parça üzerine temiz PMI/MBD tolerans notasyonları eklemeyi uygulayın.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Konfiguratoren",
        level: "Chance",
        title: {
          de: "Mittelständische Maschinenbauer suchen Produktdesigner für regelbasierte Angebots- & Auftrags-Konfiguratoren",
          en: "DACH machinery builders hunt product designers who build rule-based sales-to-CAD configurators",
          tr: "DACH makine üreticileri satıştan CAD'e kural tabanlı konfigüratör kuran ürün tasarımcılarını arıyor",
        },
        summary: {
          de: "Wenn der Vertrieb Kunden-Sondermaße eingibt und in 5 Minuten ein fehlerfreies 3D-Modell entsteht, bist du der Architekt dahinter.",
          en: "Turning custom sales parameters into error-free 3D assemblies in 5 minutes makes you the backbone of engineering.",
          tr: "Özel satış parametrelerini 5 dakikada hatasız 3B montaja dönüştüren kural mimarisi kurmak sizi departmanın merkezine taşır.",
        },
        action: {
          de: "Identifiziere die Baugruppe in eurem Betrieb, die am häufigsten nur in Länge/Breite/Anschluss angepasst wird.",
          en: "Identify the assembly in your company most frequently tweaked only by length, width, or flange size.",
          tr: "Şirketinizde en sık yalnızca boy, en veya flanş ölçüsü değiştirilerek tekrar üretilen montajı belirleyin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Datenqualität",
        level: "Hoch",
        title: {
          de: "KI-Projekte in der Industrie scheitern an unsauberen CAD-/PLM-Stammdaten und Dubletten",
          en: "Industrial AI initiatives stall over messy CAD/PLM master data and duplicate parts",
          tr: "Sanayideki AI projeleri dağınık CAD/PLM ana verileri ve mükerrer parçalar yüzünden tıkanıyor",
        },
        summary: {
          de: "Wer Klassifizierung, Freigabestatus und SAP-Stücklisten-Synchronisation im Griff hat, wird in S/4HANA-Projekten hoch bezahlt.",
          en: "Specialists who clean up part classification and PLM-to-SAP BOM sync command strong premiums on S/4HANA projects.",
          tr: "Parça sınıflandırmasını ve PLM–SAP ürün ağacı senkronizasyonunu düzene sokan uzmanlar S/4HANA projelerinde yüksek prim alıyor.",
        },
        action: {
          de: "Prüfe eure Norm- und Kaufteil-Bibliothek auf Dubletten und fehlende Werkstoff-/Gewichtsattribute.",
          en: "Audit your standard-parts library for duplicates and missing material or mass attributes.",
          tr: "Standart ve satın alınan parça kütüphanenizi mükerrer kayıtlar ile eksik malzeme/ağırlık öznitelikleri açısından denetleyin.",
        },
      },
    ],
    faqs: [
      {
        question: "Wird Technische/r Produktdesigner/in durch KI-3D-Generatoren ersetzt?",
        answer: "Text-zu-3D-KIs erzeugen hübsche Show-Netze für Spiele, aber keine fertigungsgerechten, parametrisch steuerbaren Maschinenbauteile mit ISO-GPS-Toleranzen, Entformungsschrägen und geprüfter Stückliste. Automatisiert wird vor allem das reine 2D-Ableiten.",
      },
      {
        question: "Wie unterscheidet sich das Gehalt zwischen Standard-CAD und PLM-/Konstruktions-Spezialisten?",
        answer: "Nach der IHK-Ausbildung starten viele bei 42.000–50.000 €. Mit Fokus auf komplexe 3D-Parametrik, CAD-Automatisierung, PLM-Betreuung (Teamcenter/SAP ECTR) oder Weiterbildung zum Staatlich geprüften Techniker steigen Gehälter auf 62.000–80.000 €.",
      },
      {
        question: "Welche CAD- und Zusatz-Skills sind 2026 im DACH-Raum am gefragtesten?",
        answer: "Siemens NX, Creo, SolidWorks oder Inventor auf Baugruppen-Master-Niveau, sichere Form- und Lagetolerierung (ISO GPS), PLM-Integration sowie Python-/API-Grundlagen für Makros und Variantenkonfiguratoren.",
      },
    ],
  }),

  buildCareerRole({
    slug: "scrum-master-agile-delivery",
    category: "business_design",
    badge: "Agile & Delivery",
    title: {
      de: "Scrum Master / Agile Delivery Lead",
      en: "Scrum Master & Technical Agile Delivery Lead",
      tr: "Scrum Master & Çevik Teslimat Lideri (Agile Delivery)",
    },
    summary: {
      de: "Reine Zeremonien-Moderatoren, die Dailys abhalten und Retros zusammenfassen, wurden und werden im DACH-Markt massiv abgebaut. Stark bezahlt bleiben technische Delivery Leads, die DORA-/Flow-Metriken steuern, KI-Code-Review-Staus auflösen und komplexe Multi-Team-Releases ins Ziel bringen.",
      en: "Pure ceremony facilitators who only host standups and summarize retros face steep headcount cuts across DACH. High compensation stays with technical Delivery Leads who drive DORA/Flow metrics, clear AI code-review bottlenecks, and land complex multi-team releases.",
      tr: "Yalnızca günlük toplantı yöneten ve retrospektif özetleyen salt seremoni moderatörleri DACH pazarında hızla azaltılıyor. Yüksek ücretler; DORA/Flow metriklerini yöneten, AI kod inceleme darboğazlarını çözen ve çok ekipli karmaşık sürümleri hedefe ulaştıran Teknik Teslimat Liderlerinde kalıyor.",
    },
    salaryNow: "68.000 €",
    salaryAi: "89.000 €",
    uplift: "+31%",
    shiftBadge: {
      de: "Zeremonien → Flow & Delivery",
      en: "Ceremonies → Flow & Delivery",
      tr: "Seremonilerden Akış & Teslimat Liderliğine",
    },
    risk: 56,
    tasks: [
      {
        label: {
          de: "Daily-Termine buchen, Jira-Tickets verschieben & Retro-Post-its abtippen",
          en: "Booking standups, dragging Jira cards & summarizing retro sticky notes",
          tr: "Günlük toplantı takvimi ayarlama, Jira kartlarını taşıma ve retro notlarını özetleme",
        },
        zone: "automate",
        pct: 90,
        tools: ["Atlassian Intelligence", "Linear Asks", "Miro AI"],
        move: {
          de: "Wenn deine Hauptaufgabe Kalenderpflege und Ticket-Hygiene ist, bist du hochgradig ersetzbar – automatisiere Status-Updates komplett.",
          en: "If your core value is calendar invites and ticket nagging, your role is at acute risk — automate status hygiene immediately.",
          tr: "Ana katkınız takvim daveti ve kart takibiyse rolünüz yüksek risk altındadır; durum güncellemelerini derhal otomatikleştirin.",
        },
      },
      {
        label: {
          de: "Standard-Burndown-Charts, Sprint-Reports & Release-Notes manuell zusammenstellen",
          en: "Manually compiling sprint burndowns, velocity decks & routine release notes",
          tr: "Sprint burndown grafiklerini, hız raporlarını ve sürüm notlarını elle hazırlama",
        },
        zone: "automate",
        pct: 85,
        tools: ["GitHub Release AI", "Jira Dashboards", "Slack Digest Bots"],
        move: {
          de: "Ersetze Story-Point-Kosmetik durch echte Durchlaufzeit- und Deployment-Metriken (Cycle Time, Change Failure Rate).",
          en: "Drop story-point theater and switch to real engineering flow metrics (cycle time, PR wait time, change failure rate).",
          tr: "Story-point makyajını bırakın; gerçek mühendislik akış metriklerine (çevrim süresi, PR bekleme süresi, hata oranı) geçin.",
        },
      },
      {
        label: {
          de: "KI-Coding-Engpässe im System aufdecken (PR-Review-Stau, QA-Flaschenhals, Rework)",
          en: "Diagnosing AI-era delivery bottlenecks (PR review queues, QA overload, rework spikes)",
          tr: "AI çağındaki teslimat darboğazlarını (PR inceleme kuyrukları, QA yükü, tekrar iş artışları) teşhis etme",
        },
        zone: "augment",
        pct: 32,
        tools: ["DORA / DX Metrics", "LinearB / Swarmia", "Value Stream Mapping"],
        move: {
          de: "KI verdoppelt den Code-Ausstoß, verstopft aber Code-Reviews und QA – wer diesen System-Stau löst, rettet die echte Liefergeschwindigkeit.",
          en: "AI doubles code output while clogging senior reviews and QA — unclogging that downstream queue unlocks real shipping speed.",
          tr: "AI kod üretimini ikiye katlarken kıdemli inceleme ve test kuyruklarını tıkıyor; bu akış tıkanıklığını çözen lider gerçek hızı kurtarır.",
        },
      },
      {
        label: {
          de: "Requirements-Qualität, Akzeptanzkriterien & KI-Spec-Workflows mit Product Ownern schärfen",
          en: "Sharpening spec quality, testable acceptance criteria & AI-ready PRDs alongside Product Owners",
          tr: "Ürün Sahipleriyle birlikte gereksinim kalitesini, test edilebilir kabul kriterlerini ve AI uyumlu dokümanları keskinleştirme",
        },
        zone: "augment",
        pct: 38,
        tools: ["BDD / Gherkin", "Spec-Driven Dev", "Dependency Matrix"],
        move: {
          de: "Schlechte Anforderungen produzieren mit Coding-Agenten 5x schneller falschen Code – sauberes Slicing vor Sprintstart spart Wochen.",
          en: "Vague tickets paired with coding agents ship the wrong feature 5x faster — crisp pre-sprint slicing saves weeks.",
          tr: "Belirsiz gereksinimler kodlama ajanlarıyla birleşince yanlış özelliği 5 kat hızlı üretir; sprint öncesi net dilimleme haftalar kazandırır.",
        },
        selected: false,
      },
      {
        label: {
          de: "Teamübergreifende Abhängigkeiten, Architektur-Entscheidungen & kritische Konzern-Releases steuern",
          en: "Orchestrating cross-team dependencies, cutover plans & high-stakes enterprise releases",
          tr: "Ekipler arası bağımlılıkları, geçiş planlarını ve kritik kurumsal sürümleri orkestre etme",
        },
        zone: "moat",
        pct: 14,
        tools: ["Program Increment / Big Room Light", "Cutover Runbooks", "Risk Escalation"],
        move: {
          de: "Wenn 6 Teams, Legacy-SAP, Security und ein fester Gesetzesstichtag aufeinanderprallen, braucht es echte Delivery-Führung statt Post-its.",
          en: "When 6 teams, legacy ERP, security audits, and a hard regulatory deadline collide, enterprises pay for gritty delivery ownership.",
          tr: "6 ekip, eski ERP, güvenlik denetimi ve yasal son tarih çarpıştığında şirketler renkli kartlara değil, sıkı teslimat liderliğine para öder.",
        },
      },
      {
        label: {
          de: "Echte Teamkonflikte klären, Silo-Blockaden beim Management eskalieren & Org-Design schneiden",
          en: "Resolving entrenched team conflict, escalating org blockers & reshaping team topologies",
          tr: "Kökleşmiş ekip çatışmalarını çözme, yönetim engellerini aşma ve ekip topolojilerini (Team Topologies) yeniden kesme",
        },
        zone: "moat",
        pct: 10,
        tools: ["Team Topologies", "Conflict Mediation", "C-Level Alignment"],
        move: {
          de: "Conways Gesetz korrigieren – also Teams entlang echter Wertströme statt Abteilungsfürstentümern schneiden – bleibt reine Führungsarbeit.",
          en: "Fixing Conway's Law by re-cutting teams around real value streams rather than political silos stays human leadership work.",
          tr: "Conway Yasası'nı düzeltip ekipleri politik silolar yerine gerçek değer akışlarına göre yeniden yapılandırmak saf insan liderliğidir.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Von Story-Points auf echte DORA- & Flow-Metriken umstellen",
          en: "Replace Story-Point Theater With DORA & Flow Telemetry",
          tr: "Story-Point Tiyatrosunu Bırakıp DORA & Akış Metriklerine Geçme",
        },
        hours: 5,
        impact: {
          de: "Glaubwürdigkeit bei Engineers",
          en: "Instant engineering respect",
          tr: "Mühendisler nezdinde anında saygı",
        },
        tools: ["Lead Time", "PR Pickup Time", "WIP Limits"],
        mission: {
          de: "Miss über 4 Wochen die reale Liegezeit von Tickets und Pull Requests (Wait Time vs. Active Time) und begrenze Work-in-Progress radikal.",
          en: "Measure real ticket and PR queue wait time vs. active work across 4 weeks and enforce strict WIP limits.",
          tr: "4 hafta boyunca işlerin ve PR'ların bekleme süresini aktif çalışma süresiyle kıyaslayın ve sıkı WIP limitleri uygulayın.",
        },
        artifact: {
          de: "Team-Flow- & Engpass-Diagnose",
          en: "Engineering Flow & Queue Diagnostic",
          tr: "Mühendislik Akış & Kuyruk Teşhis Raporu",
        },
      },
      {
        phase: 1,
        title: {
          de: "Meeting-Diät: Async-Status automatisieren & Fokusblöcke schützen",
          en: "Meeting Diet: Automate Async Status & Reclaim Maker Time",
          tr: "Toplantı Diyeti: Asenkron Durumu Otomatikleştirip Üretim Zamanını Koruma",
        },
        hours: 4,
        impact: {
          de: "+5 Std. Deep-Work pro Dev",
          en: "+5h/week deep work per dev",
          tr: "Geliştirici başı +5 saat odaklanma",
        },
        tools: ["Slack/Teams Workflows", "Git-Linked Tickets"],
        mission: {
          de: "Streiche mindestens 3 Stunden Status-Meetings pro Woche durch automatische Git-/Ticket-Digests und nutze Live-Zeit nur für Blocker.",
          en: "Eliminate 3+ hours of weekly status ceremonies via automated Git/ticket digests, reserving live syncs strictly for blockers.",
          tr: "Otomatik Git/kart özetleriyle haftada en az 3 saatlik durum toplantısını kaldırın; canlı süreyi yalnızca engelleri çözmeye ayırın.",
        },
        artifact: {
          de: "Asynchrones Delivery-Operating-System",
          en: "Async Delivery Operating Cadence",
          tr: "Asenkron Teslimat Çalışma Düzeni",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Spec-Driven AI Delivery: Sauberes Ticket-Slicing für Mensch + Agent",
          en: "Spec-Driven AI Delivery: Crisp Slicing for Devs & Coding Agents",
          tr: "Spesifikasyon Odaklı AI Teslimatı: Geliştirici ve Ajanlar İçin Net Dilimleme",
        },
        hours: 7,
        impact: {
          de: "-40 % Rework im Sprint",
          en: "-40% mid-sprint rework",
          tr: "Sprint içi tekrar işlerde -%40",
        },
        tools: ["Vertical Slicing", "API-Kontrakte", "Testkriterien"],
        mission: {
          de: "Führe mit PO und Tech Lead ein kurzes Pre-Flight-Format ein, das Datenkanten, Nicht-Ziele und Testfälle vor dem Coden klärt.",
          en: "Run a lean pre-flight check with PO and Tech Lead defining data contracts, non-goals, and test cases before coding starts.",
          tr: "Kodlama başlamadan önce veri sözleşmelerini, kapsam dışı maddeleri ve test senaryolarını netleştiren yalın bir ön kontrol kurun.",
        },
        artifact: {
          de: "Spec-Ready Definition-of-Ready-Template",
          en: "AI-Era Spec & Slicing Blueprint",
          tr: "AI Çağı Spesifikasyon & Dilimleme Şablonu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Technische Delivery-Kompetenz (CI/CD, Feature Flags, Release-Risiko)",
          en: "Build Technical Delivery Fluency (CI/CD, Feature Flags, Rollbacks)",
          tr: "Teknik Teslimat Yetkinliği Kazanma (CI/CD, Feature Flag, Geri Alma)",
        },
        hours: 8,
        impact: {
          de: "Vom Coach zum Delivery Lead",
          en: "Coach to Delivery Lead leap",
          tr: "Koçluktan Teslimat Liderliğine sıçrama",
        },
        tools: ["Feature Flags", "Trunk-Based Dev", "Incident Postmortems"],
        mission: {
          de: "Verstehe die Deployment-Strecke deines Teams tief genug, um Entkopplung von Deployment und Release per Feature-Flags aktiv voranzutreiben.",
          en: "Understand your team's CI/CD pipeline deeply enough to champion decoupling deployment from release via feature flags.",
          tr: "Dağıtım (deploy) ile yayını (release) feature flag'lerle birbirinden ayırmaya öncülük edecek kadar CI/CD hattına hâkim olun.",
        },
        artifact: {
          de: "Zero-Downtime Release- & Rollback-Playbook",
          en: "Progressive Release & Rollback Playbook",
          tr: "Kademeli Yayın & Geri Alma Rehberi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Finanzielle Delivery-Steuerung (Cost-of-Delay, Cloud/Capex, Business-Outcome)",
          en: "Commercial Delivery Governance (Cost of Delay & Engineering ROI)",
          tr: "Ticari Teslimat Yönetişimi (Gecikme Maliyeti & Mühendislik ROI'si)",
        },
        hours: 6,
        impact: {
          de: "C-Level-Sprache sprechen",
          en: "C-level commercial trust",
          tr: "Üst yönetimle ticari dilde konuşma",
        },
        tools: ["Cost of Delay", "Capex/Opex Allocation", "OKR Outcomes"],
        mission: {
          de: "Priorisiere ein Quartals-Portfolio nach Cost-of-Delay in Euro pro Woche statt nach Bauchgefühl oder Lautstärke der Stakeholder.",
          en: "Prioritize a quarterly roadmap by Cost of Delay in Euros per week rather than stakeholder volume.",
          tr: "Çeyreklik yol haritasını paydaş ses yüksekliğine göre değil, haftalık Euro bazında gecikme maliyetine (Cost of Delay) göre önceliklendirin.",
        },
        artifact: {
          de: "Cost-of-Delay Portfolio-Matrix",
          en: "Cost-of-Delay Portfolio Prioritization Sheet",
          tr: "Gecikme Maliyeti Portföy Önceliklendirme Matrisi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Team-Topologies-Neuzuschnitt oder Technical Program Management (TPM)",
          en: "Lead a Team-Topologies Re-Cut or Step Into Technical Program Management",
          tr: "Ekip Topolojisi Yeniden Yapılandırması veya Teknik Program Yönetimine (TPM) Geçiş",
        },
        hours: 7,
        impact: {
          de: "85k–108k € Gehaltsband",
          en: "€85k–108k TPM/Delivery band",
          tr: "85k–108k € TPM/Teslimat bandı",
        },
        tools: ["Team Topologies", "Cross-Program Risk Log", "Architecture Sync"],
        mission: {
          de: "Löse eine chronische Schnittstellen-Abhängigkeit zwischen 3+ Teams durch klaren API-/Plattform-Zuschnitt oder führe ein kritisches Großprogramm.",
          en: "Eliminate a chronic handoff bottleneck across 3+ squads via clear stream-aligned boundaries or steer a flagship launch.",
          tr: "3 veya daha fazla ekip arasındaki kronik devir darboğazını net değer akışı sınırlarıyla çözün veya kritik bir lansmanı yönetin.",
        },
        artifact: {
          de: "Multi-Team Delivery & Topology Case",
          en: "Multi-Squad Delivery & Topology Case Study",
          tr: "Çok Ekipli Teslimat & Topoloji Vaka Analizi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Technical Program Manager (TPM) & Agile Delivery Manager/in",
          en: "Technical Program Manager (TPM) / Agile Delivery Manager",
          tr: "Teknik Program Yöneticisi (TPM) / Çevik Teslimat Yöneticisi",
        },
        overlap: 84,
        salaryDelta: "+14.000 € – 24.000 € / Jahr",
        riskDrop: "-42% Risiko",
        missing: ["System Architecture Basics", "DORA Metrics", "Program Risk & Cutover"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
      {
        target: {
          de: "Technischer Product Owner & KI-Workflow-Produktmanager/in",
          en: "Technical Product Owner / AI Workflow Product Manager",
          tr: "Teknik Ürün Sahibi (PO) / AI İş Akışı Ürün Yöneticisi",
        },
        overlap: 80,
        salaryDelta: "+12.000 € – 22.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["Product Discovery", "SQL/Analytics", "P&L Prioritization"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Rollen-Wandel",
        level: "Kritisch",
        title: {
          de: "Vollzeit-Scrum-Master für ein einzelnes 6er-Team verschwinden – Delivery-Rollen bündeln 2–4 Produkt-Pods",
          en: "Dedicated full-time Scrum Masters for a single 6-person squad fade out as Delivery Leads span 2–4 pods",
          tr: "Tek bir 6 kişilik ekip için tam zamanlı Scrum Master dönemi kapanıyor — Teslimat Liderleri 2–4 ürün ekibini kapsıyor",
        },
        summary: {
          de: "Unternehmen erwarten messbare Ergebnisverantwortung für Liefertreue und Engpassbeseitigung statt reiner Methodenlehre.",
          en: "Employers demand measurable accountability for shipping velocity and dependency removal over textbook framework policing.",
          tr: "İşverenler kitabi çerçeve bekçiliği yerine teslimat hızı ve bağımlılıkların kaldırılması konusunda ölçülebilir sorumluluk bekliyor.",
        },
        action: {
          de: "Positioniere dein LinkedIn-Profil und deinen CV sichtbar auf ‚Agile Delivery Lead / Technical Program Management‘ um.",
          en: "Reframe your CV and LinkedIn headline around 'Agile Delivery Lead / Technical Program Management' with hard shipping metrics.",
          tr: "Özgeçmişinizi ve LinkedIn başlığınızı somut teslimat metrikleriyle 'Agile Delivery Lead / Technical Program Management' eksenine taşıyın.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "AI-Bottleneck",
        level: "Chance",
        title: {
          de: "PR-Review-Stau durch KI-Code macht Value-Stream-Analyse wieder hochrelevant für CTOs",
          en: "PR review gridlock caused by AI coding makes value-stream diagnostics urgent for CTOs",
          tr: "AI kod üretiminin yarattığı PR inceleme tıkanıklığı, değer akışı teşhisini CTO'lar için yeniden kritik hale getiriyor",
        },
        summary: {
          de: "Mehr geschriebener Code führte in vielen Teams zu längeren Release-Zyklen – wer den Gesamtfluss repariert, liefert sofortigen ROI.",
          en: "Higher code volume paradoxically slowed releases in many orgs — fixing end-to-end flow delivers immediate executive ROI.",
          tr: "Daha fazla kod yazılması birçok şirkette sürüm hızını paradoksal biçimde yavaşlattı; uçtan uca akışı onaran lider anında ROI üretiyor.",
        },
        action: {
          de: "Visualisiere im nächsten Review, wo Tickets prozentual am längsten liegen bleiben (Spec, Coding, Review, QA oder Freigabe).",
          en: "Show in your next review exactly which stage holds tickets longest (spec, coding, PR review, QA, or cab sign-off).",
          tr: "Bir sonraki değerlendirmede işlerin en uzun hangi aşamada beklediğini (analiz, kodlama, PR inceleme, QA veya onay) verilerle gösterin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Regulierte Industrie",
        level: "Hoch",
        title: {
          de: "Banken, Automotive, MedTech und Behörden suchen Delivery Leads für hybride Compliance-Releases",
          en: "Banking, automotive, MedTech, and public sector hire Delivery Leads for regulated hybrid releases",
          tr: "Bankacılık, otomotiv, MedTech ve kamu sektörü regüle hibrit sürümler için Teslimat Liderleri arıyor",
        },
        summary: {
          de: "Wo DORA (Finanzen), ISO 13485 oder ASPICE auf agile Produktteams treffen, scheitern ungesteuerte Entwickler-Pods ohne Delivery-Profi.",
          en: "Where financial DORA rules, ISO 13485, or ASPICE meet agile squads, unmanaged pods stall without seasoned delivery governance.",
          tr: "Finansal DORA kuralları, ISO 13485 veya ASPICE çevik ekiplerle buluştuğunda, deneyimli teslimat yönetişimi olmadan süreçler kilitleniyor.",
        },
        action: {
          de: "Baue automatisierte Audit-Nachweise direkt in euren Jira-/Git-Workflow ein statt separater Word-Checklisten.",
          en: "Embed automated compliance evidence directly inside Jira/Git transitions instead of manual Word checklists.",
          tr: "Uyum denetim kanıtlarını ayrı Word listeleri yerine doğrudan Jira/Git geçiş adımlarının içine otomatik gömün.",
        },
      },
    ],
    faqs: [
      {
        question: "Hat der Beruf Scrum Master 2026 im DACH-Raum noch Zukunft?",
        answer: "Als reiner ‚Meeting-Moderator und Rahmenwerk-Erklärer‘ kaum – dort gab es seit 2024 starke Stellenstreichungen. Als ergebnisorientierter Agile Delivery Lead, Release Train Engineer oder Technical Program Manager mit technischem und kommerziellem Verständnis ist die Nachfrage dagegen stabil und hoch dotiert.",
      },
      {
        question: "Welche Weiterbildung bringt Scrum Mastern mehr als das nächste Agile-Zertifikat?",
        answer: "Kein zehntes Scrum-Zertifikat, sondern DORA-/Flow-Metriken, CI/CD- und Systemarchitektur-Grundverständnis, SQL/Datenanalyse, Produkt-Ökonomie (Cost of Delay) und Konflikt-/Verhandlungsführung.",
      },
      {
        question: "Was verdienen Agile Delivery Leads und Technical Program Manager?",
        answer: "Während klassische Scrum-Master-Angebote auf 60.000–72.000 € nachgegeben haben, erzielen Technical Delivery Leads und TPMs in DACH-Konzernen, Banken und Tech-Firmen 82.000 € bis 110.000 €.",
      },
    ],
  }),

  buildCareerRole({
    slug: "engineering-manager-tech-lead",
    category: "tech",
    badge: "Senior & Lead",
    title: {
      de: "Engineering Manager / Tech Lead",
      en: "Engineering Manager & Hands-On Tech Lead",
      tr: "Mühendislik Yöneticisi (Engineering Manager) & Tech Lead",
    },
    summary: {
      de: "Reine Status- und Kalender-Manager ohne eigene Architektur-Tiefe geraten in flacheren Tech-Organisationen massiv unter Druck. Spitzengehälter im DACH-Raum erzielen Player-Coach-Leads, die KI-native Produkt-Pods führen, Architektur- und Sicherheits-Gates verantworten und Cloud-/Produkt-ROI steuern.",
      en: "Hands-off status managers without architectural depth face intense pressure inside flatter engineering orgs. Top DACH packages go to player-coach leads who guide AI-native product pods, enforce architecture and security gates, and own cloud and product ROI.",
      tr: "Mimari derinliği olmayan, yalnızca takvim ve durum yöneten orta kademe yöneticiler yalınlaşan teknoloji organizasyonlarında baskı altında. En yüksek DACH paketleri; AI destekli ürün ekiplerine oyuncu-koç olarak liderlik eden, mimari/güvenlik kapılarını koruyan ve bulut/ürün ROI'sini sahiplenen liderlere gidiyor.",
    },
    salaryNow: "96.000 €",
    salaryAi: "128.000 €",
    uplift: "+33%",
    shiftBadge: {
      de: "Status-Manager → Player-Coach",
      en: "Status Manager → Player-Coach",
      tr: "Durum Yöneticisinden Oyuncu-Koç Liderliğe",
    },
    risk: 31,
    tasks: [
      {
        label: {
          de: "Sprint-Statusfolien für das Management tippen, Urlaubsanträge klicken & Standup-Updates abfragen",
          en: "Writing upward status decks, clicking HR approvals & collecting verbal standup updates",
          tr: "Üst yönetim için durum slaytları yazma, izin onaylama ve sözlü günlük durum toplama",
        },
        zone: "automate",
        pct: 83,
        tools: ["Linear Insights", "Git/PR Telemetry", "Automated Exec Summaries"],
        move: {
          de: "Automatisiere Aufwärts-Reporting aus echten Lieferdaten und verbringe keine 10 Stunden pro Woche mit Folienpflege.",
          en: "Automate upward reporting straight from shipping telemetry instead of burning 10 hours a week on status slides.",
          tr: "Üst yönetim raporlamasını doğrudan canlı teslimat verilerinden otomatikleştirin; haftada 10 saati slayt hazırlamaya yakmayın.",
        },
      },
      {
        label: {
          de: "Oberflächliche Code-Style-Kommentare, Boilerplate-PR-Checks & Standard-Stellenanzeigen erstellen",
          en: "Leaving nitpick style comments on PRs, checking formatting & drafting generic job ads",
          tr: "PR'larda yüzeysel biçim yorumları yazma, format kontrolü yapma ve genel iş ilanı hazırlama",
        },
        zone: "automate",
        pct: 79,
        tools: ["CodeRabbit / Copilot Review", "Strict Linters/AST", "Structured Hiring Rubrics"],
        move: {
          de: "Erzwinge Stil und statische Sicherheit per CI-Linter und fokussiere menschliches Review auf Datenmodell, Last und Security.",
          en: "Enforce style and static checks via CI linters so human review focuses strictly on data models, scale, and security.",
          tr: "Biçim ve statik kontrolleri CI araçlarına bırakın; insan incelemesini yalnızca veri modeli, ölçek ve güvenliğe odaklayın.",
        },
      },
      {
        label: {
          de: "KI-Engineering-Standards (Repo-Kontext, Eval-Pipelines, Test-Gates, AI-Security) im Team verankern",
          en: "Setting AI engineering standards (repo context rules, eval harnesses, test gates, secret hygiene)",
          tr: "Ekipte AI mühendislik standartlarını (repo bağlam kuralları, eval hatları, test kapıları, güvenlik) kurumsallaştırma",
        },
        zone: "augment",
        pct: 28,
        tools: ["Cursor/Claude Rules", "SAST/Dependency Gates", "Eval CI"],
        move: {
          de: "Ohne Leitplanken erzeugt KI in 6 Monaten unwartbaren Spaghetti-Code – als Tech Lead baust du die Qualitäts-Leitplanken.",
          en: "Without guardrails, AI codegen creates unmaintainable debt within 6 months — you architect the repo quality rails.",
          tr: "Koruma sınırları olmadan AI kod üretimi 6 ayda bakımı imkânsız teknik borç yaratır; kalite raylarını döşeyen lider sizsiniz.",
        },
      },
      {
        label: {
          de: "Cloud-, Datenbank- & LLM-Inferenzkosten gegen Umsatzbeitrag pro Produktbereich steuern",
          en: "Governing cloud, database & LLM inference unit economics against feature revenue",
          tr: "Bulut, veritabanı ve LLM çıkarım birim maliyetlerini özellik gelir katkısına karşı yönetme",
        },
        zone: "augment",
        pct: 25,
        tools: ["Cloud FinOps", "OpenTelemetry", "Unit-Cost Dashboards"],
        move: {
          de: "Engineering Manager, die Gross-Margin und Kosten pro Transaktion vor dem CFO beherrschen, bekommen Budget statt Kürzungen.",
          en: "Engineering leaders who own gross margin and cost-per-transaction win headcount and budget trust from the CFO.",
          tr: "Brüt marjı ve işlem başı maliyeti CFO karşısında sahiplenen mühendislik liderleri kesinti değil, bütçe ve kadro onayı alır.",
        },
        selected: false,
      },
      {
        label: {
          de: "Irreversible Architektur-Entscheidungen, Make-or-Buy & Produktions-Krisen (SEV-1) verantworten",
          en: "Owning irreversible architecture calls, build-vs-buy trade-offs & SEV-1 incident command",
          tr: "Geri dönülemez mimari kararları, yap-ya-da-satın-al ödünleşimlerini ve kritik canlı krizleri (SEV-1) yönetme",
        },
        zone: "moat",
        pct: 9,
        tools: ["ADRs / RFCs", "Incident Command", "SLOs & Error Budgets"],
        move: {
          de: "Wenn nachts die Zahlungsdatenbank hängt oder eine Migration über Jahre bindet, zählt technisches Urteilsvermögen unter Haftung.",
          en: "When the payment ledger stalls or a data migration locks in 5-year trade-offs, battle-tested architectural judgment rules.",
          tr: "Ödeme veritabanı kilitlendiğinde veya bir veri geçişi 5 yıllık sonuç doğurduğunda sahada sınanmış mimari muhakeme belirleyicidir.",
        },
      },
      {
        label: {
          de: "High-Agency-Talente rekrutieren, Junioren im KI-Zeitalter ausbilden & Leistungskultur führen",
          en: "Hiring high-agency builders, coaching juniors past AI crutches & managing underperformance",
          tr: "Yüksek inisiyatifli mühendisleri işe alma, genç yetenekleri AI koltuk değneğinin ötesinde yetiştirme ve performans yönetimi",
        },
        zone: "moat",
        pct: 8,
        tools: ["Live Debugging Interviews", "1:1 Coaching", "Betriebsrats-/Arbeitsrechts-Sicherheit"],
        move: {
          de: "Kleine, exzellente Teams zusammenhalten und schwierige Personalgespräche fair und klar führen bleibt unersetzliche Führungsleistung.",
          en: "Retaining high-trust small pods and handling tough performance conversations fairly remains irreplaceable human leadership.",
          tr: "Yüksek güvenli küçük ekipleri bir arada tutmak ve zorlu performans görüşmelerini adilce yürütmek yeri doldurulamaz liderliktir.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Hands-On Architektur-Frische: Jede Woche echte PRs, Logs & ADRs lesen",
          en: "Hands-On Technical Sharpness: Weekly PRs, Prod Logs & ADRs",
          tr: "Uygulamalı Teknik Keskinlik: Her Hafta Gerçek PR, Canlı Log & ADR İncelemesi",
        },
        hours: 6,
        impact: {
          de: "Volle technische Autorität",
          en: "Undisputed technical respect",
          tr: "Tartışmasız teknik otorite",
        },
        tools: ["Architecture Decision Records", "Observability", "Staging Walkthrough"],
        mission: {
          de: "Bleibe nah genug am System, um jeden kritischen Service lokal zu starten, Traces zu lesen und Architektur-RFCs fundiert zu challengen.",
          en: "Stay close enough to the codebase to boot core services locally, read production traces, and challenge RFCs credibly.",
          tr: "Temel servisleri yerelde ayağa kaldıracak, canlı izleri okuyacak ve mimari RFC'leri derinlemesine sorgulayacak kadar koda yakın kalın.",
        },
        artifact: {
          de: "Quartals-Architektur- & Tech-Debt-Radar",
          en: "Quarterly Architecture & Tech-Debt Radar",
          tr: "Çeyreklik Mimari & Teknik Borç Radarı",
        },
      },
      {
        phase: 1,
        title: {
          de: "Teamweite KI-Qualitäts-Gates gegen technischen Schuldenberg",
          en: "Org-Wide AI Quality Gates Against Codegen Tech Debt",
          tr: "Kod Üretimi Teknik Borcuna Karşı Ekip Geneli AI Kalite Kapıları",
        },
        hours: 6,
        impact: {
          de: "Hohes Tempo ohne Ausfälle",
          en: "High velocity without outages",
          tr: "Kesintisiz yüksek geliştirme hızı",
        },
        tools: ["Repo Rules", "Contract Tests", "Security Scanners"],
        mission: {
          de: "Definiere verbindliche PR-Größenlimits, automatische Security-/Typ-Gates und klare Regeln für KI-generierte Datenbank-Migrationen.",
          en: "Enforce strict PR size limits, automated type/security gates, and mandatory human sign-off on AI-drafted DB migrations.",
          tr: "Sıkı PR boyut sınırları, otomatik tip/güvenlik kapıları ve AI üretimi veritabanı geçişleri için zorunlu insan onayı getirin.",
        },
        artifact: {
          de: "AI-Native Engineering Playbook des Teams",
          en: "Team AI-Native Engineering Charter",
          tr: "Ekip AI Mühendislik Kalite Sözleşmesi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "KI-sicheres Hiring: Systemverständnis & Debugging statt LeetCode",
          en: "AI-Proof Hiring Loop: Real Debugging & Trade-Offs Over Trivia",
          tr: "AI Çağında İşe Alım: Ezber Algoritma Yerine Gerçek Hata Ayıklama & Mimari",
        },
        hours: 6,
        impact: {
          de: "Keine Fehlbesetzungen",
          en: "Eliminate costly mis-hires",
          tr: "Pahalı yanlış işe alımları önleme",
        },
        tools: ["Broken-Repo Interview", "Architecture Review", "Scorecard"],
        mission: {
          de: "Baue euren Interview-Prozess auf ein reales Debugging-/Erweiterungs-Szenario um, bei dem Kandidaten KI nutzen dürfen, aber Entscheidungen begründen müssen.",
          en: "Redesign interviews around debugging and extending a realistic repo where candidates may use AI yet must defend every trade-off.",
          tr: "Mülakatları adayların AI kullanabildiği ancak her mimari ödünleşimi savunmak zorunda olduğu gerçekçi bir hata ayıklama senaryosuna dönüştürün.",
        },
        artifact: {
          de: "Neues Engineering-Interview-Kit",
          en: "AI-Era Engineering Hiring Rubric",
          tr: "AI Çağı Mühendislik İşe Alım Rubriği",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Engineering P&L: Cloud-FinOps, Lizenzkosten & Feature-Impact koppeln",
          en: "Engineering P&L: Tie Cloud, Token & Headcount Spend to Revenue",
          tr: "Mühendislik P&L'i: Bulut, Token & Ekip Maliyetini Gelire Bağlama",
        },
        hours: 7,
        impact: {
          de: "VP-/CTO-Augenhöhe",
          en: "VP/CTO commercial fluency",
          tr: "VP/CTO düzeyinde ticari hâkimiyet",
        },
        tools: ["Unit Economics", "SLO Budgets", "Capex/Opex View"],
        mission: {
          de: "Erstelle eine monatliche 1-Seiten-Bilanz deines Bereichs: gelieferter Kundennutzen, Verfügbarkeit (SLOs) und Infrastrukturkosten pro aktivem Kunden.",
          en: "Publish a monthly 1-page engineering P&L showing shipped customer outcomes, SLO health, and infra cost per active tenant.",
          tr: "Teslim edilen müşteri değerini, SLO sağlığını ve aktif müşteri başı altyapı maliyetini gösteren aylık 1 sayfalık mühendislik özeti yayınlayın.",
        },
        artifact: {
          de: "Monatlicher Engineering-Value- & FinOps-Bericht",
          en: "Monthly Engineering Value & FinOps Brief",
          tr: "Aylık Mühendislik Değer & FinOps Özeti",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Kleine Full-Stack-Product-Pods (3–5 Builder) zu maximalem Output führen",
          en: "Scale Lean High-Ownership Product Pods (3–5 Builders)",
          tr: "Yüksek Sahiplikli Yalın Ürün Ekiplerini (3–5 Kurucu) Maksimum Çıktıya Taşıma",
        },
        hours: 7,
        impact: {
          de: "2x Liefergeschwindigkeit",
          en: "2x feature shipping velocity",
          tr: "2 kat özellik teslimat hızı",
        },
        tools: ["Pod Charter", "Product Analytics", "On-Call Ownership"],
        mission: {
          de: "Reduziere Übergaben zwischen Frontend, Backend, Data und QA, indem ein autonomer Pod eine komplette Kundenmetrik verantwortet.",
          en: "Collapse handoffs across frontend, backend, data, and QA by empowering an autonomous pod to own one customer KPI end-to-end.",
          tr: "Frontend, backend, veri ve QA arasındaki devirleri azaltarak otonom bir ekibin tek bir müşteri metriğini uçtan uca sahiplenmesini sağlayın.",
        },
        artifact: {
          de: "Betriebsmodell für autonome Produkt-Pods",
          en: "Autonomous Product-Pod Operating Blueprint",
          tr: "Otonom Ürün Ekibi Çalışma Taslağı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Sprung auf Head of Engineering / VP Engineering oder Staff+ IC Track",
          en: "Advance to Head / VP of Engineering or Staff+ Principal Track",
          tr: "Head / VP of Engineering veya Staff+ Principal Yoluna Yükseliş",
        },
        hours: 6,
        impact: {
          de: "120k–160k € DACH-Band",
          en: "€120k–160k DACH leadership band",
          tr: "120k–160k € DACH liderlik bandı",
        },
        tools: ["Multi-Year Tech Strategy", "M&A Tech Due Diligence", "EU Compliance"],
        mission: {
          de: "Entscheide bewusst zwischen größerer Org-/P&L-Verantwortung (Head/VP) oder tiefster technischer Hebelwirkung (Staff/Principal) und baue den Nachweis auf.",
          en: "Choose deliberately between multi-team P&L leadership (Head/VP) or high-leverage technical architecture (Staff/Principal).",
          tr: "Çok ekipli P&L liderliği (Head/VP) ile yüksek kaldıraçlı teknik mimari (Staff/Principal) arasında bilinçli seçim yapıp kanıt dosyanızı kurun.",
        },
        artifact: {
          de: "12-Monats Tech- & Org-Strategiepapier",
          en: "12-Month Tech & Org Strategy Memo",
          tr: "12 Aylık Teknoloji & Organizasyon Strateji Belgesi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Head of Engineering / VP Engineering (Scale-up & Mittelstand)",
          en: "Head of Engineering / VP Engineering (Scale-up & Mid-Market)",
          tr: "Head of Engineering / Mühendislik Başkan Yardımcısı (VP)",
        },
        overlap: 88,
        salaryDelta: "+22.000 € – 45.000 € / Jahr",
        riskDrop: "-35% Risiko",
        missing: ["Budget & P&L Planning", "NIS2 / EU AI Act Governance", "Board Reporting"],
        timeframe: {
          de: "60–120 Tage",
          en: "60–120 days",
          tr: "60–120 gün",
        },
      },
      {
        target: {
          de: "Staff / Principal Engineer (Hands-on Architecture Track)",
          en: "Staff / Principal Engineer (Hands-On Architecture Track)",
          tr: "Staff / Principal Mühendis (Uygulamalı Mimari Yolu)",
        },
        overlap: 82,
        salaryDelta: "+15.000 € – 32.000 € / Jahr",
        riskDrop: "-40% Risiko",
        missing: ["Deep Distributed Systems", "Cross-Org RFCs", "Reference Implementations"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Org-Struktur",
        level: "Kritisch",
        title: {
          de: "Flachere Hierarchien: Tech-Firmen ersetzen reine People-Manager durch technische Player-Coaches",
          en: "Flatter org charts: tech employers replace pure people managers with technical player-coaches",
          tr: "Yataylaşan organizasyonlar: teknoloji şirketleri salt insan yöneticilerini teknik oyuncu-koçlarla değiştiriyor",
        },
        summary: {
          de: "Spans of Control wachsen oder Teams werden kleiner – wer seit Jahren keinen Architektur-Diff mehr beurteilen kann, verliert Hebel.",
          en: "Direct-report spans widen while pods shrink — leaders who cannot review architecture diffs firsthand lose leverage fast.",
          tr: "Yönetim açıklıkları büyürken ekipler küçülüyor; mimari kod farklarını bizzat değerlendiremeyen yöneticiler hızla güç kaybediyor.",
        },
        action: {
          de: "Nimm dir ab nächster Woche fest 4 Stunden für tiefes Architektur-Review, Prototyping oder Produktions-Observability.",
          en: "Block 4 protected hours weekly starting Monday for deep architecture reviews, prototyping, or production tracing.",
          tr: "Pazartesiden itibaren derin mimari inceleme, prototipleme veya canlı sistem izleme için haftada 4 korumalı saat ayırın.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Nachwuchs-Krise",
        level: "Hoch",
        title: {
          de: "Junior-Kompetenzlücke: Tech Leads müssen gezielt Debugging-Tiefe gegen blindes Copy-Paste trainieren",
          en: "Junior skill gap: Tech Leads must actively coach deep debugging against blind AI copy-pasting",
          tr: "Junior yetkinlik açığı: Tech Lead'lerin körü körüne AI kopyalamasına karşı derin hata ayıklama koçluğu yapması gerekiyor",
        },
        summary: {
          de: "Teams, die heute gar keine Junioren mehr ausbilden oder sie ungeprüft KI-Code mergen lassen, stehen 2028 ohne Senioren da.",
          en: "Teams that either freeze all junior mentorship or allow unreviewed AI merges face a severe senior cliff by 2028.",
          tr: "Genç mühendis yetiştirmeyi tamamen durduran veya denetimsiz AI kod birleştirmeye izin veren ekipler 2028'de kıdemli krizi yaşayacak.",
        },
        action: {
          de: "Führe monatlich eine 45-minütige Live-Postmortem- oder Debugging-Session ohne KI-Assistenten mit deinem Team durch.",
          en: "Run one 45-minute live incident-debugging walkthrough per month with your team without AI autocomplete.",
          tr: "Ekibinizle ayda bir kez AI otomatik tamamlama olmadan 45 dakikalık canlı arıza çözümleme oturumu yapın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Mittelstand",
        level: "Chance",
        title: {
          de: "DACH-Industrie und Finanzsektor suchen erfahrene Tech Leads für Legacy-Ablösung mit 115k–145k € Paketen",
          en: "DACH industrial and finance firms court seasoned Tech Leads for legacy modernization at €115k–145k",
          tr: "DACH sanayi ve finans şirketleri eski sistem dönüşümü için 115k–145k € paketlerle deneyimli Tech Lead'ler arıyor",
        },
        summary: {
          de: "Gewachsene Monolithen schrittweise per Strangler-Pattern und automatisierten Charakterisierungstests abzulösen ist extrem gefragt.",
          en: "Safely modernizing decades-old monoliths using strangler patterns and AI-assisted characterization tests pays top rates.",
          tr: "On yıllık monolit sistemleri strangler deseni ve AI destekli karakterizasyon testleriyle güvenle yenilemek zirve ücret getiriyor.",
        },
        action: {
          de: "Dokumentiere deine erfolgreichste Migration oder Latenz-/Kostensenkung mit harten Vorher-Nachher-Metriken.",
          en: "Write up your toughest legacy migration or cost reduction with hard before/after uptime and Euro metrics.",
          tr: "En zorlu sistem geçişinizi veya maliyet düşüşünüzü net öncesi/sonrası çalışma süresi ve Euro metrikleriyle belgeleyin.",
        },
      },
    ],
    faqs: [
      {
        question: "Sollte ein Engineering Manager 2026 noch selbst programmieren?",
        answer: "Auf dem kritischen Sprint-Pfad sollte ein EM ab 8+ Mitarbeitenden kein Flaschenhals sein – aber Architektur-Entscheidungen, Datenmodelle, Security-Reviews, KI-Evals und interne Tools hands-on beurteilen und prototypisieren zu können, ist heute wieder Pflicht.",
      },
      {
        question: "Was verdienen Tech Leads und Engineering Manager im DACH-Raum?",
        answer: "In Deutschland und Österreich liegen Tech Leads meist bei 90.000–118.000 €, Engineering Manager und Heads of Engineering zwischen 105.000 € und 150.000 € (in der Schweiz sowie bei US-Tech-Standorten in München/Berlin/Zürich deutlich höher).",
      },
      {
        question: "Tech Lead (IC) oder Engineering Manager – welcher Pfad ist sicherer?",
        answer: "Reines Mittelmanagement ohne Technik-Tiefe ist riskant. Extrem sicher sind sowohl der technische Staff/Principal-Pfad als auch der Player-Coach Engineering Manager mit klarer Produkt- und Kostenverantwortung.",
      },
    ],
  }),

  buildCareerRole({
    slug: "interim-manager-fractional-cfo-cto",
    category: "business_design",
    badge: "Fractional & Interim",
    title: {
      de: "Interim Manager / Fractional Executive (CFO, CTO, COO)",
      en: "Interim Manager & Fractional Executive (CFO, CTO, COO)",
      tr: "Interim Yönetici & Kısmi Zamanlı Üst Düzey Lider (Fractional CFO/CTO/COO)",
    },
    summary: {
      de: "Mittelständler, Scale-ups und Private-Equity-Portfolios buchen 2026 lieber erfahrene Fractional-C-Levels für 1–3 Tage pro Woche als teure Großberatungen. Mit KI-gestützter Finanz-, Prozess- und Code-Diagnostik schaffen Interim-Executives in Woche 1 Klarheit und führen Turnarounds persönlich.",
      en: "DACH mid-market firms, scale-ups, and PE portfolios increasingly hire battle-tested Fractional C-levels 1–3 days a week instead of pricey consulting pyramids. Armed with AI diagnostics across finance, ops, and code, interim leaders deliver week-1 clarity and execute turnarounds firsthand.",
      tr: "DACH orta ölçekli şirketleri, scale-up'lar ve Private Equity portföyleri 2026'da pahalı danışmanlık piramitleri yerine haftada 1–3 gün deneyimli Fractional C-Level liderlerle çalışıyor. AI destekli finans, operasyon ve kod teşhisiyle ilk haftadan netlik yaratan interim yöneticiler dönüşümü bizzat uyguluyor.",
    },
    salaryNow: "125.000 €",
    salaryAi: "172.000 €",
    uplift: "+38%",
    shiftBadge: {
      de: "Einzelmandat → AI-Fractional-Praxis",
      en: "Solo Interim → AI-Leveraged Portfolio",
      tr: "Tekil Görevden AI Kaldıraçlı Portföye",
    },
    risk: 21,
    tasks: [
      {
        label: {
          de: "Erste Datenraum-, SuSa-/BWA- oder Repository-Bestandsaufnahme wochenlang manuell zusammentragen",
          en: "Spending weeks manually compiling initial ledger, BWA, or codebase diagnostics",
          tr: "Mizan, BWA veya kod tabanı ilk durum tespitini haftalarca elle bir araya getirme",
        },
        zone: "automate",
        pct: 79,
        tools: ["Python/DuckDB Diagnostics", "Secured Financial AI", "Repo/Architecture Scanners"],
        move: {
          de: "Verkürze die Diagnosephase von 4 Wochen auf 72 Stunden – ohne eigenes Junior-Analysten-Team bezahlen zu müssen.",
          en: "Compress your diagnostic phase from 4 weeks to 72 hours without carrying junior-analyst overhead.",
          tr: "Genç analist kadrosu taşımaya gerek kalmadan teşhis aşamasını 4 haftadan 72 saate indirin.",
        },
      },
      {
        label: {
          de: "Standard-Board-Packs, Monatsberichte & Richtlinien-Entwürfe für Mandanten erstellen",
          en: "Drafting recurring monthly board packs, investor updates & standard policy templates",
          tr: "Tekrarlayan aylık yönetim kurulu paketlerini, yatırımcı bültenlerini ve standart prosedürleri hazırlama",
        },
        zone: "automate",
        pct: 75,
        tools: ["Automated BI Templates", "Board-Deck Playbooks"],
        move: {
          de: "Bringe deinen eigenen standardisierten Reporting-Stack ins Mandat mit, damit du 2–3 Fractional-Kunden parallel sauber steuern kannst.",
          en: "Bring a battle-tested, automated reporting kit into every mandate so you can serve 2–3 fractional clients cleanly in parallel.",
          tr: "Aynı anda 2–3 kısmi zamanlı müşteriyi pürüzsüz yönetebilmek için her göreve kendi otomatik raporlama setinizle girin.",
        },
      },
      {
        label: {
          de: "13-Wochen-Liquiditätsplanung, Working-Capital-Hebel & Szenario-Stresstests aufbauen",
          en: "Building 13-week rolling liquidity models, working-capital levers & covenant stress tests",
          tr: "13 haftalık yuvarlanan likidite planı, işletme sermayesi kaldıraçları ve finansal taahhüt stres testleri kurma",
        },
        zone: "augment",
        pct: 30,
        tools: ["Rolling Cashflow Engine", "ERP Export Parser", "Scenario Modeling"],
        move: {
          de: "Echtzeit-Transparenz über Zahlungsfähigkeit, Margenfresser und Cloud-/Einkaufskosten macht dein Tagessatz-Honorar in Woche 2 wett.",
          en: "Delivering real-time cash visibility and spotting margin leaks pays back your entire retainer by week 2.",
          tr: "Gerçek zamanlı nakit görünürlüğü sağlamak ve marj kaçaklarını yakalamak ücretinizi daha 2. haftada amorti ettirir.",
        },
      },
      {
        label: {
          de: "KI- & ERP-Sanierungsfahrplan ohne Berater-Buzzwords im Mittelstand umsetzen",
          en: "Executing pragmatic ERP & AI workflow turnarounds inside mid-market operations",
          tr: "Orta ölçekli işletmelerde abartıdan uzak, pragmatik ERP ve AI süreç dönüşümlerini hayata geçirme",
        },
        zone: "augment",
        pct: 27,
        tools: ["Process Triage", "Vendor Renegotiation", "Clean Core / Automation"],
        move: {
          de: "Rette festgefahrene IT-/ERP-Projekte durch radikalen Scope-Schnitt und sofort wirksame Automatisierungen im Kerngeschäft.",
          en: "Rescue stalled IT/ERP rollouts by ruthlessly cutting scope bloat and shipping high-ROI core automations.",
          tr: "Tıkanmış BT/ERP projelerini kapsam şişkinliğini radikal biçimde budayarak ve yüksek getirili otomasyonları devreye alarak kurtarın.",
        },
        selected: false,
      },
      {
        label: {
          de: "Banken-Stillhalteabkommen, Investoren-Runden, Carve-outs & harte Sanierung verhandeln",
          en: "Negotiating bank standstill agreements, PE buyouts, carve-outs & crisis turnarounds",
          tr: "Banka yapılandırma anlaşmalarını, yatırım turlarını, şirket bölünmelerini (carve-out) ve kriz dönüşümlerini müzakere etme",
        },
        zone: "moat",
        pct: 7,
        tools: ["IDW S6 / StaRUG Kontext", "Bankenrunde", "M&A Exit Readiness"],
        move: {
          de: "Wenn Hausbanken nervös werden oder ein Gesellschafterstreit eskaliert, zählt nur persönliche Seniorität und Krisen-Track-Record.",
          en: "When lender syndicates tighten or founder disputes flare up, only grey-haired credibility and calm authority close the room.",
          tr: "Bankalar tedirgin olduğunda veya ortaklar arası kriz büyüdüğünde masayı yalnızca kanıtlanmış kıdem ve soğukkanlı otorite toplar.",
        },
      },
      {
        label: {
          de: "Organisatorische Übergangsführung (CRO/CFO/CTO auf Zeit) & Nachfolger-Einarbeitung",
          en: "Bearing interim executive authority (acting CFO/CTO/COO) & hiring your permanent successor",
          tr: "Geçici icra yetkisi üstlenme (vekil CFO/CTO/COO) ve kalıcı halefi işe alıp devretme",
        },
        zone: "moat",
        pct: 6,
        tools: ["Organ- / Prokura-Sorgfalt", "Executive Search", "Handover Governance"],
        move: {
          de: "Berater liefern Folien und gehen – Interim-Executives treffen unpopuläre Entscheidungen, stabilisieren Teams und übergeben sauber.",
          en: "Consultants leave slide decks; interim executives make hard calls, steady anxious teams, and hand over a running machine.",
          tr: "Danışmanlar slayt bırakıp gider; interim liderler ise zor kararları alır, ekibi sakinleştirir ve işleyen bir makine devreder.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Eigenes 72-Stunden-Diagnose-Toolkit (Finance / Tech / Ops) bauen",
          en: "Build Your Proprietary 72-Hour Diagnostic Kit (Finance / Tech / Ops)",
          tr: "Kendi 72 Saatlik Hızlı Teşhis Setinizi (Finans / Teknoloji / Operasyon) Kurma",
        },
        hours: 8,
        impact: {
          de: "Sofortiger Wow-Effekt Tag 3",
          en: "Day-3 client awe",
          tr: "3. günde müşteride tam güven",
        },
        tools: ["DATEV/SAP-Parser", "13-Week Cash Template", "Code/Cloud Audit Script"],
        mission: {
          de: "Standardisiere deine Checklisten und Auswerteskripte für Woche 1 (Cash-Burn, Kundenklumpen, Verträge, Tech-Risiken, Top-Talente).",
          en: "Package reusable scripts and checklists for week 1 covering cash burn, customer churn, vendor bloat, and key-person risk.",
          tr: "Nakit yakımı, müşteri yoğunlaşması, tedarikçi şişkinliği ve kilit personel riskini kapsayan 1. hafta teşhis şablonlarınızı paketleyin.",
        },
        artifact: {
          de: "Wiederverwendbares 72h-Mandats-Audit-Kit",
          en: "Proprietary 72-Hour Mandate Audit Kit",
          tr: "Yeniden Kullanılabilir 72 Saatlik Görev Denetim Seti",
        },
      },
      {
        phase: 1,
        title: {
          de: "Rechtssichere Vertragsstruktur (Scheinselbstständigkeit & D&O-Haftung im DACH-Raum)",
          en: "Bulletproof DACH Contracting (Misclassification & D&O Liability Shield)",
          tr: "DACH Uyumlu Sözleşme Yapısı (Sahte Serbest Çalışma & D&O Sorumluluk Kalkanı)",
        },
        hours: 5,
        impact: {
          de: "Null DRV-/Haftungs-Risiko",
          en: "Zero DRV or personal liability trap",
          tr: "Sıfır SGK/DRV ve şahsi sorumluluk riski",
        },
        tools: ["GmbH/UG-Struktur", "D&O-Versicherung", "Klare Abgrenzung Weisungsfreiheit"],
        mission: {
          de: "Prüfe Dienstvertrag, mehrere parallele Auftraggeber, eigene Infrastruktur und Haftungsbegrenzung sauber gegen Statusfeststellungs-Risiken.",
          en: "Structure your GmbH/retainer terms, multi-client footprint, and D&O coverage to stay airtight against German DRV status audits.",
          tr: "Şirket/retainer sözleşmelerinizi, çoklu müşteri yapınızı ve D&O sigortanızı Alman DRV statü denetimlerine karşı tam korumalı kurgulayın.",
        },
        artifact: {
          de: "Geprüftes Fractional-/Interim-Vertragswerk",
          en: "Compliance-Cleared Retainer Contract Pack",
          tr: "Mevzuat Uyumlu Retainer Sözleşme Paketi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Produktisiertes Fractional-Angebot (statt reinem Tagessatz-Verkauf)",
          en: "Productize Your Fractional Retainer (Outcome Tiers Over Day Rates)",
          tr: "Fractional Hizmetinizi Ürünleştirme (Günlük Ücret Yerine Sonuç Paketleri)",
        },
        hours: 6,
        impact: {
          de: "Planbare 12–18k € Monats-Retainer",
          en: "Predictable €12k–18k/mo retainers",
          tr: "Öngörülebilir 12k–18k €/ay retainer",
        },
        tools: ["3-Stufen-Retainer", "Scope-Guardrails", "KPI-Cockpit"],
        mission: {
          de: "Definiere ein klares Monats-Mandat (z. B. ‚Exit-Readiness CFO 6 Tage/Monat‘ oder ‚AI-Modernization CTO 4 Tage/Monat‘) mit festen Lieferobjekten.",
          en: "Package a crisp monthly retainer (e.g., 'Exit-Ready CFO — 6 days/mo' or 'Turnaround CTO — 5 days/mo') around concrete deliverables.",
          tr: "Somut çıktılara dayalı net bir aylık paket tanımlayın (ör. 'Satışa Hazırlık CFO — ayda 6 gün' veya 'Dönüşüm CTO — ayda 5 gün').",
        },
        artifact: {
          de: "Fractional-Mandats-Angebotsdeck",
          en: "Productized Fractional Mandate Deck",
          tr: "Ürünleştirilmiş Fractional Teklif Sunumu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Asynchrones Multi-Mandats-Operating-System (2–3 Firmen parallel)",
          en: "Async Multi-Mandate Operating Cadence (Run 2–3 Clients Cleanly)",
          tr: "Asenkron Çoklu Görev İşletim Sistemi (2–3 Şirketi Paralel Yönetme)",
        },
        hours: 6,
        impact: {
          de: "+40 % Jahreseinkommen ohne 80h-Woche",
          en: "+40% annual income without burnout",
          tr: "Tükenmeden +%40 yıllık gelir",
        },
        tools: ["Mandats-getrennte AI-Workspaces", "Feste Board-Slots", "Delegations-Matrix"],
        mission: {
          de: "Trenne Mandantendaten strikt in isolierten Umgebungen und etabliere feste Wochen-Rhythmen für Liquidität, Führungsteam und Gesellschafter.",
          en: "Enforce strict tenant isolation across client data and run fixed weekly cadences for cash, leadership syncs, and shareholders.",
          tr: "Müşteri verilerini izole ortamlarda kesin biçimde ayırın ve nakit, liderlik ekibi ile hissedarlar için sabit haftalık ritimler kurun.",
        },
        artifact: {
          de: "Mandats-Trennungs- & Wochenrhythmus-Plan",
          en: "Multi-Client Governance & Cadence Blueprint",
          tr: "Çoklu Müşteri Yönetişim & Haftalık Ritim Planı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Deal-Pipeline über PE-Operating-Partner, M&A-Berater, Banken & Kanzleien",
          en: "Build Direct Origination With PE Funds, Restructuring Lawyers & Banks",
          tr: "PE Fonları, Yeniden Yapılandırma Hukukçuları ve Bankalarla Doğrudan İş Akışı Kurma",
        },
        hours: 7,
        impact: {
          de: "Keine Provider-Provision (20–30 % sparen)",
          en: "Bypass 20–30% agency markups",
          tr: "%20–30 aracı komisyonunu aşma",
        },
        tools: ["PE-Netzwerk", "Fallstudien anonymisiert", "Quartals-Briefing"],
        mission: {
          de: "Baue direkte Beziehungen zu 15 Private-Equity-Direktoren, Sanierungsanwälten, Wirtschaftsprüfern und VC-Partnern im DACH-Raum auf.",
          en: "Cultivate direct relationships with 15 DACH PE directors, restructuring partners, auditors, and family-office leads.",
          tr: "DACH bölgesindeki 15 PE direktörü, yeniden yapılandırma avukatı, denetçi ve aile ofisi yöneticisiyle doğrudan ilişki ağı kurun.",
        },
        artifact: {
          de: "3 anonymisierte Turnaround-Case-Studies",
          en: "3 Anonymized Turnaround Case Dossiers",
          tr: "3 Anonimleştirilmiş Dönüşüm Vaka Dosyası",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Beirats-/Aufsichtsrats-Mandate & Equity-Sweetener verhandeln",
          en: "Layer Advisory Board Seats & Exit/Turnaround Equity Kickers",
          tr: "Danışma/Yönetim Kurulu Üyelikleri ve Çıkış (Exit) Başarı Primi Ekleme",
        },
        hours: 5,
        impact: {
          de: "170k–240k € + Upside",
          en: "€170k–240k + equity upside",
          tr: "170k–240k € + değer artış primi",
        },
        tools: ["Phantom Shares / Exit Bonus", "Beiratsvertrag"],
        mission: {
          de: "Wandle erfolgreiche 6–12-Monats-Mandate nach Übergabe in ein laufendes Beiratsmandat oder vereinbare erfolgsabhängige Exit-/EBITDA-Boni.",
          en: "Convert completed operational turnarounds into ongoing advisory-board retainers or negotiate EBITDA/exit value kickers.",
          tr: "Tamamlanan operasyonel dönüşümleri sürekli danışma kurulu üyeliğine dönüştürün veya FAVÖK/satış değer artış primleri müzakere edin.",
        },
        artifact: {
          de: "Beirats- & Performance-Bonus-Term-Sheet",
          en: "Advisory Transition & Success-Fee Term Sheet",
          tr: "Danışma Kurulu Geçiş & Başarı Primi Şartnamesi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Private-Equity Operating Partner (Portfolio-Wertsteigerung)",
          en: "Private Equity Operating Partner (Portfolio Value Creation)",
          tr: "Private Equity Operasyon Ortağı (Portföy Değer Yaratımı)",
        },
        overlap: 88,
        salaryDelta: "+30.000 € – 75.000 € / Jahr + Carry",
        riskDrop: "-35% Risiko",
        missing: ["Multi-Asset Playbooks", "Add-on M&A Integration", "Exit Vendor DD"],
        timeframe: {
          de: "90 Tage",
          en: "90 days",
          tr: "90 gün",
        },
      },
      {
        target: {
          de: "CRO / Sanierungsgeschäftsführer (§ 270b InsO / StaRUG) auf Zeit",
          en: "Chief Restructuring Officer (CRO) / Turnaround Managing Director",
          tr: "Yeniden Yapılandırma Direktörü (CRO) / Kriz Genel Müdürü",
        },
        overlap: 82,
        salaryDelta: "+35.000 € – 80.000 € / Jahr",
        riskDrop: "-40% Risiko",
        missing: ["Insolvenz-/Sanierungsrecht DACH", "Banken-Konsortien", "Sozialplan/Interessenausgleich"],
        timeframe: {
          de: "90–120 Tage",
          en: "90–120 days",
          tr: "90–120 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Fractional-Boom",
        level: "Chance",
        title: {
          de: "Mittelstand ab 5–50 Mio. € Umsatz bucht verstärkt Fractional CFOs und CTOs statt Vollzeit-C-Level für 180k €+",
          en: "DACH firms at €5M–50M revenue increasingly hire Fractional CFOs/CTOs over €180k+ full-time executives",
          tr: "5–50 milyon € cirolu DACH şirketleri 180k €+ tam zamanlı yönetici yerine hızla Fractional CFO ve CTO modeline yöneliyor",
        },
        summary: {
          de: "Unternehmer bekommen 20 Jahre Erfahrung für 2 Tage pro Woche – und die KI-gestützte Ausführung ersetzt das frühere Stabsteam.",
          en: "Founders get 20 years of executive scar tissue 2 days a week while AI automation handles the analyst legwork.",
          tr: "Şirket sahipleri haftada 2 gün 20 yıllık üst düzey deneyime erişirken AI otomasyonu arka plandaki analist işini üstleniyor.",
        },
        action: {
          de: "Schärfe dein Profil spitz auf 1 klares Problem (z. B. ‚Nachfolge-/Exit-CFO‘ oder ‚Post-Merger-ERP/AI-CTO‘) statt Bauchladen.",
          en: "Sharpen your positioning around 1 high-stakes trigger (e.g., 'Exit-Readiness CFO' or 'Post-Merger CTO') rather than generalist consulting.",
          tr: "Konumlandırmanızı genel danışmanlık yerine tek bir kritik tetikleyiciye (ör. 'Satışa Hazırlık CFO' veya 'Birleşme Sonrası CTO') odaklayın.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Restrukturierung",
        level: "Hoch",
        title: {
          de: "Hohe Nachfrage nach Interim-COOs und -CFOs in Zulieferindustrie, Bauzulieferern und Handel",
          en: "Surging demand for interim COOs and CFOs across industrial suppliers, building materials, and retail",
          tr: "Yan sanayi, yapı malzemeleri ve perakendede interim COO ve CFO talebi hızla yükseliyor",
        },
        summary: {
          de: "Working-Capital-Freisetzung, Einkaufssenkung und Standortsanierung treiben die Auslastung erfahrener Interim-Manager über 85 %.",
          en: "Working-capital release, sourcing savings, and plant turnarounds push utilization of seasoned interim leaders past 85%.",
          tr: "İşletme sermayesi çözümü, satın alma tasarrufu ve tesis rehabilitasyonu deneyimli interim liderlerin doluluğunu %85'in üzerine taşıyor.",
        },
        action: {
          de: "Frische Kontakte zu 5 Wirtschaftsprüfern, Kreditabteilungen oder M&A-Boutiquen in deiner Region aktiv auf.",
          en: "Reconnect this week with 5 audit partners, corporate-credit heads, or M&A boutiques in your DACH region.",
          tr: "Bu hafta bölgenizdeki 5 bağımsız denetim ortağı, kurumsal kredi yöneticisi veya M&A butiğiyle bağlantınızı tazeleyin.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Scheinselbstständigkeit",
        level: "Kritisch",
        title: {
          de: "Deutsche Rentenversicherung (DRV) prüft Interim-Verträge genau auf Eingliederung in die Linienorganisation",
          en: "German pension authorities (DRV) scrutinize interim contracts closely for organizational integration",
          tr: "Alman Emeklilik Kurumu (DRV) interim sözleşmelerini organizasyona entegrasyon açısından sıkı denetliyor",
        },
        summary: {
          de: "Klare Projekt-/Meilenstein-Abgrenzung, keine Urlaubsgenehmigungspflicht und parallele Mandate schützen Auftraggeber und Interim-Profi.",
          en: "Clear milestone scopes, entrepreneurial autonomy, and parallel clients protect both mid-market clients and fractional executives.",
          tr: "Net kilometre taşı kapsamı, girişimci özerkliği ve paralel müşteriler hem şirketi hem de fractional yöneticiyi korur.",
        },
        action: {
          de: "Prüfe deinen Mustervertrag und deinen E-Mail-/LinkedIn-Auftritt beim Kunden auf saubere External-Kennzeichnung.",
          en: "Audit your contract template and client email signature to ensure unmistakable external-mandate framing.",
          tr: "Sözleşme şablonunuzu ve müşteri e-posta imzanızı net dış görev (external) ayrımı açısından gözden geçirin.",
        },
      },
    ],
    faqs: [
      {
        question: "Welche Tagessätze und Jahreseinkommen erzielen Interim Manager & Fractional Executives 2026?",
        answer: "Erfahrene Fractional CFOs, CTOs und COOs berechnen im DACH-Raum meist 1.100 € bis 1.900 € Tagessatz (bzw. 6.000–14.000 € Monats-Retainer pro Mandat für 1–2 Tage/Woche). Bei guter Auslastung oder 2–3 parallelen Fractional-Mandaten liegen die Netto-Honorare nach Kosten meist zwischen 125.000 € und über 200.000 € p. a.",
      },
      {
        question: "Ab wann lohnt sich der Wechsel aus der Festanstellung in Fractional / Interim?",
        answer: "Sinnvoll sind mindestens 8–12 Jahre echte Führungs- und Krisenerfahrung (P&L, Sanierung, Skalierung, M&A oder große Tech-Transformation), 6 Monate Liquiditätspuffer und ein aktives Netzwerk zu Investoren, Geschäftsführern oder Interim-Providern.",
      },
      {
        question: "Wie verändert KI das Geschäftsmodell von Fractional Executives?",
        answer: "Massiv positiv: Während früher ein Interim-CFO oder -CTO auf langsame interne Zuarbeit angewiesen war, analysierst du heute Bilanzen, Verträge, Cloud-Rechnungen und Code-Repos mit KI-Tools selbst in Stunden – dein effektiver Hebel pro gebuchtem Tag verdoppelt sich.",
      },
    ],
  }),

  buildCareerRole({
    slug: "patentanwalt-patentingenieur",
    category: "finance_law",
    badge: "IP & Patente",
    title: {
      de: "Patentingenieur/in & Patentanwalt / Patentanwältin",
      en: "Patent Engineer & European / German Patent Attorney",
      tr: "Patent Mühendisi & Avrupa / Alman Patent Vekili",
    },
    summary: {
      de: "Stand-der-Technik-Erstrecherchen, Bezugszeichen-Prüfungen und Beschreibungs-Rohfassungen beschleunigen mandantensichere IP-KIs massiv. Unangreifbare Patentansprüche nach EPÜ, Freedom-to-Operate-Gutachten und Verletzungs-/Einspruchsverfahren vor EPA und Einheitlichem Patentgericht (UPC) bleiben hoch dotierte Königsklasse.",
      en: "Initial prior-art scans, reference-numeral checks, and background-section drafts accelerate sharply with zero-retention IP AI tools. Bulletproof EPC claim architecture, Freedom-to-Operate clearances, and opposition or infringement litigation before the EPO and UPC remain elite human craft.",
      tr: "Önceki teknik ön taramaları, referans numarası kontrolleri ve tarifname arka plan taslakları güvenli IP yapay zekâ araçlarıyla büyük hız kazanıyor. Avrupa Patent Sözleşmesi'ne (EPC) uygun sarsılmaz istem mimarisi, faaliyet serbestisi (FTO) analizleri ve EPO/UPC önündeki itiraz ve tecavüz davaları ise üst düzey uzmanlık kalmaya devam ediyor.",
    },
    salaryNow: "92.000 €",
    salaryAi: "126.000 €",
    uplift: "+37%",
    shiftBadge: {
      de: "Entwurfstext → Anspruch & UPC",
      en: "Spec Drafting → Claim & UPC Strategy",
      tr: "Metin Taslağından İstem & UPC Stratejisine",
    },
    risk: 34,
    tasks: [
      {
        label: {
          de: "Stand-der-Technik-Einleitung schreiben, Bezugszeichenlisten abgleichen & Übersetzungen prüfen",
          en: "Drafting background sections, cross-checking figure reference numerals & verifying translations",
          tr: "Tekniğin bilinen durumu girişini yazma, şekil referans numaralarını eşleştirme ve çevirileri kontrol etme",
        },
        zone: "automate",
        pct: 81,
        tools: ["Solve Intelligence / Rowan / Patlytics", "Zero-Retention LLM", "EPO Machine Translation"],
        move: {
          de: "Nutze lokal abgesicherte IP-KI für formale Konsistenzprüfungen (Art. 123(2) EPÜ Support-Check) und investiere die Zeit in den Hauptanspruch.",
          en: "Use zero-retention IP tools for formal consistency and Art. 123(2) EPC support checks while pouring your focus into claim 1.",
          tr: "Biçimsel tutarlılık ve EPC Madde 123(2) destek kontrolleri için sıfır veri saklamalı IP araçlarını kullanın; odağınızı 1. isteme verin.",
        },
      },
      {
        label: {
          de: "Erste Keyword-/Klassifikations-Recherchen in weltweiten Patentdatenbanken durchführen",
          en: "Running initial keyword & CPC/IPC semantic searches across global patent databases",
          tr: "Küresel patent veritabanlarında ilk anahtar kelime ve CPC/IPC semantik aramalarını yürütme",
        },
        zone: "automate",
        pct: 76,
        tools: ["Semantic Patent Search", "Espacenet / PatBase AI", "Asian Prior-Art Search"],
        move: {
          de: "Überbrücke chinesische, japanische und koreanische Entgegenhaltungen per Semantik-Suche in Minuten und bewerte selbst den Aufgabe-Lösungs-Ansatz.",
          en: "Surface Chinese, Japanese, and Korean prior art in minutes via semantic search, then judge inventive step under EPO problem-solution rules.",
          tr: "Çince, Japonca ve Korece önceki teknik belgeleri semantik aramayla dakikalar içinde yakalayın; buluş basamağını EPO problem-çözüm yaklaşımıyla siz değerlendirin.",
        },
      },
      {
        label: {
          de: "Prüfungsbescheide (EPA / DPMA / USPTO) erwidern & Hilfsanträge strategisch staffeln",
          en: "Responding to EPO/DPMA/USPTO office actions & structuring fallback auxiliary requests",
          tr: "EPO/DPMA/USPTO inceleme raporlarını yanıtlama ve kademeli yardımcı istem stratejileri kurma",
        },
        zone: "augment",
        pct: 36,
        tools: ["Claim-Chart-Analyse", "Aufgabe-Lösungs-Ansatz (EPA)", "Art. 123(2) Check"],
        move: {
          de: "Unzulässige Erweiterungen (Art. 123(2) EPÜ) sind tödlich im Einspruch – präzise Offenbarungs-Kontrolle schlägt jede Text-Automatik.",
          en: "Added-matter traps under Art. 123(2) EPC are fatal in opposition — surgical basis verification beats generic text generation.",
          tr: "EPC Madde 123(2) kapsam aşımı tuzakları itiraz aşamasında öldürücüdür; cerrahi titizlikte açıklama kontrolü her türlü otomatik metni geçer.",
        },
      },
      {
        label: {
          de: "Computerimplementierte Erfindungen (KI, MedTech, Steuerung) nach Art. 52 EPÜ patentfähig schneiden",
          en: "Framing AI, software & control inventions for technical character under Art. 52 EPC / G 1/19",
          tr: "Yapay zekâ, yazılım ve kontrol buluşlarını EPC Madde 52 / G 1/19 teknik karakter kriterine uygun kurgulama",
        },
        zone: "augment",
        pct: 29,
        tools: ["EPA Richtlinien G-II 3.3", "Technical-Effect Framing"],
        move: {
          de: "Alle Branchen wollen KI-Funktionen schützen, scheitern aber an ‚abstrakter Mathematik‘ – wer den technischen Effekt herausarbeitet, gewinnt Top-Mandate.",
          en: "Every R&D team wants to patent AI features yet trips over excluded mathematical methods — framing the technical effect wins flagship mandates.",
          tr: "Her Ar-Ge ekibi AI özelliklerini patentlemek istiyor ancak soyut matematik engeline takılıyor; teknik etkiyi doğru kurgulayan uzman en değerli dosyaları kazanır.",
        },
        selected: false,
      },
      {
        label: {
          de: "Erfinder-Interviews im Labor/Werk führen & umgehungssichere Anspruchskategorien entwerfen",
          en: "Conducting deep inventor harvesting sessions & architecting design-around-proof claim sets",
          tr: "Ar-Ge ekibiyle derin buluş çıkarma görüşmeleri yapma ve etrafından dolaşılamaz istem mimarisi tasarlama",
        },
        zone: "moat",
        pct: 11,
        tools: ["Erfinder-Befragung", "Wettbewerber-Umgehungsanalyse", "ArbnErfG"],
        move: {
          de: "Entwickler nennen oft nur ihre konkrete Code- oder Bauteil-Lösung – erst dein Nachbohren legt das breite Schutzprinzip frei.",
          en: "Engineers usually describe only their narrow implementation — probing questions uncover the broad commercial claim scope.",
          tr: "Mühendisler genellikle yalnızca kendi dar uygulamalarını anlatır; geniş ticari koruma kapsamını ortaya çıkaran sizin derinlemesine sorularınızdır.",
        },
      },
      {
        label: {
          de: "Einspruchs-, Nichtigkeits- & Verletzungsverfahren vor EPA, BPatG und Einheitlichem Patentgericht (UPC)",
          en: "Leading opposition, nullity & infringement litigation before the EPO, German courts & the UPC",
          tr: "EPO, Alman mahkemeleri ve Birleşik Patent Mahkemesi (UPC) önünde itiraz, hükümsüzlük ve tecavüz davalarını yürütme",
        },
        zone: "moat",
        pct: 8,
        tools: ["Mündliche Verhandlung", "UPC Litigation", "Freedom-to-Operate (FTO) Haftung"],
        move: {
          de: "Mündliche Verhandlungen in München, Mannheim, Düsseldorf oder Den Haag und haftungsbewehrte FTO-Freigaben sind zu 100 % Anwalts-Domäne.",
          en: "Oral proceedings in Munich, Mannheim, Düsseldorf, or the UPC alongside liability-backed FTO opinions remain pure attorney territory.",
          tr: "Münih, Mannheim, Düsseldorf veya UPC'deki sözlü duruşmalar ve sorumluluk taşıyan FTO onayları %100 vekil uzmanlığıdır.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Geheimhaltungssichere KI-Workflows ohne Neuheits-Schaden (§ 203 StGB / Art. 54 EPÜ)",
          en: "Zero-Leakage IP AI Workflows Preserving Novelty & § 203 StGB Secrecy",
          tr: "Yenilik Kriterini ve Meslek Sırrını (§ 203 StGB / Madde 54 EPC) Koruyan Sıfır Sızıntılı AI Akışı",
        },
        hours: 5,
        impact: {
          de: "100 % Mandanten- & Neuheitsschutz",
          en: "Zero novelty or privilege risk",
          tr: "Sıfır yenilik kaybı ve gizlilik riski",
        },
        tools: ["On-Prem / EU Zero-Retention IP AI", "BRAO/PAO Compliance"],
        mission: {
          de: "Prüfe und dokumentiere einen nachweislich trainingsfreien, verschlüsselten Workflow für unveröffentlichte Erfindungsmeldungen.",
          en: "Audit and lock down a zero-data-retention, encrypted drafting environment safe for unpublished invention disclosures.",
          tr: "Yayınlanmamış buluş bildirimleri için sıfır veri saklamalı ve şifreli bir çalışma ortamını denetleyip standartlaştırın.",
        },
        artifact: {
          de: "Kanzlei-/Abteilungs-KI-Sicherheitsrichtlinie",
          en: "IP Confidentiality & AI Governance Protocol",
          tr: "IP Gizlilik & AI Yönetişim Protokolü",
        },
      },
      {
        phase: 1,
        title: {
          de: "Automatisierter Art.-123(2)-EPÜ- & Bezugszeichen-Qualitäts-Check",
          en: "Automated Art. 123(2) EPC Basis & Reference-Sign Quality Audit",
          tr: "Otomatik EPC Madde 123(2) Dayanak & Referans Numarası Kalite Denetimi",
        },
        hours: 6,
        impact: {
          de: "-50 % formale Korrekturzeit",
          en: "-50% formal proofreading time",
          tr: "Biçimsel kontrol süresinde -%50",
        },
        tools: ["Claim-to-Spec Mapper", "Antecedent-Basis Checker"],
        mission: {
          de: "Richte einen systematischen Prüfprozess ein, der vor jeder Einreichung Rückbezüge, Begriffs-Konsistenz und wörtliche Stützung in der Beschreibung prüft.",
          en: "Establish a pre-filing check verifying antecedent basis, terminology consistency, and verbatim support across claims and description.",
          tr: "Her başvurudan önce istem–tarifname terim tutarlılığını ve birebir metin dayanağını doğrulayan bir ön kontrol süreci kurun.",
        },
        artifact: {
          de: "Zero-Defect Einreichungs-Checkliste",
          en: "Zero-Defect EPC Filing Audit Checklist",
          tr: "Sıfır Hatalı EPC Başvuru Denetim Listesi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Patentierung von KI-, Sensorik- & Software-Erfindungen (EPA G 1/19)",
          en: "Master Patenting AI, Sensor & Control Inventions Under EPO G 1/19",
          tr: "EPO G 1/19 Kapsamında AI, Sensör & Kontrol Buluşlarının Patentlenmesinde Uzmanlaşma",
        },
        hours: 8,
        impact: {
          de: "Gefragteste IP-Nische 2026",
          en: "Hottest 2026 DACH IP niche",
          tr: "2026 DACH pazarının en sıcak IP nişi",
        },
        tools: ["EPA Beschwerdekammer-Praxis", "Technical Implementation Claims"],
        mission: {
          de: "Formuliere für 3 reale Software-/KI-Erfindungsmeldungen Ansprüche, die physikalische Messdaten, Hardware-Ressourcen oder Regelstrecken technisch einbinden.",
          en: "Draft claim sets for 3 AI/software disclosures anchored cleanly in physical sensor inputs, hardware constraints, or control loops.",
          tr: "3 gerçek AI/yazılım buluşu için fiziksel sensör girdilerine, donanım kısıtlarına veya kontrol döngülerine dayanan istem setleri yazın.",
        },
        artifact: {
          de: "CII-/KI-Anspruchsmuster-Bibliothek",
          en: "CII & AI Patenting Playbook (EPC)",
          tr: "Bilgisayar Uygulamalı & AI Patentleme Rehberi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "KI-beschleunigte Freedom-to-Operate-(FTO)- & Claim-Chart-Analyse",
          en: "AI-Accelerated Freedom-to-Operate (FTO) & Claim-Chart Triage",
          tr: "AI Hızlandırmalı Faaliyet Serbestisi (FTO) & İstem Tablosu (Claim Chart) Triyajı",
        },
        hours: 8,
        impact: {
          de: "Hoher strategischer Produktwert",
          en: "High-margin product-launch clearance",
          tr: "Yüksek katma değerli ürün lansman onayı",
        },
        tools: ["Semantic Clustering", "Rechtsstands-Monitoring", "Design-Around Workshop"],
        mission: {
          de: "Filtere 300 relevante Wettbewerber-Schutzrechte effizient auf die 8 kritischen Blockadepatente herunter und erarbeite mit R&D eine technische Umgehung.",
          en: "Triage 300 competitor filings down to the 8 high-risk blocking claims and co-design a non-infringing workaround with R&D.",
          tr: "300 rakip başvurusunu en yüksek riskli 8 engelleyici isteme indirin ve Ar-Ge ekibiyle ihlal yaratmayan teknik alternatif geliştirin.",
        },
        artifact: {
          de: "FTO-Risikomatrix & Design-Around-Protokoll",
          en: "FTO Risk Matrix & Design-Around Brief",
          tr: "FTO Risk Matrisi & Etrafından Dolaşma Raporu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "EQE-Bestehen (European Patent Attorney) & UPC-Litigation-Zertifikat",
          en: "Pass the EQE (European Patent Attorney) & Earn UPC Representation",
          tr: "Avrupa Yeterlilik Sınavını (EQE) Geçme & UPC Dava Temsil Yetkisi",
        },
        hours: 12,
        impact: {
          de: "+35.000–60.000 € Einkommenssprung",
          en: "+€35k–60k qualification leap",
          tr: "+35k–60k € unvan sıçraması",
        },
        tools: ["EQE Modular Papers", "European Patent Litigation Certificate"],
        mission: {
          de: "Sichere dir die Zulassung vor dem Europäischen Patentamt (EPA) und die Vertretungsbefugnis vor dem Einheitlichen Patentgericht (UPC).",
          en: "Complete your European Patent Attorney qualification and Unified Patent Court litigation credential.",
          tr: "Avrupa Patent Vekilliği (EPA) yeterliliğinizi ve Birleşik Patent Mahkemesi (UPC) dava temsil sertifikanızı tamamlayın.",
        },
        artifact: {
          de: "EPA-Zulassung & UPC-Prozessstrategie-Dossier",
          en: "EPO Admission & UPC Litigation Playbook",
          tr: "EPO Vekillik Kaydı & UPC Dava Strateji Dosyası",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "IP-Portfolio-Wertsteuerung für M&A, Lizenzierung & Festpreis-Budgets",
          en: "Commercial IP Portfolio Strategy, Licensing & Value-Based Pricing",
          tr: "M&A, Lisanslama ve Değer Odaklı Ücretlendirme İçin Ticari IP Portföy Yönetimi",
        },
        hours: 6,
        impact: {
          de: "Partner-Track / Head of IP",
          en: "Partner / Head of IP track",
          tr: "Ortaklık (Partner) / Head of IP yolu",
        },
        tools: ["IP Due Diligence", "Pruning Analytics", "Value Billing"],
        mission: {
          de: "Richte Kanzlei-Honorare oder Industrie-Portfolios auf strategischen Schutzwert aus (teure tote Patente streichen, Kern-Technologie umzingeln).",
          en: "Prune dead maintenance fees and concentrate filings into defensive/licensing picket fences tied directly to product margin.",
          tr: "Ticari değeri kalmamış yıllık harçları budayın ve başvuruları doğrudan ürün marjını koruyan stratejik patent çitlerine yoğunlaştırın.",
        },
        artifact: {
          de: "Vorstands-IP-Strategie & Portfolio-Audit",
          en: "Executive IP Strategy & Pruning Audit",
          tr: "Üst Yönetim IP Strateji & Portföy Denetimi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Zugelassener Vertreter vor dem EPA / Partner Patentanwaltskanzlei (UPC)",
          en: "European Patent Attorney / IP Law Firm Partner (UPC Litigation)",
          tr: "Avrupa Patent Vekili / Patent Bürosu Ortağı (UPC Davaları)",
        },
        overlap: 90,
        salaryDelta: "+35.000 € – 85.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["EQE / Deutsche Patentanwaltsprüfung", "UPC Litigation", "Mandanten-Akquise"],
        timeframe: {
          de: "12–24 Monate (Prüfungszyklus)",
          en: "12–24 months (exam track)",
          tr: "12–24 ay (sınav takvimi)",
        },
      },
      {
        target: {
          de: "Head of IP / Senior IP Counsel (DeepTech, Pharma, MedTech, Industrie)",
          en: "Head of IP / Senior Inhouse IP Counsel (DeepTech, MedTech, Industry)",
          tr: "Fikri Mülkiyet Direktörü (Head of IP) / Kıdemli Kurum İçi IP Müşaviri",
        },
        overlap: 86,
        salaryDelta: "+24.000 € – 50.000 € / Jahr",
        riskDrop: "-36% Risiko",
        missing: ["IP M&A Due Diligence", "Arbeitnehmererfinderrecht (ArbnErfG)", "Lizenzverträge"],
        timeframe: {
          de: "60–120 Tage",
          en: "60–120 days",
          tr: "60–120 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "UPC-Gericht",
        level: "Chance",
        title: {
          de: "München, Düsseldorf und Mannheim festigen Spitzenstellung im Einheitlichen Patentgericht (UPC)",
          en: "Munich, Düsseldorf, and Mannheim cement global dominance inside the Unified Patent Court (UPC)",
          tr: "Münih, Düsseldorf ve Mannheim Birleşik Patent Mahkemesi (UPC) içindeki küresel liderliğini perçinliyor",
        },
        summary: {
          de: "Schnelle grenzüberschreitende Unterlassungsverfügungen ziehen internationale Tech-, Pharma- und Halbleiter-Mandate nach Deutschland.",
          en: "Fast pan-European injunctions pull high-stakes US and Asian tech, pharma, and semiconductor mandates into German IP firms.",
          tr: "Hızlı Avrupa geneli ihtiyati tedbir kararları; ABD ve Asya'nın teknoloji, ilaç ve yarı iletken davalarını Alman IP bürolarına çekiyor.",
        },
        action: {
          de: "Verfolge monatlich aktuelle UPC-Leitentscheidungen zu Anspruchauslegung und einstweiligen Verfügungen.",
          en: "Track monthly landmark UPC rulings on claim construction and preliminary injunctions in your technical field.",
          tr: "Teknik alanınızdaki emsal UPC istem yorumu ve ihtiyati tedbir kararlarını aylık olarak takip edin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Honorarmodell",
        level: "Hoch",
        title: {
          de: "Industrie-Patentabteilungen drücken Pauschalpreise für reine Neuanmeldungs-Entwürfe – Strategie gewinnt",
          en: "Corporate IP departments cap flat fees on routine patent drafting while paying premiums for opposition and FTO",
          tr: "Kurumsal patent departmanları rutin tarifname yazımında sabit ücretleri sıkıştırırken itiraz ve FTO'ya yüksek prim ödüyor",
        },
        summary: {
          de: "Mit KI-Effizienz bleibt eine Pauschal-Neuanmeldung hochprofitabel, sofern Kanzleien nicht an reinem Stunden-Aufschreiben kleben.",
          en: "AI drafting tools keep fixed-fee filings highly profitable for efficient attorneys while rewarding strategic claim craft.",
          tr: "AI taslak araçları sabit ücretli başvuruları verimli vekiller için oldukça kârlı tutarken stratejik istem ustalığını ödüllendiriyor.",
        },
        action: {
          de: "Miss deine reale Zeitverteilung zwischen Beschreibungs-Diktat und strategischer Anspruch-/Umgehungsarbeit.",
          en: "Audit your hours split between background drafting vs. high-value claim strategy and design-around counseling.",
          tr: "Arka plan metni yazımı ile yüksek değerli istem stratejisi ve etrafından dolaşma danışmanlığı arasındaki süre dağılımınızı ölçün.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Geheimnisschutz",
        level: "Kritisch",
        title: {
          de: "Strenge Mandanten-Audits zu KI-Einsatz in Patentkanzleien wegen § 203 StGB und US-Discovery-Risiken",
          en: "Corporate clients audit patent firms strictly over AI usage, § 203 StGB secrecy, and US discovery exposure",
          tr: "Kurumsal müvekkiller patent bürolarını AI kullanımı, § 203 StGB meslek sırrı ve ABD delil ibrazı riskleri açısından sıkı denetliyor",
        },
        summary: {
          de: "Nur mandatsgetrennte, vertraglich trainingsfreie EU-Lösungen bestehen heute die Einkaufs-Prüfung von DAX- und Pharma-Kunden.",
          en: "Only tenant-isolated, zero-retention EU tools pass vendor security reviews at DAX and global pharma clients.",
          tr: "Yalnızca müvekkil bazında izole edilmiş, sıfır veri saklamalı AB çözümleri DAX ve küresel ilaç şirketlerinin denetiminden geçiyor.",
        },
        action: {
          de: "Halte eine 1-seitige KI-Compliance-Erklärung für Mandanten-Anfragen griffbereit.",
          en: "Keep a crisp 1-page client-ready AI confidentiality and zero-retention assurance sheet on hand.",
          tr: "Müvekkil denetimleri için 1 sayfalık net bir AI gizlilik ve sıfır veri saklama güvence belgesini hazır bulundurun.",
        },
      },
    ],
    faqs: [
      {
        question: "Wer kann Patentingenieur/in oder Patentanwalt / Patentanwältin werden?",
        answer: "Voraussetzung ist ein abgeschlossenes naturwissenschaftliches oder technisches Hochschulstudium (z. B. Maschinenbau, Elektrotechnik, Physik, Informatik, Chemie, Biotech) plus mindestens ein Jahr praktisch-technische Tätigkeit für die deutsche Patentanwaltsausbildung.",
      },
      {
        question: "Was verdienen Patentingenieure und Patentanwälte 2026 im DACH-Raum?",
        answer: "Kandidaten und Patentingenieure starten meist bei 62.000–85.000 €. Mit bestandener EQE (European Patent Attorney) bzw. deutscher Zulassung steigen die Gehälter in Industrie und Kanzlei schnell auf 110.000 € bis 160.000 € – Kanzleipartner in München, Düsseldorf oder Zürich liegen oft deutlich über 220.000 €.",
      },
      {
        question: "Ersetzt KI das Schreiben von Patentanmeldungen?",
        answer: "KI beschleunigt das Ausformulieren von Figuren-Beschreibungen und Stand-der-Technik-Recherchen erheblich. Das Herzstück – aus einer rohen Ingenieursidee breite, rechtsbeständige Ansprüche ohne Art.-123(2)-Fallen für 20 Jahre Laufzeit zu bauen – bleibt hochspezialisierte menschliche Ingenieurs- und Rechtskunst.",
      },
    ],
  }),

  buildCareerRole({
    slug: "journalist-datenredaktion",
    category: "business_design",
    badge: "Medien & Recherche",
    title: {
      de: "Journalist/in & Investigative Datenredaktion",
      en: "Investigative & Data Journalist / Editorial Lead",
      tr: "Araştırmacı Gazeteci & Veri Haberciliği Editörü",
    },
    summary: {
      de: "Agenturmeldungen umschreiben, generische SEO-Ratgeber und Pressemitteilungs-Zusammenfassungen verlieren durch KI-Suchantworten massiv Traffic und Stellen. Zahlungsbereitschaft wächst dagegen stark für exklusive Vor-Ort-Recherchen, IFG-Akten-Leaks, Datenjournalismus mit Python/DuckDB und forensische Verifikation.",
      en: "Rewriting wire copy, generic SEO explainers, and press-release recaps are losing traffic and jobs rapidly to AI search overviews. Reader subscription revenue surges for exclusive field reporting, FOIA leaks, Python/DuckDB data investigations, and forensic verification.",
      tr: "Ajans haberi yeniden yazımı, genel SEO rehberleri ve basın bülteni özetleri AI arama yanıtları karşısında hızla trafik ve kadro kaybediyor. Buna karşılık özel saha haberciliği, bilgi edinme (IFG) belgeleri, Python/DuckDB veri araştırmaları ve adli doğrulama için abonelik geliri güçlü biçimde artıyor.",
    },
    salaryNow: "52.000 €",
    salaryAi: "71.000 €",
    uplift: "+37%",
    shiftBadge: {
      de: "Agentur-Text → Daten & Exklusiv",
      en: "Wire Rewrite → Data & Scoops",
      tr: "Ajans Haberinden Veri & Özel Araştırmaya",
    },
    risk: 54,
    tasks: [
      {
        label: {
          de: "dpa-/Reuters-Agenturmeldungen, Quartalsmitteilungen & Polizeiberichte am Desk umschreiben",
          en: "Rewriting dpa/Reuters wire copy, earnings releases & routine press statements at the desk",
          tr: "Masa başında dpa/Reuters ajans bültenlerini, şirket açıklamalarını ve rutin basın duyurularını yeniden yazma",
        },
        zone: "automate",
        pct: 91,
        tools: ["Newsroom CMS AI", "Automated Wire Feeds", "Transcription Tools"],
        move: {
          de: "Verlasse den reinen Schnell-Nachrichten-Desk – überall verfügbare Zweitverwertung bringt weder Abos noch Jobsicherheit.",
          en: "Move off the commodity wire-rewrite desk — undifferentiated recap copy drives zero subscriber retention.",
          tr: "Salt ajans haberi yeniden yazım masasından çıkın; her yerde bulunan ikinci el özetler ne abone ne de iş güvencesi getirir.",
        },
      },
      {
        label: {
          de: "Interview-Transkription, Teaser-Varianten, Social-Snippets & Archiv-Verschlagwortung",
          en: "Transcribing interviews, A/B testing headlines, cutting social snippets & tagging archives",
          tr: "Röportaj deşifresi yapma, başlık alternatifleri üretme, sosyal medya kesitleri çıkarma ve arşiv etiketleme",
        },
        zone: "automate",
        pct: 85,
        tools: ["Whisper Local", "CMS Headline Testing", "Semantic Archive"],
        move: {
          de: "Transkribiere sensible Quellengespräche lokal offline (Informantenschutz!) und gewinne Stunden für Gegenrecherche.",
          en: "Transcribe sensitive interviews strictly offline on-device to protect sources, freeing hours for verification.",
          tr: "Kaynak gizliliğini korumak için hassas görüşmeleri yalnızca cihaz üzerinde çevrimdışı deşifre edin ve doğrulamaya saatler kazanın.",
        },
      },
      {
        label: {
          de: "Zehntausende Seiten PDF-Leaks, Handelsregister-, Vergabe- & Lobbydaten per Python/SQL auswerten",
          en: "Mining massive PDF leaks, corporate registries, procurement & lobby datasets with Python/SQL",
          tr: "On binlerce sayfalık PDF sızıntısını, ticaret sicili, kamu ihale ve lobi verilerini Python/SQL ile analiz etme",
        },
        zone: "augment",
        pct: 33,
        tools: ["Python / DuckDB", "Aleph / Pinpoint", "QGIS / Datawrapper"],
        move: {
          de: "Datenjournalisten finden exklusive Geschichten in öffentlichen Registern, an denen klassische Textredakteure vorbeilaufen.",
          en: "Data journalists uncover front-page scoops inside public registries and tender logs that text-only reporters miss.",
          tr: "Veri gazetecileri, salt metin muhabirlerinin yanından geçip gittiği kamu sicillerinden ve ihale kayıtlarından manşet çıkarır.",
        },
      },
      {
        label: {
          de: "OSINT-Recherche, Satellitenbilder, Metadaten & KI-Deepfake-Forensik verifizieren",
          en: "Running OSINT geolocation, satellite imagery checks & forensic deepfake verification",
          tr: "Açık kaynak istihbaratı (OSINT), uydu görüntüsü doğrulaması ve adli deepfake tespiti yürütme",
        },
        zone: "augment",
        pct: 29,
        tools: ["Sentinel Hub", "InVID / C2PA Check", "Bellingcat OSINT Stack"],
        move: {
          de: "In einer Flut synthetischer Bilder und Desinformation wird verifizierbare Fakten-Forensik zum härtesten Markenwert jeder Redaktion.",
          en: "Amid synthetic media floods, provable OSINT and visual forensics become a newsroom's most bankable trust asset.",
          tr: "Sentetik görüntü ve dezenformasyon selinde kanıtlanabilir görsel doğrulama ve OSINT, yayın kuruluşunun en değerli güven sermayesidir.",
        },
        selected: false,
      },
      {
        label: {
          de: "Vertrauliche Whistleblower-Beziehungen, Vor-Ort-Reportage & presserechtliche Konfrontation",
          en: "Cultivating human whistleblowers, on-the-ground reporting & legal right-of-reply confrontation",
          tr: "İhbarcı (whistleblower) güven ilişkisi kurma, saha röportajı ve basın hukuku kapsamında yüzleştirme yapma",
        },
        zone: "moat",
        pct: 6,
        tools: ["Signal / SecureDrop", "Zeugnisverweigerungsrecht", "Presserechtliche Anhörung"],
        move: {
          de: "Kein Whistleblower übergibt einem Chatbot brisante Originaldokumente – persönliches Vertrauen und Quellenschutz sind unersetzlich.",
          en: "No whistleblower hands career-risking documents to a bot — human trust, source protection, and legal rigor stay irreplaceable.",
          tr: "Hiçbir ihbarcı kariyerini riske atan gizli belgeleri bir bota teslim etmez; insani güven, kaynak koruma ve hukuki titizlik vazgeçilmezdir.",
        },
      },
      {
        label: {
          de: "Profilierte Fach-Briefings (Wirtschaft, Tech, Politik, Energie) mit direkter Abo-Bindung aufbauen",
          en: "Authoring authoritative B2B/beat briefings (finance, energy, tech, policy) that drive paid subscriptions",
          tr: "Ücretli abonelik getiren otorite sahibi dikey bültenler (finans, enerji, teknoloji, politika) oluşturma",
        },
        zone: "moat",
        pct: 11,
        tools: ["B2B Paid Briefings", "Live Podcasts / Events", "Beat Expertise"],
        move: {
          de: "B2B-Entscheider zahlen 300–1.000 € pro Jahr für tief vernetzte Branchen-Redakteure (z. B. Energie, Gesundheit, Mittelstand, Recht).",
          en: "Executives happily expense €300–1,000/year for deeply sourced beat specialists covering energy, policy, finance, or industry.",
          tr: "Karar vericiler enerji, regülasyon, finans veya sanayi alanında derin kaynaklara sahip uzman bültenlere yılda 300–1.000 € ödüyor.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Lokale Offline-KI für Quellenschutz & Dokumenten-Triage einrichten",
          en: "Set Up Air-Gapped Local AI for Source-Safe Transcription & Leak Triage",
          tr: "Kaynak Korumalı Deşifre & Sızıntı Taraması İçin Çevrimdışı Yerel AI Kurulumu",
        },
        hours: 5,
        impact: {
          de: "100 % Informantenschutz",
          en: "Zero cloud leak risk for sources",
          tr: "Kaynaklar için sıfır bulut sızıntısı",
        },
        tools: ["Local Whisper", "Local LLM (Ollama)", "Encrypted Storage"],
        mission: {
          de: "Baue dir einen komplett offline lauffähigen Recherche-Workflow für Transkripte und vertrauliche PDFs ohne Cloud-Upload.",
          en: "Configure an entirely offline laptop workflow to transcribe audio and search confidential PDFs without any cloud calls.",
          tr: "Ses kayıtlarını deşifre etmek ve gizli PDF'leri buluta yüklemeden taramak için tamamen çevrimdışı çalışan bir dizüstü akışı kurun.",
        },
        artifact: {
          de: "Air-Gapped Recherche-Setup",
          en: "Source-Safe Local Investigation Rig",
          tr: "Kaynak Güvenli Yerel Araştırma Kurulumu",
        },
      },
      {
        phase: 1,
        title: {
          de: "Datenjournalismus-Basis: Python, DuckDB & öffentliche Register knacken",
          en: "Data Journalism Core: Python, DuckDB & Public Registry Scraping",
          tr: "Veri Gazeteciliği Temeli: Python, DuckDB & Kamu Sicili Analizi",
        },
        hours: 8,
        impact: {
          de: "Exklusive Eigen-Geschichten",
          en: "Proprietary data-backed scoops",
          tr: "Veriye dayalı özel haber gücü",
        },
        tools: ["DuckDB", "Python", "Handelsregister / TED Vergabedaten / Destatis"],
        mission: {
          de: "Werte einen großen öffentlichen Datensatz (z. B. EU-Ausschreibungen TED, Lobbyregister oder Gemeindedaten) nach klaren Ausreißern aus.",
          en: "Query a public dataset (EU TED tenders, lobby disclosures, or corporate filings) to surface a verifiable outlier story.",
          tr: "Kamuya açık bir veri setini (AB TED ihaleleri, lobi sicili veya ticaret kayıtları) sorgulayarak doğrulanabilir bir özel haber yakalayın.",
        },
        artifact: {
          de: "Reproduzierbares Daten-Notebook + Datawrapper-Grafik",
          en: "Reproducible Data Story Notebook & Chart",
          tr: "Tekrarlanabilir Veri Haberi Defteri & Grafiği",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "IFG-/UIG-Anfragen (Informationsfreiheit) & juristisch wasserdichte Konfrontation",
          en: "Master FOIA (IFG/UIG) Document Requests & Bulletproof Right-of-Reply",
          tr: "Bilgi Edinme (IFG/UIG) Başvuruları & Hukuken Kusursuz Yüzleştirme",
        },
        hours: 6,
        impact: {
          de: "Primärdokumente statt Zitate",
          en: "Primary documents over spin",
          tr: "Yorum yerine birincil resmi belge",
        },
        tools: ["IFG / FragDenStaat", "Presserecht (Verdachtsberichterstattung)"],
        mission: {
          de: "Stelle 5 gezielte Informationsfreiheits-Anfragen an Behörden/Ministerien und lerne die strengen Regeln zulässiger Verdachtsberichterstattung.",
          en: "File 5 targeted freedom-of-information requests for agency records and structure an airtight legal confrontation letter.",
          tr: "Kamu kurumlarına 5 hedefli bilgi edinme başvurusu yapın ve basın hukukuna tam uyumlu bir karşı görüş alma mektubu kurgulayın.",
        },
        artifact: {
          de: "IFG-Akten-Dossier & Konfrontations-Vorlage",
          en: "FOIA Dossier & Legal Confrontation Template",
          tr: "Bilgi Edinme Dosyası & Hukuki Yüzleştirme Şablonu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "OSINT-Geolokalisierung & Deepfake-/Bild-Verifikation",
          en: "OSINT Geolocation, Corporate Network Mapping & Deepfake Forensics",
          tr: "OSINT Konum Doğrulama, Şirket Ağı Haritalama & Deepfake Analizi",
        },
        hours: 6,
        impact: {
          de: "Null Fake-News-Pannen",
          en: "Zero verification blunders",
          tr: "Sıfır doğrulama hatası",
        },
        tools: ["OpenCorporates / North Data", "SunCalc / Satellitenbilder", "C2PA"],
        mission: {
          de: "Rekonstruiere ein verschachteltes Firmengeflecht über Bilanz-/Registerdaten und verifiziere Bild-/Videomaterial unabhängig über 3 Signale.",
          en: "Map a multi-shell corporate structure via registry filings and verify user-submitted footage across 3 independent signals.",
          tr: "Sicil kayıtlarıyla çok katmanlı bir şirket ağını haritalayın ve görsel materyali 3 bağımsız sinyalle doğrulayın.",
        },
        artifact: {
          de: "OSINT-Firmengeflecht- & Verifikationsprotokoll",
          en: "OSINT Network Map & Verification Log",
          tr: "OSINT Şirket Ağı Haritası & Doğrulama Kaydı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Interaktives Scrollytelling & Daten-Tools als Abo-Treiber bauen",
          en: "Ship Interactive Data Tools & Calculators That Convert Subscribers",
          tr: "Abone Dönüşümü Sağlayan Etkileşimli Veri Araçları & Haritalar Geliştirme",
        },
        hours: 7,
        impact: {
          de: "10x höhere Verweildauer & Conversion",
          en: "10x engagement & paywall lift",
          tr: "10 kat etkileşim ve abonelik dönüşümü",
        },
        tools: ["Datawrapper / Svelte / MapLibre", "Postleitzahlen-Rechner"],
        mission: {
          de: "Verwandle deine Datenrecherche in eine durchsuchbare PLZ-/Branchen-Karte, in der Leser ihre eigene Betroffenheit prüfen können.",
          en: "Turn a dataset into a searchable postal-code map or calculator letting readers inspect their own local impact.",
          tr: "Veri araştırmanızı okuyucuların kendi posta kodu veya sektör etkisini sorgulayabildiği etkileşimli bir harita/hesaplayıcıya dönüştürün.",
        },
        artifact: {
          de: "Live-Daten-Applikation / PLZ-Recherchetool",
          en: "Interactive Reader Data Lookup Tool",
          tr: "Etkileşimli Okuyucu Veri Sorgulama Aracı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Eigenes Fach-Ressort / B2B-Briefing oder Investigative-Unit-Rolle aufbauen",
          en: "Anchor a High-Value B2B Beat Briefing or Investigative Desk Seat",
          tr: "Yüksek Değerli Dikey B2B Bülteni veya Araştırmacı Masada Liderlik Kurma",
        },
        hours: 6,
        impact: {
          de: "65k–88k € (ÖRR/Leitmedien/B2B)",
          en: "€65k–88k senior beat/data tier",
          tr: "65k–88k € kıdemli uzman/veri kademesi",
        },
        tools: ["Quellen-Netzwerk", "Abo-Conversion-Metriken"],
        mission: {
          de: "Besetze ein spitzes DACH-Thema (z. B. Energiewirtschaft, Gesundheitspolitik, Finanzaufsicht, Rüstung, KI-Recht) so tief, dass Entscheider dir folgen.",
          en: "Own a high-stakes DACH beat (grid energy, finance regulation, defense, industrial policy) deeply enough that insiders tip you first.",
          tr: "Kritik bir DACH dikeyini (enerji piyasası, finans denetimi, savunma, sanayi politikası) sektör içindekilerin ilk size bilgi uçuracağı derinlikte sahiplenin.",
        },
        artifact: {
          de: "Exklusiv-Portfolio & Abo-Impact-Nachweis",
          en: "Investigative Scoop & Subscriber Impact Dossier",
          tr: "Özel Haber Portfolyosu & Abone Etki Dosyası",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "OSINT / Corporate Intelligence & Due-Diligence-Analyst (M&A / Risiko)",
          en: "OSINT / Corporate Intelligence & Integrity Due Diligence Analyst",
          tr: "OSINT / Kurumsal İstihbarat & İtibar Durum Tespiti (DD) Analisti",
        },
        overlap: 85,
        salaryDelta: "+16.000 € – 30.000 € / Jahr",
        riskDrop: "-42% Risiko",
        missing: ["Sanctions/PEP Screening", "Cross-Border Corporate Registries", "Client Risk Reports"],
        timeframe: {
          de: "45–75 Tage",
          en: "45–75 days",
          tr: "45–75 gün",
        },
      },
      {
        target: {
          de: "B2B Fachmedien-Chefredaktion / Head of Executive Briefings & Thought Leadership",
          en: "B2B Editorial Director / Head of Industry Intelligence Briefings",
          tr: "B2B Yayın Direktörü / Sektörel İstihbarat Bültenleri Lideri",
        },
        overlap: 82,
        salaryDelta: "+14.000 € – 26.000 € / Jahr",
        riskDrop: "-36% Risiko",
        missing: ["B2B Subscription Economics", "Event/Roundtable Curation", "Data Product Design"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "SEO-Einbruch",
        level: "Kritisch",
        title: {
          de: "KI-Suchantworten halbieren Klick-Traffic auf allgemeine Ratgeber- und Nachrichten-Portale",
          en: "AI search summaries slash referral clicks to generic news and service-explainer portals",
          tr: "AI arama özetleri genel haber ve rehber portallarına giden tıklama trafiğini yarıya indiriyor",
        },
        summary: {
          de: "Werbefinanzierter Reichweiten-Journalismus schrumpft weiter, während spitzer B2B-Fachjournalismus und Investigativ-Abos wachsen.",
          en: "Ad-funded commodity traffic keeps shrinking while high-ticket B2B briefings and investigative memberships expand.",
          tr: "Reklam destekli genel trafik küçülürken yüksek bedelli B2B uzmanlık bültenleri ve araştırmacı abonelikler büyüyor.",
        },
        action: {
          de: "Prüfe bei jedem geplanten Stück: ‚Enthält dieser Beitrag eine Primärquelle, Zahl oder Beobachtung, die noch nirgendwo im Netz steht?‘",
          en: "Test every pitch against one rule: does it add a primary source, dataset, or field observation absent from the open web?",
          tr: "Her haber önerisini tek bir kuralla sınayın: Açık internette henüz bulunmayan birincil kaynak, veri seti veya saha gözlemi içeriyor mu?",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Datenredaktion",
        level: "Chance",
        title: {
          de: "Öffentlich-rechtliche Häuser, Leitmedien und Fachverlage bauen Daten- & Verifikations-Teams aus",
          en: "Public broadcasters, flagship dailies, and B2B publishers expand data and verification desks",
          tr: "Kamu yayıncıları, ana akım gazeteler ve sektörel yayınevleri veri ve doğrulama masalarını büyütüyor",
        },
        summary: {
          de: "Journalisten, die SQL/Python, Kartografie und klassisches Quellenhandwerk vereinen, gehören zu den meistgesuchten Profilen der Branche.",
          en: "Reporters combining SQL/Python, mapping, and classic shoe-leather sourcing are the hardest-to-hire profiles in media.",
          tr: "SQL/Python, haritalama ve klasik saha muhabirliğini birleştiren gazeteciler medya sektörünün en zor bulunan profilleri arasında.",
        },
        action: {
          de: "Baue ein öffentliches GitHub- oder Portfolio-Verzeichnis mit 3 nachvollziehbaren Datenrecherchen auf.",
          en: "Publish a clean portfolio featuring 3 reproducible data-journalism investigations and methodology notes.",
          tr: "Tekrarlanabilir 3 veri gazeteciliği araştırmasını ve metodoloji notlarını içeren temiz bir portfolyo yayınlayın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Corporate Intelligence",
        level: "Chance",
        title: {
          de: "Wirtschaftskanzleien, PE-Fonds und Short-Seller werben investigative Wirtschaftsjournalisten ab",
          en: "Law firms, PE funds, and forensic consultancies actively recruit investigative business journalists",
          tr: "Hukuk büroları, PE fonları ve adli danışmanlık şirketleri araştırmacı ekonomi gazetecilerini transfer ediyor",
        },
        summary: {
          de: "Fähigkeiten in Handelsregister-Forensik, Hintergrundgesprächen und Lieferketten-Prüfung erzielen in der Wirtschaft 75.000–105.000 €.",
          en: "Registry forensics, human source interviews, and supply-chain investigations command €75k–105k in corporate intelligence.",
          tr: "Ticaret sicili adli analizi, insan kaynağı görüşmeleri ve tedarik zinciri araştırması kurumsal istihbaratta 75.000–105.000 € kazandırıyor.",
        },
        action: {
          de: "Lerne internationale Firmenregister (Handelsregister, Companies House, SEC, OpenCorporates) systematisch zu verknüpfen.",
          en: "Master cross-referencing German Handelsregister filings against UK Companies House, SEC, and beneficial-ownership logs.",
          tr: "Alman Ticaret Sicili kayıtlarını uluslararası şirket sicilleri ve gerçek faydalanıcı kayıtlarıyla çapraz eşleştirmeyi öğrenin.",
        },
      },
    ],
    faqs: [
      {
        question: "Welche Bereiche im Journalismus sind 2026 am stärksten durch KI bedroht?",
        answer: "Vor allem Online-Newsdesks mit Agentur-Zweitverwertung, SEO-Ratgebertexte, Finanz-/Sport-Kurzberichte nach Schema F sowie einfache Lokaltermin-Zusammenfassungen. Sicher und wachsend sind Investigative Recherche, Datenjournalismus, B2B-Fachbriefings und persönliche Audio-/Video-Formate.",
      },
      {
        question: "Was verdienen Daten- und Investigativjournalisten im DACH-Raum?",
        answer: "Während freie Online-Zeilenhonorare und kleine Lokalredaktionen oft bei 38.000–48.000 € liegen, zahlen überregionale Leitmedien, B2B-Fachverlage (z. B. Energie/Wirtschaft) und öffentlich-rechtliche Rundfunkanstalten für Daten- und Investigativredakteure meist 58.000 € bis 85.000 €.",
      },
      {
        question: "Darf ich als Journalist vertrauliche Dokumente in ChatGPT oder Cloud-KIs hochladen?",
        answer: "Nein – der Informanten- und Quellenschutz verbietet das Hochladen sensibler Leaks oder Gesprächsmitschnitte in externe Cloud-Modelle strikt. Professionelle Investigativteams nutzen lokal auf eigener Hardware laufende Sprach- und Transkriptionsmodelle.",
      },
    ],
  }),

  buildCareerRole({
    slug: "personalreferent-hr-business-partner",
    category: "business_design",
    badge: "HR Business Partner",
    title: {
      de: "HR Business Partner & Vergütungs-/Arbeitsrecht-Spezialist",
      en: "HR Business Partner & Compensation / Labor Law Specialist",
      tr: "İK İş Ortağı (HRBP) & Ücretlendirme / İş Hukuku Uzmanı",
    },
    summary: {
      de: "Arbeitszeugnisse, Standard-Verträge und Richtlinien-Anfragen wandern komplett in HR-Self-Service-Agenten. Strategisch unverzichtbar und hoch vergütet sind HR Business Partner, die die EU-Entgelttransparenzrichtlinie (2026), KI-Betriebsvereinbarungen (§ 87 BetrVG) und sensible Restrukturierungen souverän steuern.",
      en: "Reference letters, standard contracts, and policy FAQs are shifting fully into HR self-service agents. High-margin demand surges for HR Business Partners who steer 2026 EU Pay Transparency rules, § 87 BetrVG works-council AI agreements, and complex restructurings.",
      tr: "Çalışma belgeleri (Arbeitszeugnis), standart sözleşmeler ve prosedür soruları tamamen İK self-servis ajanlarına taşınıyor. 2026 AB Ücret Şeffaflığı Direktifi uyumunu, işçi konseyi (§ 87 BetrVG) AI sözleşmelerini ve hassas yeniden yapılanmaları yöneten HRBP'ler ise yüksek değer kazanıyor.",
    },
    salaryNow: "62.000 €",
    salaryAi: "84.000 €",
    uplift: "+35%",
    shiftBadge: {
      de: "Personal-Admin → BetrVG & Comp",
      en: "HR Admin → Co-Determination & Comp",
      tr: "İK İdaresinden İş Hukuku & Ücret Mimarisine",
    },
    risk: 46,
    tasks: [
      {
        label: {
          de: "Arbeitszeugnisse vorformulieren, Bescheinigungen ausstellen & Standard-Mitarbeiterfragen beantworten",
          en: "Drafting reference letters, issuing standard certificates & answering routine policy FAQs",
          tr: "Çalışma belgesi (Arbeitszeugnis) taslaklama, standart yazı düzenleme ve rutin personel sorularını yanıtlama",
        },
        zone: "automate",
        pct: 89,
        tools: ["Personio / Workday AI", "HR Policy RAG Bot", "Zeugnis-Generatoren"],
        move: {
          de: "Befreie dich radikal aus dem Ticket-Postfach der Personalverwaltung – dort entsteht kein strategischer Karrierehebel.",
          en: "Exit manual HR inbox administration completely — zero executive leverage is built typing routine certificates.",
          tr: "Manuel İK evrak kutusu yönetiminden tamamen çıkın; rutin belge düzenleyerek stratejik kariyer kaldıracı kurulamaz.",
        },
      },
      {
        label: {
          de: "Stellenanzeigen texten, Interview-Termine koordinieren & Standard-Arbeitsverträge befüllen",
          en: "Writing generic job descriptions, scheduling interviews & populating contract templates",
          tr: "Genel iş ilanı yazma, mülakat takvimi koordine etme ve standart iş sözleşmesi şablonlarını doldurma",
        },
        zone: "automate",
        pct: 84,
        tools: ["ATS Automation", "Contract Clause Engines", "Self-Scheduling"],
        move: {
          de: "Automatisiere Vertrags- und Terminprozesse im HRIS und konzentriere dich auf Vergütungsbänder, Kompetenzprofile und Arbeitsrecht.",
          en: "Automate scheduling and contract generation inside your HRIS so you own compensation bands, skill matrices, and labor law.",
          tr: "Takvim ve sözleşme üretimini İK sisteminde otomatikleştirin; odağınızı ücret bantlarına, yetkinlik matrislerine ve iş hukukuna verin.",
        },
      },
      {
        label: {
          de: "EU-Entgelttransparenz (2026), Stellenbewertung & Gender-Pay-Gap-Analysen datenfest umsetzen",
          en: "Implementing 2026 EU Pay Transparency architectures, job grading & adjusted pay-gap analytics",
          tr: "2026 AB Ücret Şeffaflığı mimarisini, iş değerlemesini ve düzeltilmiş ücret farkı analizlerini veriye dayalı uygulama",
        },
        zone: "augment",
        pct: 33,
        tools: ["Grading Systems (Mercer/Willis/Custom)", "People Analytics (Python/Excel)", "EntgTranspG"],
        move: {
          de: "Ab Juni 2026 zwingt die EU-Entgelttransparenzrichtlinie Firmen zu objektiven Gehaltsbändern – Compensation-Profis sind Gold wert.",
          en: "With the June 2026 EU Pay Transparency deadline, every employer needs defensible job architectures and <5% pay-gap proof.",
          tr: "Haziran 2026 AB Ücret Şeffaflığı yürürlüğüyle her işveren savunulabilir iş mimarisine ve <%5 ücret farkı kanıtına ihtiyaç duyuyor.",
        },
      },
      {
        label: {
          de: "Strategische Workforce-Planung: KI-Weiterbildung vs. natürlicher Stellenumbau modellieren",
          en: "Strategic workforce planning: modeling AI upskilling vs. hiring & natural attrition",
          tr: "Stratejik işgücü planlaması: AI yetkinlik dönüşümü ile işe alım ve doğal sirkülasyonu modelleme",
        },
        zone: "augment",
        pct: 31,
        tools: ["Skill-Gap Matrix", "Headcount & Cost Modeling", "EU AI Act Art. 4 Schulungspflicht"],
        move: {
          de: "Rechne mit dem CFO gemeinsam durch, wo Umschulung bestehender Teams 50.000 € Abfindungs- und Recruitingkosten pro Kopf spart.",
          en: "Model alongside the CFO where targeted internal reskilling saves €50k per seat in severance and replacement costs.",
          tr: "Hedefli şirket içi yeniden beceri kazandırmanın kişi başı 50.000 € kıdem ve yeni alım maliyetinden nerede tasarruf sağladığını CFO ile modelleyin.",
        },
        selected: false,
      },
      {
        label: {
          de: "Betriebsvereinbarungen zu KI-Tools, Performance & Arbeitszeit (§ 87 BetrVG) verhandeln",
          en: "Negotiating works-council agreements on AI tools, monitoring & working time (§ 87 BetrVG)",
          tr: "AI araçları, performans izleme ve çalışma süreleri üzerine işçi konseyi (§ 87 BetrVG) sözleşmelerini müzakere etme",
        },
        zone: "moat",
        pct: 9,
        tools: ["§ 87 Abs. 1 Nr. 6 BetrVG", "EU AI Act Hochrisiko-HR", "Einigungsstellen-Taktik"],
        move: {
          de: "Jedes Software-Tool im deutschen Betrieb berührt § 87 BetrVG – ein HRBP, der konstruktiv mit dem Betriebsrat abschließt, beschleunigt die ganze Firma.",
          en: "Every enterprise AI rollout in Germany triggers § 87 BetrVG co-determination — HRBPs who close pragmatic agreements unlock the whole firm.",
          tr: "Almanya'da her kurumsal yazılım geçişi § 87 BetrVG ortak karar hakkını tetikler; işçi konseyiyle pragmatik anlaşma bağlayan HRBP tüm şirketin önünü açar.",
        },
      },
      {
        label: {
          de: "Trennungsgespräche, Aufhebungsverträge, Interessenausgleich & Führungskräfte-Konflikte lösen",
          en: "Handling sensitive separations, settlement negotiations, restructurings & executive coaching",
          tr: "Hassas işten ayrılış görüşmelerini, ikale sözleşmelerini, yeniden yapılanmaları ve yönetici çatışmalarını çözme",
        },
        zone: "moat",
        pct: 7,
        tools: ["KSchG (Kündigungsschutz)", "Aufhebungsvertrag", "Mediation"],
        move: {
          de: "Schwierige Low-Performer-Trennungen gerichts- und menschlich sauber zu lösen kann keine Software der Welt übernehmen.",
          en: "Navigating German dismissal protection (KSchG) with legal precision and human dignity will never be delegated to software.",
          tr: "Alman iş güvencesi (KSchG) süreçlerini hem hukuki kesinlikle hem insani saygıyla yönetmek hiçbir zaman yazılıma devredilemez.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "HR-Admin-Nullpunkt: Self-Service-Bot & EU-AI-Act-konformes Recruiting",
          en: "Zero-Admin HR: Policy Self-Service & EU AI Act Safe Recruiting",
          tr: "Sıfır Evrak İK: Self-Servis Prosedür Akışı & EU AI Act Uyumlu İşe Alım",
        },
        hours: 5,
        impact: {
          de: "-60 % Routine-Anfragen",
          en: "-60% repetitive HR tickets",
          tr: "Rutin İK taleplerinde -%60",
        },
        tools: ["HRIS Workflows", "EU AI Act Annex III (HR High-Risk)"],
        mission: {
          de: "Automatisiere Bescheinigungen/FAQs im HR-System und prüfe eure Bewerber-Tools auf Hochrisiko-Vorgaben des EU AI Act sowie AGG-Diskriminierungsfreiheit.",
          en: "Automate routine employee letters in your HRIS and audit recruiting AI tools for EU AI Act high-risk rules and AGG fairness.",
          tr: "Rutin personel belgelerini İK sisteminde otomatikleştirin ve işe alım AI araçlarını EU AI Act yüksek risk kuralları ile AGG ayrımcılık yasağına göre denetleyin.",
        },
        artifact: {
          de: "HR-AI-Governance- & AGG-Prüfliste",
          en: "HR AI Governance & AGG Audit Checklist",
          tr: "İK AI Yönetişim & AGG Denetim Listesi",
        },
      },
      {
        phase: 1,
        title: {
          de: "Muster-Rahmenbetriebsvereinbarung für KI-Systeme (§ 87 Abs. 1 Nr. 6 BetrVG)",
          en: "Draft a Fast-Track Works-Council AI Framework Agreement (§ 87 BetrVG)",
          tr: "Hızlı Onaylı İşçi Konseyi AI Çerçeve Sözleşmesi (§ 87 BetrVG) Tasarlama",
        },
        hours: 7,
        impact: {
          de: "Monate schnellere IT-Freigabe",
          en: "Cut tool rollout delays by months",
          tr: "Araç devreye alma süresini aylarca kısaltma",
        },
        tools: ["BetrVG", "DSGVO Beschäftigtendatenschutz", "Ampel-Klassifizierung"],
        mission: {
          de: "Entwirf eine modulare Rahmen-BV mit Ampellogik (Grün = ohne Verhaltenskontrolle sofort nutzbar), damit nicht jedes KI-Update neu verhandelt wird.",
          en: "Structure a modular works-council framework agreement with a traffic-light fast lane so minor AI updates skip full renegotiation.",
          tr: "Küçük AI güncellemelerinin yeniden müzakereye takılmaması için trafik ışığı koridorlu modüler bir çerçeve işyeri sözleşmesi kurgulayın.",
        },
        artifact: {
          de: "Modulare KI-Rahmen-BV-Vorlage",
          en: "Modular Works-Council AI Framework Draft",
          tr: "Modüler İşçi Konseyi AI Çerçeve Taslağı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "EU-Entgelttransparenz 2026: Job-Architektur & Pay-Gap-Bereinigung",
          en: "2026 EU Pay Transparency: Job Grading & <5% Pay-Gap Analytics",
          tr: "2026 AB Ücret Şeffaflığı: İş Kademelendirme & <%5 Ücret Farkı Analizi",
        },
        hours: 8,
        impact: {
          de: "Haftungs- & Bußgeldschutz",
          en: "Shield firm from pay-claim liability",
          tr: "Ücret tazminatı ve ceza riskine kalkan",
        },
        tools: ["Job Leveling Matrix", "Regressions-/Kohortenanalyse", "Gehaltsbänder"],
        mission: {
          de: "Baue für eine 150-Personen-Einheit objektive, geschlechtsneutrale Level-Kriterien und prüfe jede Gruppe auf die kritische 5-%-Entgeltlücken-Schwelle.",
          en: "Build objective, gender-neutral leveling criteria for a 150-person unit and test every role cohort against the strict 5% gap threshold.",
          tr: "150 kişilik bir birim için nesnel kademe kriterleri oluşturun ve her rol grubunu kritik %5 ücret farkı eşiğine karşı test edin.",
        },
        artifact: {
          de: "EU-konforme Job-Level- & Vergütungsmatrix",
          en: "EU-Compliant Job Architecture & Pay Audit",
          tr: "AB Uyumlu İş Mimarisi & Ücret Denetim Modeli",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "People Analytics & Personalkosten-Forecasting mit Finance verzahnen",
          en: "Tie People Analytics & Headcount Forecasting Directly to Finance",
          tr: "İK Analitiği ve Kadro Maliyet Tahminini Doğrudan Finansla Entegre Etme",
        },
        hours: 6,
        impact: {
          de: "Augenhöhe mit CFO & Bereichsleitern",
          en: "Seat at the CFO's table",
          tr: "CFO masasında söz hakkı",
        },
        tools: ["SQL/Power BI/Excel", "Umsatz pro FTE", "Fluktuationskosten"],
        mission: {
          de: "Verbinde HRIS-Stammdaten mit Finanz-Istzahlen, um Umsatz/Deckungsbeitrag pro FTE, Frühfluktuation und Krankenstands-Treiber live zu zeigen.",
          en: "Join HRIS headcount data with finance actuals to track revenue per FTE, regrettable early attrition, and absence cost drivers.",
          tr: "Tam zamanlı çalışan (FTE) başı geliri, erken dönem kritik kayıpları ve devamsızlık maliyetini izlemek için İK ve finans verilerini birleştirin.",
        },
        artifact: {
          de: "CFO-taugliches Workforce-Cost-Dashboard",
          en: "CFO-Grade Workforce & Productivity Cockpit",
          tr: "CFO Uyumlu İşgücü Maliyet & Verimlilik Paneli",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "Arbeitsrechtliche Trennungs- & Restrukturierungs-Souveränität (KSchG)",
          en: "Master German Labor-Law Separations & Restructuring Playbooks (KSchG)",
          tr: "Alman İş Hukuku Ayrılış ve Yeniden Yapılanma Uzmanlığı (KSchG)",
        },
        hours: 7,
        impact: {
          de: "Teure Arbeitsgerichtsprozesse sparen",
          en: "Save six-figure labor-court costs",
          tr: "Yüksek iş mahkemesi maliyetlerini önleme",
        },
        tools: ["Abmahnung / PIP", "Aufhebungsvertrag & Sprinterklausel", "Sozialauswahl"],
        mission: {
          de: "Erstelle mit Fachanwälten einen glasklaren Leitfaden für Führungskräfte zu Low-Performance-Dokumentation, Anhörung nach § 102 BetrVG und einvernehmlichen Lösungen.",
          en: "Build a manager playbook covering performance documentation, § 102 BetrVG works-council hearings, and clean mutual settlements.",
          tr: "Yöneticiler için performans belgeleme, § 102 BetrVG işçi konseyi bildirimi ve temiz ikale anlaşmalarını kapsayan bir uygulama rehberi kurun.",
        },
        artifact: {
          de: "Rechtssicheres Trennungs- & Führungs-Playbook",
          en: "Legally Vetted Separation & PIP Playbook",
          tr: "Hukuken Doğrulanmış Ayrılış & Performans Rehberi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Aufstieg zu Senior HRBP, Head of People & Culture oder Compensation Lead",
          en: "Advance to Senior HRBP, Head of Compensation, or VP People",
          tr: "Kıdemli HRBP, Ücretlendirme Lideri veya İK Direktörlüğüne Yükseliş",
        },
        hours: 5,
        impact: {
          de: "82k–115k € Zielkorridor",
          en: "€82k–115k senior HR tier",
          tr: "82k–115k € kıdemli İK koridoru",
        },
        tools: ["Org-Design", "M&A HR Due Diligence", "Vorstands-Sparring"],
        mission: {
          de: "Positioniere dich über belegte Euro-Effekte (schnellere KI-Betriebsvereinbarungen, saubere Entgeltarchitektur, gesenkte Fehlbesetzungskosten) für die Leitungsebene.",
          en: "Anchor your promotion pitch in hard commercial outcomes: faster AI rollouts, compliant pay bands, and lower mis-hire burn.",
          tr: "Terfi dosyanızı somut ticari çıktılara dayandırın: hızlanan AI işyeri anlaşmaları, uyumlu ücret bantları ve düşen yanlış alım maliyeti.",
        },
        artifact: {
          de: "1-Seiten Strategic People Impact Dossier",
          en: "1-Page Strategic HR Impact Portfolio",
          tr: "1 Sayfalık Stratejik İK Etki Dosyası",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Compensation & Benefits / Total Rewards Manager (EU Pay Transparency)",
          en: "Compensation & Benefits / Total Rewards Lead",
          tr: "Ücretlendirme ve Yan Haklar (Total Rewards) Yöneticisi",
        },
        overlap: 84,
        salaryDelta: "+14.000 € – 26.000 € / Jahr",
        riskDrop: "-40% Risiko",
        missing: ["Job Grading Systems", "Pay Equity Regression", "Sales/Exec Incentive Design"],
        timeframe: {
          de: "60–90 Tage",
          en: "60–90 days",
          tr: "60–90 gün",
        },
      },
      {
        target: {
          de: "Labor Relations / Mitbestimmungs- & Restrukturierungs-Spezialist (Syndikus/HR Lead)",
          en: "Labor Relations & Restructuring Lead (Works-Council Specialist)",
          tr: "Endüstriyel İlişkiler, İşçi Konseyi & Yeniden Yapılanma Lideri",
        },
        overlap: 82,
        salaryDelta: "+16.000 € – 30.000 € / Jahr",
        riskDrop: "-44% Risiko",
        missing: ["BetrVG & Tarifrecht tief", "Interessenausgleich/Sozialplan", "Einigungsstelle"],
        timeframe: {
          de: "90 Tage",
          en: "90 days",
          tr: "90 gün",
        },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "EU-Recht 2026",
        level: "Kritisch",
        title: {
          de: "EU-Entgelttransparenzrichtlinie macht objektive Gehaltsbänder und Auskunftsprozesse zur Chefsache",
          en: "EU Pay Transparency rules turn objective salary bands and pay-gap audits into urgent board priorities",
          tr: "AB Ücret Şeffaflığı kuralları nesnel maaş bantlarını ve ücret farkı denetimlerini yönetim kurulunun acil gündemi yapıyor",
        },
        summary: {
          de: "Historisch gewachsener ‚Nasenfaktor‘ beim Gehalt führt ab 5 % unerklärter Lücke zu Beweislastumkehr und gemeinsamer Entgeltbewertung.",
          en: "Ad-hoc historical pay deals exceeding an unexplained 5% gender gap now trigger reversed burden of proof and joint audits.",
          tr: "Açıklanamayan %5 üzeri ücret farkı yaratan geçmiş keyfi maaş anlaşmaları artık ispat yükünün tersine dönmesini ve ortak denetimi tetikliyor.",
        },
        action: {
          de: "Prüfe heute, ob für jede Stellenfamilie eures Unternehmens dokumentierte, objektive Level-Kriterien existieren.",
          en: "Verify today whether every job family in your company has documented, objective leveling criteria.",
          tr: "Şirketinizdeki her iş ailesi için belgelenmiş, nesnel seviye kriterlerinin bulunup bulunmadığını bugün kontrol edin.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "EU AI Act HR",
        level: "Hoch",
        title: {
          de: "KI im Recruiting und Performance-Management zählt unter dem EU AI Act als streng reguliertes Hochrisiko-Gebiet",
          en: "AI in recruiting and performance evaluation falls under strict EU AI Act high-risk obligations",
          tr: "İşe alım ve performans değerlendirmede AI kullanımı EU AI Act kapsamında sıkı denetlenen yüksek risk sınıfına giriyor",
        },
        summary: {
          de: "Menschliche Aufsicht, Protokollierung und KI-Kompetenzschulung (Art. 4 AI Act) werden zur Pflichtaufgabe moderner HR-Teams.",
          en: "Human oversight, audit logs, and mandatory staff AI literacy (Art. 4 AI Act) become core compliance duties for HR.",
          tr: "İnsan gözetimi, denetim kayıtları ve zorunlu personel AI okuryazarlığı (Madde 4 AI Act) İK'nın temel uyum görevi haline geliyor.",
        },
        action: {
          de: "Erstelle ein kurzes Verzeichnis aller im Recruiting und HR eingesetzten Software-Tools mit KI-Scoring- oder Filterfunktion.",
          en: "Inventory every recruiting and HR tool in your stack that uses automated ranking, filtering, or summarization.",
          tr: "İşe alım ve İK süreçlerinizde otomatik sıralama, filtreleme veya özetleme kullanan tüm yazılım araçlarının envanterini çıkarın.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "HR-Arbeitsmarkt",
        level: "Chance",
        title: {
          de: "Schere im Personalbereich: Sachbearbeitung schrumpft, während Compensation- & Arbeitsrechts-HRBPs Rekordgehälter erzielen",
          en: "HR bifurcation: admin roles shrink while Compensation and Labor-Relations HRBPs hit record pay",
          tr: "İK'da makas açılıyor: idari kadrolar daralırken Ücretlendirme ve İş Hukuku odaklı HRBP'ler rekor maaşlara ulaşıyor",
        },
        summary: {
          de: "Auch reine Inhouse-Recruiter hatten schwere Jahre – krisenfeste Spitzenverdiener im HR beherrschen Zahlen, Tarif/BetrVG und Org-Design.",
          en: "While volume recruiting stayed volatile, recession-proof HR leaders combine hard compensation math with BetrVG fluency.",
          tr: "Hacimli işe alım rolleri dalgalı seyrederken krize dayanıklı İK liderleri sıkı ücret matematiğini iş hukuku (BetrVG) uzmanlığıyla birleştiriyor.",
        },
        action: {
          de: "Übernimm im nächsten Quartal aktiv das Vergütungsband- oder KI-Betriebsvereinbarungs-Projekt statt operativer Terminpflege.",
          en: "Volunteer next quarter to co-lead your company's pay-band architecture or AI works-council agreement.",
          tr: "Önümüzdeki çeyrekte şirketinizin ücret bandı mimarisi veya AI işyeri sözleşmesi projesine eş liderlik etmeye talip olun.",
        },
      },
    ],
    faqs: [
      {
        question: "Werden Personalreferenten durch HR-KI-Agenten ersetzt?",
        answer: "Administrative Personalsachbearbeitung (Zeugnisse, Bescheinigungen, Stammdatenpflege, einfache Richtlinien-Auskünfte) wird zu über 80 % automatisiert. Strategische HR Business Partner mit tiefem deutschem Arbeitsrecht (KSchG, BetrVG), Vergütungs-Know-how und Restrukturierungserfahrung werden dagegen immer stärker nachgefragt.",
      },
      {
        question: "Was verdienen HR Business Partner und Compensation-Spezialisten 2026 im DACH-Raum?",
        answer: "Klassische Personalreferenten liegen meist bei 52.000–65.000 €. Erfahrene HR Business Partner, Labor-Relations-Manager und Compensation-&-Benefits-Spezialisten erreichen in Mittelstand und Konzern 78.000 € bis 110.000 €.",
      },
      {
        question: "Welche zwei Gesetze sind 2026 die größten Karriere-Beschleuniger im HR?",
        answer: "Erstens die Umsetzung der EU-Entgelttransparenzrichtlinie (objektive Gehaltsbänder & Auskunftsansprüche) und zweitens § 87 Abs. 1 Nr. 6 BetrVG in Verbindung mit dem EU AI Act (rechtssichere Einführung von KI-Tools im Betrieb).",
      },
    ],
  }),
];
