import type { HubLocale, RadarItem } from "@/data/ai_career_roles";

const BADGE_MAP: Record<string, { en: string; tr: string }> = {
  "AI & Data Science": { en: "AI & Data Science", tr: "AI & Veri Bilimi" },
  Architektur: { en: "Architecture", tr: "Mimarlık" },
  "Ausbildung & Dual": { en: "Apprenticeship & Dual", tr: "Mesleki Eğitim & Dual" },
  "B2B Sales": { en: "B2B Sales", tr: "B2B Satış" },
  "Bank & Wealth": { en: "Banking & Wealth", tr: "Bankacılık & Varlık" },
  "Bau & Infrastruktur": { en: "Construction & Infra", tr: "İnşaat & Altyapı" },
  "Brand & Visual": { en: "Brand & Visual", tr: "Marka & Görsel Tasarım" },
  "CX & Retention": { en: "CX & Retention", tr: "Müşteri Deneyimi" },
  "Chemie & Pharma Ops": { en: "Chem & Pharma Ops", tr: "Kimya & İlaç Üretimi" },
  "Cloud & Platform": { en: "Cloud & Platform", tr: "Bulut & Platform" },
  "Content & PR": { en: "Content & PR", tr: "İçerik & İletişim" },
  "Delivery & Ops": { en: "Delivery & Ops", tr: "Teslimat & Operasyon" },
  "Design & UX": { en: "Design & UX", tr: "Tasarım & UX" },
  "E-Commerce": { en: "E-Commerce", tr: "E-Ticaret" },
  "Energie & Netze": { en: "Energy & Grids", tr: "Enerji & Şebeke" },
  Engineering: { en: "Engineering", tr: "Mühendislik" },
  "Enterprise / SAP": { en: "Enterprise / SAP", tr: "Kurumsal / SAP" },
  "Finance & Data": { en: "Finance & Data", tr: "Finans & Veri" },
  "Growth & Marketing": { en: "Growth & Marketing", tr: "Büyüme & Pazarlama" },
  "Hardware & Edge": { en: "Hardware & Edge", tr: "Donanım & Edge" },
  "IT & Admin": { en: "IT & Systems Admin", tr: "BT & Sistem Yönetimi" },
  "Insurance & Risk": { en: "Insurance & Risk", tr: "Sigorta & Risk" },
  "Kanzlei & Jura": { en: "Law Firm & Legal", tr: "Hukuk Bürosu & Dava" },
  Karrierewechsel: { en: "Career Transition", tr: "Kariyer Geçişi" },
  "Key Account & BD": { en: "Key Account & BD", tr: "Stratejik Müşteri & BD" },
  "Logistik & Transport": { en: "Logistics & Freight", tr: "Lojistik & Taşımacılık" },
  "M&A / PE": { en: "M&A / PE", tr: "Birleşme & Yatırım" },
  "Medizin & Klinik": { en: "Medicine & Clinical", tr: "Tıp & Klinik" },
  "Office & Chief of Staff": { en: "Office & Chief of Staff", tr: "Ofis & Yönetici Desteği" },
  "People & HR": { en: "People & HR", tr: "İnsan Kaynakları & İK" },
  "Pflege & Klinik-Ops": { en: "Nursing & Ward Ops", tr: "Hemşirelik & Klinik" },
  "Pharma & Biotech": { en: "Pharma & Biotech", tr: "İlaç & Biyoteknoloji" },
  "Product & Strategy": { en: "Product & Strategy", tr: "Ürün & Strateji" },
  "Psychologie & Coaching": { en: "Psychology & Coaching", tr: "Psikoloji & Koçluk" },
  "Quality & Testing": { en: "Quality & Testing", tr: "Kalite & Test" },
  "Qualität & Normen": { en: "Quality & Standards", tr: "Kalite & Standartlar" },
  "Real Estate": { en: "Real Estate", tr: "Gayrimenkul" },
  "Recht & Compliance": { en: "Legal & Compliance", tr: "Hukuk & Uyum" },
  "Schule & Lehre": { en: "Teaching & Education", tr: "Öğretmenlik & Eğitim" },
  "Security & Cloud": { en: "Security & Cloud", tr: "Siber Güvenlik & Bulut" },
  "Solo-Business": { en: "Solo & Freelance", tr: "Bağımsız Uzmanlık" },
  "Sprache & Lokalisierung": { en: "Language & Localization", tr: "Dil & Yerelleştirme" },
  "Steuern & Finanzen": { en: "Tax & Finance", tr: "Vergi & Finans" },
  "Strategy & Consulting": { en: "Strategy & Consulting", tr: "Strateji & Danışmanlık" },
  "Studium → Karriere": { en: "Study → Career", tr: "Üniversite → Kariyer" },
  "Supply Chain & Ops": { en: "Supply Chain & Ops", tr: "Tedarik Zinciri & Ops" },
  "Tech & IT": { en: "Tech & IT", tr: "Teknoloji & BT" },
  "Tech & Web": { en: "Tech & Web", tr: "Teknoloji & Web" },
  "Tech × BWL": { en: "Tech × Business", tr: "Teknoloji × İşletme" },
  "Video & Media": { en: "Video & Media", tr: "Video & Medya" },
  "AI & Agents": { en: "AI & Agents", tr: "AI & Agent Sistemleri" },
  "Tech & Mobile": { en: "Tech & Mobile", tr: "Mobil Geliştirme" },
  Elektrotechnik: { en: "Electrical Engineering", tr: "Elektrik Mühendisliği" },
  "Robotik & Automation": { en: "Robotics & Automation", tr: "Robotik & Otomasyon" },
  "Automotive & E-Mobility": { en: "Automotive & E-Mobility", tr: "Otomotiv & E-Mobilite" },
  Aerospace: { en: "Aerospace", tr: "Havacılık & Uzay" },
  "MedTech & MDR": { en: "MedTech & MDR", tr: "Tıp Teknolojisi & MDR" },
  "Umwelt & ESG": { en: "Environment & ESG", tr: "Çevre & Sürdürülebilirlik" },
  "Tech-Doku & Normen": { en: "Technical Docs & ISO", tr: "Teknik Dokümantasyon" },
  "IT & Netze": { en: "IT & Network Infra", tr: "BT & Ağ Altyapısı" },
  "CRM & ERP": { en: "CRM & ERP", tr: "CRM & ERP" },
  "Audit & WP": { en: "Audit & Assurance", tr: "Bağımsız Denetim" },
  "AI Act & DSGVO": { en: "AI Act & GDPR", tr: "AI Yasası & KVKK/GDPR" },
  "Einkauf & Beschaffung": { en: "Procurement", tr: "Satınalma & Tedarik" },
  "Content & Creator": { en: "Content & Creator", tr: "Sosyal Medya & İçerik" },
  "Events & Live": { en: "Events & Conferences", tr: "Etkinlik & Fuar" },
  "Industrie-PM": { en: "Industrial PM", tr: "Endüstriyel Ürün Yönetimi" },
  "Öffentlicher Dienst": { en: "Public Sector", tr: "Kamu Yönetimi" },
  "Stadt & Mobilität": { en: "Urban & Mobility", tr: "Şehir & Ulaşım Planlama" },
  "Forschung & Uni": { en: "Research & Academia", tr: "Akademi & Araştırma" },
  Pharmazie: { en: "Pharmacy", tr: "Eczacılık" },
  Zahnmedizin: { en: "Dentistry", tr: "Diş Hekimliği" },
  "Therapie & Reha": { en: "Therapy & Rehab", tr: "Fizyoterapi & Rehabilitasyon" },
  Sozialwesen: { en: "Social Work", tr: "Sosyal Hizmet" },
  Veterinärmedizin: { en: "Veterinary Medicine", tr: "Veteriner Hekimlik" },
  "Werkstudent · Tech": { en: "Working Student · Tech", tr: "Werkstudent · Teknoloji" },
  "Werkstudent · BWL": { en: "Working Student · Business", tr: "Werkstudent · İşletme" },
  "Praktikum · Beratung": { en: "Internship · Consulting", tr: "Staj · Danışmanlık" },
  "Praktikum · Industrie": { en: "Internship · Industry", tr: "Staj · Mühendislik" },
  "Trainee-Programm": { en: "Graduate Trainee", tr: "Trainee Programı" },
  "IHK-Fachkraft · IT": { en: "IHK Specialist · IT", tr: "IHK Uzmanı · Bilişim" },
  "IHK-Fachkraft · BWL": { en: "IHK Specialist · Business", tr: "IHK Uzmanı · İşletme" },
  "Fachkraft & Meister": { en: "Skilled Trades & Master", tr: "Teknik Uzman & Usta" },
  "Handwerk & Energie": { en: "Energy Trades & HVAC", tr: "İklimlendirme & Enerji" },
  "CAD & Konstruktion": { en: "CAD & Mechanical Design", tr: "3B CAD & Konstrüksiyon" },
  "Agile & Delivery": { en: "Agile & Delivery", tr: "Çevik Teslimat" },
  "Senior & Lead": { en: "Senior & Lead", tr: "Senior & Teknik Lider" },
  "Fractional & Interim": { en: "Fractional & Interim", tr: "Interim & Üst Yönetim" },
  "IP & Patente": { en: "IP & Patents", tr: "Patent & Fikri Mülkiyet" },
  "Medien & Recherche": { en: "Media & Data Journalism", tr: "Medya & Veri Haberciliği" },
  "HR Business Partner": { en: "HR Business Partner", tr: "İK İş Ortağı (HRBP)" },
};

