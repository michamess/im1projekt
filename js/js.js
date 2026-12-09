// „Less Edge“ / „More Edge“ – gilt für alle Seiten, die Auswahl wird gespeichert.
(function () {
    const root = document.documentElement;
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function apply(theme) {
        root.dataset.theme = theme;
        btn.textContent = theme === "light" ? "More Edge" : "Less Edge";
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
