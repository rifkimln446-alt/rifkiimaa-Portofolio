// ============================================
// Portfolio Interactive Script - Gen Z Style
// ============================================

// DRYAND-style 3-Line Full-Bleed Kinetic Hero
class DryandHeroManager {
    constructor(languageManager) {
        this.languageManager = languageManager;
        this.linesEl = document.getElementById('heroLines');
        this.roleEl = document.getElementById('heroRole');
        this.eyebrowEl = document.getElementById('heroEyebrow');
        this.sectionEl = document.getElementById('home');

        this.running = false;
        this.timers = [];
        this.currentLang = localStorage.getItem('language') || 'id';

        this.presets = {
            id: {
                eyebrow: 'Hai, saya',
                base: 'RIFKI',
                role: 'Industrial Engineering • PPIC • Supply Chain',
                expanded: ['RIFKI MAULANA', 'SUPPLY CHAIN &', 'DATA ANALYST']
            },
            en: {
                eyebrow: "Hi, I'm",
                base: 'RIFKI',
                role: 'Industrial Engineering • PPIC • Supply Chain',
                expanded: ['RIFKI MAULANA', 'SUPPLY CHAIN &', 'DATA ANALYST']
            }
        };

        if (this.linesEl) {
            this.init();
        }
    }

    wait(ms) {
        return new Promise((resolve) => {
            const id = setTimeout(resolve, ms);
            this.timers.push(id);
        });
    }

    clearTimers() {
        this.timers.forEach((id) => clearTimeout(id));
        this.timers = [];
    }

    renderBase(preset) {
        if (this.eyebrowEl) this.eyebrowEl.textContent = preset.eyebrow;
        if (this.roleEl) {
            this.roleEl.textContent = preset.role;
            this.roleEl.classList.remove('is-hidden');
        }
        this.linesEl.classList.remove('is-expanded', 'is-collapsing');
        this.linesEl.innerHTML = `<span class="line">${preset.base}</span>`;
    }

    async typeExpanded(words) {
        const spans = words.map(() => {
            const s = document.createElement('span');
            s.className = 'line';
            s.textContent = '';
            return s;
        });

        this.linesEl.innerHTML = '';
        spans.forEach((s) => this.linesEl.appendChild(s));

        const maxLen = Math.max(...words.map((w) => w.length));
        for (let i = 0; i < maxLen; i++) {
            for (let row = 0; row < words.length; row++) {
                if (i < words[row].length) {
                    spans[row].textContent += words[row][i];
                }
            }
            await this.wait(42);
        }
    }

    async runCycle() {
        if (this.running) return;
        this.running = true;

        const preset = this.presets[this.currentLang] || this.presets.id;
        this.renderBase(preset);

        await this.wait(2100);
        if (!this.running) return;

        // Fase 2: Sembunyikan role & masuk mode full-bleed 3 baris
        this.roleEl?.classList.add('is-hidden');
        this.linesEl.classList.add('is-expanded');
        await this.typeExpanded(preset.expanded);

        await this.wait(2400);
        if (!this.running) return;

        // Fase 3: Kompres / collapse
        this.linesEl.classList.add('is-collapsing');
        await this.wait(650);
        if (!this.running) return;

        // Fase 4: Kembali ke base
        this.renderBase(preset);
        this.running = false;
    }

    setLanguage(lang) {
        this.currentLang = lang === 'en' ? 'en' : 'id';
        this.clearTimers();
        this.running = false;
        this.runCycle();
    }

    init() {
        this.runCycle();

        this.sectionEl?.addEventListener('mouseenter', () => {
            if (!this.running) this.runCycle();
        });
    }
}