const TOOL_CHIP_MAP: Record<string, { en: string; tr: string }> = {
  Prozessführung: { en: "Litigation Strategy", tr: "Dava Takibi" },
  Rhetorik: { en: "Courtroom Rhetoric", tr: "Hitabet & Savunma" },
  "Mandanten-Vertrauen": { en: "Client Trust", tr: "Müvekkil Güveni" },
  "Mandanten-Führung": { en: "Client Advisory", tr: "Müvekkil Yönetimi" },
  "Mandanten-Dashboard": { en: "Client Dashboard", tr: "Müvekkil Paneli" },
  "Krisen-Beratung": { en: "Crisis Advisory", tr: "Kriz Danışmanlığı" },
  Unternehmergespräch: { en: "Founder & CEO Advisory", tr: "İşveren Görüşmesi" },
  Verhandlung: { en: "Negotiation", tr: "Müzakere" },
  Verhandlungsführung: { en: "Negotiation Leadership", tr: "Müzakere Liderliği" },
  Bankenverhandlung: { en: "Bank Negotiation", tr: "Banka Müzakeresi" },
  Beziehungsaufbau: { en: "Relationship Building", tr: "İlişki Yönetimi" },
  Patientengespräch: { en: "Patient Consultation", tr: "Hasta İletişimi" },
  Aufklärungsgespräch: { en: "Informed Consent Talk", tr: "Aydınlatılmış Onam" },
  "Palliativ-/Krisenkommunikation": { en: "Crisis Care Communication", tr: "Palyatif & Kriz İletişimi" },
  Krisenmanagement: { en: "Crisis Management", tr: "Kriz Yönetimi" },
  "Krisen-Disposition": { en: "Crisis Dispatch", tr: "Kriz Sevkiyatı" },
  Führung: { en: "Leadership", tr: "Liderlik" },
  Klassenführung: { en: "Classroom Leadership", tr: "Sınıf Yönetimi" },
  Stationsführung: { en: "Ward Leadership", tr: "Klinik Servis Liderliği" },
  "Klinik-Management": { en: "Clinic Management", tr: "Klinik Yönetimi" },
  Pflegeexpertise: { en: "Clinical Nursing Expertise", tr: "Hemşirelik Uzmanlığı" },
  Praxisanleitung: { en: "Clinical Mentoring", tr: "Klinik Rehberlik" },
  "Pädagogische Diagnostik": { en: "Pedagogical Diagnostics", tr: "Eğitsel Tanılama" },
  Empathie: { en: "Empathy", tr: "Empati" },
  "Brao-Vertraulichkeit": { en: "Legal Confidentiality", tr: "Avukatlık Gizliliği" },
  Haftung: { en: "Legal Liability", tr: "Hukuki Sorumluluk" },
  Haftungsstempel: { en: "Engineer Sign-Off Liability", tr: "İmza & Mesuliyet Yetkisi" },
  Objektüberwachung: { en: "Site Supervision", tr: "Şantiye Denetimi" },
  "Baustellen-Praxis": { en: "On-Site Construction Practice", tr: "Şantiye Pratiği" },
  "Bauordnung LBO": { en: "Building Code (LBO)", tr: "İmar Mevzuatı (LBO)" },
  "HOAI Steuerung": { en: "HOAI Fee Control", tr: "HOAI Maliyet Kontrolü" },
  "VOB/B Praxis": { en: "VOB/B Contract Practice", tr: "VOB/B Sözleşme Pratiği" },
  "VOB-Nachträge": { en: "VOB Claims Management", tr: "VOB Ek Hakediş Yönetimi" },
  Taktplanung: { en: "Takt Planning", tr: "Takt Planlama" },
  "Spracherkennung Baustelle": { en: "Site Voice Reporting", tr: "Şantiye Sesli Raporlama" },
  Schaltberechtigung: { en: "Switching Authorization", tr: "Yüksek Gerilim Yetkisi" },
  "VDE Normen": { en: "VDE Electrical Standards", tr: "VDE Elektrik Standartları" },
  "VNB-Verhandlung": { en: "Grid Operator Negotiation", tr: "Şebeke İşletmecisi Müzakeresi" },
  "IHK Praxis": { en: "IHK Dual Standards", tr: "IHK Mesleki Standartlar" },
  "Hands-on Praxis": { en: "Hands-On Practice", tr: "Uygulamalı Pratik" },
  Praxiserfahrung: { en: "Field Experience", tr: "Saha Deneyimi" },
  "Werkstatt-Praxis": { en: "Workshop Practice", tr: "Atölye Pratiği" },
  Behördengespräche: { en: "Regulatory Authority Talks", tr: "Resmi Kurum Görüşmeleri" },
  "Arbeitsrecht-Leitfäden": { en: "Labor Law Playbooks", tr: "İş Hukuku Rehberleri" },
  "AVV Prüfung": { en: "DPA / AVV Review", tr: "KVKK / AVV İncelemesi" },
  "DSGVO AVV": { en: "GDPR DPA", tr: "GDPR / KVKK Sözleşmesi" },
  "DSGVO Ed-Tools": { en: "GDPR EdTech Tools", tr: "KVKK Uyumlu Eğitim Araçları" },
  "DSGVO Schul-Leitfaden": { en: "School GDPR Guide", tr: "Okul KVKK Rehberi" },
  "DSGVO/ISO-Architektur": { en: "GDPR / ISO Architecture", tr: "GDPR / ISO Mimarisi" },
  "Lokale DSGVO-Diktate": { en: "Local GDPR Dictation", tr: "Yerel Gizli Dikte" },
  "IP & Lizenzrecht": { en: "IP & Licensing Law", tr: "Fikri Mülkiyet & Lisans" },
  "Förder-Optimizer": { en: "Subsidy Optimizer", tr: "Teşvik Optimizasyonu" },
  Fördermatrix: { en: "Subsidy Matrix", tr: "Teşvik Matrisi" },
  Förderrechner: { en: "Grant Calculator", tr: "Teşvik Hesaplayıcı" },
  "Steuer-Cashflow": { en: "Tax Cashflow", tr: "Vergi Nakit Akışı" },
  Liquiditätsplan: { en: "Liquidity Plan", tr: "Likidite Planı" },
  "Rollende Liquiditätsplanung": { en: "Rolling Cashflow Forecast", tr: "Dönemsel Nakit Tahmini" },
  "Proaktive BWA-Beratung": { en: "Proactive P&L Advisory", tr: "Proaktif Mali Danışmanlık" },
  "Rücklagen-Konto": { en: "Reserve Account", tr: "Yedek Akçe Planı" },
  "Beglaubigte Übersetzung": { en: "Certified Translation", tr: "Yeminli Çeviri" },
  "Primärquellen-Check": { en: "Primary Source Check", tr: "Birincil Kaynak Doğrulama" },
  "Vor-Ort-Audits": { en: "On-Site Audits", tr: "Yerinde Denetim" },
  Risikoanalyse: { en: "Risk Analysis", tr: "Risk Analizi" },
  "Praxis-Orga": { en: "Practice Operations", tr: "Klinik / Ofis Yönetimi" },
  "Praxis-Digitalisierung": { en: "Practice Digitalization", tr: "Muayenehane Dijitalleşmesi" },
  "Strukturierte Pflege-Apps": { en: "Structured Care Apps", tr: "Yapılandırılmış Bakım Uygulamaları" },
  "Digitale Berichtsheft-Apps": { en: "Digital Training Log Apps", tr: "Dijital Staj Defteri" },
  "Psychische Gefährdungsbeurteilung §5 ArbSchG": {
    en: "Workplace Risk Assessment (§5 ArbSchG)",
    tr: "İş Yeri Psikososyal Risk Değerlendirmesi",
  },
  "§5 ArbSchG Audits": { en: "§5 Workplace Safety Audits", tr: "İş Sağlığı Risk Denetimi" },
};

