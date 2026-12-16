/* ForgeCrawl Open Data Observatory v3 — Main Interactive Controller */
(() => {
  const CAT_ICONS = {
    realestate: "🏠",
    jobs: "💼",
    b2b: "🏢",
    ecom: "🛒",
    seo: "🔍",
    security: "🛡️",
    ai: "🤖",
    utils: "⚡"
  };

  const CAT_KEYS = {
    realestate: "catRealestate",
    jobs: "catJobs",
    b2b: "catB2b",
    ecom: "catEcom",
    seo: "catSeo",
    security: "catSecurity",
    ai: "catAi",
    utils: "catUtils"
  };

  const state = {
    lang: "en",
    cat: "all",
    query: "",
    catalog: null,
    sortCol: "totalRows",
    sortDir: "descending",
    dialogActor: null,
    dialogRows: []
  };

  const actorCache = new Map();

  function detectLang() {
    const urlLang = new URLSearchParams(location.search).get("lang");
    if (urlLang && window.I18N[urlLang]) return urlLang;
    const saved = localStorage.getItem("fc_lang");
    if (saved && window.I18N[saved]) return saved;
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return window.I18N[nav] ? nav : "en";
  }

  function t(key) {
    return (window.I18N[state.lang] && window.I18N[state.lang][key]) || window.I18N.en[key] || key;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtNum(n) {
    return new Intl.NumberFormat(state.lang === "cs" ? "cs-CZ" : state.lang === "de" ? "de-DE" : "en-US").format(n || 0);
  }

  function applyTheme(theme) {
    const root = document.documentElement;
    if (theme === "light" || theme === "dark") {
      root.dataset.theme = theme;
      localStorage.setItem("fc_theme", theme);
    } else {
      delete root.dataset.theme;
      localStorage.removeItem("fc_theme");
    }
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      const effective = theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      btn.textContent = effective === "dark" ? "☀️" : "🌙";
      btn.setAttribute("aria-label", effective === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
    });

    renderRoiCards();
    if (state.deepStudies) renderDeepStudies();
    if (state.catalog) {
      renderKpis();
      renderHubTiles();
      renderPills();
      renderCards();
      renderBenchTable();
    }
  }

  function setLang(lang) {
    if (!window.I18N[lang]) return;
    state.lang = lang;
    localStorage.setItem("fc_lang", lang);
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url.toString());
    applyTranslations();
  }

  function renderKpis() {
    const c = state.catalog;
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set("kpi-actors", fmtNum(c.actorCount));
    set("kpi-rows", fmtNum(c.totalCombinedRows || c.totalActorRows));
    set("kpi-standby", `${c.standbyCount} / ${c.actorCount}`);
    set("kpi-cost", `$${Number(c.totalBenchmarkCostUsd || 0).toFixed(2)}`);
  }

  function renderDeepStudies() {
    const grid = document.getElementById("deep-grid");
    if (!grid || !state.deepStudies) return;
    const RAW = "https://raw.githubusercontent.com/barcuchj/forgecrawl-open-datasets-mcp/main/datasets";
    const metaById = {
      re: {
        icon: "🏙️",
        en: { title: "CE Real Estate Yield Index (10 Cities)", sub: "Warsaw 6.09% yield • Vienna €6,393/m² (4.14%) vs Prague €6,844/m² (3.32%)" },
        cs: { title: "CE Realitní výnosový index (10 měst)", sub: "Varšava výnos 6,09 % • Vídeň 6 393 €/m² (4,14 %) vs Praha 6 844 €/m² (3,32 %)" },
        de: { title: "CEE-Immobilien-Renditeindex (10 Städte)", sub: "Warschau 6,09 % • Wien 6.393 €/m² (4,14 %) vs. Prag 6.844 €/m² (3,32 %)" },
        csv: `${RAW}/deep-ce-real-estate-dec-2026.csv`
      },
      b2b: {
        icon: "🎯",
        en: { title: "EU B2B Hiring Intent + Impressum & GEO", sub: "1,858 ATS roles • 43.2% EU Impressum • 16.0% llms.txt adoption across 438 domains" },
        cs: { title: "EU B2B Hiring Intent + Impressum & GEO", sub: "1 858 ATS rolí • 43,2 % EU Impressum • 16,0 % adopce llms.txt na 438 doménách" },
        de: { title: "EU B2B Hiring-Intent + Impressum & GEO", sub: "1.858 ATS-Stellen • 43,2 % Impressum • 16,0 % llms.txt auf 438 Domains" },
        csv: `${RAW}/deep-b2b-hiring-dec-2026.csv`
      },
      ecom: {
        icon: "🛍️",
        en: { title: "D2C Shopify Discounts + iOS App Churn", sub: "22 brands (22.9% discounted, 16.7% stockout) • 29 iOS apps (31.4% 1–2★ reviews)" },
        cs: { title: "D2C Shopify slevy + iOS App Store Churn", sub: "22 značek (22,9 % ve slevě, 16,7 % vyprodáno) • 29 iOS appek (31,4 % 1–2★)" },
        de: { title: "D2C-Shopify-Rabatte + iOS-App-Churn", sub: "22 Marken (22,9 % reduziert, 16,7 % ausverkauft) • 29 iOS-Apps (31,4 % 1–2★)" },
        csv: `${RAW}/deep-shopify-pricing-dec-2026.csv`
      }
    };

    grid.innerHTML = state.deepStudies
      .map(({ id, data }) => {
        const m = metaById[id];
        const loc = m[state.lang] || m.en;
        return `
        <article class="actor-card">
          <div class="actor-card-head">
            <div>
              <h3>${m.icon} ${esc(loc.title)}</h3>
              <div class="actor-slug">${fmtNum(data.totalRows)} rows • $${Number(data.totalCostUsd || 0).toFixed(4)} Apify cost</div>
            </div>
          </div>
          <p class="actor-usecase">${esc(loc.sub)}</p>
          <div class="actor-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-deep="${id}">${esc(t("deepCta"))}</button>
            <a class="btn btn-sm" href="${esc(m.csv)}" target="_blank" rel="noopener">${esc(t("btnCsv"))}</a>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-open-deep]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = state.deepStudies.find((s) => s.id === btn.dataset.openDeep);
        if (!found) return;
        const m = metaById[found.id];
        const loc = m[state.lang] || m.en;
        const dialog = document.getElementById("explorer-dialog");
        document.getElementById("dialog-title").textContent = loc.title;
        document.getElementById("dialog-sub").textContent = loc.sub;
        document.getElementById("dialog-snippet").textContent = `curl -L "${m.csv}" -o ${found.id}-dec-2026.csv`;
        const csvLink = document.getElementById("dialog-csv-link");
        csvLink.href = m.csv;
        csvLink.hidden = false;
        document.getElementById("dialog-store-link").href = "https://apify.com/forgecrawl";
        document.getElementById("dialog-search").value = "";
        state.dialogRows = Array.isArray(found.data.sampleRows) ? found.data.sampleRows : [];
        dialog.showModal();
        renderDialogTable("");
      });
    });
  }

  function renderHubTiles() {
    const grid = document.getElementById("hub-grid");
    if (!grid || !state.catalog) return;
    const counts = {};
    for (const a of state.catalog.actors) {
      counts[a.category] = (counts[a.category] || 0) + 1;
    }
    const order = ["realestate", "jobs", "b2b", "ecom", "seo", "security", "ai", "utils"];
    grid.innerHTML = order
      .map((cat) => {
        const sampleActors = state.catalog.actors
          .filter((a) => a.category === cat)
          .slice(0, 3)
          .map((a) => a.slug.replace(/-scraper$|-extractor$|-auditor$/, ""))
          .join(", ");
        return `
          <a href="#catalog" class="hub-tile" data-jump-cat="${cat}">
            <div class="hub-tile-top">
              <span class="hub-icon" aria-hidden="true">${CAT_ICONS[cat] || "📦"}</span>
              <span class="hub-count">${counts[cat] || 0} Actors</span>
            </div>
            <h3>${esc(t(CAT_KEYS[cat]))}</h3>
            <p>${esc(sampleActors)}</p>
          </a>`;
      })
      .join("");

    grid.querySelectorAll("[data-jump-cat]").forEach((tile) => {
      tile.addEventListener("click", () => {
        state.cat = tile.dataset.jumpCat;
        renderPills();
        renderCards();
      });
    });
  }

  function renderRoiCards() {
    const grid = document.getElementById("roi-grid");
    if (!grid) return;
    const cards = window.I18N[state.lang].roiCards || window.I18N.en.roiCards;
    grid.innerHTML = cards
      .map(
        (c) => `
      <article class="roi-card">
        <span class="roi-replaces">${esc(c.replaces)}</span>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.desc)}</p>
        <div class="roi-actors">
          ${c.actors
            .map(
              (slug) =>
                `<button type="button" class="btn btn-sm" data-open-actor="${esc(slug)}">${esc(slug)}</button>`
            )
            .join("")}
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-open-actor]").forEach((btn) => {
      btn.addEventListener("click", () => openExplorer(btn.dataset.openActor));
    });
  }

  function renderPills() {
    const wrap = document.getElementById("category-pills");
    if (!wrap || !state.catalog) return;
    const counts = {};
    for (const a of state.catalog.actors) {
      counts[a.category] = (counts[a.category] || 0) + 1;
    }
    const cats = ["all", "realestate", "jobs", "b2b", "ecom", "seo", "security", "ai", "utils"];
    wrap.innerHTML = cats
      .map((cat) => {
        const label = cat === "all" ? t("catAll") : `${CAT_ICONS[cat]} ${t(CAT_KEYS[cat])} (${counts[cat] || 0})`;
        return `<button type="button" class="pill" data-cat="${cat}" aria-pressed="${state.cat === cat}">${esc(label)}</button>`;
      })
      .join("");

    wrap.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cat = btn.dataset.cat;
        renderPills();
        renderCards();
      });
    });
  }

  function filteredActors() {
    if (!state.catalog) return [];
    const q = state.query.trim().toLowerCase();
    return state.catalog.actors.filter((a) => {
      if (state.cat !== "all" && a.category !== state.cat) return false;
      if (!q) return true;
      const loc = a[state.lang] || a.en;
      const hay = `${a.slug} ${a.category} ${loc.name} ${loc.useCase} ${a.en.name} ${a.en.useCase}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderCards() {
    const grid = document.getElementById("actor-grid");
    if (!grid) return;
    const list = filteredActors();
    if (!list.length) {
      grid.innerHTML = `<p class="section-desc">${esc(t("dialogEmpty"))}</p>`;
      return;
    }
    grid.innerHTML = list
      .map((a) => {
        const loc = a[state.lang] || a.en;
        const isFree = a.price === "FREE";
        const saasLabel = a.saas && (a.saas[state.lang] || a.saas.en);
        return `
        <article class="actor-card">
          <div class="actor-card-head">
            <div>
              <h3>${esc(loc.name)}</h3>
              <div class="actor-slug">forgecrawl/${esc(a.slug)}</div>
            </div>
            <div class="badges">
              <span class="badge ${isFree ? "badge-free" : "badge-price"}">${esc(a.price)}</span>
              ${a.standby ? `<span class="badge badge-standby">⚡ Standby &lt;500ms</span>` : ""}
            </div>
          </div>
          ${saasLabel ? `<div class="badges"><span class="badge badge-saas" title="${esc(a.saas.sourceUrl || "")}">${esc(saasLabel)}</span></div>` : ""}
          <p class="actor-usecase">${esc(loc.useCase)}</p>
          <div class="actor-metrics">
            <div><span>${esc(t("metricRows"))}</span><strong>${fmtNum(a.totalRows)}</strong></div>
            <div><span>${esc(t("metricSpeed"))}</span><strong>${a.durationSec ? `${a.durationSec}s` : "—"}</strong></div>
            <div><span>${esc(t("metricCost"))}</span><strong>${a.costUsd ? `$${a.costUsd.toFixed(4)}` : "$0.0000"}</strong></div>
          </div>
          <div class="actor-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-actor="${esc(a.slug)}">${esc(t("btnExplore"))}</button>
            ${a.csvUrl ? `<a class="btn btn-sm" href="${esc(a.csvUrl)}" target="_blank" rel="noopener">${esc(t("btnCsv"))}</a>` : ""}
            <a class="btn btn-sm" href="${esc(a.actorUrl)}" target="_blank" rel="noopener">${esc(t("btnStore"))}</a>
            ${a.n8nUrl ? `<a class="btn btn-sm" href="${esc(a.n8nUrl)}" target="_blank" rel="noopener">${esc(t("btnN8n"))}</a>` : ""}
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-open-actor]").forEach((btn) => {
      btn.addEventListener("click", () => openExplorer(btn.dataset.openActor));
    });
  }

  function renderBenchTable() {
    const tbody = document.getElementById("bench-tbody");
    if (!tbody || !state.catalog) return;

    tbody.innerHTML = state.catalog.actors
      .map((a) => {
        const loc = a[state.lang] || a.en;
        return `
        <tr data-slug="${esc(a.slug)}">
          <td data-value="${esc(a.slug)}">
            <strong>${esc(loc.name)}</strong><br>
            <span class="actor-slug">${esc(a.slug)}</span>
          </td>
          <td data-value="${esc(t(CAT_KEYS[a.category]))}">${esc(CAT_ICONS[a.category] || "")} ${esc(t(CAT_KEYS[a.category]))}</td>
          <td data-value="${esc(a.price)}">${esc(a.price)}${a.standby ? " ⚡" : ""}</td>
          <td class="num" data-value="${a.totalRows}">${fmtNum(a.totalRows)}</td>
          <td class="num" data-value="${a.durationSec}">${a.durationSec ? a.durationSec.toFixed(1) : "0.0"}</td>
          <td class="num" data-value="${a.costUsd}">${Number(a.costUsd || 0).toFixed(4)}</td>
          <td>
            <button type="button" class="btn btn-sm" data-open-actor="${esc(a.slug)}">${esc(t("btnExplore"))}</button>
          </td>
        </tr>`;
      })
      .join("");

    tbody.querySelectorAll("[data-open-actor]").forEach((btn) => {
      btn.addEventListener("click", () => openExplorer(btn.dataset.openActor));
    });

    sortBenchTable(state.sortCol, state.sortDir, false);
  }

  function sortBenchTable(col, dir, announce = true) {
    const table = document.getElementById("bench-table");
    const tbody = document.getElementById("bench-tbody");
    if (!table || !tbody) return;

    const colIndexMap = { slug: 0, category: 1, price: 2, totalRows: 3, durationSec: 4, costUsd: 5 };
    const idx = colIndexMap[col];
    if (idx === undefined) return;

    const numeric = col === "totalRows" || col === "durationSec" || col === "costUsd";
    const collator = new Intl.Collator(state.lang, { numeric: true, sensitivity: "base" });
    const rows = Array.from(tbody.rows);

    rows.sort((ra, rb) => {
      const va = ra.cells[idx].dataset.value ?? ra.cells[idx].textContent.trim();
      const vb = rb.cells[idx].dataset.value ?? rb.cells[idx].textContent.trim();
      const cmp = numeric ? parseFloat(va) - parseFloat(vb) : collator.compare(va, vb);
      return dir === "ascending" ? cmp : -cmp;
    });

    for (const row of rows) {
      if (typeof tbody.moveBefore === "function") {
        tbody.moveBefore(row, null);
      } else {
        tbody.appendChild(row);
      }
    }

    table.querySelectorAll("thead th[data-sort]").forEach((th) => {
      th.setAttribute("aria-sort", th.dataset.sort === col ? dir : "none");
    });

    state.sortCol = col;
    state.sortDir = dir;

    if (announce) {
      const status = document.getElementById("sort-status");
      if (status) {
        status.textContent = t("sortAnnouncement").replace("{col}", col).replace("{dir}", dir);
      }
    }
  }

  async function openExplorer(slug) {
    if (!state.catalog) return;
    const actor = state.catalog.actors.find((a) => a.slug === slug);
    if (!actor) return;

    state.dialogActor = actor;
    const dialog = document.getElementById("explorer-dialog");
    const titleEl = document.getElementById("dialog-title");
    const subEl = document.getElementById("dialog-sub");
    const snippetEl = document.getElementById("dialog-snippet");
    const csvLink = document.getElementById("dialog-csv-link");
    const storeLink = document.getElementById("dialog-store-link");
    const searchEl = document.getElementById("dialog-search");
    const bodyEl = document.getElementById("dialog-table-host");

    const loc = actor[state.lang] || actor.en;
    titleEl.textContent = loc.name;
    subEl.textContent = loc.useCase;
    storeLink.href = actor.actorUrl;
    if (actor.csvUrl) {
      csvLink.href = actor.csvUrl;
      csvLink.hidden = false;
    } else {
      csvLink.hidden = true;
    }

    const curlCmd = actor.standbyUrl
      ? `curl -H "Authorization: Bearer $APIFY_TOKEN" "${actor.standbyUrl}"`
      : `curl -X POST "https://api.apify.com/v2/acts/forgecrawl~${actor.slug}/run-sync-get-dataset-items?token=$APIFY_TOKEN" -H "Content-Type: application/json" -d '{}'`;
    snippetEl.textContent = curlCmd;
    searchEl.value = "";
    bodyEl.innerHTML = `<p class="section-desc">${esc(t("dialogLoading"))}</p>`;

    dialog.showModal();

    if (!actor.dataUrl) {
      state.dialogRows = [];
      bodyEl.innerHTML = `<p class="section-desc">${esc(t("dialogNoData"))}</p>`;
      return;
    }

    try {
      let data = actorCache.get(slug);
      if (!data) {
        const res = await fetch(actor.dataUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        data = await res.json();
        actorCache.set(slug, data);
      }
      state.dialogRows = Array.isArray(data.sampleRows)
        ? data.sampleRows
        : Array.isArray(data.sample)
        ? data.sample
        : [];
      renderDialogTable("");
    } catch {
      state.dialogRows = [];
      bodyEl.innerHTML = `<p class="section-desc">${esc(t("dialogNoData"))}</p>`;
    }
  }

  function renderDialogTable(filterText) {
    const bodyEl = document.getElementById("dialog-table-host");
    const q = filterText.trim().toLowerCase();
    const rows = q
      ? state.dialogRows.filter((r) => JSON.stringify(r).toLowerCase().includes(q))
      : state.dialogRows;

    if (!rows.length) {
      bodyEl.innerHTML = `<p class="section-desc">${esc(t("dialogEmpty"))}</p>`;
      return;
    }

    const cols = Object.keys(rows[0]).slice(0, 8);
    const thead = cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("");
    const tbody = rows
      .slice(0, 60)
      .map((r) => {
        const cells = cols
          .map((c) => {
            const v = r[c];
            const str = typeof v === "object" && v !== null ? JSON.stringify(v) : String(v ?? "");
            if (/^https?:\/\//i.test(str)) {
              return `<td><a href="${esc(str)}" target="_blank" rel="noopener">${esc(str.slice(0, 52))}</a></td>`;
            }
            return `<td title="${esc(str)}">${esc(str.slice(0, 90))}</td>`;
          })
          .join("");
        return `<tr>${cells}</tr>`;
      })
      .join("");

    bodyEl.innerHTML = `
      <div class="sample-table-wrap">
        <table class="sample-table">
          <thead><tr>${thead}</tr></thead>
          <tbody>${tbody}</tbody>
        </table>
      </div>`;
  }

  async function init() {
    state.lang = detectLang();
    applyTheme(localStorage.getItem("fc_theme") || "");

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const cur = document.documentElement.dataset.theme;
        const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
        const next = cur ? (cur === "dark" ? "light" : "dark") : prefersDark ? "light" : "dark";
        applyTheme(next);
      });
    }

    const searchInput = document.getElementById("catalog-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.query = e.target.value;
        renderCards();
      });
    }

    document.querySelectorAll("#bench-table thead th[data-sort] button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const th = btn.closest("th");
        const col = th.dataset.sort;
        const nextDir = state.sortCol === col && state.sortDir === "descending" ? "ascending" : "descending";
        sortBenchTable(col, nextDir, true);
      });
    });

    // Native <dialog closedby="any"> light-dismiss fallback for browsers without closedBy
    const dialog = document.getElementById("explorer-dialog");
    if (dialog && !("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("click", (e) => {
        const rect = dialog.getBoundingClientRect();
        const outside =
          e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
        if (outside) dialog.close();
      });
    }

    const dialogSearch = document.getElementById("dialog-search");
    if (dialogSearch) {
      dialogSearch.addEventListener("input", (e) => renderDialogTable(e.target.value));
    }

    const copyBtn = document.getElementById("dialog-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const txt = document.getElementById("dialog-snippet").textContent;
        try {
          await navigator.clipboard.writeText(txt);
          copyBtn.textContent = t("dialogCopied");
          setTimeout(() => (copyBtn.textContent = t("dialogCopyCurl")), 1600);
        } catch {
          // ignore clipboard error
        }
      });
    }

    applyTranslations();

    // Load live catalog + hourly canary health + 3 Deep Market flagship JSONs
    try {
      const [catRes, healthRes, reRes, b2bRes, ecomRes] = await Promise.all([
        fetch("data/catalog.json"),
        fetch("health.json").catch(() => null),
        fetch("data/deep_realestate.json").catch(() => null),
        fetch("data/deep_b2b_geo.json").catch(() => null),
        fetch("data/deep_ecom_churn.json").catch(() => null)
      ]);
      if (catRes.ok) {
        state.catalog = await catRes.json();
        renderKpis();
        renderHubTiles();
        renderPills();
        renderCards();
        renderBenchTable();
      }
      const deepStudies = [];
      if (reRes && reRes.ok) deepStudies.push({ id: "re", data: await reRes.json() });
      if (b2bRes && b2bRes.ok) deepStudies.push({ id: "b2b", data: await b2bRes.json() });
      if (ecomRes && ecomRes.ok) deepStudies.push({ id: "ecom", data: await ecomRes.json() });
      if (deepStudies.length) {
        state.deepStudies = deepStudies;
        renderDeepStudies();
      }
      if (healthRes && healthRes.ok) {
        const h = await healthRes.json();
        const el = document.getElementById("health-text");
        if (el && h.passed !== undefined && h.total !== undefined) {
          el.textContent = `${h.passed}/${h.total} • ${t("healthOk")}`;
        }
      }
    } catch (err) {
      console.error("Failed to load Observatory catalog:", err);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