// Hero 5-Phase Sequence Manager
class HeroSequenceManager {
    constructor(languageManager) {
        this.languageManager = languageManager;
        this.hero = document.querySelector('.hero-ref') || document.querySelector('#home');
        this.stage = document.querySelector('.hero-stage');
        this.linesWrap = document.querySelector('.hero-ref-lines');
        this.lineEls = this.linesWrap ? Array.from(this.linesWrap.querySelectorAll('.line')) : [];
        this.singleEl = document.querySelector('.hero-single');
        this.roleEl = document.querySelector('.hero-role');
        this.timers = [];
        this.currentLang = 'id';

        this.sequences = {
            id: {
                lines: ['DESIGN', 'SYSTEMS', 'THAT FLOW'],
                converged: 'RIFKI MAULANA',
                role: 'Industrial Engineering • PPIC • Supply Chain & Data Analytics'
            },
            en: {
                lines: ['DESIGN', 'SYSTEMS', 'THAT FLOW'],
                converged: 'RIFKI MAULANA',
                role: 'Industrial Engineering • PPIC • Supply Chain & Data Analytics'
            }
        };

        if (!document.getElementById('heroLines') && this.hero && this.stage && this.lineEls.length) {
            this.init();
        }
    }

    init() {
        this.clearTimers();
        if (this.stage) this.stage.classList.remove('is-converged');
        if (this.hero) this.hero.classList.remove('is-ready');

        // Fase 1: Ready
        this.timers.push(setTimeout(() => {
            this.hero?.classList.add('is-ready');
        }, 120));

        // Fase 2: Swap lines
        this.timers.push(setTimeout(() => {
            this.swapLines(this.sequences[this.currentLang].lines);
        }, 900));

        // Fase 3-5: Converge to single brand + role
        this.timers.push(setTimeout(() => {
            this.convergeToBrand(this.currentLang);
        }, 2200));
    }

    swapLines(texts) {
        this.lineEls.forEach((el, idx) => {
            el.classList.add('is-swap');
            const t = setTimeout(() => {
                if (texts[idx]) el.textContent = texts[idx];
                el.classList.remove('is-swap');
            }, 220 + idx * 80);
            this.timers.push(t);
        });
    }

    convergeToBrand(lang) {
        const seq = this.sequences[lang] || this.sequences.id;
        if (this.singleEl) this.singleEl.textContent = seq.converged;
        this.stage?.classList.add('is-converged');

        const t = setTimeout(() => {
            if (this.roleEl) this.roleEl.textContent = seq.role;
        }, 320);
        this.timers.push(t);
    }

    setLanguage(lang) {
        this.currentLang = lang === 'en' ? 'en' : 'id';
        const seq = this.sequences[this.currentLang];
        if (this.stage?.classList.contains('is-converged')) {
            if (this.singleEl) this.singleEl.textContent = seq.converged;
            if (this.roleEl) this.roleEl.textContent = seq.role;
        } else {
            this.swapLines(seq.lines);
        }
    }

    clearTimers() {
        this.timers.forEach((id) => clearTimeout(id));
        this.timers = [];
    }
}

