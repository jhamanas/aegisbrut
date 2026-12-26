/* AEGIS · Shared Interactive Runtime
   Matches aegisclub-staging navigation, socials, and real contact details
*/

(function () {
  const THEME_KEY = "aegis_brutal_theme";

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY) || "light";
    } catch {
      return "light";
    }
  }

  function applyTheme(theme) {
    const valid = theme === "acid" ? "acid" : "light";
    document.documentElement.setAttribute("data-theme", valid);
    try {
      localStorage.setItem(THEME_KEY, valid);
    } catch {}
    document.querySelectorAll("[data-mode-label]").forEach((el) => {
      el.textContent = valid === "acid" ? "BRUT. LIGHT" : "ACID DARK";
    });
  }

  applyTheme(getSavedTheme());

  window.toggleAegisTheme = function () {
    const cur = document.documentElement.getAttribute("data-theme") === "acid" ? "acid" : "light";
    const next = cur === "acid" ? "light" : "acid";
    applyTheme(next);
    window.showToast(next === "acid" ? "MODE → ACID DARK ENABLED" : "MODE → BRUT. LIGHT ENABLED");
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
    </svg>`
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
        <div class="nav-cell nav-meta">DEPT. OF CSE (CYBER SECURITY)<br>DSCE · BENGALURU · EST. 2024</div>
        <a href="about.html" class="nav-cell nav-link ${isActive("about.html")}">ABOUT</a>
        <a href="events.html" class="nav-cell nav-link ${isActive("events.html")}">EVENTS</a>
        <a href="members.html" class="nav-cell nav-link ${isActive("members.html")}">MEMBERS</a>
        <a href="achievements.html" class="nav-cell nav-link ${isActive("achievements.html")}">WINS</a>
        <a href="gallery.html" class="nav-cell nav-link ${isActive("gallery.html")}">GALLERY</a>
        <button type="button" class="nav-cell nav-mode-btn" onclick="window.toggleAegisTheme()" title="Toggle Light/Acid Dark (shortcut: T)">
          <span class="mode-swatch"></span>
          <span data-mode-label>ACID DARK</span>
        </button>
        <a href="contact.html" class="nav-cell nav-cta ${isActive("contact.html")}">
          <span>CONTACT</span>
          <span>↗</span>
        </a>
        <button type="button" class="nav-burger" id="nav-burger" aria-expanded="false" aria-controls="mobile-drawer">MENU [+]</button>
      </header>
      <nav class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation">
        <a href="index.html" class="${isActive("index.html")}"><span>00 HOME</span><span>↗</span></a>
        <a href="about.html" class="${isActive("about.html")}"><span>01 ABOUT US</span><span>↗</span></a>
        <a href="events.html" class="${isActive("events.html")}"><span>02 EVENTS</span><span>↗</span></a>
        <a href="members.html" class="${isActive("members.html")}"><span>03 MEMBERS</span><span>↗</span></a>
        <a href="achievements.html" class="${isActive("achievements.html")}"><span>04 ACHIEVEMENTS</span><span>↗</span></a>
        <a href="gallery.html" class="${isActive("gallery.html")}"><span>05 GALLERY</span><span>↗</span></a>
        <a href="glitchcraft.html" class="${isActive("glitchcraft.html")}"><span>06 GLITCHCRAFT 2.0</span><span>↗</span></a>
        <a href="contact.html" class="${isActive("contact.html")}"><span>07 CONTACT AEGIS</span><span>↗</span></a>
        <button type="button" onclick="window.toggleAegisTheme()">
          <span>SWITCH MODE</span><span data-mode-label>ACID DARK</span>
        </button>
      </nav>
    `;

    applyTheme(getSavedTheme());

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
              <a href="mailto:aegis-cscyber@dayanandsagar.edu" style="text-decoration:underline;">aegis-cscyber@dayanandsagar.edu</a>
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
              <a href="https://www.linkedin.com/company/aegis-cs-cyber-dsce/" target="_blank" rel="noopener" title="AEGIS LinkedIn">LI.</a>
              <a href="https://www.instagram.com/dsce_cscy" target="_blank" rel="noopener" title="Instagram @dsce_cscy">IG.</a>
              <a href="https://maps.app.goo.gl/gaDFj5JwREW7jxNL7" target="_blank" rel="noopener" title="Campus Map">MAP</a>
              <a href="mailto:aegis-cscyber@dayanandsagar.edu" title="Email">MAIL</a>
            </div>
            <span class="mono" style="font-size:0.7rem;color:var(--ink-muted)">TIP: PRESS <kbd style="border:1px solid var(--line);padding:1px 4px">T</kbd> TO FLIP THEME</span>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 AEGIS CYBER SECURITY CLUB · DSCE</span>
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

  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "t" || e.key === "T") {
      window.toggleAegisTheme();
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    ensureFavicon();
    renderHeader();
    renderFooter();
    window.initAccordions();
    initScrollBar();
  });
})();
