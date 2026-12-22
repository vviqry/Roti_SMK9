(function () {
  "use strict";

  const RECIPES = window.RECIPES_DATA || [];
  const CATEGORIES = window.RECIPE_CATEGORIES || ["Semua"];
  const PDF_URL = "./resep-cook-pastry-revisi.pdf";
  const PDF_NAME = "resep cook pastry , revisi.pdf";
  const STORAGE_KEY = "rotiSmk9.progress.v1";
  const SCALES = [0.5, 1, 2];

  const CAT_CLASS = {
    "Bread": "cat-bread",
    "Pastry": "cat-pastry",
    "Cake & Chiffon": "cat-cake",
    "Torte & Decor": "cat-torte",
    "Dessert": "cat-dessert"
  };

  const ICONS = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    fix: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M12 17h.01"/><circle cx="12" cy="12" r="10"/></svg>',
    back: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    basket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11h14l-1.5 9h-11z"/><path d="M9 11l3-7 3 7"/></svg>',
    steps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    yield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    download: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    reset: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
    print: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    poster: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    expand: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>'
  };

  function recipeThumb(r) {
    return "./public/images/resep/" + r.slug + ".webp";
  }

  function recipePoster(r) {
    return "./public/images/resep/" + r.slug + "-poster.webp";
  }

  // ---------- State ----------
  const state = {
    query: "",
    category: "Semua",
    detailTab: "interactive",
    currentSlug: null,
    progress: loadProgress()
  };

  // ---------- DOM ----------
  const $ = (sel) => document.querySelector(sel);
  const els = {
    catalogView: $("#catalogView"),
    detailView: $("#detailView"),
    grid: $("#recipeGrid"),
    tabs: $("#categoryTabs"),
    search: $("#searchInput"),
    clearSearch: $("#clearSearchBtn"),
    summary: $("#resultSummary"),
    resetFilter: $("#resetFilterBtn"),
    empty: $("#emptyState"),
    emptyReset: $("#emptyResetBtn"),
    modal: $("#forewordModal"),
    openModal: $("#openForewordBtn"),
    closeModal: $("#closeForewordBtn"),
    doneModal: $("#doneForewordBtn"),
    posterModal: $("#posterModal"),
    posterModalTitle: $("#posterModalTitle"),
    posterModalImg: $("#posterModalImg"),
    closePosterModal: $("#closePosterModalBtn"),
    installBtn: $("#installAppBtn"),
    offlineBanner: $("#offlineBanner"),
    iosModal: $("#iosInstallModal"),
    closeIosModal: $("#closeIosInstallBtn"),
    doneIosModal: $("#doneIosInstallBtn")
  };

  // ---------- Utils ----------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (e) { /* storage unavailable */ }
  }

  function getRecipeProgress(id) {
    if (!state.progress[id]) {
      state.progress[id] = { scale: 1, ing: {}, steps: {}, qc: {} };
    }
    const p = state.progress[id];
    p.ing = p.ing || {};
    p.steps = p.steps || {};
    p.qc = p.qc || {};
    if (!SCALES.includes(p.scale)) p.scale = 1;
    return p;
  }

  const FRACTIONS = { 0.25: "¼", 0.5: "½", 0.75: "¾" };
  const COUNT_UNITS = ["butir", "buah", "bh", "lembar", "sachet", "kaleng", "iris", "cubit", "sdt", "sdm", "loyang"];

  function formatNumber(value, unit) {
    if (value === null || value === undefined || isNaN(value)) return "";
    const isCount = COUNT_UNITS.includes(String(unit).toLowerCase());
    if (isCount) {
      const whole = Math.floor(value + 1e-9);
      const frac = Math.round((value - whole) * 100) / 100;
      if (frac === 0) return String(whole);
      if (FRACTIONS[frac]) return (whole > 0 ? whole + " " : "") + FRACTIONS[frac];
    }
    let rounded;
    if (value >= 100) rounded = Math.round(value);
    else if (value >= 10) rounded = Math.round(value * 10) / 10;
    else rounded = Math.round(value * 100) / 100;
    return rounded.toLocaleString("id-ID", { maximumFractionDigits: 2 });
  }

  function formatQty(item, factor) {
    if (item.amount === null || item.amount === undefined) {
      return { main: item.unit || "secukupnya", alt: "", free: true };
    }
    let main = formatNumber(item.amount * factor, item.unit);
    if (item.amountMax) main += "–" + formatNumber(item.amountMax * factor, item.unit);
    main += " " + item.unit;
    let alt = "";
    if (item.altAmount) alt = "± " + formatNumber(item.altAmount * factor, item.altUnit) + " " + item.altUnit;
    return { main, alt, free: false };
  }

  function formatYield(r, factor) {
    const count = r.yieldCount * factor;
    const countText = formatNumber(count, "buah");
    return countText + " " + r.yieldUnit;
  }

  function scaleLabel(s) {
    return (s === 0.5 ? "0.5" : String(s)) + "x";
  }

  function searchHaystack(r) {
    const ing = r.ingredientGroups.flatMap((g) => g.items.map((i) => i.name)).join(" ");
    return normalize([
      "#" + r.id, r.title, (r.aliases || []).join(" "), r.category, r.subtitle, ing, (r.tools || []).join(" ")
    ].join(" "));
  }
  RECIPES.forEach((r) => { r._hay = searchHaystack(r); });

  function filterRecipes() {
    const q = normalize(state.query.trim());
    const terms = q.split(/\s+/).filter(Boolean);
    return RECIPES.filter((r) => {
      if (state.category !== "Semua" && r.category !== state.category) return false;
      if (!terms.length) return true;
      if (/^#?\d+$/.test(q)) return String(r.id) === q.replace("#", "");
      return terms.every((t) => r._hay.includes(t));
    });
  }

  function recipeCompletion(r) {
    const p = state.progress[r.id];
    if (!p) return null;
    const yes = Object.values(p.qc || {}).filter((v) => v === "yes").length;
    const stepsDone = Object.values(p.steps || {}).filter(Boolean).length;
    if (!yes && !stepsDone) return null;
    if (yes === r.checkpoints.length) return "QC Lulus ✓";
    if (stepsDone) return stepsDone + "/" + r.steps.length + " langkah";
    return yes + "/" + r.checkpoints.length + " QC";
  }

  // ---------- Catalog ----------
  function renderTabs() {
    els.tabs.innerHTML = CATEGORIES.map((cat) => {
      const count = cat === "Semua" ? RECIPES.length : RECIPES.filter((r) => r.category === cat).length;
      const selected = cat === state.category;
      return '<button type="button" role="tab" class="cat-tab" data-cat="' + escapeHtml(cat) + '" aria-selected="' + selected + '">' +
        escapeHtml(cat) + ' <span class="cat-count">' + count + "</span></button>";
    }).join("");
  }

  function renderGrid() {
    const list = filterRecipes();
    els.grid.innerHTML = list.map((r) => {
      const progress = recipeCompletion(r);
      return '<a class="recipe-card fade-in" href="#/resep/' + r.slug + '">' +
        '<div class="card-media">' +
        '<img class="card-thumb" src="' + recipeThumb(r) + '" alt="Ilustrasi ' + escapeHtml(r.title) + '" loading="lazy" decoding="async" />' +
        '<div class="card-media-badges">' +
        '<span class="card-num-pill">#' + String(r.id).padStart(2, "0") + "</span>" +
        (progress ? '<span class="progress-pill">' + escapeHtml(progress) + "</span>" :
          '<span class="card-badge ' + CAT_CLASS[r.category] + '">' + escapeHtml(r.category) + "</span>") +
        "</div></div>" +
        '<div class="card-body">' +
        '<h3 class="card-title">' + escapeHtml(r.title) + "</h3>" +
        '<p class="card-desc">' + escapeHtml(r.subtitle) + "</p>" +
        '<div class="card-meta">' +
        "<span>" + ICONS.yield + escapeHtml(formatYield(r, 1)) + "</span>" +
        "<span>" + ICONS.list + r.checkpoints.length + " checkpoint</span>" +
        "</div></div></a>";
    }).join("");

    const total = list.length;
    const filtered = state.query || state.category !== "Semua";
    els.summary.textContent = filtered
      ? "Menampilkan " + total + " dari " + RECIPES.length + " resep" +
        (state.category !== "Semua" ? " • " + state.category : "") +
        (state.query ? ' • "' + state.query + '"' : "")
      : "Menampilkan semua " + RECIPES.length + " resep";
    els.resetFilter.classList.toggle("hidden", !filtered);
    els.empty.classList.toggle("hidden", total > 0);
    els.grid.classList.toggle("hidden", total === 0);
    els.clearSearch.classList.toggle("hidden", !state.query);
  }

  function resetFilters() {
    state.query = "";
    state.category = "Semua";
    els.search.value = "";
    renderTabs();
    renderGrid();
  }

  // ---------- Detail ----------
  function renderDetail(r) {
    const p = getRecipeProgress(r.id);
    const factor = p.scale;
    const idx = RECIPES.indexOf(r);
    const prev = RECIPES[idx - 1];
    const next = RECIPES[idx + 1];

    const ingredientsHtml = r.ingredientGroups.map((g, gi) => {
      const items = g.items.map((item, ii) => {
        const key = gi + "-" + ii;
        const q = formatQty(item, factor);
        const done = !!p.ing[key];
        return '<li class="ing-item' + (done ? " done" : "") + '" data-ing="' + key + '" role="checkbox" tabindex="0" aria-checked="' + done + '">' +
          '<span class="ing-check">' + ICONS.check + "</span>" +
          '<span class="ing-name">' + escapeHtml(item.name) + "</span>" +
          '<span class="ing-qty' + (q.free ? " free" : factor !== 1 ? " scaled" : "") + '">' + escapeHtml(q.main) +
          (q.alt ? '<span class="alt">' + escapeHtml(q.alt) + "</span>" : "") + "</span></li>";
      }).join("");
      return '<div class="ing-group"><h4 class="ing-group-title">' + escapeHtml(g.group) + '</h4><ul class="ing-list">' + items + "</ul></div>";
    }).join("");

    const stepsHtml = r.steps.map((s, i) => {
      const done = !!p.steps[i];
      const m = s.match(/^\[([^\]]+)\]\s*(.*)$/);
      const text = m ? '<span class="step-tag">' + escapeHtml(m[1]) + "</span>" + escapeHtml(m[2]) : escapeHtml(s);
      return '<li class="step-item' + (done ? " done" : "") + '" data-step="' + i + '" role="checkbox" tabindex="0" aria-checked="' + done + '">' +
        '<span class="step-num">' + (done ? ICONS.check.replace('stroke-width="3"', 'stroke-width="3" width="14" height="14"') : i + 1) + "</span>" +
        '<p class="step-text">' + text + "</p></li>";
    }).join("");

    const qcHtml = r.checkpoints.map((c, i) => {
      const v = p.qc[i];
      return '<div class="qc-item' + (v === "yes" ? " is-yes" : v === "fix" ? " is-fix" : "") + '">' +
        '<div class="qc-aspect">' + escapeHtml(c.aspect) + "</div>" +
        '<div class="qc-indicator">' + escapeHtml(c.indicator) + "</div>" +
        '<div class="qc-actions">' +
        '<button type="button" class="qc-btn yes" data-qc="' + i + '" data-val="yes" aria-pressed="' + (v === "yes") + '">' + ICONS.check + "Ya, Sesuai</button>" +
        '<button type="button" class="qc-btn fix" data-qc="' + i + '" data-val="fix" aria-pressed="' + (v === "fix") + '">' + ICONS.fix + "Perlu Perbaikan</button>" +
        "</div></div>";
    }).join("");

    const isPoster = state.detailTab === "poster";

    els.detailView.innerHTML =
      '<div class="container fade-in">' +
      '<a href="#/" class="btn btn-ghost back-btn">' + ICONS.back + "Kembali ke Daftar Resep</a>" +

      '<div class="detail-hero">' +
      '<div class="detail-hero-grid">' +
      '<div class="detail-hero-info">' +
      '<div class="detail-kicker"><span class="detail-num">Resep #' + r.id + " dari " + RECIPES.length + "</span>" +
      '<span class="card-badge ' + CAT_CLASS[r.category] + '">' + escapeHtml(r.category) + "</span></div>" +
      '<h1 class="detail-title">' + escapeHtml(r.title) + "</h1>" +
      (r.aliases && r.aliases.length ? '<p class="detail-aliases">Dikenal juga: ' + escapeHtml(r.aliases.map((a) => a.trim()).join(" • ")) + "</p>" : "") +
      '<p class="detail-subtitle">' + escapeHtml(r.subtitle) + "</p>" +
      "</div>" +
      '<div class="detail-visual">' +
      '<img class="detail-hero-img" src="' + recipeThumb(r) + '" alt="Ilustrasi ' + escapeHtml(r.title) + '" decoding="async" />' +
      '<button type="button" class="visual-poster-btn" data-open-poster="tab">' + ICONS.poster + '<span>Lihat Poster Asli</span></button>' +
      "</div>" +
      "</div>" +
      '<div class="detail-stats">' +
      '<div class="stat"><div class="stat-label">Hasil (' + scaleLabel(factor) + ')</div><div class="stat-value" id="yieldStat">' + escapeHtml(formatYield(r, factor)) + "</div></div>" +
      '<div class="stat"><div class="stat-label">Keterangan</div><div class="stat-value">' + escapeHtml(r.yieldNote || "-") + "</div></div>" +
      '<div class="stat"><div class="stat-label">Proses Kunci</div><div class="stat-value">' + escapeHtml(r.prepInfo || "-") + "</div></div>" +
      '<div class="stat"><div class="stat-label">Sumber PDF</div><div class="stat-value">Halaman ' + r.pdfPage + "</div></div>" +
      "</div></div>" +

      '<div class="detail-tabs" role="tablist" aria-label="Tampilan resep">' +
      '<button type="button" role="tab" class="detail-tab" data-tab="interactive" aria-controls="interactivePanel" aria-selected="' + (!isPoster) + '">' +
      ICONS.list + "<span>Panduan Interaktif</span></button>" +
      '<button type="button" role="tab" class="detail-tab" data-tab="poster" aria-controls="posterPanel" aria-selected="' + isPoster + '">' +
      ICONS.poster + '<span>Lihat Poster Asli</span><span class="tab-page-pill">Hal. ' + r.pdfPage + "</span></button>" +
      "</div>" +

      '<div id="interactivePanel" class="detail-tabpanel' + (isPoster ? " hidden" : "") + '" role="tabpanel">' +
      '<div class="detail-layout">' +
      '<aside class="ingredients-panel">' +
      '<div class="panel">' +
      '<div class="panel-head"><h2 class="panel-title"><span class="title-icon">' + ICONS.basket + "</span>Daftar Bahan</h2>" +
      '<div class="scale-switch" role="group" aria-label="Scaling takaran bahan">' +
      SCALES.map((s) => '<button type="button" class="scale-btn" data-scale="' + s + '" aria-pressed="' + (s === factor) + '">' + scaleLabel(s) + "</button>").join("") +
      "</div></div>" +
      '<div class="yield-line">Takaran untuk <strong>' + escapeHtml(formatYield(r, factor)) + "</strong>" +
      (factor !== 1 ? " (" + scaleLabel(factor) + " dari resep asli)" : " — resep asli") + "</div>" +
      '<p class="panel-note">Ketuk bahan untuk menandai yang sudah ditimbang (mise en place).</p>' +
      ingredientsHtml +
      "</div>" +
      '<div class="panel"><h2 class="panel-title" style="margin-bottom:14px"><span class="title-icon">' + ICONS.tool + "</span>Alat Praktik</h2>" +
      '<div class="tools-list">' + (r.tools || []).map((t) => '<span class="tool-chip">' + escapeHtml(t) + "</span>").join("") + "</div></div>" +
      "</aside>" +

      "<div>" +
      '<div class="panel">' +
      '<div class="panel-head"><h2 class="panel-title"><span class="title-icon">' + ICONS.steps + "</span>Langkah Pembuatan</h2>" +
      '<span class="result-summary" id="stepCounter"></span></div>' +
      '<p class="panel-note">Ketuk langkah yang sudah selesai dikerjakan.</p>' +
      '<ol class="step-list">' + stepsHtml + "</ol></div>" +

      '<div class="panel" id="qcPanel">' +
      '<div class="panel-head"><h2 class="panel-title"><span class="title-icon">' + ICONS.shield + "</span>Checkpoint Kualitas</h2></div>" +
      '<p class="panel-note">Evaluasi hasil akhir produk sesuai indikator standar. Progres tersimpan otomatis di perangkat ini.</p>' +
      '<div class="qc-progress"><div class="qc-bar"><div class="qc-bar-fill" id="qcBarFill"></div></div><span class="qc-score" id="qcScore"></span></div>' +
      '<div class="qc-list">' + qcHtml + "</div>" +
      '<div id="qcResult" class="qc-result"></div>' +
      "</div>" +

      '<div class="detail-actions">' +
      '<a href="' + PDF_URL + '" download="' + escapeHtml(PDF_NAME) + '" class="btn btn-primary">' + ICONS.download + "Download PDF Asli</a>" +
      '<button type="button" class="btn btn-secondary" id="printBtn">' + ICONS.print + "Cetak Resep</button>" +
      '<button type="button" class="btn btn-ghost" id="resetRecipeBtn">' + ICONS.reset + "Reset Progres</button>" +
      "</div>" +
      "</div></div></div>" +

      '<div id="posterPanel" class="panel poster-panel' + (isPoster ? "" : " hidden") + '" role="tabpanel">' +
      '<div class="poster-panel-head">' +
      "<div>" +
      '<h2 class="panel-title"><span class="title-icon">' + ICONS.poster + "</span>Poster Resep Asli</h2>" +
      '<p class="panel-note poster-note">Halaman penuh dari PDF asli (Halaman ' + r.pdfPage + "). Ketuk gambar untuk memperbesar layar penuh.</p>" +
      "</div>" +
      '<div class="poster-panel-actions">' +
      '<button type="button" class="btn btn-primary" id="expandPosterBtn">' + ICONS.expand + "Perbesar Layar Penuh</button>" +
      '<button type="button" class="btn btn-secondary" id="backToInteractiveBtn">' + ICONS.list + "Kembali ke Panduan</button>" +
      '<a href="' + PDF_URL + '" download="' + escapeHtml(PDF_NAME) + '" class="btn btn-ghost">' + ICONS.download + "PDF Asli</a>" +
      "</div></div>" +
      '<figure class="poster-frame">' +
      '<img class="poster-img" id="posterInlineImg" src="' + recipePoster(r) + '" alt="Poster asli resep ' + escapeHtml(r.title) + " (Halaman " + r.pdfPage + ')" loading="lazy" decoding="async" />' +
      "</figure>" +
      "</div>" +

      '<nav class="recipe-nav" aria-label="Navigasi resep">' +
      (prev ? '<a class="nav-card" href="#/resep/' + prev.slug + '"><div class="nav-label">← Sebelumnya</div><div class="nav-title">#' + prev.id + " " + escapeHtml(prev.title) + "</div></a>" : "<span></span>") +
      (next ? '<a class="nav-card next" href="#/resep/' + next.slug + '"><div class="nav-label">Berikutnya →</div><div class="nav-title">#' + next.id + " " + escapeHtml(next.title) + "</div></a>" : "<span></span>") +
      "</nav>" +
      "</div>";

    updateCounters(r);
    bindDetail(r);
  }

  function updateCounters(r) {
    const p = getRecipeProgress(r.id);
    const stepsDone = r.steps.filter((_, i) => p.steps[i]).length;
    const sc = document.getElementById("stepCounter");
    if (sc) sc.textContent = stepsDone + "/" + r.steps.length + " selesai";

    const total = r.checkpoints.length;
    const yes = r.checkpoints.filter((_, i) => p.qc[i] === "yes").length;
    const fix = r.checkpoints.filter((_, i) => p.qc[i] === "fix").length;
    const answered = yes + fix;
    document.getElementById("qcBarFill").style.width = (yes / total * 100) + "%";
    document.getElementById("qcScore").textContent = yes + "/" + total + " sesuai";

    const res = document.getElementById("qcResult");
    if (answered === 0) {
      res.className = "qc-result idle";
      res.textContent = "Belum ada penilaian. Periksa produk Anda lalu tandai setiap aspek.";
    } else if (yes === total) {
      res.className = "qc-result ok";
      res.textContent = "Luar biasa! Semua aspek kualitas terpenuhi — produk siap disajikan. 🎉";
    } else if (fix > 0) {
      const names = r.checkpoints.filter((_, i) => p.qc[i] === "fix").map((c) => c.aspect).join(", ");
      res.className = "qc-result warn";
      res.textContent = "Perlu perbaikan pada: " + names + ". Tinjau ulang langkah terkait pada praktik berikutnya.";
    } else {
      res.className = "qc-result idle";
      res.textContent = "Lanjutkan penilaian: " + (total - answered) + " aspek belum diperiksa.";
    }
  }

  function switchDetailTab(tab, shouldScroll) {
    state.detailTab = tab === "poster" ? "poster" : "interactive";
    const isPoster = state.detailTab === "poster";
    const interactivePanel = document.getElementById("interactivePanel");
    const posterPanel = document.getElementById("posterPanel");
    if (interactivePanel) interactivePanel.classList.toggle("hidden", isPoster);
    if (posterPanel) posterPanel.classList.toggle("hidden", !isPoster);
    els.detailView.querySelectorAll(".detail-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", btn.dataset.tab === state.detailTab);
    });
    if (shouldScroll && isPoster && posterPanel && posterPanel.scrollIntoView) {
      posterPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function bindDetail(r) {
    const view = els.detailView;
    const p = getRecipeProgress(r.id);

    view.querySelectorAll(".detail-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchDetailTab(btn.dataset.tab, false));
    });

    const visualPosterBtn = view.querySelector(".visual-poster-btn");
    if (visualPosterBtn) {
      visualPosterBtn.addEventListener("click", () => switchDetailTab("poster", true));
    }

    const backToInteractiveBtn = document.getElementById("backToInteractiveBtn");
    if (backToInteractiveBtn) {
      backToInteractiveBtn.addEventListener("click", () => switchDetailTab("interactive", false));
    }

    const expandPosterBtn = document.getElementById("expandPosterBtn");
    const posterInlineImg = document.getElementById("posterInlineImg");
    if (expandPosterBtn) expandPosterBtn.addEventListener("click", () => openPosterModal(r));
    if (posterInlineImg) posterInlineImg.addEventListener("click", () => openPosterModal(r));

    view.querySelectorAll(".scale-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        p.scale = parseFloat(btn.dataset.scale);
        saveProgress();
        const y = window.scrollY;
        renderDetail(r);
        window.scrollTo(0, y);
      });
    });

    const toggle = (el, bucket, key) => {
      p[bucket][key] = !p[bucket][key];
      saveProgress();
      el.classList.toggle("done", p[bucket][key]);
      el.setAttribute("aria-checked", p[bucket][key]);
      if (bucket === "steps") {
        el.querySelector(".step-num").innerHTML = p.steps[key]
          ? ICONS.check.replace('stroke-width="3"', 'stroke-width="3" width="14" height="14"')
          : Number(key) + 1;
      }
      updateCounters(r);
    };

    view.querySelectorAll(".ing-item").forEach((el) => {
      const handler = () => toggle(el, "ing", el.dataset.ing);
      el.addEventListener("click", handler);
      el.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); handler(); } });
    });
    view.querySelectorAll(".step-item").forEach((el) => {
      const handler = () => toggle(el, "steps", el.dataset.step);
      el.addEventListener("click", handler);
      el.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); handler(); } });
    });

    view.querySelectorAll(".qc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = btn.dataset.qc;
        const val = btn.dataset.val;
        p.qc[i] = p.qc[i] === val ? undefined : val;
        if (!p.qc[i]) delete p.qc[i];
        saveProgress();
        const item = btn.closest(".qc-item");
        item.classList.toggle("is-yes", p.qc[i] === "yes");
        item.classList.toggle("is-fix", p.qc[i] === "fix");
        item.querySelectorAll(".qc-btn").forEach((b) => b.setAttribute("aria-pressed", p.qc[i] === b.dataset.val));
        updateCounters(r);
      });
    });

    document.getElementById("printBtn").addEventListener("click", () => window.print());
    document.getElementById("resetRecipeBtn").addEventListener("click", () => {
      if (!confirm("Reset semua centang bahan, langkah, dan Checkpoint Kualitas untuk resep ini?")) return;
      state.progress[r.id] = { scale: 1, ing: {}, steps: {}, qc: {} };
      saveProgress();
      renderDetail(r);
    });
  }

  // ---------- Router ----------
  function route() {
    const hash = location.hash || "#/";
    const m = hash.match(/^#\/resep\/([\w-]+)/);
    if (m) {
      const r = RECIPES.find((x) => x.slug === m[1]) || RECIPES.find((x) => String(x.id) === m[1]);
      if (r) {
        if (state.currentSlug !== r.slug) {
          state.currentSlug = r.slug;
          state.detailTab = "interactive";
        }
        els.catalogView.classList.add("hidden");
        els.detailView.classList.remove("hidden");
        renderDetail(r);
        document.title = r.title + " — Buku Resep Pastry & Bakery SMKN 9 Padang";
        window.scrollTo(0, 0);
        return;
      }
    }
    state.currentSlug = null;
    state.detailTab = "interactive";
    els.detailView.classList.add("hidden");
    els.detailView.innerHTML = "";
    els.catalogView.classList.remove("hidden");
    document.title = "Buku Resep Pastry & Bakery Interaktif — SMKN 9 Padang";
    renderGrid();
  }

  // ---------- Modal ----------
  function openModal() {
    els.modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    els.closeModal.focus();
  }
  function closeModal() {
    els.modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function openPosterModal(r) {
    if (!els.posterModal) return;
    els.posterModalTitle.textContent = r.title + " (Hal. " + r.pdfPage + ")";
    els.posterModalImg.src = recipePoster(r);
    els.posterModalImg.alt = "Poster asli resep " + r.title + " (Halaman " + r.pdfPage + ")";
    els.posterModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    els.closePosterModal.focus();
  }
  function closePosterModal() {
    if (!els.posterModal) return;
    els.posterModal.classList.add("hidden");
    els.posterModalImg.removeAttribute("src");
    document.body.style.overflow = "";
  }

  function openIosModal() {
    if (!els.iosModal) return;
    els.iosModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    els.closeIosModal.focus();
  }
  function closeIosModal() {
    if (!els.iosModal) return;
    els.iosModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  // ---------- PWA ----------
  let deferredInstallPrompt = null;

  function initPwa() {
    const isStandalone =
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;

    const ua = window.navigator.userAgent || "";
    const isIos = /iPhone|iPad|iPod/i.test(ua);
    const isIosSafari = isIos && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);

    if (els.installBtn) {
      if (isIosSafari && !isStandalone) {
        els.installBtn.classList.remove("hidden");
      }

      window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        if (!isStandalone) els.installBtn.classList.remove("hidden");
      });

      els.installBtn.addEventListener("click", async () => {
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          try {
            const choice = await deferredInstallPrompt.userChoice;
            if (choice && choice.outcome === "accepted") {
              els.installBtn.classList.add("hidden");
            }
          } catch (e) { /* prompt dismissed */ }
          deferredInstallPrompt = null;
        } else if (isIosSafari) {
          openIosModal();
        }
      });

      window.addEventListener("appinstalled", () => {
        deferredInstallPrompt = null;
        els.installBtn.classList.add("hidden");
      });
    }

    if (els.closeIosModal) els.closeIosModal.addEventListener("click", closeIosModal);
    if (els.doneIosModal) els.doneIosModal.addEventListener("click", closeIosModal);
    if (els.iosModal) els.iosModal.addEventListener("click", (e) => { if (e.target === els.iosModal) closeIosModal(); });

    const updateOnlineStatus = () => {
      if (!els.offlineBanner) return;
      els.offlineBanner.classList.toggle("hidden", navigator.onLine !== false);
    };
    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);
    updateOnlineStatus();

    const isLocalhost =
      location.hostname === "localhost" ||
      location.hostname === "127.0.0.1" ||
      location.hostname === "[::1]";
    if ("serviceWorker" in navigator && (location.protocol === "https:" || isLocalhost)) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => { /* ignore registration error */ });
      });
    }
  }

  // ---------- Events ----------
  let searchTimer;
  els.search.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = els.search.value;
      renderGrid();
    }, 120);
  });
  els.clearSearch.addEventListener("click", () => {
    els.search.value = "";
    state.query = "";
    renderGrid();
    els.search.focus();
  });
  els.tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-tab");
    if (!btn) return;
    state.category = btn.dataset.cat;
    renderTabs();
    renderGrid();
  });
  els.resetFilter.addEventListener("click", resetFilters);
  els.emptyReset.addEventListener("click", resetFilters);

  els.openModal.addEventListener("click", openModal);
  els.closeModal.addEventListener("click", closeModal);
  els.doneModal.addEventListener("click", closeModal);
  els.modal.addEventListener("click", (e) => { if (e.target === els.modal) closeModal(); });
  if (els.closePosterModal) els.closePosterModal.addEventListener("click", closePosterModal);
  if (els.posterModal) els.posterModal.addEventListener("click", (e) => { if (e.target === els.posterModal) closePosterModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (els.posterModal && !els.posterModal.classList.contains("hidden")) closePosterModal();
      else if (els.iosModal && !els.iosModal.classList.contains("hidden")) closeIosModal();
      else if (!els.modal.classList.contains("hidden")) closeModal();
    }
    if (e.key === "/" && document.activeElement !== els.search && !els.catalogView.classList.contains("hidden")) {
      e.preventDefault();
      els.search.focus();
    }
  });

  window.addEventListener("hashchange", route);

  initPwa();
  renderTabs();
  route();
})();