// Language Manager
class LanguageManager {
    constructor(audioManager) {
        this.audioManager = audioManager;
        this.heroSequence = null;
        this.currentLang = localStorage.getItem('language') || 'id';
        this.langToggle = document.getElementById('langToggle');
        this.langIcon = document.getElementById('langIcon');

        this.translations = {
            id: {
                // Navigation
                navHome: 'Beranda',
                navAbout: 'Tentang',
                navSkills: 'Keahlian',
                navProjects: 'Proyek',
                navContact: 'Kontak',

                // Hero Section
                heroSubtitle: 'Industrial Engineering Fresh Graduate',
                heroDescription: 'Warehouse & Supply Chain Analyst, Data Analyst (khususnya inventory & demand planning), PPIC (Production Planning & Inventory Control), & HR/Talent Management (basic, sesuai minat)',
                btnViewWork: 'Lihat Karya Saya',
                btnDownloadCV: 'Unduh CV',

                // About Section
                aboutTitle: 'Tentang Saya',
                aboutSubtitle: 'Kenali saya lebih dekat',
                aboutHeading: 'Halo! Saya Rifki Maulana',
                aboutText1: 'Seorang lulusan Teknik Industri yang bersemangat memecahkan masalah dunia nyata melalui data, pemikiran sistem, dan peningkatan berkelanjutan. Pengalaman saya mencakup manufaktur, optimasi gudang, pelaksanaan proyek, dan desain teknik, di mana saya telah berkontribusi pada peningkatan proses, perencanaan operasional, dan pengambilan keputusan berbasis data.',
                aboutText2: 'Di luar keahlian teknis, saya menghargai kepemimpinan, kolaborasi, dan pembelajaran sepanjang hayat. Saya bercita-cita membangun karier internasional di bidang operasional, manajemen proyek, dan pengembangan organisasi sambil terus menciptakan solusi yang memberikan dampak berkelanjutan.',
                statYears: 'Tahun Pengalaman',
                statProjects: 'Proyek Selesai',
                statClients: 'Klien Puas',

                // Skills Section
                skillsTitle: 'Keahlian & Teknologi',
                skillsSubtitle: 'Tool yang saya gunakan',

                // Projects Section
                projectsTitle: 'Proyek Unggulan',
                projectsSubtitle: 'Beberapa karya terbaru saya',
                project1Title: 'Platform E-Commerce',
                project1Desc: 'Solusi e-commerce modern dengan inventaris real-time dan integrasi pembayaran',
                project2Title: 'Dashboard Analitik',
                project2Desc: 'Dashboard visualisasi data real-time dengan analitik canggih',
                project3Title: 'Aplikasi Media Sosial',
                project3Desc: 'Platform jejaring sosial kaya fitur dengan messaging real-time',

                // Contact Section
                contactTitle: 'Mari Bekerja Sama',
                contactSubtitle: 'Hubungi saya',
                contactHeading: 'Informasi Kontak',
                contactText: 'Jangan ragu untuk menghubungi! Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau peluang.',
                formName: 'Nama Anda',
                formEmail: 'Email Anda',
                formMessage: 'Pesan Anda',
                btnSend: 'Kirim Pesan',

                // Footer
                footerText: '© 2026 Rifki. Hak cipta dilindungi.',

                // Notifications
                notifSuccess: 'Pesan berhasil terkirim! 🎉'
            },
            en: {
                // Navigation
                navHome: 'Home',
                navAbout: 'About',
                navSkills: 'Skills',
                navProjects: 'Projects',
                navContact: 'Contact',

                // Hero Section
                heroSubtitle: 'Industrial Engineering Fresh Graduate',
                heroDescription: 'Warehouse & Supply Chain Analyst, Data Analyst (especially inventory & demand planning), PPIC (Production Planning & Inventory Control), & HR/Talent Management (basic, according to interest)',
                btnViewWork: 'View My Work',
                btnDownloadCV: 'Download CV',

                // About Section
                aboutTitle: 'About Me',
                aboutSubtitle: 'Get to know me better',
                aboutHeading: 'Hello! I\'m Rifki Maulana',
                aboutText1: 'An Industrial Engineering graduate passionate about solving real-world problems through data, systems thinking, and continuous improvement. My experience spans manufacturing, warehouse optimization, project execution, and engineering design, where I have contributed to process improvements, operational planning, and data-driven decision making.',
                aboutText2: 'Beyond technical expertise, I value leadership, collaboration, and lifelong learning. I aspire to build an international career in operations, project management, and organizational development while continuously creating solutions that deliver sustainable impact.',
                statYears: 'Years Experience',
                statProjects: 'Projects Completed',
                statClients: 'Happy Clients',

                // Skills Section
                skillsTitle: 'Skills & Technologies',
                skillsSubtitle: 'Tools I work with',

                // Projects Section
                projectsTitle: 'Featured Projects',
                projectsSubtitle: 'Some of my recent work',
                project1Title: 'E-Commerce Platform',
                project1Desc: 'A modern e-commerce solution with real-time inventory and payment integration',
                project2Title: 'Analytics Dashboard',
                project2Desc: 'Real-time data visualization dashboard with advanced analytics',
                project3Title: 'Social Media App',
                project3Desc: 'Feature-rich social networking platform with real-time messaging',

                // Contact Section
                contactTitle: 'Let\'s Work Together',
                contactSubtitle: 'Get in touch with me',
                contactHeading: 'Contact Information',
                contactText: 'Feel free to reach out! I\'m always open to discussing new projects, creative ideas, or opportunities.',
                formName: 'Your Name',
                formEmail: 'Your Email',
                formMessage: 'Your Message',
                btnSend: 'Send Message',

                // Footer
                footerText: '© 2026 Rifki. All rights reserved.',

                // Notifications
                notifSuccess: 'Message sent successfully! 🎉'
            }
        };

        this.currentTranslations = this.translations[this.currentLang];
        this.init();
    }

