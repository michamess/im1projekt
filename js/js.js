// Bright/Darkmode ("Less Edgy" / "More Edgy")
(function () {
    const root = document.documentElement;
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function apply(theme) {
        root.dataset.theme = theme;
        btn.textContent = theme === "light" ? "More Edgy" : "Less Edgy";
    }

    let saved = "dark";
    try { saved = localStorage.getItem("theme") || "dark"; } catch (e) {}
    apply(saved);

    btn.addEventListener("click", function () {
        const next = root.dataset.theme === "light" ? "dark" : "light";
        apply(next);
        try { localStorage.setItem("theme", next); } catch (e) {}
    });
})();


// Sticker-Auswahl auf der Seite "Lore", Box mit passender Adresse wird angezeigt, Rest bleibt hidden
function showSticker() {

    // Adresse "#sticker-XY" -> Nummer "XY". Ohne Adresse -> Nummer "01".
    const nr = location.hash.replace("#sticker-", "") || "01";

    // 1. Jede Info-Box: nur die gewählte wird angezeigt
    document.querySelectorAll(".info").forEach(function (box) {
        box.hidden = box.id !== "info-" + nr;
    });

    // 2. Nummer auf der Gitarre und Listeneintrag: nur der gewählte wird orange
    document.querySelectorAll(".hotspot, .sticker-btn").forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("href") === "#sticker-" + nr);
    });
}

// Bei jedem Klick auf eine Nummer (die Adresse ändert sich)
window.addEventListener("hashchange", showSticker);

// Beim Laden der Seite einmal
showSticker();
