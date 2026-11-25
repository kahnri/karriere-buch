import { AiCareerRole } from "./types";
import { buildCareerRole } from "./roleBuilder";

export const EXPANDED_TECH_AI_ROLES: AiCareerRole[] = [
  buildCareerRole({
    slug: "ai-engineer-llm",
    category: "tech",
    badge: "AI & Agents",
    title: {
      de: "AI Engineer (LLM, RAG & Agent-Systeme)",
      en: "AI Engineer (LLMs, RAG & Agent Systems)",
      tr: "Yapay Zekâ Mühendisi (LLM, RAG & Ajan Sistemleri)",
    },
    summary: {
      de: "Simples Prompting und dünne API-Wrapper sind Massenware. Top-Gehälter im DACH-Raum erzielen AI Engineers, die verlässliche Agent-Workflows, strenge Eval-Pipelines, DSGVO-konformes EU-Hosting und messbare Kosten-/Latenz-Architektur liefern.",
      en: "Simple prompting and thin API wrappers are commoditized. Top DACH salaries go to AI engineers building reliable agent workflows, strict eval pipelines, GDPR-ready EU inference, and disciplined latency/cost architectures.",
      tr: "Basit komut yazımı ve ince API sarmalayıcıları sıradanlaştı. DACH pazarında en yüksek maaşları; güvenilir ajan iş akışları, sıkı Eval hatları, GDPR uyumlu AB barındırma ve ölçülebilir gecikme/maliyet mimarisi kuranlar alıyor.",
    },
    salaryNow: "76.000 €",
    salaryAi: "106.000 €",
    uplift: "+39%",
    shiftBadge: {
      de: "Wrapper → Produktions-Agents",
      en: "Wrappers → Production Agents",
      tr: "Sarmalayıcıdan Canlı Ajanlara",
    },
    risk: 24,
    tasks: [
      {
        label: {
          de: "Einfache Prompt-Vorlagen, PDF-Chatbots & Standard-API-Wrapper tippen",
          en: "Writing basic prompt templates, naive PDF chatbots & thin API wrappers",
          tr: "Basit prompt şablonları, temel PDF sohbet botları ve standart API sarmalayıcıları yazma",
        },
        zone: "automate",
        pct: 86,
        tools: ["Claude Code", "Vercel AI SDK", "Cursor"],
        move: {
          de: "Verliere keine Tage mit Boilerplate-Chains – investiere sofort in strukturierte Schemas und deterministische Tool-Calls.",
          en: "Stop spending days on boilerplate chains — invest immediately in structured outputs and deterministic tool calls.",
          tr: "Hazır zincir kodlarıyla günler kaybetme; doğrudan yapılandırılmış şemalara ve deterministik araç çağrılarına odaklan.",
        },
      },
      {
        label: {
          de: "Manuelles Testen einzelner Prompts per Bauchgefühl („Vibe Checks“)",
          en: "Manually testing isolated prompts by gut feel ('vibe checks')",
          tr: "Tekil komutları sezgisel gözlemle manuel test etme ('vibe check')",
        },
        zone: "automate",
        pct: 80,
        tools: ["Promptfoo", "Langfuse", "Braintrust"],
        move: {
          de: "Ersetze manuelles Ausprobieren durch automatisierte Regression-Evals in jeder Pull-Request-Pipeline.",
          en: "Replace manual trial-and-error with automated regression evals inside every pull-request pipeline.",
          tr: "Manuel deneme-yanılmayı her PR hattında çalışan otomatik regresyon değerlendirmeleriyle (Eval) değiştir.",
        },
      },
      {
        label: {
          de: "Hybrid-Retrieval, Reranking & mehrstufige Agent-State-Machines bauen",
          en: "Building hybrid retrieval, reranking & stateful multi-step agent graphs",
          tr: "Hibrit arama, yeniden sıralama (reranking) ve çok adımlı ajan durum makineleri kurma",
        },
        zone: "augment",
        pct: 32,
        tools: ["LangGraph", "Qdrant / pgvector", "Cohere Rerank"],
        move: {
          de: "Kombiniere BM25, Vektorsuche und klare Abbruchregeln, damit Agenten nicht in teuren Endlosschleifen hängen.",
          en: "Combine BM25, vector search, and hard stop rules so agents never spiral into costly infinite loops.",
          tr: "Ajanların maliyetli sonsuz döngülere girmemesi için BM25, vektör araması ve net durdurma kurallarını birleştir.",
        },
      },
      {
        label: {
          de: "Open-Weight-Modelle & Modell-Routing für Latenz- und Kosten-FinOps optimieren",
          en: "Optimizing open-weight serving & model routing for latency and cost FinOps",
          tr: "Gecikme ve maliyet FinOps'u için açık ağırlıklı modelleri ve model yönlendirmeyi optimize etme",
        },
        zone: "augment",
        pct: 29,
        tools: ["vLLM", "LiteLLM", "Semantic Caching"],
        move: {
          de: "Route 70 % der Standard-Anfragen auf schnelle kleine EU-Modelle und spare sofort fünfstellige API-Budgets.",
          en: "Route 70% of routine requests to fast small EU-hosted models and save five-figure API budgets right away.",
          tr: "Rutin isteklerin %70'ini hızlı küçük AB modellerine yönlendirerek beş haneli API bütçelerinden anında tasarruf sağla.",
        },
        selected: false,
      },
      {
        label: {
          de: "Human-in-the-Loop-Freigaben & Sicherheitsgrenzen gegen Prompt-Injection verantworten",
          en: "Designing human-in-the-loop approvals & security boundaries against prompt injection",
          tr: "İnsan onaylı (Human-in-the-Loop) akışları ve Prompt Injection güvenlik sınırlarını yönetme",
        },
        zone: "moat",
        pct: 11,
        tools: ["RBAC Tool Policies", "Audit Logs", "Sandboxed Execution"],
        move: {
          de: "Sobald ein Agent Schreibrechte auf ERP, CRM oder Zahlungsdaten erhält, braucht es harte Berechtigungsarchitektur.",
          en: "Once an agent gets write access to ERP, CRM, or payment systems, strict authorization architecture becomes non-negotiable.",
          tr: "Bir ajan ERP, CRM veya ödeme verilerine yazma yetkisi aldığında katı yetkilendirme mimarisi vazgeçilmezdir.",
        },
      },
      {
        label: {
          de: "EU AI Act Risikoklassifizierung, DSGVO-PII-Schutz & Fachbereichs-ROI steuern",
          en: "Owning EU AI Act risk compliance, GDPR PII redaction & business-case ROI",
          tr: "EU AI Act risk sınıflandırması, GDPR kişisel veri koruması ve iş birimi ROI yönetimini üstlenme",
        },
        zone: "moat",
        pct: 9,
        tools: ["Presidio PII", "EU AI Act Annex III", "Telemetry ROI"],
        move: {
          de: "Wer Datenschutzbeauftragte, Betriebsrat und CFO gleichzeitig mit belastbaren Metriken überzeugt, führt KI-Teams an.",
          en: "Engineers who satisfy data protection officers, works councils, and CFOs with hard metrics lead DACH AI teams.",
          tr: "Veri koruma görevlisini, işçi konseyini ve CFO'yu somut metriklerle aynı anda ikna edebilen mühendisler AI ekiplerine liderlik eder.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Strukturierte Tool-Calls & Schema-Validierung",
          en: "Structured Tool Calls & Schema Validation",
          tr: "Yapılandırılmış Araç Çağrıları & Şema Doğrulama",
        },
        hours: 6,
        impact: {
          de: "Null Parser-Crashes",
          en: "Zero Parser Crashes",
          tr: "Sıfır Ayrıştırma Hatası",
        },
        tools: ["Pydantic / Zod", "Function Calling"],
        mission: {
          de: "Baue einen mehrstufigen API-Agenten mit strikten JSON-Schemas, Retry-Backoff und deterministischen Fehlerpfaden.",
          en: "Build a multi-step API agent with strict JSON schemas, retry backoff, and deterministic fallback paths.",
          tr: "Katı JSON şemaları, yeniden deneme mekanizması ve deterministik hata yolları içeren çok adımlı bir API ajanı geliştir.",
        },
        artifact: {
          de: "Typsicherer Agent-Service mit Fallback-Tests",
          en: "Type-Safe Agent Service with Fallback Tests",
          tr: "Yedekleme Testli Tip Güvenli Ajan Servisi",
        },
      },
      {
        phase: 1,
        title: {
          de: "Automatisierte CI/CD-Eval-Suite aufbauen",
          en: "Build an Automated CI/CD Eval Suite",
          tr: "Otomatik CI/CD Eval Paketi Kurma",
        },
        hours: 7,
        impact: {
          de: "Messbare Qualität",
          en: "Measurable Quality",
          tr: "Ölçülebilir Kalite",
        },
        tools: ["Promptfoo", "Langfuse", "GitHub Actions"],
        mission: {
          de: "Hinterlege 50 reale Domänenfälle inkl. Halluzinations- und Sicherheits-Tests als blockierendes PR-Gate.",
          en: "Wire 50 real domain test cases including hallucination and safety checks as a blocking pull-request gate.",
          tr: "Halüsinasyon ve güvenlik kontrollerini içeren 50 gerçek alan senaryosunu engelleyici PR kapısı olarak entegre et.",
        },
        artifact: {
          de: "CI-integrierte LLM-Evaluation-Pipeline",
          en: "CI-Integrated LLM Evaluation Pipeline",
          tr: "CI Entegreli LLM Değerlendirme Hattı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Hybrid RAG mit Dokumenten-Rechten (ACL)",
          en: "Permission-Aware Hybrid RAG (ACLs)",
          tr: "Yetki Duyarlı Hibrit RAG (ACL)",
        },
        hours: 9,
        impact: {
          de: "Enterprise-Ready",
          en: "Enterprise-Ready",
          tr: "Kurumsal Seviye Hazırlık",
        },
        tools: ["pgvector / Qdrant", "BM25", "RBAC Filters"],
        mission: {
          de: "Implementiere eine Retrieval-Pipeline, die Rollenrechte strikt vor dem Kontext-Aufbau erzwingt und Quellen präzise zitiert.",
          en: "Implement a retrieval pipeline that enforces user access controls strictly before context assembly and cites exact sources.",
          tr: "Kullanıcı erişim yetkilerini bağlam oluşturmadan önce sıkı biçimde uygulayan ve kaynakları tam referansla gösteren bir erişim hattı kur.",
        },
        artifact: {
          de: "Mandantenfähige RAG-Referenzarchitektur",
          en: "Multi-Tenant ACL RAG Reference Architecture",
          tr: "Çok Kiracılı Yetki Kontrollü RAG Mimarisi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "EU-Self-Hosting & Modell-Routing-Gateway",
          en: "EU Self-Hosting & Model Routing Gateway",
          tr: "AB Kendi Sunucunda Barındırma & Model Yönlendirme Geçidi",
        },
        hours: 8,
        impact: {
          de: "-55 % Inferenz-Kosten",
          en: "-55% Inference Spend",
          tr: "-%55 Çıkarım Maliyeti",
        },
        tools: ["vLLM", "LiteLLM", "PII Masking"],
        mission: {
          de: "Setze ein Gateway mit PII-Schwärzung, Budget-Limits und Routing zwischen kleinem EU-Modell und Frontier-LLM auf.",
          en: "Deploy a gateway featuring PII redaction, budget caps, and dynamic routing between a small EU model and a frontier LLM.",
          tr: "Kişisel veri maskeleme, bütçe sınırı ve küçük AB modeli ile büyük LLM arasında dinamik yönlendirme yapan bir geçit kur.",
        },
        artifact: {
          de: "DSGVO-konformes AI-Gateway inkl. Latenz-Benchmark",
          en: "GDPR-Ready AI Gateway & Latency Benchmark",
          tr: "GDPR Uyumlu AI Geçidi & Gecikme Kıyaslaması",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "Asynchrone Multi-Step-Agenten mit Human Approval",
          en: "Async Multi-Step Agents with Human Approval",
          tr: "İnsan Onaylı Asenkron Çok Adımlı Ajanlar",
        },
        hours: 8,
        impact: {
          de: "Sichere Prozess-Autonomie",
          en: "Safe Process Autonomy",
          tr: "Güvenli Süreç Otonomisi",
        },
        tools: ["LangGraph / Temporal", "State Checkpoints"],
        mission: {
          de: "Entwickle einen langlebigen Agent-Workflow, der vor kritischen Schreibaktionen pausiert, Freigabe einholt und sauber fortsetzt.",
          en: "Build a durable agent workflow that pauses before critical write actions, collects human sign-off, and resumes cleanly.",
          tr: "Kritik yazma işlemlerinden önce duraklayan, insan onayı alan ve kaldığı yerden güvenle devam eden dayanıklı bir ajan akışı geliştir.",
        },
        artifact: {
          de: "Human-in-the-Loop Agent State Demo",
          en: "Human-in-the-Loop Agent State Demo",
          tr: "İnsan Onaylı Ajan Durum Yönetimi Demosu",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "EU AI Act Dokumentation & Produktions-Observability",
          en: "EU AI Act Governance & Production Observability",
          tr: "EU AI Act Yönetişimi & Canlı Gözlemlenebilirlik",
        },
        hours: 6,
        impact: {
          de: "Lead / Staff AI Track",
          en: "Lead / Staff AI Track",
          tr: "Lead / Staff AI Yolu",
        },
        tools: ["OpenTelemetry", "Audit Trails", "EU AI Act"],
        mission: {
          de: "Erstelle ein Audit-Dossier inkl. Kosten pro gelöstem Ticket, Eskalationsquote und Sicherheits-Guardrails für den Vorstand.",
          en: "Compile an executive audit dossier tracking cost per resolved task, escalation rate, and safety guardrails.",
          tr: "Çözülen iş başına maliyet, eskalasyon oranı ve güvenlik bariyerlerini içeren yönetici denetim dosyası hazırla.",
        },
        artifact: {
          de: "Production AI Governance & ROI Blueprint",
          en: "Production AI Governance & ROI Blueprint",
          tr: "Canlı AI Yönetişim & ROI Planı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Staff AI Architect / Head of Applied AI",
          en: "Staff AI Architect / Head of Applied AI",
          tr: "Staff AI Mimarı / Uygulamalı Yapay Zekâ Lideri",
        },
        overlap: 86,
        salaryDelta: "+20.000 € – 35.000 € / Jahr",
        riskDrop: "-35% Risiko",
        missing: ["Enterprise AI Governance", "Multi-Team Platform Design", "Unit Economics"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "AI Product Engineer / Founding Engineer",
          en: "AI Product Engineer / Founding Engineer",
          tr: "AI Ürün Mühendisi / Kurucu Mühendis",
        },
        overlap: 82,
        salaryDelta: "+16.000 € – 28.000 € / Jahr",
        riskDrop: "-30% Risiko",
        missing: ["Streaming UX", "Customer Discovery", "Pricing Metrics"],
        timeframe: { de: "45 Tage", en: "45 Days", tr: "45 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Sicherheit",
        level: "Kritisch",
        title: {
          de: "MCP- & Agent-Integrationen ohne Berechtigungsfilter lösen erste Datenlecks aus",
          en: "Unscoped MCP & agent tool integrations trigger enterprise data leaks",
          tr: "Yetki filtresiz MCP ve ajan entegrasyonları kurumsal veri sızıntılarına yol açıyor",
        },
        summary: {
          de: "DACH-CISOs fordern strikte OAuth-Scopes, Read/Write-Trennung und Audit-Logs für jeden Agent-Tool-Aufruf.",
          en: "DACH CISOs now mandate strict OAuth scopes, read/write separation, and audit logs for every agent tool call.",
          tr: "DACH bilgi güvenliği yöneticileri her ajan araç çağrısı için sıkı OAuth kapsamları, okuma/yazma ayrımı ve denetim kaydı şart koşuyor.",
        },
        action: {
          de: "Prüfe alle Tool-Definitionen deines Agenten heute auf minimale Schreibrechte.",
          en: "Audit every tool definition in your agent today for least-privilege write permissions.",
          tr: "Bugün ajanındaki tüm araç tanımlarını en az ayrıcalık (minimum yazma yetkisi) ilkesine göre denetle.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "EU AI Act",
        level: "Hoch",
        title: {
          de: "Verbindliche Transparenz- und Logging-Pflichten im DACH-Mittelstand greifen",
          en: "Binding transparency and logging obligations hit DACH mid-market firms",
          tr: "DACH KOBİ'lerinde bağlayıcı şeffaflık ve kayıt tutma yükümlülükleri devreye giriyor",
        },
        summary: {
          de: "Projekte ohne sauberes Tracing, Quellenangabe und Eskalationspfad bleiben im Compliance-Review hängen.",
          en: "Projects lacking clean tracing, source attribution, and fallback paths stall inside compliance reviews.",
          tr: "Temiz izleme, kaynak gösterimi ve eskalasyon yolu olmayan projeler uyum denetimlerinde takılıp kalıyor.",
        },
        action: {
          de: "Aktiviere Trace-IDs und Modellversions-Logging für jeden produktiven KI-Aufruf.",
          en: "Enable trace IDs and model-version logging across every production AI call.",
          tr: "Canlıdaki her AI çağrısı için Trace-ID ve model sürümü kaydını aktif hale getir.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "FinOps",
        level: "Chance",
        title: {
          de: "Spezialisierte Kleinmodelle senken Agent-Betriebskosten um bis zu 70 %",
          en: "Specialized small models slash multi-step agent operating costs by up to 70%",
          tr: "Uzmanlaşmış küçük modeller çok adımlı ajan işletim maliyetlerini %70'e kadar düşürüyor",
        },
        summary: {
          de: "Da Agenten 10–30 Modellaufrufe pro Aufgabe auslösen, wird kluges Routing zum entscheidenden Margenhebel.",
          en: "Because agents trigger 10–30 model calls per task, smart routing becomes the decisive margin lever.",
          tr: "Ajanlar görev başına 10–30 model çağrısı tetiklediği için akıllı yönlendirme en kritik kârlılık kaldıracına dönüşüyor.",
        },
        action: {
          de: "Ersetze einen Klassifikations- oder Extraktionsschritt testweise durch ein kleines schnelles Modell.",
          en: "Swap one classification or extraction step for a small fast model and compare accuracy.",
          tr: "Bir sınıflandırma veya veri çıkarma adımını test amaçlı küçük ve hızlı bir modelle değiştirip doğruluğu kıyasla.",
        },
      },
    ],
    faqs: [
      {
        question: "Was unterscheidet einen AI Engineer von einem klassischen Data Scientist?",
        answer: "AI Engineers konzentrieren sich weniger auf das Training eigener Modelle von Grund auf, sondern auf produktionsreife Softwaresysteme rund um LLMs: RAG-Architekturen, Tool-Calling-Agenten, automatisierte Evals, Latenz-/Kosten-Optimierung und sichere API-Integration.",
      },
      {
        question: "Welche Skills verlangen DACH-Unternehmen 2026 von AI Engineers besonders?",
        answer: "Neben Python/TypeScript zählen vor allem belastbare Evaluation-Pipelines (z. B. Promptfoo, Langfuse), Berechtigungskonzepte in RAG-Systemen, DSGVO-konformes EU-Hosting sowie Verständnis des EU AI Acts.",
      },
      {
        question: "Wie hoch liegt das Gehalt für AI Engineers in Deutschland, Österreich und der Schweiz?",
        answer: "In Deutschland starten produktionsstarke AI Engineers meist bei 75.000 € bis 90.000 € und erreichen als Senior/Staff 105.000 € bis 130.000 € (in der Schweiz häufig 135.000 CHF bis 170.000 CHF).",
      },
    ],
  }),

  buildCareerRole({
    slug: "cloud-architect",
    category: "tech",
    badge: "Cloud & Platform",
    title: {
      de: "Cloud Solutions Architect (AWS / Azure / GCP)",
      en: "Cloud Solutions Architect (AWS / Azure / GCP)",
      tr: "Bulut Çözüm Mimarı (AWS / Azure / GCP)",
    },
    summary: {
      de: "Standard-Architekturdiagramme und einfache Terraform-Module generiert KI in Minuten. Hoch bezahlt bleiben Cloud-Architekten, die souveräne Multi-Account-Landing-Zones, DORA/NIS-2-Resilienz, Hybrid-Netzwerke und harte Cloud-/GPU-FinOps verantworten.",
      en: "Standard architecture diagrams and basic Terraform modules generate in minutes. Top pay goes to architects owning sovereign landing zones, DORA/NIS-2 resilience, hybrid networking, and strict cloud/GPU FinOps.",
      tr: "Standart mimari diyagramlar ve temel Terraform modülleri dakikalar içinde üretiliyor. Yüksek ücretler; egemen Landing Zone mimarisi, DORA/NIS-2 dayanıklılığı, hibrit ağlar ve sıkı bulut/GPU FinOps yöneten mimarlara gidiyor.",
    },
    salaryNow: "82.000 €",
    salaryAi: "110.000 €",
    uplift: "+34%",
    shiftBadge: {
      de: "Sovereign Cloud & FinOps",
      en: "Sovereign Cloud & FinOps",
      tr: "Egemen Bulut & FinOps",
    },
    risk: 26,
    tasks: [
      {
        label: {
          de: "Standard-Terraform/Bicep-Module & Referenz-Architekturskizzen erstellen",
          en: "Drafting standard Terraform/Bicep modules & reference architecture diagrams",
          tr: "Standart Terraform/Bicep modülleri ve referans mimari şemaları hazırlama",
        },
        zone: "automate",
        pct: 79,
        tools: ["Terraform", "Cursor", "Mermaid / Structurizr"],
        move: {
          de: "Generiere Infrastruktur-Grundgerüste per Codegen und investiere deine Zeit in Sicherheits-Policies und Netzwerk-Segmentierung.",
          en: "Generate infrastructure scaffolding via codegen and invest your time in security policies and network segmentation.",
          tr: "Altyapı iskeletlerini kod üretimiyle çıkar; zamanını güvenlik politikalarına ve ağ segmentasyonuna ayır.",
        },
      },
      {
        label: {
          de: "Cloud-Migrationslisten, Sizing-Tabellen & RFP-Standardantworten ausfüllen",
          en: "Completing cloud migration inventories, sizing sheets & standard RFP questionnaires",
          tr: "Bulut geçiş envanterlerini, kapasite tablolarını ve standart ihale (RFP) yanıtlarını doldurma",
        },
        zone: "automate",
        pct: 74,
        tools: ["AWS Migration Hub", "Azure Migrate", "LLM RFP Assistants"],
        move: {
          de: "Automatisiere Bestandsaufnahmen und konzentriere dich auf kritische Abhängigkeiten zu Altsystemen und Latenzgrenzen.",
          en: "Automate discovery inventories and focus on critical legacy dependencies and latency constraints.",
          tr: "Envanter taramasını otomatikleştir; kritik eski sistem bağımlılıklarına ve gecikme sınırlarına odaklan.",
        },
      },
      {
        label: {
          de: "Multi-Account Landing Zones mit Policy-as-Code & Zero-Trust-IAM entwerfen",
          en: "Designing multi-account landing zones with policy-as-code & zero-trust IAM",
          tr: "Policy-as-Code ve Sıfır Güven (Zero-Trust) IAM ile çok hesaplı Landing Zone tasarlama",
        },
        zone: "augment",
        pct: 31,
        tools: ["OPA / Checkov", "AWS Control Tower", "Azure Landing Zones"],
        move: {
          de: "Erzwinge Verschlüsselung, EU-Regionen-Lock und Tagging automatisch per Guardrail statt per PDF-Richtlinie.",
          en: "Enforce encryption, EU region locks, and cost tagging automatically via guardrails instead of PDF guidelines.",
          tr: "Şifreleme, AB bölge kilidi ve maliyet etiketlemesini PDF yönergeleri yerine otomatik koruma kurallarıyla zorunlu kıl.",
        },
      },
      {
        label: {
          de: "Cloud- & KI-Inferenz-FinOps (Reserved Capacity, GPU-Quoten, Egress) steuern",
          en: "Steering cloud & AI inference FinOps (commitments, GPU quotas, egress)",
          tr: "Bulut ve AI çıkarım FinOps süreçlerini (rezervasyon, GPU kotaları, veri çıkışı) yönetme",
        },
        zone: "augment",
        pct: 28,
        tools: ["FOCUS FinOps Spec", "Vantage / Kubecost", "Savings Plans"],
        move: {
          de: "Architekten, die Architektur-Entscheidungen direkt in Euro pro Transaktion vorrechnen, gewinnen jedes C-Level-Mandat.",
          en: "Architects who translate design choices directly into Euro cost per transaction win every C-level mandate.",
          tr: "Mimari kararları doğrudan işlem başına Euro maliyetine çevirebilen mimarlar her üst yönetim onayını kazanır.",
        },
        selected: false,
      },
      {
        label: {
          de: "BSI C5, DORA, NIS-2 & europäische Datensouveränität rechtsverbindlich absichern",
          en: "Certifying BSI C5, DORA, NIS-2 & European data sovereignty architectures",
          tr: "BSI C5, DORA, NIS-2 ve Avrupa veri egemenliği mimarilerini denetime hazır kurgulama",
        },
        zone: "moat",
        pct: 10,
        tools: ["BSI C5", "Customer-Managed Keys (HYOK)", "Exit Strategies"],
        move: {
          de: "Regulierte Banken, Versicherer, Kliniken und Behörden im DACH-Raum brauchen wasserdichte Souveränitäts- & Exit-Konzepte.",
          en: "Regulated DACH banks, insurers, hospitals, and agencies require watertight sovereignty and cloud-exit designs.",
          tr: "DACH bölgesindeki regüle bankalar, sigortacılar, hastaneler ve kamu kurumları su geçirmez veri egemenliği ve çıkış planları talep eder.",
        },
      },
      {
        label: {
          de: "Hybride Konzern-Transformationen zwischen Rechenzentrum, Werk & Cloud verhandeln",
          en: "Leading hybrid enterprise transformations across on-prem data centers, plants & cloud",
          tr: "Yerleşik veri merkezi, fabrika ve bulut arasındaki hibrit kurumsal dönüşümleri yönetme",
        },
        zone: "moat",
        pct: 8,
        tools: ["Direct Connect / ExpressRoute", "Architecture Board", "TCO Models"],
        move: {
          de: "Technische Kompromisse zwischen Werks-IT, Security, Einkauf und Vorstand moderiert kein Sprachmodell.",
          en: "No language model can broker technical trade-offs across plant IT, security, procurement, and the board.",
          tr: "Fabrika BT'si, siber güvenlik, satınalma ve yönetim kurulu arasındaki teknik uzlaşmaları hiçbir dil modeli yönetemez.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Policy-as-Code & EU-Region-Guardrails",
          en: "Policy-as-Code & EU-Region Guardrails",
          tr: "Policy-as-Code & AB Bölge Sınırları",
        },
        hours: 6,
        impact: {
          de: "Audit-Sicherheit",
          en: "Audit Readiness",
          tr: "Denetim Güvencesi",
        },
        tools: ["OpenTofu / Terraform", "OPA", "SCPs / Azure Policy"],
        mission: {
          de: "Schreibe eine Landing-Zone-Policy, die Deployments außerhalb freigegebener EU-Regionen und unverschlüsselte Buckets hart blockiert.",
          en: "Write a landing-zone policy that hard-blocks deployments outside approved EU regions and any unencrypted storage.",
          tr: "Onaylı AB bölgeleri dışındaki kurulumları ve şifrelenmemiş depolama alanlarını kesin olarak engelleyen bir Landing Zone politikası yaz.",
        },
        artifact: {
          de: "Sovereign Landing-Zone Policy-Repo",
          en: "Sovereign Landing-Zone Policy Repo",
          tr: "Egemen Landing-Zone Politika Deposu",
        },
      },
      {
        phase: 1,
        title: {
          de: "Unit-Economics & Cloud-FinOps-Modell",
          en: "Unit-Economics & Cloud FinOps Model",
          tr: "Birim Ekonomi & Bulut FinOps Modeli",
        },
        hours: 6,
        impact: {
          de: "-25 % Run-Rate",
          en: "-25% Run-Rate",
          tr: "-%25 İşletim Maliyeti",
        },
        tools: ["FOCUS Billing", "Infracost"],
        mission: {
          de: "Integriere automatische Kosten-Diffs in Pull Requests und erstelle ein TCO-Modell inkl. Netzwerk-Egress und Managed-DB-Kosten.",
          en: "Add automated cost diffs to pull requests and build a 3-year TCO model covering egress and managed database spend.",
          tr: "PR süreçlerine otomatik maliyet farkı analizi ekle; veri çıkışı (egress) ve yönetilen veritabanı giderlerini içeren 3 yıllık TCO modeli kur.",
        },
        artifact: {
          de: "Infracost CI-Gate & 3-Jahres-TCO-Rechner",
          en: "Infracost CI Gate & 3-Year TCO Calculator",
          tr: "Infracost CI Kapısı & 3 Yıllık TCO Hesaplayıcısı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Zentrale Enterprise-AI- & API-Plattform entwerfen",
          en: "Design a Central Enterprise AI & API Platform",
          tr: "Merkezi Kurumsal AI & API Platformu Tasarlama",
        },
        hours: 8,
        impact: {
          de: "Hohe Konzern-Nachfrage",
          en: "High Enterprise Demand",
          tr: "Yüksek Kurumsal Talep",
        },
        tools: ["Private Link", "Azure OpenAI / Bedrock EU", "API Management"],
        mission: {
          de: "Entwirf eine private Multi-Tenant-KI-Plattform ohne öffentlichen Internet-Traffic inkl. Kostenumlage pro Kostenstelle.",
          en: "Architect a private multi-tenant AI platform with zero public internet traversal and automated chargeback per cost center.",
          tr: "Açık internet trafiği olmadan çalışan ve maliyet merkezi bazında otomatik gider yansıtması yapan özel çok kiracılı bir AI platformu tasarla.",
        },
        artifact: {
          de: "Private AI Platform Architecture Decision Record (ADR)",
          en: "Private AI Platform Architecture Decision Record (ADR)",
          tr: "Özel AI Platformu Mimari Karar Kaydı (ADR)",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "DORA / NIS-2 Multi-Region-Resilienz & Exit-Plan",
          en: "DORA / NIS-2 Multi-Region Resilience & Exit Plan",
          tr: "DORA / NIS-2 Çok Bölgeli Dayanıklılık & Çıkış Planı",
        },
        hours: 8,
        impact: {
          de: "Regulatorischer Schutz",
          en: "Regulatory Shield",
          tr: "Regülasyon Kalkanı",
        },
        tools: ["Active-Passive DR", "Immutable Backups", "KMS/HYOK"],
        mission: {
          de: "Dokumentiere und teste ein Ransomware-sicheres Backup- und Failover-Konzept mit verifiziertem RTO < 2 Stunden.",
          en: "Document and test a ransomware-proof backup and failover blueprint with verified RTO under 2 hours.",
          tr: "Doğrulanmış kurtarma süresi (RTO) 2 saatin altında olan fidye yazılımına dayanıklı yedekleme ve felaket kurtarma planı hazırla.",
        },
        artifact: {
          de: "DORA/NIS-2 Resilience & Cloud-Exit Dossier",
          en: "DORA/NIS-2 Resilience & Cloud-Exit Dossier",
          tr: "DORA/NIS-2 Dayanıklılık & Buluttan Çıkış Dosyası",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "Hybrid-Cloud-Netzwerk für Produktion & Edge",
          en: "Hybrid-Cloud Networking for Plants & Edge",
          tr: "Üretim Tesisleri & Edge için Hibrit Bulut Ağı",
        },
        hours: 7,
        impact: {
          de: "Industrie-4.0-Brücke",
          en: "Industry 4.0 Bridge",
          tr: "Endüstri 4.0 Köprüsü",
        },
        tools: ["Transit Gateway / vWAN", "DNS Split-Horizon", "Zero Trust"],
        mission: {
          de: "Skizziere eine latenzarme, ausfallsichere Kopplung zwischen Werksstandorten (OT/Edge) und zentraler Cloud-Datenplattform.",
          en: "Design a low-latency, fault-tolerant interconnect linking factory edge sites with a central cloud data platform.",
          tr: "Fabrika uç (OT/Edge) sahaları ile merkezi bulut veri platformu arasında düşük gecikmeli ve hataya dayanıklı bir bağlantı mimarisi kur.",
        },
        artifact: {
          de: "Hybrid OT-to-Cloud Network Blueprint",
          en: "Hybrid OT-to-Cloud Network Blueprint",
          tr: "Hibrit OT-Bulut Ağ Mimarisi Taslağı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Executive Architecture Review & Business Case",
          en: "Executive Architecture Review & Business Case",
          tr: "Üst Yönetim Mimari Değerlendirmesi & İş Vakası",
        },
        hours: 6,
        impact: {
          de: "Principal / Chief Architect",
          en: "Principal / Chief Architect",
          tr: "Principal / Baş Mimar Yolu",
        },
        tools: ["ADR Governance", "Wardley Mapping", "CFO Deck"],
        mission: {
          de: "Präsentiere 3 Architektur-Optionen (Hyperscaler vs. Sovereign EU Cloud vs. Hybrid) objektiv nach Kosten, Risiko und Liefergeschwindigkeit.",
          en: "Compare 3 target architectures (hyperscaler vs. sovereign EU cloud vs. hybrid) across cost, compliance risk, and delivery speed.",
          tr: "3 hedef mimariyi (Hyperscaler, AB Egemen Bulut ve Hibrit) maliyet, uyum riski ve teslim hızı ekseninde karşılaştır.",
        },
        artifact: {
          de: "Vorstandsreife Cloud-Strategie-Vorlage",
          en: "Board-Ready Cloud Strategy Decision Memo",
          tr: "Yönetim Kurulu Sunumuna Hazır Bulut Strateji Notu",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Enterprise AI & Platform Principal Architect",
          en: "Enterprise AI & Platform Principal Architect",
          tr: "Kurumsal AI & Platform Baş Mimarı (Principal)",
        },
        overlap: 87,
        salaryDelta: "+20.000 € – 35.000 € / Jahr",
        riskDrop: "-36% Risiko",
        missing: ["GPU/Inference Networking", "Model Governance", "Chargeback FinOps"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "Cloud Security & Sovereign Infrastructure Lead",
          en: "Cloud Security & Sovereign Infrastructure Lead",
          tr: "Bulut Güvenliği & Egemen Altyapı Lideri",
        },
        overlap: 83,
        salaryDelta: "+18.000 € – 30.000 € / Jahr",
        riskDrop: "-42% Risiko",
        missing: ["BSI C5 / DORA Audits", "CNAPP / CSPM", "HYOK Key Management"],
        timeframe: { de: "75 Tage", en: "75 Days", tr: "75 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Regulierung",
        level: "Kritisch",
        title: {
          de: "DORA & NIS-2 erzwingen nachweisbare Cloud-Exit- und Failover-Tests",
          en: "DORA & NIS-2 enforce verifiable cloud-exit and failover drills",
          tr: "DORA ve NIS-2 doğrulanabilir buluttan çıkış ve felaket kurtarma testlerini zorunlu kılıyor",
        },
        summary: {
          de: "Papier-Konzepte reichen Prüfern im Finanz- und KRITIS-Sektor nicht mehr – technische Portabilität wird Pflicht.",
          en: "Paper concepts no longer satisfy financial and critical-infrastructure auditors — technical portability is mandatory.",
          tr: "Kağıt üzerindeki planlar finans ve kritik altyapı denetçilerine artık yetmiyor; teknik taşınabilirlik zorunlu hale geliyor.",
        },
        action: {
          de: "Prüfe deinen kritischsten Cloud-Workload auf proprietäre Dienste ohne Exit-Äquivalent.",
          en: "Audit your most critical cloud workload for proprietary services lacking a clean exit equivalent.",
          tr: "En kritik bulut iş yükünü çıkış alternatifi olmayan sağlayıcıya bağımlı servisler açısından denetle.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Souveränität",
        level: "Chance",
        title: {
          de: "Sovereign-Cloud-Angebote (AWS European Sovereign, Delos, StackIT) boomen",
          en: "European sovereign cloud offerings surge across DACH public & mid-market sectors",
          tr: "Avrupa egemen bulut çözümleri DACH kamu ve orta ölçekli işletmelerinde hızla büyüyor",
        },
        summary: {
          de: "Architekten mit Multi-Cloud- und EU-Souveränitäts-Know-how erzielen höchste Tagessätze und Festgehälter.",
          en: "Architects fluent in sovereign EU cloud controls command premium day rates and permanent packages.",
          tr: "AB egemen bulut kontrollerine hâkim mimarlar en yüksek günlük danışmanlık ücretlerini ve sabit maaşları alıyor.",
        },
        action: {
          de: "Vergleiche KMS-/Schlüssel-Hoheit (HYOK) zweier Sovereign-Cloud-Anbieter auf 1 Seite.",
          en: "Compare HYOK key-custody guarantees across two European sovereign cloud providers on 1 page.",
          tr: "İki Avrupa egemen bulut sağlayıcısının anahtar sahipliği (HYOK) garantilerini tek sayfada karşılaştır.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "FinOps",
        level: "Hoch",
        title: {
          de: "Unkontrollierte KI- & Daten-Egress-Gebühren sprengen IT-Jahresbudgets",
          en: "Unchecked AI inference & data egress fees blow past annual IT budgets",
          tr: "Kontrolsüz AI çıkarım ve veri çıkış (egress) ücretleri yıllık BT bütçelerini aşıyor",
        },
        summary: {
          de: "CFOs knüpfen Cloud-Freigaben 2026 strikt an transparente Stückkosten pro Produkt oder Fachbereich.",
          en: "CFOs now tie cloud approvals strictly to transparent unit costs per product or business line.",
          tr: "CFO'lar 2026'da bulut onaylarını ürün veya iş birimi bazında şeffaf birim maliyetlere bağlıyor.",
        },
        action: {
          de: "Richte heute Anomalie-Alarme für tägliche Cloud- und KI-API-Kostenabweichungen > 15 % ein.",
          en: "Set up automated anomaly alerts today for daily cloud and AI API spend spikes above 15%.",
          tr: "Günlük bulut ve AI API harcamalarında %15'i aşan sapmalar için bugün otomatik anomali uyarısı kur.",
        },
      },
    ],
    faqs: [
      {
        question: "Werden Cloud Architects durch Infrastructure-as-Code-KI überflüssig?",
        answer: "Nein. KI beschleunigt zwar das Schreiben einzelner Terraform-Module, erhöht aber gleichzeitig die Komplexität verteilter Systeme. Sicherheit, Datensouveränität (BSI C5, NIS-2, DORA), Hybrid-Netzwerke und Kostenkontrolle (FinOps) machen erfahrene Cloud-Architekten unverzichtbar.",
      },
      {
        question: "Welche Cloud-Zertifizierungen und Skills lohnen sich im DACH-Raum am meisten?",
        answer: "AWS Solutions Architect Professional oder Azure Solutions Architect Expert kombiniert mit praktischer Erfahrung in Terraform/OpenTofu, Kubernetes-Netzwerken, FinOps sowie europäischer Cloud-Compliance.",
      },
      {
        question: "Was verdient ein Cloud Solutions Architect im DACH-Raum?",
        answer: "Erfahrene Cloud Solutions Architects verdienen in Deutschland und Österreich meist zwischen 90.000 € und 125.000 €, als Principal Architect oder in der Schweiz oft deutlich darüber.",
      },
    ],
  }),

  buildCareerRole({
    slug: "data-engineer",
    category: "tech",
    badge: "Tech & Data",
    title: {
      de: "Data Engineer (Analytics & Lakehouse)",
      en: "Data Engineer (Analytics & Lakehouse)",
      tr: "Veri Mühendisi (Analitik & Lakehouse)",
    },
    summary: {
      de: "Einfache ETL-Skripte und Standard-SQL-Pipelines schreibt KI auf Zuruf. Weil jedoch jedes KI- und BI-Projekt ohne saubere Daten scheitert, steigen Data Engineers mit Lakehouse-Architektur (Iceberg), Data Contracts und Streaming-Kompetenz zu Schlüsselspielern auf.",
      en: "Routine ETL scripts and standard SQL models generate on demand. Yet because every AI and BI initiative fails on messy data, engineers mastering Iceberg lakehouses, data contracts, and streaming reliability are surging.",
      tr: "Basit ETL betikleri ve standart SQL modelleri komutla üretiliyor. Ancak her AI ve BI projesi kirli veride çöktüğü için Iceberg Lakehouse, veri sözleşmeleri (Data Contracts) ve gerçek zamanlı veri akışı uzmanları kilit konuma yükseliyor.",
    },
    salaryNow: "70.000 €",
    salaryAi: "96.000 €",
    uplift: "+37%",
    shiftBadge: {
      de: "ETL → Lakehouse & AI Context",
      en: "ETL → Lakehouse & AI Context",
      tr: "ETL'den Lakehouse & AI Verisine",
    },
    risk: 32,
    tasks: [
      {
        label: {
          de: "Standard-REST-Ingestions, CSV-Parser & einfache dbt-Staging-Modelle tippen",
          en: "Writing standard REST ingestions, CSV parsers & basic dbt staging models",
          tr: "Standart REST veri çekme betikleri, CSV ayrıştırıcılar ve temel dbt staging modelleri yazma",
        },
        zone: "automate",
        pct: 83,
        tools: ["dlt (data load tool)", "dbt Copilot", "Claude Code"],
        move: {
          de: "Nutze deklarative Ingestion-Frameworks und Codegen statt handgestrickter API-Connector-Skripte.",
          en: "Adopt declarative ingestion frameworks and codegen instead of hand-coding fragile API connectors.",
          tr: "Kırılgan API bağlayıcılarını elle kodlamak yerine bildirimsel veri çekme araçlarını ve kod üretimini kullan.",
        },
      },
      {
        label: {
          de: "Datenbank-Dokumentation, Lineage-Beschreibungen & einfache SQL-Unit-Tests pflegen",
          en: "Maintaining column docs, lineage descriptions & routine SQL schema tests",
          tr: "Tablo/kolon dokümantasyonu, veri soyu açıklamaları ve rutin SQL şema testlerini güncelleme",
        },
        zone: "automate",
        pct: 78,
        tools: ["dbt Docs", "SQLMesh", "Automated Schema Checks"],
        move: {
          de: "Generiere Katalog-Beschreibungen automatisch aus Metadaten und fokussiere dich auf fachliche Semantik.",
          en: "Auto-generate catalog descriptions from metadata and focus your energy on business semantics.",
          tr: "Katalog açıklamalarını üst veriden otomatik üret; enerjini iş kurallarına ve anlamsal doğruluğa ver.",
        },
      },
      {
        label: {
          de: "Offene Lakehouse-Architekturen (Apache Iceberg / Delta) & Speicher-Kosten optimieren",
          en: "Architecting open lakehouses (Apache Iceberg / Delta) & compute cost efficiency",
          tr: "Açık Lakehouse mimarilerini (Apache Iceberg / Delta) ve işlem maliyetlerini optimize etme",
        },
        zone: "augment",
        pct: 30,
        tools: ["Apache Iceberg", "Snowflake / Databricks", "DuckDB / Polars"],
        move: {
          de: "Verhindere Vendor-Lock-in durch offene Tabellenformate und halbiere teure Warehouse-Compute-Rechnungen.",
          en: "Prevent vendor lock-in via open table formats while cutting bloated warehouse compute bills in half.",
          tr: "Açık tablo formatlarıyla sağlayıcı bağımlılığını önle ve kabarık veri ambarı işlem faturalarını yarıya indir.",
        },
      },
      {
        label: {
          de: "Echtzeit-CDC-Streams & kontextreiche Pipelines für RAG-/KI-Agenten bereitstellen",
          en: "Building real-time CDC streams & fresh context pipelines for RAG/AI agents",
          tr: "Gerçek zamanlı CDC akışları ve RAG/AI ajanları için güncel bağlam hatları kurma",
        },
        zone: "augment",
        pct: 33,
        tools: ["Debezium / Kafka", "Spark / Flink", "Vector Indexing"],
        move: {
          de: "KI-Systeme sind nur so klug wie die Aktualität und Berechtigungslogik ihrer zugrunde liegenden Daten-Pipelines.",
          en: "AI systems are only as smart as the freshness and access governance of the data pipelines feeding them.",
          tr: "AI sistemleri yalnızca kendilerini besleyen veri hatlarının güncelliği ve yetki kurgusu kadar akıllıdır.",
        },
        selected: false,
      },
      {
        label: {
          de: "Verbindliche Data Contracts zwischen Software-Teams, ERP & Fachbereichen durchsetzen",
          en: "Enforcing binding Data Contracts across engineering teams, ERP & business units",
          tr: "Yazılım ekipleri, ERP ve iş birimleri arasında bağlayıcı Veri Sözleşmeleri (Data Contracts) uygulama",
        },
        zone: "moat",
        pct: 12,
        tools: ["Data Contract CLI", "Protobuf / JSON Schema", "CI Breaking-Change Gates"],
        move: {
          de: "Brüchige Upstream-Daten direkt an der Quelle vertraglich abzusichern löst 80 % aller nächtlichen Pipeline-Ausfälle.",
          en: "Securing upstream schema stability at the source resolves 80% of midnight pipeline outages.",
          tr: "Kaynak sistemlerdeki şema kırılmalarını sözleşmeyle kaynağında engellemek gece yarısı veri hattı çökmelerinin %80'ini bitirir.",
        },
      },
      {
        label: {
          de: "DSGVO-Löschkonzepte, PII-Anonymisierung & GoBD-Revisionssicherheit verantworten",
          en: "Owning GDPR right-to-erasure, PII masking & GoBD audit-proof data governance",
          tr: "GDPR veri silme mimarisi, kişisel veri maskeleme ve GoBD denetim uyumluluğunu yönetme",
        },
        zone: "moat",
        pct: 9,
        tools: ["Row/Column Masking", "GDPR Delete Pipelines", "Data Catalog"],
        move: {
          de: "In Europa darf niemand Kundendaten blind in Data Lakes oder Vektordatenbanken kopieren – saubere Governance ist Gold wert.",
          en: "In Europe, nobody can dump raw customer data blindly into lakes or vector stores — clean governance is priceless.",
          tr: "Avrupa'da hiç kimse ham müşteri verisini körü körüne veri göllerine veya vektör veritabanlarına kopyalayamaz; temiz yönetişim paha biçilmezdir.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Deklarative Ingestion & schnelle Engine-Optimierung",
          en: "Declarative Ingestion & Fast Local Engines",
          tr: "Bildirimsel Veri Çekme & Hızlı Motor Optimizasyonu",
        },
        hours: 6,
        impact: {
          de: "5x schnellere Pipelines",
          en: "5x Faster Pipelines",
          tr: "5x Daha Hızlı Veri Hatları",
        },
        tools: ["dlt", "DuckDB", "Polars"],
        mission: {
          de: "Ersetze einen langsamen Pandas-/Cron-Job durch eine typgeprüfte Pipeline mit inkrementellem State-Loading.",
          en: "Replace a fragile Pandas cron script with a schema-enforced incremental ingestion pipeline.",
          tr: "Kırılgan bir Pandas/Cron işini şema doğrulamalı ve artımlı (incremental) çalışan bir veri hattıyla değiştir.",
        },
        artifact: {
          de: "Idempotentes Ingestion-Repo mit Benchmark",
          en: "Idempotent Ingestion Repo with Benchmark",
          tr: "Performans Kıyaslamalı İdempotent Veri Çekme Deposu",
        },
      },
      {
        phase: 1,
        title: {
          de: "Data Contracts & Breaking-Change-CI-Gate",
          en: "Data Contracts & Breaking-Change CI Gate",
          tr: "Veri Sözleşmeleri & Kırılma Önleyici CI Kapısı",
        },
        hours: 6,
        impact: {
          de: "Null stille Datenfehler",
          en: "Zero Silent Data Bugs",
          tr: "Sıfır Sessiz Veri Hatası",
        },
        tools: ["Data Contract Specification", "dbt / SQLMesh", "GitHub Actions"],
        mission: {
          de: "Definiere einen formalen Data Contract für ein Kern-Event (z. B. Bestellung) inkl. Frische-SLA und automatischer PR-Prüfung.",
          en: "Define a formal data contract for a core business event (e.g., Order) with freshness SLAs and automated PR validation.",
          tr: "Temel bir iş olayı (ör. Sipariş) için güncellik SLA'i ve otomatik PR doğrulaması içeren resmi bir veri sözleşmesi tanımla.",
        },
        artifact: {
          de: "Durchgesetzter Data-Contract-Workflow",
          en: "Enforced Data Contract CI Workflow",
          tr: "Zorunlu Veri Sözleşmesi CI İş Akışı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Open Lakehouse auf Apache Iceberg bauen",
          en: "Build an Open Lakehouse on Apache Iceberg",
          tr: "Apache Iceberg Üzerinde Açık Lakehouse Kurma",
        },
        hours: 9,
        impact: {
          de: "Kein Vendor-Lock-in",
          en: "Zero Vendor Lock-In",
          tr: "Sıfır Sağlayıcı Bağımlılığı",
        },
        tools: ["Apache Iceberg", "Parquet", "REST Catalog"],
        mission: {
          de: "Richte Partitionierung, Time-Travel und Compaction auf Iceberg-Tabellen ein und greife mit zwei verschiedenen Engines darauf zu.",
          en: "Configure partitioning, time travel, and compaction on Iceberg tables queried cleanly by two separate engines.",
          tr: "Iceberg tablolarında bölümleme, zaman yolculuğu (time-travel) ve sıkıştırma kurgulayıp iki farklı sorgu motorundan eriş.",
        },
        artifact: {
          de: "Multi-Engine Iceberg Lakehouse Demo",
          en: "Multi-Engine Iceberg Lakehouse Demo",
          tr: "Çok Motorlu Iceberg Lakehouse Demosu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "CDC-Streaming & inkrementelle AI-Sync-Pipeline",
          en: "CDC Streaming & Incremental AI Sync Pipeline",
          tr: "CDC Gerçek Zamanlı Akış & Artımlı AI Senkronizasyonu",
        },
        hours: 8,
        impact: {
          de: "Echtzeit-KI-Kontext",
          en: "Real-Time AI Context",
          tr: "Gerçek Zamanlı AI Bağlamı",
        },
        tools: ["Debezium", "Kafka / Redpanda", "pgvector"],
        mission: {
          de: "Synchronisiere Datenbank-Änderungen (Insert/Update/Delete) verlustfrei in Analytics-Tabellen und Such-/Vektor-Indizes.",
          en: "Stream source database changes (insert/update/delete) reliably into both analytics tables and search/vector indexes.",
          tr: "Kaynak veritabanı değişikliklerini (ekleme/güncelleme/silme) hem analitik tablolara hem arama/vektör indekslerine kayıpsız aktar.",
        },
        artifact: {
          de: "End-to-End CDC-to-AI-Pipeline",
          en: "End-to-End CDC-to-AI Pipeline",
          tr: "Uçtan Uca CDC'den AI'a Veri Hattı",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "Warehouse- & Compute-FinOps optimieren",
          en: "Optimize Warehouse & Compute FinOps",
          tr: "Veri Ambarı & İşlem (Compute) FinOps Optimizasyonu",
        },
        hours: 6,
        impact: {
          de: "-35 % Compute-Kosten",
          en: "-35% Compute Spend",
          tr: "-%35 İşlem Maliyeti",
        },
        tools: ["Query Profiling", "Incremental Models", "Clustering"],
        mission: {
          de: "Identifiziere Full-Table-Scans, stelle teure Transformationen auf inkrementelle Runs um und belege die Credit-Ersparnis.",
          en: "Eliminate full-table scans, convert heavy transforms to incremental runs, and prove exact credit savings.",
          tr: "Tam tablo taramalarını ortadan kaldır, ağır dönüşümleri artımlı çalışmaya çevir ve net kredi tasarrufunu kanıtla.",
        },
        artifact: {
          de: "Warehouse Cost Optimization Case Study",
          en: "Warehouse Cost Optimization Case Study",
          tr: "Veri Ambarı Maliyet Optimizasyonu Vaka Çalışması",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "DSGVO-PII-Governance & Data-Platform-Architektur",
          en: "GDPR PII Governance & Data Platform Architecture",
          tr: "GDPR Kişisel Veri Yönetişimi & Veri Platformu Mimarisi",
        },
        hours: 6,
        impact: {
          de: "Staff / Lead Data Engineer",
          en: "Staff / Lead Data Engineer",
          tr: "Staff / Lead Veri Mühendisi",
        },
        tools: ["Dynamic Masking", "Iceberg Deletes", "Data Observability"],
        mission: {
          de: "Entwirf ein automatisiertes DSGVO-Lösch- und Maskierungskonzept über Rohdaten, Lakehouse und KI-Indizes hinweg.",
          en: "Architect automated GDPR erasure and column-masking workflows spanning raw storage, lakehouse tables, and AI indexes.",
          tr: "Ham depolama, Lakehouse tabloları ve AI indekslerini kapsayan otomatik bir GDPR silme ve kolon maskeleme mimarisi tasarla.",
        },
        artifact: {
          de: "Enterprise Data Governance & Privacy Spec",
          en: "Enterprise Data Governance & Privacy Spec",
          tr: "Kurumsal Veri Yönetişimi & Gizlilik Spesifikasyonu",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Data Platform Architect / Staff Data Engineer",
          en: "Data Platform Architect / Staff Data Engineer",
          tr: "Veri Platformu Mimarı / Staff Veri Mühendisi",
        },
        overlap: 88,
        salaryDelta: "+18.000 € – 30.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["Iceberg Catalog Design", "Compute FinOps", "Cross-Domain Governance"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "AI Data & Context Infrastructure Engineer",
          en: "AI Data & Context Infrastructure Engineer",
          tr: "AI Veri & Bağlam Altyapı Mühendisi",
        },
        overlap: 81,
        salaryDelta: "+16.000 € – 28.000 € / Jahr",
        riskDrop: "-34% Risiko",
        missing: ["Hybrid Search Indexing", "Chunking/ACL Pipelines", "Eval Datasets"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Lakehouse",
        level: "Chance",
        title: {
          de: "Apache Iceberg setzt sich im DACH-Konzernumfeld als universeller Speicherstandard durch",
          en: "Apache Iceberg cements status as the universal storage standard across DACH enterprises",
          tr: "Apache Iceberg, DACH kurumsal pazarında evrensel depolama standardı olarak yerleşiyor",
        },
        summary: {
          de: "Snowflake, Databricks und SAP Datasphere öffnen sich für Iceberg – Spezialisten für offene Kataloge sind extrem gefragt.",
          en: "With Snowflake, Databricks, and SAP Datasphere converging on Iceberg, open-catalog specialists are scarce.",
          tr: "Snowflake, Databricks ve SAP Datasphere'in Iceberg'de buluşmasıyla açık katalog uzmanlarına talep zirve yapıyor.",
        },
        action: {
          de: "Teste lokal eine Iceberg-Tabelle mit DuckDB und prüfe Snapshot-Metadaten.",
          en: "Spin up a local Iceberg table queried via DuckDB and inspect its snapshot metadata.",
          tr: "Yerelde DuckDB ile sorgulanan bir Iceberg tablosu ayağa kaldır ve anlık görüntü (snapshot) üst verilerini incele.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "KI-Fundament",
        level: "Kritisch",
        title: {
          de: "80 % der gescheiterten Enterprise-KI-Piloten kranken an veralteten, unstrukturierten Quelldaten",
          en: "80% of stalled enterprise AI pilots fail due to stale, ungoverned upstream data",
          tr: "Duraksayan kurumsal AI pilotlarının %80'i güncel olmayan ve yönetişimsiz kaynak veriler yüzünden başarısız oluyor",
        },
        summary: {
          de: "Budgets wandern 2026 massiv vom reinen Modell-Experiment zurück ins Data Engineering.",
          en: "Budgets in 2026 are rotating heavily from isolated model experiments back into core data engineering.",
          tr: "2026 bütçeleri izole model deneylerinden çekirdek veri mühendisliği altyapısına güçlü şekilde geri dönüyor.",
        },
        action: {
          de: "Miss die Daten-Latenz und Dublettenrate der wichtigsten Tabelle für euer KI-/BI-Team.",
          en: "Measure the freshness lag and duplicate rate of the top table feeding your AI or BI team.",
          tr: "AI veya BI ekibini besleyen en kritik tablonun güncellik gecikmesini ve mükerrer kayıt oranını ölç.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Effizienz",
        level: "Hoch",
        title: {
          de: "Single-Node-Engines (DuckDB / Polars) lösen überdimensionierte Spark-Cluster für mittlere Datenmengen ab",
          en: "Single-node engines (DuckDB / Polars) replace oversized Spark clusters on mid-sized workloads",
          tr: "Tek düğümlü motorlar (DuckDB / Polars), orta ölçekli iş yüklerinde aşırı büyük Spark kümelerinin yerini alıyor",
        },
        summary: {
          de: "Für Tabellen unter einigen hundert Gigabyte sparen moderne In-Process-Engines massiv Infrastrukturkosten.",
          en: "Below several hundred gigabytes, modern in-process engines slash infrastructure cost and startup latency.",
          tr: "Birkaç yüz gigabaytın altındaki verilerde modern süreç içi motorlar altyapı maliyetini ve başlatma gecikmesini ciddi oranda düşürüyor.",
        },
        action: {
          de: "Prüfe, welcher tägliche Spark-Job weniger als 50 GB verarbeitet und auf Polars/DuckDB schneller läuft.",
          en: "Check which daily Spark job processes under 50 GB and could run 5x cheaper on Polars or DuckDB.",
          tr: "Hangi günlük Spark işinin 50 GB altında veri işlediğini ve Polars/DuckDB üzerinde çok daha ucuza çalışabileceğini kontrol et.",
        },
      },
    ],
    faqs: [
      {
        question: "Warum ist Data Engineering trotz KI-Codegenerierung so gefragt?",
        answer: "KI kann zwar SQL-Abfragen generieren, aber keine konsistenten Unternehmensdaten herbeizaubern. Jedes KI-Agenten-System, jedes Finanz-Reporting und jede S/4HANA-Integration benötigt verlässliche Pipelines, Berechtigungen und saubere Datenmodelle.",
      },
      {
        question: "Welche Tools sollte ein moderner Data Engineer 2026 beherrschen?",
        answer: "SQL und Python als Fundament, ergänzt durch dbt/SQLMesh, offene Tabellenformate (Apache Iceberg), schnelle Engines (DuckDB, Polars, Spark), Streaming/CDC sowie Cloud-Plattformen wie Snowflake, Databricks oder BigQuery.",
      },
      {
        question: "Wie entwickeln sich die Gehälter für Data Engineers im DACH-Raum?",
        answer: "Gute Data Engineers liegen in Deutschland meist zwischen 70.000 € und 98.000 €, als Staff/Platform Data Engineer häufig bei 100.000 € bis 120.000 €.",
      },
    ],
  }),

  buildCareerRole({
    slug: "bi-powerbi-analyst",
    category: "tech",
    badge: "Finance & Data",
    title: {
      de: "Business Intelligence / Power BI Developer",
      en: "Business Intelligence / Power BI Developer",
      tr: "İş Zekâsı (BI) / Power BI Geliştiricisi",
    },
    summary: {
      de: "Wer nur bunte Standard-Dashboards klickt und einfache DAX-Kennzahlen baut, gerät durch Text-to-SQL und Microsoft Fabric Copilot stark unter Druck. Unverzichtbar wirst du über saubere Semantic Models, Row-Level Security, Finanz-KPI-Hoheit und automatisierte Entscheidungs-Workflows.",
      en: "Clicking together basic charts and simple DAX formulas faces heavy pressure from Text-to-SQL and Fabric Copilot. You stay indispensable by owning governed semantic models, RLS security, CFO metric logic, and automated action triggers.",
      tr: "Yalnızca standart grafikler çizip basit DAX formülleri yazanlar Text-to-SQL ve Fabric Copilot nedeniyle ciddi baskı altında. Yönetişimli anlamsal modeller (Semantic Model), satır bazlı güvenlik (RLS), finansal KPI mimarisi ve aksiyon tetikleyen iş akışları kuranlar vazgeçilmez oluyor.",
    },
    salaryNow: "59.000 €",
    salaryAi: "82.000 €",
    uplift: "+39%",
    shiftBadge: {
      de: "Dashboard → Semantic Architect",
      en: "Dashboards → Semantic Architect",
      tr: "Panodan Anlamsal Mimariye",
    },
    risk: 54,
    tasks: [
      {
        label: {
          de: "Ad-hoc-Balkendiagramme, Filterseiten & einfache DAX-Measures zusammenklicken",
          en: "Clicking together ad-hoc bar charts, slicer pages & routine DAX measures",
          tr: "Anlık çubuk grafikler, filtre sayfaları ve rutin DAX ölçümleri oluşturma",
        },
        zone: "automate",
        pct: 84,
        tools: ["Microsoft Fabric Copilot", "Power BI Copilot", "Text-to-SQL"],
        move: {
          de: "Höre auf, Ticket-Empfänger für Einzel-Charts zu sein – baue ein sauberes Self-Service-Datenmodell für den Fachbereich.",
          en: "Stop taking tickets for one-off charts — build a governed self-service semantic model for business users.",
          tr: "Tekil grafik talepleri alan bir gişe olmaktan çık; iş birimleri için temiz ve denetimli bir self-servis veri modeli kur.",
        },
      },
      {
        label: {
          de: "Monatliche PDF-/PowerPoint-Berichtsexporte & manuelle Excel-Brücken pflegen",
          en: "Maintaining monthly PDF/PowerPoint report exports & manual Excel bridges",
          tr: "Aylık PDF/PowerPoint rapor dışa aktarımlarını ve manuel Excel köprülerini sürdürme",
        },
        zone: "automate",
        pct: 88,
        tools: ["Power Automate", "Fabric Subscriptions", "Python"],
        move: {
          de: "Schaffe manuelles Copy-Paste am Monatsende komplett ab und ersetze es durch automatisierte Abweichungs-Alerts.",
          en: "Eliminate month-end copy-pasting completely and replace static decks with automated variance alerts.",
          tr: "Ay sonu kopyala-yapıştır mesaisini tamamen bitir ve statik sunumları otomatik sapma uyarılarıyla değiştir.",
        },
      },
      {
        label: {
          de: "Performante Star-Schemas, Direct-Lake-Modelle & komplexe DAX-Zeitlogik designen",
          en: "Designing high-speed star schemas, Direct Lake models & complex DAX logic",
          tr: "Yüksek performanslı yıldız şemalar (Star Schema), Direct Lake modelleri ve karmaşık DAX mantığı tasarlama",
        },
        zone: "augment",
        pct: 36,
        tools: ["Tabular Editor 3", "DAX Studio", "Microsoft Fabric / dbt"],
        move: {
          de: "Ohne sauberes Star-Schema halluziniert auch jeder KI-Copilot falsche Umsatzzahlen – dein Datenmodell ist das Fundament.",
          en: "Without a clean star schema, every AI copilot hallucinates wrong revenue numbers — your semantic layer is the bedrock.",
          tr: "Temiz bir yıldız şema olmadan her AI asistanı yanlış ciro rakamları uydurur; senin anlamsal katmanın her şeyin temelidir.",
        },
      },
      {
        label: {
          de: "Writeback-Apps & automatische operative Workflows bei Schwellenwert-Verletzungen bauen",
          en: "Building writeback apps & automated operational workflows on KPI breaches",
          tr: "KPI eşik ihlallerinde geri yazma (writeback) uygulamaları ve otomatik operasyonel iş akışları kurma",
        },
        zone: "augment",
        pct: 33,
        tools: ["Fabric Data Activator", "Power Apps", "n8n / Webhooks"],
        move: {
          de: "Verwandle tote Dashboards in aktive Systeme, die bei Margenverfall oder Lieferverzug direkt Maßnahmen anstoßen.",
          en: "Turn passive dashboards into active systems that trigger workflows the moment margin drops or stock runs low.",
          tr: "Pasif panoları, marj düştüğünde veya stok azaldığında doğrudan aksiyon tetikleyen aktif sistemlere dönüştür.",
        },
        selected: false,
      },
      {
        label: {
          de: "Unternehmensweite KPI-Definitionen (Umsatz, Deckungsbeitrag, EBIT) verbindlich harmonisieren",
          en: "Harmonizing binding company-wide KPI definitions (revenue, contribution margin, EBIT)",
          tr: "Şirket genelinde bağlayıcı KPI tanımlarını (ciro, katkı payı, EBIT) uyumlaştırma",
        },
        zone: "moat",
        pct: 14,
        tools: ["Semantic Layer Governance", "CFO Alignment", "KPI Catalog"],
        move: {
          de: "Wenn Vertrieb und Controlling zwei verschiedene „Umsätze“ melden, klärt nur fachliche Autorität die Wahrheit.",
          en: "When sales and finance report two different 'revenue' figures, only domain authority establishes one source of truth.",
          tr: "Satış ve finans birimleri iki farklı 'ciro' raporladığında tek doğruyu yalnızca iş alanına hâkim otorite kurabilir.",
        },
      },
      {
        label: {
          de: "Mandantenfähige Row-/Object-Level Security (RLS/OLS) für Betriebsrat & Vorstand sichern",
          en: "Securing multi-entity Row/Object-Level Security (RLS/OLS) for HR, works council & board",
          tr: "İK, işçi konseyi ve yönetim kurulu için satır/nesne düzeyinde güvenliği (RLS/OLS) sağlama",
        },
        zone: "moat",
        pct: 11,
        tools: ["Dynamic RLS / OLS", "Entra ID", "Audit Logs"],
        move: {
          de: "Gehalts-, Margen- und Werksdaten unterliegen im DACH-Raum strengster Mitbestimmung und Zugriffssteuerung.",
          en: "Salary, margin, and plant metrics in DACH companies fall under strict co-determination and access controls.",
          tr: "DACH şirketlerinde maaş, marj ve fabrika verileri çok sıkı erişim kontrolüne ve işçi konseyi kurallarına tabidir.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Versionierte Power-BI-Entwicklung mit Git & Tabular Editor",
          en: "Version-Controlled Power BI with Git & Tabular Editor",
          tr: "Git & Tabular Editor ile Versiyonlu Power BI Geliştirme",
        },
        hours: 6,
        impact: {
          de: "Software-Standard",
          en: "Engineering Standard",
          tr: "Mühendislik Standardı",
        },
        tools: ["PBIP / TMDL Format", "Tabular Editor", "Git"],
        mission: {
          de: "Stelle ein monolithisches .pbix-File auf das textbasierte TMDL-/PBIP-Format mit sauberem Pull-Request-Review um.",
          en: "Migrate a monolithic .pbix file to text-based TMDL/PBIP format with clean pull-request diffs and reviews.",
          tr: "Tek parça bir .pbix dosyasını temiz PR incelemesi yapılabilen metin tabanlı TMDL/PBIP formatına taşı.",
        },
        artifact: {
          de: "Git-versioniertes Semantic-Model-Repository",
          en: "Git-Versioned Semantic Model Repository",
          tr: "Git Versiyonlu Anlamsal Model Deposu",
        },
      },
      {
        phase: 1,
        title: {
          de: "Upstream-Transformation mit SQL & dbt statt Power-Query-Chaos",
          en: "Upstream Modeling with SQL & dbt Over Power Query Sprawl",
          tr: "Power Query Karmaşası Yerine SQL & dbt ile Kaynak Modelleme",
        },
        hours: 7,
        impact: {
          de: "10x schnellere Refreshs",
          en: "10x Faster Refreshes",
          tr: "10x Hızlı Veri Yenileme",
        },
        tools: ["SQL", "dbt", "DAX Studio"],
        mission: {
          de: "Verlagere langsame M-/Power-Query-Schritte in getestete SQL-/dbt-Tabellen und halbiere die Modellgröße per VertiPaq-Analyse.",
          en: "Push slow Power Query transformations upstream into tested SQL/dbt models and cut memory footprint by 50% via VertiPaq.",
          tr: "Yavaş Power Query adımlarını test edilmiş SQL/dbt modellerine taşı ve VertiPaq analiziyle bellek boyutunu %50 küçült.",
        },
        artifact: {
          de: "VertiPaq Tuning Vorher/Nachher-Report",
          en: "VertiPaq Tuning Before/After Report",
          tr: "VertiPaq Optimizasyonu Öncesi/Sonrası Raporu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "AI-Ready Semantic Layer für Text-to-BI härten",
          en: "Harden an AI-Ready Semantic Layer for Copilot/NLQ",
          tr: "Copilot ve Doğal Dil Sorguları için AI-Hazır Anlamsal Katman",
        },
        hours: 7,
        impact: {
          de: "Verlässliche KI-Antworten",
          en: "Trusted AI Answers",
          tr: "Güvenilir AI Yanıtları",
        },
        tools: ["Semantic Descriptions", "Synonyms", "Verified Measures"],
        mission: {
          de: "Dokumentiere Synonyme, ausgeblendete Hilfsspalten und geprüfte Kern-Measures so, dass natürlichsprachliche Fragen zu 95 % stimmen.",
          en: "Curate synonyms, hidden technical columns, and verified core measures so natural-language queries hit 95%+ accuracy.",
          tr: "Eş anlamlıları, gizli teknik kolonları ve doğrulanmış temel ölçümleri düzenleyerek doğal dil sorgularında %95+ doğruluk yakala.",
        },
        artifact: {
          de: "Eval-Protokoll: 30 CFO-Fragen an das Semantic Model",
          en: "Eval Log: 30 CFO Queries Against Semantic Model",
          tr: "Değerlendirme Kaydı: Anlamsal Modele 30 CFO Sorusu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Dynamische Row-Level Security & Mandanten-Governance",
          en: "Dynamic Row-Level Security & Multi-Entity Governance",
          tr: "Dinamik Satır Düzeyinde Güvenlik (RLS) & Çoklu Şirket Yönetişimi",
        },
        hours: 6,
        impact: {
          de: "Audit-Freigabe",
          en: "Audit Sign-Off",
          tr: "Denetim Onayı",
        },
        tools: ["RLS / OLS", "Security Bridge Tables"],
        mission: {
          de: "Baue eine wartungsfreie Berechtigungstabelle für Regionalleiter, Kostenstellenverantwortliche und Geschäftsführung inkl. automatischem Rollentest.",
          en: "Implement a zero-maintenance security bridge for regional leads, cost-center owners, and executives with automated role checks.",
          tr: "Bölge yöneticileri, maliyet merkezi sahipleri ve üst yönetim için otomatik rol testli, bakım gerektirmeyen bir yetki köprüsü kur.",
        },
        artifact: {
          de: "RLS-Sicherheitsmatrix & Testprotokoll",
          en: "RLS Security Matrix & Verification Log",
          tr: "RLS Güvenlik Matrisi & Doğrulama Protokolü",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Actionable BI: Ausnahme-Alerts & Writeback-Steuerung",
          en: "Actionable BI: Exception Alerts & Writeback Loops",
          tr: "Aksiyon Odaklı BI: İstisna Uyarıları & Geri Yazma Döngüsü",
        },
        hours: 7,
        impact: {
          de: "Direkter Margen-Hebel",
          en: "Direct Margin Lever",
          tr: "Doğrudan Marj Kaldıracı",
        },
        tools: ["Data Activator / Power Automate", "Teams/Slack Webhooks"],
        mission: {
          de: "Baue einen geschlossenen Regelkreis, der Deckungsbeitrags-Ausreißer erkennt und direkt eine kommentierbare Freigabeaufgabe auslöst.",
          en: "Build a closed loop that detects contribution-margin outliers and routes an actionable review task directly to owners.",
          tr: "Katkı payı sapmalarını yakalayıp doğrudan ilgili sorumluya yorumlanabilir bir aksiyon görevi atayan kapalı devre akış kur.",
        },
        artifact: {
          de: "Live Exception-to-Action BI Prototyp",
          en: "Live Exception-to-Action BI Prototype",
          tr: "Canlı İstisnadan Aksiyona BI Prototipi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Finanz- & Operations-Treiberbaum für die Geschäftsführung",
          en: "Executive Financial & Operations Driver Tree",
          tr: "Üst Yönetim Finans & Operasyon Değer Ağacı",
        },
        hours: 6,
        impact: {
          de: "Lead BI / Head of Analytics",
          en: "Lead BI / Head of Analytics",
          tr: "Lead BI / Analitik Liderliği",
        },
        tools: ["Driver Trees", "Scenario Parameters", "IBCS Standards"],
        mission: {
          de: "Erstelle ein IBCS-konformes Simulations-Cockpit, mit dem der CFO Preis-, Mengen- und Kosten-Szenarien live durchspielen kann.",
          en: "Create an IBCS-compliant simulation cockpit allowing the CFO to stress-test price, volume, and cost scenarios live.",
          tr: "CFO'nun fiyat, hacim ve maliyet senaryolarını canlı olarak simüle edebileceği IBCS standartlarında bir yönetim kokpiti tasarla.",
        },
        artifact: {
          de: "IBCS-konformes CFO-Simulations-Modell",
          en: "IBCS-Compliant CFO Simulation Model",
          tr: "IBCS Uyumlu CFO Simülasyon Modeli",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Analytics Engineer (dbt, Fabric & Semantic Layer)",
          en: "Analytics Engineer (dbt, Fabric & Semantic Layer)",
          tr: "Analitik Mühendisi (dbt, Fabric & Anlamsal Katman)",
        },
        overlap: 84,
        salaryDelta: "+14.000 € – 24.000 € / Jahr",
        riskDrop: "-36% Risiko",
        missing: ["dbt / SQL CI-CD", "Git Workflows", "Data Contracts"],
        timeframe: { de: "45–60 Tage", en: "45–60 Days", tr: "45–60 Gün" },
      },
      {
        target: {
          de: "Finance Transformation & FP&A Data Lead",
          en: "Finance Transformation & FP&A Data Lead",
          tr: "Finans Dönüşümü & FP&A Veri Lideri",
        },
        overlap: 79,
        salaryDelta: "+16.000 € – 26.000 € / Jahr",
        riskDrop: "-32% Risiko",
        missing: ["P&L / Cashflow Logic", "ERP FI/CO Tables", "Rolling Forecasts"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Plattform",
        level: "Kritisch",
        title: {
          de: "Reine „Report-Bauer“ verlieren Stellen – Unternehmen suchen Semantic-Model-Architekten",
          en: "Pure 'report builders' lose headcount as firms hire semantic-model architects",
          tr: "Salt 'rapor çizen' roller daralırken şirketler anlamsal model mimarları arıyor",
        },
        summary: {
          de: "Wenn Fachabteilungen per KI eigene Charts generieren, verlagert sich 100 % des Werts in das geprüfte Datenmodell darunter.",
          en: "As business users generate their own visuals via AI, 100% of value shifts into the governed model underneath.",
          tr: "İş birimleri AI ile kendi grafiklerini ürettikçe değerin tamamı alttaki denetimli veri modeline kayıyor.",
        },
        action: {
          de: "Konsolidiere 3 doppelte Fachbereichs-Reports auf ein einziges zertifiziertes Dataset.",
          en: "Consolidate 3 duplicate departmental reports onto a single certified semantic dataset.",
          tr: "3 mükerrer departman raporunu tek bir sertifikalı anlamsal veri setinde birleştir.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Microsoft Fabric",
        level: "Chance",
        title: {
          de: "DACH-Mittelstand migriert massiv von alten BI-Inseln auf Microsoft Fabric & Direct Lake",
          en: "DACH mid-market migrates rapidly from legacy BI silos to Microsoft Fabric & Direct Lake",
          tr: "DACH KOBİ'leri eski BI adacıklarından hızla Microsoft Fabric ve Direct Lake mimarisine geçiyor",
        },
        summary: {
          de: "Wer SQL-Engineering, OneLake-Kostenkontrolle und Power BI vereint, ersetzt zwei getrennte Rollen.",
          en: "Specialists combining SQL engineering, OneLake cost control, and Power BI effectively bridge two separate roles.",
          tr: "SQL mühendisliğini, OneLake maliyet kontrolünü ve Power BI uzmanlığını birleştirenler iki ayrı rolün değerini tek başına üretiyor.",
        },
        action: {
          de: "Prüfe das TMDL-Format (Tabular Model Definition Language) in deinem aktuellen Power-BI-Projekt.",
          en: "Enable and inspect TMDL (Tabular Model Definition Language) on a current Power BI project.",
          tr: "Mevcut bir Power BI projende TMDL (Tabular Model Definition Language) yapısını etkinleştirip incele.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "DACH-Standard",
        level: "Hoch",
        title: {
          de: "IBCS-Berichtsstandards setzen sich im deutschsprachigen Finanz-Controlling weiter durch",
          en: "IBCS reporting standards gain further traction across DACH financial controlling",
          tr: "IBCS raporlama standartları Almanca konuşulan ülkelerde finansal kontrol alanında yaygınlaşıyor",
        },
        summary: {
          de: "Vorstände wollen informationsdichte Abweichungs-Analysen (Ist vs. Plan vs. Vorjahr) statt überladener Tacho-Grafiken.",
          en: "Boards demand high-density variance views (Actual vs. Budget vs. PY) rather than cluttered gauge widgets.",
          tr: "Yönetim kurulları karmaşık gösterge grafikleri yerine bilgi yoğunluğu yüksek sapma analizleri (Gerçekleşen vs. Bütçe vs. Önceki Yıl) istiyor.",
        },
        action: {
          de: "Überarbeite 1 Management-Dashboard konsequent auf klare Ist-Plan-Abweichungsbalken.",
          en: "Redesign 1 executive dashboard page around clean Actual-vs-Plan variance bars.",
          tr: "1 üst yönetim panel sayfasını net Gerçekleşen-Bütçe sapma çubuklarıyla yeniden tasarla.",
        },
      },
    ],
    faqs: [
      {
        question: "Ersetzt Copilot oder ChatGPT künftig Power-BI-Entwickler?",
        answer: "Einfache Einzelgrafiken lassen sich heute per Prompt erstellen. Sobald aber mehrere Quellsysteme (SAP, CRM, Produktion), komplexe Konzern-Kennzahlen, Währungsumrechnungen und strenge Zugriffsrechte (RLS) zusammenkommen, werden erfahrene Semantic-Model- & Analytics-Spezialisten dringender gebraucht denn je.",
      },
      {
        question: "Was ist der wichtigste Karriereschritt vom BI-Analysten zum Top-Verdiener?",
        answer: "Der Wechsel von der reinen Oberflächengestaltung in Richtung Analytics Engineering: sicheres SQL, dbt, Git-Versionierung (TMDL), Datenmodellierung (Star-Schema) und tiefes Finanz-/Prozessverständnis.",
      },
      {
        question: "Wie hoch ist das Gehalt für Senior Power BI / Fabric Architects im DACH-Raum?",
        answer: "Während klassische Report-Ersteller oft bei 55.000 € stagnieren, erreichen Senior BI- & Fabric-Architekten im DACH-Raum regelmäßig 80.000 € bis 100.000 €.",
      },
    ],
  }),

  buildCareerRole({
    slug: "it-projektmanager",
    category: "tech",
    badge: "Delivery & Ops",
    title: {
      de: "IT-Projektmanager / Technical Program Manager",
      en: "IT Project Manager / Technical Program Manager",
      tr: "BT Proje Yöneticisi / Teknik Program Yöneticisi (TPM)",
    },
    summary: {
      de: "Reine Status-Abfrager, Protokoll-Schreiber und Jira-Ticket-Schieber werden massiv ausgedünnt. Stark gefragt bleiben hingegen Technical Program Manager, die komplexe System-Migrationen, KI-Lieferrisiken, Dienstleister-Verträge, NIS-2-Termine und verfahrene Stakeholder-Konflikte hart ins Ziel steuern.",
      en: "Status chasers, meeting-note scribes, and pure Jira coordinators are being thinned out fast. High demand concentrates on Technical Program Managers who drive complex migrations, AI delivery risks, vendor SLAs, and tough stakeholder trade-offs across the finish line.",
      tr: "Yalnızca durum soran, toplantı notu tutan ve Jira kartı taşıyan roller hızla daralıyor. Karmaşık sistem geçişlerini, AI teslimat risklerini, tedarikçi sözleşmelerini, NIS-2 takvimlerini ve zorlu paydaş çatışmalarını hedefe ulaştıran Teknik Program Yöneticileri (TPM) ise çok güçlü talep görüyor.",
    },
    salaryNow: "68.000 €",
    salaryAi: "92.000 €",
    uplift: "+35%",
    shiftBadge: {
      de: "Koordinator → Technical Delivery",
      en: "Coordinator → Technical Delivery",
      tr: "Koordinatörden Teknik Teslimata",
    },
    risk: 44,
    tasks: [
      {
        label: {
          de: "Meeting-Protokolle, Wochenstatus-Folien & Action-Item-Listen zusammentragen",
          en: "Compiling meeting minutes, weekly status slides & action-item trackers",
          tr: "Toplantı tutanakları, haftalık durum slaytları ve aksiyon listeleri hazırlama",
        },
        zone: "automate",
        pct: 89,
        tools: ["Teams Copilot", "Linear / Jira AI", "Granola / Notion AI"],
        move: {
          de: "Automatisiere Statusberichte vollständig aus Live-Ticketdaten und nutze Meetings ausschließlich für echte Blockaden.",
          en: "Automate status reporting straight from live issue trackers and reserve meetings strictly for unblocking decisions.",
          tr: "Durum raporlarını canlı görev verilerinden tamamen otomatikleştir; toplantıları yalnızca gerçek tıkanıklıkları çözmeye ayır.",
        },
      },
      {
        label: {
          de: "Standard-Projektpläne, RAID-Tabellen & User-Story-Vorlagen pflegen",
          en: "Maintaining standard Gantt sheets, RAID logs & boilerplate user stories",
          tr: "Standart proje planları, RAID risk tabloları ve şablon kullanıcı hikayeleri güncelleme",
        },
        zone: "automate",
        pct: 77,
        tools: ["Jira Plans", "Claude", "Automated Dashboards"],
        move: {
          de: "Verwalte keine Scheingenauigkeit in Gantt-Charts, sondern überwache echte Durchlaufzeiten und kritische Schnittstellen.",
          en: "Stop polishing false precision in Gantt charts and track actual cycle times and critical API/system dependencies.",
          tr: "Gantt şemalarında sahte hassasiyet kovalamayı bırak; gerçek çevrim sürelerini ve kritik sistem bağımlılıklarını izle.",
        },
      },
      {
        label: {
          de: "Technische System-Abhängigkeiten, API-Verträge & Cutover-Sequenzen durchdringen",
          en: "Mapping technical system dependencies, API contracts & cutover sequences",
          tr: "Teknik sistem bağımlılıklarını, API sözleşmelerini ve canlıya geçiş (cutover) sıralamasını yönetme",
        },
        zone: "augment",
        pct: 34,
        tools: ["Architecture Maps", "OpenAPI Specs", "Dependency Graphs"],
        move: {
          de: "Ein PM, der versteht, warum eine fehlende Authentifizierungs-Schnittstelle 4 Teams blockiert, spart Monate.",
          en: "A TPM who understands why a missing auth contract blocks four engineering teams saves months of slippage.",
          tr: "Eksik bir kimlik doğrulama arayüzünün neden dört ekibi kilitlediğini anlayan bir TPM aylarca sürecek gecikmeyi önler.",
        },
      },
      {
        label: {
          de: "KI-Projekte mit probabilistischen Qualitätsrisiken, Datenschutz & Betriebsrat steuern",
          en: "Steering AI rollouts across probabilistic quality risks, GDPR & works councils",
          tr: "Olasılıksal kalite riskleri, GDPR ve işçi konseyi boyutlarıyla AI projelerini yönetme",
        },
        zone: "augment",
        pct: 31,
        tools: ["Eval Milestones", "DPIA / DSFA", "Pilot Rollout Gates"],
        move: {
          de: "Klassische Wasserfall-Abnahmen scheitern bei KI – führe messbare Eval-Schwellenwerte und gestufte Pilotphasen ein.",
          en: "Classic binary sign-offs fail on AI — introduce measurable eval thresholds and staged shadow-mode rollouts.",
          tr: "Klasik ikili kabul testleri AI projelerinde işe yaramaz; ölçülebilir Eval eşikleri ve kademeli gölge mod (shadow-mode) geçişleri kur.",
        },
        selected: false,
      },
      {
        label: {
          de: "Harte Scope-, Budget- & Ressourcen-Konflikte zwischen Fachbereich und IT entscheiden",
          en: "Resolving hard scope, budget & priority clashes between business leaders and IT",
          tr: "İş birimleri ile BT arasındaki çetin kapsam, bütçe ve öncelik çatışmalarını çözme",
        },
        zone: "moat",
        pct: 11,
        tools: ["Trade-off Memos", "Steering Committees", "Cost-of-Delay"],
        move: {
          de: "Nein zu Sonderwünschen zu sagen und Vorstände auf realistische Lieferumfänge einzuschwören, erfordert Rückgrat.",
          en: "Saying no to scope creep and aligning executives around realistic delivery trade-offs takes human backbone.",
          tr: "Kapsam kaymasına 'hayır' diyebilmek ve üst yönetimi gerçekçi teslimat sınırlarında uzlaştırmak insan iradesi gerektirir.",
        },
      },
      {
        label: {
          de: "Externe Systemintegratoren, Werkverträge, SLAs & Krisen-Eskalationen führen",
          en: "Managing external system integrators, fixed-price contracts, SLAs & crisis rooms",
          tr: "Dış sistem entegratörlerini, sözleşme SLA'lerini ve kriz eskalasyonlarını yönetme",
        },
        zone: "moat",
        pct: 9,
        tools: ["EVB-IT / Werkvertrag", "Vendor Scorecards", "War-Room Governance"],
        move: {
          de: "Wenn drei externe Dienstleister sich gegenseitig die Schuld an einem verzögerten Go-Live geben, zählt Führungsstärke.",
          en: "When three external vendors blame each other for a delayed go-live, decisive technical leadership saves the budget.",
          tr: "Üç dış tedarikçi geciken canlıya geçiş için birbirini suçladığında bütçeyi kurtaran şey kararlı teknik liderliktir.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Zero-Admin Delivery: Automatisiertes Metrik-Cockpit",
          en: "Zero-Admin Delivery: Automated Flow Metrics",
          tr: "Sıfır İdari Yük: Otomatik Teslimat Metrikleri",
        },
        hours: 5,
        impact: {
          de: "-6 Std. Reporting/Woche",
          en: "-6h Reporting/Week",
          tr: "Haftada -6 Saat Raporlama",
        },
        tools: ["Jira / Linear API", "Cycle Time / Throughput", "AI Summaries"],
        mission: {
          de: "Ersetze manuelle Ampel-Folien durch ein Live-Board aus Durchlaufzeit, Blocker-Alter und echtem Burn-up.",
          en: "Replace manual traffic-light slides with an automated dashboard showing cycle time, blocker age, and real burn-up.",
          tr: "Manuel trafik ışığı slaytlarını çevrim süresi, engel yaşı ve gerçek ilerleme (burn-up) gösteren otomatik bir panoyla değiştir.",
        },
        artifact: {
          de: "Automatisiertes Steering-Dashboard & Prompt-Workflow",
          en: "Automated Steering Dashboard & Digest Workflow",
          tr: "Otomatik Yönlendirme Panosu & Özet İş Akışı",
        },
      },
      {
        phase: 1,
        title: {
          de: "Technische Architektur- & API-Lesekompetenz für TPMs",
          en: "Technical Architecture & API Literacy for TPMs",
          tr: "TPM'ler için Teknik Mimari & API Okuryazarlığı",
        },
        hours: 7,
        impact: {
          de: "Hoher Engineering-Respekt",
          en: "Engineering Credibility",
          tr: "Mühendislik Ekiplerinde Güven",
        },
        tools: ["C4 Diagrams", "REST / Webhooks", "CI/CD Basics"],
        mission: {
          de: "Zeichne für ein Mehr-System-Projekt das C4-Kontextdiagramm inkl. Datenflüssen, Latenzanforderungen und Fehlerverhalten.",
          en: "Map a multi-system initiative as a C4 context diagram detailing data flows, auth boundaries, and failure modes.",
          tr: "Çok sistemli bir proje için veri akışlarını, yetki sınırlarını ve hata senaryolarını gösteren C4 bağlam diyagramını çiz.",
        },
        artifact: {
          de: "C4-Integrations- & Abhängigkeitskarte",
          en: "C4 Integration & Dependency Map",
          tr: "C4 Entegrasyon & Bağımlılık Haritası",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "KI- & Datenprojekte mit Eval-Gates steuern",
          en: "Delivering AI & Data Programs via Eval Gates",
          tr: "AI & Veri Projelerini Eval Kapılarıyla Yönetme",
        },
        hours: 7,
        impact: {
          de: "Kein Pilot-Friedhof",
          en: "No Pilot Graveyard",
          tr: "Pilot Mezarlığına Son",
        },
        tools: ["Shadow Mode", "Eval KPIs", "DSFA + Betriebsrat"],
        mission: {
          de: "Entwirf einen 4-Stufen-Rolloutplan (Offline-Eval → Shadow-Mode → 10 %-Pilot → Rollout) inkl. Datenschutz- und Betriebsrats-Checkpunkten.",
          en: "Draft a 4-stage AI rollout plan (offline eval → shadow mode → 10% pilot → full launch) with GDPR and works-council gates.",
          tr: "GDPR ve işçi konseyi onay adımlarını içeren 4 aşamalı bir AI geçiş planı (çevrimdışı eval → gölge mod → %10 pilot → tam yayılım) hazırla.",
        },
        artifact: {
          de: "Enterprise AI Rollout & Governance Playbook",
          en: "Enterprise AI Rollout & Governance Playbook",
          tr: "Kurumsal AI Yayılım & Yönetişim Rehberi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Dienstleister-, SLA- & Claim-Management schärfen",
          en: "Vendor, SLA & Commercial Claim Governance",
          tr: "Tedarikçi, SLA & Sözleşme Hak Yönetimi",
        },
        hours: 6,
        impact: {
          de: "Budget-Schutz",
          en: "Budget Protection",
          tr: "Bütçe Koruması",
        },
        tools: ["Abnahmekriterien", "Change-Request-Filter", "EVB-IT / Agile Fixed Price"],
        mission: {
          de: "Formuliere zehn wasserdichte technische Abnahmekriterien (Definition of Done inkl. Lasttest, Security-Scan & Doku) für externe Zulieferer.",
          en: "Write 10 watertight technical acceptance criteria (covering load tests, security scans, and docs) for external vendors.",
          tr: "Dış tedarikçiler için yük testi, güvenlik taraması ve dokümantasyonu kapsayan 10 su geçirmez teknik kabul kriteri yaz.",
        },
        artifact: {
          de: "Technische Vendor-Abnahme-Checkliste",
          en: "Technical Vendor Acceptance Checklist",
          tr: "Teknik Tedarikçi Kabul Kontrol Listesi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "NIS-2 / DORA & kritische Cutover-Steuerung",
          en: "NIS-2 / DORA Compliance & Zero-Downtime Cutovers",
          tr: "NIS-2 / DORA Uyumu & Kesintisiz Canlıya Geçiş Yönetimi",
        },
        hours: 7,
        impact: {
          de: "Krisenfeste Lieferung",
          en: "Crisis-Proof Delivery",
          tr: "Krize Dayanıklı Teslimat",
        },
        tools: ["Cutover Runbook", "Rollback Triggers", "Regulatory Deadlines"],
        mission: {
          de: "Baue einen minutengenauen Migrations-Fahrplan mit Go/No-Go-Metriken und getestetem Rückfallpfad.",
          en: "Author a minute-by-minute migration runbook with explicit Go/No-Go metrics and a rehearsed rollback trigger.",
          tr: "Net Go/No-Go metrikleri ve prova edilmiş geri dönüş (rollback) tetikleyicileri içeren dakikalık geçiş rehberi hazırla.",
        },
        artifact: {
          de: "Zero-Downtime Cutover & Rollback Playbook",
          en: "Zero-Downtime Cutover & Rollback Playbook",
          tr: "Kesintisiz Geçiş & Geri Dönüş Uygulama Rehberi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Portfolio-Wirtschaftlichkeit & Cost-of-Delay-Steuerung",
          en: "Portfolio Economics & Cost-of-Delay Steering",
          tr: "Portföy Ekonomisi & Gecikme Maliyeti (Cost-of-Delay) Yönetimi",
        },
        hours: 6,
        impact: {
          de: "Head of PMO / Principal TPM",
          en: "Head of Delivery / Principal TPM",
          tr: "Teslimat Direktörü / Principal TPM",
        },
        tools: ["Cost of Delay", "CapEx/OpEx", "1-Page Exec Briefs"],
        mission: {
          de: "Bewerte 5 konkurrierende IT-Vorhaben nach monatlichen Verzögerungskosten in Euro und empfehle dem Vorstand einen klaren Stopp-Kandidaten.",
          en: "Rank 5 competing IT initiatives by monthly Euro cost of delay and recommend 1 clear stop candidate to executives.",
          tr: "5 rakip BT girişimini aylık Euro gecikme maliyetine göre sırala ve üst yönetime durdurulması gereken 1 net projeyi öner.",
        },
        artifact: {
          de: "Vorstands-Vorlage zur IT-Portfoliopriorisierung",
          en: "Executive IT Portfolio Prioritization Memo",
          tr: "Üst Yönetim BT Portföy Önceliklendirme Notu",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Principal Technical Program Manager (Cloud / AI)",
          en: "Principal Technical Program Manager (Cloud / AI)",
          tr: "Principal Teknik Program Yöneticisi (Bulut / AI)",
        },
        overlap: 85,
        salaryDelta: "+18.000 € – 30.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["System Architecture Fluency", "AI Eval Governance", "Flow Metrics"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "IT Transformation & Vendor Governance Lead",
          en: "IT Transformation & Vendor Governance Lead",
          tr: "BT Dönüşüm & Tedarikçi Yönetişimi Lideri",
        },
        overlap: 82,
        salaryDelta: "+16.000 € – 28.000 € / Jahr",
        riskDrop: "-35% Risiko",
        missing: ["NIS-2 / DORA Program Steering", "IT FinOps", "Contract Claim Defense"],
        timeframe: { de: "75 Tage", en: "75 Days", tr: "75 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Rollenwandel",
        level: "Kritisch",
        title: {
          de: "Konzerne bauen reine Scrum-Master- & PMO-Admin-Stellen zugunsten technischer TPMs ab",
          en: "Enterprises trim administrative PMO & pure Scrum roles in favor of technical TPMs",
          tr: "Kurumsal şirketler idari PMO ve salt Scrum rollerini azaltıp teknik TPM kadrolarına yöneliyor",
        },
        summary: {
          de: "Wer Prozesse nur moderiert, ohne Architektur- und Budgetrisiken selbst zu durchdringen, verliert massiv an Verhandlungsmacht.",
          en: "Facilitators who cannot dissect technical dependencies and commercial risks lose bargaining power rapidly.",
          tr: "Teknik bağımlılıkları ve ticari riskleri bizzat analiz edemeden yalnızca toplantı yönetenler pazarlık gücünü hızla kaybediyor.",
        },
        action: {
          de: "Lass dir heute von deinem Lead-Engineer das kritischste technische Risiko im aktuellen Release erklären.",
          en: "Sit down with your lead engineer today to dissect the single highest technical risk in your next release.",
          tr: "Bugün baş mühendisinle oturup bir sonraki sürümdeki en büyük tekil teknik riski derinlemesine incele.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "KI-Steuerung",
        level: "Chance",
        title: {
          de: "Betriebsrats- und DSGVO-Freigaben sind der häufigste Engpass bei deutschen KI-Rollouts",
          en: "Works-council and GDPR sign-offs become the #1 bottleneck in German AI rollouts",
          tr: "İşçi konseyi ve GDPR onayları Almanya'daki AI geçişlerinde bir numaralı darboğaz haline geliyor",
        },
        summary: {
          de: "Projektmanager, die Mitbestimmung (BetrVG §87) frühzeitig und konstruktiv lösen, verkürzen Projektlaufzeiten um Monate.",
          en: "PMs who navigate German co-determination rules (§87 BetrVG) early shave months off enterprise launches.",
          tr: "Alman ortak karar yasalarını (§87 BetrVG) erken aşamada yapıcı şekilde çözen proje yöneticileri takvimleri aylarca kısaltıyor.",
        },
        action: {
          de: "Erstelle eine 1-Seiten-Übersicht, dass euer Tool keine Leistungs-/Verhaltenskontrolle einzelner Mitarbeitender durchführt.",
          en: "Draft a 1-page brief documenting how your tool avoids individual employee performance surveillance.",
          tr: "Aracınızın bireysel çalışan performans takibi yapmadığını belgeleyen tek sayfalık net bir özet hazırla.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Tempo-Paradox",
        level: "Hoch",
        title: {
          de: "KI beschleunigt das Coding – dafür stauen sich Integrationstests, Security-Freigaben und Abnahmen",
          en: "AI speeds up coding — shifting the bottleneck to integration testing, security & sign-off",
          tr: "AI kodlamayı hızlandırıyor; darboğaz entegrasyon testlerine, güvenlik onaylarına ve kabullere kayıyor",
        },
        summary: {
          de: "Moderne IT-PMs optimieren den gesamten End-to-End-Wertstrom statt nur der Entwickler-Velocity.",
          en: "Modern TPMs optimize the entire end-to-end delivery flow rather than isolated developer velocity.",
          tr: "Modern TPM'ler izole geliştirici hızı yerine uçtan uca tüm teslimat değer akışını optimize ediyor.",
        },
        action: {
          de: "Miss, wie viele Tage ein fertiger Pull Request bis zur produktiven Kundenfreigabe liegend wartet.",
          en: "Measure how many days a finished pull request waits idle before reaching production users.",
          tr: "Tamamlanmış bir PR'ın canlı kullanıcılara ulaşmadan önce kaç gün beklediğini ölç.",
        },
      },
    ],
    faqs: [
      {
        question: "Hat klassisches IT-Projektmanagement durch KI noch eine Zukunft?",
        answer: "Administratives Projektmanagement (Protokolle, Terminjagd, Folienpflege) wird weitgehend automatisiert. Technisches Programm-Management (TPM) – also Architektur-Abhängigkeiten, Migrationen, Regulierung (NIS-2, AI Act), Dienstleistersteuerung und Budgetverantwortung – wächst dagegen stark.",
      },
      {
        question: "Muss ich als IT-Projektmanager selbst programmieren können?",
        answer: "Du musst keinen Produktionscode schreiben, aber Systemarchitekturen, APIs, Datenbank-Migrationen, CI/CD-Gates und Cloud-/KI-Risiken technisch fundiert hinterfragen können.",
      },
      {
        question: "Welches Gehalt erzielen erfahrene IT-Projektmanager & TPMs im DACH-Raum?",
        answer: "Technische Projekt- und Programm-Manager verdienen in Deutschland meist zwischen 78.000 € und 110.000 €, in Großprogrammen (S/4HANA, Cloud, KRITIS) oder in der Schweiz noch deutlich mehr.",
      },
    ],
  }),

  buildCareerRole({
    slug: "mobile-developer-ios-android",
    category: "tech",
    badge: "Tech & Mobile",
    title: {
      de: "Mobile App Developer (iOS / Android / Flutter)",
      en: "Mobile App Developer (iOS / Android / Flutter)",
      tr: "Mobil Uygulama Geliştiricisi (iOS / Android / Flutter)",
    },
    summary: {
      de: "Einfache Katalog- und Formular-Apps entstehen per KI-Codegen in Stunden. Richtig teuer bezahlt werden Mobile Engineers für Offline-First-Synchronisation, Hardware-Kopplung (BLE, NFC, eGK, Automotive), On-Device-KI, 120Hz-Performance und BFSG-Barrierefreiheit.",
      en: "Simple catalog and form apps generate in hours. Premium mobile salaries reward offline-first sync, hardware connectivity (BLE, NFC, EV/medical devices), on-device AI, 120Hz fluidity, and strict EAA/BFSG accessibility.",
      tr: "Basit katalog ve form uygulamaları saatler içinde üretiliyor. Yüksek mobil maaşları; çevrimdışı senkronizasyon, donanım bağlantısı (BLE, NFC, medikal/otomotiv), cihaz içi AI, 120Hz akıcılık ve BFSG erişilebilirlik uzmanlığına veriliyor.",
    },
    salaryNow: "66.000 €",
    salaryAi: "88.000 €",
    uplift: "+33%",
    shiftBadge: {
      de: "Hardware, Offline & On-Device AI",
      en: "Hardware, Offline & On-Device AI",
      tr: "Donanım, Çevrimdışı & Cihaz İçi AI",
    },
    risk: 42,
    tasks: [
      {
        label: {
          de: "Standard-Listenansichten, Login-Screens & JSON-DTO-Mapper in Swift/Kotlin/Dart bauen",
          en: "Coding standard list views, auth screens & JSON DTO mappers in Swift/Kotlin/Dart",
          tr: "Swift/Kotlin/Dart ile standart liste ekranları, giriş formları ve JSON veri eşleyicileri kodlama",
        },
        zone: "automate",
        pct: 84,
        tools: ["Cursor", "Xcode Coding Intelligence", "Gemini in Android Studio"],
        move: {
          de: "Generiere UI-Boilerplate und API-Models automatisch und konzentriere dich auf Speicherverbrauch, Caching und Edge-Cases.",
          en: "Generate UI boilerplate and API models automatically, focusing your craft on memory footprint, caching, and edge cases.",
          tr: "Arayüz iskeletini ve API modellerini otomatik üret; ustalığını bellek tüketimi, önbellekleme ve uç senaryolara odakla.",
        },
      },
      {
        label: {
          de: "Routine-Unit-Tests, Lokalisierungs-Strings & Store-Screenshots vorbereiten",
          en: "Preparing routine unit tests, localization string files & store metadata",
          tr: "Rutin birim testleri, çoklu dil metin dosyaları ve mağaza üst verilerini hazırlama",
        },
        zone: "automate",
        pct: 79,
        tools: ["Fastlane", "XCTest / Compose Previews", "AI L10n Pipelines"],
        move: {
          de: "Automatisiere Übersetzungs- und Release-Pipelines komplett über Fastlane und CI-Workflows.",
          en: "Automate localization checks and release pipelines end-to-end with Fastlane and CI workflows.",
          tr: "Çeviri kontrollerini ve mağaza yayın süreçlerini Fastlane ve CI iş akışlarıyla uçtan uca otomatikleştir.",
        },
      },
      {
        label: {
          de: "On-Device-KI, Sprach-/Kamera-Pipelines & System-Intents integrieren",
          en: "Integrating on-device AI, voice/camera pipelines & OS-level App Intents",
          tr: "Cihaz içi AI (On-Device AI), ses/kamera hatları ve işletim sistemi App Intents entegrasyonu",
        },
        zone: "augment",
        pct: 33,
        tools: ["Core ML / Apple Foundation Models", "Gemini Nano / LiteRT", "App Intents"],
        move: {
          de: "Lokale Inferenz auf dem Smartphone kostet 0 € Servergebühren und erfüllt strengsten DACH-Datenschutz sofort.",
          en: "On-device inference costs €0 in cloud tokens and satisfies strict European privacy requirements out of the box.",
          tr: "Telefonda yerel çıkarım (on-device inference) sıfır bulut maliyeti yaratır ve sıkı Avrupa gizlilik kurallarını anında karşılar.",
        },
      },
      {
        label: {
          de: "Offline-First-Synchronisation, Konfliktauflösung & Akku-/Speicher-Profiling",
          en: "Building offline-first sync engines, conflict resolution & battery/memory profiling",
          tr: "Çevrimdışı öncelikli senkronizasyon, çakışma çözümü ve pil/bellek profilleme",
        },
        zone: "augment",
        pct: 30,
        tools: ["SQLite / GRDB / Room", "CRDTs / Sync Queues", "Instruments / Perfetto"],
        move: {
          de: "Außendienst-, Bahn-, Klinik- und Baustellen-Apps müssen im Funkloch perfekt funktionieren – KI-Code scheitert hier oft.",
          en: "Field-service, rail, hospital, and construction apps must work flawlessly in dead zones — naive AI code fails here.",
          tr: "Saha servis, demiryolu, hastane ve şantiye uygulamaları şebeke çekmeyen yerlerde kusursuz çalışmalıdır; yüzeysel AI kodu burada çöker.",
        },
        selected: false,
      },
      {
        label: {
          de: "Bluetooth-LE-, NFC-, Smartcard- (eGK) & Industrie-/IoT-Hardware-Protokolle anbinden",
          en: "Integrating Bluetooth LE, NFC, smartcard (eGK) & industrial/IoT hardware protocols",
          tr: "Bluetooth LE, NFC, akıllı kart (eGK) ve endüstriyel/IoT donanım protokollerini bağlama",
        },
        zone: "moat",
        pct: 12,
        tools: ["CoreBluetooth", "Android BLE / NFC", "Matter / Thread"],
        move: {
          de: "Echte Hardware-Kopplung mit Wallboxen, Hörgeräten, Medizingeräten oder Fahrzeugen lässt sich im Simulator nicht fälschen.",
          en: "Debugging real firmware quirks on EV chargers, medical sensors, or smart locks cannot be faked in a simulator.",
          tr: "Araç şarj üniteleri, tıbbi sensörler veya akıllı kilitlerdeki gerçek donanım pürüzlerini çözmek simülatörde taklit edilemez.",
        },
      },
      {
        label: {
          de: "Kryptografische App-Sicherheit (Passkeys, Keychain/Keystore, Pinning) & BFSG-Compliance",
          en: "Hardening cryptographic app security (Passkeys, Keychain/Keystore) & EAA/BFSG compliance",
          tr: "Kriptografik uygulama güvenliği (Passkeys, Keychain/Keystore) ve BFSG erişilebilirlik uyumu",
        },
        zone: "moat",
        pct: 14,
        tools: ["Secure Enclave / StrongBox", "Passkeys / FIDO2", "VoiceOver / TalkBack"],
        move: {
          de: "Banking-, Gesundheits- und Mobility-Apps im DACH-Raum hängen an harter Gerätesicherheit und gesetzlicher Barrierefreiheit.",
          en: "DACH banking, health, and mobility apps hinge on hardware-backed security and legally enforced accessibility.",
          tr: "DACH bölgesindeki bankacılık, sağlık ve mobilite uygulamaları donanım destekli güvenliğe ve yasal erişilebilirlik uyumuna dayanır.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "KI-gestützte UI-Geschwindigkeit + Snapshot-Tests",
          en: "AI-Accelerated UI Delivery + Snapshot Gates",
          tr: "AI Destekli Arayüz Hızı + Ekran Görüntüsü Testleri",
        },
        hours: 6,
        impact: {
          de: "2.5x Feature-Speed",
          en: "2.5x Feature Speed",
          tr: "2.5x Özellik Hızı",
        },
        tools: ["SwiftUI / Compose / Flutter", "Paparazzi / Swift SnapshotTesting"],
        mission: {
          de: "Baue einen komplexen Screen in Hell-/Dunkelmodus und Dynamic Type inkl. automatisierter visueller Regressionstests.",
          en: "Ship a complex multi-state screen supporting dark mode and dynamic font scaling backed by automated snapshot tests.",
          tr: "Karanlık mod ve dinamik yazı boyutu destekleyen çok durumlu bir ekranı otomatik görsel regresyon testleriyle geliştir.",
        },
        artifact: {
          de: "Snapshot-getestetes Design-System-Modul",
          en: "Snapshot-Tested Mobile Design System Module",
          tr: "Görsel Test Korumalı Mobil Tasarım Sistemi Modülü",
        },
      },
      {
        phase: 1,
        title: {
          de: "BFSG-Mobile-Audit mit VoiceOver & TalkBack",
          en: "Mobile EAA / BFSG Audit with VoiceOver & TalkBack",
          tr: "VoiceOver & TalkBack ile Mobil BFSG Erişilebilirlik Denetimi",
        },
        hours: 5,
        impact: {
          de: "Rechtssicherer App-Store",
          en: "Compliant Store Releases",
          tr: "Yasal Uyumlu Mağaza Yayını",
        },
        tools: ["Accessibility Inspector", "TalkBack", "Dynamic Type"],
        mission: {
          de: "Behebe alle Screenreader-, Fokusreihenfolge- und 200-%-Textskalierungs-Fehler einer kaufkritischen App-Strecke.",
          en: "Fix every screen-reader label, focus order, and 200% font-scaling issue across a conversion-critical mobile flow.",
          tr: "Kritik bir mobil dönüşüm akışındaki tüm ekran okuyucu, odak sırası ve %200 metin büyütme hatalarını gider.",
        },
        artifact: {
          de: "Mobile Accessibility Audit & Fix-PR",
          en: "Mobile Accessibility Audit & Fix PR",
          tr: "Mobil Erişilebilirlik Denetimi & Düzeltme PR'ı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Offline-First Sync-Engine mit Konfliktlösung",
          en: "Offline-First Sync Engine with Conflict Resolution",
          tr: "Çakışma Çözümlü Çevrimdışı Senkronizasyon Motoru",
        },
        hours: 9,
        impact: {
          de: "Industrie- & Field-Tauglich",
          en: "Field-Grade Reliability",
          tr: "Saha Seviyesi Güvenilirlik",
        },
        tools: ["SQLite / Room / Drift", "Outbox Queue", "Retry Backoff"],
        mission: {
          de: "Implementiere eine lokale Outbox-Datenbank, die Änderungen im Flugmodus speichert und bei instabilem Netz idempotent synchronisiert.",
          en: "Implement a local outbox database that queues mutations in airplane mode and syncs idempotently over flaky networks.",
          tr: "Uçak modundaki değişiklikleri yerel kuyrukta tutan ve kararsız şebekede veri kaybı olmadan senkronize eden bir yapı kur.",
        },
        artifact: {
          de: "Offline-Sync Referenz-App inkl. Chaos-Netzwerktest",
          en: "Offline-Sync Reference App with Flaky-Network Test",
          tr: "Kararsız Ağ Testli Çevrimdışı Senkronizasyon Uygulaması",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "On-Device-KI & OS-Integration (App Intents)",
          en: "On-Device AI & OS Integration (App Intents)",
          tr: "Cihaz İçi AI & İşletim Sistemi Entegrasyonu (App Intents)",
        },
        hours: 8,
        impact: {
          de: "Null Cloud-Latenz",
          en: "Zero Cloud Latency",
          tr: "Sıfır Bulut Gecikmesi",
        },
        tools: ["Core ML / LiteRT", "OCR / Speech", "App Intents / Shortcuts"],
        mission: {
          de: "Baue ein komplett lokales Kamera-/Sprach-Feature (z. B. Beleg- oder Typenschild-Scan), das ohne Serverkontakt strukturiert extrahiert.",
          en: "Build a 100% local camera/voice feature (e.g., receipt or industrial nameplate scan) extracting structured data offline.",
          tr: "Sunucuya bağlanmadan kamera veya ses üzerinden yapılandırılmış veri çıkaran (ör. fiş veya cihaz etiketi okuma) tamamen yerel bir özellik geliştir.",
        },
        artifact: {
          de: "On-Device AI Prototyp inkl. Akku-/Latenz-Messung",
          en: "On-Device AI Prototype with Battery/Latency Profile",
          tr: "Pil ve Gecikme Ölçümlü Cihaz İçi AI Prototipi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "BLE / NFC Hardware-Kommunikation & Security-Hardening",
          en: "BLE / NFC Hardware Comms & Security Hardening",
          tr: "BLE / NFC Donanım İletişimi & Güvenlik Sıkılaştırma",
        },
        hours: 8,
        impact: {
          de: "DACH-Industrie-Moat",
          en: "DACH Hardware Moat",
          tr: "DACH Donanım Uzmanlık Kalesi",
        },
        tools: ["CoreBluetooth / Android BLE", "Passkeys", "Secure Enclave"],
        mission: {
          de: "Verbinde ein reales BLE-/NFC-Gerät zuverlässig inkl. Reconnect-State-Machine und hardwaregeschützter Schlüsselablage.",
          en: "Pair and stream telemetry from a real BLE/NFC peripheral with resilient reconnect states and hardware-backed key storage.",
          tr: "Gerçek bir BLE/NFC donanımını dayanıklı yeniden bağlanma durum makinesi ve donanım korumalı anahtar saklama ile entegre et.",
        },
        artifact: {
          de: "Hardware-Connected Mobile Architecture Spec",
          en: "Hardware-Connected Mobile Architecture Spec",
          tr: "Donanım Bağlantılı Mobil Mimari Spesifikasyonu",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "App-Modularisierung, Cold-Start-Tuning & Release-Train",
          en: "App Modularization, Cold-Start Tuning & Release Train",
          tr: "Uygulama Modülerleştirme, Hızlı Açılış & Yayın Treni",
        },
        hours: 6,
        impact: {
          de: "Staff Mobile Engineer",
          en: "Staff Mobile Engineer",
          tr: "Staff Mobil Mühendisi",
        },
        tools: ["SwiftPM / Gradle Modules", "Instruments / Perfetto", "Staged Rollouts"],
        mission: {
          de: "Senke Cold-Start-Zeit und Build-Dauer messbar durch saubere Feature-Module und richte Crash-gesteuerte Staged Rollouts ein.",
          en: "Cut cold-start latency and build times via clean feature modules backed by crash-gated staged store rollouts.",
          tr: "Temiz özellik modülleriyle ilk açılış ve derleme sürelerini düşür; çökme oranına duyarlı kademeli mağaza yayını kur.",
        },
        artifact: {
          de: "Mobile Performance & Release Architecture Case",
          en: "Mobile Performance & Release Architecture Case",
          tr: "Mobil Performans & Yayın Mimarisi Vaka Dosyası",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Connected-Product / IoT & Automotive Mobile Architect",
          en: "Connected-Product / IoT & Automotive Mobile Architect",
          tr: "Bağlantılı Ürünler / IoT & Otomotiv Mobil Mimarı",
        },
        overlap: 84,
        salaryDelta: "+16.000 € – 26.000 € / Jahr",
        riskDrop: "-36% Risiko",
        missing: ["BLE / Matter Protocols", "Hardware Security", "Offline Telemetry"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "Full-Stack AI Product Engineer (Mobile + Backend)",
          en: "Full-Stack AI Product Engineer (Mobile + Backend)",
          tr: "Full-Stack AI Ürün Mühendisi (Mobil + Backend)",
        },
        overlap: 79,
        salaryDelta: "+15.000 € – 25.000 € / Jahr",
        riskDrop: "-32% Risiko",
        missing: ["TypeScript/Python APIs", "On-Device + Cloud Routing", "Product Funnel Analytics"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "On-Device AI",
        level: "Chance",
        title: {
          de: "Systemeigene Smartphone-Modelle (Apple & Android) öffnen neue Datenschutz-Features ohne Cloud-Zwang",
          en: "Native OS foundation models on iOS & Android unlock zero-cloud privacy features",
          tr: "iOS ve Android yerleşik temel modelleri bulut gerektirmeyen gizlilik odaklı özelliklerin önünü açıyor",
        },
        summary: {
          de: "Gerade deutsche HealthTech-, Banking- und Industrie-Apps profitieren enorm von lokaler NPU-Verarbeitung.",
          en: "DACH HealthTech, banking, and industrial apps benefit massively from local NPU inference without server transfer.",
          tr: "DACH sağlık, bankacılık ve sanayi uygulamaları sunucuya veri göndermeyen yerel NPU çıkarımından büyük fayda sağlıyor.",
        },
        action: {
          de: "Teste ein lokales Zusammenfassungs- oder OCR-Modell direkt auf einem physischen Testgerät.",
          en: "Benchmark one local summarization or OCR model directly on a physical test phone.",
          tr: "Yerel bir özetleme veya OCR modelini doğrudan fiziksel bir test telefonunda çalıştırıp ölç.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Cross-Platform",
        level: "Hoch",
        title: {
          de: "Kotlin Multiplatform (KMP) & Flutter dominieren Business-Logik – Native bleibt König bei Hardware & OS-UI",
          en: "Kotlin Multiplatform & Flutter dominate shared logic while native wins on hardware & OS UI",
          tr: "Kotlin Multiplatform ve Flutter ortak iş mantığında öne çıkarken donanım ve sistem arayüzünde Native liderliğini koruyor",
        },
        summary: {
          de: "Hybride Entwickler, die geteilten Code UND native Swift/Kotlin-Brücken beherrschen, sind am flexibelsten einsetzbar.",
          en: "Engineers fluent in shared codebases AND native Swift/Kotlin platform channels command the broadest market.",
          tr: "Hem ortak kod tabanına hem yerel Swift/Kotlin platform köprülerine hâkim mühendisler en geniş iş pazarına ulaşıyor.",
        },
        action: {
          de: "Schreibe eine saubere Native-Bridge (MethodChannel / KMP-Interface) zu einer plattformspezifischen Sensor-API.",
          en: "Build one clean native bridge (MethodChannel or KMP interface) wrapping a platform-specific hardware API.",
          tr: "Platforma özgü bir donanım API'sini sarmalayan temiz bir yerel köprü (MethodChannel veya KMP arayüzü) geliştir.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "BFSG-Pflicht",
        level: "Kritisch",
        title: {
          de: "Abmahnungen und behördliche Prüfungen treffen erstmals auch schlecht zugängliche Verbraucher-Apps",
          en: "Legal notices and regulatory checks increasingly target inaccessible consumer mobile apps",
          tr: "Yasal ihtarlar ve resmi denetimler erişilebilir olmayan tüketici mobil uygulamalarını da hedef almaya başladı",
        },
        summary: {
          de: "Fehlende Screenreader-Labels und abgeschnittene Schriften bei Skalierung werden zum direkten Release-Blocker.",
          en: "Missing screen-reader labels and clipped layouts under font scaling are becoming hard release blockers.",
          tr: "Eksik ekran okuyucu etiketleri ve büyük yazı tipinde taşan arayüzler doğrudan yayın engelleyicisine dönüşüyor.",
        },
        action: {
          de: "Stelle die Systemschriftgröße deines Smartphones auf Maximum und klicke den Haupt-Flow deiner App durch.",
          en: "Set your phone's system font size to maximum today and walk through your app's primary flow.",
          tr: "Telefonunun sistem yazı boyutunu bugün en yükseğe getir ve uygulamanın ana akışını baştan sona dene.",
        },
      },
    ],
    faqs: [
      {
        question: "Sollte man 2026 eher Native (Swift/Kotlin) oder Flutter / Kotlin Multiplatform lernen?",
        answer: "Für schnelle Unternehmens-Apps sind Flutter und Kotlin Multiplatform im DACH-Mittelstand extrem beliebt. Wer jedoch zusätzlich native Kenntnisse in Swift oder Kotlin für Hardware-Schnittstellen (BLE, NFC), Security und OS-nahe On-Device-KI mitbringt, erreicht die höchsten Gehaltsbänder.",
      },
      {
        question: "Wie stark gefährdet KI-Codegenerierung Mobile-Entwickler?",
        answer: "Standard-Formulare und CRUD-Ansichten werden stark beschleunigt. Komplexe Offline-Synchronisation, Speicher-/Akku-Optimierung, Hardware-Kopplung und App-Store-Compliance bleiben dagegen anspruchsvolle Ingenieursarbeit.",
      },
      {
        question: "Was verdienen erfahrene Mobile App Developer im DACH-Raum?",
        answer: "Senior Mobile Engineers liegen in Deutschland meist zwischen 78.000 € und 102.000 €, besonders hoch in Automotive, MedTech, FinTech und Connected-Hardware-Unternehmen.",
      },
    ],
  }),

  buildCareerRole({
    slug: "ux-researcher",
    category: "business_design",
    badge: "Design & UX",
    title: {
      de: "UX Researcher & Product Discovery Specialist",
      en: "UX Researcher & Product Discovery Specialist",
      tr: "UX Araştırmacısı & Ürün Keşif (Product Discovery) Uzmanı",
    },
    summary: {
      de: "Interview-Transkription, Themen-Clustering und einfache Klick-Umfragen übernimmt KI in Sekunden. Weil Software-Teams durch KI aber 5x schneller am Markt vorbeibauen können, gewinnen Mixed-Methods-Discovery-Profis (SQL-Verhaltensdaten + echte B2B-Feldbeobachtung + Zahlungsbereitschaft) massiv an strategischem Gewicht.",
      en: "Interview transcription, affinity clustering, and basic usability surveys now run in seconds. Yet because AI lets teams ship unwanted features 5x faster, mixed-methods discovery specialists combining behavioral SQL data, field observation, and pricing validation become strategic anchors.",
      tr: "Görüşme deşifresi, tema gruplama ve basit kullanılabilirlik anketleri artık saniyeler sürüyor. Ancak AI, ekiplerin kimsenin istemediği özellikleri 5 kat hızlı üretmesine yol açabildiği için davranışsal veri (SQL), saha gözlemi ve ödeme istekliliği analizini birleştiren ürün keşif uzmanları stratejik ağırlık kazanıyor.",
    },
    salaryNow: "58.000 €",
    salaryAi: "80.000 €",
    uplift: "+38%",
    shiftBadge: {
      de: "Transkript → Mixed-Methods Discovery",
      en: "Transcripts → Mixed-Methods Discovery",
      tr: "Deşifreden Karma Yöntem Keşfe",
    },
    risk: 49,
    tasks: [
      {
        label: {
          de: "Nutzerinterviews transkribieren, verschlagworten & Zitat-Decks zusammenstellen",
          en: "Transcribing user interviews, tagging quotes & compiling highlight slide decks",
          tr: "Kullanıcı görüşmelerini metne dökme, etiketleme ve alıntı sunumları hazırlama",
        },
        zone: "automate",
        pct: 90,
        tools: ["Dovetail AI", "Whisper / Grain", "NotebookLM"],
        move: {
          de: "Verbringe null Stunden mit manuellem Tagging – prüfe die Original-Audio-Stellen nur für kritische Wendepunkte.",
          en: "Spend zero hours on manual tagging — verify raw audio clips only around critical behavioral turning points.",
          tr: "Manuel etiketlemeye sıfır saat harca; ham ses kayıtlarını yalnızca kritik davranışsal kırılma anları için doğrula.",
        },
      },
      {
        label: {
          de: "Standard-Fragebögen, Usability-Skripte & Wettbewerbs-Übersichten entwerfen",
          en: "Drafting standard survey questionnaires, usability scripts & competitor matrices",
          tr: "Standart anket formları, kullanılabilirlik senaryoları ve rakip matrisleri oluşturma",
        },
        zone: "automate",
        pct: 78,
        tools: ["Claude", "Maze AI", "Deep Research"],
        move: {
          de: "Lass Leitfaden-Rohfassungen generieren und schärfe gezielt gegen Suggestivfragen und Bestätigungsfehler.",
          en: "Auto-draft interview guides, then ruthlessly strip out leading questions and confirmation bias.",
          tr: "Görüşme rehberi taslağını otomatik üret; ardından yönlendirici soruları ve doğrulama yanlılığını titizlikle temizle.",
        },
      },
      {
        label: {
          de: "Qualitative Erkenntnisse mit quantitativen Produktdaten (SQL, PostHog, Kohorten) verbinden",
          en: "Triangulating qualitative insights with quantitative product telemetry (SQL, funnels, cohorts)",
          tr: "Nitel içgörüleri nicel ürün verileriyle (SQL, dönüşüm hunileri, kohortlar) birleştirme",
        },
        zone: "augment",
        pct: 34,
        tools: ["PostHog / Amplitude", "SQL", "A/B Experimentation"],
        move: {
          de: "„5 Nutzer sagten X“ überzeugt keinen Vorstand – „5 Nutzer zeigten Problem X, das 24 % Abbruch im Funnel verursacht“ sofort.",
          en: "'Five users said X' rarely moves executives — 'Problem X drives a 24% checkout drop-off worth €400k' wins instantly.",
          tr: "'Beş kullanıcı X dedi' yönetimi ikna etmez; 'X sorunu hunide %24 kayıpla 400 bin € zarara yol açıyor' anında karar aldırır.",
        },
      },
      {
        label: {
          de: "Vertrauens-, Fehler- & Mental-Model-Tests für KI-Copilots und Agenten durchführen",
          en: "Running trust, hallucination-recovery & mental-model studies for AI interfaces",
          tr: "AI arayüzleri için güven, hata telafisi ve zihinsel model araştırmaları yürütme",
        },
        zone: "augment",
        pct: 29,
        tools: ["Wizard-of-Oz Prototypes", "AI Trust Metrics", "Live Sandbox Tests"],
        move: {
          de: "Bei KI-Produkten entscheidet nicht Klickbarkeit, sondern ob Fachnutzer den KI-Vorschlägen im Ernstfall vertrauen und Fehler bemerken.",
          en: "In AI products, success hinges on calibrated user trust and error detection rather than button placement alone.",
          tr: "AI ürünlerinde başarı yalnız buton tasarımına değil, uzman kullanıcının AI önerilerine ne ölçüde güvendiğine ve hataları fark edebilmesine bağlıdır.",
        },
        selected: false,
      },
      {
        label: {
          de: "Vor-Ort-Kontextforschung in Kliniken, Werkshallen, Führerständen & Fachabteilungen",
          en: "Conducting contextual field inquiry inside hospitals, factory floors & B2B operations",
          tr: "Hastane, fabrika sahası ve B2B operasyonlarda yerinde bağlamsal gözlem yürütme",
        },
        zone: "moat",
        pct: 8,
        tools: ["Contextual Inquiry", "Shadowing", "Service Blueprints"],
        move: {
          de: "Synthetische KI-Personas wissen nicht, wie ein Chirurg mit Handschuhen oder ein Logistiker unter Zeitdruck Software bedient.",
          en: "Synthetic AI personas never reveal how a gloved surgeon or rushed plant operator actually worksarounds clunky software.",
          tr: "Sentetik AI personaları eldivenli bir cerrahın ya da zaman baskısı altındaki depo operatörünün yazılımla gerçekte nasıl boğuştuğunu asla gösteremez.",
        },
      },
      {
        label: {
          de: "Zahlungsbereitschaft, Pricing-Experimente & harte Kill-Entscheidungen vor dem Bau verantworten",
          en: "Owning willingness-to-pay research, pricing tests & pre-build kill decisions",
          tr: "Ödeme istekliliği araştırması, fiyatlandırma testleri ve geliştirme öncesi iptal kararlarını yönetme",
        },
        zone: "moat",
        pct: 12,
        tools: ["Van Westendorp / Conjoint", "Fake-Door Tests", "Opportunity Solution Trees"],
        move: {
          de: "Ein einziges gestopptes Fehl-Feature spart 3 Entwicklermonate – positioniere Discovery als Umsatz- und Renditeschutz.",
          en: "Killing one misguided feature saves three engineering months — position discovery as direct R&D capital protection.",
          tr: "Yanlış bir özelliği kodlanmadan durdurmak 3 aylık mühendislik maliyetini kurtarır; keşif sürecini doğrudan Ar-Ge sermayesi koruması olarak konumlandır.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "KI-gestütztes Research-Ops & Bias-freies Synthese-System",
          en: "AI-Assisted Research Ops & Bias-Safe Synthesis",
          tr: "AI Destekli Araştırma Operasyonu & Yanlılıksız Sentez",
        },
        hours: 5,
        impact: {
          de: "4x schnellere Auswertung",
          en: "4x Faster Synthesis",
          tr: "4x Hızlı Sentez",
        },
        tools: ["Dovetail / Marvin", "GDPR Anonymization", "Evidence Repo"],
        mission: {
          de: "Baue einen DSGVO-konformen Anonymisierungs- und Auswertungs-Workflow, der jedes KI-Cluster zwingend mit Original-Zeitstempeln belegt.",
          en: "Build a GDPR-safe anonymization and synthesis workflow where every AI theme links back to verbatim audio timestamps.",
          tr: "Her AI temasını birebir ses zaman damgalarıyla kanıtlayan GDPR uyumlu bir anonimleştirme ve sentez akışı kur.",
        },
        artifact: {
          de: "Revisionssicheres Insights-Repository-Template",
          en: "Evidence-Linked Research Repository Template",
          tr: "Kanıt Bağlantılı Araştırma Deposu Şablonu",
        },
      },
      {
        phase: 1,
        title: {
          de: "SQL & Produkt-Analytics für UX Researcher",
          en: "SQL & Product Funnel Analytics for Researchers",
          tr: "UX Araştırmacıları için SQL & Ürün Hunisi Analitiği",
        },
        hours: 8,
        impact: {
          de: "Quant + Qual Power",
          en: "Quant + Qual Fluency",
          tr: "Nicel + Nitel Güç Birliği",
        },
        tools: ["SQL", "PostHog / Mixpanel", "Cohort Retention"],
        mission: {
          de: "Ermittle eigenständig per SQL/Funnel-Analyse den größten Abbruchschritt und rekrutiere gezielt genau diese Abbrecher-Kohorte.",
          en: "Independently query product logs to isolate the steepest funnel drop-off and recruit directly from that churned cohort.",
          tr: "Ürün kayıtlarını bizzat sorgulayarak en keskin dönüşüm kaybını bul ve doğrudan o terk eden kohorttan katılımcı seç.",
        },
        artifact: {
          de: "Triangulierte Quant-Qual-Fallstudie",
          en: "Triangulated Quant-Qual Discovery Study",
          tr: "Nicel ve Nitel Doğrulamalı Keşif Vaka Çalışması",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Interaktives Prototyping für schnelle Experimente",
          en: "Interactive Code Prototypes for Rapid Validation",
          tr: "Hızlı Doğrulama için Etkileşimli Kod Prototipleri",
        },
        hours: 7,
        impact: {
          de: "Echtes Verhalten messen",
          en: "Test Real Behavior",
          tr: "Gerçek Davranışı Ölçme",
        },
        tools: ["v0 / Lovable / Cursor", "Wizard-of-Oz"],
        mission: {
          de: "Baue an einem Nachmittag einen klick- und datenfähigen Web-Prototyp, um echtes Nutzungsverhalten mit eigenen Kundendaten zu testen.",
          en: "Spin up a functional data-accepting web prototype in one afternoon so users test workflows with their own real inputs.",
          tr: "Kullanıcıların kendi gerçek verileriyle deneyebileceği çalışan bir web prototipini tek öğleden sonrada ayağa kaldır.",
        },
        artifact: {
          de: "Live Discovery-Prototyp & Verhaltensprotokoll",
          en: "Live Discovery Prototype & Behavioral Log",
          tr: "Canlı Keşif Prototipi & Davranış Gözlem Kaydı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "AI-UX-Evaluation: Vertrauen, Erklärbarkeit & Overreliance",
          en: "AI UX Evaluation: Trust Calibration & Overreliance",
          tr: "AI UX Değerlendirmesi: Güven Kalibrasyonu & Aşırı Güven",
        },
        hours: 7,
        impact: {
          de: "Gefragte KI-Nische",
          en: "Scarce AI UX Skill",
          tr: "Aranan AI UX Uzmanlığı",
        },
        tools: ["Hallucination Traps", "Confidence UI", "Task Accuracy"],
        mission: {
          de: "Teste ein KI-Assistenz-Interface mit absichtlich eingebauten Fehlern, um zu messen, welches UI-Design blinde Übernahme verhindert.",
          en: "Test an AI assistant interface seeded with subtle errors to measure which UI pattern prevents blind user acceptance.",
          tr: "Kasıtlı ince hatalar yerleştirilmiş bir AI asistan arayüzünü test ederek hangi tasarımın körü körüne kabulü önlediğini ölç.",
        },
        artifact: {
          de: "AI-Trust & Error-Recovery Benchmark",
          en: "AI Trust & Error-Recovery Benchmark",
          tr: "AI Güven & Hata Yakalama Kıyaslama Raporu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "Pricing-, Packaging- & Zahlungsbereitschafts-Studie",
          en: "Pricing, Packaging & Willingness-to-Pay Research",
          tr: "Fiyatlandırma, Paketleme & Ödeme İstekliliği Araştırması",
        },
        hours: 7,
        impact: {
          de: "Direkter Umsatz-Hebel",
          en: "Direct Revenue Impact",
          tr: "Doğrudan Gelir Kaldıracı",
        },
        tools: ["Van Westendorp", "MaxDiff Feature Value", "Monetization"],
        mission: {
          de: "Führe eine strukturierte Feature-Wert- und Preisstudie durch, die Core-Funktionen sauber von kostenpflichtigen Add-ons trennt.",
          en: "Run a structured MaxDiff and price-sensitivity study separating baseline table-stakes from high-margin add-ons.",
          tr: "Temel beklentileri yüksek marjlı ek paketlerden net biçimde ayıran yapılandırılmış bir MaxDiff ve fiyat duyarlılığı araştırması yürüt.",
        },
        artifact: {
          de: "Monetarisierungs- & Packaging-Empfehlung",
          en: "Monetization & Tier Packaging Memo",
          tr: "Gelir Modeli & Paketleme Öneri Raporu",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Continuous Discovery Governance & Executive ROI",
          en: "Continuous Discovery Governance & Executive ROI",
          tr: "Sürekli Keşif Yönetişimi & Üst Yönetim ROI Sunumu",
        },
        hours: 6,
        impact: {
          de: "Staff UXR / Product Lead",
          en: "Staff UXR / Discovery Lead",
          tr: "Staff UXR / Ürün Keşif Lideri",
        },
        tools: ["Opportunity Solution Trees", "R&D Waste Saved"],
        mission: {
          de: "Verankere wöchentliche Kundenkontakte für Produkt-Pods und beziffere eingesparte Entwicklungskosten verworfener Ideen in Euro.",
          en: "Institutionalize weekly customer touchpoints across product pods and quantify saved engineering spend from invalidated bets.",
          tr: "Ürün ekiplerinde haftalık müşteri temasını standartlaştır ve elenen fikirlerden kurtarılan mühendislik bütçesini Euro olarak belgele.",
        },
        artifact: {
          de: "Product Discovery Impact & Governance Playbook",
          en: "Product Discovery Impact & Governance Playbook",
          tr: "Ürün Keşif Etkisi & Yönetişim Rehberi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "AI Product Manager / Discovery Lead",
          en: "AI Product Manager / Discovery Lead",
          tr: "AI Ürün Yöneticisi / Keşif Lideri",
        },
        overlap: 82,
        salaryDelta: "+16.000 € – 28.000 € / Jahr",
        riskDrop: "-35% Risiko",
        missing: ["Backlog Trade-offs", "SQL Funnel Metrics", "AI Eval Criteria"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "Quantitative UX & Growth Experimentation Researcher",
          en: "Quantitative UX & Growth Experimentation Researcher",
          tr: "Kantitatif UX & Büyüme Deneyleri Araştırmacısı",
        },
        overlap: 78,
        salaryDelta: "+14.000 € – 24.000 € / Jahr",
        riskDrop: "-32% Risiko",
        missing: ["A/B Statistical Power", "SQL / Python", "Pricing Research"],
        timeframe: { de: "60–75 Tage", en: "60–75 Days", tr: "60–75 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Methoden-Warnung",
        level: "Kritisch",
        title: {
          de: "Synthetische KI-User versagen bei B2B-Nischenprodukten und verleiten Teams zu teuren Fehlschlüssen",
          en: "Synthetic AI personas fail on B2B edge cases and lure product teams into costly blind spots",
          tr: "Sentetik AI kullanıcıları B2B niş ürünlerde yanıltıcı sonuçlar vererek ekipleri pahalı hatalara sürüklüyor",
        },
        summary: {
          de: "Sprachmodelle kennen nur Durchschnittswissen aus dem Web – echte Domänenbrüche im DACH-Mittelstand zeigt nur Feldforschung.",
          en: "LLMs regurgitate web averages — real workflow friction inside DACH factories and clinics surfaces only in the field.",
          tr: "Dil modelleri yalnızca internetteki ortalamaları tekrarlar; DACH fabrikalarındaki ve kliniklerdeki gerçek iş akışı sürtünmelerini yalnız saha araştırması gösterir.",
        },
        action: {
          de: "Gegenprüfe 1 KI-generierte Persona-Annahme heute mit 3 echten Support-Tickets oder Kundenanrufen.",
          en: "Cross-check 1 AI-generated persona assumption today against 3 real support tickets or customer calls.",
          tr: "Bugün AI üretimi 1 persona varsayımını 3 gerçek destek talebi veya müşteri görüşmesiyle çapraz doğrula.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Rollenfusion",
        level: "Hoch",
        title: {
          de: "Isolierte Research-Abteilungen schrumpfen – Mixed-Methods-Discovery direkt im Produkt-Team wächst",
          en: "Isolated research ivory towers shrink while embedded mixed-methods discovery grows",
          tr: "İzole araştırma departmanları küçülürken ürün ekibine gömülü karma yöntem keşif rolleri büyüyor",
        },
        summary: {
          de: "Wochenlange 60-Seiten-PDF-Studien kommen zu spät für wöchentliche KI-Release-Zyklen.",
          en: "Sixty-page slide reports delivered four weeks late cannot keep pace with weekly AI release cycles.",
          tr: "Dört hafta gecikmeyle sunulan 60 sayfalık raporlar haftalık AI sürüm döngülerine yetişemiyor.",
        },
        action: {
          de: "Verkürze dein nächstes Research-Ergebnis auf 1 Entscheidungs-Seite plus 3 kurze Videoclips.",
          en: "Condense your next study readout into a 1-page decision memo backed by 3 thirty-second clips.",
          tr: "Bir sonraki araştırma çıktını 3 adet otuz saniyelik kanıt videosuyla desteklenen tek sayfalık karar notuna indir.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "AI UX",
        level: "Chance",
        title: {
          de: "Kalibrierung von Nutzervertrauen in KI-Agenten wird zum neuen Top-Spezialgebiet",
          en: "Calibrating user trust in autonomous AI features emerges as a high-paid specialty",
          tr: "Otonom AI özelliklerinde kullanıcı güvenini kalibre etmek yüksek ücretli yeni bir uzmanlık alanına dönüşüyor",
        },
        summary: {
          de: "Zu wenig Vertrauen tötet Adoption, blindes Vertrauen erzeugt Haftungsschäden – UX Research misst genau diese Schwelle.",
          en: "Under-trust kills adoption while over-trust triggers liability — UX researchers measure and tune that exact boundary.",
          tr: "Az güven benimsenmeyi öldürür, kör güven ise hukuki sorumluluk doğurur; UX araştırması tam bu sınırı ölçüp ayarlar.",
        },
        action: {
          de: "Beobachte 3 Nutzer live dabei, wie sie eine ungenaue KI-Antwort überprüfen oder übersehen.",
          en: "Watch 3 users live as they inspect — or miss — a subtly inaccurate AI output.",
          tr: "3 kullanıcıyı hafif hatalı bir AI çıktısını incelerken veya gözden kaçırırken canlı gözlemle.",
        },
      },
    ],
    faqs: [
      {
        question: "Werden UX Researcher durch synthetische KI-Nutzer ersetzt?",
        answer: "Nein, für echte Produktentscheidungen sind synthetische Nutzer gefährlich ungenau, besonders im B2B-, Medizin- und Industrieumfeld. KI ersetzt jedoch die Fleißarbeit (Transkription, Zusammenfassung), sodass UX Researcher stärker quantitativ (SQL/Analytics) und kommerziell (Pricing, Discovery) arbeiten müssen.",
      },
      {
        question: "Welche Zusatzkompetenz steigert das Gehalt im UX Research am stärksten?",
        answer: "Die Kombination aus qualitativer Feldforschung und quantitativer Datenanalyse (SQL, Funnel-Metriken, A/B-Tests) sowie Pricing- und Zahlungsbereitschafts-Methoden.",
      },
      {
        question: "Was verdienen UX Researcher & Product Discovery Specialists im DACH-Raum?",
        answer: "Einsteiger liegen oft bei 48.000 € bis 56.000 €, während Mixed-Methods Senior UX Researcher und Product Discovery Leads in Deutschland 75.000 € bis 95.000 € erreichen.",
      },
    ],
  }),

  buildCareerRole({
    slug: "wirtschaftsinformatiker",
    category: "tech",
    badge: "Tech × BWL",
    title: {
      de: "Wirtschaftsinformatiker (IT-Business-Architektur)",
      en: "Business Information Systems Architect (Wirtschaftsinformatik)",
      tr: "Yönetim Bilişim Sistemleri & BT İş Mimarı (Wirtschaftsinformatik)",
    },
    summary: {
      de: "Klassische Anforderungs-Übersetzer, die nur Lastenhefte zwischen Fachbereich und Entwicklern hin- und hertragen, werden wegrationalisiert. Enormen Marktwert haben Wirtschaftsinformatiker, die Prozess-Mining, Enterprise-Architektur (ERP/Cloud/API), KI-Business-Cases und Regulatorik hands-on verbinden.",
      en: "Pure requirement translators shuttling Word specs between business units and devs are fading fast. Huge market value goes to business-IT architects uniting process mining, ERP/cloud API architecture, AI ROI math, and European compliance.",
      tr: "İş birimleri ile yazılımcılar arasında yalnızca Word dokümanı taşıyan klasik gereksinim çevirmenleri hızla eriyor. Süreç madenciliği, ERP/bulut API mimarisi, AI yatırım getirisi hesabı ve regülasyon uyumunu bizzat kurgulayan BT iş mimarları ise zirve değer kazanıyor.",
    },
    salaryNow: "68.000 €",
    salaryAi: "95.000 €",
    uplift: "+40%",
    shiftBadge: {
      de: "Lastenheft → Enterprise AI Builder",
      en: "Spec Writer → Enterprise Builder",
      tr: "Şartnameden Kurumsal Mimariye",
    },
    risk: 36,
    tasks: [
      {
        label: {
          de: "Lastenhefte, Pflichtenhefte & manuelle BPMN-Ist-Aufnahmen abtippen",
          en: "Typing up lengthy functional specs & drawing manual as-is BPMN charts",
          tr: "Uzun fonksiyonel şartnameler yazma ve mevcut süreçleri elle BPMN olarak çizme",
        },
        zone: "automate",
        pct: 84,
        tools: ["Celonis / Signavio", "Claude Code", "Transcript-to-BPMN"],
        move: {
          de: "Ziehe reale Ist-Prozesse per Process Mining direkt aus ERP-Event-Logs statt aus subjektiven Interview-Runden.",
          en: "Extract real as-is workflows directly from ERP event logs via process mining instead of subjective workshops.",
          tr: "Mevcut iş akışlarını öznel toplantılar yerine süreç madenciliğiyle doğrudan ERP olay kayıtlarından çıkar.",
        },
      },
      {
        label: {
          de: "Standard-Softwarevergleiche, Nutzwertanalysen & Lizenz-Übersichten pflegen",
          en: "Maintaining standard vendor matrices, scoring sheets & license inventories",
          tr: "Standart yazılım karşılaştırma tabloları, fayda puanlamaları ve lisans listeleri tutma",
        },
        zone: "automate",
        pct: 76,
        tools: ["Deep Research", "SaaS Management Tools", "Python"],
        move: {
          de: "Beschleunige Markt-Screenings per KI und teste die Top-2-Kandidaten sofort per echtem API-/Daten-Proof-of-Concept.",
          en: "Speed up vendor screening with AI, then validate the top 2 contenders immediately via a real API/data PoC.",
          tr: "Pazar taramasını AI ile hızlandır; ardından ilk 2 adayı gerçek API ve veri PoC'siyle bizzat test et.",
        },
      },
      {
        label: {
          de: "Domänenmodelle, API-Schnittstellen & Datenflüsse zwischen ERP, CRM & KI schneiden",
          en: "Designing domain boundaries, API contracts & data flows across ERP, CRM & AI",
          tr: "ERP, CRM ve AI sistemleri arasında alan sınırlarını (DDD), API sözleşmelerini ve veri akışlarını tasarlama",
        },
        zone: "augment",
        pct: 31,
        tools: ["Domain-Driven Design", "OpenAPI / AsyncAPI", "LeanIX"],
        move: {
          de: "Wer sowohl Bilanz-/Auftragslogik als auch JSON-Payloads und Event-Bus-Architektur versteht, verhindert Millionen-Fehlprojekte.",
          en: "Fluency in both accounting/order logic and JSON payloads/event buses prevents multi-million-euro integration failures.",
          tr: "Hem muhasebe/sipariş mantığını hem JSON şemalarını ve olay tabanlı mimariyi anlayanlar milyonluk entegrasyon kazalarını önler.",
        },
      },
      {
        label: {
          de: "Funktionierende Automatisierungs- & KI-Agent-Prototypen mit echten Prozesskosten rechnen",
          en: "Building working automation/agent prototypes backed by hard process-cost ROI",
          tr: "Gerçek süreç maliyeti ve ROI hesabına dayalı çalışan otomasyon ve AI ajan prototipleri kurma",
        },
        zone: "augment",
        pct: 28,
        tools: ["n8n / Make Enterprise", "Python / SQL", "Process Costing"],
        move: {
          de: "Baue in 3 Tagen einen sicheren Workflow-Prototyp und lege dem CFO die exakte Amortisationsdauer in Monaten vor.",
          en: "Ship a secure workflow prototype in 3 days paired with an exact payback-period calculation for the CFO.",
          tr: "3 günde güvenli bir iş akışı prototipi çıkar ve CFO'ya ay bazında net geri ödeme süresi hesabını sun.",
        },
        selected: false,
      },
      {
        label: {
          de: "Schatten-IT ablösen & Bebauungsplan-Zielarchitektur über Konzerneinheiten verhandeln",
          en: "Retiring shadow IT & negotiating target enterprise architectures across business units",
          tr: "Gölge BT'yi tasfiye etme ve iş birimleri arasında hedef kurumsal mimariyi müzakere etme",
        },
        zone: "moat",
        pct: 11,
        tools: ["Enterprise Architecture", "TCO / Consolidation", "Change Governance"],
        move: {
          de: "Historisch gewachsene Excel- und Altsystem-Inseln im Mittelstand abzulösen erfordert politisches Geschick und Prozesshärte.",
          en: "Decommissioning entrenched legacy silos across mid-market plants demands political tact and deep operational rigor.",
          tr: "Köklü KOBİ tesislerindeki kemikleşmiş eski sistem adacıklarını kaldırmak politik ustalık ve operasyonel disiplin gerektirir.",
        },
      },
      {
        label: {
          de: "GoBD-, DSGVO-, NIS-2- & EU-AI-Act-Anforderungen direkt in IT-Prozesse übersetzen",
          en: "Translating GoBD, GDPR, NIS-2 & EU AI Act rules directly into auditable IT controls",
          tr: "GoBD, GDPR, NIS-2 ve EU AI Act kurallarını doğrudan denetlenebilir BT kontrollerine dönüştürme",
        },
        zone: "moat",
        pct: 10,
        tools: ["GoBD Verfahrensdoku", "ISAE 3402 / ISO 27001", "Audit Trails"],
        move: {
          de: "Wirtschaftsprüfer, IT-Security und Fachabteilung sprechen drei verschiedene Sprachen – du bist die verbindende Instanz.",
          en: "Financial auditors, InfoSec, and commercial leads speak three different languages — you are the Rosetta Stone.",
          tr: "Bağımsız denetçiler, bilgi güvenliği ve ticari birimler üç farklı dil konuşur; aradaki birleştirici köprü sensin.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Event-Log-Analyse & Process Mining mit SQL/Python",
          en: "Event-Log Analysis & Process Mining with SQL/Python",
          tr: "SQL/Python ile Olay Kaydı Analizi & Süreç Madenciliği",
        },
        hours: 7,
        impact: {
          de: "Fakten statt Meinungen",
          en: "Facts Over Opinions",
          tr: "Yorum Yerine Somut Veri",
        },
        tools: ["SQL", "DuckDB / PM4Py", "Order-to-Cash Logs"],
        mission: {
          de: "Werte ein Order-to-Cash- oder Purchase-to-Pay-Log aus und beziffere Nacharbeitsquote, Liegezeiten und Prozessvarianten.",
          en: "Analyze an Order-to-Cash or Purchase-to-Pay event log to quantify rework rates, idle bottlenecks, and rogue variants.",
          tr: "Bir Siparişten Tahsilata (O2C) olay kaydını analiz ederek yeniden işleme oranlarını, bekleme darboğazlarını ve sapmaları ölç.",
        },
        artifact: {
          de: "Datengetriebener Prozess-Engpass-Report",
          en: "Data-Driven Process Bottleneck Report",
          tr: "Veri Odaklı Süreç Darboğaz Raporu",
        },
      },
      {
        phase: 1,
        title: {
          de: "API-Verträge & Domain-Driven Systemschnitt",
          en: "API Contracts & Domain-Driven System Boundaries",
          tr: "API Sözleşmeleri & Alan Odaklı (DDD) Sistem Sınırları",
        },
        hours: 6,
        impact: {
          de: "Saubere Integrationen",
          en: "Clean Integrations",
          tr: "Temiz Sistem Entegrasyonu",
        },
        tools: ["OpenAPI 3.1", "Context Mapping", "Webhooks"],
        mission: {
          de: "Ersetze ein schwammiges Word-Anforderungsdokument durch ein präzises Context-Map-Diagramm und eine getestete OpenAPI-Spezifikation.",
          en: "Replace a vague Word spec with a crisp bounded-context map and a schema-validated OpenAPI specification.",
          tr: "Muğlak bir Word şartnamesini net bir bağlam haritası (Context Map) ve doğrulanmış OpenAPI spesifikasyonuyla değiştir.",
        },
        artifact: {
          de: "Bounded-Context-Map & OpenAPI-Contract",
          en: "Bounded-Context Map & OpenAPI Contract",
          tr: "Bağlam Haritası & OpenAPI Sözleşmesi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "End-to-End KI-Prozessautomatisierung mit Guardrails",
          en: "End-to-End AI Workflow Automation with Guardrails",
          tr: "Koruma Sınırlı Uçtan Uca AI Süreç Otomasyonu",
        },
        hours: 8,
        impact: {
          de: "Schneller Mittelstands-ROI",
          en: "Fast Mid-Market ROI",
          tr: "KOBİ'lerde Hızlı Yatırım Getirisi",
        },
        tools: ["n8n / Power Automate", "Structured LLM Output", "ERP API"],
        mission: {
          de: "Baue einen automatisierten Eingangsrechnungs- oder Reklamations-Triage-Flow inkl. Konfidenz-Schwelle und Sachbearbeiter-Freigabe.",
          en: "Build an automated invoice or claims triage pipeline featuring confidence thresholds and human exception review.",
          tr: "Güven skoru eşiği ve uzman onay ekranı içeren otomatik bir gelen fatura veya şikayet sınıflandırma hattı kur.",
        },
        artifact: {
          de: "Lauffähiger KI-Prozesspilot inkl. Fehler-Routing",
          en: "Working AI Process Pilot with Exception Routing",
          tr: "İstisna Yönlendirmeli Çalışan AI Süreç Pilotu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "IT-FinOps, Make-or-Buy & 3-Jahres-Business-Case",
          en: "IT FinOps, Make-or-Buy & 3-Year TCO Modeling",
          tr: "BT FinOps, Make-or-Buy & 3 Yıllık TCO Modellemesi",
        },
        hours: 6,
        impact: {
          de: "CFO-Überzeugungskraft",
          en: "CFO Buy-In",
          tr: "CFO İkna Gücü",
        },
        tools: ["TCO / NPV", "License Optimization", "Token + Ops Cost"],
        mission: {
          de: "Vergleiche SaaS-Kauf, Low-Code und Eigenentwicklung über 36 Monate inkl. Integrations-, Wartungs-, Lizenz- und Wechselkosten.",
          en: "Model SaaS buy vs. low-code vs. custom build over 36 months including integration, maintenance, and switching costs.",
          tr: "SaaS satın alma, low-code ve özel geliştirmeyi entegrasyon, bakım ve çıkış maliyetleriyle 36 aylık ufukta karşılaştır.",
        },
        artifact: {
          de: "Belastbares Make-or-Buy-Entscheidungsmodell",
          en: "Auditable Make-or-Buy Financial Model",
          tr: "Denetlenebilir Make-or-Buy Finansal Modeli",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "Revisionssichere GoBD- & EU-AI-Act-Architektur",
          en: "Audit-Proof GoBD & EU AI Act Process Controls",
          tr: "Denetime Hazır GoBD & EU AI Act Süreç Kontrolleri",
        },
        hours: 6,
        impact: {
          de: "Prüfungssicher",
          en: "Audit-Proof",
          tr: "Tam Denetim Güvencesi",
        },
        tools: ["GoBD-Kontrollmatrix", "Immutable Audit Logs", "DSFA"],
        mission: {
          de: "Dokumentiere ein automatisiertes Buchungs- oder Entscheidungssystem so, dass Wirtschaftsprüfer Nachvollziehbarkeit und Unveränderbarkeit sofort abnehmen.",
          en: "Design control logs and traceability docs for an automated workflow so external financial auditors sign off cleanly.",
          tr: "Otomatik bir iş akışı için dış denetçilerin izlenebilirlik ve değiştirilemezlik açısından anında onaylayacağı kontrol yapısı tasarla.",
        },
        artifact: {
          de: "IT-Compliance- & Kontroll-Blueprint",
          en: "IT Compliance & Audit Control Blueprint",
          tr: "BT Uyum & Denetim Kontrol Taslağı",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Enterprise Bebauungsplan & KI-Transformations-Roadmap",
          en: "Enterprise Target Architecture & AI Transformation Plan",
          tr: "Kurumsal Hedef Mimari & AI Dönüşüm Yol Haritası",
        },
        hours: 7,
        impact: {
          de: "Enterprise Architect / CIO-Track",
          en: "Enterprise Architect / CIO Track",
          tr: "Kurumsal Mimar / CIO Yolu",
        },
        tools: ["Capability Mapping", "Legacy Strangler Pattern"],
        mission: {
          de: "Entwirf einen 12-Monats-Migrationspfad zur Ablösung zweier Altsysteme ohne Betriebsunterbrechung inkl. Euro-Nutzen pro Quartal.",
          en: "Draft a 12-month strangler migration retiring two legacy systems with zero business disruption and quarterly Euro milestones.",
          tr: "İki eski sistemi iş kesintisi yaratmadan devreden çıkaran, çeyreklik Euro kazanımlı 12 aylık dönüşüm planı hazırla.",
        },
        artifact: {
          de: "Zielarchitektur- & Transformations-Dossier",
          en: "Target Architecture & Transformation Dossier",
          tr: "Hedef Mimari & Dönüşüm Dosyası",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Enterprise & Business AI Architect",
          en: "Enterprise & Business AI Architect",
          tr: "Kurumsal & İş Yapay Zekâsı Mimarı",
        },
        overlap: 87,
        salaryDelta: "+18.000 € – 30.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["API & Event Architecture", "AI Governance", "Process Mining"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "AI Product Manager (B2B / ERP / FinTech)",
          en: "AI Product Manager (B2B / ERP / FinTech)",
          tr: "AI Ürün Yöneticisi (B2B / ERP / FinTech)",
        },
        overlap: 83,
        salaryDelta: "+15.000 € – 26.000 € / Jahr",
        riskDrop: "-34% Risiko",
        missing: ["Continuous Discovery", "Eval KPIs", "Value-Based Pricing"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "DACH-Stärke",
        level: "Chance",
        title: {
          de: "Wirtschaftsinformatiker mit echter Code-/API-Praxis sind die gefragtesten KI-Integratoren im Mittelstand",
          en: "Wirtschaftsinformatik grads with hands-on API/data fluency lead mid-market AI adoption",
          tr: "Uygulamalı API ve veri pratiği olan Yönetim Bilişim uzmanları KOBİ'lerin en çok aradığı AI entegratörleri oluyor",
        },
        summary: {
          de: "Reine Entwickler kennen oft die Bilanz- und Einkaufsprozesse nicht; reine BWLer scheitern an Schnittstellen und Datenqualität.",
          en: "Pure devs often miss accounting and procurement nuances, while pure MBAs stall on APIs and messy schemas.",
          tr: "Salt yazılımcılar muhasebe ve satınalma inceliklerini kaçırırken, salt işletmeciler API ve kirli şemalarda tıkanıyor.",
        },
        action: {
          de: "Verbinde in einer lokalen Demo eine ERP-/Buchhaltungs-Tabelle per API mit einem strukturierten Prüf-Skript.",
          en: "Wire a sample ERP/ledger table to a structured validation script via API in a local sandbox.",
          tr: "Örnek bir ERP/muhasebe tablosunu yerel ortamda API üzerinden yapılandırılmış bir doğrulama betiğine bağla.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Rollenrisiko",
        level: "Kritisch",
        title: {
          de: "Klassische Business-Analysten ohne SQL- und Prototyping-Skills geraten zwischen KI und Engineers unter die Räder",
          en: "Classic slide-only business analysts get squeezed out between AI tools and product engineers",
          tr: "SQL ve prototipleme becerisi olmayan klasik iş analistleri AI araçları ile mühendisler arasında sıkışıyor",
        },
        summary: {
          de: "Anforderungsdokumente in Prosa schreibt heute jedes LLM – gefragt sind ausführbare Spezifikationen und Datenbeweise.",
          en: "LLMs draft prose user stories effortlessly — teams now expect executable specs and hard data proof.",
          tr: "Düz metin kullanıcı hikayelerini artık her LLM yazıyor; ekipler çalıştırılabilir spesifikasyonlar ve veri kanıtı bekliyor.",
        },
        action: {
          de: "Liefere zu deiner nächsten Fachanforderung direkt eine SQL-Datenstichprobe und ein JSON-Schema mit.",
          en: "Attach a real SQL data sample and explicit JSON schema to your very next business requirement.",
          tr: "Bir sonraki iş gereksinimine doğrudan gerçek bir SQL veri örneği ve net JSON şeması ekle.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "SaaS-Konsolidierung",
        level: "Hoch",
        title: {
          de: "CIOs streichen Wildwuchs aus 80+ Einzellizenzen zugunsten integrierter Kernplattformen",
          en: "CIOs slash sprawl of 80+ point SaaS tools in favor of integrated core platforms",
          tr: "CIO'lar 80'i aşkın dağınık SaaS lisansını budayıp entegre çekirdek platformlara yöneliyor",
        },
        summary: {
          de: "Bebauungsplan-Aufräumer, die Lizenzkosten senken und Datenflüsse vereinfachen, finanzieren ihr Jahresgehalt im ersten Quartal.",
          en: "Architects who retire redundant SaaS tools and unify data flows pay back their own salary in Q1.",
          tr: "Gereksiz SaaS araçlarını kapatıp veri akışlarını birleştiren mimarlar yıllık maaşlarını ilk çeyrekte amorti ediyor.",
        },
        action: {
          de: "Liste 5 überlappende Abteilungs-Tools auf und schätze deren jährliche Lizenz- und Schnittstellenkosten.",
          en: "List 5 overlapping departmental tools and estimate their combined annual license and integration cost.",
          tr: "Birbiriyle çakışan 5 departman aracını listele ve yıllık toplam lisans ile entegrasyon maliyetini hesapla.",
        },
      },
    ],
    faqs: [
      {
        question: "Ist Wirtschaftsinformatik im KI-Zeitalter noch zukunftssicher?",
        answer: "Ja, es zählt im DACH-Raum zu den stärksten Profilen überhaupt – allerdings nur, wenn man technisch hands-on bleibt (SQL, Python, APIs, Datenmodelle, Cloud/ERP) statt ausschließlich PowerPoint-Konzepte und Lastenhefte zu verwalten.",
      },
      {
        question: "Welche Karrierepfade zahlen für Wirtschaftsinformatiker am besten?",
        answer: "Enterprise Architecture, SAP S/4HANA & BTP Architektur, AI Process & Platform Engineering sowie Technical Product Management.",
      },
      {
        question: "Was verdienen Wirtschaftsinformatiker im DACH-Raum 2026?",
        answer: "Berufseinsteiger starten meist bei 56.000 € bis 66.000 €. Mit 4–7 Jahren Praxis in Architektur, ERP oder Applied AI liegen die Gehälter in Deutschland typischerweise zwischen 85.000 € und 115.000 €.",
      },
    ],
  }),

  buildCareerRole({
    slug: "elektrotechnik-ingenieur",
    category: "engineering",
    badge: "Elektrotechnik",
    title: {
      de: "Elektrotechnik-Ingenieur (Automatisierung & Leistungselektronik)",
      en: "Electrical Engineer (Power Electronics & Automation)",
      tr: "Elektrik-Elektronik Mühendisi (Otomasyon & Güç Elektroniği)",
    },
    summary: {
      de: "Stücklisten-Abgleiche, Standard-Klemmenpläne und Datenblatt-Recherchen beschleunigt KI deutlich. Gleichzeitig machen Elektrifizierung, SiC/GaN-Leistungselektronik, EMV-Physik, Funktionale Sicherheit und VDE-Prüffeld-Abnahmen Elektrotechnik-Ingenieure zu einer der knappsten und KI-sichersten Berufsgruppen Europas.",
      en: "BOM cross-checks, standard terminal plans, and datasheet lookups speed up with AI. Meanwhile, electrification, SiC/GaN power electronics, EMC physics, functional safety, and VDE lab sign-offs keep electrical engineers among Europe's scarcest, most AI-resilient talent.",
      tr: "Malzeme listesi (BOM) kontrolleri, standart klemens planları ve datasheet taramaları AI ile hızlanıyor. Buna karşın elektrifikasyon, SiC/GaN güç elektroniği, EMC/EMI fiziği, fonksiyonel güvenlik ve VDE laboratuvar kabulleri elektrik-elektronik mühendislerini Avrupa'nın en kıt ve AI'a en dayanıklı mesleklerinden biri yapıyor.",
    },
    salaryNow: "68.000 €",
    salaryAi: "92.000 €",
    uplift: "+35%",
    shiftBadge: {
      de: "Physik, SiC/GaN & VDE-Moat",
      en: "Physics, SiC/GaN & VDE Moat",
      tr: "Fizik, SiC/GaN & VDE Kalesi",
    },
    risk: 21,
    tasks: [
      {
        label: {
          de: "Bauteil-Datenblätter vergleichen, Abkündigungen (Obsoleszenz) prüfen & BOM-Listen pflegen",
          en: "Comparing component datasheets, tracking obsolescence & maintaining BOM tables",
          tr: "Komponent veri sayfalarını (datasheet) karşılaştırma, üretimden kalkma riskini izleme ve BOM listelerini güncelleme",
        },
        zone: "automate",
        pct: 78,
        tools: ["Octopart / SiliconExpert AI", "Python Scripts", "LLM Datasheet Parsers"],
        move: {
          de: "Lass Pin-out- und Second-Source-Tabellen per KI vorfiltern, aber prüfe Grenzwerte und Derating-Kurven immer selbst.",
          en: "Pre-screen pinouts and second-source candidates with AI, then verify thermal derating curves yourself.",
          tr: "Pin yapılarını ve alternatif tedarik adaylarını AI ile ön elemeden geçir; ancak ısıl kayıp (derating) eğrilerini daima kendin doğrula.",
        },
      },
      {
        label: {
          de: "Wiederkehrende EPLAN-Makros, Kabellisten & Prüfprotokoll-Vorlagen generieren",
          en: "Generating recurring EPLAN macros, cable schedules & test-report templates",
          tr: "Tekrarlayan EPLAN makroları, kablo listeleri ve test protokol şablonları üretme",
        },
        zone: "automate",
        pct: 72,
        tools: ["EPLAN Cogineer / eBuild", "Rule-Based ECAD"],
        move: {
          de: "Automatisiere Varianten-Schaltpläne konsequent über Regelbaukästen statt manueller Kopierfehler.",
          en: "Automate variant schematics via rule-driven configurators to eliminate manual copy-paste wiring bugs.",
          tr: "Manuel kopyalama hatalarını bitirmek için varyant devre şemalarını kural tabanlı yapılandırıcılarla otomatikleştir.",
        },
      },
      {
        label: {
          de: "SiC/GaN-Leistungselektronik, Thermik & High-Speed-PCB-Layouts per Simulation optimieren",
          en: "Optimizing SiC/GaN power stages, thermal paths & high-speed PCB layouts via simulation",
          tr: "SiC/GaN güç katlarını, ısıl dağılımı ve yüksek hızlı PCB tasarımlarını simülasyonla optimize etme",
        },
        zone: "augment",
        pct: 31,
        tools: ["LTspice / PLECS", "Altium / KiCad", "ANSYS Icepak / Maxwell"],
        move: {
          de: "Hohe Schaltfrequenzen bei SiC/GaN verzeihen keine parasitären Induktivitäten – kombiniere Feldsimulation mit Layout-Erfahrung.",
          en: "Fast SiC/GaN switching edges punish parasitic inductance ruthlessly — fuse EM simulation with layout craft.",
          tr: "Yüksek hızlı SiC/GaN anahtarlama parazitik endüktansı affetmez; elektromanyetik simülasyonu tasarım tecrübesiyle birleştir.",
        },
      },
      {
        label: {
          de: "Embedded-Regelalgorithmen (FOC, Umrichter, BMS) modellbasiert entwickeln & per HIL testen",
          en: "Developing embedded control loops (FOC, inverters, BMS) via model-based design & HIL",
          tr: "Gömülü kontrol algoritmalarını (FOC, evirici, BMS) model tabanlı geliştirme ve HIL ile test etme",
        },
        zone: "augment",
        pct: 34,
        tools: ["MATLAB / Simulink", "C / Rust Embedded", "dSPACE / Typhoon HIL"],
        move: {
          de: "Nutze automatische Code-Generierung und Python-Testautomatisierung, um hunderte Fehlerfälle am HIL-Prüfstand über Nacht abzufahren.",
          en: "Use automated test harnesses to run hundreds of grid-fault and short-circuit cases overnight on HIL rigs.",
          tr: "HIL test düzeneklerinde yüzlerce şebeke arızası ve kısa devre senaryosunu gece boyunca otomatik koşturacak test altyapıları kur.",
        },
        selected: false,
      },
      {
        label: {
          de: "EMV-/ESD-Laborprüfungen, Fehlersuche am Oszilloskop & Hardware-Bring-up verantworten",
          en: "Leading EMC/ESD chamber debugging, oscilloscope root-cause analysis & board bring-up",
          tr: "EMC/ESD laboratuvar testlerini, osiloskopta kök neden analizini ve ilk kart devreye almayı (bring-up) yönetme",
        },
        zone: "moat",
        pct: 7,
        tools: ["Spectrum Analyzer", "Mixed-Signal Oscilloscope", "CISPR / EN 61000"],
        move: {
          de: "Warum eine Baugruppe bei 142 MHz in der EMV-Kammer durchfällt, löst nur physikalisches Mess- und Masseflächen-Verständnis.",
          en: "Solving why a prototype fails radiated emissions at 142 MHz inside an anechoic chamber is pure physical craft.",
          tr: "Bir prototipin yankısız odada 142 MHz'de neden ışıma sınırını aştığını çözmek saf fizik ve topraklama ustalığıdır.",
        },
      },
      {
        label: {
          de: "Funktionale Sicherheit (IEC 61508 / ISO 13849), Hochvolt- & VDE-Konformität rechtsverbindlich abnehmen",
          en: "Signing off functional safety (IEC 61508 / ISO 13849), HV safety & VDE/CE compliance",
          tr: "Fonksiyonel güvenlik (IEC 61508 / ISO 13849), yüksek gerilim güvenliği ve VDE/CE uyumluluğunu onaylama",
        },
        zone: "moat",
        pct: 6,
        tools: ["SISTEMA / FMEDA", "DIN VDE 0100 / 0113", "Isolationskoordination"],
        move: {
          de: "Luft- und Kriechstrecken, Personenschutz und SIL/PL-Nachweise unterliegen strenger Haftung – hier unterschreibt kein Algorithmus.",
          en: "Creepage/clearance distances, shock protection, and SIL/PL safety cases carry strict legal liability.",
          tr: "Yüzeysel kaçak mesafeleri, elektrik çarpması koruması ve SIL/PL güvenlik dosyaları doğrudan yasal sorumluluk taşır.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Python-Messdaten- & Prüfstands-Automatisierung",
          en: "Python Test-Bench & Instrument Automation",
          tr: "Python ile Ölçüm Cihazı & Test Düzeneği Otomasyonu",
        },
        hours: 7,
        impact: {
          de: "10x schnellere Messreihen",
          en: "10x Faster Lab Sweeps",
          tr: "10x Hızlı Laboratuvar Ölçümü",
        },
        tools: ["PyVISA / SCPI", "Python / Polars", "Oscilloscope / PSU"],
        mission: {
          de: "Steuere Netzteil, Last und Oszilloskop per Python/PyVISA an, um Wirkungsgrad- und Temperaturkennfelder vollautomatisch aufzunehmen.",
          en: "Automate power supply, electronic load, and scope sweeps via PyVISA to plot full efficiency and thermal maps unattended.",
          tr: "Güç kaynağı, elektronik yük ve osiloskop ölçümlerini PyVISA ile otomatikleştirerek verim ve sıcaklık haritalarını kesintisiz çıkar.",
        },
        artifact: {
          de: "Automatisiertes Labor-Mess-Skript & Kennfeld-Report",
          en: "Automated Lab Sweep Script & Efficiency Map",
          tr: "Otomatik Laboratuvar Ölçüm Betiği & Verim Haritası",
        },
      },
      {
        phase: 1,
        title: {
          de: "Regelbasierte Schaltplan- & BOM-Validierung",
          en: "Rule-Based Schematic & BOM Risk Validation",
          tr: "Kural Tabanlı Devre Şeması & BOM Risk Doğrulaması",
        },
        hours: 5,
        impact: {
          de: "Weniger Re-Spins",
          en: "Fewer PCB Re-Spins",
          tr: "Daha Az Kart Revizyonu",
        },
        tools: ["Altium / KiCad DRC", "EPLAN Rules", "Derating Checks"],
        mission: {
          de: "Baue eine automatische Vorab-Prüfung auf Spannungs-Derating, Lieferketten-Single-Source und fehlende EMV-Schutzbeschaltung.",
          en: "Build an automated pre-release check flagging capacitor voltage derating violations, single-source parts, and missing ESD protection.",
          tr: "Kapasitör gerilim marjı ihlallerini, tek kaynaklı parçaları ve eksik ESD korumasını yakalayan otomatik tasarım kontrolü kur.",
        },
        artifact: {
          de: "Hardware Design-Review & Derating-Checkliste",
          en: "Hardware Design-Review & Derating Gate",
          tr: "Donanım Tasarım İnceleme & Derating Kontrol Kapısı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "SiC/GaN-Leistungsstufe inkl. Parasitär- & Thermik-Analyse",
          en: "SiC/GaN Power Stage & Parasitic Loop Optimization",
          tr: "SiC/GaN Güç Katı & Parazitik Çevrim Optimizasyonu",
        },
        hours: 9,
        impact: {
          de: "Premium-Skill E-Mobility & Netz",
          en: "Premium Power Skill",
          tr: "Yüksek Primli Güç Elektroniği Becerisi",
        },
        tools: ["PLECS / LTspice", "Commutation Loop Layout"],
        mission: {
          de: "Simuliere Überschwingen und Schaltverluste einer schnellen Halbbrücke inklusive realer Leiterplatten-Induktivitäten.",
          en: "Simulate voltage overshoot and switching losses of a fast wide-bandgap half-bridge factoring in real PCB loop inductance.",
          tr: "Gerçek PCB çevrim endüktansını hesaba katarak hızlı bir yarı köprü devresinin gerilim aşımını ve anahtarlama kayıplarını simüle et.",
        },
        artifact: {
          de: "Wide-Bandgap-Simulations- & Layout-Studie",
          en: "Wide-Bandgap Simulation & Layout Study",
          tr: "Geniş Bant Aralıklı (SiC/GaN) Simülasyon & Layout Çalışması",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Pre-Compliance-EMV-Design & Filterauslegung",
          en: "Pre-Compliance EMC Design & Filter Sizing",
          tr: "Ön Uyumluluk EMC Tasarımı & Filtre Boyutlandırma",
        },
        hours: 7,
        impact: {
          de: "Bestandene Kammer-Tests",
          en: "First-Time-Right EMC",
          tr: "İlk Seferde EMC Başarısı",
        },
        tools: ["Near-Field Probes", "Common-Mode Chokes", "LISN"],
        mission: {
          de: "Dimensioniere ein zweistufiges EMV-Eingangsfilter rechnerisch und verifiziere Dämpfung inklusive Bauteil-Sättigungseffekten.",
          en: "Size a two-stage EMI input filter analytically and verify attenuation across realistic core-saturation and parasitic curves.",
          tr: "İki kademeli bir EMI giriş filtresini analitik olarak boyutlandır ve nüve doyumu ile parazitik etkiler altında zayıflatmayı doğrula.",
        },
        artifact: {
          de: "EMV-Filterberechnung & Pre-Compliance-Leitfaden",
          en: "EMC Filter Sizing & Pre-Compliance Guide",
          tr: "EMC Filtre Hesabı & Ön Uyumluluk Rehberi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "Funktionale Sicherheit (ISO 13849 / IEC 61508) durchrechnen",
          en: "Functional Safety Architecture (ISO 13849 / IEC 61508)",
          tr: "Fonksiyonel Güvenlik Mimarisi (ISO 13849 / IEC 61508)",
        },
        hours: 7,
        impact: {
          de: "Abnahme-Kompetenz",
          en: "Safety Sign-Off",
          tr: "Güvenlik Onay Yetkinliği",
        },
        tools: ["SISTEMA", "FMEDA", "Safe Torque Off (STO)"],
        mission: {
          de: "Erstelle einen vollständigen Performance-Level-d / SIL-2-Sicherheitsnachweis für eine zweikanalige Abschaltkette.",
          en: "Complete a full PLr d / SIL 2 safety verification for a dual-channel safe shutdown circuit using SISTEMA/FMEDA.",
          tr: "Çift kanallı güvenli durdurma devresi için SISTEMA/FMEDA kullanarak eksiksiz bir PL d / SIL 2 güvenlik doğrulaması hazırla.",
        },
        artifact: {
          de: "Verifizierter FuSi-/SISTEMA-Sicherheitsnachweis",
          en: "Verified Functional Safety / SISTEMA Dossier",
          tr: "Doğrulanmış Fonksiyonel Güvenlik / SISTEMA Dosyası",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Systemarchitektur & Design-to-Cost bis zur Serienreife",
          en: "System Architecture & Design-to-Cost for Volume Production",
          tr: "Seri Üretim için Sistem Mimarisi & Hedef Maliyet (Design-to-Cost)",
        },
        hours: 6,
        impact: {
          de: "Lead Hardware / Chief Engineer",
          en: "Lead Hardware / Systems Track",
          tr: "Lead Donanım / Baş Mühendis Yolu",
        },
        tools: ["DFM / DFT", "Thermal-Cost Trade-off", "CE Dossier"],
        mission: {
          de: "Optimiere ein Elektroniksystem hinsichtlich Herstellkosten, Prüfbarkeit (In-Circuit/Boundary Scan) und Kühlkonzept für 10.000 Stück/Jahr.",
          en: "Optimize an electronic assembly across BOM cost, testability (ICT/boundary scan), and cooling for a 10k/year production run.",
          tr: "Yıllık 10 bin adetlik üretim için bir elektronik sistemi BOM maliyeti, test edilebilirlik ve soğutma dengesinde optimize et.",
        },
        artifact: {
          de: "Serienreife- & Design-to-Cost-Entscheidungsvorlage",
          en: "Series-Production & Design-to-Cost Architecture Brief",
          tr: "Seri Üretim & Design-to-Cost Mimari Özeti",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Lead Engineer Leistungselektronik (BESS, Umrichter & E-Mobility)",
          en: "Lead Power Electronics Architect (BESS, Inverters & EV)",
          tr: "Güç Elektroniği Baş Mühendisi (BESS, Evirici & E-Mobilite)",
        },
        overlap: 86,
        salaryDelta: "+18.000 € – 30.000 € / Jahr",
        riskDrop: "-28% Risiko",
        missing: ["SiC/GaN Magnetics", "Grid-Forming Control", "HV Thermal Packaging"],
        timeframe: { de: "60–90 Tage", en: "60–90 Days", tr: "60–90 Gün" },
      },
      {
        target: {
          de: "Functional Safety & Hardware Systems Architect",
          en: "Functional Safety & Hardware Systems Architect",
          tr: "Fonksiyonel Güvenlik & Donanım Sistem Mimarı",
        },
        overlap: 82,
        salaryDelta: "+16.000 € – 26.000 € / Jahr",
        riskDrop: "-32% Risiko",
        missing: ["IEC 61508 / ISO 26262", "FMEDA", "Cyber-Resilience Act (CRA)"],
        timeframe: { de: "75 Tage", en: "75 Days", tr: "75 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "EU-Regulierung",
        level: "Kritisch",
        title: {
          de: "EU Cyber Resilience Act (CRA) zwingt vernetzte Industriehardware zu Security-by-Design & Update-Pflicht",
          en: "EU Cyber Resilience Act forces connected industrial hardware into strict security-by-design",
          tr: "AB Siber Dayanıklılık Yasası (CRA) bağlantılı endüstriyel donanımlarda tasarımdan itibaren güvenliği zorunlu kılıyor",
        },
        summary: {
          de: "Hardware-Entwickler müssen Secure Boot, kryptografische Chips und SBOMs direkt auf Platinenebene einplanen.",
          en: "Hardware engineers must now design secure boot, crypto elements, and firmware update paths straight onto the PCB.",
          tr: "Donanım mühendisleri artık güvenli önyükleme (Secure Boot), kripto çipler ve güncelleme altyapısını doğrudan kart üzerinde tasarlamak zorunda.",
        },
        action: {
          de: "Prüfe, ob der Mikrocontroller deiner aktuellen Baugruppe Hardware-Secure-Boot unterstützt.",
          en: "Verify whether the microcontroller on your current board supports hardware-rooted secure boot.",
          tr: "Mevcut kartındaki mikrodenetleyicinin donanım tabanlı güvenli önyüklemeyi destekleyip desteklemediğini kontrol et.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Wachstumsmarkt",
        level: "Chance",
        title: {
          de: "Netzbildende Umrichter, Rechenzentrums-USVs & Großspeicher suchen händeringend Leistungselektroniker",
          en: "Grid-forming inverters, AI data-center power shelves & BESS spark fierce hiring for power engineers",
          tr: "Şebeke oluşturan eviriciler, AI veri merkezi güç üniteleri ve BESS projeleri güç elektroniği mühendisi arıyor",
        },
        summary: {
          de: "Die Energiewende und 800V-Rechenzentren treiben Gehälter in Süddeutschland, Österreich und der Schweiz auf Rekordhochs.",
          en: "Grid buildouts and high-density AI power architectures push DACH power-electronics compensation to new highs.",
          tr: "Şebeke yatırımları ve yüksek yoğunluklu AI güç mimarileri DACH bölgesinde güç elektroniği maaşlarını zirveye taşıyor.",
        },
        action: {
          de: "Lies dich 15 Minuten in 800V-DC-Rechenzentrums- oder Grid-Forming-Umrichter-Topologien ein.",
          en: "Spend 15 minutes reviewing 800V DC data-center power or grid-forming inverter topologies.",
          tr: "800V DC veri merkezi beslemesi veya şebeke oluşturan (grid-forming) evirici topolojilerini 15 dakika incele.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "ECAD & KI",
        level: "Hoch",
        title: {
          de: "KI-gestütztes PCB-Autorouting reift für Standard-Signale – versagt aber weiter bei HV, Analog & EMV",
          en: "AI-assisted PCB routing matures on digital nets — yet still fails on HV, RF, and analog power",
          tr: "AI destekli PCB çizimi dijital hatlarda olgunlaşıyor; ancak yüksek gerilim, analog ve EMC alanlarında hâlâ yetersiz",
        },
        summary: {
          de: "Nutze KI-Assistenten für fleißintensive Digital-Busse und konzentriere dich voll auf Leistungspfade und Referenzmassen.",
          en: "Offload tedious digital bus routing while owning high-current loops, isolation barriers, and ground planes.",
          tr: "Yorucu dijital veri yolu çizimlerini araçlara devret; yüksek akım çevrimlerini, izolasyon bariyerlerini ve toprak düzlemini bizzat yönet.",
        },
        action: {
          de: "Definiere harte Net-Class- und Isolationsregeln in deinem ECAD-Projekt sauber vor dem Routing.",
          en: "Formalize strict net-class clearance and loop-area constraints inside your ECAD rules before routing.",
          tr: "Çizime başlamadan önce ECAD projende net izolasyon mesafesi ve çevrim alanı kurallarını tanımla.",
        },
      },
    ],
    faqs: [
      {
        question: "Kann künstliche Intelligenz Elektrotechnik-Ingenieure ersetzen?",
        answer: "Kaum – mit rund 21 % gehört Elektrotechnik zu den sichersten Ingenieurdisziplinen überhaupt. Physische Messungen, EMV-Verhalten, Hochvolt-Sicherheit, VDE-Zulassungen und Inbetriebnahmen an realen Maschinen und Netzen bleiben fest in menschlicher Hand.",
      },
      {
        question: "Welche Vertiefungen der Elektrotechnik boomen 2026 besonders?",
        answer: "Leistungselektronik (SiC/GaN, Umrichter, BESS), Netz- & Hochspannungstechnik, Funktionale Sicherheit sowie hardwarenahe Embedded-Regelungstechnik.",
      },
      {
        question: "Wie viel verdienen Elektrotechnik-Ingenieure im DACH-Raum?",
        answer: "Nach IG-Metall-Tarif und in der Industrie liegen erfahrene Ingenieure in Deutschland meist zwischen 78.000 € und 105.000 €, in der Schweiz häufig bei 115.000 CHF bis 145.000 CHF.",
      },
    ],
  }),

  buildCareerRole({
    slug: "mechatronik-robotik-ingenieur",
    category: "engineering",
    badge: "Robotik & Automation",
    title: {
      de: "Mechatronik- & Robotik-Ingenieur (SPS / ROS)",
      en: "Mechatronics & Robotics Engineer (PLC / ROS 2)",
      tr: "Mekatronik & Robotik Mühendisi (PLC / ROS 2)",
    },
    summary: {
      de: "Einfache SPS-Funktionsbausteine (Structured Text) generieren Industrial Copilots immer schneller. Gleichzeitig zündet die Verschmelzung aus physikalischer KI (Vision, Sim-to-Real), ROS 2, echtzeitfähiger SPS-Steuerung und Maschinensicherheit wegen des Fachkräftemangels in Europas Fabriken einen historischen Robotik-Boom.",
      en: "Basic Structured Text PLC blocks generate faster via industrial copilots. Simultaneously, fusing Physical AI (3D vision, Sim-to-Real), ROS 2, deterministic PLC motion control, and CE safety sign-off fuels a historic European automation boom.",
      tr: "Temel Yapılandırılmış Metin (Structured Text) PLC blokları endüstriyel yardımcı pilotlarla hızlanıyor. Aynı zamanda Fiziksel AI (3B görü, Sim-to-Real), ROS 2, gerçek zamanlı hareket kontrolü ve CE iş güvenliği birleşimi Avrupa fabrikalarında tarihi bir robotik patlaması yaratıyor.",
    },
    salaryNow: "67.000 €",
    salaryAi: "94.000 €",
    uplift: "+40%",
    shiftBadge: {
      de: "Physical AI & Sim-to-Real",
      en: "Physical AI & Sim-to-Real",
      tr: "Fiziksel AI & Sim-to-Real",
    },
    risk: 19,
    tasks: [
      {
        label: {
          de: "Standard-SPS-Bausteine (IEC 61131-3), Meldetexte & einfache HMI-Masken tippen",
          en: "Writing boilerplate IEC 61131-3 PLC function blocks, alarm texts & basic HMI screens",
          tr: "Standart IEC 61131-3 PLC fonksiyon blokları, alarm metinleri ve temel HMI ekranları kodlama",
        },
        zone: "automate",
        pct: 74,
        tools: ["Siemens Industrial Copilot", "TIA Portal Openness", "TwinCAT"],
        move: {
          de: "Generiere Standard-Zustandsautomaten (PackML) automatisch und investiere deine Zeit in Taktzeit, Kinematik und Fehler-Recovery.",
          en: "Auto-generate standard PackML state machines and invest your engineering hours in cycle time, kinematics, and fault recovery.",
          tr: "Standart PackML durum makinelerini otomatik üret; mühendislik zamanını çevrim süresine, kinematiğe ve arıza kurtarmaya ayır.",
        },
      },
      {
        label: {
          de: "Sensordatenblätter, Pneumatik-/Antriebs-Auslegungstabellen & E/A-Listen abgleichen",
          en: "Cross-checking sensor specs, actuator sizing sheets & I/O allocation tables",
          tr: "Sensör kataloglarını, aktüatör boyutlandırma tablolarını ve G/Ç (I/O) listelerini eşleştirme",
        },
        zone: "automate",
        pct: 71,
        tools: ["TIA Selection Tool", "Python Sizing Scripts", "ECAD-PLC Sync"],
        move: {
          de: "Synchronisiere E/A-Listen verlustfrei zwischen Elektrokonstruktion und SPS-Projekt ohne manuelles Abtippen.",
          en: "Sync I/O lists losslessly between electrical CAD and PLC projects with zero manual re-typing.",
          tr: "Giriş/çıkış listelerini elektrik CAD ile PLC projesi arasında elle tekrar yazmadan kayıpsız senkronize et.",
        },
      },
      {
        label: {
          de: "Virtuelle Inbetriebnahme & Sim-to-Real-Training am Digitalen Zwilling aufbauen",
          en: "Running virtual commissioning & Sim-to-Real robotics validation on digital twins",
          tr: "Dijital ikiz üzerinde sanal devreye alma (VIBN) ve Sim-to-Real robotik doğrulama kurma",
        },
        zone: "augment",
        pct: 29,
        tools: ["NVIDIA Isaac Sim / Gazebo", "SIMIT / PLCSIM Advanced", "ROS 2"],
        move: {
          de: "Wer Kollisionen und SPS-Ablauflogik vorab am Digitalen Zwilling testet, halbiert die teure Stillstandszeit beim Kunden vor Ort.",
          en: "Validating collision paths and PLC interlocks virtually cuts costly on-site factory downtime in half.",
          tr: "Çarpışma yollarını ve PLC kilitlemelerini önceden sanal ortamda doğrulamak sahadaki pahalı duruş süresini yarıya indirir.",
        },
      },
      {
        label: {
          de: "3D-Vision-Guided Robotics (Bin Picking, Qualitätsprüfung) mit harter SPS-Echtzeit koppeln",
          en: "Bridging 3D vision-guided robotics (bin picking, inspection) with hard real-time PLCs",
          tr: "3B görüntü destekli robotiği (kutudan parça alma, kalite kontrol) gerçek zamanlı PLC ile entegre etme",
        },
        zone: "augment",
        pct: 27,
        tools: ["ROS 2 / MoveIt 2", "Halcon / OpenCV", "OPC UA / Profinet / EtherCAT"],
        move: {
          de: "Die Brücke zwischen Linux-/GPU-Edge-KI (ROS 2, Vision) und deterministischer Industrie-SPS beherrschen im DACH-Raum nur wenige.",
          en: "Very few engineers can cleanly bridge Linux/GPU edge AI (ROS 2, 3D vision) with deterministic EtherCAT/Profinet PLCs.",
          tr: "Linux/GPU uç yapay zekâsı (ROS 2, 3B görü) ile deterministik EtherCAT/Profinet PLC dünyasını temiz şekilde birleştirebilen uzman sayısı çok azdır.",
        },
        selected: false,
      },
      {
        label: {
          de: "Physische Inbetriebnahme an Roboterzellen, Greifern, Servoachsen & Feldbussen im Werk",
          en: "Leading physical cell commissioning, gripper tuning, servo loops & fieldbus troubleshooting",
          tr: "Robot hücrelerinde fiziksel devreye alma, tutucu (gripper) ayarı ve saha veri yolu arıza tespiti",
        },
        zone: "moat",
        pct: 6,
        tools: ["KUKA / FANUC / ABB / UR", "Servo Bode Plots", "Profinet Diagnostics"],
        move: {
          de: "Mechanisches Spiel, rutschende Bauteile, Ölschleier auf Kameras und Resonanzen an Servoachsen löst kein Cloud-Modell.",
          en: "Mechanical backlash, oily reflective parts, and servo resonance vibrations yield only to hands-on mechatronics mastery.",
          tr: "Mekanik boşluk, yağlı parlak parçalar ve servo rezonans titreşimleri yalnızca sahadaki mekatronik ustalığıyla çözülür.",
        },
      },
      {
        label: {
          de: "Maschinensicherheit (EU-Maschinenverordnung 2023/1230, ISO 10218) & CE-Risikobeurteilung verantworten",
          en: "Owning robot safety validation (EU Machinery Regulation 2023/1230, ISO 10218) & CE sign-off",
          tr: "Robot güvenliği doğrulaması (AB Makine Tüzüğü 2023/1230, ISO 10218) ve CE onay sürecini yönetme",
        },
        zone: "moat",
        pct: 7,
        tools: ["F-SPS (Failsafe)", "ISO/TS 15066 Kraftmessung", "Safety Laser Scanners"],
        move: {
          de: "Ab Januar 2027 greift die neue EU-Maschinenverordnung voll – insbesondere für lernende/KI-gestützte Robotersysteme.",
          en: "With the EU Machinery Regulation taking full effect in 2027, safety-certified robotics engineers hold an ironclad moat.",
          tr: "2027'de tam yürürlüğe girecek yeni AB Makine Tüzüğü ile güvenlik sertifikalı robotik mühendisleri sarsılmaz bir konuma sahip.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Modulare Objektorientierte SPS-Programmierung & Git-CI",
          en: "Modular Object-Oriented PLC Engineering & Git CI",
          tr: "Modüler Nesne Yönelimli PLC Programlama & Git CI",
        },
        hours: 7,
        impact: {
          de: "Sauberer SPS-Code",
          en: "Clean PLC Architecture",
          tr: "Temiz PLC Mimarisi",
        },
        tools: ["IEC 61131-3 OOP", "TwinCAT / TIA AX", "Unit Testing"],
        mission: {
          de: "Strukturiere eine Maschinensteuerung streng objektorientiert in Textform mit automatisierten Komponententests statt unwartbarer FUP-Netzwerke.",
          en: "Architect a machine control module using clean text-based OOP interfaces and automated unit tests over tangled ladder logic.",
          tr: "Karmaşık merdiven diyagramları yerine temiz metin tabanlı OOP arayüzleri ve otomatik birim testleriyle modüler bir makine kontrolü kur.",
        },
        artifact: {
          de: "Getestete IEC-61131-3-OOP-Bibliothek",
          en: "Unit-Tested IEC 61131-3 OOP Library",
          tr: "Birim Testli IEC 61131-3 OOP Kütüphanesi",
        },
      },
      {
        phase: 1,
        title: {
          de: "OPC-UA- & MQTT-Edge-Brücke zur IT/Cloud",
          en: "OPC UA & MQTT Unified Namespace Edge Bridge",
          tr: "OPC UA & MQTT Birleşik İsim Alanı (UNS) Köprüsü",
        },
        hours: 6,
        impact: {
          de: "OT-IT-Integration",
          en: "OT-to-IT Integration",
          tr: "OT-BT Entegrasyonu",
        },
        tools: ["OPC UA Companion Specs", "MQTT / Sparkplug B", "Docker Edge"],
        mission: {
          de: "Streamt Taktzeit-, Drehmoment- und Fehlercodes sicher aus einer SPS in einen strukturierten Unified Namespace für OEE- & Anomalie-Analysen.",
          en: "Stream cycle-time, torque, and fault telemetry securely from a PLC into a structured Unified Namespace for OEE analytics.",
          tr: "Çevrim süresi, tork ve arıza verilerini PLC'den güvenli şekilde çekerek OEE analitiği için yapılandırılmış ortak veri katmanına aktar.",
        },
        artifact: {
          de: "OT-Edge-Telemetrie-Stack im Container",
          en: "Containerized OT-Edge Telemetry Stack",
          tr: "Konteyner Tabanlı OT-Edge Telemetri Altyapısı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "ROS 2 Motion Planning & 3D-Vision-Greifpipeline",
          en: "ROS 2 Motion Planning & 3D Vision Grasp Pipeline",
          tr: "ROS 2 Hareket Planlama & 3B Görü Destekli Yakalama Hattı",
        },
        hours: 10,
        impact: {
          de: "Flexible Automation",
          en: "Flexible Automation",
          tr: "Esnek Otomasyon Yetkinliği",
        },
        tools: ["ROS 2 Jazzy/Kilted", "MoveIt 2", "PointCloud / Pose Estimation"],
        mission: {
          de: "Baue eine kollisionsfreie Greif-Pipeline aus 3D-Punktwolke, 6D-Lageerkennung und inverser Kinematik für wechselnde Bauteilpositionen.",
          en: "Build a collision-free pick pipeline combining 3D point-cloud pose estimation with MoveIt 2 trajectory planning.",
          tr: "3B nokta bulutu konum tahmini ile MoveIt 2 yörünge planlamasını birleştirerek çarpışmasız bir parça yakalama hattı kur.",
        },
        artifact: {
          de: "ROS 2 Vision-Pick-and-Place-Demo",
          en: "ROS 2 Vision Pick-and-Place Demo",
          tr: "ROS 2 Görüntü Destekli Yakala-Bırak Demosu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Virtuelle Inbetriebnahme & Sim-to-Real im Digital Twin",
          en: "Virtual Commissioning & Sim-to-Real Digital Twin",
          tr: "Dijital İkizde Sanal Devreye Alma & Sim-to-Real",
        },
        hours: 8,
        impact: {
          de: "-50 % Inbetriebnahmezeit",
          en: "-50% Commissioning Time",
          tr: "-%50 Devreye Alma Süresi",
        },
        tools: ["NVIDIA Isaac Sim / Gazebo", "PLCSIM Advanced"],
        mission: {
          de: "Kopple eine simulierte Roboterzelle mit einer realen/emulierten SPS und validiere Taktzeit sowie Verriegelungslogik vor Hardwarebau.",
          en: "Couple a physics-simulated robot cell to an emulated PLC to verify cycle time and interlocks before hardware arrives.",
          tr: "Fizik simülasyonlu bir robot hücresini emüle edilmiş PLC'ye bağlayarak donanım gelmeden önce çevrim süresini ve kilitlemeleri doğrula.",
        },
        artifact: {
          de: "Hardware-in-the-Loop / Digital-Twin-Zellmodell",
          en: "Digital-Twin Virtual Commissioning Cell",
          tr: "Dijital İkiz Sanal Devreye Alma Hücresi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "MRK- & KI-Sicherheitskonzept nach EU-Maschinenverordnung",
          en: "Cobot & AI Safety Design Under EU Machinery Regulation",
          tr: "AB Makine Tüzüğüne Uygun Cobot & AI Güvenlik Tasarımı",
        },
        hours: 6,
        impact: {
          de: "CE-Abnahme-Sicherheit",
          en: "CE Compliance Mastery",
          tr: "CE Uyum Uzmanlığı",
        },
        tools: ["ISO 10218:2025", "EU 2023/1230", "F-SPS Safety Zones"],
        mission: {
          de: "Entwirf eine zweikanalige Sicherheitsarchitektur (F-SPS + Sicherheitsscanner), die einen nicht-deterministischen Vision-/KI-Rechner hart begrenzt.",
          en: "Architect a deterministic F-PLC safety envelope that strictly bounds a non-deterministic AI vision/motion planner.",
          tr: "Deterministik olmayan AI görü ve hareket planlayıcısını kesin sınırlar içinde tutan çift kanallı F-PLC güvenlik zarfı tasarla.",
        },
        artifact: {
          de: "Safety-Envelope-Architektur & Risikobeurteilung",
          en: "Deterministic Safety-Envelope Spec & Risk Analysis",
          tr: "Deterministik Güvenlik Zarfı & Risk Değerlendirmesi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Automatisierungs-Zellen-ROI & OEE-Systemverantwortung",
          en: "Turnkey Automation Cell ROI & OEE System Ownership",
          tr: "Anahtar Teslim Robot Hücresi ROI & OEE Sistem Sahipliği",
        },
        hours: 6,
        impact: {
          de: "Lead Robotics Architect",
          en: "Lead Robotics Architect",
          tr: "Baş Robotik Mimarı Yolu",
        },
        tools: ["Cycle-Time Analysis", "CapEx Amortisation", "FAT / SAT Protocol"],
        mission: {
          de: "Kalkuliere Taktzeit, Verfügbarkeit (OEE), Greiferwechsel und Amortisationsdauer im Dreischichtbetrieb inklusive FAT/SAT-Abnahmeplan.",
          en: "Model cycle time, OEE uptime, changeover speed, and 3-shift payback period complete with FAT/SAT acceptance gates.",
          tr: "3 vardiyalı işletmede çevrim süresi, OEE kullanılabilirliği, kalıp değişim hızı ve geri ödeme süresini FAT/SAT kabul planıyla hesapla.",
        },
        artifact: {
          de: "Turnkey-Robotik-Konzept & FAT/SAT-Abnahmeheft",
          en: "Turnkey Robotics Business Case & FAT/SAT Spec",
          tr: "Anahtar Teslim Robotik İş Vakası & FAT/SAT Dosyası",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Physical AI & Autonomous Robotics Systems Architect",
          en: "Physical AI & Autonomous Robotics Systems Architect",
          tr: "Fiziksel AI & Otonom Robotik Sistem Mimarı",
        },
        overlap: 84,
        salaryDelta: "+20.000 € – 34.000 € / Jahr",
        riskDrop: "-30% Risiko",
        missing: ["Isaac Sim / Sim-to-Real", "ROS 2 C++/Python", "3D Vision Pipelines"],
        timeframe: { de: "75 Tage", en: "75 Days", tr: "75 Gün" },
      },
      {
        target: {
          de: "Head of Factory Automation / Smart Manufacturing",
          en: "Head of Factory Automation / Smart Manufacturing",
          tr: "Fabrika Otomasyonu / Akıllı Üretim Direktörü",
        },
        overlap: 85,
        salaryDelta: "+18.000 € – 30.000 € / Jahr",
        riskDrop: "-28% Risiko",
        missing: ["CapEx Payback Steering", "OT Cybersecurity (IEC 62443)", "Multi-Site Standardization"],
        timeframe: { de: "90 Tage", en: "90 Days", tr: "90 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Physical AI",
        level: "Chance",
        title: {
          de: "DACH-Maschinenbauer & Logistiker investieren massiv in KI-gestützte Griff-in-die-Kiste- & AMR-Systeme",
          en: "DACH machine builders & logistics firms ramp investment in AI bin-picking and AMR fleets",
          tr: "DACH makine üreticileri ve lojistik devleri AI destekli parça yakalama ve otonom mobil robot (AMR) yatırımlarını artırıyor",
        },
        summary: {
          de: "Demografischer Arbeitskräftemangel in Lager und Fertigung macht flexible Robotik selbst bei kleineren Losgrößen rentabel.",
          en: "Demographic labor shortages across DACH warehouses and plants make flexible high-mix robotics profitable fast.",
          tr: "DACH depolarındaki ve fabrikalarındaki iş gücü açığı yüksek çeşitlilikteki esnek robotik çözümleri hızla kârlı hale getiriyor.",
        },
        action: {
          de: "Prüfe, welcher manuelle Einlege- oder Sortierschritt in eurer Fertigung bisher an Bauteiltoleranzen scheiterte.",
          en: "Identify 1 manual machine-tending or sorting task that previously failed rigid automation due to part variance.",
          tr: "Parça değişkenliği yüzünden klasik otomasyonun daha önce çözemediği 1 manuel besleme veya ayıklama adımını belirle.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Maschinenrecht",
        level: "Kritisch",
        title: {
          de: "Countdown zur EU-Maschinenverordnung (Stichtag Januar 2027) verschärft Nachweise für Sicherheits- & KI-Steuerungen",
          en: "Countdown to January 2027 EU Machinery Regulation tightens rules on AI & connected controls",
          tr: "Ocak 2027 AB Makine Tüzüğü geri sayımı AI ve ağa bağlı kontrol sistemlerinde güvenlik kanıtlarını sıkılaştırıyor",
        },
        summary: {
          de: "Manipulationsschutz (OT-Security) und Sicherheitsgrenzen selbstlernender Funktionen werden Teil der CE-Kennzeichnung.",
          en: "Cyber-tamper protection and hard safety bounds around adaptive functions become mandatory for CE marking.",
          tr: "Siber müdahale koruması ve uyarlanabilir fonksiyonların kesin güvenlik sınırları CE işaretlemesi için zorunlu hale geliyor.",
        },
        action: {
          de: "Prüfe den Fernwartungs- und Netzwerkzugang eurer SPS-Zellen auf Trennung nach IEC 62443.",
          en: "Audit remote-maintenance and network access on your PLC cells against IEC 62443 zone separation.",
          tr: "PLC hücrelerindeki uzaktan bakım ve ağ erişimini IEC 62443 bölge ayrımı standardına göre denetle.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Software-Defined",
        level: "Hoch",
        title: {
          de: "Virtuelle SPS (vPLC) und moderne IT-Workflows (Git, CI/CD) ziehen in den klassischen Sondermaschinenbau ein",
          en: "Virtual PLCs (vPLC) and modern Git/CI workflows enter mainstream special-purpose machinery",
          tr: "Sanal PLC (vPLC) ve modern Git/CI iş akışları özel makine imalatında ana akıma yerleşiyor",
        },
        summary: {
          de: "Siemens TIA AX, Beckhoff TwinCAT und CtrlX verschmelzen Hochsprachen-Engineering mit harter Echtzeit.",
          en: "Platforms like Siemens Industrial Operations X, Beckhoff TwinCAT, and ctrlX merge software CI with hard real-time.",
          tr: "Siemens TIA AX, Beckhoff TwinCAT ve ctrlX gibi platformlar modern yazılım mühendisliğini sert gerçek zamanlı kontrolle birleştiriyor.",
        },
        action: {
          de: "Versioniere dein aktuelles SPS-/Robotik-Projekt sauber als Textexport in Git.",
          en: "Export and version-control your current PLC or robot program cleanly as plain text inside Git.",
          tr: "Mevcut PLC veya robot programını düz metin formatında dışa aktararak Git üzerinde versiyon kontrolüne al.",
        },
      },
    ],
    faqs: [
      {
        question: "Wie sicher ist Mechatronik & Robotik vor Automatisierung durch KI?",
        answer: "Extrem sicher (unter 20 % Risiko) – und sogar ein direkter Profiteur. Während KI beim Code-Schreiben hilft, entsteht durch Physical AI ein riesiger Ausbaubedarf an realen Robotersystemen, Sensorik, Inbetriebnahme und Maschinensicherheit.",
      },
      {
        question: "Reicht klassisches SPS-Wissen oder brauche ich auch Python / C++ / ROS 2?",
        answer: "Klassisches SPS- und Sicherheitswissen sichert bereits solide Jobs. Den Sprung in die Top-Gehälter (90.000 €+) schaffen Ingenieure, die SPS-Echtzeitwelt mit Python/C++, Bildverarbeitung, Digital Twins und ROS 2 verbinden.",
      },
      {
        question: "Wo verdienen Mechatronik- und Robotik-Ingenieure im DACH-Raum am meisten?",
        answer: "Bei führenden Automatisierern, Pharma-/MedTech-Anlagenbauern, Halbleiter-Ausrüstern, Intralogistik-Konzernen und Robotik-Scale-ups liegen Senior-Gehälter in Deutschland meist zwischen 80.000 € und 108.000 €.",
      },
    ],
  }),

  buildCareerRole({
    slug: "fahrzeugtechnik-automotive",
    category: "engineering",
    badge: "Automotive & E-Mobility",
    title: {
      de: "Entwicklungsingenieur Fahrzeugtechnik & E-Mobilität",
      en: "Automotive & E-Mobility R&D Engineer (SDV & HV Systems)",
      tr: "Otomotiv & E-Mobilite Ar-Ge Mühendisi (SDV & Yüksek Gerilim)",
    },
    summary: {
      de: "Reine Verbrenner-Detailkonstruktion und manuelle Lastenheft-Pflege stehen im DACH-Automobilsektor massiv unter Kostendruck. Stark gesucht bleiben Ingenieure für Software-Defined Vehicles (Zonenarchitektur), 800V-Batterie-/Thermalsysteme, virtuelle SIL/HIL-Freigabe, Funktionale Sicherheit (ISO 26262) und Homologation.",
      en: "Legacy combustion paperwork and manual spec coordination face intense DACH cost pressure. Strong demand concentrates on Software-Defined Vehicle (zonal) architectures, 800V battery/thermal systems, SIL/HIL virtual sign-off, ISO 26262 safety, and UNECE homologation.",
      tr: "Geleneksel içten yanmalı parça dokümantasyonu ve manuel şartname takibi DACH otomotiv sektöründe yoğun maliyet baskısı altında. Yazılım Tanımlı Araç (SDV) mimarisi, 800V batarya/ısı yönetimi, SIL/HIL sanal doğrulama, ISO 26262 fonksiyonel güvenlik ve UNECE tip onayı uzmanları ise güçlü talebini koruyor.",
    },
    salaryNow: "70.000 €",
    salaryAi: "93.000 €",
    uplift: "+33%",
    shiftBadge: {
      de: "Bauteil-Pflege → SDV & 800V-Systeme",
      en: "Legacy Parts → SDV & 800V Systems",
      tr: "Klasik Parçadan SDV & 800V Sistemlere",
    },
    risk: 31,
    tasks: [
      {
        label: {
          de: "Anforderungs-Abgleiche in DOORS, Freigabe-Präsentationen & Standard-Messreports pflegen",
          en: "Maintaining DOORS requirement mappings, status decks & routine test-log summaries",
          tr: "DOORS gereksinim eşleştirmelerini, onay sunumlarını ve rutin test özetlerini güncelleme",
        },
        zone: "automate",
        pct: 80,
        tools: ["IBM DOORS + AI", "Python MDF4/BLF Parsers", "Vector vSignalyzer"],
        move: {
          de: "Automatisiere CAN-/Ethernet-Messdatenauswertung (MDF4/BLF) per Python und beende die Rolle als reiner Zulieferer-Folienverwalter.",
          en: "Automate MDF4/BLF vehicle bus log analysis in Python and step out of pure supplier-slide coordination.",
          tr: "Araç veri yolu kayıtlarının (MDF4/BLF) analizini Python ile otomatikleştir; yalnızca tedarikçi sunumu takip eden rolden çık.",
        },
      },
      {
        label: {
          de: "Routine-Restbussimulationen & Standard-Testfälle für Steuergeräte manuell erstellen",
          en: "Manually scripting routine restbus simulations & standard ECU regression cases",
          tr: "Rutin restbus simülasyonlarını ve standart ECU regresyon testlerini manuel yazma",
        },
        zone: "automate",
        pct: 74,
        tools: ["Vector CANoe / CAPL Codegen", "ECU-TEST", "Req-to-Test AI"],
        move: {
          de: "Leite Standard-Testfälle direkt aus SysML-/Anforderungsmodellen ab und fokussiere dich auf Grenzfälle im Gesamtfahrzeug.",
          en: "Generate baseline test scripts directly from requirements and focus your energy on tricky vehicle-level corner cases.",
          tr: "Temel test betiklerini doğrudan gereksinim modellerinden üret; enerjini araç seviyesindeki kritik uç senaryolara ver.",
        },
      },
      {
        label: {
          de: "HV-Batterie-, BMS-Degradations- & Gesamtfahrzeug-Thermalsysteme per KI/Physik optimieren",
          en: "Optimizing HV battery, BMS state-estimation & vehicle thermal systems via physics + ML",
          tr: "Yüksek gerilim batarya, BMS durum tahmini ve araç ısıl yönetim sistemlerini fizik + ML ile optimize etme",
        },
        zone: "augment",
        pct: 32,
        tools: ["GT-SUITE / Simulink", "PyBaMM", "Physics-Informed ML"],
        move: {
          de: "Schnellladekurven (10–80 % unter 18 Min.) ohne Zell-Plating sind der härteste Wettbewerbsfaktor moderner E-Plattformen.",
          en: "Pushing fast-charge curves under 18 minutes without lithium plating is the #1 differentiator on modern EV platforms.",
          tr: "Lityum kaplamaya yol açmadan hızlı şarj süresini 18 dakikanın altına indirmek modern elektrikli araç platformlarının en büyük rekabet kozudur.",
        },
      },
      {
        label: {
          de: "Zonen-E/E-Architektur, Automotive Ethernet & Software-in-the-Loop (SIL) vorantreiben",
          en: "Architecting zonal E/E platforms, Automotive Ethernet & cloud-scale SIL validation",
          tr: "Bölgesel (Zonal) E/E mimarisi, Otomotiv Ethernet'i ve bulut ölçekli SIL doğrulamasını geliştirme",
        },
        zone: "augment",
        pct: 30,
        tools: ["SOME/IP / TSN", "AUTOSAR Classic & Adaptive", "Cloud vECU / SIL"],
        move: {
          de: "Deutsche OEMs reduzieren 70 Einzel-Steuergeräte auf wenige Zonenrechner – Systemarchitekten für diesen Umbau fehlen überall.",
          en: "As OEMs collapse 70 legacy ECUs into a few zonal compute nodes, cross-domain E/E systems engineers command top pay.",
          tr: "Üreticiler 70 dağınık kontrol ünitesini birkaç bölgesel bilgisayara indirgerken bu dönüşümü kurgulayan E/E sistem mühendisleri zirve ücret alıyor.",
        },
        selected: false,
      },
      {
        label: {
          de: "Gesamtfahrzeug-Erprobung (Winter/Hitze/Prüfgelände), NVH & Fahrwerks-/Bremssystem-Applikation",
          en: "Leading proving-ground vehicle calibration (winter/hot), NVH & chassis/braking integration",
          tr: "Test pisti ve zorlu iklim araç kalibrasyonu, NVH titreşim ve şasi/fren entegrasyonunu yönetme",
        },
        zone: "moat",
        pct: 9,
        tools: ["Proving Ground Calibration", "INCA / XCP", "ESC / Brake Blending"],
        move: {
          de: "Den Übergang zwischen Rekuperation und Reibbremse auf Eisglätte geschmeidig und sicher abzustimmen verlangt reale Fahrzeugpraxis.",
          en: "Blending regenerative torque with friction brakes smoothly on split-mu ice demands irreplaceable track calibration intuition.",
          tr: "Buzlu zeminde rejeneratif frenleme ile mekanik fren geçişini sarsıntısız ve güvenli kalibre etmek yeri doldurulamaz saha tecrübesi ister.",
        },
      },
      {
        label: {
          de: "Funktionale Sicherheit (ISO 26262 ASIL-D), SOTIF & UNECE R155/R156 Typgenehmigung verantworten",
          en: "Signing off ISO 26262 ASIL-D safety, SOTIF (ISO 21448) & UNECE R155/R156 homologation",
          tr: "ISO 26262 ASIL-D güvenliği, SOTIF (ISO 21448) ve UNECE R155/R156 tip onayı süreçlerini üstlenme",
        },
        zone: "moat",
        pct: 8,
        tools: ["ISO 26262", "UNECE R155 CSMS / R156 SUMS", "KBA Homologation"],
        move: {
          de: "Ohne Cybersecurity- (R155), Over-the-Air-Update- (R156) und ASIL-Freigabe darf in der EU kein einziges Fahrzeug zugelassen werden.",
          en: "Without UNECE R155 cybersecurity, R156 OTA, and ASIL safety sign-off, zero vehicles receive EU road type-approval.",
          tr: "UNECE R155 siber güvenlik, R156 uzaktan güncelleme ve ASIL güvenlik onayı olmadan AB'de tek bir araç bile trafiğe çıkamaz.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Python-Auswertung für Fahrzeugbus- & Flottendaten (MDF4/BLF)",
          en: "Python Pipeline for Vehicle Bus & Fleet Logs (MDF4/BLF)",
          tr: "Araç Veri Yolu & Filo Kayıtları (MDF4/BLF) için Python Hattı",
        },
        hours: 7,
        impact: {
          de: "Sofortige Analyse-Tiefe",
          en: "Instant Diagnostic Depth",
          tr: "Anında Teşhis Derinliği",
        },
        tools: ["asammdf", "python-can", "Polars"],
        mission: {
          de: "Baue ein Skript, das Gigabyte-große CAN-/Ethernet-Fahrversuchslogs automatisch nach Spannungs-Drops, Timeout-Frames und Thermik-Spitzen scannt.",
          en: "Write an automated parser scanning gigabytes of CAN/Ethernet drive logs for voltage sags, frame timeouts, and thermal spikes.",
          tr: "Gigabaytlarca CAN/Ethernet sürüş kaydını gerilim düşümleri, zaman aşımı hataları ve ısıl zirveler için otomatik tarayan bir betik geliştir.",
        },
        artifact: {
          de: "Automatisiertes Drive-Log-Diagnose-Tool",
          en: "Automated Drive-Log Diagnostic Pipeline",
          tr: "Otomatik Sürüş Kaydı Teşhis Aracı",
        },
      },
      {
        phase: 1,
        title: {
          de: "Model-Based Systems Engineering (SysML v2) & Traceability",
          en: "Model-Based Systems Engineering (SysML v2) & Traceability",
          tr: "Model Tabanlı Sistem Mühendisliği (SysML v2) & İzlenebilirlik",
        },
        hours: 6,
        impact: {
          de: "ASPICE Level 2/3 Fit",
          en: "ASPICE Compliance",
          tr: "ASPICE Uyumluluğu",
        },
        tools: ["SysML v2", "ASPICE SYS.2/SYS.3"],
        mission: {
          de: "Modelliere eine Fahrzeugfunktion (z. B. bidirektionales Laden V2G) sauber von Systemanforderung über Schnittstellen bis zum Verifikationstest.",
          en: "Model an end-to-end vehicle feature (e.g., V2G bidirectional charging) from system requirement through architecture to test case.",
          tr: "Bir araç fonksiyonunu (ör. çift yönlü şarj V2G) sistem gereksiniminden mimariye ve doğrulama testine kadar uçtan uca modelle.",
        },
        artifact: {
          de: "Durchgängiges MBSE-Architektur- & Testmodell",
          en: "Traceable MBSE Feature Architecture Spec",
          tr: "İzlenebilir MBSE Özellik Mimarisi Spesifikasyonu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Virtuelle Steuergeräte (vECU) & Cloud-SIL-Testing",
          en: "Virtual ECUs (vECU) & Cloud SIL Validation",
          tr: "Sanal Kontrol Üniteleri (vECU) & Bulut SIL Doğrulaması",
        },
        hours: 9,
        impact: {
          de: "Shift-Left vor Hardware",
          en: "Shift-Left Validation",
          tr: "Donanım Öncesi Erken Doğrulama",
        },
        tools: ["FMI / FMU", "Docker SIL", "CI Regression"],
        mission: {
          de: "Kapsle ein Regler- und Streckenmodell als FMU und führe 100 parametrische Fahrzyklus- und Fehlerszenarien automatisiert in CI aus.",
          en: "Package a controller and plant model via FMI/FMU to execute 100 parametric drive-cycle and fault tests automatically in CI.",
          tr: "Kontrolcü ve sistem modelini FMI/FMU olarak paketleyip CI hattında 100 parametrik sürüş çevrimi ve hata senaryosunu otomatik çalıştır.",
        },
        artifact: {
          de: "Cloud-fähige SIL-Simulations-Suite",
          en: "Containerized SIL Regression Suite",
          tr: "Konteyner Tabanlı SIL Regresyon Paketi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "800V-Batterie- & Thermomanagement-Trade-off-Modell",
          en: "800V Battery & Thermal Architecture Trade-Off Model",
          tr: "800V Batarya & Isıl Yönetim Ödünleşim Modeli",
        },
        hours: 8,
        impact: {
          de: "Kern-Kompetenz E-Plattform",
          en: "Core EV Platform Skill",
          tr: "Elektrikli Platform Çekirdek Yetkinliği",
        },
        tools: ["PyBaMM / Simulink", "Heat Pump Coupling", "Fast-Charge Derating"],
        mission: {
          de: "Simuliere Vorkonditionierung, Wärmepumpen-Leistung und Schnelllade-Derating bei -10 °C Winterbetrieb für LFP- vs. NMC-Zellen.",
          en: "Compare pre-conditioning energy, heat-pump load, and fast-charge derating at -10°C across LFP and NMC cell chemistries.",
          tr: "-10°C kış koşullarında LFP ve NMC hücre kimyaları için ön ısıtma enerjisi, ısı pompası yükü ve hızlı şarj kısıtlamasını karşılaştır.",
        },
        artifact: {
          de: "EV-Schnelllade- & Winter-Reichweiten-Studie",
          en: "EV Cold-Weather Fast-Charge Benchmark",
          tr: "Soğuk İklim Hızlı Şarj & Menzil Kıyaslama Raporu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "ISO 26262 HARA, Sicherheitskonzept & UNECE R155 Threat-Modell",
          en: "ISO 26262 HARA, Safety Concept & UNECE R155 TARA",
          tr: "ISO 26262 HARA, Güvenlik Konsepti & UNECE R155 Tehdit Analizi",
        },
        hours: 7,
        impact: {
          de: "Zulassungs-Moat",
          en: "Homologation Moat",
          tr: "Tip Onayı Kalesi",
        },
        tools: ["HARA / ASIL", "ISO/SAE 21434 TARA", "Safe State Design"],
        mission: {
          de: "Erstelle eine kombinierte Safety- & Cybersecurity-Analyse (HARA + TARA) für ein Over-the-Air-fähiges Antriebs- oder Lenksteuergerät.",
          en: "Author a joint safety and cybersecurity assessment (HARA + TARA) for an OTA-updatable propulsion or steering controller.",
          tr: "Uzaktan güncellenebilir (OTA) bir tahrik veya direksiyon ünitesi için birleşik güvenlik ve siber güvenlik analizi (HARA + TARA) hazırla.",
        },
        artifact: {
          de: "Integriertes Safety- & Cybersecurity-Konzept",
          en: "Combined ISO 26262 & 21434 Safety/Security Case",
          tr: "Birleşik ISO 26262 & 21434 Güvenlik Dosyası",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Design-to-Cost & Plattform-Systemarchitektur (OEM ↔ Tier-1)",
          en: "Design-to-Cost & Zonal Platform Ownership",
          tr: "Design-to-Cost & Bölgesel Platform Sistem Sahipliği",
        },
        hours: 6,
        impact: {
          de: "Systemarchitekt / Projektleiter",
          en: "Chief / Principal Systems Track",
          tr: "Baş Sistem Mimarı Yolu",
        },
        tools: ["Zonal Wiring Reduction", "BOM Costing", "Homologation Gate"],
        mission: {
          de: "Bewerte den Umbau einer Subsystem-Domäne auf Zonenarchitektur nach Gewicht, Leitungssatz-Ersparnis und Software-Wartbarkeit.",
          en: "Quantify migrating a legacy subsystem to zonal architecture across harness weight, BOM savings, and OTA maintainability.",
          tr: "Eski bir alt sistemin bölgesel mimariye geçişini kablo demeti ağırlığı, BOM tasarrufu ve OTA sürdürülebilirliği açısından hesapla.",
        },
        artifact: {
          de: "Zonenarchitektur-Business- & Technik-Case",
          en: "Zonal E/E Architecture Trade-Off Memo",
          tr: "Bölgesel E/E Mimarisi Teknik & Maliyet Özeti",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "BESS-Großspeicher, Nutzfahrzeug- & Bahn-Elektrifizierungs-Architekt",
          en: "Utility BESS, Commercial EV & Rail Electrification Architect",
          tr: "Şebeke Ölçekli BESS, Ticari Araç & Demiryolu Elektrifikasyon Mimarı",
        },
        overlap: 85,
        salaryDelta: "+12.000 € – 24.000 € / Jahr",
        riskDrop: "-35% Risiko",
        missing: ["Stationary Grid Codes", "IEC 62619 / EN 50126", "15-Year Degradation Economics"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "Defense, Off-Highway & Autonomous Mobile Systems Engineer",
          en: "Defense, Off-Highway & Autonomous Mobile Systems Engineer",
          tr: "Savunma, İş Makineleri & Otonom Mobil Sistemler Mühendisi",
        },
        overlap: 82,
        salaryDelta: "+15.000 € – 28.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["Ruggedized MIL/Off-Highway Specs", "Sensor Fusion", "Functional Safety ISO 13849/25119"],
        timeframe: { de: "60–75 Tage", en: "60–75 Days", tr: "60–75 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Branchen-Shift",
        level: "Kritisch",
        title: {
          de: "DACH-Zulieferer kürzen klassische Projektsteuerungs-Rollen – halten aber Händeringend an SDV-, HV- & Safety-Experten fest",
          en: "DACH Tier-1s cut pure coordination roles while fiercely retaining SDV, HV & safety specialists",
          tr: "DACH otomotiv tedarikçileri salt koordinasyon rollerini azaltırken SDV, yüksek gerilim ve güvenlik uzmanlarını sıkıca tutuyor",
        },
        summary: {
          de: "Wer eigene Simulations-, Code- oder Prüfstands-Ergebnisse liefert statt nur Unterauftragnehmer zu verwalten, bleibt krisenfest.",
          en: "Hands-on engineers delivering SIL/HIL, battery, or safety artifacts stay insulated from administrative restructuring.",
          tr: "Yalnızca alt yüklenici yönetmek yerine bizzat SIL/HIL, batarya veya güvenlik çıktısı üreten mühendisler yeniden yapılanmalardan korunuyor.",
        },
        action: {
          de: "Schärfe dein Profil um 1 übertragbare Kernkompetenz (HV-Batterie/BESS, SIL-Testing oder FuSi/Cybersecurity).",
          en: "Anchor your profile around 1 portable deep skill (HV battery/BESS, SIL automation, or FuSi/ISO 21434).",
          tr: "Profilini sektörler arası taşınabilir 1 derin yetkinlikle (HV batarya/BESS, SIL otomasyonu veya FuSi/ISO 21434) güçlendir.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Branchen-Transfer",
        level: "Chance",
        title: {
          de: "Energie-Speicherbauer (BESS), Bahnindustrie & Verteidigungstechnik werben gezielt Automotive-Ingenieure ab",
          en: "Grid-storage (BESS), rail, and defense tech actively poach seasoned automotive HV & systems engineers",
          tr: "Şebeke depolama (BESS), demiryolu ve savunma sanayii deneyimli otomotiv yüksek gerilim ve sistem mühendislerini transfer ediyor",
        },
        summary: {
          de: "Dein Wissen über Großserien-Kosten, BMS, CAN/Ethernet und ISO-Sicherheit ist in Nachbarbranchen Jahre voraus.",
          en: "Automotive mastery in BMS, CAN/Ethernet, cost engineering, and functional safety puts you years ahead in adjacent sectors.",
          tr: "BMS, CAN/Ethernet, seri üretim maliyeti ve fonksiyonel güvenlikteki otomotiv birikimin komşu sektörlerde seni yıllarca öne taşıyor.",
        },
        action: {
          de: "Übersetze 3 Automotive-Begriffe in deinem CV in branchenoffene Systembegriffe (z. B. HV-Traktionsbatterie → 800V Li-Ion/BMS-System).",
          en: "Translate 3 automotive-specific CV terms into cross-industry systems language (e.g., 800V Li-Ion & BMS Architecture).",
          tr: "Özgeçmişindeki 3 otomotiv terimini sektörler arası sistem diline çevir (ör. 800V Li-İyon & BMS Sistem Mimarisi).",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Entwicklungszyklus",
        level: "Hoch",
        title: {
          de: "Chinesisches 24-Monats-Entwicklungstempo erzwingt radikale Virtualisierung (SIL statt Prototypenbau)",
          en: "24-month global EV development cycles force radical virtualization via cloud SIL",
          tr: "Küresel 24 aylık elektrikli araç geliştirme temposu bulut tabanlı SIL ile radikal sanallaştırmayı zorunlu kılıyor",
        },
        summary: {
          de: "Teure Musterschleifen in Blech und Hardware entfallen zunehmend zugunsten digitaler Freigaben.",
          en: "Expensive physical A/B mule fleets are shrinking in favor of massive automated software-in-the-loop sign-off.",
          tr: "Pahalı fiziksel prototip filoları küçülürken yerini yüksek ölçekli yazılım döngüsü (SIL) doğrulamaları alıyor.",
        },
        action: {
          de: "Prüfe, welcher deiner aktuellen Hardware-Prüfstandstests bereits heute als Software-in-the-Loop vorziehbar wäre.",
          en: "Identify 1 physical rig test in your workflow that could shift left into automated SIL simulation.",
          tr: "Mevcut iş akışındaki hangi fiziksel test düzeneği adımının otomatik SIL simülasyonuna erken çekilebileceğini belirle.",
        },
      },
    ],
    faqs: [
      {
        question: "Hat Fahrzeugtechnik in Deutschland angesichts der Branchenkrise noch gute Perspektiven?",
        answer: "Für reine Verbrenner-Verwalter wird die Luft dünn. Für Spezialisten in E-Antrieb/Batterie, Thermomanagement, Zonen-E/E-Architektur, SIL/HIL und Funktionaler Sicherheit ist der Bedarf weiterhin hoch – zudem stehen ihnen Türen in Energiespeicher (BESS), Nutzfahrzeuge, Luftfahrt und Defense weit offen.",
      },
      {
        question: "Welche Skills machen Entwicklungsingenieure im Automotive-Sektor krisenfest?",
        answer: "Python-Datenanalyse, virtuelle Absicherung (SIL/HIL, Simulink), Hochvolt-/BMS-Systemtechnik sowie Zulassungskompetenz nach ISO 26262 und UNECE R155/R156.",
      },
      {
        question: "Wie hoch sind die Gehälter in der Fahrzeugentwicklung 2026?",
        answer: "Bei OEMs und großen Systemlieferanten (IG Metall) liegen erfahrene Entwicklungsingenieure meist zwischen 82.000 € und 112.000 €, bei Ingenieurdienstleistern typischerweise 15–20 % darunter.",
      },
    ],
  }),

  buildCareerRole({
    slug: "luft-raumfahrt-ingenieur",
    category: "engineering",
    badge: "Aerospace",
    title: {
      de: "Luft- & Raumfahrtingenieur (Systeme & Struktur)",
      en: "Aerospace Systems & Structures Engineer",
      tr: "Havacılık & Uzay Mühendisi (Sistem & Yapısal Tasarım)",
    },
    summary: {
      de: "Routine-Nachweisdokumente, Vernetzungs-Vorarbeiten für FEM/CFD und Anforderungs-Tabellen beschleunigt KI spürbar. Gleichzeitig sorgen europäische Raumfahrt (NewSpace), Verteidigungs-/Drohnensysteme (UAS) und klimaeffiziente Luftfahrt an Standorten wie München, Bremen, Hamburg und Zürich für volle Auftragsbücher – geschützt durch strengste EASA-/DO-Zertifizierung.",
      en: "Routine verification matrices, baseline FEM/CFD meshing prep, and requirement tables accelerate with AI. Meanwhile, European NewSpace, defense/UAS autonomy, and next-gen aviation across Munich, Bremen, Hamburg, and Zurich drive multi-year backlogs protected by ultra-strict EASA certification.",
      tr: "Rutin doğrulama matrisleri, FEM/CFD ağ örme ön hazırlıkları ve gereksinim tabloları AI ile hızlanıyor. Öte yandan Avrupa uzay girişimleri (NewSpace), savunma/İHA sistemleri ve yeni nesil havacılık projeleri Münih, Bremen, Hamburg ve Zürih'te sipariş defterlerini doldururken sıkı EASA sertifikasyonu güçlü bir koruma kalkanı oluşturuyor.",
    },
    salaryNow: "72.000 €",
    salaryAi: "98.000 €",
    uplift: "+36%",
    shiftBadge: {
      de: "Surrogat-ML & EASA/NewSpace-Boom",
      en: "Physics ML & EASA/NewSpace Boom",
      tr: "Fizik Destekli ML & Uzay/Havacılık Atılımı",
    },
    risk: 20,
    tasks: [
      {
        label: {
          de: "Zertifizierungs-Nachweislisten (MoC), Testreports & Anforderungs-Traceability manuell pflegen",
          en: "Manually maintaining Means-of-Compliance tables, test reports & requirement matrices",
          tr: "Uyumluluk matrislerini (MoC), test raporlarını ve gereksinim izlenebilirlik tablolarını elle tutma",
        },
        zone: "automate",
        pct: 73,
        tools: ["Polarion / Jama + AI", "Python Doc Pipelines", "SysML Traceability"],
        move: {
          de: "Generiere Traceability-Matrizen automatisiert aus dem Systemmodell, prüfe aber jede Nachweisführung eigenhändig.",
          en: "Auto-generate traceability tables directly from system models while personally auditing every compliance argument.",
          tr: "İzlenebilirlik tablolarını doğrudan sistem modellerinden otomatik üret; ancak her uyumluluk kanıtını bizzat denetle.",
        },
      },
      {
        label: {
          de: "Standard-CAD-Detailanpassungen, einfache Vernetzungen & Lastfall-Tabellen aufbereiten",
          en: "Preparing routine CAD bracket tweaks, baseline meshes & load-case spreadsheets",
          tr: "Rutin CAD braket revizyonlarını, temel sonlu elemanlar ağlarını ve yük tablosu hazırlıklarını yapma",
        },
        zone: "automate",
        pct: 69,
        tools: ["CATIA / NX Macros", "HyperMesh Scripting", "Generative Topology"],
        move: {
          de: "Nutze Skripting und Topologieoptimierung für erste Bauteil-Entwürfe und konzentriere dich auf Ermüdung, Schadenstoleranz und Fertigbarkeit.",
          en: "Automate initial topology drafts and mesh scripts so you can focus on fatigue, damage tolerance, and manufacturability.",
          tr: "İlk topoloji taslaklarını ve ağ betiklerini otomatikleştirerek odağını yorulma ömrüne, hasar toleransına ve üretilebilirliğe ver.",
        },
      },
      {
        label: {
          de: "Struktur-, Aero- & Thermal-Auslegung mit Physics-Informed Surrogatmodellen beschleunigen",
          en: "Accelerating structural, aero & orbital thermal trade-offs via physics-informed surrogates",
          tr: "Yapısal, aerodinamik ve ısıl tasarım analizlerini fizik destekli vekil (surrogate) modellerle hızlandırma",
        },
        zone: "augment",
        pct: 30,
        tools: ["NASTRAN / ANSYS", "Python Reduced-Order Models", "CFK / Additive Design"],
        move: {
          de: "Nutze ML-Surrogate für schnelle Parameterstudien im Vorentwurf – und rechne die kritischen Lastfälle hart in FEM/CFD nach.",
          en: "Use fast surrogate models to explore thousands of early design trade-offs, then verify critical loads via high-fidelity FEM/CFD.",
          tr: "Erken aşamada binlerce tasarım alternatifini vekil modellerle hızla tara; kritik yük durumlarını ise tam kapsamlı FEM/CFD ile doğrula.",
        },
      },
      {
        label: {
          de: "Flugregelungs-, GNC- (Guidance, Navigation & Control) & autonome Missionssysteme simulieren",
          en: "Simulating flight control, GNC (Guidance, Navigation & Control) & autonomous mission systems",
          tr: "Uçuş kontrol, GNC (Güdüm, Seyrüsefer ve Kontrol) ve otonom görev sistemlerini simüle etme",
        },
        zone: "augment",
        pct: 28,
        tools: ["MATLAB / Simulink", "C++ / Rust Flight SW", "Monte-Carlo 6-DoF"],
        move: {
          de: "Monte-Carlo-Simulationen für GPS-gestörte Navigation (GNSS-Denied) und Orbit-Manöver gehören zu den bestbezahlten Skills Europas.",
          en: "6-DoF Monte Carlo validation for GNSS-denied navigation and orbital maneuvers ranks among Europe's highest-value engineering skills.",
          tr: "GPS kesintili (GNSS-denied) seyrüsefer ve yörünge manevraları için 6 serbestlik dereceli Monte-Carlo doğrulaması Avrupa'nın en yüksek değerli mühendislik becerilerindendir.",
        },
        selected: false,
      },
      {
        label: {
          de: "EASA CS-25 / MIL-Lufttüchtigkeit, ARP4754A, DO-178C / DO-254 & Safety-Nachweise verantworten",
          en: "Owning EASA CS-25 / military airworthiness, ARP4754A, DO-178C / DO-254 safety certification",
          tr: "EASA CS-25 / askeri uçuşa elverişlilik, ARP4754A ve DO-178C / DO-254 güvenlik sertifikasyonunu yürütme",
        },
        zone: "moat",
        pct: 6,
        tools: ["ARP4754A / ARP4761", "DO-178C DAL-A", "EASA / LBA Compliance"],
        move: {
          de: "Design Assurance Level A (Fehlerwahrscheinlichkeit < 10⁻⁹ pro Flugstunde) schließt Black-Box-Halluzinationen gesetzlich komplett aus.",
          en: "Catastrophic failure budgets (<10⁻⁹ per flight hour) legally bar unverified black-box outputs from flight-critical paths.",
          tr: "Uçuş saati başına 10⁻⁹ altı yıkıcı hata sınırı (DAL-A), doğrulanmamış kara kutu AI çıktılarını uçuş kritik sistemlerde yasal olarak imkânsız kılar.",
        },
      },
      {
        label: {
          de: "Struktur-Bruchversuche, Thermal-Vakuum-Tests (TVAC), Iron-Bird-Integration & Flugerprobung leiten",
          en: "Leading full-scale structural tests, thermal-vacuum (TVAC) campaigns, Iron Bird & flight test",
          tr: "Tam ölçekli yapısal kırılma testlerini, ısıl-vakum (TVAC) kampanyalarını, Iron Bird ve uçuş testlerini yönetme",
        },
        zone: "moat",
        pct: 5,
        tools: ["Iron Bird Rig", "Shaker / TVAC Space Qualification", "Flight Test Telemetry"],
        move: {
          de: "Bevor ein Satellit auf die Trägerrakete oder ein Flugzeug in den Erstflug geht, zählt reale Hardware-Qualifikation am Prüfstand.",
          en: "Before a satellite bolts onto a launcher or an aircraft lifts off, physical shaker, TVAC, and Iron Bird sign-off rules supreme.",
          tr: "Bir uydu fırlatma aracına bağlanmadan veya bir hava aracı ilk uçuşuna çıkmadan önce sarsıcı, TVAC ve Iron Bird fiziksel doğrulaması son sözü söyler.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Python-Automatisierung für FEM/CFD-Postprocessing & Lastfälle",
          en: "Python Automation for FEM/CFD Post-Processing & Loads",
          tr: "FEM/CFD Son İşleme & Yük Analizi için Python Otomasyonu",
        },
        hours: 7,
        impact: {
          de: "5x schnellere Nachweise",
          en: "5x Faster Margin Checks",
          tr: "5x Hızlı Emniyet Marjı Hesabı",
        },
        tools: ["PyNastran / PyAnsys", "Python", "Reserve Factor Envelopes"],
        mission: {
          de: "Automatisiere die Auswertung von Reservefaktoren (Margin of Safety) über 50 Lastfälle inkl. reproduzierbarem Nachweisbericht.",
          en: "Automate Margin-of-Safety envelope extraction across 50 load cases with a fully reproducible verification report.",
          tr: "50 farklı yük durumu genelinde emniyet marjı (Margin of Safety) zarfını otomatik çıkaran tekrarlanabilir doğrulama betiği yaz.",
        },
        artifact: {
          de: "Automatisiertes Structural-Margin-Skript",
          en: "Automated Structural Margin Envelope Pipeline",
          tr: "Otomatik Yapısal Emniyet Marjı Hattı",
        },
      },
      {
        phase: 1,
        title: {
          de: "MBSE-Systemarchitektur nach ARP4754A & ECSS",
          en: "MBSE System Architecture Aligned with ARP4754A & ECSS",
          tr: "ARP4754A & ECSS Uyumlu MBSE Sistem Mimarisi",
        },
        hours: 7,
        impact: {
          de: "Saubere Luftfahrt-Traceability",
          en: "Airworthiness Traceability",
          tr: "Uçuşa Elverişlilik İzlenebilirliği",
        },
        tools: ["Capella / Cameo SysML", "ARP4754A", "ECSS Standards"],
        mission: {
          de: "Modelliere ein redundantes Aktuator- oder Satelliten-Subsystem inklusive Fehlerbaum (FTA) und Schnittstellen-ICD.",
          en: "Model a redundant flight actuator or satellite power subsystem complete with Fault Tree Analysis (FTA) and ICDs.",
          tr: "Yedekli bir uçuş aktüatörü veya uydu güç alt sistemini Hata Ağacı Analizi (FTA) ve arayüz kontrol dokümanlarıyla (ICD) modelle.",
        },
        artifact: {
          de: "ARP4754A/ECSS-konformes Subsystem-Modell & FTA",
          en: "ARP4754A/ECSS Subsystem Model & Fault Tree",
          tr: "ARP4754A/ECSS Alt Sistem Modeli & Hata Ağacı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Surrogatmodell-gestützte Leichtbau- & Topologieoptimierung",
          en: "Surrogate-Accelerated Composite & Additive Optimization",
          tr: "Vekil Model Destekli Kompozit & Eklemeli İmalat Optimizasyonu",
        },
        hours: 9,
        impact: {
          de: "-18 % Strukturmasse",
          en: "-18% Structural Mass",
          tr: "-%18 Yapısal Ağırlık",
        },
        tools: ["OptiStruct / nTop", "Gaussian Process / PINNs", "Additive / CFRP"],
        mission: {
          de: "Kombiniere parametrische FEM-Läufe mit einem schnellen Surrogatmodell zur Massenminimierung unter Eigenfrequenz-Restriktion.",
          en: "Pair parametric FEM runs with a surrogate model to minimize bracket mass under strict first-eigenfrequency constraints.",
          tr: "Sıkı doğal frekans kısıtları altında yapısal ağırlığı minimize etmek için parametrik FEM koşularını vekil modelle birleştir.",
        },
        artifact: {
          de: "Leichtbau-Trade-off-Studie (FEM vs. Surrogat)",
          en: "Lightweight Optimization Study (FEM vs. Surrogate)",
          tr: "Hafifletme Optimizasyon Çalışması (FEM vs. Vekil Model)",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "6-DoF-Flug-/Orbit-Simulation & Monte-Carlo-Verifikation",
          en: "6-DoF Flight/Orbit Simulation & Monte Carlo Robustness",
          tr: "6-DoF Uçuş/Yörünge Simülasyonu & Monte-Carlo Gürbüzlük Testi",
        },
        hours: 8,
        impact: {
          de: "NewSpace & UAS Kern-Skill",
          en: "NewSpace & UAS Core Skill",
          tr: "NewSpace & İHA Çekirdek Yetkinliği",
        },
        tools: ["Python / C++ / Simulink", "Kalman Filter", "Sensor Noise"],
        mission: {
          de: "Baue eine 6-Freiheitsgrade-Simulation mit Sensorrauschen und Windböen/Schubabweichungen über 500 Monte-Carlo-Durchläufe.",
          en: "Run a 500-seed 6-DoF Monte Carlo simulation testing guidance stability under sensor dropout, wind gusts, and thrust dispersion.",
          tr: "Sensör kesintisi, rüzgar darbeleri ve itki sapmaları altında güdüm kararlılığını 500 koşuluk 6-DoF Monte-Carlo simülasyonuyla doğrula.",
        },
        artifact: {
          de: "Monte-Carlo-Dispersions- & Stabilitätsbericht",
          en: "6-DoF Monte Carlo Dispersion & Stability Report",
          tr: "6-DoF Monte-Carlo Dağılım & Kararlılık Raporu",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "Run-Time Assurance (Simplex-Architektur) für autonome Luftfahrtsysteme",
          en: "Run-Time Assurance (Simplex Envelope) for Autonomous Flight",
          tr: "Otonom Uçuş için Çalışma Zamanı Güvencesi (Simplex Zarfı)",
        },
        hours: 7,
        impact: {
          de: "Zertifizierbare Autonomie",
          en: "Certifiable Autonomy",
          tr: "Sertifikalandırılabilir Otonomi",
        },
        tools: ["EASA AI Concept Paper", "DO-178C Monitor", "Fallback Controller"],
        mission: {
          de: "Entwirf einen deterministisch zertifizierbaren Sicherheits-Monitor, der bei Grenzwertverletzung sofort von einem KI-Modul auf einen klassischen Regler umschaltet.",
          en: "Design a deterministic DAL-certifiable safety monitor that seamlessly overrides an ML guidance module upon envelope breach.",
          tr: "Uçuş zarfı ihlal edildiğinde ML tabanlı güdüm modülünü anında devre dışı bırakıp klasik kontrolcüye geçen deterministik bir güvenlik monitörü tasarla.",
        },
        artifact: {
          de: "EASA-konformes Run-Time-Assurance-Konzept",
          en: "EASA-Aligned Run-Time Assurance Architecture",
          tr: "EASA Uyumlu Çalışma Zamanı Güvence Mimarisi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Qualifikations-, Test- & Zulassungsprogramm (PDR → CDR → QR)",
          en: "Qualification & Certification Program Leadership (PDR → CDR)",
          tr: "Kalifikasyon & Sertifikasyon Program Liderliği (PDR → CDR)",
        },
        hours: 6,
        impact: {
          de: "Lead Systems / CVE-Pfad",
          en: "Lead Systems / CVE Track",
          tr: "Baş Sistem Mühendisi / CVE Yolu",
        },
        tools: ["Compliance Verification (CVE)", "Test-vs-Analysis Trade-off"],
        mission: {
          de: "Strukturiere einen kostenoptimalen Qualifikationsplan (Analyse vs. Komponentenversuch vs. Großversuch) vom Critical Design Review bis zur Flugfreigabe.",
          en: "Author a cost-optimal qualification plan balancing analysis, coupon testing, and full-scale rig tests from CDR to flight clearance.",
          tr: "Kritik Tasarım İncelemesinden (CDR) uçuş onayına kadar analiz, kupon testi ve tam ölçekli test dengesini kuran maliyet-etkin kalifikasyon planı hazırla.",
        },
        artifact: {
          de: "Certification & Qualification Master Plan",
          en: "Certification & Qualification Master Plan",
          tr: "Sertifikasyon & Kalifikasyon Ana Planı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "NewSpace Satellite & Launch Systems Architect",
          en: "NewSpace Satellite & Launch Systems Architect",
          tr: "NewSpace Uydu & Fırlatma Sistemleri Mimarı",
        },
        overlap: 87,
        salaryDelta: "+16.000 € – 28.000 € / Jahr",
        riskDrop: "-30% Risiko",
        missing: ["ECSS Tailoring", "Rapid Proto-Qualification", "Orbital Thermal/Radiation"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "Autonomous UAS / Defense Systems & Safety Lead",
          en: "Autonomous UAS / Defense Systems & Safety Lead",
          tr: "Otonom İHA (UAS) / Savunma Sistemleri & Güvenlik Lideri",
        },
        overlap: 84,
        salaryDelta: "+18.000 € – 32.000 € / Jahr",
        riskDrop: "-34% Risiko",
        missing: ["STANAG / SORA Certification", "GNSS-Denied Navigation", "Run-Time Assurance"],
        timeframe: { de: "60–75 Tage", en: "60–75 Days", tr: "60–75 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Souveränität",
        level: "Chance",
        title: {
          de: "Europäische Raumfahrt-, Satelliten- & UAS-Programme sorgen für Rekord-Einstellungen in DACH",
          en: "European sovereign space, satellite constellation & UAS budgets drive record DACH hiring",
          tr: "Avrupa egemen uzay, uydu takımyıldızı ve İHA bütçeleri DACH bölgesinde rekor mühendis alımı yaratıyor",
        },
        summary: {
          de: "Cluster rund um München/Oberpfaffenhofen, Bremen, Bodensee und Zürich suchen erfahrene Struktur-, GNC- und Systemingenieure.",
          en: "Hubs around Munich, Bremen, Hamburg, Lake Constance, and Zurich compete intensely for GNC, structure, and MBSE talent.",
          tr: "Münih, Bremen, Hamburg, Konstanz Gölü ve Zürih kümeleri GNC, yapısal analiz ve MBSE uzmanları için yoğun rekabet halinde.",
        },
        action: {
          de: "Prüfe, wie du deine Erfahrung für schnelle NewSpace-/UAS-Entwicklungszyklen (Tailored ECSS) positionierst.",
          en: "Highlight rapid iterative hardware testing alongside formal airworthiness rigor on your engineering profile.",
          tr: "Mühendislik profilinde resmi uçuşa elverişlilik disiplininin yanında çevik donanım doğrulama hızını da öne çıkar.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Zulassung",
        level: "Hoch",
        title: {
          de: "EASA verschärft Leitplanken (Concept Paper Level 1/2) für KI-Komponenten im Cockpit und Drohnenflug",
          en: "EASA formalizes strict assurance guardrails for ML components in cockpit & UAS operations",
          tr: "EASA kokpit ve İHA operasyonlarındaki makine öğrenmesi bileşenleri için katı güvence çerçevesini resmileştiriyor",
        },
        summary: {
          de: "Ingenieure, die klassische DO-178C-Sicherheit mit modernen KI-Absicherungs-Monitoren verbinden, besetzen Schlüsselposten.",
          en: "Engineers who combine classic DO-178C rigor with deterministic ML safety monitors step directly into principal roles.",
          tr: "Klasik DO-178C disiplinini deterministik ML güvenlik monitörleriyle birleştiren mühendisler doğrudan başmühendislik koltuklarına yerleşiyor.",
        },
        action: {
          de: "Lies die Kernprinzipien der EASA-AI-Roadmap zu Datensatz-Qualität und Sicherheits-Envelopes quer.",
          en: "Review the core EASA AI Roadmap principles on dataset assurance and deterministic safety envelopes.",
          tr: "EASA Yapay Zekâ Yol Haritası'nın veri seti güvencesi ve deterministik güvenlik zarfları ilkelerini incele.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Simulation",
        level: "Hoch",
        title: {
          de: "KI-Surrogatmodelle verkürzen aerodynamische & strukturmechanische Vorentwürfe von Wochen auf Minuten",
          en: "Physics-informed ML surrogates compress early aero-structural trade studies from weeks to minutes",
          tr: "Fizik destekli ML vekil modelleri erken aşama aero-yapısal tasarım taramalarını haftalardan dakikalara indiriyor",
        },
        summary: {
          de: "Klassische FEM/CFD verschwindet nicht, verschiebt sich aber auf die hochpräzise End-Verifikation ausgewählter Best-Kandidaten.",
          en: "High-fidelity FEM/CFD stays mandatory for final sign-off while surrogates explore vastly wider design spaces upfront.",
          tr: "Tam kapsamlı FEM/CFD nihai sertifikasyon için zorunlu kalırken vekil modeller başlangıçta çok daha geniş tasarım uzaylarını tarıyor.",
        },
        action: {
          de: "Automatisiere den Export parametrischer FEM-Ergebnisse als saubere Trainings-Tabelle für Response-Surface-Modelle.",
          en: "Script your parametric FEM output into clean tabular datasets ready for response-surface surrogate fitting.",
          tr: "Parametrik FEM çıktılarını tepki yüzeyi (response-surface) vekil modellerine uygun temiz veri tabloları olarak otomatik dışa aktar.",
        },
      },
    ],
    faqs: [
      {
        question: "Wie stark verändert KI den Beruf des Luft- und Raumfahrtingenieurs?",
        answer: "KI wirkt als enormer Beschleuniger im Vorentwurf (Surrogatmodelle, Topologieoptimierung, MBSE-Traceability), ersetzt aber wegen der extremen Sicherheits- und Lufttüchtigkeitsanforderungen (EASA, DO-178C, physische Qualifikation) kaum Ingenieursstellen.",
      },
      {
        question: "Welche Segmente der Luft- und Raumfahrt wachsen im DACH-Raum am schnellsten?",
        answer: "Europäische Trägerraketen & Kleinsatelliten (NewSpace), autonome Verteidigungs- & Aufklärungssysteme (UAS), Triebwerks-Effizienz sowie Avionik & Sichere Flugsteuerung.",
      },
      {
        question: "Was verdienen Luft- und Raumfahrtingenieure im DACH-Raum?",
        answer: "In großen Luftfahrt- und Raumfahrtkonzernen (IG-Metall-Spitzentarife) sowie gut finanzierten NewSpace-Firmen liegen erfahrene Ingenieure meist zwischen 84.000 € und 118.000 €.",
      },
    ],
  }),

  buildCareerRole({
    slug: "medizintechnik-ingenieur",
    category: "engineering",
    badge: "MedTech & MDR",
    title: {
      de: "Medizintechnik-Ingenieur (R&D & Regulatory MDR)",
      en: "Medical Device Engineer (R&D, SaMD & EU MDR)",
      tr: "Biyomedikal & Tıbbi Cihaz Mühendisi (Ar-Ge & AB MDR)",
    },
    summary: {
      de: "Literaturrecherchen für klinische Bewertungen und formale DHF-Vorlagen beschleunigt KI enorm. In den DACH-MedTech-Clustern (Tuttlingen, Erlangen, Lübeck, Basel, Zürich) macht die Doppel-Regulierung aus EU MDR und EU AI Act Ingenieure für IEC 62304, Risikomanagement (ISO 14971) und Geräte-Hardware nahezu unersetzbar.",
      en: "Literature screening for clinical evaluations and routine Design History File formatting accelerate with AI. Across DACH MedTech hubs, dual EU MDR and EU AI Act rules make engineers fluent in IEC 62304, ISO 14971 risk management, and clinical hardware safety virtually irreplaceable.",
      tr: "Klinik değerlendirme literatür taramaları ve rutin tasarım dosyası (DHF) şablonları AI ile hızlanıyor. DACH tıbbi cihaz kümelerinde AB MDR ve EU AI Act çifte regülasyonu; IEC 62304, ISO 14971 risk yönetimi ve klinik donanım güvenliği uzmanlarını neredeyse vazgeçilmez kılıyor.",
    },
    salaryNow: "66.000 €",
    salaryAi: "91.000 €",
    uplift: "+38%",
    shiftBadge: {
      de: "MDR × EU AI Act Doppel-Moat",
      en: "MDR × EU AI Act Dual Moat",
      tr: "MDR × EU AI Act Çifte Kalesi",
    },
    risk: 23,
    tasks: [
      {
        label: {
          de: "PubMed-Literaturscreenings für PMS/PMCF & Design-History-File-Formatierungen erstellen",
          en: "Running PubMed literature screenings for PMS/PMCF & formatting Design History Files",
          tr: "PMS/PMCF için PubMed literatür taramaları yapma ve Tasarım Geçmiş Dosyalarını (DHF) biçimlendirme",
        },
        zone: "automate",
        pct: 79,
        tools: ["Validated QMS AI", "PubMed / EUDAMED Parsers", "Matrix Requirements"],
        move: {
          de: "Automatisiere Literatur-Extraktion und Dokumenten-Querverweise, aber validiere jede klinische Schlussfolgerung selbst.",
          en: "Automate literature extraction and traceability cross-links while personally verifying every clinical safety claim.",
          tr: "Literatür veri çıkarımını ve izlenebilirlik bağlantılarını otomatikleştir; ancak her klinik güvenlik iddiasını bizzat doğrula.",
        },
      },
      {
        label: {
          de: "Standard-Verifikationsprotokolle & Software-Unit-Tests für unkritische Module vorformulieren",
          en: "Drafting standard verification protocols & baseline unit tests for Class A modules",
          tr: "Standart doğrulama protokollerini ve düşük riskli (Sınıf A) modül birim testlerini taslaklama",
        },
        zone: "automate",
        pct: 72,
        tools: ["Polarion / Jama", "C++ / Python Test Gen", "CSV Templates"],
        move: {
          de: "Nutze KI für Testgerüste, dokumentiere die Computerized System Validation (CSV) der eingesetzten Toolkette aber lückenlos.",
          en: "Use codegen for test scaffolding while maintaining strict tool validation records for Notified Body audits.",
          tr: "Test iskeletleri için kod üretiminden yararlan ama Onaylanmış Kuruluş denetimleri için araç doğrulama (CSV) kayıtlarını eksiksiz tut.",
        },
      },
      {
        label: {
          de: "Medizinische Bildgebungs-, Biosignal- & SaMD-Algorithmen (Software as a Medical Device) entwickeln",
          en: "Developing medical imaging, biosignal & SaMD (Software as a Medical Device) algorithms",
          tr: "Tıbbi görüntüleme, biyosinyal ve SaMD (Tıbbi Cihaz Olarak Yazılım) algoritmaları geliştirme",
        },
        zone: "augment",
        pct: 31,
        tools: ["MONAI / PyTorch", "DICOM / HL7 FHIR", "IEC 62304 Class B/C"],
        move: {
          de: "Ein Diagnose-Modell ist erst dann ein Medizinprodukt, wenn Sensitivität über Demografien und Scanner-Hersteller stabil bewiesen ist.",
          en: "A diagnostic model becomes a medical device only when sensitivity holds steady across scanner vendors and patient cohorts.",
          tr: "Bir tanı modeli yalnızca farklı cihaz üreticileri ve hasta gruplarında duyarlılığını kanıtladığında gerçek bir tıbbi cihaza dönüşür.",
        },
      },
      {
        label: {
          de: "Sensorik, Aktorik & elektrische Sicherheit nach IEC 60601-1 für Klinikgeräte auslegen",
          en: "Designing sensors, fluidics/actuators & IEC 60601-1 electrical safety for clinical devices",
          tr: "Klinik cihazlar için sensör, akışkan/aktüatör ve IEC 60601-1 elektriksel güvenlik tasarımı yapma",
        },
        zone: "augment",
        pct: 27,
        tools: ["IEC 60601-1 (MOOP / MOPP)", "Altium / SolidWorks", "Biocompatibility ISO 10993"],
        move: {
          de: "Patientenableitströme im Mikroampere-Bereich und Sterilisierbarkeit (Autoklav/EtO) erfordern tiefes physikalisches Handwerk.",
          en: "Microampere patient leakage currents and autoclave sterilization survivability demand deep physical engineering craft.",
          tr: "Mikroamper düzeyinde hasta kaçak akımları ve otoklav sterilizasyon dayanımı derin fiziksel mühendislik ustalığı gerektirir.",
        },
        selected: false,
      },
      {
        label: {
          de: "Risikomanagement (ISO 14971), Gebrauchstauglichkeit im OP (IEC 62366-1) & Klinische Prüfung leiten",
          en: "Leading ISO 14971 risk management, summative usability in ORs (IEC 62366-1) & clinical studies",
          tr: "ISO 14971 risk yönetimini, ameliyathane kullanılabilirlik testlerini (IEC 62366-1) ve klinik çalışmaları yönetme",
        },
        zone: "moat",
        pct: 8,
        tools: ["ISO 14971 FMEA", "Summative Usability Studies", "Clinical Investigation ISO 14155"],
        move: {
          de: "Summative Usability-Studien mit echtem Klinikpersonal unter Stressbedingungen sind vor jeder Zulassung zwingend vorgeschrieben.",
          en: "Summative human-factors studies with real clinicians under simulated emergency stress remain strictly mandatory.",
          tr: "Gerçek sağlık personeliyle acil durum stresi altında yürütülen doğrulayıcı kullanılabilirlik testleri her onay öncesi yasal zorunluluktur.",
        },
      },
      {
        label: {
          de: "Benannte-Stellen-Audits (TÜV, Dekra), EU-MDR-Konformität & EU-AI-Act-Hochrisiko-Akte verantworten",
          en: "Defending Notified Body audits (TÜV, Dekra), EU MDR Technical Files & High-Risk AI dossiers",
          tr: "Onaylanmış Kuruluş denetimlerini (TÜV, Dekra), AB MDR teknik dosyalarını ve Yüksek Riskli AI onaylarını savunma",
        },
        zone: "moat",
        pct: 7,
        tools: ["EU MDR 2017/745", "EU AI Act Art. 6 / Annex I", "ISO 13485 QMS"],
        move: {
          de: "Wer Entwicklungs-Tiefe UND regulatorische Zulassungssprache gegenüber dem TÜV-Auditor beherrscht, diktiert im MedTech sein Gehalt.",
          en: "Engineers fluent in both R&D physics/code AND Notified Body audit defense practically name their compensation.",
          tr: "Hem Ar-Ge mühendisliğine hem Onaylanmış Kuruluş (TÜV) denetim diline hâkim uzmanlar MedTech sektöründe maaşını kendisi belirler.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Automatisierte Traceability-Matrix (Anforderung ↔ Risiko ↔ Test)",
          en: "Automated Traceability Matrix (Req ↔ Risk ↔ Verification)",
          tr: "Otomatik İzlenebilirlik Matrisi (Gereksinim ↔ Risk ↔ Test)",
        },
        hours: 6,
        impact: {
          de: "Null Audit-Lücken",
          en: "Zero Audit Gaps",
          tr: "Sıfır Denetim Açığı",
        },
        tools: ["Docs-as-Code / Polarion", "ISO 13485 / IEC 62304", "Git"],
        mission: {
          de: "Richte eine CI-Prüfung ein, die jedes Release blockiert, sobald eine Sicherheitsanforderung ohne verlinkte ISO-14971-Maßnahme und bestandenem Test existiert.",
          en: "Build a CI check blocking any release if a safety requirement lacks a linked ISO 14971 control and passing verification test.",
          tr: "Bir güvenlik gereksiniminin bağlı ISO 14971 önlemi ve başarılı doğrulama testi eksikse yayını otomatik durduran CI kapısı kur.",
        },
        artifact: {
          de: "Automatisierte IEC-62304-Traceability-Pipeline",
          en: "Automated IEC 62304 Traceability Pipeline",
          tr: "Otomatik IEC 62304 İzlenebilirlik Hattı",
        },
      },
      {
        phase: 1,
        title: {
          de: "KI-gestütztes Post-Market Surveillance (PMS) & Vigilanz-Radar",
          en: "AI-Assisted Post-Market Surveillance (PMS) & Vigilance Pipeline",
          tr: "AI Destekli Pazar Sonrası Gözetim (PMS) & Vijilans Hattı",
        },
        hours: 6,
        impact: {
          de: "-70 % Screening-Aufwand",
          en: "-70% Screening Effort",
          tr: "-%70 Tarama İş Yükü",
        },
        tools: ["MAUDE / BfArM Databases", "Python NLP", "MEDDEV 2.7/1 Rev 4"],
        mission: {
          de: "Baue ein reproduzierbares Such- und Klassifikations-Skript für Vorkommnismeldungen vergleichbarer Medizinprodukte inklusive Prüfprotokoll.",
          en: "Build a reproducible pipeline scanning public adverse-event registries for predicate-device hazards with human review logs.",
          tr: "Eşdeğer cihazlara ait advers olay kayıtlarını otomatik tarayıp uzman inceleme kaydıyla raporlayan tekrarlanabilir bir hat geliştir.",
        },
        artifact: {
          de: "Validierbares PMS/Literature-Screening-Tool",
          en: "Auditable PMS & Adverse-Event Screening Tool",
          tr: "Denetlenebilir PMS & Olumsuz Olay Tarama Aracı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "SaMD- & Medizin-KI-Validierung (EU AI Act + MDCG)",
          en: "SaMD & Medical AI Validation (EU AI Act + MDCG)",
          tr: "SaMD & Tıbbi Yapay Zekâ Doğrulaması (EU AI Act + MDCG)",
        },
        hours: 9,
        impact: {
          de: "Hochrisiko-KI-Zulassung",
          en: "High-Risk AI Clearance",
          tr: "Yüksek Riskli AI Onay Yetkinliği",
        },
        tools: ["Good Machine Learning Practice", "Subgroup Bias Analysis", "PCCP"],
        mission: {
          de: "Validiere einen diagnostischen Klassifikator auf Subgruppen-Fairness, Out-of-Distribution-Erkennung und Predetermined Change Control Plan.",
          en: "Validate a diagnostic ML model across demographic subgroups, out-of-distribution rejection, and a Predetermined Change Control Plan.",
          tr: "Tanısal bir ML modelini alt grup tarafsızlığı, dağılım dışı veri reddi ve önceden belirlenmiş değişiklik kontrol planıyla (PCCP) doğrula.",
        },
        artifact: {
          de: "Klinischer KI-Validierungs- & PCCP-Bericht",
          en: "Clinical AI Validation & Change-Control Dossier",
          tr: "Klinik AI Doğrulama & Değişiklik Kontrol Dosyası",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Medizinprodukt-Cybersecurity nach MDCG 2019-16 & IEC 81001-5-1",
          en: "Medical Device Cybersecurity (MDCG 2019-16 & IEC 81001-5-1)",
          tr: "Tıbbi Cihaz Siber Güvenliği (MDCG 2019-16 & IEC 81001-5-1)",
        },
        hours: 7,
        impact: {
          de: "Klinik-Netzwerk-Freigabe",
          en: "Hospital InfoSec Sign-Off",
          tr: "Hastane Bilgi Güvenliği Onayı",
        },
        tools: ["SBOM CycloneDX", "STRIDE Threat Model", "HL7 FHIR TLS"],
        mission: {
          de: "Erstelle für ein vernetztes Therapie- oder Diagnosegerät eine automatische SBOM, ein Bedrohungsmodell und die Sicherheits-Risiko-Kopplung.",
          en: "Author an automated SBOM pipeline and STRIDE threat model linked directly into the patient safety risk table.",
          tr: "Ağa bağlı bir tıbbi cihaz için doğrudan hasta güvenliği risk tablosuna bağlanan otomatik SBOM hattı ve STRIDE tehdit modeli oluştur.",
        },
        artifact: {
          de: "IEC-81001-5-1-Cybersecurity-Akte & SBOM",
          en: "IEC 81001-5-1 Cybersecurity File & SBOM",
          tr: "IEC 81001-5-1 Siber Güvenlik Dosyası & SBOM",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "Use-Related Risk Analysis (URRA) & Summative Usability",
          en: "Use-Related Risk Analysis (URRA) & Summative Usability",
          tr: "Kullanım Kaynaklı Risk Analizi (URRA) & Doğrulayıcı Kullanılabilirlik",
        },
        hours: 6,
        impact: {
          de: "Sichere OP-/Klinik-Praxis",
          en: "Safe Clinical Workflows",
          tr: "Güvenli Klinik İş Akışı",
        },
        tools: ["IEC 62366-1", "Hazard-Related Use Scenarios"],
        mission: {
          de: "Identifiziere alle gefährdungsbezogenen Nutzungsszenarien (z. B. Dosis-Verwechslung oder KI-Alarmmüdigkeit) und entwirf einen summativen Prüfplan.",
          en: "Map all hazard-related use scenarios (e.g., dose misentry or AI alarm fatigue) into a summative human-factors test protocol.",
          tr: "Tehlike ilişkili kullanım senaryolarını (ör. doz hatası veya AI alarm yorgunluğu) haritalayıp doğrulayıcı insan faktörleri test protokolü yaz.",
        },
        artifact: {
          de: "IEC-62366-1-Usability-Engineering-File",
          en: "IEC 62366-1 Usability Engineering File",
          tr: "IEC 62366-1 Kullanılabilirlik Mühendisliği Dosyası",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Integrierte Technische Dokumentation (MDR Anhang II/III + AI Act)",
          en: "Unified Technical Documentation (MDR Annex II/III + AI Act)",
          tr: "Birleşik Teknik Dokümantasyon (MDR Ek II/III + AI Act)",
        },
        hours: 7,
        impact: {
          de: "Lead R&D / PRRC-Track",
          en: "Lead R&D / PRRC Track",
          tr: "Ar-Ge Lideri / PRRC Yolu",
        },
        tools: ["MDR Annex II", "PRRC (Art. 15)", "FDA 510(k) Dual Strategy"],
        mission: {
          de: "Entwirf eine schlanke Doppel-Zulassungsstrategie (EU MDR Klasse IIa/IIb + FDA 510(k)), die Nachweise einmal erstellt und doppelt nutzt.",
          en: "Design a streamlined dual-submission architecture satisfying both EU MDR Class IIa/IIb+AI Act and US FDA 510(k) without duplicate rework.",
          tr: "Hem AB MDR Sınıf IIa/IIb + AI Act hem ABD FDA 510(k) gereksinimlerini mükerrer iş yapmadan karşılayan ikili onay mimarisi kur.",
        },
        artifact: {
          de: "EU/US-Zulassungs- & R&D-System-Roadmap",
          en: "Dual EU-MDR / FDA Regulatory & R&D Strategy",
          tr: "Çift Yönlü AB-MDR / FDA Regülasyon & Ar-Ge Stratejisi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Lead Architect Software as a Medical Device (SaMD & Medical AI)",
          en: "Lead Architect Software as a Medical Device (SaMD & Medical AI)",
          tr: "Tıbbi Cihaz Yazılımı & Medikal AI Baş Mimarı (SaMD)",
        },
        overlap: 85,
        salaryDelta: "+18.000 € – 30.000 € / Jahr",
        riskDrop: "-34% Risiko",
        missing: ["IEC 62304 CI/CD", "EU AI Act Annex I", "IEC 81001-5-1 Security"],
        timeframe: { de: "60–75 Tage", en: "60–75 Days", tr: "60–75 Gün" },
      },
      {
        target: {
          de: "PRRC (Verantwortliche Person Art. 15 MDR) / Director Regulatory & R&D",
          en: "PRRC (Person Responsible for Regulatory Compliance) / R&D Lead",
          tr: "PRRC (Mevzuat Uyumundan Sorumlu Kişi) / Ar-Ge & Regülasyon Direktörü",
        },
        overlap: 82,
        salaryDelta: "+20.000 € – 35.000 € / Jahr",
        riskDrop: "-38% Risiko",
        missing: ["Notified Body Negotiation", "Vigilance Liability", "FDA eSTAR / 510(k)"],
        timeframe: { de: "90 Tage", en: "90 Days", tr: "90 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Doppel-Regulierung",
        level: "Kritisch",
        title: {
          de: "Verzahnung von EU MDR und EU AI Act macht Klasse-IIa+-KI-Medizinprodukte zur Königsdisziplin",
          en: "Joint EU MDR and EU AI Act audits turn Class IIa+ AI medical devices into a high-barrier specialty",
          tr: "AB MDR ve EU AI Act ortak denetimleri Sınıf IIa+ yapay zekâlı tıbbi cihazları yüksek giriş engelli bir uzmanlığa dönüştürüyor",
        },
        summary: {
          de: "Hersteller suchen dringend Ingenieure, die R&D-Code und regulatorische Konformitätsbewertung in einer Person vereinen.",
          en: "Manufacturers urgently seek hybrid engineers who bridge ML/embedded code with Notified Body conformity files.",
          tr: "Üreticiler ML/gömülü yazılım ile Onaylanmış Kuruluş uygunluk dosyalarını tek potada birleştirebilen hibrit mühendisler arıyor.",
        },
        action: {
          de: "Prüfe das aktuelle MDCG-Guidance-Dokument zum Zusammenspiel von AI Act und MDR für dein Produktfeld.",
          en: "Review the joint MDCG guidance mapping EU AI Act obligations onto MDR technical documentation.",
          tr: "EU AI Act yükümlülüklerini MDR teknik dosyasıyla eşleştiren güncel MDCG kılavuzunu ürün grubun için incele.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Klinik-IT",
        level: "Hoch",
        title: {
          de: "Krankenhäuser blockieren Medizingeräte ohne lückenlose SBOM & NIS-2-konforme Cybersecurity",
          en: "Hospitals block medical device tenders lacking clean SBOMs and NIS-2 cybersecurity controls",
          tr: "Hastaneler eksiksiz SBOM ve NIS-2 siber güvenlik kontrolleri olmayan tıbbi cihaz ihalelerini reddediyor",
        },
        summary: {
          de: "Klinik-IT-Sicherheit ist vom nachträglichen Beiblatt zum kaufentscheidenden Vergabekriterium geworden.",
          en: "Device cybersecurity has shifted from an afterthought appendix to a hard hospital procurement gate.",
          tr: "Cihaz siber güvenliği sonradan eklenen bir ek belge olmaktan çıkıp hastanelerin kesin satınalma şartına dönüştü.",
        },
        action: {
          de: "Generiere heute testweise eine automatisierte CycloneDX-SBOM aus eurem Firmware-/Software-Build.",
          en: "Generate an automated CycloneDX SBOM from your device firmware or software build today.",
          tr: "Bugün cihaz yazılımı derleme hattından otomatik bir CycloneDX SBOM çıktısı üretip kontrol et.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Standort-Vorteil",
        level: "Chance",
        title: {
          de: "Schweizer & süddeutsche MedTech-Konzerne bauen R&D für OP-Robotik, Diagnostik & Neurotech kräftig aus",
          en: "Swiss and Southern German MedTech leaders expand R&D in surgical robotics, diagnostics & neurotech",
          tr: "İsviçre ve Güney Almanya MedTech liderleri cerrahi robotik, tanı ve nöroteknoloji Ar-Ge yatırımlarını büyütüyor",
        },
        summary: {
          de: "Konjunkturunabhängige Gesundheitsnachfrage macht Medizintechnik zum stabilen Anker gegenüber zyklischer Industrie.",
          en: "Non-cyclical healthcare demand keeps DACH MedTech R&D remarkably resilient against industrial downturns.",
          tr: "Ekonomik dalgalanmalardan bağımsız sağlık talebi DACH tıbbi cihaz Ar-Ge'sini döngüsel sanayi daralmalarına karşı güçlü tutuyor.",
        },
        action: {
          de: "Ergänze dein Profil gezielt um konkrete Normen-Kürzel (IEC 62304, ISO 14971, IEC 60601-1), nach denen Recruiter filtern.",
          en: "List explicit standard codes (IEC 62304, ISO 14971, IEC 60601-1) on your profile that MedTech recruiters filter by.",
          tr: "Profiline MedTech işe alımcılarının doğrudan filtrelediği standart kodlarını (IEC 62304, ISO 14971, IEC 60601-1) açıkça ekle.",
        },
      },
    ],
    faqs: [
      {
        question: "Wie zukunftssicher ist Medizintechnik im Vergleich zu anderen Ingenieurberufen?",
        answer: "Extrem zukunftssicher und konjunkturresistent. Demografischer Wandel sorgt für stetig wachsenden Bedarf, während strenge Zulassungshürden (EU MDR, ISO 13485, IEC 62304) Billig-Kopien und unregulierte KI-Automatisierung zuverlässig abschirmen.",
      },
      {
        question: "Sollte ich mich eher auf R&D (Entwicklung) oder Regulatory Affairs spezialisieren?",
        answer: "Die lukrativste Position liegt genau an der Schnittstelle: Entwicklungsingenieure (Systems, Embedded oder SaMD/AI), die ihre Architektur von Tag 1 an normkonform für MDR und FDA auslegen können.",
      },
      {
        question: "Was verdienen Medizintechnik-Ingenieure in Deutschland und der Schweiz?",
        answer: "In Deutschland liegen erfahrene R&D- und Regulatory-Ingenieure meist zwischen 76.000 € und 102.000 €; in den großen Schweizer MedTech-Clustern (Zug, Zürich, Basel, Bern) häufig bei 115.000 CHF bis 150.000 CHF.",
      },
    ],
  }),

  buildCareerRole({
    slug: "umwelt-nachhaltigkeit-esg",
    category: "engineering",
    badge: "Umwelt & ESG",
    title: {
      de: "Umweltingenieur & Sustainability / CSRD Manager",
      en: "Environmental Engineer & Sustainability / LCA Lead",
      tr: "Çevre Mühendisi & Sürdürülebilirlik / CSRD Yöneticisi",
    },
    summary: {
      de: "Reine ESG-Texter und manuelle Fragebogen-Sammler stehen durch KI und EU-Omnibus-Vereinfachungen unter Druck. Enorm gefragt bleiben dagegen technisch-analytische Umweltingenieure, die Ökobilanzen (ISO 14040 LCA / PCF), ERP-Emissionsdaten, CBAM-Zollbilanzen, BImSchG-Genehmigungen sowie Wasser-, Abwärme- und Kreislauftechnik mit echtem Kosten-ROI verbinden.",
      en: "Slide-only ESG copywriters and manual spreadsheet chasers face heavy pressure from AI and EU Omnibus streamlining. High demand shifts decisively to engineering-minded sustainability specialists owning ISO 14040 LCAs, ERP carbon pipelines, CBAM/Digital Product Passports, industrial permitting, and CapEx-positive resource efficiency.",
      tr: "Yalnızca ESG metni yazan ve elle Excel anketi toplayan roller AI ve AB Omnibus sadeleştirmeleri nedeniyle baskı altında. Buna karşın ISO 14040 yaşam döngüsü analizi (LCA/PCF), ERP entegreli karbon hatları, CBAM sınırda karbon hesapları, çevre izinleri ve maliyet düşüren enerji/su/döngüsellik mühendisliği uzmanları güçlü talep görüyor.",
    },
    salaryNow: "60.000 €",
    salaryAi: "81.000 €",
    uplift: "+35%",
    shiftBadge: {
      de: "Prosa-ESG → LCA, CBAM & Werks-ROI",
      en: "ESG Prose → LCA, CBAM & Plant ROI",
      tr: "ESG Metninden LCA, CBAM & Tesis ROI'sine",
    },
    risk: 38,
    tasks: [
      {
        label: {
          de: "Nachhaltigkeitsberichts-Fließtexte, Lieferanten-Fragebögen & CSRD-Standardkapitel vorformulieren",
          en: "Drafting narrative ESG report chapters, supplier questionnaires & policy boilerplate",
          tr: "Sürdürülebilirlik raporu düz metinlerini, tedarikçi anketlerini ve standart politika bölümlerini yazma",
        },
        zone: "automate",
        pct: 85,
        tools: ["ESRS Reporting Software", "LLM Document Parsers", "EcoVadis Automation"],
        move: {
          de: "Positioniere dich niemals über das Schreiben von Berichtsprosa – dein Wert liegt in prüffähigen Primärdaten und technischer Reduktion.",
          en: "Never anchor your career on writing ESG prose — anchor it on auditable primary data and physical abatement.",
          tr: "Kariyerini asla rapor metni yazmaya dayandırma; denetlenebilir birincil verilere ve fiziksel emisyon/maliyet azaltımına odaklan.",
        },
      },
      {
        label: {
          de: "Strom-, Gas-, Fracht- & Abfallrechnungen manuell in CO₂-Tabellen abtippen",
          en: "Manually typing utility bills, freight invoices & waste slips into carbon spreadsheets",
          tr: "Elektrik, doğalgaz, navlun ve atık faturalarını karbon tablolarına elle girme",
        },
        zone: "automate",
        pct: 82,
        tools: ["Document AI / OCR", "SAP Sustainability Footprint", "Python ETL"],
        move: {
          de: "Automatisiere die Beleg- und ERP-Anbindung vollständig und fokussiere dich auf Emissionsfaktor-Präzision (Primärdaten statt Schätzwerte).",
          en: "Automate invoice/ERP ingestion end-to-end and focus on replacing generic spend factors with verified supplier primary data.",
          tr: "Fatura ve ERP veri çekimini tamamen otomatikleştir; odağını genel katsayılar yerine doğrulanmış birincil tedarikçi verisine çevir.",
        },
      },
      {
        label: {
          de: "Automatisierte Product Carbon Footprints (PCF / ISO 14067) & Digitale Produktpässe aus Stücklisten berechnen",
          en: "Automating BOM-level Product Carbon Footprints (ISO 14067) & Digital Product Passports",
          tr: "Ürün ağacından (BOM) otomatik Ürün Karbon Ayak İzi (ISO 14067) ve Dijital Ürün Pasaportu hesaplama",
        },
        zone: "augment",
        pct: 33,
        tools: ["openLCA / Sphera / SimaPro", "ecoinvent", "Python BOM Mapping"],
        move: {
          de: "Industriekunden verlangen bei Ausschreibungen belastbare Bauteil-PCFs – wer tausende Varianten per Skript bilanziert, ist unersetzbar.",
          en: "Industrial B2B tenders increasingly mandate verified part-level PCFs — scripting LCA across 10,000 SKUs is a superpower.",
          tr: "Endüstriyel B2B ihaleleri parça bazında doğrulanmış karbon ayak izi şart koşuyor; binlerce ürünü betikle hesaplayabilmek büyük güçtür.",
        },
      },
      {
        label: {
          de: "EU-CBAM-Importdaten, Entwaldungsverordnung (EUDR) & Kreislauf-Stoffströme modellieren",
          en: "Modeling EU CBAM carbon border duties, supply-chain traceability & circular material flows",
          tr: "AB Sınırda Karbon (CBAM) vergilerini, tedarik zinciri izlenebilirliğini ve döngüsel malzeme akışlarını modelleme",
        },
        zone: "augment",
        pct: 30,
        tools: ["CBAM Registry Logic", "GIS / Satellite Checks", "Material Flow Analysis"],
        move: {
          de: "Seit 2026 kostet jedes falsch gemeldete Tonne Stahl/Aluminium im CBAM echtes Zollgeld – hier wird Sustainability direkt einkaufsrelevant.",
          en: "With financial CBAM certificates live from 2026, accurate embedded-carbon data directly protects import margins.",
          tr: "2026 itibarıyla mali CBAM sertifikaları devreye girdiğinden doğru gömülü karbon hesabı doğrudan ithalat marjını koruyor.",
        },
        selected: false,
      },
      {
        label: {
          de: "BImSchG-Genehmigungsverfahren, Gewässerschutz, Altlasten & Umwelt-Behördenabnahmen führen",
          en: "Leading BImSchG industrial permitting, water/emissions compliance & authority inspections",
          tr: "Endüstriyel çevre izin süreçlerini (BImSchG), su/emisyon mevzuat uyumunu ve resmi saha denetimlerini yürütme",
        },
        zone: "moat",
        pct: 8,
        tools: ["BImSchG / TA Luft / WHG", "Dispersion Modeling", "On-Site Sampling"],
        move: {
          de: "Kein Fabrikumbau, kein Elektrolyseur und kein Rechenzentrum entsteht in Deutschland ohne wasser- und immissionsschutzrechtliche Genehmigung.",
          en: "Zero plants, electrolyzers, or data centers get built in DACH without binding emissions, noise, and water permits.",
          tr: "DACH bölgesinde bağlayıcı emisyon, gürültü ve su izinleri alınmadan tek bir fabrika, elektrolizör veya veri merkezi bile kurulamaz.",
        },
      },
      {
        label: {
          de: "Wirtschaftliche Dekarbonisierungs-, Abwasser- & Kreislauf-Investitionen (MAC-Kurven) vor Ort umsetzen",
          en: "Executing CapEx-backed plant decarbonization, water reuse & circularity retrofits",
          tr: "Yatırım geri dönüşlü tesis karbonsuzlaştırma, su geri kazanımı ve döngüsel üretim projelerini sahada uygulama",
        },
        zone: "moat",
        pct: 10,
        tools: ["Marginal Abatement Cost Curves", "ISO 50001", "Wirtschaftsprüfer Limited Assurance"],
        move: {
          de: "Maßnahmen, die gleichzeitig CO₂, Abwassergebühren UND Energiekosten senken, überleben jeden Vorstands-Sparkurs.",
          en: "Projects that simultaneously cut carbon, water/waste fees, AND energy spend survive every budget freeze.",
          tr: "Hem karbonu hem su/atık bedellerini hem de enerji faturasını aynı anda düşüren projeler her bütçe kısıntısından güçlenerek çıkar.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Automatisierte ERP-zu-GHG-Datenpipeline (Scope 1–3)",
          en: "Automated ERP-to-GHG Pipeline (Scope 1–3)",
          tr: "Otomatik ERP'den Sera Gazına (Kapsam 1–3) Veri Hattı",
        },
        hours: 7,
        impact: {
          de: "Prüfsichere Primärdaten",
          en: "Audit-Ready Lineage",
          tr: "Denetime Hazır Veri Soyu",
        },
        tools: ["Python / SQL", "GHG Protocol", "ecoinvent Mapping"],
        mission: {
          de: "Verknüpfe Einkaufs- und Materialstammdaten reproduzierbar mit Emissionsfaktoren inklusive lückenlosem Prüfpfad für Wirtschaftsprüfer.",
          en: "Join procurement and material-master tables reproducibly to physical emission factors with an immutable audit trail.",
          tr: "Satınalma ve malzeme ana verilerini fiziksel emisyon katsayılarıyla değiştirilemez denetim izi bırakacak şekilde eşleştir.",
        },
        artifact: {
          de: "Revisionssichere Scope-3-Berechnungspipeline",
          en: "Audit-Proof Scope 3 Calculation Pipeline",
          tr: "Denetime Dayanıklı Kapsam 3 Hesaplama Hattı",
        },
      },
      {
        phase: 1,
        title: {
          de: "ISO 14040/14067 Ökobilanz & Product Carbon Footprint",
          en: "ISO 14040/14067 LCA & Product Carbon Footprint",
          tr: "ISO 14040/14067 Yaşam Döngüsü Analizi (LCA) & Ürün Karbon Ayak İzi",
        },
        hours: 8,
        impact: {
          de: "B2B-Vertriebs-Pflicht",
          en: "B2B Tender Requirement",
          tr: "B2B İhale Zorunluluğu",
        },
        tools: ["openLCA / Brightway2", "Cradle-to-Gate"],
        mission: {
          de: "Modelliere eine vollständige Cradle-to-Gate-Ökobilanz eines Industrieprodukts und identifiziere die Top-3-Material-/Prozess-Hotspots.",
          en: "Model a complete cradle-to-gate LCA for an industrial product and isolate its top 3 material and energy hotspots.",
          tr: "Endüstriyel bir ürün için beşikten kapıya (cradle-to-gate) tam LCA modeli kur ve en büyük 3 malzeme/enerji darboğazını çıkar.",
        },
        artifact: {
          de: "Normkonformer PCF-Bericht & Hotspot-Analyse",
          en: "ISO-Aligned PCF Report & Hotspot Breakdown",
          tr: "ISO Uyumlu PCF Raporu & Darboğaz Analizi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "CBAM-Kostenrechner & Digitaler Produktpass (ESPR)",
          en: "CBAM Financial Exposure & Digital Product Passport",
          tr: "CBAM Maliyet Hesaplayıcısı & Dijital Ürün Pasaportu (ESPR)",
        },
        hours: 7,
        impact: {
          de: "Direkter Einkaufs-Hebel",
          en: "Direct Procurement Savings",
          tr: "Doğrudan Satınalma Tasarrufu",
        },
        tools: ["EU CBAM Rules", "ESPR Data Schema", "Supplier Benchmarks"],
        mission: {
          de: "Berechne die reale CBAM-Zertifikatsbelastung für Stahl-/Alu-Importe verschiedener Lieferländer und zeige kostenoptimale Beschaffungsalternativen.",
          en: "Quantify real CBAM certificate costs across steel/aluminum supplier origins and rank lower-carbon sourcing switches.",
          tr: "Farklı tedarik ülkelerinden gelen çelik/alüminyum ithalatının gerçek CBAM sertifika yükünü hesapla ve düşük karbonlu alternatifleri sırala.",
        },
        artifact: {
          de: "CBAM-Einkaufs- & Produktpass-Entscheidungsmodell",
          en: "CBAM Procurement & Product Passport Model",
          tr: "CBAM Satınalma & Ürün Pasaportu Karar Modeli",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Grenzvermeidungskosten-Kurve (MACC) für Werksinvestitionen",
          en: "Marginal Abatement Cost Curve (MACC) for Plant CapEx",
          tr: "Fabrika Yatırımları için Marjinal Azaltım Maliyet Eğrisi (MACC)",
        },
        hours: 7,
        impact: {
          de: "CFO-Sprache",
          en: "CFO Investment Logic",
          tr: "CFO Yatırım Dili",
        },
        tools: ["NPV / €/tCO2e", "Abwärme / Kreislaufwasser", "Fördermittel BAFA/KfW"],
        mission: {
          de: "Bewerte 8 technische Maßnahmen (Druckluftleckagen, Abwärme, Rezyklat, Wasser-Kreislauf) nach Euro-Kapitalwert pro eingesparter Tonne CO₂.",
          en: "Rank 8 engineering levers (compressed-air leaks, waste heat, recycled feedstock, water reuse) by net Euro NPV per ton abated.",
          tr: "8 teknik önlemi (basınçlı hava kaçağı, atık ısı, geri dönüştürülmüş hammadde, su döngüsü) azaltılan ton başına net Euro getirisine göre sırala.",
        },
        artifact: {
          de: "CFO-reife Grenzvermeidungskosten-Kurve (MACC)",
          en: "Executive Marginal Abatement Cost Curve (MACC)",
          tr: "Üst Yönetim Marjinal Azaltım Maliyet Eğrisi (MACC)",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "BImSchG- & Umwelt-Compliance-Beschleunigung",
          en: "Industrial Permitting (BImSchG) & Environmental Risk Control",
          tr: "Endüstriyel Çevre İzinleri (BImSchG) & Mevzuat Risk Kontrolü",
        },
        hours: 6,
        impact: {
          de: "Standort-Sicherung",
          en: "License to Expand",
          tr: "Tesis Büyüme Ruhsatı",
        },
        tools: ["BImSchG", "TA Luft / TA Lärm", "AwSV / WHG"],
        mission: {
          de: "Erstelle einen strukturierten Genehmigungs- und Grenzwert-Fahrplan für eine Werkserweiterung inklusive kritischer Behördenfristen.",
          en: "Draft a structured permitting and emissions-threshold roadmap for a plant expansion covering noise, air, and water gates.",
          tr: "Fabrika kapasite artışı için gürültü, hava ve su eşiklerini kapsayan yapılandırılmış bir çevre izin yol haritası çıkar.",
        },
        artifact: {
          de: "BImSchG-Genehmigungs- & Auflagen-Matrix",
          en: "Industrial Permitting & Compliance Matrix",
          tr: "Endüstriyel İzin & Mevzuat Uyum Matrisi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Prüfungssichere Sustainability-Architektur (Limited Assurance)",
          en: "Audit-Grade Sustainability Architecture (Limited Assurance)",
          tr: "Bağımsız Denetime Hazır Sürdürülebilirlik Mimarisi",
        },
        hours: 6,
        impact: {
          de: "Head of Sustainability / EHS",
          en: "Head of Sustainability / EHS",
          tr: "Sürdürülebilirlik & Çevre (EHS) Direktörlüğü",
        },
        tools: ["ISAE 3000 / ISSA 5000", "Internal Controls (IKS)"],
        mission: {
          de: "Baue ein internes Kontrollsystem (IKS) für Umwelt- und Produktdaten auf, das der Prüfung durch Big-4-Wirtschaftsprüfer standhält.",
          en: "Design an internal control framework over environmental and product metrics ready for external assurance sign-off.",
          tr: "Çevre ve ürün verileri üzerinde bağımsız denetim onayından tek seferde geçecek bir iç kontrol sistemi (İKS) tasarla.",
        },
        artifact: {
          de: "Assurance-Ready ESG & EHS Governance-Handbuch",
          en: "Assurance-Ready Sustainability & EHS Playbook",
          tr: "Denetime Hazır Sürdürülebilirlik & Çevre Yönetişim Rehberi",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Industrial Decarbonization & LCA Engineering Lead",
          en: "Industrial Decarbonization & LCA Engineering Lead",
          tr: "Endüstriyel Karbonsuzlaştırma & LCA Mühendislik Lideri",
        },
        overlap: 85,
        salaryDelta: "+15.000 € – 26.000 € / Jahr",
        riskDrop: "-35% Risiko",
        missing: ["Python Brightway2 / LCA", "Process Heat / Energy ROI", "Digital Product Passport"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "EHS & Permitting Lead (Rechenzentren, Energie & Pharma)",
          en: "EHS & Permitting Lead (Data Centers, Grid & Pharma)",
          tr: "ÇSG (EHS) & İzin Süreçleri Lideri (Veri Merkezi, Enerji & İlaç)",
        },
        overlap: 80,
        salaryDelta: "+16.000 € – 28.000 € / Jahr",
        riskDrop: "-40% Risiko",
        missing: ["BImSchG Major Projects", "Water/Cooling Rights", "ISO 14001 / 45001"],
        timeframe: { de: "75 Tage", en: "75 Days", tr: "75 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Marktbereinigung",
        level: "Kritisch",
        title: {
          de: "EU-Omnibus-Vereinfachungen lassen reine CSRD-Berichtsberater schrumpfen – Produkt-LCA & CBAM wachsen stark",
          en: "EU Omnibus reporting cuts shrink pure CSRD text consulting while product LCA & CBAM surge",
          tr: "AB Omnibus sadeleştirmeleri salt CSRD metin danışmanlığını daraltırken ürün LCA ve CBAM uzmanlığını büyütüyor",
        },
        summary: {
          de: "Weniger Bürokratie-Prosa bedeutet: Unternehmen bezahlen nur noch für harte Zoll-, Kunden-, Genehmigungs- und Kosteneffekte.",
          en: "Less narrative bureaucracy means firms pay strictly for tariff, customer-tender, permitting, and energy-saving impact.",
          tr: "Bürokratik metin yükünün azalmasıyla şirketler artık yalnızca gümrük vergisi, müşteri ihalesi, izin ve enerji tasarrufu etkisine ödeme yapıyor.",
        },
        action: {
          de: "Richte dein Profil konsequent auf Produkt-Ökobilanzen (PCF), CBAM, Energie/Wasser oder Genehmigungen aus.",
          en: "Pivot your positioning away from generic ESG reporting toward PCF/LCA, CBAM, permitting, or CapEx energy savings.",
          tr: "Konumlandırmanı genel ESG raporlamasından çıkarıp ürün LCA/PCF, CBAM, çevre izinleri veya enerji tasarrufuna kaydır.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Zoll & Einkauf",
        level: "Hoch",
        title: {
          de: "Scharfgeschalteter CBAM-Grenzausgleich macht eingebettete Lieferanten-Emissionen zur harten Einkaufswährung",
          en: "Live EU CBAM border pricing turns supplier embedded emissions into hard procurement cash",
          tr: "Devreye giren AB CBAM sınırda karbon maliyeti tedarikçi emisyonlarını doğrudan nakit satınalma kalemine dönüştürüyor",
        },
        summary: {
          de: "Metall-, Maschinen- und Chemieeinkäufer brauchen Umweltingenieure zur Plausibilitätsprüfung ausländischer Werksdaten.",
          en: "Metals, machinery, and chemical buyers rely on environmental engineers to audit foreign mill emission claims.",
          tr: "Metal, makine ve kimya satınalmacıları yurt dışı fabrika emisyon beyanlarını doğrulamak için çevre mühendislerine güveniyor.",
        },
        action: {
          de: "Prüfe, welche Warengruppen eures Einkaufs unter die aktuellen CBAM-Zolltarifnummern fallen.",
          en: "Check which imported commodity groups in your firm fall under active EU CBAM tariff codes.",
          tr: "Şirketinizin ithal ettiği hangi hammadde gruplarının güncel AB CBAM gümrük kodları kapsamına girdiğini kontrol et.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Infrastruktur",
        level: "Chance",
        title: {
          de: "Genehmigungs-Experten (BImSchG, Wasserrecht) werden zum Nadelöhr für Rechenzentren, Netze & Speicher",
          en: "BImSchG and water-permitting engineers become the prized bottleneck for data centers & grids",
          tr: "Çevre ve su kullanım izni mühendisleri veri merkezleri ve enerji şebekeleri için en kritik uzman haline geliyor",
        },
        summary: {
          de: "Kühlwasserrechte, Notstromaggregate und Lärmschutz entscheiden heute über Milliarden-Standorte.",
          en: "Cooling-water rights, backup-generator emissions, and acoustics now decide billion-euro infrastructure sites.",
          tr: "Soğutma suyu hakları, yedek jeneratör emisyonları ve akustik sınırlar milyar avroluk altyapı yatırımlarının kaderini belirliyor.",
        },
        action: {
          de: "Vertiefe dein Wissen zu immissionsschutzrechtlichen Kurzverfahren bei Infrastruktur- & Industrieprojekten.",
          en: "Brush up on accelerated industrial and infrastructure permitting workflows under German/EU law.",
          tr: "Sanayi ve altyapı yatırımlarında hızlandırılmış çevre ve emisyon izin prosedürlerini derinlemesine incele.",
        },
      },
    ],
    faqs: [
      {
        question: "Bricht der Jobmarkt für Sustainability / ESG durch KI und Regulatorik-Lockerungen ein?",
        answer: "Nur für reine PowerPoint- und Berichts-Generalisten. Technisch ausgebildete Umweltingenieure für Ökobilanzen (LCA/PCF), CBAM, Digital Product Passports, BImSchG-Genehmigungen, Wassertechnik und industrielle Dekarbonisierung sind gefragter denn je.",
      },
      {
        question: "Welche Tools heben Umweltingenieure im Bewerbungsprozess sofort ab?",
        answer: "LCA-Software (openLCA, Sphera, SimaPro, Brightway2/Python), SQL/ERP-Datenverständnis sowie sichere Kenntnis von ISO 14040/14067, ISO 50001 und BImSchG.",
      },
      {
        question: "Was verdienen Umweltingenieure & technische Sustainability Manager im DACH-Raum?",
        answer: "Während reine Reporting-Rollen oft bei 52.000 € bis 62.000 € liegen, erreichen spezialisierte LCA-, EHS-, Genehmigungs- und Dekarbonisierungs-Leads in der Industrie 78.000 € bis 102.000 €.",
      },
    ],
  }),

  buildCareerRole({
    slug: "technischer-redakteur",
    category: "engineering",
    badge: "Tech-Doku & Normen",
    title: {
      de: "Technischer Redakteur (Maschinenrichtlinie & Doku)",
      en: "Technical Writer & Information Architect (Machinery & Docs)",
      tr: "Teknik Yazar & Bilgi Mimarı (Makine Direktifi & Dokümantasyon)",
    },
    summary: {
      de: "Reines Ausformulieren von Handbuch-Kapiteln und Rohübersetzungen übernimmt KI zu über 80 % – klassische Text-Redakteure haben eines der höchsten Automatisierungsrisiken. Wer sich jedoch zum Information Architect entwickelt (XML-Redaktionssysteme, iiRDS-Wissensgraphen für Service-KI, haftungssichere Warnhinweise nach EU-Maschinenverordnung), steigt zum KI-Wissensarchitekten des Maschinenbaus auf.",
      en: "Drafting linear manual prose and raw translations is 80%+ automated — traditional page writers face high displacement risk. Yet specialists evolving into Information Architects owning XML/CCMS component models, iiRDS knowledge graphs for service AI, and legally binding EU Machinery safety warnings become indispensable.",
      tr: "Doğrusal kullanım kılavuzu yazımı ve ham çeviriler %80'in üzerinde otomatikleşiyor; klasik metin yazarları yüksek risk altında. Ancak XML içerik yönetim sistemleri (CCMS), servis AI sistemlerini besleyen iiRDS bilgi grafikleri ve AB Makine Tüzüğü uyarınca hukuki sorumluluk taşıyan güvenlik uyarıları mimarisine geçenler kilit konuma yükseliyor.",
    },
    salaryNow: "55.000 €",
    salaryAi: "75.000 €",
    uplift: "+36%",
    shiftBadge: {
      de: "Texter → Knowledge & CE Architect",
      en: "Writer → Knowledge & CE Architect",
      tr: "Yazardan Bilgi & CE Mimarisine",
    },
    risk: 62,
    tasks: [
      {
        label: {
          de: "Standard-Bedienungsabläufe, Release Notes & UI-Beschreibungen aus Vorlagen ausformulieren",
          en: "Writing routine step-by-step operating instructions, release notes & UI descriptions",
          tr: "Rutin adım adım kullanım talimatlarını, sürüm notlarını ve arayüz açıklamalarını yazma",
        },
        zone: "automate",
        pct: 87,
        tools: ["Controlled-Language LLMs", "Docs-as-Code AI", "Congree / Acrolinx"],
        move: {
          de: "Lass Rohtexte strikt nach Terminologie-Datenbank generieren und investiere keine Stunde mehr in leeres Umformulieren.",
          en: "Generate first drafts strictly constrained by your terminology database instead of typing routine steps from scratch.",
          tr: "Rutin adımları sıfırdan yazmak yerine terminoloji veritabanıyla sınırlandırılmış ilk taslakları otomatik üret.",
        },
      },
      {
        label: {
          de: "Mehrsprachige Übersetzungs-Pakete & Terminologie-Vorabprüfungen koordinieren",
          en: "Coordinating multilingual translation batches & routine terminology pre-checks",
          tr: "Çok dilli çeviri paketlerini ve rutin terminoloji ön kontrollerini koordine etme",
        },
        zone: "automate",
        pct: 89,
        tools: ["DeepL / RWS Trados AI", "Termbase Gateways", "TMS Automation"],
        move: {
          de: "Ersetze manuelles Agentur-Ping-Pong durch automatisierte Neural-Translation-Pipelines mit geprüfter Fachterminologie.",
          en: "Replace manual agency back-and-forth with glossary-enforced neural translation pipelines and targeted spot audits.",
          tr: "Manuel çeviri trafiğini onaylı terim sözlüğü dayatan otomatik çeviri hatları ve hedefli kalite denetimiyle değiştir.",
        },
      },
      {
        label: {
          de: "Modulare XML-Taxonomien (CCMS / DITA) & Variantenlogik für 1.000+ Maschinenkonfigurationen bauen",
          en: "Designing modular XML/DITA taxonomies (CCMS) & variant logic across 1,000+ machine configs",
          tr: "1.000+ makine varyantı için modüler XML/DITA taksonomileri (CCMS) ve varyant kuralları tasarlama",
        },
        zone: "augment",
        pct: 34,
        tools: ["SCHEMA ST4 / IXIASOFT / Paligo", "DITA XML", "BOM-Driven Publishing"],
        move: {
          de: "Wenn eine Seriennummer aus SAP exakt die passende Betriebsanleitung erzeugt, hast du echte Engineering-Hebelwirkung gebaut.",
          en: "Auto-assembling an exact serial-number manual straight from the SAP BOM creates massive industrial leverage.",
          tr: "SAP ürün ağacından seri numarasına özel kullanım kılavuzunu hatasız üreten modüler yapı kurmak büyük mühendislik kaldıracıdır.",
        },
      },
      {
        label: {
          de: "Strukturierte Metadaten (iiRDS) & halluzinationsfreie Wissensbasen für Service-Techniker-KI kuratieren",
          en: "Structuring iiRDS metadata & hallucination-free knowledge graphs for field-service AI",
          tr: "Saha servis AI asistanları için iiRDS üst verileri ve halüsinasyonsuz bilgi grafikleri kurgulama",
        },
        zone: "augment",
        pct: 29,
        tools: ["iiRDS Standard (tekom)", "RAG Chunking by Topic", "Ontology / RDF"],
        move: {
          de: "Ein unstrukturierter 800-Seiten-PDF-Ordner lässt jeden Service-Chatbot gefährlich halluzinieren – dein XML/iiRDS-Modell löst das.",
          en: "Dumping 800-page PDFs into RAG makes service bots hallucinate dangerous fixes — your iiRDS topic graph prevents it.",
          tr: "800 sayfalık ham PDF'leri RAG sistemine atmak servis botlarına tehlikeli onarımlar uydurtur; senin iiRDS konu grafiğin bunu önler.",
        },
        selected: false,
      },
      {
        label: {
          de: "Haftungssichere Sicherheits- & Warnhinweise nach EU-Maschinenverordnung 2023/1230 & IEC/IEEE 82079-1 abnehmen",
          en: "Signing off legally compliant safety warnings under EU Machinery Regulation 2023/1230 & IEC 82079-1",
          tr: "AB Makine Tüzüğü 2023/1230 ve IEC/IEEE 82079-1 uyarınca hukuki geçerliliği olan güvenlik uyarılarını onaylama",
        },
        zone: "moat",
        pct: 11,
        tools: ["EU 2023/1230 Digital Docs", "IEC/IEEE 82079-1", "ANSI Z535.6 / ISO 12100"],
        move: {
          de: "Fehlerhafte Betriebsanleitungen gelten rechtlich als Konstruktions-/Instruktionsfehler mit voller Produkthaftung.",
          en: "Defective safety instructions constitute a legal product defect carrying full corporate liability in Europe.",
          tr: "Hatalı güvenlik talimatları Avrupa hukukunda doğrudan ürün kusuru sayılır ve tam tazminat sorumluluğu doğurur.",
        },
      },
      {
        label: {
          de: "Restrisiken direkt an realen Prototypen mit Konstruktion & CE-Koordinatoren erheben",
          en: "Extracting residual hazards hands-on from physical prototypes alongside R&D & CE leads",
          tr: "Fiziksel prototipler üzerinde Ar-Ge ve CE sorumlularıyla birlikte artık riskleri bizzat tespit etme",
        },
        zone: "moat",
        pct: 9,
        tools: ["ISO 12100 Risk Assessment", "Workshop Prototyping", "Lockout/Tagout (LOTO)"],
        move: {
          de: "Welche Quetschstelle beim Wartungseingriff am Sondermaschinen-Prototyp entsteht, sieht man nur an der echten Anlage.",
          en: "Spotting a hidden crush or stored-energy hazard during maintenance teardown happens only on the physical machine.",
          tr: "Bakım sökümü sırasında gizli sıkışma veya birikmiş enerji tehlikesini fark etmek yalnızca fiziksel makine başında mümkündür.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "Docs-as-Code, Git-Pipelines & automatisierte Stil-/Terminologie-Gates",
          en: "Docs-as-Code, Git CI & Automated Terminology Gates",
          tr: "Docs-as-Code, Git CI & Otomatik Terminoloji Kapıları",
        },
        hours: 6,
        impact: {
          de: "Null Terminologie-Drift",
          en: "Zero Term Drift",
          tr: "Sıfır Terim Sapması",
        },
        tools: ["Vale Linter", "Git / Markdown / AsciiDoc", "Termbase JSON"],
        mission: {
          de: "Baue eine Git-Pipeline mit Vale-Regeln, die verbotene Synonyme, unpräzise Warnwörter und Stilbrüche automatisch im Pull Request markiert.",
          en: "Set up a Git CI pipeline using Vale rules that automatically flags banned synonyms and ambiguous safety verbs on every PR.",
          tr: "Her PR'da yasaklı eş anlamlıları ve belirsiz güvenlik ifadelerini otomatik yakalayan Vale tabanlı bir Git CI hattı kur.",
        },
        artifact: {
          de: "Automatisierte Docs-as-Code-Linter-Pipeline",
          en: "Automated Docs-as-Code Terminology CI Repo",
          tr: "Otomatik Docs-as-Code Terminoloji CI Deposu",
        },
      },
      {
        phase: 1,
        title: {
          de: "Digitale Betriebsanleitung nach EU-Maschinenverordnung 2023/1230",
          en: "Digital Instructions Compliance (EU Machinery Reg 2023/1230)",
          tr: "AB Makine Tüzüğü 2023/1230 Dijital Kılavuz Uyumluluğu",
        },
        hours: 6,
        impact: {
          de: "Pflicht ab Jan. 2027",
          en: "Mandatory Jan 2027",
          tr: "Ocak 2027 Yasal Zorunluluk",
        },
        tools: ["EU 2023/1230 Art. 10", "IEC/IEEE 82079-1", "Offline Download Rules"],
        mission: {
          de: "Erstelle die rechtssichere Checkliste und Bereitstellungs-Architektur für digitale Betriebsanleitungen (inkl. 10-Jahres-Verfügbarkeit & Papier-Grundsicherheit).",
          en: "Design a legally compliant digital-manual delivery architecture satisfying 10-year retention and printed quick-safety rules.",
          tr: "10 yıl erişilebilirlik ve basılı temel güvenlik şartlarını karşılayan yasal uyumlu dijital kılavuz sunum mimarisi hazırla.",
        },
        artifact: {
          de: "EU-2023/1230-Digital-Doku-Compliance-Leitfaden",
          en: "EU 2023/1230 Digital Manual Compliance Spec",
          tr: "AB 2023/1230 Dijital Kılavuz Uyum Spesifikasyonu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "iiRDS-Metadatenmodell & Topic-basiertes XML/CCMS",
          en: "iiRDS Semantic Metadata & Topic-Based XML/CCMS",
          tr: "iiRDS Anlamsal Üst Veri & Konu Tabanlı XML/CCMS",
        },
        hours: 8,
        impact: {
          de: "Maschinenlesbares Wissen",
          en: "Machine-Readable Docs",
          tr: "Makine Tarafından Okunabilir Bilgi",
        },
        tools: ["iiRDS", "DITA / CCMS", "Component Taxonomy"],
        mission: {
          de: "Zerlege ein monolithisches Wartungshandbuch in atomare Funktions-, Fehler- und Sicherheits-Topics mit sauberer iiRDS-Klassifikation.",
          en: "Refactor a monolithic maintenance manual into atomic task, fault, and hazard topics enriched with iiRDS metadata.",
          tr: "Tek parça bir bakım kılavuzunu iiRDS üst verileriyle zenginleştirilmiş atomik görev, arıza ve tehlike modüllerine ayır.",
        },
        artifact: {
          de: "iiRDS-paketiertes Komponenten-Wissensmodell",
          en: "iiRDS-Packaged Modular Topic Repository",
          tr: "iiRDS Paketli Modüler İçerik Deposu",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Halluzinationssicherer Service-KI-Assistent auf geprüften Doku-Topics",
          en: "Hallucination-Safe Field-Service AI Grounded in CCMS Topics",
          tr: "Onaylı CCMS Modüllerine Dayalı Halüsinasyonsuz Saha Servis AI Asistanı",
        },
        hours: 9,
        impact: {
          de: "Enormer After-Sales-Wert",
          en: "High After-Sales ROI",
          tr: "Yüksek Satış Sonrası Servis Değeri",
        },
        tools: ["Metadata-Filtered RAG", "Strict Citations", "Safety Guardrails"],
        mission: {
          de: "Baue einen Retrieval-Prototyp, der Antworten streng auf den exakten Maschinentyp filtert und Sicherheitswarnungen niemals kürzt.",
          en: "Build a metadata-filtered retrieval prototype locked to exact machine serial variants that always surfaces verbatim safety blocks.",
          tr: "Yanıtları tam makine varyantına göre filtreleyen ve güvenlik uyarılarını asla kısaltmadan birebir gösteren bir erişim prototipi kur.",
        },
        artifact: {
          de: "Variantensicherer Service-Knowledge-Bot & Eval-Set",
          en: "Variant-Locked Service Knowledge Assistant & Eval",
          tr: "Varyant Kilitli Servis Bilgi Asistanı & Eval Paketi",
        },
        dependsOnIndex: [2],
      },
      {
        phase: 3,
        title: {
          de: "Schnittstelle Risikobeurteilung (ISO 12100) ↔ Instruktionssicherheit",
          en: "Bridging ISO 12100 Risk Assessment ↔ Instructional Safety",
          tr: "ISO 12100 Risk Değerlendirmesi ↔ Güvenlik Talimatı Entegrasyonu",
        },
        hours: 6,
        impact: {
          de: "CE-Haftungsschutz",
          en: "Product-Liability Shield",
          tr: "Ürün Sorumluluğu Kalkanı",
        },
        tools: ["ISO 12100", "SAFE-Methode", "ANSI Z535.6"],
        mission: {
          de: "Verknüpfe jedes offene Restrisiko aus der Konstruktions-Risikobeurteilung lückenlos mit einem normgerechten Warnhinweis-Baustein.",
          en: "Link every residual hazard from engineering's ISO 12100 risk file traceably to a verified SAFE-compliant warning module.",
          tr: "Mühendislik ISO 12100 risk dosyasındaki her artık tehlikeyi doğrulanmış uyarı modülleriyle izlenebilir şekilde bağla.",
        },
        artifact: {
          de: "Restrisiko-zu-Warnhinweis-Traceability-Matrix",
          en: "Residual-Risk-to-Warning Traceability Matrix",
          tr: "Artık Riskten Güvenlik Uyarısına İzlenebilirlik Matrisi",
        },
        dependsOnIndex: [1, 3],
      },
      {
        phase: 3,
        title: {
          de: "Enterprise Knowledge Architecture & Druckkosten-Eliminierung",
          en: "Enterprise Knowledge Architecture & Print-Cost ROI",
          tr: "Kurumsal Bilgi Mimarisi & Baskı/Çeviri Maliyeti ROI'si",
        },
        hours: 6,
        impact: {
          de: "Head of Information Architecture",
          en: "Lead Information Architect",
          tr: "Bilgi Mimarisi Liderliği Yolu",
        },
        tools: ["CCMS TCO", "Service MTTR Metrics", "Digital Portal"],
        mission: {
          de: "Rechne den Business Case für die Umstellung von Print-/PDF-Handbüchern auf ein digitales Kunden- & Service-Wissensportal durch.",
          en: "Model the hard Euro ROI of shifting from printed/PDF binders to an iiRDS-powered customer & technician knowledge portal.",
          tr: "Basılı ve PDF klasörlerden iiRDS tabanlı dijital müşteri ve teknisyen bilgi portalına geçişin net Euro getirisini hesapla.",
        },
        artifact: {
          de: "Business Case: Smart Documentation & Service-KI",
          en: "Executive Business Case: Smart Docs & Service AI",
          tr: "Yönetici İş Vakası: Akıllı Dokümantasyon & Servis AI",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Enterprise Knowledge & AI Context Architect",
          en: "Enterprise Knowledge & AI Context Architect",
          tr: "Kurumsal Bilgi & AI Bağlam Mimarı",
        },
        overlap: 80,
        salaryDelta: "+16.000 € – 28.000 € / Jahr",
        riskDrop: "-45% Risiko",
        missing: ["iiRDS / Knowledge Graphs", "RAG Metadata Evaluation", "Docs-as-Code CI"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "CE-Koordinator & Product Compliance Specialist (Maschinenbau)",
          en: "CE Coordinator & Machinery Product Compliance Specialist",
          tr: "CE Koordinatörü & Makine Ürün Uyum Uzmanı",
        },
        overlap: 82,
        salaryDelta: "+14.000 € – 24.000 € / Jahr",
        riskDrop: "-48% Risiko",
        missing: ["EU Machinery Reg 2023/1230", "ISO 12100 Risk Assessment", "Conformity Files"],
        timeframe: { de: "60–75 Tage", en: "60–75 Days", tr: "60–75 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Gesetzes-Stichtag",
        level: "Kritisch",
        title: {
          de: "EU-Maschinenverordnung (ab 20.01.2027) erlaubt digitale Betriebsanleitungen – unter strengen Auflagen",
          en: "EU Machinery Regulation (Jan 20, 2027) permits digital manuals under strict legal conditions",
          tr: "20 Ocak 2027'de yürürlüğe girecek AB Makine Tüzüğü sıkı yasal şartlarla dijital kullanım kılavuzlarına izin veriyor",
        },
        summary: {
          de: "Tausende DACH-Maschinenbauer stellen gerade panisch ihre Dokumentationsprozesse um – Experten für digitale Auslieferung fehlen.",
          en: "Thousands of DACH machine builders are rushing to overhaul manual delivery workflows before the January cutoff.",
          tr: "Binlerce DACH makine üreticisi Ocak son tarihinden önce kılavuz sunum süreçlerini yenilemek için uzman arıyor.",
        },
        action: {
          de: "Prüfe heute, ob eure digitalen Handbücher offline speicherbar und für 10 Jahre über feste URLs erreichbar sind.",
          en: "Verify today that your digital manuals are downloadable offline and backed by 10-year persistent URLs.",
          tr: "Dijital kılavuzlarınızın çevrimdışı indirilebilir ve 10 yıl kalıcı bağlantılarla erişilebilir olduğunu bugün doğrula.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Rollenwandel",
        level: "Kritisch",
        title: {
          de: "Agenturen für reine Text- & Übersetzungs-Dienstleistungen verlieren bis zu 50 % Auftragsvolumen",
          en: "Pure manual copywriting and translation vendors lose up to 50% of legacy volume",
          tr: "Salt metin yazımı ve çeviri hizmeti veren ajanslar geleneksel iş hacimlerinin %50'ye varan kısmını kaybediyor",
        },
        summary: {
          de: "Wer nach Seitenpreis oder Wortanzahl abrechnet, verliert – wer Datenmodelle, CCMS und CE-Sicherheit liefert, gewinnt.",
          en: "Billing by word or page count is collapsing; billing for CCMS architecture, iiRDS, and CE compliance thrives.",
          tr: "Kelime veya sayfa başına ücretlendirme çöküyor; CCMS mimarisi, iiRDS ve CE uyumu sunanlar ise hızla büyüyor.",
        },
        action: {
          de: "Streiche „Texterstellung“ als Hauptpunkt aus deinem CV und betone Strukturierung, Normen & Wissensarchitektur.",
          en: "Replace 'manual writing' at the top of your CV with XML/CCMS architecture, iiRDS, and CE compliance.",
          tr: "Özgeçmişinin üst kısmındaki 'metin yazarlığı' vurgusunu XML/CCMS mimarisi, iiRDS ve CE uyumuyla değiştir.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Service-KI",
        level: "Chance",
        title: {
          de: "Technische Redakteure werden zu den besten Knowledge Engineers für industrielle KI-Assistenten",
          en: "Technical writers emerge as top Knowledge Engineers for industrial field-service AI",
          tr: "Teknik yazarlar endüstriyel saha servis AI sistemleri için en başarılı Bilgi Mühendislerine dönüşüyor",
        },
        summary: {
          de: "Niemand im Unternehmen versteht Informationsstruktur, Variantenlogik und kontrollierte Sprache besser als du.",
          en: "Nobody inside an engineering firm understands variant taxonomy and unambiguous terminology better than you.",
          tr: "Bir mühendislik şirketinde varyant taksonomisini ve hatasız terminolojiyi senden daha iyi anlayan kimse yok.",
        },
        action: {
          de: "Biete eurem IT-/KI-Team aktiv strukturierte XML-/iiRDS-Exporte statt flacher PDFs für deren RAG-Projekt an.",
          en: "Offer your IT/AI team clean XML/iiRDS exports instead of flat PDFs for their internal RAG assistant.",
          tr: "Şirket içi RAG projesi yürüten BT/AI ekibine düz PDF yerine temiz XML/iiRDS veri dışa aktarımları sun.",
        },
      },
    ],
    faqs: [
      {
        question: "Wird der Beruf des Technischen Redakteurs durch KI abgeschafft?",
        answer: "Die reine Schreib- und Übersetzungsarbeit schrumpft massiv (hohes Automatisierungsrisiko von über 60 %). Gleichzeitig entsteht großer Bedarf an Information Architects und CE-Spezialisten, die Redaktionssysteme (CCMS), iiRDS-Metadaten für KI-Systeme und haftungssichere Sicherheitsdokumentation nach EU-Maschinenverordnung verantworten.",
      },
      {
        question: "Welche Weiterbildung lohnt sich für Technische Redakteure 2026 am meisten?",
        answer: "iiRDS / Wissensgraphen für RAG-Systeme, Docs-as-Code (Git, CI-Linter), sowie CE-Koordination / Risikobeurteilung nach ISO 12100 und EU-Maschinenverordnung 2023/1230.",
      },
      {
        question: "Wie stark steigt das Gehalt beim Wechsel zum Information Architect oder CE-Spezialisten?",
        answer: "Während klassische Redakteure oft zwischen 48.000 € und 58.000 € liegen, verdienen Information Architects, CCMS-Consultants und CE-Compliance-Spezialisten im DACH-Raum meist 70.000 € bis 88.000 €.",
      },
    ],
  }),

  buildCareerRole({
    slug: "netzwerk-it-infrastruktur",
    category: "tech",
    badge: "IT & Netze",
    title: {
      de: "Netzwerk- & IT-Infrastruktur-Spezialist (KRITIS)",
      en: "Network & Critical Infrastructure Engineer (NIS-2 / KRITIS)",
      tr: "Ağ & Kritik BT Altyapı Uzmanı (KRITIS / NIS-2)",
    },
    summary: {
      de: "Manuelles Switch-Abtippen per CLI und einfache Helpdesk-VPN-Tickets werden per NetDevOps automatisiert. Gleichzeitig machen NIS-2-Gesetz, BSI-KRITIS-Auflagen, OT/IT-Werkssegmentierung (IEC 62443), Zero-Trust-Architekturen und physische Glasfaser-/Rechenzentrums-Hochverfügbarkeit erfahrene Netzwerker im DACH-Raum zu hochbezahlten Sicherheitsgaranten.",
      en: "Manual switch-by-switch CLI typing and basic VPN tickets automate via NetDevOps. Simultaneously, NIS-2 law, BSI KRITIS mandates, factory OT/IT segmentation (IEC 62443), Zero-Trust fabrics, and physical data-center high availability make senior network engineers vital DACH guardians.",
      tr: "Anahtarlara tek tek CLI komutu yazma ve basit VPN talepleri NetDevOps ile otomatikleşiyor. Aynı zamanda NIS-2 yasası, kritik altyapı (KRITIS) denetimleri, fabrika OT/BT ağ ayrımı (IEC 62443), Sıfır Güven mimarisi ve fiziksel veri merkezi sürekliliği deneyimli ağ uzmanlarını DACH bölgesinde kilit güvence haline getiriyor.",
    },
    salaryNow: "64.000 €",
    salaryAi: "86.000 €",
    uplift: "+34%",
    shiftBadge: {
      de: "CLI-Admin → NetDevOps & KRITIS",
      en: "CLI Admin → NetDevOps & KRITIS",
      tr: "CLI Yöneticisinden NetDevOps & KRITIS'e",
    },
    risk: 29,
    tasks: [
      {
        label: {
          de: "Einzelne VLANs, Standard-Firewall-Regeln & Switch-Ports manuell per SSH/CLI eintippen",
          en: "Manually typing routine VLAN changes, basic firewall rules & port configs over SSH/CLI",
          tr: "Rutin VLAN değişikliklerini, temel güvenlik duvarı kurallarını ve port ayarlarını SSH/CLI üzerinden elle yazma",
        },
        zone: "automate",
        pct: 81,
        tools: ["Ansible", "NetBox Source-of-Truth", "Terraform / Nornir"],
        move: {
          de: "Verbanne manuelle „Snowflake-Switches“ – treibe jede Änderung versioniert und vorab geprüft aus NetBox und Git aus.",
          en: "Ban manual 'snowflake' switch edits — push every change version-controlled from NetBox and Git.",
          tr: "Elle değiştirilen tutarsız cihaz ayarlarına son ver; her değişikliği NetBox ve Git üzerinden versiyonlu olarak dağıt.",
        },
      },
      {
        label: {
          de: "Standard-SNMP-Alerts sichten, Zertifikats-Abläufe prüfen & IP-Tabellen in Excel pflegen",
          en: "Triaging noisy SNMP alerts, tracking expiring TLS certs & maintaining Excel IP sheets",
          tr: "Gürültülü SNMP alarmlarını ayıklama, sertifika sürelerini takip etme ve Excel IP listeleri tutma",
        },
        zone: "automate",
        pct: 84,
        tools: ["ACME / Cert-Manager", "NetBox IPAM", "AIOps Log Correlation"],
        move: {
          de: "Ersetze Excel-IP-Listen durch ein sauberes IPAM (NetBox) und automatisiere Zertifikats-Rollouts restlos.",
          en: "Retire Excel IP spreadsheets in favor of NetBox IPAM and automate certificate renewals 100%.",
          tr: "Excel IP tablolarını NetBox IPAM ile değiştir ve sertifika yenilemelerini %100 otomatikleştir.",
        },
      },
      {
        label: {
          de: "Zero-Trust-Mikrosegmentierung & strikte IT/OT-Trennung zwischen Büro, Cloud & Werkshalle bauen",
          en: "Architecting zero-trust microsegmentation & strict IT/OT firewalls across office, cloud & plant",
          tr: "Ofis, bulut ve fabrika sahası arasında Sıfır Güven mikro-segmentasyonu ve sıkı BT/OT ağ ayrımı kurma",
        },
        zone: "augment",
        pct: 29,
        tools: ["IEC 62443 Zones & Conduits", "EVPN-VXLAN", "Palo Alto / Fortinet / ZTNA"],
        move: {
          de: "Eine Ransomware-Infektion im Office-Netz darf niemals die SPS-Fertigungslinie erreichen – saubere Segmentierung rettet Existenzen.",
          en: "An office phishing breach must never reach factory PLCs — clean zone segmentation saves entire mid-market firms.",
          tr: "Ofis ağındaki bir fidye yazılımı asla fabrika PLC hatlarına sıçramamalıdır; temiz bölge ayrımı şirketlerin varlığını kurtarır.",
        },
      },
      {
        label: {
          de: "Netzwerk-Simulation (Digital Twin) & automatisierte Pre-Change-Checks für BGP/OSPF-Rollouts nutzen",
          en: "Running network digital twins & automated pre-change routing validation (BGP/EVPN)",
          tr: "Ağ dijital ikizi ve BGP/EVPN yönlendirme değişiklikleri öncesi otomatik doğrulama kullanma",
        },
        zone: "augment",
        pct: 32,
        tools: ["Batfish", "Containerlab", "Streaming Telemetry (gNMI)"],
        move: {
          de: "Simuliere Routing- und Firewall-Änderungen vor dem Wartungsfenster mathematisch durch, statt nachts um 3 Uhr zu schwitzen.",
          en: "Verify routing and ACL changes mathematically inside Containerlab/Batfish before touching live core routers at 3 AM.",
          tr: "Gece yarısı canlı omurga yönlendiricilerine dokunmadan önce yönlendirme ve erişim kurallarını Containerlab/Batfish ile doğrula.",
        },
        selected: false,
      },
      {
        label: {
          de: "BSI IT-Grundschutz, NIS-2-Risikomanagement & KRITIS-Prüfungen (§8a BSIG) verantworten",
          en: "Leading BSI IT-Grundschutz, NIS-2 compliance & statutory KRITIS audits (§8a BSIG)",
          tr: "BSI IT-Grundschutz, NIS-2 uyumu ve yasal kritik altyapı (KRITIS) denetimlerini yürütme",
        },
        zone: "moat",
        pct: 9,
        tools: ["BSI IT-Grundschutz", "NIS-2 Umsetzungsgesetz", "BGP RPKI / DDoS Scrubbing"],
        move: {
          de: "Über 30.000 deutsche Unternehmen fallen neu unter NIS-2 – haftungsrelevante Netzsicherheit lässt sich nicht auslagern.",
          en: "With ~30,000 German entities swept into NIS-2 scope, statutory network resilience carries personal executive liability.",
          tr: "Almanya'da yaklaşık 30.000 kurumun NIS-2 kapsamına girmesiyle ağ dayanıklılığı doğrudan üst yönetim sorumluluğu taşıyor.",
        },
      },
      {
        label: {
          de: "Physische Rechenzentrums-Redundanz, Glasfaser-Wegeführung, Wi-Fi-6E/7-Ausleuchtung & Major-Outages leiten",
          en: "Owning physical dual-path fiber, data-center interconnects, RF site surveys & major outages",
          tr: "Fiziksel yedekli fiber hatları, veri merkezi bağlantılarını, saha RF ölçümlerini ve büyük kesinti müdahalesini yönetme",
        },
        zone: "moat",
        pct: 7,
        tools: ["DWDM / Dark Fiber", "Ekahau RF Design", "Packet Capture (Wireshark) Root Cause"],
        move: {
          de: "Wenn ein Bagger die Glasfaser kappt oder Stahlregale das Lager-WLAN stören, zählt harte Physik- und Paket-Erfahrung.",
          en: "When a backhoe severs fiber or steel warehouse racks kill scanner Wi-Fi, physical RF and packet-level mastery rules.",
          tr: "Bir iş makinesi fiberi kopardığında veya çelik depo rafları el terminali Wi-Fi sinyalini kestiğinde fiziksel RF ve paket analizi ustalığı konuşur.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "NetBox als Single Source of Truth + Ansible-Rollout",
          en: "NetBox Source-of-Truth + Idempotent Ansible Rollouts",
          tr: "Tek Doğruluk Kaynağı NetBox + İdempotent Ansible Dağıtımı",
        },
        hours: 7,
        impact: {
          de: "Null Tippfehler am Switch",
          en: "Zero CLI Typos",
          tr: "Sıfır CLI Yazım Hatası",
        },
        tools: ["NetBox", "Ansible", "Jinja2 / Git"],
        mission: {
          de: "Modelliere Standorte, VLANs und IP-Netze in NetBox und rolle Switch-/Firewall-Konfigurationen vollautomatisch per Git-PR aus.",
          en: "Model sites, VLANs, and prefixes in NetBox and deploy switch/firewall configs automatically through Git pull requests.",
          tr: "Lokasyonları, VLAN'ları ve IP bloklarını NetBox'ta modelleyip anahtar/güvenlik duvarı ayarlarını Git PR üzerinden otomatik dağıt.",
        },
        artifact: {
          de: "Git-gesteuerte NetDevOps-Pipeline mit NetBox",
          en: "Git-Driven NetDevOps Pipeline Backed by NetBox",
          tr: "NetBox Destekli Git Tabanlı NetDevOps Hattı",
        },
      },
      {
        phase: 1,
        title: {
          de: "Lokaler Netzwerk-Digital-Twin mit Containerlab",
          en: "Local Network Digital Twin with Containerlab",
          tr: "Containerlab ile Yerel Ağ Dijital İkizi",
        },
        hours: 7,
        impact: {
          de: "Risikofreie Change-Tests",
          en: "Risk-Free Change Testing",
          tr: "Riske Girmeden Değişiklik Testi",
        },
        tools: ["Containerlab", "FRRouting / Arista cEOS / SR Linux", "Batfish"],
        mission: {
          de: "Baue eine mehrstufige Leaf-Spine-Topologie in Containerlab nach und prüfe Failover sowie ACL-Erreichbarkeit automatisiert vor jedem Rollout.",
          en: "Spin up a multi-node Leaf-Spine topology in Containerlab and assert failover plus ACL reachability automatically.",
          tr: "Containerlab üzerinde çok düğümlü bir Leaf-Spine topolojisi kurup yedeklilik geçişini ve ACL erişimini otomatik doğrula.",
        },
        artifact: {
          de: "Reproduzierbares Containerlab-Testnetz",
          en: "Reproducible Containerlab Validation Topology",
          tr: "Tekrarlanabilir Containerlab Doğrulama Topolojisi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "IT/OT-Werkssegmentierung nach IEC 62443",
          en: "Industrial IT/OT Network Segmentation (IEC 62443)",
          tr: "IEC 62443 Endüstriyel BT/OT Ağ Segmentasyonu",
        },
        hours: 8,
        impact: {
          de: "Ransomware-Stopp fürs Werk",
          en: "Plant Ransomware Shield",
          tr: "Fabrika Fidye Yazılımı Kalkanı",
        },
        tools: ["IEC 62443-3-3", "Industrial DMZ", "Deep Packet Inspection (OPC UA/Profinet)"],
        mission: {
          de: "Entwirf ein Zonen- und Conduit-Modell inkl. Industrial-DMZ und sicherem Fernwartungszugang für einen Produktionsstandort.",
          en: "Architect an IEC 62443 Zones-and-Conduits blueprint with an industrial DMZ and zero-trust vendor remote access.",
          tr: "Bir üretim tesisi için endüstriyel DMZ ve sıfır güven tedarikçi uzak erişimi içeren IEC 62443 bölge-kanal mimarisi tasarla.",
        },
        artifact: {
          de: "IEC-62443-Zonenkonzept & Firewall-Regelwerk",
          en: "IEC 62443 Segmentation Blueprint & Rule Matrix",
          tr: "IEC 62443 Segmentasyon Planı & Kural Matrisi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Zero-Trust Network Access (ZTNA) & IPv6-Dual-Stack",
          en: "Zero-Trust Network Access (ZTNA) & Modern IPv6",
          tr: "Sıfır Güven Ağ Erişimi (ZTNA) & Modern IPv6 Mimarisi",
        },
        hours: 7,
        impact: {
          de: "Ablösung alter VPN-Risiken",
          en: "Retire Legacy Flat VPNs",
          tr: "Eski Düz VPN Risklerine Son",
        },
        tools: ["ZTNA / SASE", "802.1X NAC", "IPv6 / BGP RPKI"],
        mission: {
          de: "Ersetze einen flachen Voll-Tunnel-VPN-Zugang durch identitäts- und gerätegeprüften Applikationszugriff nach Least-Privilege.",
          en: "Replace a flat full-tunnel corporate VPN with posture-checked, identity-aware least-privilege application access.",
          tr: "Tüm ağa açık eski kurumsal VPN yapısını cihaz sağlığı ve kimlik doğrulamalı en az yetkili uygulama erişimiyle değiştir.",
        },
        artifact: {
          de: "Zero-Trust-Migrations- & NAC-Konzept",
          en: "Zero-Trust VPN-Replacement Architecture",
          tr: "Sıfır Güven VPN Dönüşüm Mimarisi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 3,
        title: {
          de: "NIS-2 / KRITIS Resilienz-, DDoS- & Notfall-Übung",
          en: "NIS-2 / KRITIS Resilience, Out-of-Band & Recovery Drill",
          tr: "NIS-2 / KRITIS Dayanıklılık, Bant Dışı Yönetim & Kurtarma Tatbikatı",
        },
        hours: 7,
        impact: {
          de: "Gesetzliche Prüfungsreife",
          en: "Statutory Audit Pass",
          tr: "Yasal Denetim Başarısı",
        },
        tools: ["Out-of-Band LTE/Console", "Offline Config Backups", "BSI Meldepflicht"],
        mission: {
          de: "Baue ein isoliertes Out-of-Band-Management-Netz und ein Cold-Start-Wiederanlauf-Runbook für den Fall eines kompletten AD-/Core-Ausfalls.",
          en: "Design an isolated out-of-band management network and cold-start recovery runbook surviving total AD/core compromise.",
          tr: "Tam Active Directory veya omurga çökmesi durumunda ayakta kalan izole bant dışı (Out-of-Band) yönetim ağı ve kurtarma rehberi kur.",
        },
        artifact: {
          de: "KRITIS-Netzwerk-Wiederanlaufplan (BCM)",
          en: "KRITIS Network Black-Start Recovery Playbook",
          tr: "KRITIS Ağ Sıfırdan Ayağa Kalkma (Black-Start) Rehberi",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "Hochleistungs-Rechenzentrums- & KI-Cluster-Fabric (RoCEv2 / 400G)",
          en: "High-Speed Data Center & AI Cluster Fabric (EVPN / RoCEv2)",
          tr: "Yüksek Hızlı Veri Merkezi & AI Küme Ağı (EVPN / RoCEv2)",
        },
        hours: 6,
        impact: {
          de: "Principal Network Architect",
          en: "Principal Network Architect",
          tr: "Baş Ağ Mimarı (Principal) Yolu",
        },
        tools: ["EVPN-VXLAN", "Lossless Ethernet / RoCEv2", "Hybrid Cloud BGP"],
        mission: {
          de: "Skizziere ein verlustfreies Hochgeschwindigkeits-Fabric inkl. Multi-Homing und redundanter Cloud-Direct-Connect-Anbindung.",
          en: "Architect a lossless multi-homed Leaf-Spine fabric paired with redundant private cloud interconnects.",
          tr: "Yedekli özel bulut bağlantılarıyla birleşen kayıpsız (lossless) çoklu bağlı bir Leaf-Spine veri merkezi ağı tasarla.",
        },
        artifact: {
          de: "Next-Gen Data-Center- & Hybrid-WAN-Referenzdesign",
          en: "Next-Gen Data-Center & Hybrid-WAN Reference Spec",
          tr: "Yeni Nesil Veri Merkezi & Hibrit WAN Referans Tasarımı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "OT / Industrial Cybersecurity & KRITIS Architect",
          en: "OT / Industrial Cybersecurity & KRITIS Architect",
          tr: "OT / Endüstriyel Siber Güvenlik & KRITIS Mimarı",
        },
        overlap: 85,
        salaryDelta: "+18.000 € – 30.000 € / Jahr",
        riskDrop: "-40% Risiko",
        missing: ["IEC 62443 Audits", "NIS-2 Governance", "OT Intrusion Detection (Nozomi/Claroty)"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "Hybrid-Cloud & AI Data-Center Network Architect",
          en: "Hybrid-Cloud & AI Data-Center Network Architect",
          tr: "Hibrit Bulut & AI Veri Merkezi Ağ Mimarı",
        },
        overlap: 82,
        salaryDelta: "+20.000 € – 34.000 € / Jahr",
        riskDrop: "-36% Risiko",
        missing: ["Terraform / NetDevOps", "AWS/Azure Transit Routing", "RoCEv2 / 400G Fabrics"],
        timeframe: { de: "60–75 Tage", en: "60–75 Days", tr: "60–75 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "NIS-2-Welle",
        level: "Kritisch",
        title: {
          de: "NIS-2-Umsetzung zwingt tausende Mittelständler, Kliniken & Stadtwerke zu strikter Netzwerk-Segmentierung",
          en: "NIS-2 enforcement forces thousands of mid-market plants, clinics & utilities to segment flat networks",
          tr: "NIS-2 yaptırımları binlerce üretim tesisini, hastaneyi ve altyapı kurumunu düz ağlarını bölmeye zorluyor",
        },
        summary: {
          de: "Historisch gewachsene „Alles-sieht-alles“-Netze fallen durch jede Sicherheitsprüfung – Umbauprojekte laufen auf Hochtouren.",
          en: "Legacy flat Layer-2 networks fail every cyber-insurance and NIS-2 check, sparking multi-year redesign projects.",
          tr: "Her cihazın birbirini gördüğü eski düz ağlar siber sigorta ve NIS-2 denetimlerinde kalıyor; yıllar sürecek dönüşüm projeleri başlıyor.",
        },
        action: {
          de: "Prüfe heute, ob Backup-Server, Management-Interfaces (iLO/iDRAC) und Produktions-SPS strikt vom Office-VLAN getrennt sind.",
          en: "Verify today that backup storage, BMC/iDRAC interfaces, and plant PLCs sit completely isolated from office VLANs.",
          tr: "Yedekleme sunucularının, donanım yönetim portlarının (iLO/iDRAC) ve üretim PLC'lerinin ofis ağından tamamen ayrıldığını bugün doğrula.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "KI-Rechenzentren",
        level: "Chance",
        title: {
          de: "Regionaler Rechenzentrums-Ausbau (Frankfurt, Berlin, Zürich, Wien) treibt Gehälter für BGP/EVPN- & Glasfaser-Profis",
          en: "DACH data-center boom across Frankfurt, Zurich, Berlin & Vienna lifts EVPN & optical-fiber pay",
          tr: "Frankfurt, Zürih, Berlin ve Viyana veri merkezi yatırımları EVPN ve optik fiber uzmanlarının maaşlarını yükseltiyor",
        },
        summary: {
          de: "Jeder GPU-Cluster und jede Sovereign Cloud steht und fällt mit verlustfreien Hochgeschwindigkeits-Netzen.",
          en: "Every sovereign cloud zone and GPU cluster depends on ultra-low-latency lossless Leaf-Spine networking.",
          tr: "Her egemen bulut bölgesi ve GPU kümesi ultra düşük gecikmeli kayıpsız Leaf-Spine ağ mimarisine dayanıyor.",
        },
        action: {
          de: "Baue ein kurzes EVPN-VXLAN-Labor in Containerlab auf, falls du bisher nur klassisches Spanning-Tree betreut hast.",
          en: "Build a quick EVPN-VXLAN lab in Containerlab if your experience so far is purely traditional Spanning Tree.",
          tr: "Deneyimin yalnızca klasik Spanning Tree düzeyindeyse Containerlab üzerinde hızlı bir EVPN-VXLAN laboratuvarı kur.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Automatisierung",
        level: "Hoch",
        title: {
          de: "NetDevOps (Git + NetBox + Ansible) löst manuelle Wartungsfenster-Tipparbeit im Enterprise-Netzwerk ab",
          en: "NetDevOps (Git + NetBox + Ansible) replaces manual midnight CLI changes across enterprise networks",
          tr: "NetDevOps (Git + NetBox + Ansible) kurumsal ağlarda gece yarısı elle CLI komutu yazma dönemini kapatıyor",
        },
        summary: {
          de: "80 % aller großen Netzwerkausfälle entstehen durch menschliche Konfigurationsfehler ohne Vorab-Validierung.",
          en: "Roughly 80% of major network outages trace back to unvalidated manual configuration edits.",
          tr: "Büyük ağ kesintilerinin yaklaşık %80'i önceden doğrulanmamış manuel yapılandırma hatalarından kaynaklanıyor.",
        },
        action: {
          de: "Automatisiere zuerst das reine Auslesen und Versionieren aller laufenden Switch-/Firewall-Configs in ein privates Git-Repo.",
          en: "Start safely by automating read-only nightly config backups and diffs of all network gear into a private Git repo.",
          tr: "İlk güvenli adım olarak tüm ağ cihazlarının salt okunur gecelik yapılandırma yedeklerini ve farklarını özel bir Git deposuna aktar.",
        },
      },
    ],
    faqs: [
      {
        question: "Macht die Cloud klassische Netzwerk- und Infrastruktur-Spezialisten überflüssig?",
        answer: "Ganz im Gegenteil: Standorte, Kliniken, Werke, WLAN/5G-Campusnetze, Glasfaser-Anbindungen und hybride Cloud-Routings verschwinden nicht in die Luft. Durch NIS-2, KRITIS und OT-Security ist der Bedarf im DACH-Raum höher als vor zehn Jahren.",
      },
      {
        question: "Welche Skills unterscheiden einen Systemadministrator (55k €) von einem Infrastruktur-Architekten (90k €+)?",
        answer: "Automatisierung per NetDevOps (NetBox, Ansible, Terraform), modernes Routing (BGP, EVPN-VXLAN), Zero-Trust-/OT-Segmentierung (IEC 62443) sowie KRITIS-/NIS-2-Prüfungserfahrung.",
      },
      {
        question: "Wo werden Netzwerk-Spezialisten im DACH-Raum besonders gut bezahlt?",
        answer: "Bei KRITIS-Betreibern (Energieversorger, Finanzsektor, große Klinikverbünde), Rechenzentrums-/Carrier-Betreibern, Industriekonzernen und spezialisierten Security-Systemhäusern (häufig 78.000 € bis 105.000 €).",
      },
    ],
  }),

  buildCareerRole({
    slug: "erp-crm-dynamics-consultant",
    category: "tech",
    badge: "CRM & ERP",
    title: {
      de: "CRM / Salesforce & Microsoft Dynamics Consultant",
      en: "CRM / Salesforce & Microsoft Dynamics 365 Consultant",
      tr: "CRM / Salesforce & Microsoft Dynamics 365 Danışmanı",
    },
    summary: {
      de: "Felder anlegen, einfache Flows zusammenklicken und Standard-Apex/PowerFX-Snippets schreiben übernehmen Plattform-Copilots rasant. Spitzengehälter zahlen DACH-Unternehmen für Consultants, die komplexe Quote-to-Cash-/CPQ-Prozesse, saubere ERP-Synchronisation (SAP ↔ CRM), rechtssichere Vertriebs-/Service-KI-Agenten (Agentforce / Copilot Studio) und Datenqualität verantworten.",
      en: "Creating custom fields, clicking basic flows, and writing routine Apex/PowerFX snippets automate rapidly. Top DACH rates go to consultants owning complex Quote-to-Cash (CPQ) logic, lossless SAP-to-CRM integration, governed Agentforce/Copilot Studio rollouts, and master-data architecture.",
      tr: "Özel alan açma, basit akışlar tıklama ve rutin Apex/PowerFX kodları yazma hızla otomatikleşiyor. DACH şirketleri en yüksek ücretleri; karmaşık Tekliften Tahsilata (CPQ) süreçlerini, kayıpsız SAP-CRM entegrasyonunu, denetimli Agentforce/Copilot Studio ajanlarını ve ana veri mimarisini yöneten danışmanlara ödüyor.",
    },
    salaryNow: "71.000 €",
    salaryAi: "98.000 €",
    uplift: "+38%",
    shiftBadge: {
      de: "Click-Admin → Revenue & Agent Architect",
      en: "Click-Admin → Revenue & Agent Architect",
      tr: "Panel Yöneticisinden Gelir & Ajan Mimarisine",
    },
    risk: 37,
    tasks: [
      {
        label: {
          de: "Standard-Felder, Seitenlayouts, Validierungsregeln & einfache Flow-/Power-Automate-Ketten klicken",
          en: "Clicking together custom fields, page layouts, validation rules & simple Flow chains",
          tr: "Özel alanlar, sayfa düzenleri, doğrulama kuralları ve basit Flow/Power Automate zincirleri oluşturma",
        },
        zone: "automate",
        pct: 83,
        tools: ["Salesforce Agentforce / Einstein", "Dynamics Copilot", "Metadata API"],
        move: {
          de: "Verkaufe keine Stunden mehr fürs Anlegen von Feldern – liefere saubere Datenmodelle und automatisierte DevOps-Deployments.",
          en: "Stop billing hours for clicking custom fields — deliver clean data models and automated CI/CD metadata pipelines.",
          tr: "Alan açmak için saat faturalamayı bırak; temiz veri modelleri ve otomatik CI/CD üst veri dağıtım hatları sun.",
        },
      },
      {
        label: {
          de: "Routine-Apex/Plugin-Boilerplate, Testklassen & Benutzerhandbücher tippen",
          en: "Writing boilerplate Apex/C# plugins, unit-test stubs & end-user training guides",
          tr: "Standart Apex/C# eklenti iskeletleri, birim testi şablonları ve son kullanıcı kılavuzları yazma",
        },
        zone: "automate",
        pct: 79,
        tools: ["Agentforce for Developers", "GitHub Copilot", "Scribe / WalkMe"],
        move: {
          de: "Nutze Codegen für Boilerplate, aber prüfe Governor-Limits, Bulk-Verarbeitung (10.000+ Datensätze) und Security-Sharing hart selbst.",
          en: "Generate boilerplate fast, then rigorously audit governor limits, bulkification, and record-sharing rules yourself.",
          tr: "Hazır kod iskeletlerini hızla üret; ancak platform limitlerini (governor limits), toplu veri işlemeyi ve paylaşım kurallarını bizzat denetle.",
        },
      },
      {
        label: {
          de: "Autonome Service- & Sales-Agenten (Agentforce / Copilot Studio) sicher an Produktivdaten anbinden",
          en: "Governing autonomous sales & service agents (Agentforce / Copilot Studio) on live CRM data",
          tr: "Otonom satış ve müşteri hizmetleri ajanlarını (Agentforce / Copilot Studio) canlı CRM verisine güvenle bağlama",
        },
        zone: "augment",
        pct: 32,
        tools: ["Salesforce Data Cloud + Agentforce", "Microsoft Copilot Studio", "Dataverse"],
        move: {
          de: "Ein Kundenservice-Agent ist nur dann produktionsreif, wenn Berechtigungen, Kulanz-Limits und DSGVO-Einwilligungen wasserdicht greifen.",
          en: "A customer-facing CRM agent goes live only when refund limits, sharing permissions, and GDPR consents hold airtight.",
          tr: "Müşteriye dokunan bir CRM ajanı yalnızca iade limitleri, kayıt yetkileri ve GDPR izinleri su geçirmez olduğunda canlıya çıkabilir.",
        },
      },
      {
        label: {
          de: "Bidirektionale Integration zwischen CRM (Salesforce / Dynamics) & ERP (SAP / Business Central) designen",
          en: "Designing bidirectional sync across CRM (Salesforce / Dynamics) & ERP (SAP / BC / F&O)",
          tr: "CRM (Salesforce / Dynamics) ile ERP (SAP / Business Central / F&O) arasında çift yönlü entegrasyon tasarlama",
        },
        zone: "augment",
        pct: 30,
        tools: ["MuleSoft / Azure Integration Services", "Event-Driven Sync", "Master Data Management"],
        move: {
          de: "Kundenstamm-, Preislisten- und Verfügbarkeits-Synchronisation zwischen CRM und ERP ist die lukrativste Baustelle im DACH-Markt.",
          en: "Keeping account masters, tiered B2B pricing, and stock availability synced between CRM and SAP is pure DACH gold.",
          tr: "Müşteri ana verisini, kademeli B2B fiyat listelerini ve stok durumunu CRM ile SAP arasında senkron tutmak DACH pazarında altın değerindedir.",
        },
        selected: false,
      },
      {
        label: {
          de: "Mehrstufige B2B-Konfigurations-, Rabatt- & Vertragslogik (CPQ / Quote-to-Cash) im Maschinenbau modellieren",
          en: "Modeling complex industrial B2B configuration, discounting & Quote-to-Cash (CPQ) processes",
          tr: "Karmaşık endüstriyel B2B ürün yapılandırma, iskonto ve Tekliften Tahsilata (CPQ) süreçlerini modelleme",
        },
        zone: "moat",
        pct: 12,
        tools: ["Salesforce Revenue Cloud / CPQ", "Dynamics 365 Project/Supply Chain", "Pricing Governance"],
        move: {
          de: "Wie ein deutscher Anlagenbauer Sondermaschinen inkl. Wartungsvertrag, Währungsrisiko und Margenfreigabe kalkuliert, versteht kein Standard-Template.",
          en: "How a DACH machinery exporter prices custom lines, SLA bundles, and margin approvals never fits a generic template.",
          tr: "Bir DACH makine ihracatçısının özel üretim hatlarını, bakım sözleşmelerini ve marj onaylarını nasıl fiyatlandırdığı hiçbir hazır şablona sığmaz.",
        },
      },
      {
        label: {
          de: "Internationale Landesgesellschaften, Betriebsräte & Vertriebsleiter auf einen sauberen Prozess einigen",
          en: "Aligning country subsidiaries, works councils & sales VPs onto one harmonized CRM standard",
          tr: "Ülke iştiraklerini, işçi konseylerini ve satış liderlerini tek bir uyumlu CRM standardında uzlaştırma",
        },
        zone: "moat",
        pct: 9,
        tools: ["Global Template Governance", "BetrVG §87 Compliance", "Adoption Change Management"],
        move: {
          de: "CRM-Projekte scheitern selten an der Technik, sondern an Vertriebsboykott, Dubletten-Wildwuchs und Leistungsüberwachungs-Ängsten.",
          en: "CRM rollouts rarely fail over code — they fail over rep boycotts, duplicate chaos, and works-council surveillance fears.",
          tr: "CRM projeleri nadiren kod yüzünden batar; asıl başarısızlık satış ekibi direnci, mükerrer veri kaosu ve performans izleme çekincelerinden doğar.",
        },
      },
    ],
    roadmap: [
      {
        phase: 1,
        title: {
          de: "CRM-DevOps: Git-basierte Metadata-Pipelines statt Change-Sets",
          en: "CRM DevOps: Git Metadata Pipelines Over Manual Change Sets",
          tr: "CRM DevOps: Manuel Paketler Yerine Git Üst Veri Hatları",
        },
        hours: 6,
        impact: {
          de: "Saubere Releases",
          en: "Zero-Clobber Releases",
          tr: "Çakışmasız Temiz Yayınlar",
        },
        tools: ["SFDX / Gearset / Copado", "Power Platform ALM / Azure DevOps", "Git"],
        mission: {
          de: "Stelle eine manuelle Klick-Deployment-Strecke auf versionierte Pull Requests mit automatisierten Berechtigungs- und Test-Checks um.",
          en: "Migrate manual click-deployments to Git-backed pull requests running automated unit and permission-set checks.",
          tr: "Manuel tıklamalı ortam geçişlerini otomatik birim ve yetki seti kontrolleri çalıştıran Git PR hatlarına taşı.",
        },
        artifact: {
          de: "Automatisierte Salesforce/Dynamics ALM-Pipeline",
          en: "Automated CRM ALM / CI-CD Pipeline",
          tr: "Otomatik CRM ALM / CI-CD Dağıtım Hattı",
        },
      },
      {
        phase: 1,
        title: {
          de: "Dubletten-Bereinigung & Datenqualitäts-Architektur für KI-Readiness",
          en: "Master-Data Deduplication & CRM AI-Readiness Audit",
          tr: "Ana Veri Tekilleştirme & CRM AI Hazırlık Denetimi",
        },
        hours: 6,
        impact: {
          de: "Verlässliche KI & Pipeline",
          en: "Trusted Pipeline & AI",
          tr: "Güvenilir Satış Hattı & AI",
        },
        tools: ["Matching Rules", "DUNS / Handelsregister API", "Field-Level Security"],
        mission: {
          de: "Bereinige Account-/Kontakt-Hierarchien systematisch und schließe zu weit geöffnete Sharing-Regeln, bevor ein KI-Copilot aktiviert wird.",
          en: "Audit account hierarchies, deduplicate records via registry IDs, and tighten overshared records before enabling AI search.",
          tr: "AI aramasını açmadan önce müşteri hiyerarşilerini denetle, ticaret sicil numaralarıyla kayıtları tekilleştir ve aşırı açık yetkileri kapat.",
        },
        artifact: {
          de: "CRM Data-Hygiene & Sharing-Security-Audit",
          en: "CRM Data Hygiene & Sharing Security Audit",
          tr: "CRM Veri Hijyeni & Paylaşım Güvenliği Denetimi",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 2,
        title: {
          de: "Gesteuerte Service-/Vertriebs-Agenten (Agentforce / Copilot Studio)",
          en: "Governed Service & Sales Agents (Agentforce / Copilot Studio)",
          tr: "Denetimli Satış & Servis Ajanları (Agentforce / Copilot Studio)",
        },
        hours: 9,
        impact: {
          de: "Top-Kundenwunsch 2026",
          en: "#1 Client Ask 2026",
          tr: "2026'nın 1 Numaralı Müşteri Talebi",
        },
        tools: ["Agentforce / Copilot Studio", "Deterministic Actions", "Guardrail Evals"],
        mission: {
          de: "Baue einen Service-Agenten für Auftragsstatus & Retouren, der streng innerhalb definierter Euro-Kulanzgrenzen handelt und sauber eskaliert.",
          en: "Build an order-status and returns agent strictly bounded by Euro goodwill caps, record permissions, and human handoff rules.",
          tr: "Belirli Euro jest limitleri, kayıt yetkileri ve canlı temsilciye devir kurallarıyla sınırlandırılmış bir sipariş/iade ajanı kur.",
        },
        artifact: {
          de: "Produktionsreifer CRM-Agent-Pilot inkl. Sicherheits-Tests",
          en: "Governed CRM Agent Pilot & Adversarial Test Suite",
          tr: "Denetimli CRM Ajan Pilotu & Güvenlik Test Paketi",
        },
        dependsOnIndex: [1],
      },
      {
        phase: 2,
        title: {
          de: "Ereignisgesteuerte CRM-↔-ERP-Integration (Quote-to-Order)",
          en: "Event-Driven CRM-to-ERP Integration (Quote-to-Order)",
          tr: "Olay Güdümlü CRM-ERP Entegrasyonu (Tekliften Siparişe)",
        },
        hours: 8,
        impact: {
          de: "Kein Medienbruch",
          en: "Zero Manual Re-Entry",
          tr: "Sıfır Manuel Veri Girişi",
        },
        tools: ["Platform Events / Dataverse Webhooks", "OData / REST", "Idempotency Keys"],
        mission: {
          de: "Entwirf eine fehlertolerante Übergabe gewonnener CRM-Angebote in ERP-Kundenaufträge inkl. Dead-Letter-Queue und Retry-Handling.",
          en: "Architect an idempotent Quote-to-ERP-Order integration complete with correlation IDs, retry queues, and error alerting.",
          tr: "Kazanılan CRM tekliflerini korelasyon kimlikleri ve hata kuyruklarıyla kayıpsız şekilde ERP siparişine dönüştüren idempotent entegrasyon tasarla.",
        },
        artifact: {
          de: "Idempotentes Quote-to-Cash-Integrations-Blueprint",
          en: "Idempotent Quote-to-Cash Integration Blueprint",
          tr: "İdempotent Tekliften Tahsilata Entegrasyon Taslağı",
        },
        dependsOnIndex: [0],
      },
      {
        phase: 3,
        title: {
          de: "B2B-CPQ- & Margen-Steuerung für komplexe Produktportfolios",
          en: "Industrial B2B CPQ & Margin-Guardrail Architecture",
          tr: "Endüstriyel B2B CPQ & Marj Koruma Mimarisi",
        },
        hours: 7,
        impact: {
          de: "Direkter EBIT-Hebel",
          en: "Direct EBIT Impact",
          tr: "Doğrudan Kârlılık (EBIT) Etkisi",
        },
        tools: ["CPQ Rules Engine", "Margin Approval Matrix", "Subscription / SLA Billing"],
        mission: {
          de: "Modelliere ein technisches Regelwerk für Produktbündel, Staffelrabatte und mehrstufige Deckungsbeitrags-Freigaben.",
          en: "Model a CPQ ruleset governing technical compatibility, volume tiers, and automated contribution-margin approvals.",
          tr: "Teknik uyumluluk kurallarını, hacim iskontolarını ve otomatik katkı payı onaylarını yöneten bir CPQ kurgusu modelle.",
        },
        artifact: {
          de: "CPQ- & Pricing-Governance-Prototyp",
          en: "B2B CPQ & Margin-Approval Reference Model",
          tr: "B2B CPQ & Marj Onay Referans Modeli",
        },
        dependsOnIndex: [2, 3],
      },
      {
        phase: 3,
        title: {
          de: "DSGVO-, Betriebsrats- & Lizenz-FinOps-Architektur",
          en: "GDPR, Works-Council & CRM License FinOps Strategy",
          tr: "GDPR, İşçi Konseyi & CRM Lisans FinOps Stratejisi",
        },
        hours: 6,
        impact: {
          de: "Principal Solution Architect",
          en: "Principal Solution Architect",
          tr: "Principal Çözüm Mimarı Yolu",
        },
        tools: ["Consent Data Model", "License Tiering", "BetrVG Betriebsvereinbarung"],
        mission: {
          de: "Optimiere Lizenzmix + KI-Consumption-Credits über 500 Nutzer und dokumentiere ein betriebsratsfähiges Aktivitäts-Logging-Konzept.",
          en: "Optimize seat tiers plus AI consumption credits across 500 users paired with a works-council-compliant logging spec.",
          tr: "500 kullanıcı genelinde lisans tiplerini ve AI tüketim kredilerini optimize edip işçi konseyi uyumlu kayıt politikası hazırla.",
        },
        artifact: {
          de: "Enterprise CRM Governance & Lizenz-Optimierungsplan",
          en: "Enterprise CRM Governance & License FinOps Plan",
          tr: "Kurumsal CRM Yönetişim & Lisans FinOps Planı",
        },
        dependsOnIndex: [4],
      },
    ],
    pivots: [
      {
        target: {
          de: "Enterprise CRM & Revenue Architecture Lead (CPQ / ERP)",
          en: "Enterprise CRM & Revenue Architecture Lead (CPQ / ERP)",
          tr: "Kurumsal CRM & Gelir Mimarisi Lideri (CPQ / ERP)",
        },
        overlap: 87,
        salaryDelta: "+18.000 € – 32.000 € / Jahr",
        riskDrop: "-36% Risiko",
        missing: ["SAP-to-CRM Integration", "Complex B2B CPQ", "Multi-Org Governance"],
        timeframe: { de: "60 Tage", en: "60 Days", tr: "60 Gün" },
      },
      {
        target: {
          de: "Enterprise AI Agent Architect (Agentforce / Copilot Studio)",
          en: "Enterprise AI Agent Architect (Agentforce / Copilot Studio)",
          tr: "Kurumsal AI Ajan Mimarı (Agentforce / Copilot Studio)",
        },
        overlap: 83,
        salaryDelta: "+16.000 € – 28.000 € / Jahr",
        riskDrop: "-34% Risiko",
        missing: ["Data Cloud / Dataverse Grounding", "Agent Guardrail Evals", "Consumption FinOps"],
        timeframe: { de: "45–60 Tage", en: "45–60 Days", tr: "45–60 Gün" },
      },
    ],
    radar: [
      {
        week: "KW 47 · 2026",
        tag: "Lizenz-Falle",
        level: "Kritisch",
        title: {
          de: "Verbrauchsabhängige KI-Credits in Salesforce & Dynamics überraschen CFOs mit hohen Zusatzkosten",
          en: "Usage-based AI credit billing in Salesforce & Dynamics surprises CFOs with steep overages",
          tr: "Salesforce ve Dynamics'teki kullanım bazlı AI kredi ücretlendirmesi CFO'ları beklenmedik faturalarla şaşırtıyor",
        },
        summary: {
          de: "Berater, die Agent-Aufrufe gezielt auf echte Wertschöpfung begrenzen und Kosten transparent vorrechnen, gewinnen Vertrauen.",
          en: "Consultants who cap noisy agent triggers and model consumption costs transparently win instant executive trust.",
          tr: "Gereksiz ajan tetiklemelerini sınırlayıp tüketim maliyetini şeffafça modelleyen danışmanlar üst yönetimin güvenini anında kazanıyor.",
        },
        action: {
          de: "Rechne für 1 geplanten CRM-Agent-Workflow das monatliche Gesprächs-/Aktionsvolumen gegen das Credit-Preismodell durch.",
          en: "Calculate monthly action volume against credit pricing for 1 planned CRM agent workflow today.",
          tr: "Planlanan 1 CRM ajan akışı için aylık işlem hacmini kredi fiyatlandırma modeline göre bugün hesapla.",
        },
      },
      {
        week: "KW 46 · 2026",
        tag: "Mittelstand",
        level: "Chance",
        title: {
          de: "Dynamics 365 Business Central & Power Platform boomen bei mittelständischen Altsystem-Ablösungen",
          en: "Dynamics 365 Business Central & Power Platform surge in DACH mid-market legacy replacements",
          tr: "Dynamics 365 Business Central ve Power Platform DACH KOBİ'lerinin eski sistem dönüşümlerinde hızla büyüyor",
        },
        summary: {
          de: "Die nahtlose Verzahnung mit M365, Teams und Entra ID überzeugt besonders Firmen mit 50 bis 1.000 Mitarbeitenden.",
          en: "Tight integration with M365, Teams, and Entra ID makes the Dynamics stack a top choice for 50–1,000-person firms.",
          tr: "M365, Teams ve Entra ID ile sıkı entegrasyon, Dynamics ekosistemini 50–1.000 çalışanlı şirketler için ilk tercih yapıyor.",
        },
        action: {
          de: "Prüfe, wie Dataverse Virtual Tables ERP-Daten ohne teure Datenduplizierung im CRM nutzbar machen.",
          en: "Explore how Dataverse Virtual Tables or Zero-Copy Federation expose ERP records inside CRM without data duplication.",
          tr: "Dataverse Sanal Tablolar veya Zero-Copy yapısının ERP verilerini kopyalamadan CRM içinde nasıl sunduğunu incele.",
        },
      },
      {
        week: "KW 45 · 2026",
        tag: "Daten-Sicherheit",
        level: "Hoch",
        title: {
          de: "Überprivilegierte CRM-Sharing-Regeln legen vertrauliche Vorstandskonditionen in internen KI-Suchen offen",
          en: "Permissive CRM sharing rules accidentally expose confidential VIP pricing inside internal AI search",
          tr: "Aşırı açık CRM paylaşım kuralları gizli VIP fiyat koşullarını dahili AI aramalarında yanlışlıkla görünür kılıyor",
        },
        summary: {
          de: "Vor jedem Copilot-/Agentforce-Start wird ein professionelles Berechtigungs- und Feld-Security-Audit zur Pflichtaufgabe.",
          en: "A rigorous Org-Wide-Default and Field-Level-Security audit is now mandatory before any CRM AI launch.",
          tr: "Herhangi bir CRM AI lansmanından önce kapsamlı paylaşım ve alan bazlı güvenlik denetimi artık zorunlu hale geldi.",
        },
        action: {
          de: "Prüfe die Org-Wide Defaults (OWD) für Angebote, Verträge und Rabattfelder in deiner aktuellen Kunden-Org.",
          en: "Audit Org-Wide Defaults and field-level permissions on Quotes, Contracts, and Margin fields in your current org.",
          tr: "Mevcut sistemde Teklif, Sözleşme ve Marj alanlarının genel paylaşım (OWD) ve alan bazlı yetkilerini denetle.",
        },
      },
    ],
    faqs: [
      {
        question: "Braucht man noch Salesforce- oder Dynamics-Berater, wenn Admins künftig per Prompt konfigurieren?",
        answer: "Reine Klick-Admins für Felder und einfache Masken geraten unter Druck. Sobald es aber um Quote-to-Cash (CPQ), SAP-/ERP-Schnittstellen, saubere Berechtigungskonzepte, Betriebsrat/DSGVO und sichere KI-Agenten geht, steigt der Beratungsbedarf sogar stark an.",
      },
      {
        question: "Sollte ich mich eher auf Salesforce oder Microsoft Dynamics 365 spezialisieren?",
        answer: "Beide Ökosysteme zahlen im DACH-Raum hervorragend: Salesforce dominiert oft im internationalen Enterprise-Vertrieb, CPQ und Service; Microsoft Dynamics 365 (Sales, Field Service, Business Central, F&O) wächst extrem stark im gehobenen DACH-Mittelstand.",
      },
      {
        question: "Wie hoch liegen die Gehälter für erfahrene CRM / Dynamics / Salesforce Consultants?",
        answer: "Senior Consultants und Solution Architects verdienen im DACH-Raum meist zwischen 82.000 € und 115.000 €, Technical Architects mit Integrations- und CPQ-Tiefe teilweise noch darüber.",
      },
    ],
  }),
];