    attachHeroSequence(heroSequence) {
        this.heroSequence = heroSequence;
        this.heroSequence.setLanguage(this.currentLang);
    }

    init() {
        this.applyLanguage(this.currentLang);

        if (this.langToggle) {
            this.langToggle.addEventListener('click', () => {
                this.toggleLanguage();
                this.audioManager?.playSFX('click');
            });
        }
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'id' ? 'en' : 'id';
        localStorage.setItem('language', this.currentLang);
        this.applyLanguage(this.currentLang);
        this.heroSequence?.setLanguage(this.currentLang);
    }

    applyLanguage(lang) {
        const t = this.translations[lang] || this.translations.id;
        this.currentTranslations = t;

        if (this.langIcon) {
            this.langIcon.textContent = lang === 'id' ? '🌐 ID' : '🌐 EN';
        }
        document.documentElement.lang = lang;

        // Navigation
        const navLinks = document.querySelectorAll('.nav-link');
        if (navLinks.length >= 5) {
            navLinks[0].textContent = t.navHome;
            navLinks[1].textContent = t.navAbout;
            navLinks[2].textContent = t.navSkills;
            navLinks[3].textContent = t.navProjects;
            navLinks[4].textContent = t.navContact;
        }

        // Hero Section (opsional bila elemen masih ada)
        const heroSubtitle = document.querySelector('.hero-subtitle');
        if (heroSubtitle) heroSubtitle.textContent = t.heroSubtitle;

        const heroDesc = document.querySelector('.hero-description');
        if (heroDesc) heroDesc.textContent = t.heroDescription;

        const primaryBtn = document.querySelector('.hero .btn-primary, .hero-ref .btn-primary');
        if (primaryBtn) primaryBtn.textContent = t.btnViewWork;

        const downloadBtn = document.querySelector('.btn-secondary');
        if (downloadBtn) {
            downloadBtn.innerHTML = `<i class="fas fa-download"></i> ${t.btnDownloadCV}`;
        }

        // Section Titles & Subtitles
        const titles = document.querySelectorAll('.section-title');
        const subtitles = document.querySelectorAll('.section-subtitle');
        if (titles[0]) titles[0].textContent = t.aboutTitle;
        if (subtitles[0]) subtitles[0].textContent = t.aboutSubtitle;
        if (titles[1]) titles[1].textContent = t.skillsTitle;
        if (subtitles[1]) subtitles[1].textContent = t.skillsSubtitle;
        if (titles[2]) titles[2].textContent = t.projectsTitle;
        if (subtitles[2]) subtitles[2].textContent = t.projectsSubtitle;
        if (titles[3]) titles[3].textContent = t.contactTitle;
        if (subtitles[3]) subtitles[3].textContent = t.contactSubtitle;

        // About Section
        const aboutHeading = document.querySelector('.about-text h3');
        if (aboutHeading) aboutHeading.textContent = t.aboutHeading;

        const aboutParas = document.querySelectorAll('.about-text p');
        if (aboutParas[0]) aboutParas[0].textContent = t.aboutText1;
        if (aboutParas[1]) aboutParas[1].textContent = t.aboutText2;

        const statItems = document.querySelectorAll('.stat-item p');
        if (statItems[0]) statItems[0].textContent = t.statYears;
        if (statItems[1]) statItems[1].textContent = t.statProjects;
        if (statItems[2]) statItems[2].textContent = t.statClients;

        // Projects Section
        const projectTitles = document.querySelectorAll('.project-info h3');
        const projectDescs = document.querySelectorAll('.project-info p');
        if (projectTitles[0]) projectTitles[0].textContent = t.project1Title;
        if (projectDescs[0]) projectDescs[0].textContent = t.project1Desc;
        if (projectTitles[1]) projectTitles[1].textContent = t.project2Title;
        if (projectDescs[1]) projectDescs[1].textContent = t.project2Desc;
        if (projectTitles[2]) projectTitles[2].textContent = t.project3Title;
        if (projectDescs[2]) projectDescs[2].textContent = t.project3Desc;

        // Contact Section
        const contactHeading = document.querySelector('.contact-info h3');
        const contactText = document.querySelector('.contact-info p');
        if (contactHeading) contactHeading.textContent = t.contactHeading;
        if (contactText) contactText.textContent = t.contactText;

        const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
        if (formInputs[0]) formInputs[0].placeholder = t.formName;
        if (formInputs[1]) formInputs[1].placeholder = t.formEmail;
        if (formInputs[2]) formInputs[2].placeholder = t.formMessage;

        const submitBtn = document.querySelector('.contact-form .btn-primary');
        if (submitBtn) submitBtn.textContent = t.btnSend;

        // Footer
        const footerText = document.querySelector('.footer p');
        if (footerText) footerText.textContent = t.footerText;
    }
}

