/* AEGIS · Shared Interactive Runtime
   Matches aegisclub-staging navigation, socials, and real contact details
*/

(function () {
  const THEME_KEY = "aegis_brutal_theme";

  const PALETTES = [
    { id: "light",    label: "BRUT. LIGHT",  swatches: ["#f4f3ee", "#ff3b1f", "#ffd400"] },
    { id: "acid",     label: "ACID DARK",    swatches: ["#10110f", "#93ea1e", "#eceae3"] },
    { id: "uv",       label: "ULTRA VIOLET", swatches: ["#0e0a16", "#a855f7", "#e8ff3b"] },
    { id: "lavender", label: "LILAC BRUT.",  swatches: ["#f3eefc", "#7c3aed", "#ffd83b"] },
    { id: "cyber",    label: "PLUM NOIR",    swatches: ["#160a26", "#e879f9", "#a3e635"] }
  ];

  const PALETTE_IDS = PALETTES.map((p) => p.id);

  function getPalette(id) {
    return PALETTES.find((p) => p.id === id) || PALETTES[0];
  }

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return PALETTE_IDS.includes(saved) ? saved : "light";
    } catch {
      return "light";
    }
  }

  function applyTheme(theme) {
    const pal = getPalette(theme);
    document.documentElement.setAttribute("data-theme", pal.id);
    try {
      localStorage.setItem(THEME_KEY, pal.id);
    } catch {}
    document.querySelectorAll("[data-mode-label]").forEach((el) => {
      el.textContent = pal.label;
    });
    document.querySelectorAll("[data-palette-id]").forEach((el) => {
      el.classList.toggle("active", el.dataset.paletteId === pal.id);
    });
  }

  applyTheme(getSavedTheme());

  window.AEGIS_PALETTES = PALETTES;

  window.setAegisTheme = function (id) {
    const aliases = {
      brut: "light",
      day: "light",
      dark: "acid",
      violet: "uv",
      purple: "uv",
      ultraviolet: "uv",
      lilac: "lavender",
      lav: "lavender",
      plum: "cyber",
      magenta: "cyber"
    };
    const resolved = aliases[id] || id;
    if (!PALETTE_IDS.includes(resolved)) return false;
    const pal = getPalette(resolved);
    applyTheme(pal.id);
    window.showToast(`PALETTE → ${pal.label}`);
    return true;
  };

  window.toggleAegisTheme = function () {
    const cur = getSavedTheme();
    const idx = PALETTE_IDS.indexOf(cur);
    const next = PALETTES[(idx + 1) % PALETTES.length];
    applyTheme(next.id);
    window.showToast(`PALETTE → ${next.label}`);
  };

  window.togglePaletteMenu = function (e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById("palette-menu");
    if (!menu) return;
    menu.classList.toggle("open");
  };

  window.showToast = function (msg) {
    let toast = document.getElementById("aegis-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "aegis-toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  window.copyText = function (text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => window.showToast(`COPIED: ${label || text}`),
        () => window.showToast(`VALUE: ${text}`)
      );
    } else {
      window.showToast(`VALUE: ${text}`);
    }
  };

  window.AEGIS_ICONS = {
    globe: `<svg class="spin-slow" width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
      <circle cx="24" cy="24" r="20"/>
      <ellipse cx="24" cy="24" rx="9" ry="20"/>
      <line x1="4" y1="24" x2="44" y2="24"/>
      <line x1="7" y1="14" x2="41" y2="14"/>
      <line x1="7" y1="34" x2="41" y2="34"/>
    </svg>`,
    asterisk: `<svg class="spin-slow" width="42" height="42" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="5" aria-hidden="true">
      <line x1="24" y1="4" x2="24" y2="44"/>
      <line x1="4" y1="24" x2="44" y2="24"/>
      <line x1="10" y1="10" x2="38" y2="38"/>
      <line x1="38" y1="10" x2="10" y2="38"/>
    </svg>`,
    linkedin: `<svg class="social-svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/></svg>`,
    instagram: `<svg class="social-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><rect x="3" y="3" width="18" height="18"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    github: `<svg class="social-svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>`,
    mail: `<svg class="social-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><rect x="2" y="4" width="20" height="16"/><polyline points="2,6 12,13 22,6"/></svg>`,
    map: `<svg class="social-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.6"/></svg>`
  };

  function currentPage() {
    return (location.pathname.split("/").pop() || "index.html").toLowerCase();
  }

  function ensureFavicon() {
    if (!document.querySelector('link[rel="icon"]')) {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/png";
      link.href = "assets/favicon-icon.png";
      document.head.appendChild(link);
    }
  }

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const page = currentPage();
    const isActive = (target) => {
      if (target === "events.html" && (page === "event.html" || page === "glitchcraft.html" || page === "sandbox.html")) return "active";
      if (target === "members.html" && page === "team.html") return "active";
      return page === target ? "active" : "";
    };

    mount.innerHTML = `
      <div class="scroll-progress" id="scroll-progress"></div>
      <header class="topbar" role="banner">
        <a href="index.html" class="nav-cell nav-brand" aria-label="AEGIS Home">
          <img src="assets/aegis-navbar.png" alt="AEGIS" class="brand-logo" />
          <span class="brand-word">AEGIS<span class="brand-dot">.</span></span>
        </a>
        <div class="nav-cell nav-meta">DEPT. OF CSE (CYBER SECURITY)<br>BENGALURU · EST. 2024</div>
        <a href="about.html" class="nav-cell nav-link ${isActive("about.html")}">ABOUT</a>
        <a href="events.html" class="nav-cell nav-link ${isActive("events.html")}">EVENTS</a>
        <a href="members.html" class="nav-cell nav-link ${isActive("members.html")}">MEMBERS</a>
        <a href="achievements.html" class="nav-cell nav-link ${isActive("achievements.html")}">WINS</a>
        <a href="gallery.html" class="nav-cell nav-link ${isActive("gallery.html")}">GALLERY</a>
        <button type="button" class="nav-cell nav-mode-btn" id="nav-palette-btn" onclick="window.togglePaletteMenu(event)" title="Pick color palette (shortcut: T to cycle)">
          <span class="mode-swatch"></span>
          <span data-mode-label>BRUT. LIGHT</span>
          <span style="font-size:0.62rem;opacity:0.7;">▾</span>
        </button>
        <a href="contact.html" class="nav-cell nav-cta ${isActive("contact.html")}">
          <span>CONTACT</span>
          <span>↗</span>
        </a>
        <button type="button" class="nav-burger" id="nav-burger" aria-expanded="false" aria-controls="mobile-drawer">MENU [+]</button>
      </header>
      <div class="palette-menu" id="palette-menu" role="menu" aria-label="Color palettes">
        <div class="palette-menu-head">
          <span>PALETTES (05)</span>
        </div>
        ${PALETTES.map((p) => `
          <button type="button" class="palette-opt" role="menuitem" data-palette-id="${p.id}">
            <span>${p.label}</span>
            <span class="palette-chips">
              ${p.swatches.map((c) => `<span style="background:${c};"></span>`).join("")}
            </span>
          </button>
        `).join("")}
      </div>
      <nav class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation">
        <a href="index.html" class="${isActive("index.html")}"><span>00 HOME</span><span>↗</span></a>
        <a href="about.html" class="${isActive("about.html")}"><span>01 ABOUT US</span><span>↗</span></a>
        <a href="events.html" class="${isActive("events.html")}"><span>02 EVENTS</span><span>↗</span></a>
        <a href="members.html" class="${isActive("members.html")}"><span>03 MEMBERS</span><span>↗</span></a>
        <a href="achievements.html" class="${isActive("achievements.html")}"><span>04 ACHIEVEMENTS</span><span>↗</span></a>
        <a href="gallery.html" class="${isActive("gallery.html")}"><span>05 GALLERY</span><span>↗</span></a>
        <a href="contact.html" class="${isActive("contact.html")}"><span>06 CONTACT AEGIS</span><span>↗</span></a>
        <div class="mobile-palette-grid" aria-label="Choose palette">
          ${PALETTES.map((p) => `
            <button type="button" class="mobile-palette-btn" data-palette-id="${p.id}">
              <span>${p.label}</span>
              <span class="palette-chips">
                <span style="background:${p.swatches[1]};"></span>
                <span style="background:${p.swatches[2]};"></span>
              </span>
            </button>
          `).join("")}
        </div>
      </nav>
    `;

    applyTheme(getSavedTheme());

    const paletteMenu = document.getElementById("palette-menu");
    document.querySelectorAll("[data-palette-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        window.setAegisTheme(btn.dataset.paletteId);
        if (paletteMenu) paletteMenu.classList.remove("open");
      });
    });

    document.addEventListener("click", (e) => {
      if (paletteMenu && paletteMenu.classList.contains("open") && !paletteMenu.contains(e.target) && e.target.id !== "nav-palette-btn") {
        paletteMenu.classList.remove("open");
      }
    });

    const burger = document.getElementById("nav-burger");
    const drawer = document.getElementById("mobile-drawer");
    if (burger && drawer) {
      burger.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        document.body.classList.toggle("menu-open", open);
        burger.setAttribute("aria-expanded", String(open));
        burger.textContent = open ? "CLOSE [×]" : "MENU [+]";
      });
      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("open");
          document.body.classList.remove("menu-open");
          burger.setAttribute("aria-expanded", "false");
          burger.textContent = "MENU [+]";
        });
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    mount.innerHTML = `
      <footer>
        <div class="footer-cta">
          <a href="contact.html" class="footer-cta-block">
            <span class="kicker">./CONTACT AEGIS</span>
            <div class="footer-cta-big">BUILD. BREAK.<br>DEFEND. REPEAT. ↗</div>
          </a>
          <div class="footer-news">
            <span class="kicker"><span class="kicker-dot"></span> OFFICIAL CONTACT</span>
            <div class="mono" style="font-size:0.84rem;font-weight:700;word-break:break-word;">
              <a href="mailto:aegis-cscyber@dayanandsagar.edu" class="btn-label-icon" style="text-decoration:underline;">${window.AEGIS_ICONS.mail}<span>aegis-cscyber@dayanandsagar.edu</span></a>
            </div>
            <div class="mono" style="font-size:0.78rem;color:var(--ink-muted);">
              +91 99804 70040 · Shavige Malleshwara Hills, Kumaraswamy Layout, Bengaluru - 560111
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.25rem;">
              <a href="about.html" class="tag">ABOUT</a>
              <a href="events.html" class="tag">EVENTS</a>
              <a href="members.html" class="tag">MEMBERS</a>
              <a href="achievements.html" class="tag">WINS</a>
              <a href="gallery.html" class="tag">GALLERY</a>
              <a href="contact.html" class="tag">CONTACT</a>
            </div>
          </div>
          <div class="footer-socials">
            <span class="kicker">FOLLOW AEGIS</span>
            <div class="social-links">
              <a href="https://www.linkedin.com/company/aegis-cs-cyber-dsce/" target="_blank" rel="noopener" title="AEGIS LinkedIn" aria-label="AEGIS LinkedIn">${window.AEGIS_ICONS.linkedin}</a>
              <a href="https://www.instagram.com/dsce_cscy" target="_blank" rel="noopener" title="Instagram @dsce_cscy" aria-label="Instagram @dsce_cscy">${window.AEGIS_ICONS.instagram}</a>
              <a href="https://maps.app.goo.gl/gaDFj5JwREW7jxNL7" target="_blank" rel="noopener" title="Campus Map" aria-label="Campus Map">${window.AEGIS_ICONS.map}</a>
              <a href="mailto:aegis-cscyber@dayanandsagar.edu" title="Email AEGIS" aria-label="Email AEGIS">${window.AEGIS_ICONS.mail}</a>
            </div>
            <span class="mono" style="font-size:0.7rem;color:var(--ink-muted)">EST. 2024 · BENGALURU</span>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 AEGIS CYBER SECURITY CLUB</span>
          <span>DECRYPT . DECODE . DECIPHER</span>
          <span>BRUT. × ACID EDITION</span>
        </div>
      </footer>
    `;
  }

  window.initAccordions = function () {
    document.querySelectorAll(".acc-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".acc-item");
        const isOpen = item.classList.contains("open");
        const parent = item.closest(".accordion");
        if (parent && parent.dataset.single !== "false") {
          parent.querySelectorAll(".acc-item").forEach((el) => {
            el.classList.remove("open");
            const ic = el.querySelector(".acc-icon");
            if (ic) ic.textContent = "+";
          });
        }
        if (!isOpen) {
          item.classList.add("open");
          const ic = item.querySelector(".acc-icon");
          if (ic) ic.textContent = "−";
        } else {
          item.classList.remove("open");
          const ic = item.querySelector(".acc-icon");
          if (ic) ic.textContent = "+";
        }
      });
    });
  };

  function initScrollBar() {
    window.addEventListener("scroll", () => {
      const bar = document.getElementById("scroll-progress");
      if (!bar) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      bar.style.width = `${pct}%`;
    }, { passive: true });
  }

  /* Shared command engine used by BOTH the hero shutter shell and the global page drawer */
  window.createAegisShellRunner = function (outputEl, onClose) {
    const D = window.AEGIS_DATA || {};
    const routes = {
      home: "index.html",
      about: "about.html",
      events: "events.html",
      members: "members.html",
      team: "members.html",
      wins: "achievements.html",
      achievements: "achievements.html",
      gallery: "gallery.html",
      glitchcraft: "glitchcraft.html",
      sandbox: "sandbox.html",
      contact: "contact.html"
    };

    function print(text, cls = "") {
      const div = document.createElement("div");
      if (cls) div.className = cls;
      div.textContent = text;
      outputEl.appendChild(div);
      outputEl.scrollTop = outputEl.scrollHeight;
    }

    function commandsMap() {
      return {
        help: () => `Commands:\n  whoami          → club identity\n  mission         → read mission.md\n  ls              → list all pages\n  cd <page>       → navigate (e.g. cd gallery)\n  events          → 06 flagship events\n  wins            → hall of fame podiums\n  contact         → email, phone & address\n  cat flag.txt    → capture the sample flag\n  theme [name]    → cycle or set (light/acid/uv/lilac/plum)\n  clear / exit    → clear or close shell`,
        whoami: () => `${(D.about && D.about.whoWeAre ? D.about.whoWeAre.join("\n") : "AEGIS Cyber Security Club")}\nBengaluru · est. 2024`,
        mission: () => (D.about && D.about.mission ? D.about.mission.join("\n\n") : "Execution first."),
        ls: () => `home/         about/        events/\nmembers/      wins/         gallery/\nglitchcraft/  sandbox/      contact/`,
        events: () => (D.events || []).map((e) => `${e.num}  ${e.title}  [${e.date}]`).join("\n"),
        wins: () => (D.achievements || []).slice(0, 5).map((w) => `${w.num}  ${w.title} — ${w.result}`).join("\n"),
        contact: () => D.club ? `Email: ${D.club.email}\nPhone: ${D.club.phonePrimary}\nCampus: ${D.club.address}` : "",
        "cat flag.txt": () => `AEGIS{decrypt_decode_decipher}\nFlag captured. Check 'cd events' for real CTFs.`,
        theme: () => {
          window.toggleAegisTheme();
          const cur = getPalette(getSavedTheme());
          return `Palette switched → ${cur.label}.`;
        },
        "theme list": () => PALETTES.map((p) => `  ${p.id.padEnd(10)} → ${p.label}`).join("\n")
      };
    }

    function exec(raw) {
      const clean = String(raw || "").trim();
      const cmd = clean.toLowerCase();
      if (!cmd) return;
      print(`aegis@club:~$ ${clean}`, "cmd-line");

      if (cmd === "clear") {
        outputEl.innerHTML = "";
        print("Cleared. Type 'help' for commands.", "cmd-muted");
        return;
      }
      if (cmd === "exit" || cmd === "close" || cmd === "quit") {
        if (onClose) onClose();
        return;
      }
      if (cmd.startsWith("cd ")) {
        const target = cmd.slice(3).replace(/\/$/, "").trim();
        if (routes[target]) {
          print(`navigating → ${routes[target]} ...`, "cmd-muted");
          setTimeout(() => { location.href = routes[target]; }, 320);
        } else {
          print(`no such directory: ${target}. Try 'ls'.`, "cmd-alert");
        }
        return;
      }
      if (cmd.startsWith("theme ") && cmd !== "theme list") {
        const name = cmd.slice(6).trim();
        if (window.setAegisTheme(name)) {
          print(`Palette set → ${getPalette(getSavedTheme()).label}.`);
        } else {
          print(`Unknown palette: ${name}. Try: light, acid, uv, lilac, plum.`, "cmd-alert");
        }
        return;
      }
      const cmds = commandsMap();
      if (cmds[cmd]) {
        print(cmds[cmd]());
      } else {
        print(`command not found: ${cmd}. Try 'help'.`, "cmd-alert");
      }
    }

    return { print, exec };
  };

  function mountGlobalShell() {
    // On index.html, reuse the hero shutter terminal via shortcut instead of showing a duplicate FAB
    if (document.getElementById("hero-shell")) {
      document.addEventListener("keydown", (e) => {
        const tag = (e.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select") return;
        const isToggleKey = e.key === "`" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k");
        if (isToggleKey && typeof window.toggleHeroShell === "function") {
          e.preventDefault();
          window.toggleHeroShell();
        }
      });
      return;
    }

    const fab = document.createElement("button");
    fab.type = "button";
    fab.className = "global-shell-fab";
    fab.id = "global-shell-fab";
    fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-controls", "global-shell-drawer");
    fab.title = "Open AEGIS Shell (shortcut: ` or Ctrl+K)";
    fab.innerHTML = `<span>&gt;_ SHELL</span><span class="cursor-block" aria-hidden="true"></span>`;

    const backdrop = document.createElement("div");
    backdrop.className = "global-shell-backdrop";
    backdrop.id = "global-shell-backdrop";
    backdrop.innerHTML = `
      <div class="global-shell-drawer" id="global-shell-drawer" role="dialog" aria-modal="true" aria-label="AEGIS interactive terminal">
        <div class="hero-shell-head">
          <span>AEGIS SHELL v3.0 // ${(currentPage().replace(".html", "") || "home").toUpperCase()}</span>
          <button type="button" class="hero-shell-close" id="g-shell-close">[×] CLOSE</button>
        </div>
        <div class="hero-shell-output" id="g-shell-out"></div>
        <div class="hero-shell-chips">
          <button type="button" class="term-chip" data-gcmd="help">help</button>
          <button type="button" class="term-chip" data-gcmd="ls">ls</button>
          <button type="button" class="term-chip" data-gcmd="whoami">whoami</button>
          <button type="button" class="term-chip" data-gcmd="events">events</button>
          <button type="button" class="term-chip" data-gcmd="wins">wins</button>
          <button type="button" class="term-chip" data-gcmd="cat flag.txt">flag</button>
          <button type="button" class="term-chip" data-gcmd="theme">theme</button>
          <button type="button" class="term-chip" data-gcmd="exit">exit</button>
        </div>
        <form class="hero-shell-input-row" id="g-shell-form">
          <span class="prompt">aegis@club:~$</span>
          <input type="text" id="g-shell-input" autocomplete="off" spellcheck="false" placeholder="type 'help' or 'cd events'..." aria-label="Global terminal command input" />
        </form>
      </div>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(backdrop);

    const out = document.getElementById("g-shell-out");
    const form = document.getElementById("g-shell-form");
    const input = document.getElementById("g-shell-input");
    const closeBtn = document.getElementById("g-shell-close");

    let open = false;
    let booted = false;

    const closeShell = () => {
      if (!open) return;
      open = false;
      backdrop.classList.remove("open");
      fab.setAttribute("aria-expanded", "false");
      input.blur();
    };

    const runner = window.createAegisShellRunner(out, closeShell);

    const openShell = () => {
      if (open) return;
      open = true;
      backdrop.classList.add("open");
      fab.setAttribute("aria-expanded", "true");
      if (!booted) {
        booted = true;
        runner.print("[OK] aegis shell v3.0 mounted on " + currentPage(), "cmd-muted");
        runner.print("[OK] DECRYPT . DECODE . DECIPHER", "cmd-line");
      }
      setTimeout(() => input.focus(), 80);
    };

    const toggleShell = () => (open ? closeShell() : openShell());
    window.openGlobalShell = openShell;

    fab.addEventListener("click", openShell);
    closeBtn.addEventListener("click", closeShell);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeShell();
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      runner.exec(input.value);
      input.value = "";
    });
    backdrop.querySelectorAll("[data-gcmd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        runner.exec(btn.dataset.gcmd);
        if (open) input.focus();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (open && e.key === "Escape") {
        closeShell();
        return;
      }
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key === "`" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        toggleShell();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "t" || e.key === "T") {
      window.toggleAegisTheme();
    }
  });

  // Prevent ghost-dragging of images, links, and UI text across every page
  document.addEventListener("dragstart", (e) => {
    const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
    if (tag !== "input" && tag !== "textarea") {
      e.preventDefault();
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    ensureFavicon();
    renderHeader();
    renderFooter();
    window.initAccordions();
    initScrollBar();
    mountGlobalShell();
  });
})();
