(function () {
  "use strict";
  document.documentElement.classList.add("js");

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const NA = '<span class="item__price item__price--na">Preis im Lokal</span>';

  /* ---------- Speisekarte rendern ---------- */
  const MENU = window.ROWINA_MENU || [];
  const tabsEl = $("#menuTabs");
  const panelsEl = $("#menuPanels");

  function itemHTML(it, sized) {
    const nr = `<span class="item__nr">${esc(it.nr || "")}</span>`;
    const name = `<span class="item__name">${esc(it.name)}</span>`;
    const desc = it.desc ? `<span class="item__desc">${esc(it.desc)}</span>` : "";
    const search = esc(`${it.nr || ""} ${it.name} ${it.desc || ""}`.toLowerCase());

    if (sized) {
      let prices;
      if (it.prices) prices = it.prices.map((p, i) => `<span class="p p${i + 1}">${p}</span>`).join("");
      else if (it.price) prices = `<span class="p p1">${it.price}</span>`;
      else prices = NA;
      return `<li class="item item--sizes" data-search="${search}">${nr}${name}${prices}${desc}</li>`;
    }
    let price = it.price ? `<span class="item__price">€ ${it.price}</span>` : (it.variants ? "" : NA);
    let variants = it.variants
      ? `<span class="item__variants">${it.variants.map(([l, p]) => `<div><span>${esc(l)}</span><b>€ ${p}</b></div>`).join("")}</span>`
      : "";
    return `<li class="item" data-search="${search}">${nr}${name}${price}${desc}${variants}</li>`;
  }

  function groupHTML(g, wide) {
    const sized = !!g.sizes;
    const head = sized
      ? `<div class="sizes-head" aria-hidden="true"><span>Nr.</span><span>Pizza</span>${g.sizes
          .map((s, i) => { const [a, b, c] = s.split(" "); return `<span class="s${i + 1}">${a}<em>${b} ${c}</em></span>`; })
          .join("")}</div>`
      : "";
    return `<article class="mgroup${wide ? " mgroup--wide" : ""}">
      <h3 class="mgroup__title">${esc(g.title)}</h3>
      <svg class="flourish" viewBox="0 0 160 24" aria-hidden="true"><use href="#flourish"/></svg>
      ${g.note ? `<p class="mgroup__note">${esc(g.note)}</p>` : ""}
      ${head}
      <ul class="items${sized ? " items--sizes" : ""}">${g.items.map((it) => itemHTML(it, sized)).join("")}</ul>
    </article>`;
  }

  MENU.forEach((cat, i) => {
    const btn = document.createElement("button");
    btn.className = "tab";
    btn.type = "button";
    btn.role = "tab";
    btn.id = `tab-${cat.id}`;
    btn.setAttribute("aria-controls", `panel-${cat.id}`);
    btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
    btn.tabIndex = i === 0 ? 0 : -1;
    btn.textContent = cat.tab;
    tabsEl.appendChild(btn);

    const panel = document.createElement("div");
    panel.className = "panel";
    panel.id = `panel-${cat.id}`;
    panel.role = "tabpanel";
    panel.setAttribute("aria-labelledby", btn.id);
    if (i !== 0) panel.hidden = true;
    const single = cat.groups.length === 1;
    panel.innerHTML = cat.groups.map((g) => groupHTML(g, single || !!g.sizes || g.items.length > 10)).join("");
    panelsEl.appendChild(panel);
  });

  const tabs = $$(".tab", tabsEl);
  const panels = $$(".panel", panelsEl);
  let current = 0;

  function selectTab(i, focus) {
    current = i;
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
    panels.forEach((p, k) => { p.hidden = k !== i; if (k === i) { p.style.animation = "none"; void p.offsetWidth; p.style.animation = ""; } });
    tabs[i].scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    if (focus) tabs[i].focus();
  }

  tabsEl.addEventListener("click", (e) => {
    const t = e.target.closest(".tab");
    if (!t) return;
    if (search.value) { search.value = ""; runSearch(""); }
    selectTab(tabs.indexOf(t));
    const top = $(".menu__tools").getBoundingClientRect().top;
    if (top < 0 || panelsEl.getBoundingClientRect().top < 0) $("#speisekarte").scrollIntoView({ behavior: "smooth" });
  });
  tabsEl.addEventListener("keydown", (e) => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (k) { e.preventDefault(); selectTab((current + k + tabs.length) % tabs.length, true); }
  });

  /* Suche über die gesamte Karte */
  const search = $("#menuSearch");
  const empty = $("#menuEmpty");
  function runSearch(q) {
    q = q.trim().toLowerCase();
    if (!q) {
      $$(".item", panelsEl).forEach((li) => { li.hidden = false; li.classList.remove("is-hit"); });
      $$(".mgroup", panelsEl).forEach((g) => (g.hidden = false));
      tabsEl.style.opacity = "";
      empty.hidden = true;
      selectTab(current);
      return;
    }
    tabsEl.style.opacity = ".45";
    let hits = 0;
    panels.forEach((p) => {
      let pHits = 0;
      $$(".mgroup", p).forEach((g) => {
        let gHits = 0;
        $$(".item", g).forEach((li) => {
          const ok = li.dataset.search.includes(q);
          li.hidden = !ok; li.classList.toggle("is-hit", ok);
          if (ok) gHits++;
        });
        g.hidden = gHits === 0;
        pHits += gHits;
      });
      p.hidden = pHits === 0;
      hits += pHits;
    });
    empty.hidden = hits !== 0;
  }
  let st;
  search.addEventListener("input", () => { clearTimeout(st); st = setTimeout(() => runSearch(search.value), 120); });

  /* ---------- Header, Navigation ---------- */
  const header = $(".header");
  const fab = $(".fab");
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    fab.classList.toggle("is-visible", y > window.innerHeight * 0.6);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = $("#burger");
  const nav = $("#nav");
  const setNav = (open) => {
    if (open) nav.style.top = Math.max(0, header.getBoundingClientRect().bottom) + "px";
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
  };
  burger.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });

  // Aktiven Menüpunkt beim Scrollen markieren
  const links = $$('.nav a[href^="#"]');
  const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));

    /* ---------- Scroll-Reveal ---------- */
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    // gestaffelte Verzögerung innerhalb eines Elternelements
    const groups = new Map();
    $$(".reveal").forEach((el) => {
      const p = el.parentElement;
      const n = groups.get(p) || 0;
      groups.set(p, n + 1);
      el.style.setProperty("--d", Math.min(n * 0.08, 0.48) + "s");
      io.observe(el);
    });
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Google Maps erst nach Zustimmung laden ---------- */
  $("#mapLoad").addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.title = "Standort von Rowina Pizzeria & Ristorante auf Google Maps";
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.src = "https://maps.google.com/maps?q=Rowina%20Pizzeria%20%26%20Ristorante%2C%20Karl%20Gerber%20Str.%201%2F5%2C%202201%20Gerasdorf%20bei%20Wien&z=16&hl=de&output=embed";
    $("#map").appendChild(f);
    $("#mapConsent").remove();
  });
})();
