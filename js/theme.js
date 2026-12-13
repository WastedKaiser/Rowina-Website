/* Schalter für helles / dunkles Design (alle Seiten) */
(function () {
  "use strict";
  const $ = (q) => document.querySelector(q);
  /* ---------- Helles / dunkles Design ---------- */
  const root = document.documentElement;
  const toggle = $("#themeToggle");
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : media.matches);
  const syncToggle = () => {
    const dark = isDark();
    toggle.setAttribute("aria-label", dark ? "Helles Design aktivieren" : "Dunkles Design aktivieren");
    toggle.setAttribute("aria-pressed", String(dark));
  };
  toggle.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("rafaello-theme", next); } catch (e) { /* z. B. privater Modus */ }
    syncToggle();
  });
  if (media.addEventListener) media.addEventListener("change", syncToggle);
  syncToggle();
})();
