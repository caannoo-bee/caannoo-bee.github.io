/* =========================================================================
   cano66 — Site çekirdeği (Vanilla JS, bağımlılık yok)
   Dil, ortak üst/alt bölüm, oyun kartları, oyun ve politika sayfaları,
   sinematik karşılama, kaydırma animasyonları ve görsel büyütücü.
   ========================================================================= */
(function () {
  "use strict";

  const SITE = window.CANO66_SITE || {};
  const DICT = window.CANO66_I18N || { tr: {}, en: {} };
  const GAMES = (window.CANO66_GAMES || []).slice();
  const LANGS = ["tr", "en"];
  const PAGE = document.body.dataset.page || "";
  // 404 sayfası alt dizinlerde açılabildiği için kök yolu orada ayrıca verilir.
  const ROOT = window.CANO66_ROOT || "";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------ Yardımcılar */
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = (p) => ROOT + p;

  let lang = pickLang();
  function pickLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    try { const s = localStorage.getItem("cano66.lang"); if (LANGS.includes(s)) return s; } catch (e) { /* gizli mod */ }
    const nav = (navigator.languages || [navigator.language || ""]).join(",").toLowerCase();
    if (/(^|,)tr/.test(nav)) return "tr";
    return LANGS.includes(SITE.defaultLang) ? SITE.defaultLang : "en";
  }
  function t(key, vars) {
    let s = (DICT[lang] && DICT[lang][key]) || (DICT.en && DICT.en[key]) || key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  // { tr, en } nesnesinden geçerli dili seçer; düz değer gelirse aynen döner.
  function L(v) {
    if (v == null) return "";
    if (typeof v === "object" && !Array.isArray(v)) return v[lang] != null ? v[lang] : (v.en != null ? v.en : v.tr);
    return v;
  }
  // **kalın** ve [metin](https://...) destekli güvenli satır içi biçim.
  function md(s) {
    let h = esc(s);
    // Önce düz e-posta adresleri, sonra kalın yazı, en son [metin](adres) bağlantıları.
    h = h.replace(/(^|[\s(:;,])([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g, '$1<a href="mailto:$2">$2</a>');
    h = h.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    h = h.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return h;
  }
  const gameById = (id) => GAMES.find((g) => g.id === id);
  const playUrl = (g) => (g.links && g.links.googlePlay) || (g.package ? "https://play.google.com/store/apps/details?id=" + encodeURIComponent(g.package) : "");
  const gameUrl = (g) => url("game.html?id=" + encodeURIComponent(g.id));
  const policyUrl = (g) => url("policy.html?game=" + encodeURIComponent(g.id));
  const gameEmail = (g) => (g && g.contactEmail) || SITE.email || "";
  const coverOf = (g) => L(g.media && g.media.cover) || "";
  const shotsOf = (g) => { const s = g.media && g.media.screenshots; return Array.isArray(s) ? s : (L(s) || []); };
  const heroImageOf = (g) => coverOf(g) || shotsOf(g)[0] || "";
  const langName = (c) => { try { return new Intl.DisplayNames([lang], { type: "language" }).of(c); } catch (e) { return c.toUpperCase(); } };
  const fmtDate = (d) => { if (!d) return ""; const x = new Date(d + "T12:00:00"); return isNaN(x) ? d : x.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-US", { year: "numeric", month: "long", day: "numeric" }); };

  /* ------------------------------------------------------------------ İkonlar */
  const ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.6 2.3c-.3.3-.4.7-.4 1.2v17c0 .5.1.9.4 1.2l9.5-9.7-9.5-9.7zm10.4 10.6 2.9 3-11.3 6.4 8.4-9.4zm0-1.8L6.6 1.7l11.3 6.4-2.9 3zm3.9-2.2 3.1 1.8c.9.5.9 1.4 0 1.9l-3.1 1.8-3.1-3.2 3.1-2.3z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M8.5 12.5l2.3 2.3 4.7-5"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 4v5h-5"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>'
  };
  // Özgün cano66 logosu: altıgen çerçeve + "c" yayı + oynat üçgeni.
  function logoSVG(id) {
    const g = "lg" + (id || "");
    return '<svg viewBox="0 0 64 64" role="img" aria-label="cano66"><defs>' +
      '<linearGradient id="' + g + '" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#19D3FF"/><stop offset=".5" stop-color="#2E9BFF"/><stop offset="1" stop-color="#B26BFF"/></linearGradient>' +
      '<radialGradient id="' + g + 'b" cx="32" cy="26" r="34" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#22223A"/><stop offset="1" stop-color="#0B0B14"/></radialGradient></defs>' +
      '<path d="M32 3.5 56.7 17.8v28.4L32 60.5 7.3 46.2V17.8z" fill="url(#' + g + 'b)" stroke="url(#' + g + ')" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M43.2 22.4A15 15 0 1 0 43.2 41.6" fill="none" stroke="url(#' + g + ')" stroke-width="5.2" stroke-linecap="round"/>' +
      '<path d="M28.6 25.3v13.4c0 .9 1 1.4 1.7.9l9.4-6.7c.6-.4.6-1.3 0-1.8l-9.4-6.7c-.7-.5-1.7 0-1.7.9z" fill="#fff"/>' +
      '<circle cx="47.6" cy="32" r="2.6" fill="#19D3FF"/></svg>';
  }

  /* -------------------------------------------------------- Ortak bölümler */
  function renderHeader() {
    const el = $("#site-header");
    if (!el) return;
    const items = [["index.html", "home", "nav.home"], ["games.html", "games", "nav.games"], ["about.html", "about", "nav.about"], ["contact.html", "contact", "nav.contact"], ["privacy.html", "privacy", "nav.privacy"]];
    const active = { game: "games", policy: "privacy" }[PAGE] || PAGE;
    el.className = "site-header" + (PAGE === "home" ? "" : " solid");
    el.innerHTML =
      '<div class="container">' +
      '<a class="brand" href="' + url("index.html") + '" aria-label="cano66">' + logoSVG("h") + '<span class="wordmark">cano<b>66</b></span></a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="' + esc(t("nav.menu")) + '"><span></span></button>' +
      '<nav class="nav" id="site-nav" aria-label="Ana menü">' +
      items.map(([h, k, key]) => '<a href="' + url(h) + '"' + (active === k ? ' aria-current="page"' : "") + ">" + esc(t(key)) + "</a>").join("") +
      '<div class="lang-toggle" role="group" aria-label="' + esc(t("nav.lang")) + '">' +
      LANGS.map((c) => '<button type="button" data-lang="' + c + '" aria-pressed="' + (c === lang) + '" lang="' + c + '">' + c.toUpperCase() + "</button>").join("") +
      "</div></nav></div>";

    const btn = $(".menu-btn", el);
    btn.addEventListener("click", () => {
      const open = document.documentElement.classList.toggle("nav-open");
      btn.setAttribute("aria-expanded", open);
    });
    $$("#site-nav a", el).forEach((a) => a.addEventListener("click", () => document.documentElement.classList.remove("nav-open")));
    $$(".lang-toggle button", el).forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { document.documentElement.classList.remove("nav-open"); btn.setAttribute("aria-expanded", "false"); } });

    const onScroll = () => el.classList.toggle("scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function renderFooter() {
    const el = $("#site-footer");
    if (!el) return;
    const year = new Date().getFullYear();
    const since = SITE.foundedYear && SITE.foundedYear < year ? SITE.foundedYear + "–" + year : year;
    const gameLinks = GAMES.slice(0, 6).map((g) => '<li><a href="' + gameUrl(g) + '">' + esc(L(g.title)) + "</a></li>").join("");
    const social = Object.entries(SITE.social || {}).filter(([, v]) => v).map(([k, v]) => '<li><a href="' + esc(v) + '" target="_blank" rel="noopener me">' + esc({ youtube: "YouTube", tiktok: "TikTok", instagram: "Instagram", threads: "Threads", x: "X" }[k] || k) + "</a></li>").join("");
    el.className = "site-footer";
    el.innerHTML =
      '<div class="container"><div class="footer-grid">' +
      '<div class="footer-about"><a class="brand" href="' + url("index.html") + '">' + logoSVG("f") + '<span class="wordmark">cano<b>66</b></span></a><p>' + esc(t("footer.about")) + "</p></div>" +
      "<div><h4>" + esc(t("footer.games")) + "</h4><ul>" + gameLinks + '<li><a href="' + url("games.html") + '">' + esc(t("footer.allGames")) + " →</a></li></ul></div>" +
      "<div><h4>" + esc(t("footer.studio")) + "</h4><ul>" +
      '<li><a href="' + url("games.html") + '">' + esc(t("nav.games")) + "</a></li>" +
      '<li><a href="' + url("about.html") + '">' + esc(t("nav.about")) + "</a></li>" +
      '<li><a href="' + url("contact.html") + '">' + esc(t("nav.contact")) + "</a></li>" + social + "</ul></div>" +
      "<div><h4>" + esc(t("footer.legal")) + "</h4><ul>" +
      '<li><a href="' + url("privacy.html") + '">' + esc(t("footer.privacy")) + "</a></li>" +
      '<li><a href="' + url("app-ads.txt") + '">' + esc(t("footer.appads")) + "</a></li>" +
      '<li><a href="' + url("sitemap.xml") + '">' + esc(t("footer.sitemap")) + "</a></li></ul></div>" +
      "</div>" +
      '<div class="footer-bottom"><span>© ' + since + " cano66. " + esc(t("footer.rights")) + "</span><span>" + esc(t("footer.made")) + "</span></div></div>";
  }

  // data-i18n / data-i18n-attr ile işaretli statik metinleri doldurur.
  function applyStatic() {
    document.documentElement.lang = lang;
    const tk = document.body.dataset.title;
    if (tk) document.title = PAGE === "home" ? "cano66 — " + t(tk) : t(tk) + " | cano66";
    $$("[data-i18n]").forEach((n) => { n.textContent = t(n.dataset.i18n); });
    $$("[data-i18n-html]").forEach((n) => { n.innerHTML = md(t(n.dataset.i18nHtml)); });
    $$("[data-i18n-attr]").forEach((n) => {
      n.dataset.i18nAttr.split(";").forEach((pair) => { const [attr, key] = pair.split(":"); if (attr && key) n.setAttribute(attr.trim(), t(key.trim())); });
    });
  }

  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem("cano66.lang", lang); } catch (e) { /* yok say */ }
    renderAll();
  }

  /* -------------------------------------------------------------- Kartlar */
  function statusChip(g, extra) {
    return '<span class="chip ' + esc(g.status) + (extra ? " " + extra : "") + '">' + esc(t("status." + g.status)) + "</span>";
  }
  function mediaFrame(src, alt, opts) {
    opts = opts || {};
    const g = opts.game;
    if (!src) {
      return '<div class="media-frame">' + (opts.chip || "") + '<div class="ph"' + (g ? ' style="--accent:' + esc(g.accent) + '"' : "") + ">" +
        (g && g.media && g.media.icon ? '<img src="' + esc(url(g.media.icon)) + '" alt="" loading="lazy" decoding="async">' : "") + "</div></div>";
    }
    return '<div class="media-frame"' + (opts.ratio ? ' style="aspect-ratio:' + opts.ratio + '"' : "") + ">" + (opts.chip || "") +
      '<div class="blur" style="background-image:url(\'' + esc(url(src)) + '\')" aria-hidden="true"></div>' +
      '<img src="' + esc(url(src)) + '" alt="' + esc(alt) + '"' + (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async"></div>';
  }
  function playButton(g, small) {
    const cls = "btn " + (small ? "btn-sm " : "") + (g.status === "live" ? "btn-primary" : "btn-ghost");
    if (g.status === "live" && playUrl(g)) {
      return '<a class="' + cls + '" href="' + esc(playUrl(g)) + '" target="_blank" rel="noopener">' + ICON.play + esc(small ? t("card.play") : t("game.getPlay")) + "</a>";
    }
    return '<span class="' + cls + '" aria-disabled="true">' + ICON.play + esc(small ? t("card.soon") : t("game.playSoon")) + "</span>";
  }
  function cardHTML(g, i) {
    const title = L(g.title);
    return '<article class="game-card reveal" style="--accent:' + esc(g.accent || "#2E9BFF") + ";--i:" + (i % 6) + '">' +
      mediaFrame(heroImageOf(g), title, { game: g, chip: statusChip(g) }) +
      '<div class="card-body"><div class="card-top"><div class="card-icon">' +
      (g.media && g.media.icon ? '<img src="' + esc(url(g.media.icon)) + '" alt="" loading="lazy" decoding="async">' : "") +
      '</div><div><h3 class="card-title"><a href="' + gameUrl(g) + '">' + esc(title) + '</a></h3><p class="card-sub">' + esc(L(g.tagline)) + "</p></div></div>" +
      '<p class="card-desc">' + esc(L(g.short)) + "</p>" +
      '<div class="tags">' + (L(g.genres) || []).map((x) => '<span class="tag">' + esc(x) + "</span>").join("") + "</div>" +
      '<div class="card-actions"><a class="btn btn-sm btn-primary" href="' + gameUrl(g) + '">' + esc(t("card.details")) + ICON.arrow + "</a>" +
      playButton(g, true) +
      '<a class="btn btn-sm btn-ghost" href="' + policyUrl(g) + '">' + ICON.shield + esc(t("card.privacy")) + "</a></div></div></article>";
  }

  /* ------------------------------------------------------------ Ana sayfa */
  function renderHome() {
    const grid = $("#featured-grid");
    if (grid) {
      const list = GAMES.filter((g) => g.featured);
      grid.innerHTML = (list.length ? list : GAMES).slice(0, 6).map(cardHTML).join("");
    }
    const langs = new Set(); GAMES.forEach((g) => (g.languages || []).forEach((c) => langs.add(c)));
    const stats = $("#hero-stats");
    if (stats) {
      stats.innerHTML =
        '<span class="stat-pill"><b>' + GAMES.length + "</b> " + esc(t("hero.statGames")) + "</span>" +
        '<span class="stat-pill"><b>' + langs.size + "</b> " + esc(t("hero.statLangs")) + "</span>" +
        '<span class="stat-pill"><b>' + ICON.play.replace('aria-hidden="true"', 'aria-hidden="true" style="width:14px;height:14px;display:inline;vertical-align:-1px"') + "</b> " + esc(t("hero.statPlatform")) + "</span>";
    }
    startHeroBackdrop();
  }

  let backdropTimer = null;
  function startHeroBackdrop() {
    const bd = $(".hero-backdrop");
    if (!bd || backdropTimer) return;
    const imgs = GAMES.filter((g) => g.featured).map(heroImageOf).filter(Boolean);
    if (!imgs.length) return;
    let i = 0;
    const show = () => {
      const src = url(imgs[i % imgs.length]);
      const im = new Image();
      im.onload = () => { bd.classList.remove("on"); setTimeout(() => { bd.style.backgroundImage = "url('" + src + "')"; bd.classList.add("on"); }, bd.style.backgroundImage ? 700 : 0); };
      im.src = src; i++;
    };
    show();
    if (!reduceMotion && imgs.length > 1) backdropTimer = setInterval(show, 7000);
  }

  // Sinematik yıldız alanı + bağlantı ağı (performans dostu, sekme gizliyken durur).
  function heroCanvas() {
    const c = $("#hero-canvas");
    if (!c || !c.getContext) return;
    const ctx = c.getContext("2d");
    let w, h, dpr, pts = [], raf = 0, mouse = { x: -9999, y: -9999 }, running = true;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(140, (w * h) / 9000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, z: Math.random() * .8 + .2,
        vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, hue: Math.random() < .5 ? 195 : 265
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!reduceMotion) { p.x += p.vx * p.z; p.y += p.vy * p.z; }
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10; if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, md2 = dx * dx + dy * dy;
        const near = md2 < 26000 ? 1 - md2 / 26000 : 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z * 1.6 + near * 1.8, 0, Math.PI * 2);
        ctx.fillStyle = "hsla(" + p.hue + ",100%," + (65 + near * 20) + "%," + (.35 + p.z * .5) + ")";
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], ex = p.x - q.x, ey = p.y - q.y, d2 = ex * ex + ey * ey;
          if (d2 < 11000) {
            ctx.strokeStyle = "hsla(" + ((p.hue + q.hue) / 2) + ",100%,70%," + ((1 - d2 / 11000) * .16 + near * .2) + ")";
            ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      if (running && !reduceMotion) raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener("resize", () => { cancelAnimationFrame(raf); resize(); draw(); }, { passive: true });
    c.parentElement.addEventListener("pointermove", (e) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
    c.parentElement.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    document.addEventListener("visibilitychange", () => { running = !document.hidden; cancelAnimationFrame(raf); if (running) draw(); });
    // Karşılama alanı ekrandan çıkınca çizimi durdur.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((en) => { running = en[0].isIntersecting && !document.hidden; cancelAnimationFrame(raf); if (running) draw(); }).observe(c);
    }
  }

  /* ---------------------------------------------------------------- Katalog */
  const catalog = { q: "", genre: "all", status: "all", shown: 24, step: 24 };
  function renderCatalog() {
    const host = $("#catalog");
    if (!host) return;
    const params = new URLSearchParams(location.search);
    if (params.get("q") && !catalog.q) catalog.q = params.get("q");
    const statuses = ["live", "review", "testing", "development"].filter((s) => GAMES.some((g) => g.status === s));
    host.innerHTML =
      '<div class="catalog-tools"><label class="search"><span class="sr-only">' + esc(t("games.searchLabel")) + "</span>" + ICON.search +
      '<input type="search" id="game-search" autocomplete="off" placeholder="' + esc(t("games.search")) + '" value="' + esc(catalog.q) + '"></label>' +
      '<div class="filters" role="group" aria-label="Filter">' +
      ['<button class="filter-btn" type="button" data-status="all" aria-pressed="' + (catalog.status === "all") + '">' + esc(t("games.filter.all")) + "</button>"]
        .concat(statuses.map((s) => '<button class="filter-btn" type="button" data-status="' + s + '" aria-pressed="' + (catalog.status === s) + '">' + esc(t("status." + s)) + "</button>")).join("") +
      '</div><span class="result-count" id="result-count" aria-live="polite"></span></div>' +
      '<div class="games-grid" id="catalog-grid"></div><div class="load-more" id="load-more"></div>';
    const input = $("#game-search");
    let deb;
    input.addEventListener("input", () => { clearTimeout(deb); deb = setTimeout(() => { catalog.q = input.value.trim(); catalog.shown = catalog.step; drawCatalog(); }, 120); });
    $$(".filter-btn", host).forEach((b) => b.addEventListener("click", () => {
      catalog.status = b.dataset.status; catalog.shown = catalog.step;
      $$(".filter-btn", host).forEach((x) => x.setAttribute("aria-pressed", x === b)); drawCatalog();
    }));
    drawCatalog();
  }
  function norm(s) { return String(s || "").toLocaleLowerCase(lang === "tr" ? "tr-TR" : "en-US").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i"); }
  function drawCatalog() {
    const q = norm(catalog.q);
    const list = GAMES.filter((g) => {
      if (catalog.status !== "all" && g.status !== catalog.status) return false;
      if (!q) return true;
      const hay = norm([g.title.tr, g.title.en, L(g.tagline), L(g.short), (g.genres && g.genres.tr || []).join(" "), (g.genres && g.genres.en || []).join(" "), g.package].join(" "));
      return q.split(/\s+/).every((w) => hay.includes(w));
    });
    const grid = $("#catalog-grid");
    $("#result-count").textContent = t("games.count", { n: list.length });
    grid.innerHTML = list.length ? list.slice(0, catalog.shown).map(cardHTML).join("") : '<div class="empty-state" style="grid-column:1/-1">' + esc(t("games.empty")) + "</div>";
    const more = $("#load-more");
    more.innerHTML = list.length > catalog.shown ? '<button class="btn" type="button">' + esc(t("games.more")) + "</button>" : "";
    if (more.firstChild) more.firstChild.addEventListener("click", () => { catalog.shown += catalog.step; drawCatalog(); });
    observeReveal(grid);
    tiltCards(grid);
  }

  /* ------------------------------------------------------------ Oyun sayfası */
  function renderGame() {
    const host = $("#game");
    if (!host) return;
    const id = new URLSearchParams(location.search).get("id");
    const g = gameById(id);
    if (!g) { notFound(host, t("game.notFound"), t("game.notFoundText")); return; }
    const title = L(g.title);
    document.title = title + " — " + L(g.tagline) + " | cano66";
    setMeta("description", L(g.short));
    setMeta("og:title", title + " | cano66", true);
    setMeta("og:description", L(g.short), true);
    if (heroImageOf(g)) setMeta("og:image", SITE.url + heroImageOf(g), true);
    setCanonical("game.html?id=" + encodeURIComponent(g.id));

    const shots = shotsOf(g);
    const portrait = g.media && g.media.orientation === "portrait";
    const langs = (g.languages || []).map(langName).join(", ");
    const meta = [
      ["game.status", t("status." + g.status)],
      ["game.platform", (g.platforms || ["Android"]).join(", ")],
      ["game.genre", (L(g.genres) || []).join(", ")],
      ["game.languages", langs],
      ["game.rating", g.ageRating],
      ["game.price", t("game.free")]
    ].filter(([, v]) => v);
    const heroImg = heroImageOf(g);

    host.innerHTML =
      '<section class="game-hero" style="--accent:' + esc(g.accent) + '">' +
      (heroImg ? '<div class="bg" style="background-image:url(\'' + esc(url(heroImg)) + '\')" aria-hidden="true"></div>' : "") +
      '<div class="container"><nav class="breadcrumb" aria-label="breadcrumb"><a href="' + url("index.html") + '">' + esc(t("nav.home")) + '</a><span aria-hidden="true">/</span><a href="' + url("games.html") + '">' + esc(t("nav.games")) + '</a><span aria-hidden="true">/</span><span>' + esc(title) + "</span></nav>" +
      '<div class="game-head"><div class="fade-up"><div class="game-id"><div class="card-icon">' + (g.media && g.media.icon ? '<img src="' + esc(url(g.media.icon)) + '" alt="' + esc(title) + '">' : "") + "</div>" +
      "<div><h1>" + esc(title) + '</h1><p class="card-sub">' + esc(L(g.tagline)) + " · cano66</p></div></div>" +
      statusChip(g) +
      '<p class="game-lead" style="margin-top:18px">' + esc(L(g.short)) + "</p>" +
      '<div class="btn-row" style="margin-top:24px">' + playButton(g, false) +
      '<a class="btn" href="' + policyUrl(g) + '">' + ICON.shield + esc(t("game.privacy")) + "</a></div></div>" +
      '<div class="game-cover fade-up d2">' + mediaFrame(heroImg, title, { game: g, eager: true, ratio: coverOf(g) ? "1024 / 500" : (portrait ? "4 / 5" : "16 / 9") }) + "</div></div></div></section>" +

      '<section class="section" style="padding-top:30px"><div class="container content-grid"><div>' +
      '<div class="panel reveal"><h2>' + esc(t("game.about")) + '</h2><div class="prose">' + (L(g.description) || []).map((p) => "<p>" + md(p) + "</p>").join("") + "</div></div>" +
      ((L(g.features) || []).length ? '<div class="panel reveal"><h2>' + esc(t("game.features")) + '</h2><ul class="feature-list">' + L(g.features).map((f) => "<li>" + md(f) + "</li>").join("") + "</ul></div>" : "") +
      (shots.length ? '<div class="panel reveal"><h2>' + esc(t("game.screens")) + '</h2><div class="gallery ' + (portrait ? "portrait" : "landscape") + '">' +
        shots.map((s, i) => '<button class="shot" type="button" data-shot="' + i + '" aria-label="' + esc(t("game.shotAlt", { game: title, n: i + 1 })) + '">' + mediaFrame(s, t("game.shotAlt", { game: title, n: i + 1 })) + "</button>").join("") + "</div></div>" : "") +
      "</div>" +
      '<aside class="aside-sticky"><div class="panel reveal"><h2>' + esc(t("game.info")) + '</h2><dl class="meta-grid" style="grid-template-columns:1fr;margin:0">' +
      meta.map(([k, v]) => '<div class="meta"><dt>' + esc(t(k)) + "</dt><dd>" + esc(v) + "</dd></div>").join("") +
      (g.package ? '<div class="meta"><dt>' + esc(t("game.package")) + '</dt><dd style="font-family:var(--mono);font-size:.9rem">' + esc(g.package) + "</dd></div>" : "") +
      '</dl></div><div class="panel reveal"><h2>' + esc(t("game.links")) + '</h2><div class="aside-links">' + playButton(g, false) +
      '<a class="btn" href="' + policyUrl(g) + '">' + ICON.shield + esc(t("game.privacy")) + "</a>" +
      (gameEmail(g) ? '<a class="btn" href="mailto:' + esc(gameEmail(g)) + "?subject=" + encodeURIComponent(title + " — " + t("contact.support.subject")) + '">' + ICON.mail + esc(t("game.support")) + "</a>" : "") +
      '<a class="btn btn-ghost" href="' + url("games.html") + '">' + ICON.back + esc(t("game.back")) + "</a></div></div></aside></div></section>";

    $$(".shot", host).forEach((b) => b.addEventListener("click", () => openLightbox(shots, +b.dataset.shot, title)));
    observeReveal(host);
  }

  /* -------------------------------------------------------- Politika sayfası */
  function renderPolicy() {
    const host = $("#policy");
    if (!host) return;
    const id = new URLSearchParams(location.search).get("game");
    const g = gameById(id);
    if (!g) { notFound(host, t("policy.notFound"), t("game.notFoundText")); return; }
    const title = L(g.title);
    const p = g.privacy || {};
    document.title = t("policy.title") + " — " + title + " | cano66";
    setMeta("description", t("policy.title") + " — " + title + " (cano66)");
    setCanonical("policy.html?game=" + encodeURIComponent(g.id));
    if (!p.published) { const r = document.createElement("meta"); r.name = "robots"; r.content = "noindex"; document.head.appendChild(r); }

    let body;
    if (!p.published) {
      body = '<div class="notice warn">' + ICON.shield.replace("<svg", '<svg style="width:22px;height:22px;flex:none;color:var(--amber)"') + "<div><b>" + esc(t("policy.pending.t")) + "</b><br>" + esc(t("policy.pending.d")) + "</div></div>";
    } else {
      const sections = p.mode === "template" ? policyFromTemplate(g) : (L(p.sections) || []);
      body = '<div class="prose">' + sections.map(sectionHTML).join("") + "</div>";
    }
    host.innerHTML =
      '<section class="page-hero"><div class="container narrow"><nav class="breadcrumb" aria-label="breadcrumb"><a href="' + url("index.html") + '">' + esc(t("nav.home")) + '</a><span aria-hidden="true">/</span><a href="' + url("privacy.html") + '">' + esc(t("nav.privacy")) + '</a><span aria-hidden="true">/</span><span>' + esc(title) + "</span></nav>" +
      '<span class="eyebrow">' + esc(t("privacy.eyebrow")) + "</span><h1>" + esc(title) + " — " + esc(t("policy.title")) + "</h1></div></section>" +
      '<section class="section" style="padding-top:10px"><div class="container narrow"><div class="panel">' +
      '<div class="policy-meta"><span><b>' + esc(t("policy.game")) + ":</b> " + esc(title) + "</span>" +
      (g.package ? "<span><b>" + esc(t("policy.package")) + ":</b> " + esc(g.package) + "</span>" : "") +
      "<span><b>" + esc(t("policy.developer")) + ":</b> cano66</span>" +
      (gameEmail(g) ? "<span><b>" + esc(t("policy.contact")) + ':</b> <a href="mailto:' + esc(gameEmail(g)) + '">' + esc(gameEmail(g)) + "</a></span>" : "") +
      (p.published && p.updated ? "<span><b>" + esc(t("privacy.updated")) + ":</b> " + esc(fmtDate(p.updated)) + "</span>" : "") + "</div>" +
      body +
      '<div class="btn-row" style="margin-top:34px"><a class="btn" href="' + gameUrl(g) + '">' + ICON.back + esc(t("policy.backGame")) + '</a><a class="btn btn-ghost" href="' + url("privacy.html") + '">' + esc(t("policy.all")) + "</a></div></div></div></section>";
  }
  function sectionHTML(s) {
    return (s.h ? "<h2>" + md(s.h) + "</h2>" : "") + (s.h3 ? "<h3>" + md(s.h3) + "</h3>" : "") +
      (s.p || []).map((x) => "<p>" + md(x) + "</p>").join("") +
      (s.ul ? "<ul>" + s.ul.map((x) => "<li>" + md(x) + "</li>").join("") + "</ul>" : "") +
      (s.after || []).map((x) => "<p>" + md(x) + "</p>").join("");
  }

  // Veri güvenliği alanlarından iki dilli standart politika üretir.
  function policyFromTemplate(g) {
    const d = (g.privacy && g.privacy.dataSafety) || {};
    const name = L(g.title), mail = gameEmail(g), tr = lang === "tr";
    const S = [];
    S.push({ p: [tr ? "Bu politika, cano66 tarafından yayınlanan **" + name + "** mobil oyununun (\"Oyun\") hangi verileri nasıl kullandığını açıklar."
      : "This policy explains what data the **" + name + "** mobile game (\"the Game\"), published by cano66, uses and how."] });
    S.push({ h: tr ? "1. Bizim topladığımız veriler" : "1. Data we collect", p: [
      (d.ownServer ? (tr ? "Oyun, aşağıda açıklanan özellikler için kendi sunucumuzu kullanır." : "The Game uses our own server for the features described below.")
        : (tr ? "Oyunun kendi sunucusu yoktur." : "The Game has no server of its own.")) + " " +
      (tr ? "Adınızı, e-posta adresinizi, konumunuzu, rehberinizi ya da fotoğraflarınızı istemeyiz. İlerlemeniz ve ayarlarınız telefonunuzda saklanır."
        : "We do not ask for your name, email address, location, contacts or photos. Your progress and settings are stored on your phone."),
      d.accountSystem ? (tr ? "Oyunda bir kullanıcı hesabı oluşturulabilir; hesap bilgileri yalnızca oyun hizmetini sunmak için kullanılır." : "The Game may let you create a user account; account details are used only to provide the game service.") : ""
    ].filter(Boolean) });
    const third = [];
    if (d.ads === "admob") third.push(tr
      ? "**Google AdMob (reklamlar):** Reklam göstermek, ölçmek ve kötüye kullanımı önlemek için reklam kimliği, IP adresi, cihaz ve uygulama bilgileri ile reklam etkileşimlerini toplayabilir." + (d.adConsentForm ? " Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de Google'ın izin formu gösterilir; seçiminizi oyunun ayarlarından değiştirebilirsiniz." : "") + " Ayrıntılar: [Google'ın verileri nasıl kullandığı](https://policies.google.com/technologies/partner-sites)."
      : "**Google AdMob (ads):** may collect the advertising ID, IP address, device and app information and ad interactions to show and measure ads and prevent fraud." + (d.adConsentForm ? " In the EEA, the UK and Switzerland Google's consent form is shown; you can change your choice in the game's settings." : "") + " Details: [How Google uses data](https://policies.google.com/technologies/partner-sites).");
    if (d.iap) third.push(tr
      ? "**Google Play Faturalandırma (satın almalar):** Ödemeler tamamen Google Play tarafından işlenir. Kart veya ödeme bilgilerinizi görmeyiz; oyun yalnızca hangi ürünün satın alındığını öğrenir."
      : "**Google Play Billing (purchases):** payments are processed entirely by Google Play. We never see your card or payment details; the Game only learns which product was bought.");
    if (d.playGames) third.push(tr
      ? "**Google Play Oyunlar:** Skor tabloları ve başarımlar için Google Play Oyunlar profiliniz kullanılır; puanlarınız oyuncu adınızla gösterilebilir." + (d.cloudSave ? " Bulut kaydını açarsanız ilerlemeniz Google hesabınızdaki kayıt alanında saklanır." : "")
      : "**Google Play Games:** your Google Play Games profile is used for leaderboards and achievements; your scores may be shown with your player name." + (d.cloudSave ? " If you turn on cloud save, your progress is stored in your Google account's saved games." : ""));
    if (d.analytics) third.push(tr ? "**" + d.analytics + " (analiz):** Oyunun nasıl kullanıldığını anlamak için anonim kullanım verileri toplanabilir." : "**" + d.analytics + " (analytics):** anonymous usage data may be collected to understand how the Game is used.");
    if (d.crashReporting) third.push(tr ? "**Hata raporları:** Oyun çöktüğünde cihaz modeli ve hata ayrıntıları gönderilebilir." : "**Crash reports:** when the Game crashes, the device model and error details may be sent.");
    if (third.length) S.push({ h: tr ? "2. Üçüncü taraf hizmetler" : "2. Third-party services", ul: third, after: [tr ? "Bu hizmetler kendi gizlilik politikalarına tabidir: [Google Gizlilik Politikası](https://policies.google.com/privacy)." : "These services follow their own policies: [Google Privacy Policy](https://policies.google.com/privacy)."] });
    if (d.localNotifications) S.push({ h: tr ? "Bildirimler" : "Notifications", p: [tr ? "Bildirimler isteğe bağlıdır ve yalnızca telefonunuzda kurulur; hiçbir sunucuya veri gönderilmez." : "Notifications are optional and scheduled only on your phone; no data is sent to any server."] });
    S.push({ h: tr ? "3. Çocuklar" : "3. Children", p: [tr ? "Oyun " + (d.minAge || 13) + " yaş altındaki çocuklara yönelik değildir. Bu yaşın altındaki çocuklardan bilerek kişisel veri toplamayız." : "The Game is not directed to children under " + (d.minAge || 13) + ". We do not knowingly collect personal data from children under that age."] });
    S.push({ h: tr ? "4. Verilerinizi silme" : "4. Deleting your data", p: [tr ? "Oyunu kaldırdığınızda telefondaki oyun verileri silinir. Reklam kimliğinizi telefonunuzun ayarlarından sıfırlayabilir veya silebilirsiniz. Diğer talepleriniz için bize e-posta gönderebilirsiniz." : "Uninstalling the Game deletes game data on your phone. You can reset or delete your advertising ID in your phone's settings. For any other request, email us."] });
    S.push({ h: tr ? "5. Değişiklikler ve iletişim" : "5. Changes and contact", p: [(tr ? "Bu politika değişirse bu sayfa güncellenir." : "If this policy changes, this page will be updated.") + (mail ? (tr ? " Sorularınız için: " : " Questions: ") + mail : "")] });
    return S;
  }

  /* ---------------------------------------------------------- Gizlilik dizini */
  function renderPrivacyIndex() {
    const host = $("#policy-list");
    if (host) {
      host.innerHTML = GAMES.map((g) => {
        const p = g.privacy || {};
        return '<a class="policy-row reveal" href="' + policyUrl(g) + '"><div class="card-icon">' + (g.media && g.media.icon ? '<img src="' + esc(url(g.media.icon)) + '" alt="" loading="lazy">' : "") + '</div>' +
          '<div class="grow"><b>' + esc(L(g.title)) + "</b><small>" + (p.published ? esc(t("privacy.updated")) + ": " + esc(fmtDate(p.updated)) : esc(t("privacy.notYet"))) + (g.package ? " · " + esc(g.package) : "") + "</small></div>" +
          '<span class="arrow">' + ICON.arrow.replace("<svg", '<svg style="width:20px;height:20px"') + "</span></a>";
      }).join("");
    }
    const upd = $("#site-policy-date");
    if (upd) upd.textContent = fmtDate(SITE.sitePolicyUpdated);
    // Sitenin kendi politikası iki dilli: yalnız seçili dil görünür.
    $$("[data-lang-block]").forEach((b) => { b.hidden = b.dataset.langBlock !== lang; });
  }

  /* ---------------------------------------------------------------- Hakkında */
  function renderAbout() {
    const n = $("#about-games-count");
    if (n) n.textContent = GAMES.length;
    const y = $("#about-founded");
    if (y) y.textContent = SITE.foundedYear || "";
  }

  /* ---------------------------------------------------------------- İletişim */
  function renderContact() {
    $$("[data-mail]").forEach((a) => {
      const subj = t(a.dataset.mail);
      a.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("cano66 — " + subj);
    });
    $$("[data-email-text]").forEach((e) => { e.textContent = SITE.email; });
    $$(".copy-btn").forEach((b) => {
      b.onclick = async () => {
        try { await navigator.clipboard.writeText(SITE.email); } catch (e) {
          const ta = document.createElement("textarea"); ta.value = SITE.email; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
        }
        const lbl = $("span", b); const old = lbl.textContent; lbl.textContent = t("contact.copied");
        setTimeout(() => { lbl.textContent = old; }, 1600);
      };
    });
  }

  /* ------------------------------------------------------------- Lightbox */
  let lb = null;
  function openLightbox(list, index, title) {
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
      lb.innerHTML = '<img alt=""><button class="lb-btn lb-close" type="button">✕</button><button class="lb-btn lb-prev" type="button">‹</button><button class="lb-btn lb-next" type="button">›</button><span class="lb-count"></span>';
      document.body.appendChild(lb);
      lb.addEventListener("click", (e) => { if (e.target === lb) closeLB(); });
      $(".lb-close", lb).onclick = closeLB;
      $(".lb-prev", lb).onclick = () => stepLB(-1);
      $(".lb-next", lb).onclick = () => stepLB(1);
      document.addEventListener("keydown", (e) => {
        if (!lb.classList.contains("open")) return;
        if (e.key === "Escape") closeLB(); else if (e.key === "ArrowLeft") stepLB(-1); else if (e.key === "ArrowRight") stepLB(1);
      });
      let sx = null;
      lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) stepLB(dx < 0 ? 1 : -1); sx = null; });
    }
    lb._list = list; lb._i = index; lb._title = title; lb._ret = document.activeElement;
    $(".lb-close", lb).setAttribute("aria-label", t("lb.close"));
    $(".lb-prev", lb).setAttribute("aria-label", t("lb.prev"));
    $(".lb-next", lb).setAttribute("aria-label", t("lb.next"));
    const multi = list.length > 1;
    $(".lb-prev", lb).hidden = $(".lb-next", lb).hidden = !multi;
    showLB();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    $(".lb-close", lb).focus();
  }
  function showLB() {
    const img = $("img", lb);
    img.src = url(lb._list[lb._i]);
    img.alt = t("game.shotAlt", { game: lb._title, n: lb._i + 1 });
    $(".lb-count", lb).textContent = (lb._i + 1) + " / " + lb._list.length;
  }
  function stepLB(d) { lb._i = (lb._i + d + lb._list.length) % lb._list.length; showLB(); }
  function closeLB() { lb.classList.remove("open"); document.body.style.overflow = ""; if (lb._ret) lb._ret.focus(); }

  /* ----------------------------------------------------- Efektler ve meta */
  let io = null;
  function observeReveal(scope) {
    const els = $$(".reveal:not(.in)", scope);
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    if (!io) io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    els.forEach((e, i) => { if (!e.style.getPropertyValue("--i")) e.style.setProperty("--i", i % 6); e.style.transitionDelay = "calc(var(--i) * 70ms)"; io.observe(e); });
  }
  function tiltCards(scope) {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    $$(".game-card", scope).forEach((card) => {
      if (card._tilt) return; card._tilt = true;
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = "translateY(-6px) perspective(900px) rotateX(" + (-y * 4).toFixed(2) + "deg) rotateY(" + (x * 5).toFixed(2) + "deg)";
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }
  function setMeta(name, content, og) {
    if (!content) return;
    const attr = og ? "property" : "name";
    let m = document.head.querySelector("meta[" + attr + '="' + name + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute(attr, name); document.head.appendChild(m); }
    m.setAttribute("content", content);
  }
  function setCanonical(path) {
    let l = document.head.querySelector('link[rel="canonical"]');
    if (!l) { l = document.createElement("link"); l.rel = "canonical"; document.head.appendChild(l); }
    l.href = (SITE.url || "") + path;
  }
  function notFound(host, title, text) {
    document.title = title + " | cano66";
    const r = document.createElement("meta"); r.name = "robots"; r.content = "noindex"; document.head.appendChild(r);
    host.innerHTML = '<section class="error-page"><div><p class="error-code grad-text">404</p><h1>' + esc(title) + '</h1><p class="muted">' + esc(text) + '</p><div class="btn-row" style="justify-content:center;margin-top:24px"><a class="btn btn-primary" href="' + url("games.html") + '">' + esc(t("game.back")) + '</a><a class="btn" href="' + url("index.html") + '">' + esc(t("404.home")) + "</a></div></div></section>";
  }

  /* ------------------------------------------------------------- Başlatma */
  function renderAll() {
    renderHeader();
    renderFooter();
    applyStatic();
    if (PAGE === "home") renderHome();
    if (PAGE === "games") renderCatalog();
    if (PAGE === "game") renderGame();
    if (PAGE === "policy") renderPolicy();
    if (PAGE === "privacy") renderPrivacyIndex();
    if (PAGE === "about") renderAbout();
    if (PAGE === "contact") renderContact();
    $$("[data-logo]").forEach((n) => { n.innerHTML = logoSVG(n.dataset.logo); });
    observeReveal(document);
    tiltCards(document);
  }

  renderAll();
  if (PAGE === "home") heroCanvas();
  window.CANO66 = { setLang, t, games: GAMES };
})();