// Audio Management
class AudioManager {
    constructor() {
        this.music = document.getElementById('backgroundMusic');
        this.musicToggle = document.getElementById('musicToggle');
        this.sfxToggle = document.getElementById('sfxToggle');
        this.audioControlToggle = document.getElementById('audioControlToggle');
        this.audioControlMenu = document.querySelector('.audio-control-menu');
        this.musicEnabled = false;
        this.sfxEnabled = true;
        this.menuOpen = false;

        this.init();
    }

    init() {
        if (this.audioControlToggle && this.audioControlMenu) {
            this.audioControlToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMenu();
                this.playSFX('click');
            });

            document.addEventListener('click', (e) => {
                if (this.menuOpen && !e.target.closest('.audio-control')) {
                    this.closeMenu();
                }
            });
        }

        if (this.musicToggle) {
            this.musicToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMusic();
                this.playSFX('click');
            });
        }

        if (this.sfxToggle) {
            this.sfxToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.sfxEnabled = !this.sfxEnabled;
                this.sfxToggle.classList.toggle('active');
                this.playSFX('click');
            });
        }

        if (this.music) {
            this.music.volume = 0.3;
        }
    }

    toggleMenu() {
        this.menuOpen = !this.menuOpen;
        this.audioControlMenu?.classList.toggle('active');
        this.audioControlToggle?.classList.toggle('active');
    }

    closeMenu() {
        this.menuOpen = false;
        this.audioControlMenu?.classList.remove('active');
        this.audioControlToggle?.classList.remove('active');
    }

    toggleMusic() {
        if (!this.music) return;
        if (this.musicEnabled) {
            this.music.pause();
            this.musicToggle?.classList.remove('active');
        } else {
            this.music.play().catch((e) => console.log('Audio play failed:', e));
            this.musicToggle?.classList.add('active');
        }
        this.musicEnabled = !this.musicEnabled;
    }

    playSFX(type) {
        if (!this.sfxEnabled) return;

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;

        const audioContext = new AudioCtx();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        switch (type) {
            case 'click':
                oscillator.frequency.value = 800;
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
            case 'hover':
                oscillator.frequency.value = 600;
                gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.05);
                break;
            case 'success':
                oscillator.frequency.value = 1000;
                gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
        }
    }
}

// Navigation Management
class NavigationManager {
    constructor(audioManager) {
        this.navbar = document.getElementById('navbar');
        this.hamburger = document.getElementById('hamburger');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link, .dock-item');
        this.audioManager = audioManager;

        this.init();
    }

    init() {
        if (this.navbar) {
            window.addEventListener('scroll', () => {
                this.navbar.classList.toggle('scrolled', window.scrollY > 50);
            });
        }

        if (this.hamburger && this.navMenu) {
            this.hamburger.addEventListener('click', () => {
                this.hamburger.classList.toggle('active');
                this.navMenu.classList.toggle('active');
                this.audioManager?.playSFX('click');
            });
        }

        this.navLinks.forEach((link) => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href');
                if (!targetId || !targetId.startsWith('#')) return;
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    e.preventDefault();
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                    this.audioManager?.playSFX('click');

                    this.hamburger?.classList.remove('active');
                    this.navMenu?.classList.remove('active');
                }
            });

            link.addEventListener('mouseenter', () => {
                this.audioManager?.playSFX('hover');
            });
        });
    }
}

