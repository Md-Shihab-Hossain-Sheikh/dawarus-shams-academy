// ==========================================
// GLOBAL LANGUAGE SWITCHER (বাংলা / English)
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    const langBtns = document.querySelectorAll(".lang-btn");
    let currentLang = localStorage.getItem("academy-lang") || "bn";

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem("academy-lang", lang);
        document.documentElement.lang = lang;

        // ১. সব টেক্সট পরিবর্তন
        const elementsToTranslate = document.querySelectorAll("[data-bn][data-en]");
        elementsToTranslate.forEach(el => {
            if (lang === "en") {
                el.innerHTML = el.getAttribute("data-en");
            } else {
                el.innerHTML = el.getAttribute("data-bn");
            }
        });

        // ২. প্লেসহোল্ডার পরিবর্তন
        const placeholderElements = document.querySelectorAll("[data-bn-placeholder][data-en-placeholder]");
        placeholderElements.forEach(el => {
            if (lang === "en") {
                el.setAttribute("placeholder", el.getAttribute("data-en-placeholder"));
            } else {
                el.setAttribute("placeholder", el.getAttribute("data-bn-placeholder"));
            }
        });

        // ৩. ড্রপডাউন অপশন পরিবর্তন
        const selectOptions = document.querySelectorAll("option[data-bn][data-en]");
        selectOptions.forEach(opt => {
            if (lang === "en") {
                opt.innerText = opt.getAttribute("data-en");
            } else {
                opt.innerText = opt.getAttribute("data-bn");
            }
        });

        // ৪. বাটনের অ্যাক্টিভ স্ট্যাটাস
        langBtns.forEach(btn => {
            if (btn.dataset.lang === lang) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });
    }

    window.setAcademyLanguage = applyLanguage;

    langBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            applyLanguage(btn.dataset.lang);
        });
    });

    applyLanguage(currentLang);
});