export function localizeBadge(badge: string, locale: HubLocale): string {
  if (locale === "de") return badge;
  const hit = BADGE_MAP[badge];
  if (hit) return hit[locale];
  return badge;
}

export function localizeImpactLevel(
  level: RadarItem["impactLevel"],
  locale: HubLocale,
): string {
  if (locale === "en") {
    if (level === "Kritisch") return "Critical";
    if (level === "Hoch") return "High";
    return "Opportunity";
  }
  if (locale === "tr") {
    if (level === "Kritisch") return "Kritik";
    if (level === "Hoch") return "Yüksek";
    return "Fırsat";
  }
  return level;
}

export function localizeSalaryText(text: string, locale: HubLocale): string {
  if (locale === "de" || !text) return text;

  if (locale === "en") {
    return text
      .replace(/\s*\/\s*Jahr\b/gi, " / year")
      .replace(/\s*\/\s*Monat\b/gi, " / month")
      .replace(/\s*\/\s*Std\.?/gi, " / hr")
      .replace(/\bTagessatz\b/gi, "Day rate")
      .replace(/\bMonat\b/gi, "month")
      .replace(/\bBasis\b/gi, "base")
      .replace(/\bbis\b/gi, "to")
      .replace(/\bab\s+/gi, "from ")
      .replace(/\+\s*Bonus\b/gi, "+ Bonus");
  }

  return text
    .replace(/\s*\/\s*Jahr\b/gi, " / yıl")
    .replace(/\s*\/\s*Monat\b/gi, " / ay")
    .replace(/\s*\/\s*Std\.?/gi, " / saat")
    .replace(/\bTagessatz\b/gi, "Günlük ücret")
    .replace(/\bMonat\b/gi, "ay")
    .replace(/\bBasis\b/gi, "taban")
    .replace(/\bbis\b/gi, "–")
    .replace(/\bab\s+/gi, "başlangıç ")
    .replace(/\+\s*Bonus\b/gi, "+ Prim");
}

export function localizeRiskDrop(text: string, locale: HubLocale): string {
  if (locale === "de" || !text) return text;
  if (locale === "en") {
    return text
      .replace(/Automatisierungsrisiko/gi, "automation risk")
      .replace(/Risiko/gi, "risk");
  }
  return text
    .replace(/Automatisierungsrisiko/gi, "otomasyon riski")
    .replace(/Risiko/gi, "risk");
}

export function localizeWeekLabel(weekLabel: string, locale: HubLocale): string {
  if (locale === "de" || !weekLabel) return weekLabel;
  if (locale === "en") {
    return weekLabel.replace(/^KW\s*/i, "CW ");
  }
  return weekLabel.replace(/^KW\s*/i, "Hafta ");
}

export function localizeToolChip(tool: string, locale: HubLocale): string {
  if (locale === "de" || !tool) return tool;
  const exact = TOOL_CHIP_MAP[tool];
  if (exact) return exact[locale];

  // Handle minor case variants cleanly (e.g. "BRAO Vertraulichkeit")
  for (const [k, v] of Object.entries(TOOL_CHIP_MAP)) {
    if (k.toLowerCase() === tool.toLowerCase()) {
      return v[locale];
    }
  }
  return tool;
}
