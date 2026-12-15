// Hell/Dunkel-Modus ("Less Edgy" / "More Edgy") – gilt für alle Seiten, die Wahl wird gespeichert.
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