// Animation Manager
class AnimationManager {
    constructor() {
        this.init();
    }

    init() {
        this.observeElements();
        this.animateSkillBars();
    }

    observeElements() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        const sections = document.querySelectorAll('.skill-card, .project-card, .about-content, .contact-content');
        sections.forEach((section, index) => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = `all 0.6s ease ${index * 0.1}s`;
            observer.observe(section);
        });
    }

    animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const progress = entry.target.getAttribute('data-progress');
                    entry.target.style.width = `${progress}%`;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        skillBars.forEach((bar) => {
            bar.style.width = '0%';
            observer.observe(bar);
        });
    }
}

// Button Effects Manager
class ButtonEffectsManager {
    constructor(audioManager) {
        this.audioManager = audioManager;
        this.init();
    }

    init() {
        const buttons = document.querySelectorAll('.btn, .social-link, .project-link');

        buttons.forEach((button) => {
            button.addEventListener('click', (e) => {
                this.audioManager?.playSFX('click');
                this.createRipple(e, button);
            });

            button.addEventListener('mouseenter', () => {
                this.audioManager?.playSFX('hover');
            });
        });
    }

    createRipple(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.classList.add('ripple-effect');

        const existingRipple = element.querySelector('.ripple-effect');
        if (existingRipple) existingRipple.remove();

        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }
}

// Form Handler
class FormHandler {
    constructor(audioManager, languageManager) {
        this.form = document.getElementById('contactForm');
        this.audioManager = audioManager;
        this.languageManager = languageManager;
        this.init();
    }

    init() {
        if (!this.form) return;
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }

    handleSubmit() {
        this.audioManager?.playSFX('success');
        const message = this.languageManager?.currentTranslations?.notifSuccess || 'Pesan berhasil terkirim! 🎉';
        this.showNotification(message, 'success');
        this.form.reset();
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-weight: 600;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Collapsible Sections Manager
class CollapsibleManager {
    constructor(audioManager) {
        this.audioManager = audioManager;
        this.headers = document.querySelectorAll('.collapsible-header');
        this.init();
    }

    init() {
        this.headers.forEach((header) => {
            const toggleBtn = header.querySelector('.collapse-toggle');
            const sectionName = header.getAttribute('data-section');
            const content = document.querySelector(`[data-content="${sectionName}"]`);

            if (toggleBtn && content) {
                const isCollapsed = localStorage.getItem(`section-${sectionName}-collapsed`) === 'true';
                if (isCollapsed) {
                    this.collapseSection(header, content, false);
                }

                header.addEventListener('click', () => {
                    this.toggleSection(header, content, sectionName);
                    this.audioManager?.playSFX('click');
                });

                header.addEventListener('mouseenter', () => {
                    this.audioManager?.playSFX('hover');
                });
            }
        });
    }

    toggleSection(header, content, sectionName) {
        const isCollapsed = header.classList.contains('collapsed');
        if (isCollapsed) {
            this.expandSection(header, content);
            localStorage.setItem(`section-${sectionName}-collapsed`, 'false');
        } else {
            this.collapseSection(header, content);
            localStorage.setItem(`section-${sectionName}-collapsed`, 'true');
        }
    }

    collapseSection(header, content, animate = true) {
        header.classList.add('collapsed');
        content.classList.add('collapsed');

        if (!animate) {
            content.style.transition = 'none';
            setTimeout(() => {
                content.style.transition = '';
            }, 50);
        }
    }

    expandSection(header, content) {
        header.classList.remove('collapsed');
        content.classList.remove('collapsed');
    }
}

// Cursor Effects (Optional - Gen Z style)
class CursorEffects {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.createTrail(e.clientX, e.clientY);
        });
    }

    createTrail(x, y) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.cssText = `
            position: fixed;
            width: 5px;
            height: 5px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            border-radius: 50%;
            pointer-events: none;
            left: ${x}px;
            top: ${y}px;
            z-index: 9998;
            opacity: 0.6;
            transform: translate(-50%, -50%);
        `;

        document.body.appendChild(trail);

        setTimeout(() => {
            trail.style.transition = 'all 0.5s ease';
            trail.style.opacity = '0';
            trail.style.transform = 'translate(-50%, -50%) scale(2)';
            setTimeout(() => trail.remove(), 500);
        }, 10);
    }
}

