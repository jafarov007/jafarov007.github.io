// Abdul Jafarov — Portfolio
// i18n (EN / TR / AZ), typewriter, header state, scroll-spy, reveal-on-scroll, interactive terminal.
// Vanilla JS, no dependencies.

(() => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ==========================================
    // 1. CONTENT / TRANSLATIONS
    // ==========================================
    const titlesByLang = {
        en: [
            "AI & Cyber Security Researcher",
            "Software Vulnerability Detection Specialist",
            "PhD Student · MSc Computer Engineer & Hacker",
            "Embedded Systems & Firmware Developer (C/C++, Rust)"
        ],
        tr: [
            "Yapay Zeka ve Siber Güvenlik Araştırmacısı",
            "Yazılım Zafiyet Tespiti Uzmanı",
            "Doktora Öğrencisi · Yüksek Mühendis & Hacker",
            "Gömülü Sistemler ve Donanım Geliştirici (C/C++, Rust)"
        ],
        az: [
            "Süni İntellekt və Kibertəhlükəsizlik Tədqiqatçısı",
            "Proqram Təminatı Zəiflik Analitiki",
            "Doktorant · Kompüter Mühəndisi (MSc) & Hacker",
            "Quraşdırılmış Sistemlər Mühəndisi (C/C++, Rust)"
        ]
    };

    const I18N = {
        en: {
            skip: "Skip to content",
            nav_about: "About",
            nav_education: "Education",
            nav_expertise: "Expertise",
            nav_research: "Research & Projects",
            nav_htb: "Achievements",
            nav_contact: "Contact",

            hero_badge: "AI & Cybersecurity Researcher",
            hero_name: "Abdul Jafarov",
            hero_bio_short: "Continuous learner, researcher, and builder exploring the intersection of Artificial Intelligence, Deep Learning, and Cybersecurity.",
            btn_projects: "Explore Research",
            btn_contact: "Contact",

            stat_pubs: "Academic publications (GNN models)",
            stat_htb: "Top global HTB users · AWS Fortress",
            stat_msf: "Metasploit Framework pull request",
            stat_icpc: "ICPC Northern Eurasia · Honorable Mention",

            side_bio: "AI & Cybersecurity Researcher | Hacker & Embedded Systems Enthusiast. Continuous learner, researcher, and builder.",
            side_htb_title: "Research & Open Source",
            side_htb_rarity: "2 academic papers (GNN models) · vulnerability detection & open source projects",
            side_quick_stats: "Quick Stats",
            lbl_degree: "Degree",
            lbl_focus: "Focus",
            lbl_languages: "Languages",
            stat_degree: "PhD Student · MSc Computer Eng.",
            stat_specialty: "Explainable AI & Security",

            sec_about_title: "About Me",
            sec_about_desc: "Passionate AI and Cybersecurity Engineer focused on developing explainable deep learning models for software vulnerability detection, automated exploit analysis, and hardware security. Blending academic research with hands-on offensive security.",

            sec_edu_title: "Education",
            hero_card_title: "PhD Student · Computer Engineering",
            hero_card_sub: "Düzce University",
            edu_phd_title: "PhD in Computer Engineering",
            edu_phd_school: "Düzce University / Computer Engineering",
            edu_phd_date: "2026 - Present",
            edu_phd_desc: "Ongoing doctoral studies, continuing research on explainable AI and deep learning for software vulnerability detection.",
            edu_msc_title: "MSc in Computer Engineering",
            edu_msc_school: "Düzce University / Advanced AI Research",
            edu_msc_date: "2024 - 2026",
            edu_msc_desc: "Focusing on Graph Neural Networks, Transformer Architectures (CodeBERT, Gemma), and Multi-Modal AI models for vulnerability identification.",
            edu_bsc_title: "BSc in Information Technology",
            edu_bsc_school: "Nakhchivan State University / Information Technology Department",
            edu_bsc_date: "2020 - 2024",
            edu_bsc_desc: "Core algorithms, operating systems, embedded hardware development, data structures, and network security protocols.",

            sec_exp_title: "Expertise & Technologies",
            exp_ai_title: "AI & Deep Learning",
            exp_ai_desc: "Graphormer, GNNs, PyTorch, explainable AI (XAI) models for source code vulnerability discovery.",
            exp_sec_title: "Cyber Security & Ethical Hacking",
            exp_sec_desc: "Penetration testing, Metasploit module development, web security, SSRF/RCE exploit engineering.",
            exp_emb_title: "Embedded Systems & Hardware",
            exp_emb_desc: "C/C++, Rust, microcontrollers, low-level memory security, and firmware reverse engineering.",
            exp_py_title: "Python & System Automation",
            exp_py_desc: "Automated security scanners, lab scenario development, custom CLI tools, web applications with Django and data analysis scripts.",
            exp_cv_title: "Computer Vision, Audio & Data",
            exp_cv_desc: "Image and video analysis, audio signal processing and data analysis pipelines — object detection, person re-identification, OCR and anomaly detection models.",
            exp_iot_title: "IoT & Embedded Electronics",
            exp_iot_desc: "Working with Raspberry Pi, Arduino and ESP platforms — sensor integration and building embedded projects end to end.",

            sec_achieve_title: "Achievements & Certifications",
            achieve_pill: "Top Global Honor & Rank",
            htb_meta: "Hack The Box Badge · Earned 04 Apr 2026",
            htb_aws_title: "Respected by AWS — AWS Fortress Completed",
            htb_aws_desc: "Completed the AWS Fortress challenge on Hack The Box. Placed among the top 0.04% of global users.",
            htb_view_badge: "Verify HTB",
            htb_view_profile: "HTB Profile",
            icpc_meta: "Competitive Programming · 13 Dec 2020",
            icpc_title: "ICPC Northern Eurasia Finals — Honorable Mention",
            icpc_desc: "Awarded Honorable Mention in the 2020 ICPC Northern Eurasia Regional Finals for advanced algorithmic problem solving and competitive programming.",

            pub_eyebrow: "Academic & Open Source",
            sec_pub_title: "Research & Publications",
            pub_sub: "Pioneering deep learning approaches for explainable vulnerability identification and exploit module development.",
            pub_badge_conf: "International Conference",
            pub_conf_title: "Graphormer and CodeBERT-Based Hybrid Vulnerability Detection",
            pub_conf_desc: "Novel hybrid model leveraging Graphormer structure-aware embeddings and CodeBERT token semantics to detect deep security flaws in source code.",
            pub_peer: "Peer Reviewed",
            pub_badge_journal: "Research Paper",
            pub_journal_title: "VuldGemma: An Explainable Multi-Modal Approach for Software Vulnerability Detection",
            pub_journal_desc: "Multi-modal explainable LLM/GNN framework providing precise attention heatmaps and evidence graphs for vulnerability predictions.",
            link_source: "Source code",

            proj_badge_metasploit: "Metasploit Module • PR #21616",
            proj_flowise_title: "Flowise RCE Module & Session Security (Metasploit PR #21616)",
            proj_flowise_desc: "Official Metasploit Framework exploit module (Pull Request #21616) targeting authenticated RCE and session security bypass vectors.",
            proj_flowise_link_pr: "GitHub PR #21616",
            proj_flowise_link_db: "Rapid7 VeDB",
            proj_flowise_link_blog: "Rapid7 Release Wrap-Up",

            proj_badge_proxy: "Open Source Tool · Rust",
            proj_proxy_title: "AJProxy — HTTP/HTTPS Interception Proxy & Pentest Workbench",
            proj_proxy_desc: "High-performance interception proxy written from the ground up in Rust: native TLS interception, live request editing, Intruder fuzzing engine (Sniper, Battering Ram, Pitchfork, Cluster Bomb), RFC 6455 WebSocket suite, Repeater, Decoder and Comparer.",

            sec_contact_title: "Interactive Terminal & Contact",
            contact_sub: "Reach out by email or social profiles — or explore the interactive terminal below.",
            lbl_email: "Email Address",
            term_welcome: "Type 'help' or 'contact' to interact with JafarovSecLab Terminal CLI.",
            term_prompt_hint: "Commands: help | whoami | skills | htb | publications | contact | clear",
            term_placeholder: "type a command (e.g. help, skills)...",

            footer_copy: "© 2026 Abdul Jafarov. Engineered for GitHub Pages.",
            footer_top: "Back to top"
        },
        tr: {
            skip: "İçeriğe geç",
            nav_about: "Hakkımda",
            nav_education: "Eğitim",
            nav_expertise: "Uzmanlıklar",
            nav_research: "Yayınlar & Projeler",
            nav_htb: "Başarılar",
            nav_contact: "İletişim",

            hero_badge: "Yapay Zeka ve Siber Güvenlik Araştırmacısı",
            hero_name: "Abdul Jafarov",
            hero_bio_short: "Yapay Zeka, Derin Öğrenme ve Siber Güvenlik kesişiminde araştırmaya, üretmeye ve öğrenmeye devam eden bir siber güvenlik araştırmacısı & hacker.",
            btn_projects: "Yayınları İncele",
            btn_contact: "İletişim",

            stat_pubs: "Akademik yayın (GNN modelleri)",
            stat_htb: "HTB küresel kullanıcı dilimi · AWS Fortress",
            stat_msf: "Metasploit Framework katkısı (PR)",
            stat_icpc: "ICPC Kuzey Avrasya · Onur Derecesi",

            side_bio: "Yapay Zeka & Siber Güvenlik Araştırmacısı | Hacker & Gömülü Sistemler Sevdalısı. Araştırmaya, üretmeye ve öğrenmeye devam eden bir araştırmacı.",
            side_htb_title: "Araştırmalar & Açık Kaynak",
            side_htb_rarity: "2 akademik yayın (GNN modelleri) · zafiyet tespiti ve açık kaynak projeler",
            side_quick_stats: "Hızlı Bilgiler",
            lbl_degree: "Derece",
            lbl_focus: "Odak",
            lbl_languages: "Diller",
            stat_degree: "Doktora Öğrencisi · MSc",
            stat_specialty: "Açıklanabilir YZ ve Güvenlik",

            sec_about_title: "Hakkımda",
            sec_about_desc: "Yazılım zafiyet tespiti, otomatik sızma testi araçları ve donanım güvenliği için açıklanabilir derin öğrenme modelleri geliştiren Yapay Zeka ve Siber Güvenlik Mühendisi. Akademik araştırmaları pratik sızma testi deneyimiyle birleştiriyorum.",

            sec_edu_title: "Eğitim",
            hero_card_title: "Doktora Öğrencisi · Bilgisayar Mühendisliği",
            hero_card_sub: "Düzce Üniversitesi",
            edu_phd_title: "Bilgisayar Mühendisliği Doktora (PhD)",
            edu_phd_school: "Düzce Üniversitesi / Bilgisayar Mühendisliği",
            edu_phd_date: "2026 - Devam ediyor",
            edu_phd_desc: "Yazılım zafiyet tespiti için açıklanabilir yapay zeka ve derin öğrenme üzerine araştırmaların sürdürüldüğü doktora çalışmaları.",
            edu_msc_title: "Bilgisayar Mühendisliği Yüksek Lisans (MSc)",
            edu_msc_school: "Düzce Üniversitesi / İleri YZ Araştırmaları",
            edu_msc_date: "2024 - 2026",
            edu_msc_desc: "Çizge Sinir Ağları (GNN), Transformer Mimarileri (CodeBERT, Gemma) ve Çok Modlu YZ modelleri üzerine zafiyet analizi araştırmaları.",
            edu_bsc_title: "Bilgi Teknolojileri Lisans (BSc)",
            edu_bsc_school: "Nahçıvan Devlet Üniversitesi / Bilgi Teknolojileri",
            edu_bsc_date: "2020 - 2024",
            edu_bsc_desc: "Temel algoritmalar, işletim sistemleri, gömülü sistem mimarileri, veri yapıları ve ağ güvenliği protokolleri.",

            sec_exp_title: "Uzmanlıklar & Teknolojiler",
            exp_ai_title: "Yapay Zeka & Derin Öğrenme",
            exp_ai_desc: "Kaynak kod zafiyetlerinin keşfi için Graphormer, GNN'ler, PyTorch ve açıklanabilir yapay zeka (XAI) modelleri.",
            exp_sec_title: "Siber Güvenlik & Etik Hackerlık",
            exp_sec_desc: "Sızma testi, Metasploit modül geliştirme, web güvenliği, SSRF/RCE exploit mühendisliği.",
            exp_emb_title: "Gömülü Sistemler & Donanım",
            exp_emb_desc: "C/C++, Rust, mikrodenetleyiciler, düşük seviyeli bellek güvenliği ve firmware tersine mühendisliği.",
            exp_py_title: "Python & Sistem Otomasyonu",
            exp_py_desc: "Otomatik güvenlik tarayıcıları, laboratuvar senaryosu geliştirme, özel CLI araçları, Django ile web uygulamaları ve veri analizi betikleri.",
            exp_cv_title: "Görüntü, Ses & Veri İşleme",
            exp_cv_desc: "Görüntü ve video analizi, ses sinyali işleme ve veri analizi akışları — nesne tespiti, kişi yeniden tanıma, OCR ve anomali tespiti modelleri.",
            exp_iot_title: "IoT & Gömülü Elektronik",
            exp_iot_desc: "Raspberry Pi, Arduino ve ESP platformlarıyla çalışma, sensör entegrasyonu ve gömülü projelerin uçtan uca kurulumu.",

            sec_achieve_title: "Başarılar & Sertifikalar",
            achieve_pill: "Küresel Derece & Sıralama",
            htb_meta: "Hack The Box Rozeti · 04 Nisan 2026",
            htb_aws_title: "Respected by AWS — AWS Fortress",
            htb_aws_desc: "Hack The Box platformundaki AWS Fortress zafiyet meydan okumasını tamamladı. Dünya genelindeki kullanıcılar arasında %0.04'lük dilimde yer alıyor.",
            htb_view_badge: "HTB Başarısını Doğrula",
            htb_view_profile: "HTB Profilini İncele",
            icpc_meta: "Rekabetçi Programlama · 13 Aralık 2020",
            icpc_title: "ICPC Northern Eurasia Finals — Honorable Mention",
            icpc_desc: "ICPC Kuzey Avrasya Bölge Finallerinde (NERC 2020) karmaşık algoritma ve veri yapıları problemlerini çözerek Onur Derecesi (Honorable Mention) kazandı.",

            pub_eyebrow: "Akademik & Açık Kaynak",
            sec_pub_title: "Yayınlar & Araştırma Projeleri",
            pub_sub: "Açıklanabilir zafiyet tespiti için öncü derin öğrenme yaklaşımları ve exploit modülü geliştirme.",
            pub_badge_conf: "Uluslararası Konferans",
            pub_conf_title: "Graphormer and CodeBERT-Based Hybrid Vulnerability Detection",
            pub_conf_desc: "Graphormer yapısal gömme teknikleri ve CodeBERT anlamsal vektörlerini birleştirerek kaynak kod zafiyetlerini tespit eden hibrit model.",
            pub_peer: "Hakemli",
            pub_badge_journal: "Akademik Makale",
            pub_journal_title: "VuldGemma: An Explainable Multi-Modal Approach for Software Vulnerability Detection",
            pub_journal_desc: "Yazılım zafiyet tahminleri için dikkat haritaları ve kanıt grafikleri sunan açıklanabilir çok modlu LLM/GNN mimarisi.",
            link_source: "Kaynak kod",

            proj_badge_metasploit: "Metasploit Modülü • PR #21616",
            proj_flowise_title: "Flowise RCE Module & Session Security (Metasploit PR #21616)",
            proj_flowise_desc: "Resmi Metasploit Framework modülü (Pull Request #21616) — oturum güvenliği atlatma ve yetkili RCE sömürü vektörleri.",
            proj_flowise_link_pr: "GitHub PR #21616",
            proj_flowise_link_db: "Rapid7 VeDB",
            proj_flowise_link_blog: "Rapid7 Release Wrap-Up",

            proj_badge_proxy: "Açık Kaynak Araç · Rust",
            proj_proxy_title: "AJProxy — HTTP/HTTPS Yakalama Proxy'si & Sızma Testi Çalışma Ortamı",
            proj_proxy_desc: "Sıfırdan Rust ile yazılmış yüksek performanslı yakalama proxy'si: yerel TLS yakalama, canlı istek düzenleme, Intruder fuzzing motoru (Sniper, Battering Ram, Pitchfork, Cluster Bomb), RFC 6455 WebSocket paketi, Repeater, Decoder ve Comparer.",

            sec_contact_title: "İnteraktif Terminal & İletişim",
            contact_sub: "E-posta veya sosyal profiller üzerinden ulaşın — ya da aşağıdaki interaktif terminali keşfedin.",
            lbl_email: "E-posta Adresi",
            term_welcome: "JafarovSecLab Terminal CLI ile etkileşim için 'help' veya 'contact' yazın.",
            term_prompt_hint: "Komutlar: help | whoami | skills | htb | publications | contact | clear",
            term_placeholder: "bir komut yazın (örn. help, skills)...",

            footer_copy: "© 2026 Abdul Jafarov. GitHub Pages için tasarlandı.",
            footer_top: "Başa dön"
        },
        az: {
            skip: "Məzmuna keç",
            nav_about: "Haqqımda",
            nav_education: "Təhsil",
            nav_expertise: "Bacarıqlar",
            nav_research: "Nəşrlər & Layihələr",
            nav_htb: "Uğurlar",
            nav_contact: "Əlaqə",

            hero_badge: "Süni İntellekt və Kibertəhlükəsizlik Tədqiqatçısı",
            hero_name: "Əbdül Cəfərov",
            hero_bio_short: "Süni İntellekt, Dərin Öyrənmə və Kibertəhlükəsizlik sahəsində araşdırmağa, yaratmağa və öyrənməyə davam edən bir tədqiqatçı & hacker.",
            btn_projects: "Layihələri İncələ",
            btn_contact: "Əlaqə",

            stat_pubs: "Akademik nəşr (GNN modelləri)",
            stat_htb: "HTB qlobal istifadəçi dilimi · AWS Fortress",
            stat_msf: "Metasploit Framework töhfəsi (PR)",
            stat_icpc: "ICPC Şimali Avrasiya · Fəxri Fərman",

            side_bio: "Süni İntellekt & Kibertəhlükəsizlik Tədqiqatçısı | Hacker & Quraşdırılmış Sistemlər Həvəskarı.",
            side_htb_title: "Tədqiqatlar & Açıq Mənbə",
            side_htb_rarity: "2 akademik nəşr (GNN modelləri) · zəiflik təyini və açıq mənbə layihələri",
            side_quick_stats: "Qısa Məlumat",
            lbl_degree: "Dərəcə",
            lbl_focus: "Fokus",
            lbl_languages: "Dillər",
            stat_degree: "Doktorant · MSc",
            stat_specialty: "İzah Edilə Bilən Sİ və Təhlükəsizlik",

            sec_about_title: "Haqqımda",
            sec_about_desc: "Proqram təminatı zəifliklərinin təyini, avtomatlaşdırılmış sızma testi alətləri və avadanlıq təhlükəsizliyi üçün izah edilə bilən dərin öyrənmə modelləri hazırlayan Süni İntellekt mühəndisi.",

            sec_edu_title: "Təhsil",
            hero_card_title: "Doktorant · Kompüter Mühəndisliyi",
            hero_card_sub: "Düzce Universiteti",
            edu_phd_title: "Kompüter Mühəndisliyi üzrə Doktorantura (PhD)",
            edu_phd_school: "Düzce Universiteti / Kompüter Mühəndisliyi",
            edu_phd_date: "2026 - Davam edir",
            edu_phd_desc: "Proqram təminatı zəifliklərinin təyini üçün izah edilə bilən süni intellekt və dərin öyrənmə üzrə tədqiqatların davam etdirildiyi doktorantura təhsili.",
            edu_msc_title: "Kompüter Mühəndisliyi Magistr (MSc)",
            edu_msc_school: "Düzce Universiteti / İrəli Sİ Tədqiqatları",
            edu_msc_date: "2024 - 2026",
            edu_msc_desc: "Qraf Neuron Şəbəkələri (GNN), Transformer Mimariləri (CodeBERT, Gemma) üzrə zəiflik analizi.",
            edu_bsc_title: "İnformasiya Texnologiyaları Bakalavr (BSc)",
            edu_bsc_school: "Naxçıvan Dövlət Universiteti / İnformasiya Texnologiyaları",
            edu_bsc_date: "2020 - 2024",
            edu_bsc_desc: "Əsas alqoritmlər, əməliyyat sistemləri, daxili sistemlər, məlumat strukturları və şəbəkə təhlükəsizliyi.",

            sec_exp_title: "Bacarıqlar & Texnologiyalar",
            exp_ai_title: "Süni İntellekt & Dərin Öyrənmə",
            exp_ai_desc: "Mənbə kodunda zəifliklərin aşkarlanması üçün Graphormer, GNN-lər, PyTorch və izah edilə bilən Sİ (XAI) modelləri.",
            exp_sec_title: "Kibertəhlükəsizlik & Etik Hakerlik",
            exp_sec_desc: "Sızma testi, Metasploit modul inkişafı, veb təhlükəsizliyi, SSRF/RCE exploit mühəndisliyi.",
            exp_emb_title: "Daxili Sistemlər & Avadanlıq",
            exp_emb_desc: "C/C++, Rust, mikrokontrollerlər, aşağı səviyyəli yaddaş təhlükəsizliyi və proqram təminatının tərs mühəndisliyi.",
            exp_py_title: "Python & Sistem Avtomatlaşdırılması",
            exp_py_desc: "Avtomatlaşdırılmış təhlükəsizlik skanerləri, laboratoriya ssenariləri, xüsusi CLI alətləri, Django ilə veb tətbiqlər və məlumat analizi skriptləri.",
            exp_cv_title: "Görüntü, Səs & Məlumat Emalı",
            exp_cv_desc: "Görüntü və video analizi, səs siqnalının emalı və məlumat analizi axınları — obyekt aşkarlama, şəxsin yenidən tanınması, OCR və anomaliya aşkarlama modelləri.",
            exp_iot_title: "IoT & Quraşdırılmış Elektronika",
            exp_iot_desc: "Raspberry Pi, Arduino və ESP platformaları ilə iş, sensor inteqrasiyası və quraşdırılmış layihələrin başdan-sona qurulması.",

            sec_achieve_title: "Uğurlar & Sertifikatlar",
            achieve_pill: "Qlobal Fərqlənmə & Reytinq",
            htb_meta: "Hack The Box Nişanı · 04 Aprel 2026",
            htb_aws_title: "Respected by AWS — AWS Fortress",
            htb_aws_desc: "Hack The Box platformasındakı AWS Fortress sınağını tamamlayıb. Qlobal istifadəçilər arasında ilk 0.04%-dədir.",
            htb_view_badge: "HTB Uğurunu Yoxla",
            htb_view_profile: "HTB Profilinə Bax",
            icpc_meta: "Yarış Proqramlaşdırması · 13 Dekabr 2020",
            icpc_title: "ICPC Northern Eurasia Finals — Honorable Mention",
            icpc_desc: "ICPC Şimali Avrasiya Finallarında (NERC 2020) alqoritmlər və məlumat strukturları üzrə Fəxri Fərmana layiq görüldü.",

            pub_eyebrow: "Akademik & Açıq Mənbə",
            sec_pub_title: "Nəşrlər & Layihələr",
            pub_sub: "İzah edilə bilən zəiflik təyini üçün qabaqcıl dərin öyrənmə yanaşmaları və exploit modulu inkişafı.",
            pub_badge_conf: "Beynəlxalq Konfrans",
            pub_conf_title: "Graphormer and CodeBERT-Based Hybrid Vulnerability Detection",
            pub_conf_desc: "Graphormer strukturu və CodeBERT mətn semantikasını birləşdirən zəiflik təyini modeli.",
            pub_peer: "Rəyçili",
            pub_badge_journal: "Məqalə",
            pub_journal_title: "VuldGemma: An Explainable Multi-Modal Approach for Software Vulnerability Detection",
            pub_journal_desc: "Zəiflik proqnozları üçün diqqət xəritələri təqdim edən izah edilə bilən çoxmodallı LLM/GNN modeli.",
            link_source: "Mənbə kodu",

            proj_badge_metasploit: "Metasploit Modulu • PR #21616",
            proj_flowise_title: "Flowise RCE Module & Session Security (Metasploit PR #21616)",
            proj_flowise_desc: "Rəsmi Metasploit Framework modulu (Pull Request #21616) — RCE və seans təhlükəsizlik istismarı.",
            proj_flowise_link_pr: "GitHub PR #21616",
            proj_flowise_link_db: "Rapid7 VeDB",
            proj_flowise_link_blog: "Rapid7 Release Wrap-Up",

            proj_badge_proxy: "Açıq Mənbə Alət · Rust",
            proj_proxy_title: "AJProxy — HTTP/HTTPS Ələ Keçirmə Proksisi & Pentest Mühiti",
            proj_proxy_desc: "Sıfırdan Rust ilə yazılmış yüksək performanslı ələ keçirmə proksisi: yerli TLS ələ keçirmə, canlı sorğu redaktəsi, Intruder fuzzing mühərriki (Sniper, Battering Ram, Pitchfork, Cluster Bomb), RFC 6455 WebSocket paketi, Repeater, Decoder və Comparer.",

            sec_contact_title: "İnteraktiv Terminal & Əlaqə",
            contact_sub: "E-poçt və ya sosial profillər vasitəsilə əlaqə saxlayın — və ya aşağıdakı interaktiv terminalı kəşf edin.",
            lbl_email: "E-poçt Ünvanı",
            term_welcome: "Əlaqə üçün 'help' və ya 'contact' daxil edin.",
            term_prompt_hint: "Əmrlər: help | whoami | skills | htb | publications | contact | clear",
            term_placeholder: "əmr daxil edin (məs. help, skills)...",

            footer_copy: "© 2026 Abdul Jafarov. GitHub Pages üçün dizayn edilib.",
            footer_top: "Yuxarı qayıt"
        }
    };

    // ==========================================
    // 2. TYPEWRITER
    // ==========================================
    const typingEl = document.getElementById('typing-text');
    let currentLang = 'en';
    let typeTimer = null, phraseIdx = 0, charIdx = 0, deleting = false;

    function typeStep() {
        const phrases = titlesByLang[currentLang] || titlesByLang.en;
        const phrase = phrases[phraseIdx % phrases.length];
        charIdx += deleting ? -1 : 1;
        typingEl.textContent = phrase.slice(0, charIdx);

        let delay = deleting ? 28 : 62;
        if (!deleting && charIdx === phrase.length) { deleting = true; delay = 2200; }
        else if (deleting && charIdx === 0) { deleting = false; phraseIdx++; delay = 380; }
        typeTimer = setTimeout(typeStep, delay);
    }

    function restartTypewriter() {
        if (!typingEl) return;
        clearTimeout(typeTimer);
        phraseIdx = 0; charIdx = 0; deleting = false;
        if (prefersReducedMotion) {
            typingEl.textContent = titlesByLang[currentLang][0];
            return;
        }
        typeStep();
    }

    // ==========================================
    // 3. LANGUAGE
    // ==========================================
    function applyLanguage(lang) {
        if (!I18N[lang]) lang = 'en';
        currentLang = lang;
        try { localStorage.setItem('site_lang', lang); } catch (_) { /* private mode */ }
        document.documentElement.lang = lang;

        const dict = I18N[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const val = dict[el.dataset.i18n];
            if (val !== undefined) el.textContent = val;
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const val = dict[el.dataset.i18nPlaceholder];
            if (val !== undefined) el.setAttribute('placeholder', val);
        });
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
        });
        restartTypewriter();
    }

    function initialLanguage() {
        let stored = null;
        try { stored = localStorage.getItem('site_lang'); } catch (_) { /* ignore */ }
        if (stored && I18N[stored]) return stored;
        const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
        return I18N[nav] ? nav : 'en';
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });
    applyLanguage(initialLanguage());

    // ==========================================
    // 4. HEADER: scrolled state, progress bar, mobile menu
    // ==========================================
    const header = document.querySelector('.site-header');
    const progress = document.querySelector('.scroll-progress');
    let ticking = false;

    function onScroll() {
        const y = window.scrollY;
        header.classList.toggle('is-scrolled', y > 8);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
        // Above the first section: no nav item is active
        const first = document.getElementById('about');
        if (first && y + window.innerHeight * 0.5 < first.offsetTop) {
            document.querySelectorAll('.nav a.is-active').forEach(a => { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
        }
        ticking = false;
    }
    window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
    }, { passive: true });
    onScroll();

    const menuBtn = document.querySelector('.menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    function setMenu(open) {
        mobileNav.classList.toggle('is-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        menuBtn.innerHTML = open
            ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
            : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    }
    menuBtn.addEventListener('click', () => setMenu(!mobileNav.classList.contains('is-open')));
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 1080) setMenu(false); });

    // ==========================================
    // 5. SCROLL-SPY (active nav link)
    // ==========================================
    const navLinks = [...document.querySelectorAll('.nav a')];
    const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window) {
        const spy = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const id = '#' + entry.target.id;
                navLinks.forEach(a => {
                    const active = a.getAttribute('href') === id;
                    a.classList.toggle('is-active', active);
                    if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(s => spy.observe(s));
    }

    // ==========================================
    // 6. SCROLL ANIMATIONS
    // ==========================================
    const revealEls = [...document.querySelectorAll('.reveal')];
    const sectionHeads = [...document.querySelectorAll('.section-head')];
    const canAnimate = !prefersReducedMotion && 'IntersectionObserver' in window;
    const isTouch = window.matchMedia('(max-width: 900px), (pointer: coarse)').matches;

    // Stagger index among sibling .reveal elements (grid cards, pillars, list items)
    revealEls.forEach(el => {
        const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
        if (sibs.length > 1) el.style.setProperty('--d', isTouch ? `${Math.min(sibs.indexOf(el), 1) * 60}ms` : `${Math.min(sibs.indexOf(el), 5) * 110}ms`);
    });

    function show(el) {
        if (el.classList.contains('is-visible')) return;
        el.classList.add('is-visible');
        if (el.matches('.stats')) countUp(el);
        const done = e => {
            if (e.target !== el || e.propertyName !== 'transform') return;
            el.classList.add('is-done');
            el.removeEventListener('transitionend', done);
        };
        el.addEventListener('transitionend', done);
    }
    function hide(el) {
        el.classList.remove('is-visible', 'is-done');
    }

    if (!canAnimate) {
        revealEls.concat(sectionHeads).forEach(el => el.classList.add('is-visible', 'is-done'));
    } else {
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                const el = entry.target;
                if (entry.isIntersecting) show(el);
                // Replay: reset only when the element drops back below the viewport (scrolling up),
                // so content above the reader never flickers.
                else if (entry.boundingClientRect.top > window.innerHeight) hide(el);
            });
        }, isTouch
            // Phones: start while the element is still ~35% of a screen below the fold
            ? { rootMargin: '0px 0px 35% 0px', threshold: 0 }
            : { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
        revealEls.concat(sectionHeads).forEach(el => io.observe(el));
    }

    // Count-up numbers in the stats strip
    function countUp(root) {
        root.querySelectorAll('.num[data-count]').forEach(el => {
            const target = parseFloat(el.dataset.count);
            const decimals = parseInt(el.dataset.decimals || '0', 10);
            if (!canAnimate) { el.textContent = target.toFixed(decimals); return; }
            const dur = 1600, t0 = performance.now();
            const tick = now => {
                const p = Math.min((now - t0) / dur, 1);
                const eased = 1 - Math.pow(1 - p, 4);
                el.textContent = (target * eased).toFixed(decimals);
                if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
    }

    // Scroll-linked effects: hero parallax + timeline drawing
    const heroCopy = document.querySelector('.hero-copy');
    const portraitWrap = document.querySelector('.portrait-wrap');
    const timeline = document.querySelector('.timeline');
    const desktop = window.matchMedia('(min-width: 901px)');

    function scrollEffects() {
        const y = window.scrollY, vh = window.innerHeight;
        if (canAnimate && desktop.matches && y < vh * 1.2) {
            const k = Math.min(y / vh, 1);
            heroCopy.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
            heroCopy.style.opacity = String(1 - k * 0.9);
            portraitWrap.style.transform = `translate3d(0, ${y * 0.08}px, 0) scale(${1 - k * 0.06})`;
        } else if (!desktop.matches) {
            heroCopy.style.transform = portraitWrap.style.transform = heroCopy.style.opacity = '';
        }
        if (timeline) {
            const r = timeline.getBoundingClientRect();
            const p = canAnimate ? (vh * 0.75 - r.top) / r.height : 1;
            timeline.style.setProperty('--tl', Math.max(0, Math.min(p, 1)).toFixed(3));
        }
    }
    let fxTicking = false;
    window.addEventListener('scroll', () => {
        if (!fxTicking) { requestAnimationFrame(() => { scrollEffects(); fxTicking = false; }); fxTicking = true; }
    }, { passive: true });
    window.addEventListener('resize', scrollEffects);
    scrollEffects();

    // Pointer-following spotlight on light cards (fine pointers only)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll('.card, .pillar').forEach(card => {
            card.addEventListener('pointermove', e => {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - r.left}px`);
                card.style.setProperty('--my', `${e.clientY - r.top}px`);
            });
        });
    }

    // ==========================================
    // 6b. LIVING BACKGROUND — real snippets from AJProxy (Rust) and analizscript (Python)
    // ==========================================
    const SNIPPETS = [
String.raw`// AJProxy · src/proxy/listener.rs
pub fn get_local_ip() -> String {
    if let Ok(socket) = std::net::UdpSocket::bind("0.0.0.0:0") {
        if socket.connect("8.8.8.8:80").is_ok() {
            if let Ok(addr) = socket.local_addr() {
                return addr.ip().to_string();
            }
        }
    }
    "127.0.0.1".into()
}

pub static ref UPSTREAM_AGENT: ureq::Agent = {
    let tls_connector = native_tls::TlsConnector::builder()
        .danger_accept_invalid_certs(true)
        .build()
        .unwrap_or_else(|_| native_tls::TlsConnector::new().unwrap());
    ureq::AgentBuilder::new()
        .tls_connector(Arc::new(tls_connector))
        .redirects(0)
        .timeout(Duration::from_secs(60))
        .max_idle_connections(100)
        .build()
};`,
String.raw`# analizscript · htbrecon.py
def nmap_full_scan(ip, results):
    """Phase-1: nmap -p- --min-rate 1000 -sS <ip>"""
    cmd = ['nmap', '-p-', '--min-rate', '1000', '-sS', ip]
    t0 = time.time()
    proc = subprocess.run(cmd, capture_output=True, text=True)
    elapsed = time.time() - t0
    output = proc.stdout

    # Parse open / filtered ports
    open_ports = re.findall(r'^(\d+)/\w+\s+open\s', output, re.MULTILINE)
    filtered_ports = re.findall(r'^(\d+)/\w+\s+filtered\s', output, re.MULTILINE)
    results['open_ports'] = open_ports
    results['filtered_ports'] = filtered_ports

_lock = threading.Lock()

def tprint(*args, **kwargs):
    """Thread-safe print."""
    with _lock:
        print(*args, **kwargs, flush=True)`,
String.raw`// AJProxy · src/intruder/mod.rs
impl IntruderEngine {
    /// Count number of §...§ marked positions in template
    pub fn count_positions(template: &str) -> usize {
        let count = template.matches('§').count();
        count / 2
    }

    pub fn build_combinations(
        attack_type: &AttackType,
        template: &str,
        payload_sets: &[PayloadSet],
        pos_set_indices: &[usize],
    ) -> Vec<(String, String)> {
        let pos_count = Self::count_positions(template);
        if pos_count == 0 {
            return Vec::new();
        }
        let mut results = Vec::new();
        // Sniper · Battering Ram · Pitchfork · Cluster Bomb
    }
}`,
String.raw`// AJProxy · src/codec/jwt.rs
pub fn decode(input: &str) -> Result<String, String> {
    let clean = input.trim();
    let parts: Vec<&str> = clean.split('.').collect();
    if parts.len() < 2 {
        return Err("Invalid JWT structure".to_string());
    }
    let header_bytes = base64::decode(parts[0])
        .map_err(|e| format!("JWT Header Decode Error: {}", e))?;
    let payload_bytes = base64::decode(parts[1])
        .map_err(|e| format!("JWT Payload Decode Error: {}", e))?;
    let mut out = String::new();
    out.push_str("=== JWT HEADER ===\n");
    Ok(out)
}`,
String.raw`# analizscript · htbrecon.py
def nmap_detailed_scan(ip, open_ports, results):
    """Phase-2: nmap -p <ports> -sC -sV <ip>"""
    if not open_ports:
        return
    ports_str = ','.join(open_ports)
    cmd = ['nmap', '-p', ports_str, '-sC', '-sV', ip]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    results['detailed'] = proc.stdout

// AJProxy · src/codec/base64.rs
pub fn decode(input: &str) -> Result<Vec<u8>, String> {
    let clean: String = input.chars()
        .filter(|c| !c.is_whitespace()).collect();
    STANDARD.decode(&clean)
        .or_else(|_| URL_SAFE_NO_PAD.decode(&clean))
        .map_err(|e| format!("Base64 Decode Error: {}", e))
}`
    ];

    const KW = new Set(['pub','fn','let','mut','if','else','return','use','impl','struct','for','in','match','Ok','Err','Self','self','def','import','with','not','as','static','ref','true','false','None','String','Vec','usize','str','u8']);

    // Minimal tokenizer -> DOM spans (no innerHTML)
    function highlight(line) {
        const frag = document.createDocumentFragment();
        const add = (cls, text) => {
            if (!text) return;
            if (!cls) { frag.append(text); return; }
            const sp = document.createElement('span'); sp.className = cls; sp.textContent = text; frag.append(sp);
        };
        const cIdx = (() => { const m = line.match(/^\s*(\/\/|#(?!\[))/); return m ? m.index : -1; })();
        if (cIdx >= 0) { add(line.includes('·') ? 'c file' : 'c', line); return frag; }
        const re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b(?=\s*\()|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
        let last = 0, m;
        while ((m = re.exec(line))) {
            add('', line.slice(last, m.index));
            const t = m[0];
            if (t[0] === '"' || t[0] === "'") add('s', t);
            else if (/^\d+$/.test(t)) add('n', t);
            else if (KW.has(t)) add('k', t);
            else if (line[re.lastIndex] === '(' || /\s*\(/.test(line.slice(re.lastIndex, re.lastIndex + 2))) add('f', t);
            else add('', t);
            last = re.lastIndex;
        }
        add('', line.slice(last));
        return frag;
    }

    const field = document.querySelector('.code-field');
    function buildCodeField() {
        if (!field) return;
        field.replaceChildren();
        const cols = Math.max(2, Math.min(5, Math.floor(window.innerWidth / 360)));
        for (let i = 0; i < cols; i++) {
            const col = document.createElement('div');
            col.className = 'code-col' + (i % 2 ? ' is-down' : '');
            const track = document.createElement('div');
            track.className = 'code-track';
            track.style.setProperty('--t', `${110 + ((i * 37) % 60)}s`);
            // Two identical halves -> seamless loop at -50%
            const lines = [];
            for (let k = 0; k < SNIPPETS.length; k++) lines.push(...SNIPPETS[(i + k) % SNIPPETS.length].split('\n'), '', '');
            for (let half = 0; half < 2; half++) {
                lines.forEach(l => { track.append(highlight(l), '\n'); });
            }
            col.append(track);
            field.append(col);
        }
    }
    buildCodeField();
    let lastCols = 0, rT;
    window.addEventListener('resize', () => {
        clearTimeout(rT);
        rT = setTimeout(() => {
            const c = Math.max(2, Math.min(5, Math.floor(window.innerWidth / 360)));
            if (c !== lastCols) { lastCols = c; buildCodeField(); }
        }, 200);
    });
    lastCols = Math.max(2, Math.min(5, Math.floor(window.innerWidth / 360)));

    // ==========================================
    // 7. INTERACTIVE TERMINAL
    // ==========================================
    const termOut = document.getElementById('terminal-output');
    const termForm = document.getElementById('terminal-form');
    const termInput = document.getElementById('terminal-input');

    // Tiny DOM helper: h('div', {class: 'x'}, 'text', childNode, ...)
    function h(tag, attrs, ...children) {
        const el = document.createElement(tag);
        Object.entries(attrs || {}).forEach(([k, v]) => {
            if (k === 'class') el.className = v; else el.setAttribute(k, v);
        });
        children.flat().forEach(c => el.append(c instanceof Node ? c : document.createTextNode(String(c))));
        return el;
    }
    const link = (href, text) => h('a', { href, target: href.startsWith('http') ? '_blank' : '_self', rel: 'noopener' }, text || href);
    const line = (cls, ...c) => h('div', { class: 't-line ' + (cls || '') }, ...c);

    const HTB_URL = 'https://profile.hackthebox.com/profile/019d212c-c348-7008-9069-35beb7cd9b38';

    const COMMANDS = {
        help: () => [
            line('t-head', 'Available commands:'),
            h('div', { class: 't-grid' },
                h('span', { class: 't-accent' }, 'whoami'), h('span', {}, 'Engineer bio'),
                h('span', { class: 't-accent' }, 'htb'), h('span', {}, 'Hack The Box stats & AWS badge'),
                h('span', { class: 't-accent' }, 'skills'), h('span', {}, 'Tech stack (AI, Security, Embedded C/C++/Rust, JS, PHP)'),
                h('span', { class: 't-accent' }, 'publications'), h('span', {}, 'Research papers & Metasploit PR #21616'),
                h('span', { class: 't-accent' }, 'contact'), h('span', {}, 'Email & profile links'),
                h('span', { class: 't-accent' }, 'clear'), h('span', {}, 'Clear terminal screen')
            )
        ],
        whoami: () => [
            line('t-ok', 'Abdul Jafarov (Əbdül Cəfərov) — AI & Cybersecurity Researcher, MSc Computer Engineer, PhD Student in Computer Engineering (Düzce University), Hacker, and Embedded Systems (C/C++, Rust, JS, PHP) Specialist. Continuous learner, researcher, and builder.')
        ],
        htb: () => [
            line('t-warn t-head', 'Hack The Box Credentials:'),
            line('', '- Achievement: Respected by AWS (AWS Fortress Completed)'),
            line('', '- Rarity: Top 0.04% of global users'),
            line('', '- Earned Date: 04 Apr 2026'),
            line('', '- Profile: ', link(HTB_URL))
        ],
        skills: () => [
            line('t-head', 'Technical Stack & Domain Expertise:'),
            line('', h('span', { class: 't-accent' }, '[AI / Deep Learning] '), 'PyTorch, Graph Neural Networks (Graphormer, GNNs), CodeBERT, Gemma, Multi-Modal Learning'),
            line('', h('span', { class: 't-accent' }, '[Cybersecurity] '), 'Vulnerability Research, Exploit Development, Metasploit Framework (PR #21616), Pen Testing'),
            line('', h('span', { class: 't-accent' }, '[Embedded Systems] '), 'Raspberry Pi, Arduino, Microcontrollers, Firmware Dev (C/C++, Rust), Hardware Security'),
            line('', h('span', { class: 't-accent' }, '[Vision / Audio / Data] '), 'Image & video analysis, audio processing, OCR, anomaly detection'),
            line('', h('span', { class: 't-accent' }, '[Languages] '), 'Python, C/C++, Rust, JavaScript (JS), PHP, Bash/Shell, SQL')
        ],
        publications: () => [
            line('t-head', 'Academic Publications & Exploits:'),
            line('', '1. Graphormer and CodeBERT-Based Hybrid Vulnerability Detection (Int. Conference)'),
            line('', '2. VuldGemma: An Explainable Multi-Modal Approach for Software Vulnerability Detection'),
            line('', '3. Metasploit Framework: Flowise RCE Module (Pull Request #21616) — ', link('https://github.com/rapid7/metasploit-framework/pull/21616', 'PR #21616')),
            line('', '4. AJProxy: HTTP/HTTPS interception proxy & pentest workbench in Rust — ', link('https://github.com/jafarov007/AJProxy', 'github.com/jafarov007/AJProxy'))
        ],
        contact: () => [
            line('', '- Email: ', link('mailto:jafarovabdul012@gmail.com', 'jafarovabdul012@gmail.com')),
            line('', '- GitHub: ', link('https://github.com/jafarov007')),
            line('', '- LinkedIn: ', link('https://tr.linkedin.com/in/abdul-jafarov-4123b537a')),
            line('', '- HTB Profile: ', link(HTB_URL))
        ]
    };

    function run(raw) {
        const cmd = raw.trim().toLowerCase();
        if (!cmd) return;
        if (cmd === 'clear') { termOut.replaceChildren(); return; }

        const block = h('div', { class: 't-block' },
            line('', h('span', { class: 't-prompt' }, 'jafarov007@sec-lab:~$ '), h('span', { class: 't-cmd' }, cmd))
        );
        const handler = COMMANDS[cmd];
        block.append(...(handler
            ? handler()
            : [line('t-warn', `Command not found: '${cmd}'. Type 'help' for options.`)]));
        termOut.append(block);
        termOut.scrollTop = termOut.scrollHeight;
    }

    // Command history (↑ / ↓)
    const history = [];
    let histIdx = 0;

    termForm.addEventListener('submit', e => {
        e.preventDefault();
        const v = termInput.value;
        if (v.trim()) { history.push(v); histIdx = history.length; }
        run(v);
        termInput.value = '';
    });
    termInput.addEventListener('keydown', e => {
        if (e.key === 'ArrowUp' && histIdx > 0) { histIdx--; termInput.value = history[histIdx]; e.preventDefault(); }
        else if (e.key === 'ArrowDown') {
            histIdx = Math.min(histIdx + 1, history.length);
            termInput.value = history[histIdx] || '';
            e.preventDefault();
        }
    });
    document.querySelectorAll('.terminal-chips button').forEach(btn => {
        btn.addEventListener('click', () => run(btn.dataset.cmd));
    });
})();
