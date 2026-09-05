# KarriereBuch 🎓
### AI-Powered Academic Curriculum & Career Navigator (TU Dortmund M.Sc. Maschinenbau Edition)

**KarriereBuch**, Bologna/ECTS sistemindeki üniversitelerin yüzlerce sayfalık karmaşık **Modulhandbuch** PDF'lerini akıllı, yapılandırılmış ve hedef odaklı bir kariyer haritasına dönüştüren yeni nesil akademik SaaS platformunun çekirdek motorudur.

Bu depo, **TU Dortmund M.Sc. Maschinenbau (Version 1.21 vom 11.03.2026)** müfredatının tamamını ve akıllı optimizasyon motorunu içerir.

---

## 🚀 Özellikler

1. **Eksiksiz Müfredat Veri Modeli:**
   * 6 Uzmanlık Profili (*Maschinentechnik, Produktionstechnik, Werkstofftechnik, Technische Betriebsführung, Modellierung & Simulation, IT in Produktion und Logistik*).
   * 68+ Modülün sınav formatları, iş yükü saatleri (Präsenzzeit / Selbststudium), WiSe/SoSe dönemleri, dilleri ve içerikleri.
   * Merkezi zorunlu dersler (Fachlabor, Außerfachliche Kompetenz, Masterarbeit).
2. **Önkoşul ve Bağımlılık Grafiği (Prerequisite DAG):**
   * Zorunlu (*hard*) ve tavsiye edilen (*recommended*) tüm ders önkoşulları.
   * Döngü tespiti (Cycle detection) ile tutarlılık kontrolü.
   * **React Flow** ile doğrudan görselleştirilebilen interaktif `nodes` ve `edges` JSON ihracı.
3. **Kariyer Rotası Optimizatörü (Career Optimizer):**
   * Hedef mesleğe (*Industrial Data Scientist, Robotics Specialist, CAE Simulation Specialist, Smart Factory Manager, Supply Chain Lead, Materials Specialist*) göre seçmeli dersleri kotalara ve dönemlere göre otomatik eşleştirme.
4. **Müfredat & Kural Doğrulayıcı (Validator):**
   * 90 ECTS kuralı, Wahlkatalog A ve B kredi limitleri, WiSe/SoSe dönem uyumu ve önkoşul sıralama denetimi.
5. **İnteraktif Terminal Asistanı (CLI):**
   * Arama, modül karnesi görüntüleme, kariyer planı oluşturma ve kural doğrulama.

---

## 📂 Proje Yapısı

```
cool-volta/
├── data/
│   ├── tu_dortmund_maschinenbau.json        # 6 profil, 71 modül ve kural seti
│   ├── career_profiles.json                 # 6 hedef meslek ve yetkinlik ağırlıkları
│   ├── prerequisite_graph_it_produktion.json # React Flow uyumlu önkoşul grafiği
│   └── prerequisite_graph_all.json          # Tüm modüller React Flow grafiği
├── engine/
│   ├── __init__.py
│   ├── models.py                            # Portatif veri modelleri (Module, Profile, StudyPlan)
│   ├── prerequisite_graph.py                # Graf motoru & React Flow ihracı
│   ├── validator.py                         # Sınav yönetmeliği ve kota doğrulayıcı
│   └── career_optimizer.py                  # Kariyer hedefli ders optimizasyon motoru
├── scripts/
│   └── build_dataset.py                     # Modulhandbuch veri derleyici scripti
├── tests/
│   ├── test_prerequisites.py                # Önkoşul ve graf testleri
│   └── test_optimizer.py                    # Planlama ve optimizasyon testleri
├── cli.py                                   # KarriereBuch CLI asistanı
└── README.md
```

---

## 🛠️ Kullanım & Komutlar

### 1. İnteraktif Sihirbaz
```bash
python3 cli.py interactive
```

### 2. Hedef Kariyere Göre Otomatik Çalışma Planı Üretme
```bash
# Örnek: IT in Produktion und Logistik profilinde Industrial Data Scientist kariyeri için WiSe başlangıçlı plan
python3 cli.py generate-plan --profile "IT in Produktion und Logistik" --career industrial_data_scientist --start WiSe

# Örnek: Produktionstechnik profilinde Smart Factory Manager kariyeri için SoSe başlangıçlı plan
python3 cli.py generate-plan --profile "Produktionstechnik" --career smart_factory_operations_manager --start SoSe
```

### 3. Modül veya Yetkinlik Arama
```bash
python3 cli.py search "Robot"
python3 cli.py search "Machine Learning"
```

### 4. Modül Detayı İnceleme
```bash
python3 cli.py show-module MB-128
python3 cli.py show-module MB-32
```

### 5. React Flow Önkoşul Grafiği İhraç Etme
```bash
python3 cli.py export-graph --profile "Produktionstechnik" --out graph_produktion.json
```

### 6. Otomatik Testleri Çalıştırma
```bash
python3 -m unittest discover -s tests -v
```