// Constellation / Node Network Background
class ConstellationManager {
    constructor(canvasId = 'constellation-canvas', containerSelector = '#home') {
        this.canvas = document.getElementById(canvasId);
        this.container = document.querySelector(containerSelector);
        if (!this.canvas || !this.container) return;

        this.ctx = this.canvas.getContext('2d');
        this.mouse = { x: null, y: null, radius: 130 };
        this.nodes = [];
        this.rafId = null;

        this.init();
    }

    init() {
        this.resize();
        const count = Math.min(85, Math.floor((this.width * this.height) / 14000));
        this.nodes = Array.from({ length: count }, () => ({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
            r: Math.random() * 1.8 + 1
        }));

        window.addEventListener('resize', () => this.resize());
        this.container.addEventListener('mousemove', (e) => {
            const rect = this.container.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });
        this.container.addEventListener('mouseleave', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });

        this.draw();
    }

    resize() {
        if (!this.canvas || !this.container) return;
        this.width = this.canvas.width = this.container.clientWidth;
        this.height = this.canvas.height = this.container.clientHeight;
    }

    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        for (let i = 0; i < this.nodes.length; i++) {
            const p = this.nodes[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > this.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.height) p.vy *= -1;

            if (this.mouse.x !== null && this.mouse.y !== null) {
                const dx = p.x - this.mouse.x;
                const dy = p.y - this.mouse.y;
                const dist = Math.hypot(dx, dy);
                if (dist < this.mouse.radius && dist > 0) {
                    p.x += (dx / dist) * 0.8;
                    p.y += (dy / dist) * 0.8;
                }
            }

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(118, 75, 162, 0.55)';
            this.ctx.fill();

            for (let j = i + 1; j < this.nodes.length; j++) {
                const q = this.nodes[j];
                const d = Math.hypot(p.x - q.x, p.y - q.y);
                if (d < 115) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(q.x, q.y);
                    this.ctx.strokeStyle = `rgba(102, 126, 234, ${(1 - d / 115) * 0.25})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            }
        }

        this.rafId = requestAnimationFrame(() => this.draw());
    }
}

// Kinetic Hero Reveal
class HeroRevealManager {
    constructor(delay = 120) {
        this.delay = delay;
        this.init();
    }

    init() {
        const targets = document.querySelectorAll('#home .left-column, #home .right-column');
        if (!targets.length) return;

        requestAnimationFrame(() => {
            setTimeout(() => {
                targets.forEach((el) => el.classList.add('is-revealed'));
            }, this.delay);
        });
    }
}

// Add animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const constellationManager = new ConstellationManager();
    const heroRevealManager = new HeroRevealManager();
    const audioManager = new AudioManager();
    const languageManager = new LanguageManager(audioManager);

    const dryandHeroManager = new DryandHeroManager(languageManager);
    if (document.getElementById('heroLines')) {
        languageManager.attachHeroSequence(dryandHeroManager);
    } else {
        const heroSequenceManager = new HeroSequenceManager(languageManager);
        languageManager.attachHeroSequence(heroSequenceManager);
    }

    const navigationManager = new NavigationManager(audioManager);
    const animationManager = new AnimationManager();
    const buttonEffects = new ButtonEffectsManager(audioManager);
    const formHandler = new FormHandler(audioManager, languageManager);
    const collapsibleManager = new CollapsibleManager(audioManager);
    const cursorEffects = new CursorEffects();

    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);

    console.log('🎨 Portfolio loaded successfully!');
    console.log('🌐 Language switcher + Hero kinetic animation ready!');
    console.log('📦 Collapsible sections ready!');
});

// Parallax effect for hero orbs
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const orbs = document.querySelectorAll('.gradient-orb');

    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 0.1;
        orb.style.transform = `translateY(${scrolled * speed}px)`;
    });
});
