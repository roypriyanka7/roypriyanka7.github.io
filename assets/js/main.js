// ─────────────────────────────────────────────────────────────────────────────
// main.js — renders every page from the content files in assets/js/data/.
// You normally don't need to edit this file; change content there instead.
// ─────────────────────────────────────────────────────────────────────────────

(function () {
  "use strict";

  // eslint-disable-next-line no-undef
  const S = typeof SITE !== "undefined" ? SITE : window.SITE;
  if (!S) { console.error("The content files in assets/js/data/ did not load"); return; }
  const page = document.body.dataset.page || "home";

  // ── Icons (stroke icons, 24×24) ───────────────────────────────────────────
  const P = {
    email: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    resume: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    cv: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><circle cx="10" cy="13" r="2"/><path d="M14 18a4 4 0 0 0-8 0"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    scholar: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    researchgate: '<circle cx="12" cy="12" r="10"/><path d="M8.5 16V8h2.5a2 2 0 0 1 0 4H8.5M11 12l2 4M15 10.5a1.5 1.5 0 0 1 3 0v3a1.5 1.5 0 0 1-3 0"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    menu: '<path d="M3 12h18M3 6h18M3 18h18"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    sun: '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    up: '<path d="m18 15-6-6-6 6"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    award: '<circle cx="12" cy="8" r="7"/><path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    brain: '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24A2.5 2.5 0 0 1 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24A2.5 2.5 0 0 0 14.5 2z"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/><path d="M3.5 12h4l2-3 3 6 2-3h6"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.74V17h8v-2.26A7 7 0 0 0 12 2z"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    pushpin: '<path d="M12 17v5M9 3h6M10 3v7.5L7 14v3h10v-3l-3-3.5V3" fill="currentColor" fill-opacity=".25"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    play: '<path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/>',
    headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>',
  };
  const icon = (name, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.external}</svg>`;

  // Filled brand logos for the contact links, shown in a palette-coloured badge (see .brand-ico in site.css)
  const BRAND = {
    email: '<path d="M3 5h18a1 1 0 0 1 1 1v.4l-10 6.2L2 6.4V6a1 1 0 0 1 1-1z"/><path d="M2 8.7V18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V8.7l-9.5 5.9a1 1 0 0 1-1 0z"/>',
    linkedin: '<rect x="2" y="9" width="4" height="12" rx=".5"/><circle cx="4" cy="4.5" r="2.2"/><path d="M9 9h3.8v1.8C13.5 9.6 15 8.7 17 8.7c3.2 0 5 2 5 5.8V21h-4v-6c0-1.8-.7-2.8-2.1-2.8-1.5 0-2.4 1-2.4 2.8v6H9z"/>',
    github: '<path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"/>',
    cv: '<path d="M6 2h8l6 6v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm7 1.5V9h5.5zM8 12.5h8V14H8zm0 3.5h8v1.5H8zm0-7h3v1.5H8z" fill-rule="evenodd"/>',
    scholar: '<path d="M5.24 13.77 0 9.5 12 0l12 9.5-5.24 4.27A7.5 7.5 0 0 0 12 9.5a7.5 7.5 0 0 0-6.76 4.27zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/>',
  };
  const brandIcon = (name) => BRAND[name]
    ? `<span class="brand-ico brand-${name}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor">${BRAND[name]}</svg></span>`
    : icon(name);

  // Filled icons for the Research Domain cards (home.js → researchDomains → icon)
  const FILLED = {
    network: '<g stroke="currentColor" stroke-width="1.4" stroke-opacity=".75" fill="none"><path d="M4.5 6.5 12 4.5M4.5 6.5 12 12M4.5 6.5 12 19.5M4.5 17.5 12 4.5M4.5 17.5 12 12M4.5 17.5 12 19.5M12 4.5l7.5 4.5M12 12l7.5-3M12 12l7.5 3M12 19.5 19.5 15M12 4.5 19.5 15M12 19.5 19.5 9"/></g><circle cx="4.5" cy="6.5" r="2.4"/><circle cx="4.5" cy="17.5" r="2.4"/><circle cx="12" cy="4.5" r="2.4"/><circle cx="12" cy="12" r="2.4"/><circle cx="12" cy="19.5" r="2.4"/><circle cx="19.5" cy="9" r="2.4"/><circle cx="19.5" cy="15" r="2.4"/>',
    brain: '<path d="M8.8 2a2.5 2.5 0 0 1 2.5 2.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24A2.5 2.5 0 0 1 8.8 2z"/><path d="M15.2 2a2.5 2.5 0 0 0-2.5 2.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24A2.5 2.5 0 0 0 15.2 2z"/>',
    heart: '<defs><mask id="mk-heart"><rect width="24" height="24" fill="#fff"/><path d="M2 12h5l2-3.2 3 6.2 2.2-3.5H22" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></mask></defs><path mask="url(#mk-heart)" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>',
    eye: '<path fill-rule="evenodd" d="M12 4.5C6.5 4.5 2.7 8.6 1 12c1.7 3.4 5.5 7.5 11 7.5s9.3-4.1 11-7.5c-1.7-3.4-5.5-7.5-11-7.5zm0 3.3a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4z"/><circle cx="12" cy="12" r="2.2"/>',
    bulb: '<path d="M12 1.5a7 7 0 0 0-4 12.74V16.5h8v-2.26A7 7 0 0 0 12 1.5z"/><rect x="8.5" y="18" width="7" height="1.8" rx=".9"/><rect x="10" y="21" width="4" height="1.8" rx=".9"/>',
    book: '<path d="M2 4.6A1.6 1.6 0 0 1 3.6 3H9a2.6 2.6 0 0 1 2.4 1.6V21a2.8 2.8 0 0 0-2.4-1.4H2z"/><path d="M22 4.6A1.6 1.6 0 0 0 20.4 3H15a2.6 2.6 0 0 0-2.4 1.6V21a2.8 2.8 0 0 1 2.4-1.4H22z"/>',
    send: '<path d="M21.7 2.3a.7.7 0 0 0-.75-.15L2.6 9.6a.7.7 0 0 0 0 1.3l7.1 2.7 2.7 7.1a.7.7 0 0 0 1.3 0l7.4-18.35a.7.7 0 0 0-.15-.75z"/>',
    cv: '<path fill-rule="evenodd" d="M6 2h8l6 6v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm7 1.5V9h5.5zM8 12.5h8V14H8zm0 3.5h8v1.5H8zm0-7h3v1.5H8z"/>',
    wave: '<rect x="1.5" y="9" width="2.6" height="6" rx="1.3"/><rect x="5.8" y="5" width="2.6" height="14" rx="1.3"/><rect x="10.1" y="2" width="2.6" height="20" rx="1.3"/><rect x="14.4" y="7" width="2.6" height="10" rx="1.3"/><rect x="18.7" y="4" width="2.6" height="16" rx="1.3"/>',
  };
  const filledIcon = (name) => FILLED[name]
    ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${FILLED[name]}</svg>`
    : icon(name);

  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ext = (url) => (/^(https?:|mailto:)/.test(url) ? ' target="_blank" rel="noopener"' : "");
  // <img> that swaps itself for a soft placeholder if the file is missing
  const img = (src, alt, fallback = "image") =>
    src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" data-fallback="${fallback}">` : placeholder(fallback);
  const placeholder = (kind) =>
    kind === "initials" ? `<div class="img-missing"><span>${esc(S.initials)}</span></div>` : `<div class="img-missing">${icon("image")}</div>`;

  const pageHero = (kicker, title, subtitle = "") => `
    <section class="page-hero">
      <div class="hero-bg"><div class="gradient-orb orb-1"></div><div class="gradient-orb orb-2"></div></div>
      <div class="page-hero-inner">
        <p class="page-kicker">${esc(kicker)}</p>
        <h1 class="page-title">${title}</h1>
        ${subtitle ? `<p class="page-subtitle">${subtitle}</p>` : ""}
      </div>
    </section>`;
  const section = (id, title, inner, alt = false, extra = "") => `
    <section id="${id}" class="section${alt ? " section-alt" : ""}">
      <div class="section-container">
        <h2 class="section-title">${title}${extra}</h2>
        ${inner}
      </div>
    </section>`;

  // ── Colour palettes (styles live in assets/css/palettes.css) ─────────────
  // The first entry is the default theme the site opens with.
  const PALETTES = [
    // icon: gradient colours of the "PR" tab icon (favicon) for that theme
    { id: "midnight", name: "Midnight Teal", desc: "Deep navy · slate · teal (default)", swatch: ["#090c11", "#1c2b3a", "#6cc6d3"], icon: ["#1c2b3a", "#2f6f7c", "#6cc6d3"] },
    { id: "mono",     name: "Black & White", desc: "Monochrome · editorial",            swatch: ["#000000", "#6b6b6b", "#e5e5e5"], icon: ["#000000", "#3a3a3a", "#8a8a8a"] },
    // Warm Neutral is switched off. To bring it back, remove the "// " below and add 'neutral' to OK in each .html <head>.
    // { id: "neutral",  name: "Warm Neutral",  desc: "Stone · taupe · cognac",            swatch: ["#f5f2ed", "#e7e0d5", "#a26e3c"], icon: ["#87582c", "#a26e3c", "#c6955f"] },
    { id: "glass",    name: "Glass",         desc: "Indigo · violet · pink",            swatch: ["#6366f1", "#8b5cf6", "#ec4899"], icon: ["#6366f1", "#8b5cf6", "#ec4899"] },
  ];
  const DEFAULT_PALETTE = PALETTES[0].id;

  // ── Navigation & footer ───────────────────────────────────────────────────
  const NAV = [
    { id: "home", label: "About Me", href: "index.html" },
    { id: "research", label: "Research", href: "research.html" },
    { id: "education", label: "Academics", href: "education.html" },
    { id: "experience", label: "Experience", href: "experience.html" },
    { id: "projects", label: "Expertise", href: "projects.html" },
    { id: "blog", label: "Blog", href: "blog.html" },
    { id: "contact", label: "Contact", href: "contact.html" },
  ];

  function renderNav() {
    const el = document.getElementById("site-nav");
    if (!el) return;
    el.outerHTML = `
    <nav class="navbar" role="navigation" aria-label="Main navigation">
      <div class="nav-container">
        <a href="index.html" class="nav-logo" aria-label="${esc(S.name)} — home">
          <span class="logo-bracket">[</span> <span class="logo-text">${esc(S.initials)}</span> <span class="logo-bracket">]</span>
        </a>
        <div class="nav-links" id="navLinks">
          ${NAV.filter((n) => n.id === "home" || (S.navPages || {})[n.id] !== false).map((n) => `<a href="${n.href}"${n.id === (page === "themes" ? "research" : page) ?' class="active" aria-current="page"' : ""}>${n.label}</a>`).join("")}
        </div>
        <div class="nav-right">
          <div class="nav-controls">
            <div class="palette-picker" id="palettePicker">
              <button type="button" class="nav-btn palette-btn" id="paletteBtn" aria-haspopup="true" aria-expanded="false" aria-controls="paletteMenu" aria-label="Choose colour theme">
                <span class="palette-dot" aria-hidden="true"></span>
                <span class="nav-btn-label">Theme</span>
                ${icon("chevron", "nav-btn-icon chevron")}
              </button>
              <div class="palette-menu" id="paletteMenu" role="menu" aria-label="Theme preference">
                <p class="palette-menu-title">Theme preference</p>
                ${PALETTES.map((p) => `
                  <button type="button" class="palette-option" role="menuitemradio" aria-checked="false" data-palette="${p.id}" title="${esc(p.name)}" aria-label="${esc(p.name)}">
                    <span class="swatch" aria-hidden="true">${p.swatch.map((c) => `<i style="background:${c}"></i>`).join("")}</span>
                    <span class="palette-text"><b>${esc(p.name)}</b><small>${esc(p.desc)}</small></span>
                    ${icon("check", "palette-check")}
                  </button>`).join("")}
                <p class="palette-menu-foot">Each theme has light & dark modes</p>
              </div>
            </div>
            <span class="nav-divider" aria-hidden="true"></span>
            <button type="button" class="nav-btn theme-toggle" id="themeToggle" aria-label="Toggle light/dark theme">
              ${icon("sun", "nav-btn-icon sun-icon")}${icon("moon", "nav-btn-icon moon-icon")}
              <span class="nav-btn-label theme-label">Dark</span>
            </button>
          </div>
          <button type="button" class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks">
            ${icon("menu", "icon-open")}${icon("close", "icon-close")}
          </button>
        </div>
      </div>
    </nav>`;
  }

  function renderFooter() {
    const el = document.getElementById("site-footer");
    if (!el) return;
    el.outerHTML = `
    <footer class="footer">
      <div class="footer-content">
        <p>&copy; ${new Date().getFullYear()} ${esc(S.name)}. Last updated on ${esc(S.lastUpdated)}.</p>      </div>
    </footer>
    <button class="back-to-top" id="backToTop" aria-label="Back to top">${icon("up")}</button>`;
  }

  // ── Shared blocks ─────────────────────────────────────────────────────────
  const pubLinks = (links = {}) =>
    Object.entries(links).map(([k, v]) => `<a href="${esc(v)}" class="pub-link"${ext(v)}>${esc(k)}</a>`).join("");

  const TYPE_LABEL = { journal: "Journal", conference: "Conference", chapter: "Book Chapter" };

  function pubCard(p, { full = true } = {}) {
    const figs = full && p.images?.length
      ? `<div class="pub-figs">${p.images.map((src, i) => `<figure>${img(src, p.captions?.[i] || p.title)}${p.captions?.[i] ? `<figcaption>${esc(p.captions[i])}</figcaption>` : ""}</figure>`).join("")}</div>`
      : "";
    return `
      <article class="pub-card">
        <div class="pub-type ${p.type}">${TYPE_LABEL[p.type] || p.type}</div>
        <div class="pub-content">
          <div class="pub-header">
            <h3 class="pub-title">${esc(p.title)}</h3>
            <div class="pub-links">${pubLinks(p.links)}</div>
          </div>
          ${p.authors ? `<p class="pub-authors">${p.authors.replace(S.name, `<strong>${S.name}</strong>`)}</p>` : ""}
          <p class="pub-venue">${esc(p.venue || "")}${p.status ? `<span class="pub-status">${esc(p.status)}</span>` : ""}</p>
          ${full && p.note ? `<details class="pub-note"><summary>Short note</summary><p>${esc(p.note)}</p></details>` : ""}
          ${full && p.tags?.length ? `<div class="pub-tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
          ${figs}
        </div>
      </article>`;
  }

  // News list row. With `image`, the picture takes 20% of the row (right side); otherwise the text uses 100%.
  const newsItem = (n) => `
    <div class="news-item">
      <span class="news-date">${esc(n.date)}</span>
      <div class="news-body${n.image ? " has-image" : ""}">
        <div class="news-content">
          ${n.badge ? `<span class="news-badge">${esc(n.badge)}</span>` : ""}
          <span class="news-text">${n.text}</span>
          ${n.link ? `<a class="news-link" href="${esc(n.link.url)}"${ext(n.link.url)}>${esc(n.link.label)} →</a>` : ""}
        </div>
        ${n.image ? `<div class="news-thumb">${img(n.image, n.title || n.badge || "News image")}</div>` : ""}
      </div>
    </div>`;

  // "26.06.2025" → "Jun 26, 2025" (falls back to the raw text for other formats)
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const niceDate = (d) => {
    const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(d).trim());
    return m && MONTHS[+m[2] - 1] ? `${MONTHS[+m[2] - 1]} ${+m[1]}, ${m[3]}` : String(d);
  };

  // Pinned card: image (optional) → headline → short description (1–2 lines) → link
  const pinnedCard = (n) => `
    <article class="pinned-card${n.image ? " has-image" : ""}">
      ${n.image
        ? `<div class="pinned-media">${img(n.image, n.title || "Highlight image")}</div>`
        : `<div class="pinned-media is-empty" aria-hidden="true">${icon("pushpin")}</div>`}
      <div class="pinned-body">
        <header class="pinned-head">
          <span class="pinned-label">${icon("pushpin")} Pinned${n.badge ? ` <span class="pinned-badge">· ${esc(n.badge)}</span>` : ""}</span>
          <time class="pinned-date">${esc(niceDate(n.date))}</time>
        </header>
        ${n.title ? `<h3 class="pinned-title">${n.title}</h3>` : ""}
        <p class="pinned-text${n.title ? " is-summary" : ""}">${n.summary || n.text}</p>
        ${n.link ? `<a class="news-link" href="${esc(n.link.url)}"${ext(n.link.url)}>${esc(n.link.label)} →</a>` : ""}
      </div>
    </article>`;

  const newsSection = () => {
    const pinned = S.news.filter((n) => n.pinned).slice(0, S.pinnedMax ?? 4); // home.js → pinnedMax
    const rest = S.news.filter((n) => !pinned.includes(n));
    return `
      ${pinned.length ? `
        <p class="pinned-heading">Pinned highlights</p>
        <div class="pinned-grid cols-4">${pinned.map(pinnedCard).join("")}</div>` : ""}
      ${rest.length ? `<div class="news-list">${rest.map(newsItem).join("")}</div>` : ""}`;
  };

  // Read-aloud player for the About Me section (Web Speech API, no audio files)
  const readerMarkup = () => `
    <div class="glass-card reader" id="reader">
      <button type="button" class="reader-play" id="readerPlay" aria-label="Listen to About Me">
        <span class="rp-icon rp-play">${icon("play")}</span><span class="rp-icon rp-pause">${icon("pause")}</span>
      </button>
      <span class="reader-title">${icon("headphones")}<span>Listen to “About Me”</span>
        <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      </span>
      <div class="reader-bar" id="readerBar" role="slider" tabindex="0" aria-label="Reading position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <div class="reader-fill" id="readerFill"></div>
      </div>
      <span class="reader-time" id="readerTime">0:00</span>
      <p class="reader-caption sr-only" id="readerCaption" aria-live="off">Press play to hear this section read aloud.</p>
      <button type="button" class="reader-stop" id="readerStop" aria-label="Stop">${icon("stop")}</button>
      <label class="sr-only" for="readerVoice">Voice</label>
      <select id="readerVoice" class="reader-select reader-voice" title="Voice"></select>
    </div>`;

  // ── Pages ─────────────────────────────────────────────────────────────────
  const pages = {};

  // Hero: the CV is a button; the other links (email, LinkedIn, GitHub, Scholar…) sit around the photo
  const cvLink = (S.links || []).find((l) => l.key === "cv");
  const orbitLinks = (S.links || []).filter((l) => l.key !== "cv");

  pages.home = () => `
    <section id="about" class="hero">
      <div class="hero-bg"><div class="grid-overlay"></div><div class="gradient-orb orb-1"></div><div class="gradient-orb orb-2"></div></div>
      <div class="hero-content">
        <div class="hero-text">
          <p class="hero-greeting">Hello, I'm</p>
          <h1 class="hero-name">${esc(S.name)}</h1>
          <p class="hero-title typewriter">
            <span class="sr-only">I am a ${S.typewriter.map(esc).join(", a ")}.</span>
            <span aria-hidden="true"><span class="tw-fixed">I am a</span> <span class="tw-text" id="twText"></span><span class="tw-caret"></span></span>
          </p>
          <p class="hero-pronouns">${esc(S.pronouns)}<span class="dot"></span>${esc(S.tagline)}</p>
          <p class="hero-description">${S.heroBio}</p>
          <div class="hero-cta">
            <a href="research.html" class="btn btn-primary">${filledIcon("book")}View Research</a>
            ${cvLink ? `<a href="${esc(cvLink.url)}"${ext(cvLink.url)} class="btn btn-secondary">${filledIcon("cv")}${esc(cvLink.label)}</a>` : ""}
            <a href="contact.html#contact" class="btn btn-secondary">${filledIcon("send")}Get in Touch</a>
          </div>
        </div>
        <div class="hero-image">
          <div class="photo-orbit">
            <div class="image-frame">${img(S.photo, S.name, "initials").replace('loading="lazy"', 'loading="eager" fetchpriority="high" decoding="async"')}</div>
            ${orbitLinks.map((l, i) => `<a class="orbit-link" style="--i:${i};--n:${orbitLinks.length}" href="${esc(l.url)}"${ext(l.url)} aria-label="${esc(l.label)}" title="${esc(l.label)}">${brandIcon(l.key)}</a>`).join("")}
          </div>
        </div>
      </div>
    </section>

    ${S.quote ? `<div class="quote-band"><blockquote class="quote-card"><p><span class="quote-text">‘${esc(S.quote.text)}’</span> <span class="quote-author">~ ${esc(S.quote.author)} 🍁</span></p></blockquote></div>` : ""}

    ${section("about-me", `<span class="sr-only">About Me</span>`, `
      ${S.readAloud !== false ? readerMarkup() : ""}
      <div class="about-grid">
        <div class="about-text">${S.about.map((p) => `<p data-read>${p}</p>`).join("")}</div>
        <aside class="about-side">
          <div class="glass-card" data-read-group>
            <h3 data-read>🌸 About my name</h3>
            <p data-read>${esc(S.nameNote)}</p>
            ${S.nameAudio ? `<audio controls preload="none" src="${esc(S.nameAudio)}" data-optional></audio>` : ""}
          </div>
        </aside>
      </div>`, true)}

    ${section("domains", "Research Domain", `
      <div class="domain-grid">
        ${S.researchDomains.map((d) => `<a class="domain-card" href="research.html"><span class="domain-icon">${filledIcon(d.icon)}</span><span>${esc(d.title)}</span></a>`).join("")}
      </div>`)}

    ${section("news", "News &amp; Highlights", newsSection(), true)}

    ${section("recent", "Recent Publications", `
      <div class="publications-list">${S.publications.filter((p) => p.featured).map((p) => pubCard(p, { full: false })).join("")}</div>`,
      false, `<a class="view-all" href="research.html">All research →</a>`)}

    <section class="section section-alt">
      <div class="section-container">
        <div class="glass-card cta-card">
          <div>
            <h2>Let’s work together</h2>
            <p>${esc(S.collaborationNote)} Questions, ideas or opportunities are always welcome.</p>
          </div>
          <a href="contact.html#contact" class="btn btn-primary">Send me a message</a>
        </div>
      </div>
    </section>
  `;

  pages.research = () => {
    const by = (t) => S.publications.filter((p) => p.type === t);
    return `
    ${pageHero("research", "Research & Publications", "Explainable AI for healthcare, generative models for imbalanced medical data, and interpretable machine learning.")}
    <section class="section" style="padding-top:0">
      <div class="section-container">
        <div class="count-grid">
          ${S.stats.map((s) => `<div class="glass-card count-card"><span class="stat-number">${esc(s.value)}</span><span class="stat-label">${esc(s.label)}</span></div>`).join("")}
        </div>
      </div>
    </section>
    ${(S.researchThemes || []).length ? section("active-projects", "Current Active Projects", `
      <p class="theme-intro">Click each theme to view its publications.</p>
      <div class="theme-grid">
        ${S.researchThemes.map((t) => `
          <a class="glass-card theme-card" href="themes.html#${esc(t.id)}">
            <h3>${esc(t.title)}</h3>
            <p>${esc(t.desc)}</p>
            <div class="theme-fig">${img(t.image, t.title)}</div>
          </a>`).join("")}
      </div>`, true) : ""}
    ${section("journals", "Journal Articles", `
      <div class="publications-list">${by("journal").filter((p) => p.highlight).map((p) => pubCard(p)).join("")}</div>
      ${by("journal").some((p) => !p.highlight)
        ? `<div class="publications-list pub-compact">${by("journal").filter((p) => !p.highlight).map((p) => pubCard(p, { full: false })).join("")}</div>`
        : ""}`)}
    ${section("conferences", "Conference Publications", `<div class="publications-list">${by("conference").map((p) => pubCard(p)).join("")}</div>`, true)}
    ${section("chapters", "Book Chapters", `<div class="publications-list">${by("chapter").map((p) => pubCard(p)).join("")}</div>`)}
    ${section("service", "Reviewer & Appearances", `
      <div class="two-col">
        <div class="glass-card">
          <h3 class="sub-title">Reviewer</h3>
          <ul class="plain-list">${S.reviewer.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)}</a><span class="yr">${esc(r.year)}</span></li>`).join("")}</ul>
          <p style="margin-top:var(--space-lg)"><a class="pub-link" href="${esc(S.researcherId.url)}" target="_blank" rel="noopener">${esc(S.researcherId.label)}</a></p>
        </div>
        <div class="glass-card">
          <h3 class="sub-title">Invited Talks</h3>
          <ul class="plain-list">${S.talks.map((t) => `<li><span><strong>${esc(t.title)}</strong><br><small>${esc(t.where)}</small></span><span class="yr">${esc(t.year)}</span></li>`).join("")}</ul>
        </div>
      </div>
      <div class="callout">${esc(S.collaborationNote)} <a href="contact.html#contact">Let’s talk →</a></div>`, true)}
  `;
  };

  // Publications grouped by research theme (themes.html). Cards on the Research
  // page link here as themes.html#<theme id>.
  pages.themes = () => `
    ${pageHero("research themes", "Publications by Theme", "Papers grouped under each of my current active projects.")}
    ${S.researchThemes.map((t, i) => {
      const pubs = S.publications.filter((p) => (Array.isArray(p.theme) ? p.theme : [p.theme]).includes(t.id));
      return section(t.id, t.title, `
        <p class="theme-intro">${esc(t.desc)}</p>
        ${pubs.length
          ? `<div class="publications-list">${pubs.map((p) => pubCard(p, { full: false })).join("")}</div>`
          : `<div class="glass-card empty-state">${icon("pen")}<h3>${esc(t.emptyTitle || "To be updated soon")}</h3><p>${esc(t.emptyText || "Publications for this theme are on their way.")}</p></div>`}`, i % 2 === 1);
    }).join("")}
    <section class="section"><div class="section-container"><a class="view-all" href="research.html#active-projects">← Back to Research</a></div></section>
  `;

  pages.projects = () => `
    ${pageHero("expertise", "Skills, Projects & Certifications", "Technical and interpersonal skills, the software and machine learning projects built with them, and selected online certifications.")}
    ${skillsSection()}
    ${section("featured", "Featured Projects", `
      <div class="feature-grid">
        ${S.projects.map((p) => `
          <article class="project-card">
            <div class="project-media">${img(p.image, p.name)}</div>
            <div class="project-body">
              <h3 class="project-title">${esc(p.name)}</h3>
              <p class="project-sub">${esc(p.subtitle)}</p>
              <p class="project-desc">${esc(p.desc)}</p>
              <div class="project-tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
              ${p.url ? `<div class="project-links"><a class="project-link" href="${esc(p.url)}" target="_blank" rel="noopener">${icon("github")} View on GitHub</a></div>` : ""}
            </div>
          </article>`).join("")}
      </div>`, true)}
    ${section("other", "Other Projects", `
      <div class="mini-grid">
        ${S.otherProjects.map((p) => p.url
          ? `<a class="glass-card mini-card" href="${esc(p.url)}" target="_blank" rel="noopener"><span class="mini-title">${esc(p.name)}${icon("external")}</span><span class="mini-desc">${esc(p.desc)}</span></a>`
          : `<div class="glass-card mini-card"><span class="mini-title">${esc(p.name)}</span><span class="mini-desc">${esc(p.desc)}</span></div>`).join("")}
      </div>
      <p class="pull-quote">❛${esc(S.projectsQuote)}❜</p>`)}
    ${certsSection()}
  `;

  const logo = (src, name) => {
    const ini = name.replace(/\(.*?\)/g, "").split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
    return `<div class="tl-logo">${src ? `<img src="${esc(src)}" alt="" data-fallback="logo" data-initials="${esc(ini)}">` : `<span class="initials">${esc(ini)}</span>`}</div>`;
  };
  const tlItem = (x, extra = "") => `
    <article class="tl-item glass-card">
      <div class="tl-head">
        ${logo(x.logo, x.org)}
        <div><h3 class="tl-org">${esc(x.org)}</h3><p class="tl-role">${esc(x.role || "")}</p><p class="tl-place">${esc(x.place || "")}</p></div>
        <span class="tl-period">${esc(x.period)}</span>
      </div>
      ${x.points ? `<ul class="tl-points">${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      ${x.roles ? `<div class="tl-roles">${x.roles.map((r) => `<div class="sub-role"><div class="sub-role-head">${esc(r.role)}<span>${esc(r.period)}</span></div><ul>${r.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("")}</div>` : ""}
      ${extra}
    </article>`;

  // A course in a teaching term: a plain string, or { code, name, note, points: [...] }
  const courseItem = (c) => {
    if (typeof c === "string") return `<div class="course"><div class="course-head"><b>${esc(c)}</b></div></div>`;
    const head = `${c.code ? `<span class="course-code">${esc(c.code)}</span>` : ""}<b>${esc(c.name)}</b>${c.note ? `<span class="course-note">${esc(c.note)}</span>` : ""}`;
    // No points → a plain row. With points → a folded card: hover (desktop) or click/tap opens it.
    if (!c.points?.length) return `<div class="course"><div class="course-head">${head}</div></div>`;
    return `
      <details class="course course-fold">
        <summary class="course-head">${head}<span class="course-caret" aria-hidden="true">▾</span></summary>
        <ul class="course-points">${c.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </details>`;
  };

  // Education & Awards page (education.html)
  pages.education = () => `
    ${pageHero("academics", "Education & Awards", "Degrees, academic honours and co-curricular recognitions.")}
    ${section("education", "Education", `
      <div class="timeline">
        ${S.education.map((e) => tlItem({ org: e.org, role: e.degree, place: e.place, period: e.period, logo: e.logo },
          e.details?.length ? `<ul class="edu-details">${e.details.map((d) => `<li><b>${esc(d.label)}:</b> ${esc(d.text)}</li>`).join("")}</ul>` : "")).join("")}
      </div>`)}
    ${section("awards", "Awards & Recognitions", `
      <h3 class="sub-title">Academic Honors</h3>
      <div class="honor-list">${S.awards.academic.map((a) => typeof a === "string"
        ? `<div class="glass-card award-card"><span class="award-icon">${icon("award")}</span><p>${esc(a)}</p></div>`
        : `<article class="glass-card honor-card">
            <span class="award-icon">${icon("award")}</span>
            <div class="honor-body">
              <div class="honor-head"><h4><b>${esc(a.title)}</b>${a.org ? `, ${esc(a.org)}` : ""}</h4><span class="honor-period">${esc(a.period || "")}</span></div>
              ${a.desc ? `<p>${a.desc}</p>` : ""}
            </div>
          </article>`).join("")}</div>
      <h3 class="sub-title">Co & Extra-Curricular Awards</h3>
      <div class="award-grid">${S.awards.extracurricular.map((a) => `<div class="glass-card award-card"><span class="award-icon">${icon("star")}</span><p>${esc(a)}</p></div>`).join("")}</div>`, true)}
  `;

  // Work entries grouped by their `section` (e.g. Graduate Teaching & Research Assistantships, Teaching Experiences)

  // Terms (Winter 2027, Fall 2026 …) of one work entry, each with its folded course cards
  const termsBlock = (w) => `<div class="terms">${(w.terms || []).map((t) => {
    const n = t.courses.length, kind = t.kind || "course";
    return `
      <details open><summary>${esc(t.term)} <span class="count">${n} ${kind}${n === 1 ? "" : "s"} <span class="caret" aria-hidden="true">▾</span></span></summary>
        <div class="course-list">${t.courses.map(courseItem).join("")}</div></details>`;
  }).join("")}</div>`;

  // Vertical timeline: logo badge on the left, coloured node on the line, details card on the
  // right (same for every entry). Colours cycle through the theme accents.
  const XTL_COLORS = ["--accent-rgb", "--accent2-rgb", "--accent3-rgb"];
  const xtlItem = (w, i) => `
    <article class="xtl-item card-right" style="--c-rgb: var(${XTL_COLORS[i % XTL_COLORS.length]})">
      <div class="xtl-badge"><span class="xtl-stem" aria-hidden="true"></span><div class="xtl-ring">${logo(w.logo, w.org)}</div></div>
      <div class="xtl-node" aria-hidden="true"></div>
      <div class="xtl-card">
        <header class="xtl-head">
          <p class="xtl-period">${esc(w.period)}</p>
          <h3 class="xtl-org"><span class="xtl-mini">${logo(w.logo, w.org)}</span>${esc(w.org)}</h3>
          ${w.section ? `<span class="xtl-tag">${esc(w.section)}</span>` : ""}
          <p class="xtl-role">${esc(w.role || "")}</p>
          ${w.place ? `<p class="xtl-place">${icon("pin")}${esc(w.place)}</p>` : ""}
        </header>
        ${termsBlock(w)}
      </div>
    </article>`;

  pages.experience = () => `
    ${pageHero("experience", "Experience", "Teaching, research, mentorship, leadership and advocacy.")}
    ${section("work", esc(S.workTitle || "Work Experience"), `<div class="xtl">${S.work.map(xtlItem).join("")}</div>`)}
    ${S.experienceGroups.map((g, i) => section(`group-${i}`, esc(g.title), `<div class="timeline">${g.items.map((x) => tlItem(x)).join("")}</div>`, i % 2 === 0)).join("")}
  `;

  // Projects & Skills page order: Skills → Featured Projects → Other Projects → Certifications
  function skillsSection() {
    return section("skills-list", "Skills", `
      <div class="skill-panels">
        ${S.skills.map((g) => `
          <div class="glass-card skill-panel">
            <h3>${esc(g.title)}</h3>
            ${g.items.map((s) => `<div class="skill-row"><div class="skill-label"><span>${esc(s.name)}</span><b>${s.level}%</b></div><div class="skill-track"><div class="skill-fill" data-level="${s.level}"></div></div></div>`).join("")}
          </div>`).join("")}
      </div>`);
  }
  function certsSection() {
    return section("certs", "Certifications", `<p class="cert-intro">${esc(S.certIntro)}</p>` + S.certifications.map((g) => `
      <h3 class="sub-title">${esc(g.group)}</h3>
      <div class="cert-grid">${g.items.map((c) => `
        <div class="glass-card cert-card">
          <h4>${esc(c.name)}</h4>
          ${c.date ? `<span class="cert-meta">${esc(c.date)}</span>` : ""}
          ${c.url ? `<a class="pub-link" href="${esc(c.url)}" target="_blank" rel="noopener">Verify Credential ${icon("external")}</a>` : ""}
        </div>`).join("")}</div>`).join(""), true);
  }

  pages.blog = () => `
    ${pageHero("blog", "Personal Blog", "Notes on research, teaching and life.")}
    ${section("posts", "Posts", S.blog.length
      ? `<div class="post-grid">${S.blog.map((b) => `
        <article class="glass-card post-card">
          <div class="post-media">${b.image ? `<img src="${esc(b.image)}" alt="${esc(b.title)}" loading="lazy">` : icon("image")}</div>
          <div class="post-body">
            ${b.date ? `<time>${esc(b.date)}</time>` : ""}
            <h3>${esc(b.title)}</h3>
            <p>${esc(b.summary)}</p>
            <a class="post-link" href="${esc(b.url || "#")}" aria-label="Read post: ${esc(b.title)}">Read post ${icon("arrow")}</a>
          </div>
        </article>`).join("")}</div>`
      : `<div class="glass-card empty-state">${icon("pen")}<h3>To be updated soon</h3><p>New posts are on their way — check back later ♡</p></div>`)}
    ${(S.blogMore || []).length ? section("more-posts", "More Posts", `
      <div class="mini-grid">
        ${S.blogMore.map((p) => p.url
          ? `<a class="glass-card mini-card" href="${esc(p.url)}"><span class="mini-title">${esc(p.title)}${icon("external")}</span><span class="mini-desc">${esc(p.desc)}</span></a>`
          : `<div class="glass-card mini-card"><span class="mini-title">${esc(p.title)}</span><span class="mini-desc">${esc(p.desc)}</span></div>`).join("")}
      </div>`, true) : ""}
  `;

  const field = (id, label, type = "text", extra = "") => `
    <div class="form-field">
      <label for="cf-${id}">${label} <span class="req" aria-hidden="true">*</span></label>
      ${type === "textarea"
        ? `<textarea id="cf-${id}" name="${id}" rows="6" required aria-required="true" aria-describedby="cf-${id}-err" ${extra}></textarea>`
        : `<input id="cf-${id}" name="${id}" type="${type}" required aria-required="true" aria-describedby="cf-${id}-err" ${extra}>`}
      <p class="field-error" id="cf-${id}-err" aria-live="polite"></p>
    </div>`;

  pages.contact = () => `
    ${pageHero("contact", "Get in Touch", "Send me a message using the form below. Further down you’ll find my hobbies and a picture gallery.")}
    <section id="contact" class="section" style="padding-top:0">
      <div class="section-container">
        <div class="contact-layout">
          <form class="glass-card contact-form" id="contactForm" novalidate>
            <h2 class="form-title">Send a message</h2>
            <p class="form-lead">${esc(S.contactMessage)}</p>
            <div class="form-row">
              ${field("name", "Your name", "text", 'autocomplete="name" maxlength="100"')}
              ${field("email", "Your email", "email", 'autocomplete="email" maxlength="150"')}
            </div>
            ${field("subject", "Subject", "text", 'maxlength="150"')}
            ${field("message", "Message", "textarea", 'maxlength="5000"')}
            <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
            <div class="form-footer">
              <p class="form-note"><span class="req">*</span> indicates a mandatory field</p>
              <button type="submit" class="btn btn-primary send-btn">${icon("send")}<span>Send</span></button>
            </div>
            <p class="form-status" id="formStatus" role="status" aria-live="polite"></p>
          </form>
          <aside class="contact-aside">
            <div class="glass-card">
              <h3 class="aside-title">Reach me directly</h3>
              <ul class="reach-list">
                ${S.emails.map((e) => `<li><a href="mailto:${esc(e)}">${brandIcon("email")}<span>${esc(e)}</span></a></li>`).join("")}
                ${S.links.filter((l) => l.key !== "email").map((l) => `<li><a href="${esc(l.url)}"${ext(l.url)}>${brandIcon(l.key)}<span>${esc(l.label)}</span></a></li>`).join("")}
              </ul>
              <p class="address">${icon("pin")}<span>${esc(S.address)}</span></p>
            </div>
            <div class="glass-card map-frame"><iframe src="${esc(S.mapEmbed)}" loading="lazy" title="Map: ${esc(S.mapTitle)}" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
          </aside>
        </div>
      </div>
    </section>
    ${section("hobbies", "Hobbies", `
      <div class="hobby-grid">${S.hobbies.map((h) => `<figure class="glass-card photo-card hobby"><div class="ph">${img(h.image, h.name)}</div><figcaption class="cap">${esc(h.name)}</figcaption></figure>`).join("")}</div>`)}
    ${section("gallery", "Picture Gallery", `
      <a class="glass-card dept-card" href="${esc(S.department.url)}" target="_blank" rel="noopener">
        <div class="ph">${img(S.department.image, S.department.name)}</div>
        <div class="dept-body"><h3>${esc(S.department.name)}</h3><span>Visit department website →</span></div>
      </a>
      <div class="gallery-grid">${S.gallery.map((g) => `<figure class="glass-card photo-card"><div class="ph">${img(g.image, g.caption)}</div><figcaption class="cap">${esc(g.caption)}</figcaption></figure>`).join("")}</div>
      <p class="thanks">Thanks For Visiting My Website!</p>`, true)}
  `;

  // ── Behaviour ─────────────────────────────────────────────────────────────
  function initTheme() {
    const html = document.documentElement;
    let saved = "light";
    try { saved = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch (e) {}
    html.setAttribute("data-theme", saved);
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.classList.add("theme-transitioning");
      html.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      setTimeout(() => html.classList.remove("theme-transitioning"), 500);
    });
  }

  function initMenu() {
    const nav = document.querySelector(".navbar");
    const btn = document.getElementById("menuToggle");
    if (!nav || !btn) return;
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("nav-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("click", (e) => { if (!nav.contains(e.target)) nav.classList.remove("nav-open"); });
  }

  function initScroll() {
    const nav = document.querySelector(".navbar");
    const top = document.getElementById("backToTop");
    const onScroll = () => {
      nav?.classList.toggle("scrolled", window.scrollY > 50);
      top?.classList.toggle("visible", window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    top?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function initAnimations() {
    const targets = document.querySelectorAll(".section-title, .pub-card, .project-card, .news-item, .exp-item, .contact-item, .glass-card, .domain-card");
    const fills = document.querySelectorAll(".skill-fill");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fills.forEach((f) => (f.style.width = f.dataset.level + "%"));
      return;
    }
    targets.forEach((t) => t.classList.add("scroll-animate"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("visible");
        en.target.querySelectorAll(".skill-fill").forEach((f) => (f.style.width = f.dataset.level + "%"));
        io.unobserve(en.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    targets.forEach((t) => io.observe(t));
  }

  // If an image isn't found, try the same name with other common extensions
  // (profile.jpg → profile.jpeg → profile.png → profile.webp, also in UPPERCASE)
  // before showing a placeholder. So "profile.png" works even if the data files say "profile.jpg".
  const IMG_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".JPG", ".JPEG", ".PNG", ".WEBP"];
  const IMG_FOLDERS = ["assets/img/", "assets/img/gallery/", "assets/img/logos/"];
  const imageCandidates = (src) => {
    const m = src.match(/^(.*\/)?([^/]*?)(\.[A-Za-z0-9]{2,5})?$/);
    const dir = m[1] || "", name = m[2], ext = m[3] || "";
    // 1) same folder, every extension  2) the other image folders, common extensions
    const list = [src, ...IMG_EXTS.filter((e) => e !== ext).map((e) => dir + name + e)];
    IMG_FOLDERS.filter((f) => f !== dir).forEach((f) =>
      [ext, ".jpg", ".png", ".jpeg"].filter(Boolean).forEach((e) => list.push(f + name + e)));
    return [...new Set(list)];
  };
  const missingImages = [];
  let missingReport = null;

  function initImageFallbacks() {
    document.querySelectorAll("img[data-fallback]").forEach((im) => {
      const list = imageCandidates(im.getAttribute("src"));
      let attempt = 0;
      const swap = () => {
        // Helpful for setup: open the browser console (F12) to see which files are missing
        missingImages.push(list[0]);
        clearTimeout(missingReport);
        missingReport = setTimeout(() => console.info(
          `[site] ${missingImages.length} image(s) not found (also tried other extensions and image folders). ` +
          "Add files with these names, or change the paths in the files in assets/js/data/:\n" + missingImages.join("\n")), 1500);
        if (im.dataset.fallback === "logo") {
          im.parentElement.innerHTML = `<span class="initials">${esc(im.dataset.initials || "")}</span>`;
        } else {
          const holder = document.createElement("div");
          holder.innerHTML = placeholder(im.dataset.fallback);
          holder.firstElementChild.title = `Image not found: ${list[0]}`;
          im.replaceWith(holder.firstElementChild);
        }
      };
      const next = () => {
        attempt += 1;
        if (attempt < list.length) im.src = list[attempt];
        else swap();
      };
      im.addEventListener("error", next);
      if (im.complete && im.naturalWidth === 0) next();
    });
    document.querySelectorAll("audio[data-optional]").forEach((a) => {
      fetch(a.src, { method: "HEAD" }).then((r) => { if (!r.ok) a.remove(); }).catch(() => a.remove());
    });
  }

  // The "PR" tab icon follows the chosen theme
  function setFavicon(id) {
    const c = (PALETTES.find((p) => p.id === id) || PALETTES[0]).icon;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="0.5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><text x="32" y="42" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="26" font-weight="700" fill="#fff">PR</text></svg>`;
    let link = document.querySelector('link[rel="icon"]');
    if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
    link.type = "image/svg+xml";
    link.href = "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function initPalette() {
    const html = document.documentElement;
    const picker = document.getElementById("palettePicker");
    const btn = document.getElementById("paletteBtn");
    const valid = PALETTES.map((p) => p.id);
    // The palette for this page load was already chosen by the small script in
    // each page's <head>: Midnight Teal on every new visit, or the visitor's pick
    // carried over while they move between pages.
    let current = html.getAttribute("data-palette");
    if (!valid.includes(current)) current = DEFAULT_PALETTE;
    const apply = (id) => {
      html.classList.add("theme-transitioning");
      html.setAttribute("data-palette", id);
      setFavicon(id);
      try { sessionStorage.setItem("palette", id); } catch (e) {}
      picker?.querySelectorAll(".palette-option").forEach((o) => {
        const on = o.dataset.palette === id;
        o.classList.toggle("active", on);
        o.setAttribute("aria-checked", String(on));
      });
      setTimeout(() => html.classList.remove("theme-transitioning"), 500);
    };
    apply(current);
    // Clicking a link to another page of this site carries the chosen palette over
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.target === "_blank") return;
      try {
        const url = new URL(a.href, location.href);
        if (url.origin === location.origin && url.protocol !== "mailto:") sessionStorage.setItem("palette-carry", "1");
      } catch (err) {}
    }, true);
    if (!picker) return;
    const setOpen = (open) => { picker.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
    // Hover opens it on desktop (CSS); click/tap toggles it for touch & keyboard users
    btn.addEventListener("click", (e) => { e.stopPropagation(); setOpen(!picker.classList.contains("open")); });
    picker.addEventListener("mouseleave", () => setOpen(false));
    picker.querySelectorAll(".palette-option").forEach((o) =>
      o.addEventListener("click", () => { apply(o.dataset.palette); setOpen(false); btn.focus({ preventScroll: true }); }));
    document.addEventListener("click", (e) => { if (!picker.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  // Course cards on the Experience page: open while hovered (mouse/trackpad), and a click
  // keeps one open (click again to fold it). On touch screens a tap opens/closes it.
  function initCourseFolds() {
    const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
    document.querySelectorAll("details.course-fold").forEach((d) => {
      const sum = d.querySelector("summary");
      let pinned = false;
      sum.addEventListener("click", (e) => {
        e.preventDefault();
        pinned = !pinned;
        d.open = pinned;
        d.classList.toggle("pinned", pinned);
      });
      if (!canHover) return;
      d.addEventListener("mouseenter", () => { d.open = true; });
      d.addEventListener("mouseleave", () => { d.open = pinned; });
    });
  }

  function initReader() {
    const root = document.getElementById("reader");
    if (!root) return;
    const $ = (id) => document.getElementById(id);
    const playBtn = $("readerPlay"), stopBtn = $("readerStop"), bar = $("readerBar"), fill = $("readerFill");
    const timeEl = $("readerTime"), caption = $("readerCaption"), voiceSel = $("readerVoice");
    const synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === "undefined") {
      root.classList.add("unsupported");
      caption.textContent = "Read-aloud isn’t supported in this browser. Try Chrome, Edge or Safari.";
      playBtn.disabled = true;
      return;
    }
    synth.cancel(); // stop anything left over from a previous page

    const CHARS_PER_SEC = 14.5; // average speaking speed at 1×, used for the time estimate
    let segs = [], total = 1, idx = 0, playing = false, token = 0, errors = 0;
    const rate = 1; // fixed normal speed (no speed menu)
    let voice = null, voices = [];

    // Turn on-page text into speakable text
    const speakable = (t) => t
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "")      // emoji
      .replace(/\s*\([^)]*[ऀ-৿][^)]*\)/g, "")                      // (प्रियंका), (বাংলা)…
      .replace(/\s*\([A-Z][A-Za-z]*[A-Z]s?\)/g, "")                    // acronyms after their full form: (AI), (ML), (CV), (HAI)…
      .replace(/\bMS\/PhD\b/g, "M.S. or Ph.D.")
      .replace(/\bPhD\b/g, "Ph.D.")
      .replace(/\beXplainable\b/g, "explainable")
      // Titles and initials in names are read without a pause: "Dr. Edward R. Sykes" → "Doctor Edward R Sykes"
      .replace(/\b(Dr|Prof|Mr|Mrs|Ms|St)\.(?=\s)/g, (m, t) => ({ Dr: "Doctor", Prof: "Professor", Mr: "Mister", Mrs: "Missus", Ms: "Miz", St: "Saint" })[t])
      .replace(/(?<![.\w])([A-Z])\.(?=\s+[A-Z][a-z])/g, "$1")
      .replace(/\s+/g, " ").trim();
    const splitSentences = (t) => {
      let parts;
      if (typeof Intl !== "undefined" && Intl.Segmenter) parts = [...new Intl.Segmenter("en", { granularity: "sentence" }).segment(t)].map((s) => s.segment.trim());
      else parts = t.match(/[^.!?]+[.!?]+["’']?|\S[^.!?]*$/g) || [t];
      // Long sentences are split at commas so no single utterance runs too long
      return parts.filter(Boolean).flatMap((s) => (s.length <= 220 ? [s] : s.split(/(?<=[,;:])\s+/).reduce((acc, piece) => {
        if (acc.length && (acc[acc.length - 1] + " " + piece).length <= 220) acc[acc.length - 1] += " " + piece; else acc.push(piece);
        return acc;
      }, [])));
    };
    // Built from whatever is currently on the page, so editing About Me in data/home.js updates the audio automatically
    const build = () => {
      segs = []; let pos = 0;
      document.querySelectorAll("#about-me [data-read]").forEach((el) => {
        splitSentences(speakable(el.textContent)).forEach((text) => { segs.push({ el, text, start: pos }); pos += text.length + 1; });
      });
      total = Math.max(pos, 1);
    };

    const fmt = (sec) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, "0")}`;
    const duration = () => total / (CHARS_PER_SEC * rate);
    const setProgress = (frac) => {
      frac = Math.min(Math.max(frac, 0), 1);
      fill.style.width = `${frac * 100}%`;
      bar.setAttribute("aria-valuenow", String(Math.round(frac * 100)));
      timeEl.textContent = `${fmt(frac * duration())} / ${fmt(duration())}`;
    };
    const highlight = (el) => {
      document.querySelectorAll("#about-me .reading").forEach((x) => x !== el && x.classList.remove("reading"));
      el?.classList.add("reading");
    };
    const setPlaying = (on) => {
      playing = on;
      root.classList.toggle("playing", on);
      playBtn.setAttribute("aria-label", on ? "Pause reading" : "Listen to About Me");
    };

    const speakFrom = (i) => {
      const my = ++token;
      synth.cancel();
      idx = i;
      if (idx >= segs.length) { finish(); return; }
      const seg = segs[idx];
      const u = new SpeechSynthesisUtterance(seg.text);
      u.rate = rate;
      if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = "en-US";
      u.onstart = () => { if (my !== token) return; errors = 0; highlight(seg.el); caption.textContent = seg.text; setProgress(seg.start / total); };
      u.onboundary = (e) => { if (my === token && e.charIndex != null) setProgress((seg.start + e.charIndex) / total); };
      u.onend = () => { if (my === token && playing) speakFrom(idx + 1); };
      u.onerror = (e) => {
        if (my !== token || e.error === "interrupted" || e.error === "canceled") return;
        if (++errors > 2) { stop(); caption.textContent = "Sorry, audio couldn’t play on this device."; return; }
        speakFrom(idx + 1);
      };
      // A short delay after cancel() avoids a Chrome bug where the next utterance is dropped
      setTimeout(() => { if (my === token) synth.speak(u); }, 60);
    };
    const play = () => {
      if (!segs.length || idx === 0) build();
      if (!segs.length) return;
      setPlaying(true);
      speakFrom(idx);
    };
    const pause = () => { token++; synth.cancel(); setPlaying(false); caption.textContent = "Paused — press play to continue."; };
    const stop = () => { token++; synth.cancel(); setPlaying(false); idx = 0; highlight(null); setProgress(0); caption.textContent = "Press play to hear this section read aloud."; };
    const finish = () => { setPlaying(false); idx = 0; highlight(null); setProgress(1); caption.textContent = "Finished. Thanks for listening ♡"; };
    const seekTo = (i) => {
      i = Math.min(Math.max(i, 0), segs.length - 1);
      if (playing) speakFrom(i);
      else { idx = i; setProgress(segs[i].start / total); highlight(segs[i].el); caption.textContent = segs[i].text; }
    };

    playBtn.addEventListener("click", () => (playing ? pause() : play()));
    stopBtn.addEventListener("click", stop);
    bar.addEventListener("click", (e) => {
      if (!segs.length) build();
      const r = bar.getBoundingClientRect();
      const target = ((e.clientX - r.left) / r.width) * total;
      let i = 0; while (i + 1 < segs.length && segs[i + 1].start <= target) i++;
      seekTo(i);
    });
    bar.addEventListener("keydown", (e) => {
      if (!segs.length) build();
      if (e.key === "ArrowRight") { e.preventDefault(); seekTo(idx + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); seekTo(idx - 1); }
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); playing ? pause() : play(); }
    });

    // Voices load asynchronously in most browsers
    // Only two choices: a UK English and a US English female voice (best match on this device)
    const FEMALE = {
      "en-GB": /UK English Female|Sonia|Libby|Maisie|Hazel|Susan|Mia|Serena|Kate|Stephanie|Martha|Female/i,
      "en-US": /US English|Aria|Jenny|Zira|Ana\b|Michelle|Emma|Ava|Samantha|Allison|Victoria|Zoe|Nicky|Susan|Female/i,
    };
    const MALE = /\bMale\b|David|Mark|George|Ryan|Guy|Daniel|Arthur|Oliver|Thomas|Alex|Fred|Tom|Aaron|Christopher|Eric|Roger|Steffan/i;
    const pick = (all, lang) => {
      const same = all.filter((v) => v.lang.replace("_", "-").toLowerCase() === lang.toLowerCase());
      return same.find((v) => FEMALE[lang].test(v.name) && !MALE.test(v.name)) || same.find((v) => !MALE.test(v.name)) || null;
    };
    const loadVoices = () => {
      const all = synth.getVoices();
      if (!all.length) { voiceSel.hidden = true; return; }
      voices = [["en-GB", "UK English Female"], ["en-US", "US English Female"]]
        .map(([lang, label]) => ({ voice: pick(all, lang), label }))
        .filter((o) => o.voice);
      let saved = null;
      try { saved = localStorage.getItem("readerAccent"); } catch (e) {}
      const chosen = voices.find((o) => o.label === saved) || voices[0];
      voice = chosen ? chosen.voice : null;  // null → the browser's default voice
      voiceSel.innerHTML = voices.map((o, i) => `<option value="${i}"${o === chosen ? " selected" : ""}>${esc(o.label)}</option>`).join("");
      voiceSel.hidden = voices.length < 2;
    };
    voiceSel.addEventListener("change", () => {
      const o = voices[+voiceSel.value];
      voice = o ? o.voice : null;
      try { localStorage.setItem("readerAccent", o ? o.label : ""); } catch (e) {}
      if (playing) speakFrom(idx);
    });
    loadVoices();
    synth.addEventListener?.("voiceschanged", loadVoices);

    window.addEventListener("pagehide", () => synth.cancel());
    build();
    setProgress(0);
    timeEl.textContent = `~${fmt(duration())}`;
  }

  function initTypewriter() {
    const el = document.getElementById("twText");
    const phrases = (S.typewriter || []).map((p) => Array.from(p)); // Array.from keeps emoji/accents intact
    if (!el || !phrases.length) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // No typing animation: swap whole phrases gently instead.
      let i = 0;
      el.textContent = phrases[0].join("");
      if (phrases.length > 1) setInterval(() => { i = (i + 1) % phrases.length; el.textContent = phrases[i].join(""); }, 3000);
      return;
    }
    let i = 0, n = 0, deleting = false;
    const tick = () => {
      const chars = phrases[i];
      n += deleting ? -1 : 1;
      el.textContent = chars.slice(0, n).join("");
      let delay = deleting ? 28 : 60;
      if (!deleting && n === chars.length) { deleting = true; delay = 1900; }
      else if (deleting && n === 0) { deleting = false; i = (i + 1) % phrases.length; delay = 380; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 1100); // start after the hero fade-in
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const status = document.getElementById("formStatus");
    const btn = form.querySelector(".send-btn");
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const rules = {
      name: (v) => (v.trim().length < 2 ? "Please enter your name." : ""),
      email: (v) => (!v.trim() ? "Please enter your email address." : !EMAIL_RE.test(v.trim()) ? "Please enter a valid email address, e.g. name@example.com." : ""),
      subject: (v) => (v.trim().length < 3 ? "Please add a short subject." : ""),
      message: (v) => (v.trim().length < 10 ? "Please write a message (at least 10 characters)." : ""),
    };
    const check = (input) => {
      const msg = rules[input.name] ? rules[input.name](input.value) : "";
      input.closest(".form-field").classList.toggle("invalid", !!msg);
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      document.getElementById(`${input.id}-err`).textContent = msg;
      return !msg;
    };
    const inputs = Object.keys(rules).map((k) => form.elements[k]);
    inputs.forEach((inp) => {
      inp.addEventListener("blur", () => { if (inp.value) check(inp); });
      inp.addEventListener("input", () => { if (inp.closest(".form-field").classList.contains("invalid")) check(inp); });
    });
    const setStatus = (msg, kind) => { status.textContent = msg; status.className = `form-status ${kind || ""}`; };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      setStatus("");
      const results = inputs.map(check);
      if (results.includes(false)) {
        inputs[results.indexOf(false)].focus();
        setStatus("Please fill in all mandatory fields.", "error");
        return;
      }
      if (form.elements._gotcha.value) return; // spam bot
      const data = Object.fromEntries(inputs.map((i) => [i.name, i.value.trim()]));

      if (!S.formEndpoint) {
        // No form service configured: open the visitor's email app with everything filled in.
        const body = `${data.message}\n\n—\n${data.name}\n${data.email}`;
        window.location.href = `mailto:${S.formRecipient}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
        setStatus("Your email app should open with the message ready — just press send there.", "success");
        return;
      }
      btn.disabled = true;
      btn.classList.add("loading");
      try {
        const res = await fetch(S.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...data, _replyto: data.email, _subject: data.subject }),
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        setStatus("Thank you! Your message has been sent. I’ll get back to you soon.", "success");
      } catch (err) {
        setStatus(`Sorry, the message couldn’t be sent. Please email me at ${S.formRecipient}.`, "error");
      } finally {
        btn.disabled = false;
        btn.classList.remove("loading");
      }
    });
  }

  // ── Boot ──────────────────────────────────────────────────────────────────
  renderNav();
  const main = document.getElementById("main");
  if (main && pages[page]) main.innerHTML = pages[page]();
  renderFooter();
  const titles = { home: "", research: "Research", themes: "Publications by Theme", projects: "Expertise", education: "Academics", experience: "Experience", blog: "Blog", contact: "Contact" };
  document.title = titles[page] ? `${titles[page]} | ${S.name}` : `${S.name} | Academic Homepage`;
  initTheme();
  initMenu();
  initScroll();
  initImageFallbacks();
  initAnimations();
  initTypewriter();
  initContactForm();
  initPalette();
  initReader();
  initCourseFolds();
  // Jump to an in-page anchor (e.g. contact.html#contact) after content renders
  try { if (location.hash) document.querySelector(location.hash)?.scrollIntoView(); } catch (e) {}
})();
