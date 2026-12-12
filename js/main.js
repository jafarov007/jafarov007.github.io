// Abdul Jafarov — Portfolio
// i18n (EN / TR / AZ), typewriter, header state, scroll-spy, reveal-on-scroll, interactive terminal.
// Vanilla JS, no dependencies.

(() => {
    'use strict';
    window.__ajReady = true;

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
            edu_phd_desc: "Ongoing doctoral research on neuro-symbolic, CPU-first and multi-language software vulnerability verification, combining program analysis with explainable deep learning.",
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
            proj_badge_phd: "Doctoral Research · In Progress",
            proj_phd_title: "Neuro-Symbolic Vulnerability Verification",
            proj_phd_desc: "A neuro-symbolic, CPU-first and multi-language vulnerability verification approach that reasons about source code without compiling it.",
            proj_badge_xdr: "Security Platform · In Development",
            proj_xdr_title: "Unified XDR Platform",
            proj_xdr_desc: "Rust-based cross-platform EDR agent, SIEM/SOAR server and AI-assisted detection pipeline.",
            proj_in_dev: "In development",

            sec_contact_title: "Interactive Terminal & Contact",
            contact_sub: "Reach out by email or social profiles — or explore the interactive terminal below.",
            lbl_email: "Email Address",
            term_welcome: "Welcome to sec-lab. Type 'help' to see commands, or try 'neofetch', 'ls' and 'cat about.txt'.",
            term_prompt_hint: "Tip: Tab completes, ↑/↓ browse history, 'goto research' scrolls the page, 'lang tr' switches language.",
            term_placeholder: "type a command (e.g. help, neofetch, ls)...",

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
            edu_phd_desc: "Program analizini açıklanabilir derin öğrenmeyle birleştiren; nöro-sembolik, CPU'da çalışan ve çok dilli yazılım zafiyet doğrulama üzerine sürdürülen doktora araştırması.",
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
            proj_badge_phd: "Doktora Araştırması · Devam Ediyor",
            proj_phd_title: "Nöro-Sembolik Zafiyet Doğrulama",
            proj_phd_desc: "Kaynak kodu derlemeden analiz eden; nöro-sembolik, CPU'da çalışan ve çok dilli bir zafiyet doğrulama yaklaşımı.",
            proj_badge_xdr: "Güvenlik Platformu · Geliştiriliyor",
            proj_xdr_title: "Bütünleşik XDR Platformu",
            proj_xdr_desc: "Rust tabanlı, platformlar arası EDR ajanı, SIEM/SOAR sunucusu ve yapay zeka destekli tespit hattı.",
            proj_in_dev: "Geliştiriliyor",

            sec_contact_title: "İnteraktif Terminal & İletişim",
            contact_sub: "E-posta veya sosyal profiller üzerinden ulaşın — ya da aşağıdaki interaktif terminali keşfedin.",
            lbl_email: "E-posta Adresi",
            term_welcome: "sec-lab'a hoş geldiniz. Komutları görmek için 'help' yazın ya da 'neofetch', 'ls' ve 'cat about.txt' deneyin.",
            term_prompt_hint: "İpucu: Tab tamamlar, ↑/↓ geçmişte gezer, 'goto research' sayfayı kaydırır, 'lang en' dili değiştirir.",
            term_placeholder: "bir komut yazın (örn. help, neofetch, ls)...",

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
            edu_phd_desc: "Proqram analizini izah edilə bilən dərin öyrənmə ilə birləşdirən; neyro-simvolik, CPU-da işləyən və çoxdilli proqram təminatı zəifliklərinin yoxlanılması üzrə davam edən doktorantura tədqiqatı.",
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
            proj_badge_phd: "Doktorantura Tədqiqatı · Davam Edir",
            proj_phd_title: "Neyro-Simvolik Zəiflik Yoxlanılması",
            proj_phd_desc: "Mənbə kodunu kompilyasiya etmədən təhlil edən; neyro-simvolik, CPU-da işləyən və çoxdilli zəiflik yoxlama yanaşması.",
            proj_badge_xdr: "Təhlükəsizlik Platforması · İnkişaf Etdirilir",
            proj_xdr_title: "Vahid XDR Platforması",
            proj_xdr_desc: "Rust əsaslı, platformalararası EDR agenti, SIEM/SOAR serveri və süni intellekt dəstəkli aşkarlama xətti.",
            proj_in_dev: "İnkişaf etdirilir",

            sec_contact_title: "İnteraktiv Terminal & Əlaqə",
            contact_sub: "E-poçt və ya sosial profillər vasitəsilə əlaqə saxlayın — və ya aşağıdakı interaktiv terminalı kəşf edin.",
            lbl_email: "E-poçt Ünvanı",
            term_welcome: "sec-lab-a xoş gəlmisiniz. Əmrləri görmək üçün 'help' yazın və ya 'neofetch', 'ls' və 'cat about.txt' sınayın.",
            term_prompt_hint: "İpucu: Tab tamamlayır, ↑/↓ tarixçədə gəzir, 'goto research' səhifəni sürüşdürür, 'lang en' dili dəyişir.",
            term_placeholder: "əmr daxil edin (məs. help, neofetch, ls)...",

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
    // Scroll-driven CSS animations handle reveals on touch devices (class set in <head>)
    const cssDriven = document.documentElement.classList.contains('sda');

    // Stagger index among sibling .reveal elements (grid cards, pillars, list items)
    revealEls.forEach(el => {
        const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
        if (sibs.length > 1) el.style.setProperty('--d', isTouch ? `${Math.min(sibs.indexOf(el), 2) * 70}ms` : `${Math.min(sibs.indexOf(el), 5) * 110}ms`);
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
    } else if (cssDriven) {
        // CSS animates the cards with the scroll itself; JS only handles the title wipe and the counters
        revealEls.forEach(el => el.classList.add('is-visible', 'is-done'));
        const ioLite = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                const el = entry.target;
                if (entry.isIntersecting) { el.classList.add('is-visible'); if (el.matches('.stats') && !el.dataset.counted) { el.dataset.counted = '1'; countUp(el); } }
                else if (entry.boundingClientRect.top > window.innerHeight) el.classList.remove('is-visible');
            });
        }, { rootMargin: '0px', threshold: 0 });
        sectionHeads.concat(revealEls.filter(el => el.matches('.stats'))).forEach(el => ioLite.observe(el));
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
            // Touch fallback (no scroll-driven CSS): start the moment the first pixel enters
            ? { rootMargin: '0px', threshold: 0 }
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
        if (isTouch && cssDriven) return; // parallax is desktop-only; timeline line is drawn by CSS
        const y = window.scrollY, vh = window.innerHeight;
        if (canAnimate && desktop.matches && y < vh * 1.2) {
            const k = Math.min(y / vh, 1);
            heroCopy.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
            heroCopy.style.opacity = String(1 - k * 0.9);
            portraitWrap.style.transform = `translate3d(0, ${y * 0.08}px, 0) scale(${1 - k * 0.06})`;
        } else if (!desktop.matches && heroCopy.style.transform) {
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
    // 7. INTERACTIVE TERMINAL — a tiny shell with a virtual filesystem
    // ==========================================
    const termOut = document.getElementById('terminal-output');
    const termForm = document.getElementById('terminal-form');
    const termInput = document.getElementById('terminal-input');
    const promptLong = document.querySelector('.terminal-form label .long');
    const promptShort = document.querySelector('.terminal-form label .short');
    const termTitle = document.querySelector('.terminal-title');

    // ---- DOM helpers (no innerHTML anywhere: user input is always text) ----
    function h(tag, attrs, ...children) {
        const el = document.createElement(tag);
        Object.entries(attrs || {}).forEach(([k, v]) => {
            if (k === 'class') el.className = v; else el.setAttribute(k, v);
        });
        children.flat(Infinity).forEach(c => el.append(c instanceof Node ? c : document.createTextNode(String(c))));
        return el;
    }
    const link = (href, text) => h('a', { href, target: href.startsWith('http') ? '_blank' : '_self', rel: 'noopener' }, text || href.replace(/^mailto:/, ''));
    const line = (cls, ...c) => h('div', { class: 't-line ' + (cls || '') }, ...c);
    const span = (cls, text) => h('span', { class: cls }, text);
    // Clickable command: runs itself when clicked
    const cmdLink = (text, run_ = text) => {
        const b = h('button', { type: 'button', class: 't-cmdlink' }, text);
        b.addEventListener('click', () => { run(run_); termInput.focus({ preventScroll: true }); });
        return b;
    };
    // Turn URLs and e-mail addresses inside plain text into links
    function linkify(text) {
        const frag = document.createDocumentFragment();
        const re = /(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g;
        let last = 0, m;
        while ((m = re.exec(text))) {
            frag.append(text.slice(last, m.index));
            frag.append(m[0].includes('@') && !m[0].startsWith('http') ? link('mailto:' + m[0], m[0]) : link(m[0]));
            last = re.lastIndex;
        }
        frag.append(text.slice(last));
        return frag;
    }
    const textBlock = (text, cls) => text.split('\n').map(l => line(cls || '', linkify(l)));

    // ---- Shared facts ----
    const URLS = {
        github: 'https://github.com/jafarov007',
        linkedin: 'https://tr.linkedin.com/in/abdul-jafarov-4123b537a',
        htb: 'https://profile.hackthebox.com/profile/019d212c-c348-7008-9069-35beb7cd9b38',
        badge: 'https://labs.hackthebox.com/achievement/badge/3304698/163',
        email: 'mailto:jafarovabdul012@gmail.com',
        ajproxy: 'https://github.com/jafarov007/AJProxy',
        vuldgemma: 'https://github.com/jafarov007/VuldGemma',
        metasploit: 'https://github.com/rapid7/metasploit-framework/pull/21616',
        rapid7: 'https://www.rapid7.com/db/modules/exploit/multi/http/flowise_mcp_rce/'
    };
    const EMAIL = 'jafarovabdul012@gmail.com';
    const SECTIONS = { top: 'hero', about: 'about', education: 'education', expertise: 'expertise', research: 'research', projects: 'research', achievements: 'achievements', contact: 'contact' };

    // ---- Virtual filesystem ----
    const FILES = {
        'about.txt':
`Abdul Jafarov (Əbdül Cəfərov)
AI & Cyber Security Researcher · PhD Student in Computer Engineering · Hacker

Passionate AI and Cybersecurity Engineer focused on developing explainable deep
learning models for software vulnerability detection, automated exploit analysis,
and hardware security. Blending academic research with hands-on offensive security.`,
        'education.md':
`# Education
- PhD in Computer Engineering ........ Düzce University ............ 2026 - present
- MSc in Computer Engineering ........ Düzce University ............ 2024 - 2026
    GNNs, Transformers (CodeBERT, Gemma), multi-modal AI for vulnerability detection
- BSc in Information Technology ...... Nakhchivan State University .. 2020 - 2024`,
        'skills.json':
`{
  "ai_deep_learning": ["PyTorch", "GNNs", "Graphormer", "CodeBERT", "Gemma", "Transformers", "XAI"],
  "cyber_security":   ["Penetration Testing", "Exploit Development", "Metasploit", "Burp Suite", "HTB"],
  "vision_audio_data":["Image & Video Analysis", "Audio Processing", "OCR", "Anomaly Detection"],
  "embedded_iot":     ["C/C++", "Rust", "ARM", "Raspberry Pi", "Arduino", "ESP32", "Firmware"],
  "automation":       ["Python 3", "Django", "Bash", "Docker"],
  "languages":        ["Python", "C/C++", "Rust", "JavaScript", "PHP", "Bash", "SQL"]
}`,
        'achievements.log':
`[2026-04-04] Hack The Box · Respected by AWS — AWS Fortress completed (top 0.04% of users)
             verify: https://labs.hackthebox.com/achievement/badge/3304698/163
[2020-12-13] ICPC Northern Eurasia Finals (NERC 2020) — Honorable Mention`,
        'contact.vcf':
`BEGIN:VCARD
FN:Abdul Jafarov
TITLE:AI & Cyber Security Researcher
EMAIL:jafarovabdul012@gmail.com
URL:https://github.com/jafarov007
URL:https://tr.linkedin.com/in/abdul-jafarov-4123b537a
URL:https://profile.hackthebox.com/profile/019d212c-c348-7008-9069-35beb7cd9b38
END:VCARD`,
        'projects/ajproxy.md':
`# AJProxy — HTTP/HTTPS interception proxy & pentest workbench (Rust)
High-performance interception proxy written from the ground up in Rust (~7,500+ LOC):
native TLS interception, live request editing, Intruder fuzzing engine
(Sniper · Battering Ram · Pitchfork · Cluster Bomb), RFC 6455 WebSocket suite,
Repeater, Decoder and Comparer.
source: https://github.com/jafarov007/AJProxy`,
        'projects/xdr-platform.md':
`# Unified XDR Platform  [in development · private]
Rust-based cross-platform EDR agent, SIEM/SOAR server and AI-assisted
detection pipeline (Linux · Windows · macOS).`,
        'projects/phd-research.md':
`# Neuro-Symbolic Vulnerability Verification  [PhD research · in progress]
A neuro-symbolic, CPU-first and multi-language vulnerability verification
approach that reasons about source code without compiling it.
Düzce University · Computer Engineering`,
        'projects/metasploit-flowise.md':
`# Flowise RCE Module & Session Security — Metasploit PR #21616
Official Metasploit Framework exploit module targeting authenticated RCE and
session security bypass vectors.
pull request: https://github.com/rapid7/metasploit-framework/pull/21616
rapid7 db:    https://www.rapid7.com/db/modules/exploit/multi/http/flowise_mcp_rce/`,
        'publications/graphormer-codebert.md':
`# Graphormer and CodeBERT-Based Hybrid Vulnerability Detection
[International Conference · Peer Reviewed]
Hybrid model leveraging Graphormer structure-aware embeddings and CodeBERT token
semantics to detect deep security flaws in source code.`,
        'publications/vuldgemma.md':
`# VuldGemma: An Explainable Multi-Modal Approach for Software Vulnerability Detection
[Research Paper]
Multi-modal explainable LLM/GNN framework providing attention heatmaps and evidence
graphs for vulnerability predictions.
source: https://github.com/jafarov007/VuldGemma`
    };
    const DIRS = new Set(['', 'projects', 'publications']);
    let cwd = ''; // '' = home

    function resolve(path) {
        if (!path || path === '~' || path === '~/') return '';
        let parts = path.startsWith('~/') ? path.slice(2).split('/') : path.startsWith('/') ? path.slice(1).split('/') : (cwd ? cwd + '/' + path : path).split('/');
        const out = [];
        parts.forEach(p => { if (!p || p === '.') return; if (p === '..') out.pop(); else out.push(p); });
        return out.join('/');
    }
    const isDir = p => DIRS.has(p);
    const isFile = p => Object.prototype.hasOwnProperty.call(FILES, p);
    function listDir(dir) {
        const pre = dir ? dir + '/' : '';
        const names = new Set();
        Object.keys(FILES).forEach(f => { if (f.startsWith(pre)) { const rest = f.slice(pre.length); names.add(rest.includes('/') ? rest.split('/')[0] + '/' : rest); } });
        return [...names].sort((a, b) => (b.endsWith('/') - a.endsWith('/')) || a.localeCompare(b));
    }
    const promptPath = () => '~' + (cwd ? '/' + cwd : '');
    function updatePrompt() {
        if (promptLong) promptLong.textContent = `jafarov007@sec-lab:${promptPath()}$`;
        if (promptShort) promptShort.textContent = `${promptPath()}$`;
        if (termTitle) termTitle.textContent = `jafarov007@sec-lab:${promptPath()}`;
    }

    // ---- Commands ----
    const history = [];
    const COMMANDS = {
        help: { desc: 'list commands (help <cmd> for details)', run: (args) => {
            if (args[0] && COMMANDS[args[0]]) return [line('', span('t-accent', args[0]), ` — ${COMMANDS[args[0]].desc}`), COMMANDS[args[0]].usage ? line('t-muted', 'usage: ' + COMMANDS[args[0]].usage) : ''];
            const groups = [
                ['explore', ['whoami', 'neofetch', 'ls', 'cd', 'cat', 'tree', 'pwd']],
                ['profile', ['education', 'skills', 'projects', 'publications', 'htb', 'contact']],
                ['site', ['goto', 'open', 'copy', 'lang']],
                ['shell', ['history', 'date', 'echo', 'uname', 'clear']]
            ];
            const out = [line('t-head', 'Available commands — click one or type it. Tab completes, ↑/↓ browse history.')];
            groups.forEach(([g, cmds]) => {
                out.push(line('t-muted', `# ${g}`));
                out.push(h('div', { class: 't-grid' }, cmds.map(c => [cmdLink(c), span('', COMMANDS[c].desc)])));
            });
            return out;
        }},
        whoami: { desc: 'short bio', run: () => [line('t-ok', 'Abdul Jafarov (Əbdül Cəfərov) — AI & Cybersecurity Researcher, MSc Computer Engineer, PhD Student in Computer Engineering (Düzce University), Hacker, and Embedded Systems (C/C++, Rust, JS, PHP) Specialist. Continuous learner, researcher, and builder.')] },
        neofetch: { desc: 'system summary', run: () => {
            const art = [
                '     _       _ ',
                '    / \\     | |',
                '   / _ \\ _  | |',
                '  / ___ \\ |_| |',
                ' /_/   \\_\\___/ ',
                '               ',
                '  sec-lab      '
            ];
            const info = [
                [null, 'jafarov007@sec-lab'],
                [null, '------------------'],
                ['Name', 'Abdul Jafarov'],
                ['Role', 'AI & Cyber Security Researcher'],
                ['Degree', 'PhD Student · MSc Computer Eng.'],
                ['University', 'Düzce University'],
                ['Focus', 'Explainable AI & Security'],
                ['Langs', 'C/C++, Rust, Python, JS, PHP'],
                ['HTB', 'AWS Fortress · top 0.04%'],
                ['OSS', 'Metasploit PR #21616 · AJProxy'],
                ['Papers', '2 (GNN models)']
            ];
            const rows = Math.max(art.length, info.length);
            const grid = h('div', { class: 't-neofetch' });
            const artCol = h('pre', { class: 't-art' }, art.join('\n'));
            const infoCol = h('div', {});
            for (let i = 0; i < rows; i++) {
                const [k, v] = info[i] || [null, ''];
                infoCol.append(line('', k ? span('t-accent', k + ': ') : '', k ? v : span('t-head', v)));
            }
            const swatches = h('div', { class: 't-swatches' }, ['#FF5F57', '#FEBC2E', '#28C840', '#22D3EE', '#38BDF8', '#FB7185', '#E8EDF4'].map(c => h('span', { style: `background:${c}` })));
            infoCol.append(swatches);
            grid.append(artCol, infoCol);
            return [grid];
        }},
        ls: { desc: 'list files', usage: 'ls [-la] [dir]', run: (args) => {
            const long = args.some(a => /^-\w*l/.test(a));
            const target = resolve(args.find(a => !a.startsWith('-')) || '.');
            if (isFile(target)) return [line('', target.split('/').pop())];
            if (!isDir(target)) return [line('t-warn', `ls: cannot access '${args.find(a => !a.startsWith('-'))}': No such file or directory`)];
            const names = listDir(target);
            if (!long) return [line('', names.map((n, i) => [i ? '   ' : '', n.endsWith('/') ? cmdLink(n, `cd ${resolveRel(target, n)}`) : cmdLink(n, `cat ${resolveRel(target, n)}`)]))];
            return [line('t-muted', `total ${names.length}`)].concat(names.map(n => {
                const dir = n.endsWith('/');
                const size = dir ? 4096 : FILES[(target ? target + '/' : '') + n].length;
                return line('', span('t-muted', `${dir ? 'd' : '-'}rw-r--r--  1 jafarov007 staff ${String(size).padStart(5)} Dec 12 2026  `),
                    dir ? cmdLink(n, `cd ${resolveRel(target, n)}`) : cmdLink(n, `cat ${resolveRel(target, n)}`));
            }));
        }},
        cd: { desc: 'change directory', usage: 'cd <dir>', run: (args) => {
            const t = resolve(args[0] || '~');
            if (isDir(t)) { cwd = t; updatePrompt(); return []; }
            if (SECTIONS[args[0]]) return [line('t-muted', `hint: '${args[0]}' is a page section — try `, cmdLink(`goto ${args[0]}`))];
            return [line('t-warn', `cd: ${args[0]}: ${isFile(t) ? 'Not a directory' : 'No such file or directory'}`)];
        }},
        pwd: { desc: 'print working directory', run: () => [line('', '/home/jafarov007' + (cwd ? '/' + cwd : ''))] },
        cat: { desc: 'print a file', usage: 'cat <file>', run: (args) => {
            if (!args.length) return [line('t-warn', 'cat: missing file operand — try '), cmdLink('ls')];
            return args.flatMap(a => {
                const t = resolve(a);
                if (isFile(t)) return textBlock(FILES[t]);
                return [line('t-warn', `cat: ${a}: ${isDir(t) ? 'Is a directory' : 'No such file or directory'}`)];
            });
        }},
        tree: { desc: 'show the filesystem tree', run: () => {
            const out = [line('t-accent', '~')];
            const top = listDir('');
            top.forEach((n, i) => {
                const lastTop = i === top.length - 1;
                out.push(line('', span('t-muted', lastTop ? '└── ' : '├── '), n.endsWith('/') ? span('t-accent', n) : cmdLink(n, `cat ~/${n}`)));
                if (n.endsWith('/')) {
                    const kids = listDir(n.slice(0, -1));
                    kids.forEach((k, j) => out.push(line('', span('t-muted', (lastTop ? '    ' : '│   ') + (j === kids.length - 1 ? '└── ' : '├── ')), cmdLink(k, `cat ~/${n}${k}`))));
                }
            });
            out.push(line('t-muted', `${DIRS.size - 1} directories, ${Object.keys(FILES).length} files`));
            return out;
        }},
        education: { desc: 'degrees', run: () => textBlock(FILES['education.md']) },
        skills: { desc: 'tech stack', run: () => textBlock(FILES['skills.json']) },
        projects: { desc: 'open-source projects', run: () => [
            line('t-head', 'Projects & open source:'),
            line('', '• AJProxy — Rust HTTP/HTTPS interception proxy · ', cmdLink('cat projects/ajproxy.md'), ' · ', cmdLink('open ajproxy')),
            line('', '• Metasploit PR #21616 — Flowise RCE module · ', cmdLink('cat projects/metasploit-flowise.md'), ' · ', cmdLink('open metasploit')),
            line('', '• Unified XDR Platform (in development) · ', cmdLink('cat projects/xdr-platform.md')),
            line('', '• PhD research: neuro-symbolic vulnerability verification · ', cmdLink('cat projects/phd-research.md'))
        ]},
        publications: { desc: 'research papers', run: () => [
            line('t-head', 'Academic publications & exploits:'),
            line('', '1. Graphormer and CodeBERT-Based Hybrid Vulnerability Detection (Int. Conference) · ', cmdLink('more', 'cat publications/graphormer-codebert.md')),
            line('', '2. VuldGemma: An Explainable Multi-Modal Approach for Software Vulnerability Detection · ', cmdLink('more', 'cat publications/vuldgemma.md')),
            line('', '3. Metasploit Framework: Flowise RCE Module (Pull Request #21616) — ', link(URLS.metasploit, 'PR #21616'))
        ]},
        htb: { desc: 'Hack The Box achievements', run: () => [
            line('t-warn t-head', 'Hack The Box Credentials:'),
            line('', '- Achievement: Respected by AWS (AWS Fortress Completed)'),
            line('', '- Rarity: Top 0.04% of global users'),
            line('', '- Earned Date: 04 Apr 2026'),
            line('', '- Verify: ', link(URLS.badge)),
            line('', '- Profile: ', link(URLS.htb))
        ]},
        contact: { desc: 'email & profiles', run: () => [
            line('', '- Email: ', link(URLS.email), '  ', cmdLink('[copy]', 'copy email')),
            line('', '- GitHub: ', link(URLS.github)),
            line('', '- LinkedIn: ', link(URLS.linkedin)),
            line('', '- HTB Profile: ', link(URLS.htb))
        ]},
        goto: { desc: 'scroll the page to a section', usage: 'goto <' + Object.keys(SECTIONS).join('|') + '>', run: (args) => {
            const id = SECTIONS[(args[0] || '').toLowerCase()];
            if (!id) return [line('t-warn', 'usage: ' + COMMANDS.goto.usage)];
            document.getElementById(id).scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            return [line('t-ok', `→ scrolling to #${args[0]}`)];
        }},
        open: { desc: 'open a link in a new tab', usage: 'open <' + Object.keys(URLS).join('|') + '>', run: (args) => {
            const key = (args[0] || '').toLowerCase();
            const url = URLS[key];
            if (!url) return [line('t-warn', 'usage: ' + COMMANDS.open.usage)];
            if (url.startsWith('mailto:')) window.location.href = url; else window.open(url, '_blank', 'noopener');
            return [line('t-ok', `→ opening `, link(url))];
        }},
        copy: { desc: 'copy e-mail to clipboard', usage: 'copy email', run: (args) => {
            if ((args[0] || 'email') !== 'email') return [line('t-warn', 'usage: copy email')];
            const ok = line('t-ok', `✓ ${EMAIL} copied to clipboard`);
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(EMAIL).catch(() => { ok.textContent = `Copy failed — e-mail: ${EMAIL}`; ok.className = 't-line t-warn'; });
            } else { ok.textContent = `Clipboard unavailable — e-mail: ${EMAIL}`; }
            return [ok];
        }},
        lang: { desc: 'switch site language', usage: 'lang <en|tr|az>', run: (args) => {
            const l = (args[0] || '').toLowerCase();
            if (!I18N[l]) return [line('', `current: ${currentLang} · usage: lang <en|tr|az>`)];
            applyLanguage(l);
            return [line('t-ok', `✓ language set to ${l.toUpperCase()}`)];
        }},
        history: { desc: 'command history', run: () => history.length ? history.map((c, i) => line('', span('t-muted', String(i + 1).padStart(4) + '  '), cmdLink(c))) : [line('t-muted', '(empty)')] },
        date: { desc: 'current date & time', run: () => [line('', new Date().toString())] },
        echo: { desc: 'print text', usage: 'echo <text>', run: (args) => [line('', args.join(' '))] },
        uname: { desc: 'system information', run: (args) => [line('', args.includes('-a') ? 'Linux sec-lab 6.x #1 SMP x86_64 GNU/Linux — jafarov007.github.io' : 'Linux')] },
        clear: { desc: 'clear the screen (Ctrl+L)', run: () => { termOut.replaceChildren(); return null; } },
        // Hidden extras (not listed in help)
        sudo: { hidden: true, desc: '', run: () => [line('t-warn', 'jafarov007 is not in the sudoers file. This incident will be reported. 🙂')] },
        rm: { hidden: true, desc: '', run: (args) => [line('t-warn', args.join(' ').includes('-rf') ? 'rm: nice try — this lab is read-only.' : 'rm: read-only file system')] },
        exit: { hidden: true, desc: '', run: () => [line('', 'There is no exit from curiosity. Reach me instead: ', link(URLS.email))] },
        hack: { hidden: true, desc: '', run: () => [line('t-ok', 'Access granted… to my GitHub: '), line('', link(URLS.github))] }
    };
    const ALIASES = { ll: 'ls -la', dir: 'ls', '?': 'help', man: 'help', mail: 'open email', cls: 'clear', github: 'open github', linkedin: 'open linkedin', about: 'cat about.txt' };
    function resolveRel(dir, name) { return (dir ? dir + '/' : '') + name.replace(/\/$/, ''); }

    // Typo suggestions (Levenshtein distance)
    function lev(a, b) {
        const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
        for (let j = 1; j <= b.length; j++) d[0][j] = j;
        for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        return d[a.length][b.length];
    }
    function suggest(cmd) {
        let best = null, bd = 3;
        Object.keys(COMMANDS).filter(c => !COMMANDS[c].hidden).forEach(c => { const dd = lev(cmd, c); if (dd < bd) { bd = dd; best = c; } });
        return best;
    }

    function tokenize(raw) { return (raw.match(/"[^"]*"|'[^']*'|\S+/g) || []).map(t => t.replace(/^["']|["']$/g, '')); }

    function run(raw) {
        const input = raw.trim();
        if (!input) return;
        history.push(input); histIdx = history.length;
        const expanded = ALIASES[input.split(/\s+/)[0].toLowerCase()]
            ? ALIASES[input.split(/\s+/)[0].toLowerCase()] + input.slice(input.split(/\s+/)[0].length)
            : input;
        const [name, ...args] = tokenize(expanded);
        const cmd = name.toLowerCase();

        const block = h('div', { class: 't-block' },
            line('', span('t-prompt', `jafarov007@sec-lab:${promptPath()}$ `), span('t-cmd', input)));
        const handler = COMMANDS[cmd];
        let out;
        if (handler) out = handler.run(args);
        else {
            const s = suggest(cmd);
            out = [line('t-warn', `${cmd}: command not found`), s ? line('t-muted', 'did you mean ', cmdLink(s), '?  ·  type ', cmdLink('help')) : line('t-muted', 'type ', cmdLink('help'), ' to see available commands')];
        }
        if (out === null) return; // clear
        block.append(...out.filter(Boolean));
        termOut.append(block);
        termOut.scrollTop = termOut.scrollHeight;
    }

    // ---- Tab completion ----
    function complete() {
        const v = termInput.value;
        const parts = v.split(/\s+/);
        let candidates, prefix;
        if (parts.length <= 1) {
            prefix = parts[0] || '';
            candidates = Object.keys(COMMANDS).filter(c => !COMMANDS[c].hidden);
        } else {
            prefix = parts[parts.length - 1];
            const c = parts[0].toLowerCase();
            if (c === 'goto') candidates = Object.keys(SECTIONS);
            else if (c === 'open') candidates = Object.keys(URLS);
            else if (c === 'lang') candidates = ['en', 'tr', 'az'];
            else if (c === 'copy') candidates = ['email'];
            else if (c === 'help') candidates = Object.keys(COMMANDS).filter(k => !COMMANDS[k].hidden);
            else {
                const slash = prefix.lastIndexOf('/');
                const base = slash >= 0 ? prefix.slice(0, slash + 1) : '';
                const dir = resolve(base || '.');
                candidates = isDir(dir) ? listDir(dir).map(n => base + n) : [];
            }
        }
        const matches = candidates.filter(c => c.startsWith(prefix));
        if (matches.length === 1) {
            parts[parts.length - 1] = matches[0];
            termInput.value = parts.join(' ') + (matches[0].endsWith('/') ? '' : ' ');
        } else if (matches.length > 1) {
            let common = matches[0];
            matches.forEach(m => { while (!m.startsWith(common)) common = common.slice(0, -1); });
            if (common.length > prefix.length) { parts[parts.length - 1] = common; termInput.value = parts.join(' '); }
            else {
                termOut.append(h('div', { class: 't-block' }, line('t-muted', matches.join('   '))));
                termOut.scrollTop = termOut.scrollHeight;
            }
        }
    }

    let histIdx = 0;
    termForm.addEventListener('submit', e => {
        e.preventDefault();
        run(termInput.value);
        termInput.value = '';
    });
    termInput.addEventListener('keydown', e => {
        if (e.key === 'Tab') { e.preventDefault(); complete(); }
        else if (e.key === 'ArrowUp' && histIdx > 0) { histIdx--; termInput.value = history[histIdx]; e.preventDefault(); }
        else if (e.key === 'ArrowDown') { histIdx = Math.min(histIdx + 1, history.length); termInput.value = history[histIdx] || ''; e.preventDefault(); }
        else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); termOut.replaceChildren(); }
        else if (e.key === 'c' && e.ctrlKey && !window.getSelection().toString()) {
            e.preventDefault();
            termOut.append(h('div', { class: 't-block' }, line('', span('t-prompt', `jafarov007@sec-lab:${promptPath()}$ `), span('t-cmd', termInput.value + '^C'))));
            termInput.value = '';
            termOut.scrollTop = termOut.scrollHeight;
        }
    });
    // Clicking anywhere in the terminal focuses the prompt (but keeps link/button clicks)
    termOut.addEventListener('click', e => {
        if (!e.target.closest('a, button') && !window.getSelection().toString()) termInput.focus({ preventScroll: true });
    });
    document.querySelectorAll('.terminal-chips button').forEach(btn => {
        btn.addEventListener('click', () => run(btn.dataset.cmd));
    });
    updatePrompt();
})();
