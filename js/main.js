// ==========================================
// MAIN JAVASCRIPT (UI Interactions + Dark Mode + Fun Ghost Mode + Auto Language + Offline SW)
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
    // ---------- 1. SIDEBAR TOGGLE LOGIC ----------
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    function toggleSidebar() {
        if (sidebar && overlay) {
            sidebar.classList.toggle("open");
            overlay.classList.toggle("show");
        }
    }

    if (menuToggle) menuToggle.addEventListener("click", toggleSidebar);
    if (overlay) overlay.addEventListener("click", toggleSidebar);


    // =========================================================
    // 🌙 DARK MODE + 👻 FUNNY GHOST ANIMATION MODE SYSTEM
    // =========================================================

    // ---------- 2. CSS INJECTION ----------
    if (!document.getElementById('fun-dark-effects-style')) {
        const style = document.createElement('style');
        style.id = 'fun-dark-effects-style';
        style.innerHTML = `
            /* ================= FLOATING TOGGLE BUTTONS ================= */
            #funModeControls {
                position: fixed;
                bottom: 20px;
                right: 20px;
                z-index: 99999;
                display: flex;
                flex-direction: column;
                gap: 10px;
                font-family: 'Hind Siliguri', sans-serif;
            }
            .fun-toggle-btn {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 10px 16px;
                border-radius: 50px;
                border: 2px solid #075b43;
                background: #ffffff;
                color: #075b43;
                font-weight: 700;
                font-size: 14px;
                cursor: pointer;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                transition: all 0.3s ease;
                user-select: none;
            }
            .fun-toggle-btn:hover {
                transform: translateY(-3px) scale(1.04);
                box-shadow: 0 6px 20px rgba(7, 91, 67, 0.4);
            }
            .fun-toggle-btn.active {
                background: #075b43;
                color: #ffffff;
                border-color: #fbbf24;
            }
            #btnDarkMode.active {
                background: #1e293b;
                color: #fbbf24;
                border-color: #fbbf24;
            }
            #btnFunMode.active {
                background: linear-gradient(135deg, #4c1d95, #075b43);
                color: #ffffff;
                border-color: #a855f7;
                animation: btnGhostPulse 1.5s infinite alternate;
            }
            @keyframes btnGhostPulse {
                0% { box-shadow: 0 0 10px #a855f7; }
                100% { box-shadow: 0 0 25px #22c55e, 0 0 40px #a855f7; }
            }

            /* ================= 🌙 FULL DARK MODE (HIGH CONTRAST & CLEAR) ================= */
            body.dark-mode {
                background-color: #0b1120 !important;
                color: #e2e8f0 !important;
            }
            body.dark-mode .main-content {
                background-color: #0f172a !important;
            }
            body.dark-mode .sidebar {
                background: linear-gradient(180deg, #041a13 0%, #06281d 100%) !important;
                border-right: 1px solid #134e4a !important;
            }
            body.dark-mode .sidebar-header h2 {
                color: #fbbf24 !important;
            }
            body.dark-mode .sidebar-menu a {
                color: #e2e8f0 !important;
            }
            body.dark-mode .sidebar-menu a:hover,
            body.dark-mode .sidebar-menu a.active {
                background: rgba(251, 191, 36, 0.15) !important;
                color: #fbbf24 !important;
            }

            /* Header & Search */
            body.dark-mode .top-header {
                background-color: #1e293b !important;
                border: 1px solid #334155 !important;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.45) !important;
            }
            body.dark-mode .top-header h1,
            body.dark-mode .admin-name {
                color: #f8fafc !important;
            }
            body.dark-mode .search-input {
                background-color: #0f172a !important;
                color: #f8fafc !important;
                border: 1px solid #475569 !important;
            }
            body.dark-mode .search-input::placeholder {
                color: #94a3b8 !important;
            }
            body.dark-mode .search-icon {
                color: #38bdf8 !important;
            }
            body.dark-mode .lang-btn {
                background: #0f172a !important;
                color: #cbd5e1 !important;
                border-color: #475569 !important;
            }
            body.dark-mode .lang-btn.active {
                background: #075b43 !important;
                color: #ffffff !important;
                border-color: #10b981 !important;
            }

            /* Cards & Panels */
            body.dark-mode .hero-banner {
                background: linear-gradient(135deg, #022c22 0%, #064e3b 60%, #0f766e 100%) !important;
                border: 1px solid #10b981 !important;
            }
            body.dark-mode .hero-banner h2 {
                color: #fbbf24 !important;
            }
            body.dark-mode .hero-banner p {
                color: #d1fae5 !important;
            }

            body.dark-mode .stat-card,
            body.dark-mode .dashboard-panel,
            body.dark-mode .teacher-card,
            body.dark-mode .form-wrapper,
            body.dark-mode .contact-card,
            body.dark-mode .contact-form-wrapper,
            body.dark-mode .table-wrapper,
            body.dark-mode .about-card,
            body.dark-mode .founder-card,
            body.dark-mode .director-card,
            body.dark-mode .admin-card,
            body.dark-mode .rules-box,
            body.dark-mode .note-box,
            body.dark-mode .gallery-item,
            body.dark-mode .payment-card,
            body.dark-mode .file-upload-box,
            body.dark-mode .captcha-box,
            body.dark-mode .structure-box,
            body.dark-mode .structure-container,
            body.dark-mode .search-results-dropdown {
                background-color: #1e293b !important;
                color: #f1f5f9 !important;
                border: 1px solid #334155 !important;
                box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;
            }

            /* Headings & Text inside dark mode */
            body.dark-mode h1,
            body.dark-mode h2,
            body.dark-mode h3,
            body.dark-mode h4 {
                color: #f8fafc !important;
            }
            body.dark-mode .stat-details h3 {
                color: #fbbf24 !important;
            }
            body.dark-mode .stat-details p {
                color: #cbd5e1 !important;
            }
            body.dark-mode p,
            body.dark-mode li,
            body.dark-mode label,
            body.dark-mode td {
                color: #e2e8f0 !important;
            }
            body.dark-mode .notice-text h4 {
                color: #38bdf8 !important;
            }
            body.dark-mode .notice-text p {
                color: #cbd5e1 !important;
            }
            body.dark-mode .date-box {
                background-color: #0f172a !important;
                color: #fbbf24 !important;
                border: 1px solid #334155 !important;
            }
            body.dark-mode .date-box span {
                color: #fbbf24 !important;
            }
            body.dark-mode .teacher-role,
            body.dark-mode .notice-date,
            body.dark-mode .search-result-type {
                background: #065f46 !important;
                color: #a7f3d0 !important;
                border: 1px solid #10b981 !important;
                font-weight: 600 !important;
            }
            body.dark-mode .teacher-avatar {
                background: linear-gradient(135deg, #0f766e, #115e59) !important;
                border-color: #38bdf8 !important;
                color: #f8fafc !important;
            }

            /* Shortcuts */
            body.dark-mode .shortcut-item {
                background: #0f172a !important;
                color: #f8fafc !important;
                border: 1px solid #334155 !important;
            }
            body.dark-mode .shortcut-item:hover {
                background: #334155 !important;
                color: #fbbf24 !important;
            }
            body.dark-mode .shortcut-item span {
                color: inherit !important;
            }

            /* Buttons */
            body.dark-mode .btn-primary,
            body.dark-mode .home-btn {
                background: #0d9488 !important;
                color: #ffffff !important;
                border-color: #14b8a6 !important;
            }
            body.dark-mode .btn-primary:hover,
            body.dark-mode .home-btn:hover {
                background: #0f766e !important;
            }
            body.dark-mode .btn-secondary {
                background: #334155 !important;
                color: #f8fafc !important;
                border-color: #475569 !important;
            }
            body.dark-mode .btn-secondary:hover {
                background: #475569 !important;
            }

            /* Inputs & Forms */
            body.dark-mode input,
            body.dark-mode select,
            body.dark-mode textarea {
                background-color: #0f172a !important;
                color: #f8fafc !important;
                border-color: #475569 !important;
            }
            body.dark-mode input::placeholder,
            body.dark-mode textarea::placeholder {
                color: #94a3b8 !important;
            }
            body.dark-mode .form-section-title {
                color: #fbbf24 !important;
                border-bottom-color: #334155 !important;
            }
            body.dark-mode .checkbox-group {
                background: #0f172a !important;
                border-color: #334155 !important;
            }
            body.dark-mode .checkbox-group span {
                color: #e2e8f0 !important;
            }
            body.dark-mode .file-upload-box {
                background: #0f172a !important;
                border-color: #38bdf8 !important;
            }
            body.dark-mode .captcha-question {
                background: #0f172a !important;
                color: #fbbf24 !important;
                border: 1px solid #334155 !important;
            }
            body.dark-mode .payment-text h4 {
                color: #f8fafc !important;
            }
            body.dark-mode .payment-text p {
                color: #cbd5e1 !important;
            }

            /* Routine / Result / Data Tables */
            body.dark-mode .routine-table th {
                background: #064e3b !important;
                color: #ffffff !important;
                border-color: #0f172a !important;
            }
            body.dark-mode .routine-table td {
                background-color: #1e293b !important;
                color: #f1f5f9 !important;
                border-color: #334155 !important;
            }
            body.dark-mode .routine-table .time-cell {
                background-color: #0f172a !important;
                color: #fbbf24 !important;
            }
            body.dark-mode .routine-table .break-row td {
                background-color: #422006 !important;
                color: #fbbf24 !important;
            }
            body.dark-mode .routine-table tr:hover td {
                background-color: #334155 !important;
            }

            /* Search Dropdown */
            body.dark-mode .search-result-item {
                border-color: #334155 !important;
                color: #f1f5f9 !important;
            }
            body.dark-mode .search-result-item:hover {
                background: #334155 !important;
            }
            body.dark-mode .search-result-title {
                color: #38bdf8 !important;
            }
            body.dark-mode .search-result-desc {
                color: #cbd5e1 !important;
            }
            body.dark-mode .search-result-icon {
                background: #0f172a !important;
                color: #38bdf8 !important;
            }

            /* Footer */
            body.dark-mode .site-footer {
                background: linear-gradient(135deg, #041a13, #063324) !important;
                border-top: 1px solid #134e4a !important;
            }
            body.dark-mode .site-footer h3,
            body.dark-mode .site-footer h4 {
                color: #fbbf24 !important;
            }
            body.dark-mode .site-footer p,
            body.dark-mode .site-footer a,
            body.dark-mode .site-footer li {
                color: #e2e8f0 !important;
            }
            body.dark-mode .site-footer a:hover {
                color: #fbbf24 !important;
            }

            /* ================= 👻 FUNNY GHOST ANIMATION MODE ================= */
            body.fun-mode {
                overflow-x: hidden;
            }
            body.fun-mode .teacher-card,
            body.fun-mode .stat-card,
            body.fun-mode .dashboard-panel,
            body.fun-mode .animated-slide-up,
            body.fun-mode .animated-fade-in {
                opacity: 1 !important;
            }

            body.fun-mode .main-content {
                animation: ghostSiteShake 4s ease-in-out infinite;
            }
            @keyframes ghostSiteShake {
                0%, 100% { transform: translate(0, 0) rotate(0deg); }
                25% { transform: translate(1px, -1px) rotate(0.15deg); }
                50% { transform: translate(-1px, 1px) rotate(-0.15deg); }
                75% { transform: translate(1px, 1px) rotate(0.1deg); }
            }

            /* সব ছবি জীবন্ত হয়ে নড়াচড়া করবে */
            body.fun-mode img:not(.site-logo) {
                animation: aliveImageFloat 2.6s ease-in-out infinite;
                transition: filter 0.4s ease;
                will-change: transform;
            }
            @keyframes aliveImageFloat {
                0% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
                25% { transform: translate(var(--tx, -4px), -7px) rotate(var(--rot, -3deg)) scale(1.04); }
                50% { transform: translate(calc(var(--tx, 0px) * -1), 4px) rotate(calc(var(--rot, 2deg) * -1)) scale(1.06); }
                75% { transform: translate(var(--tx, 4px), -5px) rotate(var(--rot, 2deg)) scale(1.03); }
                100% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
            }

            /* শিক্ষকদের প্রোফাইল কার্ডে ভুতুড়ে ভাসা + নিয়ন লাইটিং */
            body.fun-mode .teacher-card {
                position: relative !important;
                overflow: visible !important;
                opacity: 1 !important;
                animation: ghostCardFloat 3.2s ease-in-out infinite !important;
                border: 2px solid transparent !important;
            }
            body.fun-mode .teacher-card:nth-child(odd) {
                animation-delay: 0.4s !important;
            }
            body.fun-mode .teacher-card:nth-child(even) {
                animation-delay: 0.9s !important;
            }

            @keyframes ghostCardFloat {
                0%, 100% { transform: translateY(0px) rotate(0deg); }
                50% { transform: translateY(-8px) rotate(1.2deg); }
            }

            /* ছবির চারপাশে নিয়ন আলোর রিং */
            body.fun-mode .teacher-avatar {
                position: relative;
                overflow: visible !important;
                border: 3px solid #fff !important;
                transition: box-shadow 0.3s ease, filter 0.3s ease;
            }
            body.fun-mode .teacher-avatar img {
                border-radius: 50% !important;
            }
            body.fun-mode .teacher-card:nth-child(8n+1) .teacher-avatar { animation: lightCyan 1.4s infinite alternate; }
            body.fun-mode .teacher-card:nth-child(8n+2) .teacher-avatar { animation: lightPink 1.4s infinite alternate; }
            body.fun-mode .teacher-card:nth-child(8n+3) .teacher-avatar { animation: lightGold 1.4s infinite alternate; }
            body.fun-mode .teacher-card:nth-child(8n+4) .teacher-avatar { animation: lightPurple 1.4s infinite alternate; }
            body.fun-mode .teacher-card:nth-child(8n+5) .teacher-avatar { animation: lightGreen 1.4s infinite alternate; }
            body.fun-mode .teacher-card:nth-child(8n+6) .teacher-avatar { animation: lightRed 1.4s infinite alternate; }
            body.fun-mode .teacher-card:nth-child(8n+7) .teacher-avatar { animation: lightOrange 1.4s infinite alternate; }
            body.fun-mode .teacher-card:nth-child(8n+8) .teacher-avatar { animation: lightBlue 1.4s infinite alternate; }

            @keyframes lightCyan {
                0% { box-shadow: 0 0 6px #06b6d4, 0 0 14px #06b6d4; filter: brightness(0.95); }
                50% { box-shadow: 0 0 22px #22d3ee, 0 0 45px #06b6d4, 0 0 70px #0891b2; filter: brightness(1.25); }
                100% { box-shadow: 0 0 10px #0891b2, 0 0 20px #06b6d4; filter: brightness(1); }
            }
            @keyframes lightPink {
                0% { box-shadow: 0 0 6px #ec4899, 0 0 14px #ec4899; filter: brightness(0.95); }
                50% { box-shadow: 0 0 22px #f472b6, 0 0 45px #ec4899, 0 0 70px #db2777; filter: brightness(1.25); }
                100% { box-shadow: 0 0 10px #db2777, 0 0 20px #ec4899; filter: brightness(1); }
            }
            @keyframes lightGold {
                0% { box-shadow: 0 0 6px #eab308, 0 0 14px #eab308; filter: brightness(0.95); }
                50% { box-shadow: 0 0 22px #fde047, 0 0 45px #eab308, 0 0 70px #ca8a04; filter: brightness(1.25); }
                100% { box-shadow: 0 0 10px #ca8a04, 0 0 20px #eab308; filter: brightness(1); }
            }
            @keyframes lightPurple {
                0% { box-shadow: 0 0 6px #a855f7, 0 0 14px #a855f7; filter: brightness(0.95); }
                50% { box-shadow: 0 0 22px #c084fc, 0 0 45px #a855f7, 0 0 70px #9333ea; filter: brightness(1.25); }
                100% { box-shadow: 0 0 10px #9333ea, 0 0 20px #a855f7; filter: brightness(1); }
            }
            @keyframes lightGreen {
                0% { box-shadow: 0 0 6px #22c55e, 0 0 14px #22c55e; filter: brightness(0.95); }
                50% { box-shadow: 0 0 22px #4ade80, 0 0 45px #22c55e, 0 0 70px #16a34a; filter: brightness(1.25); }
                100% { box-shadow: 0 0 10px #16a34a, 0 0 20px #22c55e; filter: brightness(1); }
            }
            @keyframes lightRed {
                0% { box-shadow: 0 0 6px #ef4444, 0 0 14px #ef4444; filter: brightness(0.95); }
                50% { box-shadow: 0 0 22px #f87171, 0 0 45px #ef4444, 0 0 70px #dc2626; filter: brightness(1.25); }
                100% { box-shadow: 0 0 10px #dc2626, 0 0 20px #ef4444; filter: brightness(1); }
            }
            @keyframes lightOrange {
                0% { box-shadow: 0 0 6px #f97316, 0 0 14px #f97316; filter: brightness(0.95); }
                50% { box-shadow: 0 0 22px #fb923c, 0 0 45px #f97316, 0 0 70px #ea580c; filter: brightness(1.25); }
                100% { box-shadow: 0 0 10px #ea580c, 0 0 20px #f97316; filter: brightness(1); }
            }
            @keyframes lightBlue {
                0% { box-shadow: 0 0 6px #3b82f6, 0 0 14px #3b82f6; filter: brightness(0.95); }
                50% { box-shadow: 0 0 22px #60a5fa, 0 0 45px #3b82f6, 0 0 70px #2563eb; filter: brightness(1.25); }
                100% { box-shadow: 0 0 10px #2563eb, 0 0 20px #3b82f6; filter: brightness(1); }
            }

            /* লাইট অফ স্টেট */
            body.fun-mode .teacher-avatar.light-off {
                box-shadow: 0 0 2px #475569 !important;
                filter: brightness(0.65) grayscale(0.35) !important;
                border-color: #64748b !important;
                animation-play-state: paused !important;
            }

            /* ভাসমান ভূতের ইমোজি */
            .floating-ghost {
                position: fixed;
                font-size: 28px;
                pointer-events: none;
                z-index: 9998;
                opacity: 0.8;
                animation: ghostFly 8s linear infinite;
                text-shadow: 0 0 12px #a855f7;
            }
            @keyframes ghostFly {
                0% { transform: translateY(100vh) translateX(0) rotate(0deg) scale(0.8); opacity: 0; }
                10% { opacity: 0.85; }
                50% { transform: translateY(40vh) translateX(40px) rotate(15deg) scale(1.2); opacity: 0.95; }
                90% { opacity: 0.75; }
                100% { transform: translateY(-10vh) translateX(-40px) rotate(-15deg) scale(1); opacity: 0; }
            }

            @media (max-width: 768px) {
                #funModeControls {
                    bottom: 15px;
                    right: 15px;
                }
                .fun-toggle-btn {
                    padding: 8px 12px;
                    font-size: 12.5px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // ---------- 3. CREATE FLOATING BUTTONS ----------
    const controls = document.createElement('div');
    controls.id = 'funModeControls';
    controls.innerHTML = `
        <button type="button" class="fun-toggle-btn" id="btnDarkMode" data-bn-title="ডার্ক মোড চালু/বন্ধ" data-en-title="Toggle Dark Mode">
            <span id="darkIcon">🌙</span>
            <span id="darkText" data-bn="ডার্ক মোড" data-en="Dark Mode">ডার্ক মোড</span>
        </button>
        <button type="button" class="fun-toggle-btn" id="btnFunMode" data-bn-title="ভুতুড়ে অ্যানিমেশন মোড চালু/বন্ধ" data-en-title="Toggle Animation Mode">
            <span>👻</span>
            <span id="funText" data-bn="অ্যানিমেশন মোড" data-en="Animation Mode">অ্যানিমেশন মোড</span>
        </button>
    `;
    document.body.appendChild(controls);

    const btnDark = document.getElementById('btnDarkMode');
    const btnFun = document.getElementById('btnFunMode');

    // ---------- Helper: Detect Current Site Language ----------
    function getSiteLanguage() {
        const saved = localStorage.getItem("academy-lang");
        if (saved === "en" || saved === "bn") return saved;
        const htmlLang = (document.documentElement.lang || "").toLowerCase();
        if (htmlLang.startsWith("en")) return "en";
        return "bn";
    }

    // ---------- Helper: Update Floating Controls Text by Language & State ----------
    function updateFunControlsLanguage() {
        const lang = getSiteLanguage();
        const isDark = document.body.classList.contains('dark-mode');
        const isFun = document.body.classList.contains('fun-mode');

        const darkIcon = document.getElementById('darkIcon');
        const darkText = document.getElementById('darkText');
        const funText = document.getElementById('funText');

        if (darkIcon) darkIcon.textContent = isDark ? '☀️' : '🌙';

        if (darkText) {
            if (lang === 'en') {
                darkText.textContent = isDark ? 'Light Mode' : 'Dark Mode';
            } else {
                darkText.textContent = isDark ? 'লাইট মোড' : 'ডার্ক মোড';
            }
        }

        if (funText) {
            if (lang === 'en') {
                funText.textContent = isFun ? 'Animation Off' : 'Animation Mode';
            } else {
                funText.textContent = isFun ? 'অ্যানিমেশন অফ' : 'অ্যানিমেশন মোড';
            }
        }

        if (btnDark) {
            btnDark.title = lang === 'en'
                ? (isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode')
                : (isDark ? 'লাইট মোডে যান' : 'ডার্ক মোড চালু করুন');
        }
        if (btnFun) {
            btnFun.title = lang === 'en'
                ? (isFun ? 'Turn Off Animation Mode' : 'Turn On Animation Mode')
                : (isFun ? 'অ্যানিমেশন মোড বন্ধ করুন' : 'অ্যানিমেশন মোড চালু করুন');
        }
    }

    // ---------- 4. DARK MODE LOGIC ----------
    function applyDarkMode(isDark) {
        if (isDark) {
            document.body.classList.add('dark-mode');
            btnDark.classList.add('active');
            localStorage.setItem('academy-dark-mode', '1');
        } else {
            document.body.classList.remove('dark-mode');
            btnDark.classList.remove('active');
            localStorage.setItem('academy-dark-mode', '0');
        }
        updateFunControlsLanguage();
    }

    btnDark.addEventListener('click', () => {
        const isCurrentlyDark = document.body.classList.contains('dark-mode');
        applyDarkMode(!isCurrentlyDark);
    });

    if (localStorage.getItem('academy-dark-mode') === '1') {
        applyDarkMode(true);
    } else {
        updateFunControlsLanguage();
    }

    // ---------- 5. FUNNY GHOST ANIMATION MODE LOGIC ----------
    let ghostInterval = null;
    let lightFlickerInterval = null;
    let imageJitterInterval = null;
    let ghostElements = [];

    function spawnGhosts() {
        const emojis = ['👻', '🦇', '✨', '💀', '🕸️', '👻'];
        for (let i = 0; i < 6; i++) {
            const g = document.createElement('div');
            g.className = 'floating-ghost';
            g.textContent = emojis[i % emojis.length];
            g.style.left = (10 + Math.random() * 80) + 'vw';
            g.style.animationDuration = (6 + Math.random() * 7) + 's';
            g.style.animationDelay = (Math.random() * 4) + 's';
            g.style.fontSize = (22 + Math.random() * 18) + 'px';
            document.body.appendChild(g);
            ghostElements.push(g);
        }
    }

    function removeGhosts() {
        ghostElements.forEach(g => g.remove());
        ghostElements = [];
    }

    function startFunModeEffects() {
        spawnGhosts();

        lightFlickerInterval = setInterval(() => {
            const avatars = document.querySelectorAll('.teacher-avatar');
            if (avatars.length === 0) return;

            avatars.forEach(av => {
                const chance = Math.random();
                if (chance < 0.3) {
                    av.classList.add('light-off');
                } else {
                    av.classList.remove('light-off');
                }
            });
        }, 850);

        imageJitterInterval = setInterval(() => {
            const imgs = document.querySelectorAll('img:not(.site-logo)');
            imgs.forEach(img => {
                const dx = ((Math.random() - 0.5) * 10).toFixed(1);
                const rot = ((Math.random() - 0.5) * 6).toFixed(1);
                img.style.setProperty('--tx', `${dx}px`);
                img.style.setProperty('--rot', `${rot}deg`);
            });
        }, 1600);

        ghostInterval = setInterval(() => {
            document.body.style.filter = 'hue-rotate(25deg) contrast(1.05)';
            setTimeout(() => {
                document.body.style.filter = '';
            }, 350);
        }, 6500);
    }

    function stopFunModeEffects() {
        removeGhosts();
        if (lightFlickerInterval) clearInterval(lightFlickerInterval);
        if (imageJitterInterval) clearInterval(imageJitterInterval);
        if (ghostInterval) clearInterval(ghostInterval);

        document.querySelectorAll('.teacher-avatar').forEach(av => av.classList.remove('light-off'));
        document.querySelectorAll('img:not(.site-logo)').forEach(img => {
            img.style.removeProperty('--tx');
            img.style.removeProperty('--rot');
        });
        document.body.style.filter = '';
    }

    function applyFunMode(isFun) {
        if (isFun) {
            document.body.classList.add('fun-mode');
            btnFun.classList.add('active');
            localStorage.setItem('academy-fun-mode', '1');
            startFunModeEffects();
        } else {
            document.body.classList.remove('fun-mode');
            btnFun.classList.remove('active');
            localStorage.setItem('academy-fun-mode', '0');
            stopFunModeEffects();
        }
        updateFunControlsLanguage();
    }

    btnFun.addEventListener('click', () => {
        const isCurrentlyFun = document.body.classList.contains('fun-mode');
        applyFunMode(!isCurrentlyFun);
    });

    if (localStorage.getItem('academy-fun-mode') === '1') {
        applyFunMode(true);
    } else {
        updateFunControlsLanguage();
    }

    // ---------- 6. AUTO LANGUAGE SYNC FOR FLOATING BUTTONS ----------
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            setTimeout(updateFunControlsLanguage, 50);
            setTimeout(updateFunControlsLanguage, 250);
        });
    });

    const langObserver = new MutationObserver(function () {
        updateFunControlsLanguage();
    });
    langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    const originalSetLang = window.setAcademyLanguage;
    if (typeof originalSetLang === 'function') {
        window.setAcademyLanguage = function (lang) {
            const res = originalSetLang.apply(this, arguments);
            setTimeout(updateFunControlsLanguage, 30);
            return res;
        };
    } else {
        let checkCount = 0;
        const hookInterval = setInterval(() => {
            checkCount++;
            if (typeof window.setAcademyLanguage === 'function') {
                const orig = window.setAcademyLanguage;
                window.setAcademyLanguage = function (lang) {
                    const res = orig.apply(this, arguments);
                    setTimeout(updateFunControlsLanguage, 30);
                    return res;
                };
                clearInterval(hookInterval);
            } else if (checkCount > 20) {
                clearInterval(hookInterval);
            }
        }, 150);
    }

    // Initial sync
    setTimeout(updateFunControlsLanguage, 100);
});


// =========================================================
// 🔄 SERVICE WORKER REGISTRATION (Offline Caching Support)
// =========================================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
        navigator.serviceWorker.register('./service-worker.js')
            .then(function (registration) {
                console.log('✅ Service Worker চালু হয়েছে:', registration.scope);
            })
            .catch(function (error) {
                console.warn('⚠️ Service Worker রেজিস্ট্রেশন ব্যর্থ:', error);
            });
    });
}
