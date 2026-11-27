const translations = {
    fr: {
        back: "← Retour",
        downloads: "Téléchargements directs",
        screenshots: "Captures d’écran",
        sources: "Sources GitHub",
        description: `
            StuIDE-Ino est un environnement de développement (IDE) léger, rapide et multiplateforme dédié à l'écosystème Arduino. Conçu en C++ avec Qt 6 et propulsé par arduino-cli, il propose une interface sombre épurée avec installation automatique des cœurs, détection des ports série et téléversement direct sur Windows, Linux et Raspberry Pi.
        `
    },

    en: {
        back: "← Back",
        downloads: "Direct downloads",
        screenshots: "Screenshots",
        sources: "GitHub sources",
        description: `
            StuIDE-Ino is a lightweight, fast, cross-platform Integrated Development Environment (IDE) built for the Arduino ecosystem. Written in C++ with Qt 6 and powered by arduino-cli, it features a clean dark interface with automated core installation, serial port detection, and one-click board uploading on Windows, Linux, and Raspberry Pi.
        `
    }
};

function applyLang(lang) {
    document.getElementById("back").textContent = translations[lang].back;
    document.getElementById("downloads").textContent = translations[lang].downloads;
    document.getElementById("screenshots").textContent = translations[lang].screenshots;
    document.getElementById("sources").textContent = translations[lang].sources;
    document.getElementById("description").innerHTML = translations[lang].description;
}

document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("lang");
    const saved = localStorage.getItem("lang");
    const browser = navigator.language.startsWith("fr") ? "fr" : "en";
    const lang = saved || browser;

    select.value = lang;
    applyLang(lang);

    select.addEventListener("change", () => {
        const newLang = select.value;
        localStorage.setItem("lang", newLang);
        applyLang(newLang);
    });
});
