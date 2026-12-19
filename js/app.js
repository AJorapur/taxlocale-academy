/* TaxLocale Academy — vanilla JS single-page app (no build step). */
(function () {
  "use strict";

  const C = window.COUNTRIES;
  const L = window.LESSONS;
  const G = window.GLOSSARY;
  const ST = window.EINV_STATUS;
  const byCode = Object.fromEntries(C.map(c => [c.code, c]));
  const app = document.getElementById("app");
  const TODAY = new Date();
  TODAY.setHours(0, 0, 0, 0);

  /* ---------- persistence ---------- */
  const KEY = "taxlocale.v1";
  const state = Object.assign(
    { lessonsDone: {}, viewed: {}, quizBest: {}, quizzesTaken: 0, checklist: {}, cardsKnown: {}, compare: ["IN", "DE", "US", "JP"], theme: null },
    JSON.parse(localStorage.getItem(KEY) || "{}")
  );
  const save = () => { localStorage.setItem(KEY, JSON.stringify(state)); renderProgressMini(); };

  /* ---------- helpers ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const parseDate = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmtDate = s => parseDate(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const statusBadge = s => `<span class="badge ${ST[s].cls}">${ST[s].label}</span>`;
  const rateText = c => (c.tax.standard == null ? "Varies" : c.tax.standard + "%");
  const currencyDigits = cur => new Intl.NumberFormat("en", { style: "currency", currency: cur }).resolvedOptions().maximumFractionDigits;
  const money = (minor, c) => {
    const d = currencyDigits(c.currency);
    return new Intl.NumberFormat(c.locale, { style: "currency", currency: c.currency }).format(minor / Math.pow(10, d));
  };

  function allMilestones() {
    const list = [];
    C.forEach(c => c.milestones.forEach(m => list.push({ ...m, code: c.code, flag: c.flag, name: c.name })));
    window.REGIONAL_MILESTONES.forEach(m => list.push({ ...m }));
    return list.sort((a, b) => a.date.localeCompare(b.date));
  }
  const upcoming = () => allMilestones().filter(m => parseDate(m.date) >= TODAY);

  /* ---------- router ---------- */
  const routes = {
    "": pageHome, learn: pageLearn, lesson: pageLesson, countries: pageCountries, country: pageCountry,
    compare: pageCompare, flows: pageFlows, timeline: pageTimeline, labs: pageLabs, quiz: pageQuiz, glossary: pageGlossary
  };

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, qs] = raw.split("?");
    const parts = path.split("/").filter(Boolean);
    return { name: parts[0] || "", param: parts[1], query: new URLSearchParams(qs || "") };
  }

  function render() {
    const r = parseHash();
    const page = routes[r.name] || pageHome;
    const out = page(r.param, r.query);
    app.innerHTML = out.html;
    if (out.mount) out.mount();
    const navName = { lesson: "learn", country: "countries" }[r.name] || r.name || "home";
    document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("active", a.dataset.route === navName));
    document.getElementById("sidebar").classList.remove("open");
    window.scrollTo(0, 0);
  }

  /* ---------- pages ---------- */
  function pageHome() {
    const done = Object.keys(state.lessonsDone).length;
    const viewed = Object.keys(state.viewed).length;
    const best = Math.max(0, ...Object.values(state.quizBest));
    const next = L.find(l => !state.lessonsDone[l.id]);
    const up = upcoming().slice(0, 6);
    const groups = Object.keys(ST).map(s => ({ s, list: C.filter(c => c.einv.status === s) }));

    return { html: `
      <section class="hero">
        <h1>Learn global tax & legal mandates, the developer way</h1>
        <p>Understand VAT, GST, sales tax, e-invoicing mandates, invoice rules and locale formats across ${C.length} countries. Everything here is aimed at building software that works in each market.</p>
        <div class="row mt">
          <a class="btn primary" href="${next ? "#/lesson/" + next.id : "#/learn"}">${next ? "▶ Continue learning" : "🎓 Review lessons"}</a>
          <a class="btn" href="#/countries">🗺️ Explore countries</a>
          <a class="btn" href="#/quiz">🏆 Take a quiz</a>
        </div>
      </section>

      <div class="grid grid-4 mb">
        <div class="card stat"><b>${done}/${L.length}</b><span>Lessons completed</span><div class="bar mt"><div style="width:${pct(done, L.length)}%"></div></div></div>
        <div class="card stat"><b>${viewed}/${C.length}</b><span>Countries explored</span><div class="bar mt"><div style="width:${pct(viewed, C.length)}%"></div></div></div>
        <div class="card stat"><b>${best}%</b><span>Best quiz score</span><div class="bar mt"><div style="width:${best}%"></div></div></div>
        <div class="card stat"><b>${upcoming().length}</b><span>Upcoming mandate milestones</span></div>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <h2>${next ? "Up next" : "All lessons complete 🎉"}</h2>
          ${next ? `<a class="lesson-card" href="#/lesson/${next.id}">
              <span class="lesson-icon">${next.icon}</span><h3>${next.title}</h3>
              <span class="muted small">${next.summary}</span><span class="small muted">⏱ ${next.minutes} min</span></a>`
            : `<p class="muted">Test yourself with the <a href="#/quiz">quiz</a> or try the <a href="#/labs">dev labs</a>.</p>`}
        </div>
        <div class="card">
          <div class="row"><h2>Upcoming mandates</h2><span class="spacer"></span><a class="small" href="#/timeline">Full timeline →</a></div>
          <table>${up.map(m => `<tr><td class="small muted" style="white-space:nowrap">${fmtDate(m.date)}</td>
              <td>${m.flag} <b>${m.name}</b><br><span class="small">${m.text}</span></td></tr>`).join("")}</table>
        </div>
      </div>

      <div class="card mt">
        <h2>E-invoicing status around the world</h2>
        <p class="muted small">Click a country to dive in.</p>
        <div class="grid grid-3">
          ${groups.map(g => `<div><div class="mb" style="margin-bottom:8px">${statusBadge(g.s)}</div>
            ${g.list.map(c => `<a class="chip" style="margin:0 6px 6px 0" href="#/country/${c.code}">${c.flag} ${c.name}</a>`).join("") || '<span class="muted small">—</span>'}
          </div>`).join("")}
        </div>
      </div>` };
  }

  function pageLearn() {
    return { html: `
      <h1>Learning path</h1>
      <p class="muted">${L.length} short lessons in two tracks. Each one ends with a mini quiz.</p>
      ${[["foundations", "🎓 Tax & compliance foundations", "From tax fundamentals to system architecture."],
         ["flows", "🔄 Business flows", "Where tax touches selling, buying, logistics and accounting. Pair these lessons with the <a href=\"#/flows\">flow explorer</a>."]]
        .map(([track, title, desc]) => `
        <h2 class="mt">${title}</h2><p class="muted small">${desc}</p>
        <div class="grid grid-3">
          ${L.map((l, i) => ({ l, i })).filter(({ l }) => (l.track || "foundations") === track).map(({ l, i }) => `<a class="card lesson-card" href="#/lesson/${l.id}">
            <div class="row"><span class="lesson-icon">${l.icon}</span><span class="spacer"></span>
            ${state.lessonsDone[l.id] ? '<span class="done-pill">✓ Done</span>' : `<span class="small muted">Lesson ${i + 1}</span>`}</div>
            <h3>${l.title}</h3><span class="muted small">${l.summary}</span>
            <span class="small muted">⏱ ${l.minutes} min · ${l.quiz.length} questions</span></a>`).join("")}
        </div>`).join("")}` };
  }

  function pageLesson(id) {
    const idx = L.findIndex(l => l.id === id);
    if (idx < 0) return pageLearn();
    const l = L[idx], prev = L[idx - 1], next = L[idx + 1];
    return {
      html: `
      <a href="#/learn" class="small">← All lessons</a>
      <div class="row mt"><span class="lesson-icon">${l.icon}</span><h1 style="margin:0">${l.title}</h1></div>
      <p class="muted">Lesson ${idx + 1} of ${L.length} · ⏱ ${l.minutes} min ${state.lessonsDone[l.id] ? '· <span class="done-pill">✓ Completed</span>' : ""}</p>
      <div class="card lesson-body">
        ${l.sections.map(s => `<section><h2>${s.h}</h2>${s.html}</section>`).join("")}
        <div class="takeaways"><b>🔑 Key takeaways</b><ul>${l.takeaways.map(t => `<li>${t}</li>`).join("")}</ul></div>
      </div>
      <div class="card mt"><h2>Check your understanding</h2><div id="lessonQuiz"></div></div>
      <div class="row mt">
        ${prev ? `<a class="btn" href="#/lesson/${prev.id}">← ${prev.title}</a>` : ""}
        <span class="spacer"></span>
        ${next ? `<a class="btn primary" href="#/lesson/${next.id}">Next: ${next.title} →</a>` : `<a class="btn primary" href="#/quiz">Take the final quiz →</a>`}
      </div>`,
      mount() {
        runQuiz(document.getElementById("lessonQuiz"), l.quiz, score => {
          state.lessonsDone[l.id] = true; save();
          return score === l.quiz.length ? "Perfect! Lesson marked complete." : "Lesson marked complete. Review the explanations above.";
        });
      }
    };
  }

  function pageCountries(_, query) {
    const region = query.get("region") || "All";
    const status = query.get("status") || "All";
    const regions = ["All", ...new Set(C.map(c => c.region))];
    const link = (r, s) => `#/countries?region=${encodeURIComponent(r)}&status=${encodeURIComponent(s)}`;
    const list = C.filter(c => (region === "All" || c.region === region) && (status === "All" || c.einv.status === status));
    return {
      html: `
      <h1>Countries</h1>
      <p class="muted">Tax systems, e-invoicing mandates, invoice rules and localization tips for ${C.length} markets.</p>
      <div class="row mt">${regions.map(r => `<a class="chip ${r === region ? "on" : ""}" href="${link(r, status)}">${r}</a>`).join("")}</div>
      <div class="row mt">
        <a class="chip ${status === "All" ? "on" : ""}" href="${link(region, "All")}">All statuses</a>
        ${Object.keys(ST).map(s => `<a class="chip ${s === status ? "on" : ""}" href="${link(region, s)}">${ST[s].label}</a>`).join("")}
        <span class="spacer"></span><input type="text" id="countryFilter" placeholder="Filter by name…" />
      </div>
      <div class="grid grid-3 mt" id="countryGrid">
        ${list.map(c => `<a class="card country-card" href="#/country/${c.code}" data-name="${c.name.toLowerCase()}">
          <div class="row"><span class="flag">${c.flag}</span><div><h3 style="margin:0">${c.name}</h3><span class="small muted">${c.region}</span></div>
          <span class="spacer"></span>${(window.DEEP_DIVES || {})[c.code] ? '<span class="deep-badge">🔍 Deep dive</span>' : ""}${state.viewed[c.code] ? ' <span class="done-pill">✓</span>' : ""}</div>
          <div class="row small"><b>${c.tax.system}</b> · ${rateText(c)} standard</div>
          <div class="row">${statusBadge(c.einv.status)}<span class="small muted">${c.einv.model}</span></div>
        </a>`).join("") || '<p class="muted">No countries match.</p>'}
      </div>`,
      mount() {
        document.getElementById("countryFilter").addEventListener("input", e => {
          const q = e.target.value.toLowerCase();
          document.querySelectorAll("#countryGrid .country-card").forEach(el => { el.style.display = el.dataset.name.includes(q) ? "" : "none"; });
        });
      }
    };
  }

  function countryChecklist(c) {
    const d = currencyDigits(c.currency);
    return [
      `Validate tax IDs: ${c.taxId.name} (${c.taxId.format})`,
      `Tax engine supports ${c.tax.system} rates: ${c.tax.rates.map(r => r.rate + "%").join(", ")} with effective dates`,
      `Currency ${c.currency} with ${d} decimal place${d === 1 ? "" : "s"}; amounts stored in minor units`,
      `Numbers, dates and currency formatted with locale '${c.locale}'`,
      `Invoice template includes: ${c.invoice.slice(0, 3).join("; ")}`,
      c.einv.status === "none" ? "No e-invoicing mandate. Monitor for announcements." : `E-invoicing: ${c.einv.model} via ${c.einv.platform} (${c.einv.formats})`,
      `Filing outputs: ${c.reporting.join("; ")}`,
      `Fiscal year handling: ${c.fiscalYear}`,
      `Privacy compliance: ${c.privacy}`,
      `Archive retention policy: ${c.retention}`,
      ...c.devTips
    ];
  }

  function pageCountry(code, query) {
    const c = byCode[code];
    if (!c) return pageCountries(null, new URLSearchParams());
    state.viewed[code] = true; save();
    const sample = 1234567.891;
    const sampleDate = new Date(2026, 2, 4);
    const fmt = (opts, locale = c.locale) => { try { return new Intl.NumberFormat(locale, opts).format(sample); } catch (e) { return "—"; } };
    const dfmt = (opts, locale = c.locale) => { try { return new Intl.DateTimeFormat(locale, opts).format(sampleDate); } catch (e) { return "—"; } };
    const checks = state.checklist[code] || {};
    const items = countryChecklist(c);

    const tabs = {
      overview: `
        <dl class="kv">
          <dt>Tax system</dt><dd><b>${c.tax.system}</b>: ${c.tax.name}</dd>
          <dt>Standard rate</dt><dd>${rateText(c)}</dd>
          <dt>Tax ID</dt><dd>${c.taxId.name}: <code>${c.taxId.example}</code></dd>
          <dt>E-invoicing</dt><dd>${statusBadge(c.einv.status)} ${c.einv.model}</dd>
          <dt>Currency</dt><dd>${c.currency} · ${money(123456 * Math.pow(10, currencyDigits(c.currency)) / 100, c)}</dd>
          <dt>Locale</dt><dd><code>${c.locale}</code> · ${c.languages}</dd>
          <dt>Fiscal year</dt><dd>${c.fiscalYear}</dd>
          <dt>Data privacy</dt><dd>${c.privacy}</dd>
          <dt>Record retention</dt><dd>${c.retention}</dd>
        </dl>
        <h3 class="mt">💡 Top localization tips</h3>
        ${c.devTips.map(t => `<div class="tip">${t}</div>`).join("")}`,
      tax: `
        <p>${c.tax.notes}</p>
        <div class="rate-list">${c.tax.rates.map(r => `<div class="rate"><b>${r.rate}%</b><div><div>${r.label}</div><div class="small muted">${r.examples}</div></div></div>`).join("")}</div>
        <h3 class="mt">Tax ID</h3>
        <dl class="kv"><dt>Name</dt><dd>${c.taxId.name}</dd><dt>Format</dt><dd>${c.taxId.format}</dd><dt>Example</dt><dd><code>${c.taxId.example}</code></dd></dl>
        <p class="small mt"><a href="#/labs?tab=taxid&c=${c.code}">Try the Tax ID checker →</a></p>`,
      einv: `
        <div class="row mb">${statusBadge(c.einv.status)}<b>${c.einv.model}</b></div>
        <p>${c.einv.summary}</p>
        <dl class="kv"><dt>Platform</dt><dd>${c.einv.platform}</dd><dt>Formats</dt><dd>${c.einv.formats}</dd></dl>
        <h3 class="mt">Milestones</h3>
        <div class="timeline">${c.milestones.map(m => {
          const d = parseDate(m.date);
          return `<div class="tl-item ${d >= TODAY ? "future" : ""}"><div class="tl-date">${fmtDate(m.date)}${d >= TODAY ? " · upcoming" : ""}</div>${m.text}</div>`;
        }).join("")}</div>`,
      invoice: `
        <h3>Invoice requirements</h3><ul class="list-check">${c.invoice.map(i => `<li>${i}</li>`).join("")}</ul>
        <h3 class="mt">Periodic reporting</h3><ul class="list-check">${c.reporting.map(i => `<li>${i}</li>`).join("")}</ul>`,
      formats: `
        <p class="muted small">Live output of your browser's <code>Intl</code> API for <code>${c.locale}</code>, using the number ${sample} and the date 4 March 2026.</p>
        <table>
          <tr><th>What</th><th>Output</th><th>Code</th></tr>
          <tr><td>Number</td><td><b>${fmt({})}</b></td><td><code>new Intl.NumberFormat('${c.locale}')</code></td></tr>
          <tr><td>Currency</td><td><b>${fmt({ style: "currency", currency: c.currency })}</b></td><td><code>{style:'currency', currency:'${c.currency}'}</code></td></tr>
          <tr><td>Percent (19.5%)</td><td><b>${new Intl.NumberFormat(c.locale, { style: "percent", maximumFractionDigits: 1 }).format(0.195)}</b></td><td><code>{style:'percent'}</code></td></tr>
          <tr><td>Short date</td><td><b>${dfmt({ dateStyle: "short" })}</b></td><td><code>{dateStyle:'short'}</code></td></tr>
          <tr><td>Long date</td><td><b>${dfmt({ dateStyle: "long" })}</b></td><td><code>{dateStyle:'long'}</code></td></tr>
          <tr><td>Currency decimals</td><td><b>${currencyDigits(c.currency)}</b></td><td><code>resolvedOptions().maximumFractionDigits</code></td></tr>
        </table>
        <p class="small muted mt">Compare all countries side by side in the <a href="#/labs?tab=formats">Format Lab</a>.</p>`,
      checklist: `
        <p class="muted small">Your localization readiness checklist for ${c.name}. Progress is saved in your browser.</p>
        <div class="row mb"><div class="bar" style="flex:1"><div id="ckBar" style="width:${pct(Object.values(checks).filter(Boolean).length, items.length)}%"></div></div><span class="small" id="ckCount"></span></div>
        <div class="checklist">${items.map((t, i) => `<label><input type="checkbox" data-i="${i}" ${checks[i] ? "checked" : ""}/> <span>${t}</span></label>`).join("")}</div>`,
      sources: `<ul>${c.sources.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a> <span class="small muted">${s.url}</span></li>`).join("")}</ul>
        <p class="callout small">Always confirm rates and dates with the official source before implementing.</p>`
    };
    const tabNames = { overview: "Overview", tax: "Tax & rates", einv: "E-invoicing", invoice: "Invoices & reporting", formats: "Formats", checklist: "Dev checklist", sources: "Sources" };
    // Optional country deep dives (e.g. js/deepdives/india.js) are inserted after "Invoices & reporting"
    const deep = (window.DEEP_DIVES || {})[code] || [];
    const order = ["overview", "tax", "einv", "invoice", ...deep.map(d => d.key), "formats", "checklist", "sources"];
    const mounts = {};
    deep.forEach(d => { tabs[d.key] = d.html(); tabNames[d.key] = "🔍 " + d.name; mounts[d.key] = d.mount; });
    if (deep.length) tabs.invoice += `<div class="tip mt">Want more depth? See ${deep.map(d => `<a href="#/country/${code}?tab=${d.key}">${d.name}</a>`).join(" and ")}.</div>`;
    const startTab = order.includes(query && query.get("tab")) ? query.get("tab") : "overview";

    return {
      html: `
      <a href="#/countries" class="small">← All countries</a>
      <div class="row mt">
        <span class="flag" style="font-size:44px">${c.flag}</span>
        <div><h1 style="margin:0">${c.name}</h1><span class="muted">${c.region} · ${c.tax.system} ${rateText(c)} · ${c.currency}</span></div>
        <span class="spacer"></span>
        <button class="btn" id="addCompare">⚖️ Add to compare</button>
      </div>
      <div class="tabs">${order.map(k => `<button class="tab ${k === startTab ? "on" : ""}" data-tab="${k}">${tabNames[k]}</button>`).join("")}</div>
      <div class="card" id="tabBody">${tabs[startTab]}</div>`,
      mount() {
        const body = document.getElementById("tabBody");
        const bindChecklist = () => {
          const boxes = body.querySelectorAll("input[type=checkbox]");
          if (!boxes.length) return;
          const update = () => {
            const n = Object.values(state.checklist[code] || {}).filter(Boolean).length;
            document.getElementById("ckBar").style.width = pct(n, items.length) + "%";
            document.getElementById("ckCount").textContent = `${n}/${items.length}`;
          };
          boxes.forEach(b => b.addEventListener("change", () => {
            state.checklist[code] = state.checklist[code] || {};
            state.checklist[code][b.dataset.i] = b.checked; save(); update();
          }));
          update();
        };
        document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => {
          document.querySelectorAll(".tab").forEach(x => x.classList.remove("on"));
          t.classList.add("on");
          body.innerHTML = tabs[t.dataset.tab];
          bindChecklist();
          if (mounts[t.dataset.tab]) mounts[t.dataset.tab](body);
        }));
        bindChecklist();
        if (mounts[startTab]) mounts[startTab](body);
        const btn = document.getElementById("addCompare");
        const refresh = () => { btn.textContent = state.compare.includes(code) ? "✓ In compare list" : "⚖️ Add to compare"; };
        refresh();
        btn.addEventListener("click", () => {
          if (state.compare.includes(code)) { location.hash = "#/compare"; return; }
          state.compare = [...state.compare, code].slice(-5); save(); refresh();
        });
      }
    };
  }

  function pageCompare() {
    const sel = state.compare.filter(c => byCode[c]);
    const cols = sel.map(c => byCode[c]);
    const sampleNum = 1234567.89;
    const rows = [
      ["Tax system", c => `<b>${c.tax.system}</b><br><span class="small muted">${c.tax.name}</span>`],
      ["Standard rate", c => `<b>${rateText(c)}</b>`],
      ["Other rates", c => c.tax.rates.map(r => r.rate + "%").join(" · ")],
      ["Tax ID", c => `${c.taxId.name}<br><code>${c.taxId.example}</code>`],
      ["E-invoicing", c => `${statusBadge(c.einv.status)}<br><span class="small">${c.einv.model}</span>`],
      ["Platform", c => c.einv.platform],
      ["Formats", c => c.einv.formats],
      ["Next milestone", c => { const m = c.milestones.find(x => parseDate(x.date) >= TODAY); return m ? `<b>${fmtDate(m.date)}</b><br><span class="small">${m.text}</span>` : '<span class="muted">—</span>'; }],
      ["Reporting", c => c.reporting.join("<br>")],
      ["Fiscal year", c => c.fiscalYear],
      ["Number format", c => `<code>${new Intl.NumberFormat(c.locale).format(sampleNum)}</code>`],
      ["Currency", c => `<code>${new Intl.NumberFormat(c.locale, { style: "currency", currency: c.currency }).format(sampleNum)}</code>`],
      ["Date (4 Mar 2026)", c => `<code>${new Intl.DateTimeFormat(c.locale, { dateStyle: "short" }).format(new Date(2026, 2, 4))}</code>`],
      ["Privacy law", c => c.privacy],
      ["Retention", c => c.retention]
    ];
    return {
      html: `
      <h1>Compare countries</h1>
      <p class="muted">Pick up to 5 countries to compare side by side.</p>
      <div class="row mt">${C.map(c => `<button class="chip ${sel.includes(c.code) ? "on" : ""}" data-code="${c.code}">${c.flag} ${c.name}</button>`).join("")}</div>
      <div class="card mt table-wrap">
        ${cols.length ? `<table>
          <tr><th></th>${cols.map(c => `<th style="min-width:180px"><a href="#/country/${c.code}" style="font-size:1rem;text-transform:none">${c.flag} ${c.name}</a></th>`).join("")}</tr>
          ${rows.map(([label, f]) => `<tr><th>${label}</th>${cols.map(c => `<td>${f(c)}</td>`).join("")}</tr>`).join("")}
        </table>` : '<p class="muted">Select at least one country above.</p>'}
      </div>`,
      mount() {
        document.querySelectorAll(".chip[data-code]").forEach(b => b.addEventListener("click", () => {
          const code = b.dataset.code;
          state.compare = state.compare.includes(code) ? state.compare.filter(x => x !== code) : [...state.compare, code].slice(-5);
          save(); render();
        }));
      }
    };
  }

  /* ---------- business flows ---------- */
  function autoFlowNotes(c, flowId, stepId) {
    const k = flowId + "." + stepId, n = [];
    if (k === "o2c.order" || k === "p2p.po") n.push(`${c.tax.system}: standard rate ${rateText(c)}; tax ID: ${c.taxId.name}`);
    if (k === "o2c.invoice") { n.push(`E-invoicing: ${ST[c.einv.status].label}, ${c.einv.model}${c.einv.status === "none" ? "" : " (" + c.einv.platform + ")"}`); c.invoice.slice(0, 3).forEach(i => n.push(i)); }
    if (k === "p2p.supinv" && ["live", "rolling-out"].includes(c.einv.status)) n.push(`Supplier e-invoices are exchanged via ${c.einv.platform}`);
    if (["o2c.report", "p2p.report", "r2r.returns"].includes(k)) c.reporting.forEach(r => n.push(r));
    if (k === "r2r.post") n.push(`Currency ${c.currency} with ${currencyDigits(c.currency)} decimals`);
    if (k === "r2r.close") n.push(`Fiscal year: ${c.fiscalYear}`);
    if (k === "r2r.archive") n.push(`Retention: ${c.retention}`);
    return n;
  }

  function pageFlows(_, query) {
    const F = window.FLOWS, NOTES = window.FLOW_NOTES, SC = window.SCENARIOS;
    const flow = F.find(f => f.id === query.get("flow")) || F[0];
    const code = byCode[query.get("c")] ? query.get("c") : "";
    const stepId = flow.steps.some(s => s.id === query.get("step")) ? query.get("step") : flow.steps[0].id;
    const c = byCode[code];
    const notesFor = sid => ((NOTES[code] || {})[flow.id] || {})[sid] || [];
    const href = (f, cc, s) => `#/flows?flow=${f}${cc ? "&c=" + cc : ""}${s ? "&step=" + s : ""}`;
    const step = flow.steps.find(s => s.id === stepId);
    const special = notesFor(stepId), auto = c ? autoFlowNotes(c, flow.id, stepId) : [];
    const scen = SC.filter(s => s.flow === flow.id);
    const withNotes = Object.keys(NOTES).filter(k => byCode[k]);

    return {
      html: `
      <h1>Business flows</h1>
      <p class="muted">See where tax and legal rules touch each step of selling, buying, logistics and accounting. Pick a flow, then a country to see its specifics.</p>
      <div class="row mt">${F.map(f => `<a class="chip ${f.id === flow.id ? "on" : ""}" href="${href(f.id, code)}">${f.icon} ${f.name}</a>`).join("")}</div>
      <div class="row mt">
        <label>Country <select id="flowCountry">
          <option value="">🌐 Generic (all countries)</option>
          <optgroup label="With detailed flow notes">${withNotes.map(k => `<option value="${k}" ${k === code ? "selected" : ""}>${byCode[k].flag} ${byCode[k].name}</option>`).join("")}</optgroup>
          <optgroup label="From country profile">${C.filter(x => !NOTES[x.code]).map(x => `<option value="${x.code}" ${x.code === code ? "selected" : ""}>${x.flag} ${x.name}</option>`).join("")}</optgroup>
        </select></label>
        <span class="small muted">${flow.summary}</span>
      </div>

      <div class="flow-track mt">
        ${flow.steps.map((s, i) => `${i ? '<span class="flow-arrow">➜</span>' : ""}
          <a class="flow-step ${s.id === stepId ? "on" : ""}" href="${href(flow.id, code, s.id)}" style="--fc:${flow.color}">
            <span class="fs-icon">${s.icon}</span><span class="fs-name">${s.name}</span>
            ${notesFor(s.id).length ? `<span class="fs-dot" title="Country-specific rules">${c.flag}</span>` : ""}
          </a>`).join("")}
      </div>

      <div class="grid grid-2 mt">
        <div class="card">
          <h2>${step.icon} ${step.name}</h2>
          <p>${step.what}</p>
          <h3 class="mt">Tax & legal touchpoints</h3>
          <ul class="list-check">${step.tax.map(t => `<li>${t}</li>`).join("")}</ul>
        </div>
        <div class="card">
          ${c ? `<h2>${c.flag} ${c.name} specifics</h2>
            ${special.length ? `<ul>${special.map(t => `<li>${t}</li>`).join("")}</ul>` : '<p class="muted small">No step-specific highlights for this country yet.</p>'}
            ${auto.length ? `<h3 class="mt">From the country profile</h3><ul class="small">${auto.map(t => `<li>${t}</li>`).join("")}</ul>` : ""}
            <p class="small mt"><a href="#/country/${c.code}">Open the full ${c.name} profile →</a></p>`
          : `<h2>🌐 Pick a country</h2><p class="muted">Choose a country above to see how its rules apply at this step. Countries with a flag on a step have specific rules there.</p>`}
          <h3 class="mt">Data you need</h3><ul class="small">${step.data.map(t => `<li>${t}</li>`).join("")}</ul>
          <h3>Documents</h3><div class="row">${step.docs.map(d => `<span class="chip" style="cursor:default">${d}</span>`).join("")}</div>
        </div>
      </div>

      ${scen.length ? `<h2 class="mt">🧩 Scenario exercises: ${flow.name}</h2>
        <div class="grid grid-2">${scen.map(s => `<div class="card">
          <div class="row"><span class="flag">${byCode[s.country].flag}</span><h3 style="margin:0">${s.title}</h3></div>
          <p class="small">${s.story}</p>
          <div id="scen-${s.id}"><button class="btn primary" data-scen="${s.id}">Start (${s.questions.length} question${s.questions.length > 1 ? "s" : ""})</button></div>
        </div>`).join("")}</div>` : ""}
      <p class="small muted mt">Lessons for each flow are in <a href="#/learn">Learn → Business flows</a>.</p>`,
      mount() {
        document.getElementById("flowCountry").onchange = e => { location.hash = href(flow.id, e.target.value, stepId); };
        document.querySelectorAll("[data-scen]").forEach(b => b.onclick = () => {
          const s = SC.find(x => x.id === b.dataset.scen);
          runQuiz(document.getElementById("scen-" + s.id), s.questions, (score, total) => score === total ? "🎉 Perfect! You handled this scenario correctly." : "Review the explanations, then try again.");
        });
      }
    };
  }

  function pageTimeline(_, query) {
    const mode = query.get("show") || "upcoming";
    const all = allMilestones();
    const list = mode === "all" ? all : all.filter(m => parseDate(m.date) >= TODAY);
    const soonLimit = new Date(TODAY); soonLimit.setFullYear(soonLimit.getFullYear() + 1);
    let todayShown = false;
    const items = [];
    list.forEach(m => {
      const d = parseDate(m.date);
      if (!todayShown && d >= TODAY) {
        items.push(`<div class="tl-today">Today · ${TODAY.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</div>`);
        todayShown = true;
      }
      const cls = d < TODAY ? "" : d <= soonLimit ? "soon" : "future";
      const link = byCode[m.code] ? `<a href="#/country/${m.code}">${m.flag} ${m.name}</a>` : `${m.flag} ${m.name}`;
      items.push(`<div class="tl-item ${cls}"><div class="tl-date">${fmtDate(m.date)}${cls === "soon" ? " · within 12 months" : ""}</div><b>${link}</b>: ${m.text}</div>`);
    });
    if (!todayShown) items.push(`<div class="tl-today">Today</div>`);
    return { html: `
      <h1>Mandate timeline</h1>
      <p class="muted">E-invoicing, digital reporting and rate-change milestones. <span style="color:var(--warn)">●</span> within 12 months · <span style="color:var(--primary)">●</span> later</p>
      <div class="row mt">
        <a class="chip ${mode === "upcoming" ? "on" : ""}" href="#/timeline?show=upcoming">Upcoming only</a>
        <a class="chip ${mode === "all" ? "on" : ""}" href="#/timeline?show=all">Full history</a>
      </div>
      <div class="card mt"><div class="timeline">${items.join("")}</div></div>` };
  }

  /* ---------- labs ---------- */
  const TAXID_RULES = {
    IN: { re: /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/, hint: "2-digit state + PAN + entity + Z + check" },
    DE: { re: /^DE\d{9}$/ }, FR: { re: /^FR[0-9A-Z]{2}\d{9}$/ }, IT: { re: /^IT\d{11}$/ },
    ES: { re: /^ES[0-9A-Z]\d{7}[0-9A-Z]$/ }, PL: { re: /^PL\d{10}$/ }, BE: { re: /^BE[01]\d{9}$/ },
    GB: { re: /^(GB|XI)(\d{9}|\d{12}|GD\d{3}|HA\d{3})$/ }, US: { re: /^\d{2}-?\d{7}$/ },
    CA: { re: /^\d{9}(RT\d{4})?$/ }, MX: { re: /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/ },
    BR: { re: /^[0-9A-Z]{2}\.?[0-9A-Z]{3}\.?[0-9A-Z]{3}\/?[0-9A-Z]{4}-?\d{2}$/, check: cnpjCheck, checkName: "CNPJ check digits (mod 11)" },
    SA: { re: /^3\d{13}3$/ }, AE: { re: /^\d{15}$/ }, JP: { re: /^T\d{13}$/ },
    CN: { re: /^[0-9A-HJ-NPQRTUWXY]{2}\d{6}[0-9A-HJ-NPQRTUWXY]{10}$/ },
    AU: { re: /^\d{11}$/, check: abnCheck, checkName: "ABN weighted checksum (mod 89)" },
    SG: { re: /^(\d{8}[A-Z]|\d{9}[A-Z]|[TSR]\d{2}[A-Z]{2}\d{4}[A-Z])$/ },
    CZ: { re: /^CZ\d{8,10}$/ }, DK: { re: /^DK\d{8}$/ }, HU: { re: /^(HU\d{8}|\d{8}-\d-\d{2})$/ },
    ID: { re: /^\d{15,16}$/ }, MY: { re: /^[A-Z]{1,2}\d{9,11}$/ }, NO: { re: /^(NO)?\d{9}(MVA)?$/, check: noCheck, checkName: "Organisation number mod-11 check" },
    PK: { re: /^\d{7}-?\d$/ }, PT: { re: /^(PT)?\d{9}$/, check: ptCheck, checkName: "NIF mod-11 check digit" },
    SK: { re: /^SK\d{10}$/ }, KR: { re: /^\d{3}-?\d{2}-?\d{5}$/ }, TR: { re: /^\d{10,11}$/ }, VN: { re: /^\d{10}(-?\d{3})?$/ }
  };
  function noCheck(v) {
    const d = v.replace(/\D/g, "").split("").map(Number), w = [3, 2, 7, 6, 5, 4, 3, 2];
    const r = 11 - (w.reduce((s, x, i) => s + x * d[i], 0) % 11);
    return (r === 11 ? 0 : r) === d[8] && r !== 10;
  }
  function ptCheck(v) {
    const d = v.replace(/\D/g, "").split("").map(Number);
    const r = 11 - (d.slice(0, 8).reduce((s, x, i) => s + x * (9 - i), 0) % 11);
    return (r >= 10 ? 0 : r) === d[8];
  }
  function abnCheck(v) {
    const w = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
    const d = v.split("").map(Number); d[0] -= 1;
    return d.reduce((s, x, i) => s + x * w[i], 0) % 89 === 0;
  }
  function cnpjCheck(v) {
    const s = v.replace(/[./-]/g, "");
    const val = ch => ch.charCodeAt(0) - 48; // official rule, also valid for alphanumeric CNPJ
    const dv = (str, weights) => { const r = str.split("").reduce((a, ch, i) => a + val(ch) * weights[i], 0) % 11; return r < 2 ? 0 : 11 - r; };
    const d1 = dv(s.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
    const d2 = dv(s.slice(0, 12) + d1, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
    return s.slice(12) === `${d1}${d2}`;
  }

  function roundMode(x, mode) {
    // x is in minor units (may have fractions). Guard against float noise.
    const v = Math.round(x * 1e6) / 1e6;
    const sign = v < 0 ? -1 : 1, a = Math.abs(v), f = Math.floor(a), diff = a - f;
    if (mode === "down") return sign * f;
    if (mode === "up") return sign * (diff > 0 ? f + 1 : f);
    if (mode === "even") return sign * (diff > 0.5 ? f + 1 : diff < 0.5 ? f : (f % 2 === 0 ? f : f + 1));
    return sign * (diff >= 0.5 ? f + 1 : f); // half away from zero
  }

  function pageLabs(_, query) {
    const tab = query.get("tab") || "rounding";
    const pre = query.get("c");
    const names = { rounding: "🔢 Rounding lab", formats: "🌐 Format lab", taxid: "🪪 Tax ID checker" };
    return {
      html: `
      <h1>Developer labs</h1>
      <p class="muted">Hands-on experiments with the problems you will hit when localizing.</p>
      <div class="tabs">${Object.keys(names).map(k => `<a class="tab ${k === tab ? "on" : ""}" href="#/labs?tab=${k}">${names[k]}</a>`).join("")}</div>
      <div id="lab"></div>`,
      mount() {
        const el = document.getElementById("lab");
        if (tab === "formats") labFormats(el);
        else if (tab === "taxid") labTaxId(el, pre);
        else labRounding(el, pre);
      }
    };
  }

  function labRounding(el, pre) {
    let c = byCode[pre] || byCode.DE;
    const defaults = d => d === 0
      ? [{ d: "Item A", q: 1, p: 105 }, { d: "Item B", q: 1, p: 105 }, { d: "Item C", q: 1, p: 105 }]
      : [{ d: "Pens", q: 3, p: 0.99 }, { d: "Notebook", q: 1, p: 2.49 }, { d: "Erasers", q: 2, p: 0.45 }];
    let lines = defaults(currencyDigits(c.currency));
    let rate = c.tax.rates.find(r => r.rate > 0)?.rate ?? 10;
    let inclusive = false, mode = "half";

    function draw() {
      const dgt = currencyDigits(c.currency), f = Math.pow(10, dgt);
      let netSum = 0, taxLineSum = 0, grossSum = 0;
      const rowsHtml = lines.map((l, i) => {
        const amt = roundMode(l.q * l.p * f, mode); // line amount in minor units
        let net, tax;
        if (inclusive) { tax = roundMode(amt - amt / (1 + rate / 100), mode); net = amt - tax; grossSum += amt; }
        else { net = amt; tax = roundMode(net * rate / 100, mode); }
        netSum += net; taxLineSum += tax;
        return `<tr>
          <td><input type="text" data-i="${i}" data-k="d" value="${esc(l.d)}" style="width:120px"/></td>
          <td><input type="number" data-i="${i}" data-k="q" value="${l.q}" min="0" step="1" style="width:70px"/></td>
          <td><input type="number" data-i="${i}" data-k="p" value="${l.p}" step="${1 / f}" style="width:100px"/></td>
          <td class="lab-out">${money(amt, c)}</td>
          <td class="lab-out">${money(tax, c)}</td>
          <td><button class="btn" data-del="${i}" title="Remove">✕</button></td></tr>`;
      }).join("");
      let taxTotal;
      if (inclusive) taxTotal = roundMode(grossSum - grossSum / (1 + rate / 100), mode);
      else taxTotal = roundMode(netSum * rate / 100, mode);
      const diff = taxLineSum - taxTotal;

      el.innerHTML = `
        <div class="card">
          <div class="row">
            <label>Country <select id="rc">${C.map(x => `<option value="${x.code}" ${x.code === c.code ? "selected" : ""}>${x.flag} ${x.name} (${x.currency})</option>`).join("")}</select></label>
            <label>Rate <select id="rr">${[...new Set(c.tax.rates.map(r => r.rate))].map(r => `<option ${r === rate ? "selected" : ""}>${r}</option>`).join("")}</select> %</label>
            <label>Prices are <select id="ri"><option value="0" ${!inclusive ? "selected" : ""}>tax-exclusive (net)</option><option value="1" ${inclusive ? "selected" : ""}>tax-inclusive (gross)</option></select></label>
            <label>Rounding <select id="rm">
              <option value="half" ${mode === "half" ? "selected" : ""}>Half away from zero (commercial)</option>
              <option value="even" ${mode === "even" ? "selected" : ""}>Half to even (banker's)</option>
              <option value="down" ${mode === "down" ? "selected" : ""}>Always down (truncate)</option>
              <option value="up" ${mode === "up" ? "selected" : ""}>Always up</option></select></label>
          </div>
          <div class="table-wrap mt"><table>
            <tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Line ${inclusive ? "gross" : "net"}</th><th>Line tax (rounded)</th><th></th></tr>
            ${rowsHtml}
          </table></div>
          <button class="btn mt" id="addLine">+ Add line</button>
        </div>
        <div class="grid grid-2 mt">
          <div class="card"><h3>Method A: round per line, then sum</h3><div class="lab-out" style="font-size:1.4rem">${money(taxLineSum, c)}</div><p class="small muted">Common in many ERPs.</p></div>
          <div class="card"><h3>Method B: round once on the invoice total</h3><div class="lab-out" style="font-size:1.4rem">${money(taxTotal, c)}</div><p class="small muted">Required per rate under Japan's Qualified Invoice System.</p></div>
        </div>
        <div class="card mt">
          ${diff === 0 ? `<span class="diff-good">✓ Both methods agree.</span> Try other prices, quantities or rounding modes. Small unit prices across many lines usually show the effect.`
            : `<span class="diff-bad">⚠ Difference: ${money(Math.abs(diff), c)}</span>. That is enough for a clearance platform to reject the invoice, or for the buyer's input tax to mismatch your reported output tax.`}
          <p class="small muted mt">Amounts are computed in integer minor units (${c.currency} has ${dgt} decimal${dgt === 1 ? "" : "s"}). Never use floating point for money.</p>
        </div>`;

      el.querySelector("#rc").onchange = e => { c = byCode[e.target.value]; rate = c.tax.rates.find(r => r.rate > 0)?.rate ?? 0; lines = defaults(currencyDigits(c.currency)); draw(); };
      el.querySelector("#rr").onchange = e => { rate = Number(e.target.value); draw(); };
      el.querySelector("#ri").onchange = e => { inclusive = e.target.value === "1"; draw(); };
      el.querySelector("#rm").onchange = e => { mode = e.target.value; draw(); };
      el.querySelector("#addLine").onclick = () => { lines.push({ d: "New item", q: 1, p: dgt ? 0.15 : 15 }); draw(); };
      el.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { lines.splice(Number(b.dataset.del), 1); draw(); });
      el.querySelectorAll("input[data-i]").forEach(inp => inp.onchange = () => {
        const l = lines[inp.dataset.i];
        l[inp.dataset.k] = inp.dataset.k === "d" ? inp.value : Number(inp.value) || 0;
        draw();
      });
    }
    draw();
  }

  function labFormats(el) {
    const extras = [
      { name: "Japan: imperial era calendar", locale: "ja-JP-u-ca-japanese", currency: "JPY" },
      { name: "Saudi Arabia: Hijri (Umm al-Qura) calendar", locale: "ar-SA-u-ca-islamic-umalqura", currency: "SAR" },
      { name: "Saudi Arabia: Latin digits, Gregorian", locale: "ar-SA-u-nu-latn-ca-gregory", currency: "SAR" },
      { name: "Thailand: Buddhist calendar", locale: "th-TH", currency: "THB" },
      { name: "Iran: Persian calendar", locale: "fa-IR", currency: "IRR" },
      { name: "Switzerland: apostrophe grouping", locale: "de-CH", currency: "CHF" },
      { name: "Canada: French", locale: "fr-CA", currency: "CAD" },
      { name: "Kuwait: 3-decimal currency", locale: "ar-KW-u-nu-latn", currency: "KWD" }
    ];
    let num = 1234567.891, date = new Date().toISOString().slice(0, 10);
    function draw() {
      const d = parseDate(date);
      const safe = fn => { try { return fn(); } catch (e) { return "—"; } };
      const row = (flag, name, locale, cur) => `<tr>
        <td>${flag} ${name}<br><code class="small">${locale}</code></td>
        <td class="lab-out" dir="auto">${safe(() => new Intl.NumberFormat(locale).format(num))}</td>
        <td class="lab-out" dir="auto">${safe(() => new Intl.NumberFormat(locale, { style: "currency", currency: cur }).format(num))}</td>
        <td class="lab-out" dir="auto">${safe(() => new Intl.DateTimeFormat(locale, { dateStyle: "short" }).format(d))}</td>
        <td class="lab-out" dir="auto">${safe(() => new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(d))}</td></tr>`;
      el.innerHTML = `
        <div class="card">
          <div class="row">
            <label>Number <input type="number" id="fn" value="${num}" step="any" style="width:170px"/></label>
            <label>Date <input type="date" id="fd" value="${date}"/></label>
            <span class="small muted">Rendered live by your browser's Intl API (CLDR data).</span>
          </div>
        </div>
        <div class="card mt table-wrap"><table>
          <tr><th>Country / locale</th><th>Number</th><th>Currency</th><th>Short date</th><th>Full date</th></tr>
          ${C.map(c => row(c.flag, c.name, c.locale, c.currency)).join("")}
          <tr><th colspan="5">Interesting variations</th></tr>
          ${extras.map(x => row("✨", x.name, x.locale, x.currency)).join("")}
        </table></div>
        <div class="tip mt">Look at Spain and Poland: 4-digit numbers are not grouped. India groups in lakhs. Saudi Arabia (ar-SA) uses Arabic-Indic digits, and the Hijri calendar must be requested explicitly. The yen has no decimals, the Kuwaiti dinar has three.</div>`;
      el.querySelector("#fn").onchange = e => { num = Number(e.target.value); draw(); };
      el.querySelector("#fd").onchange = e => { if (e.target.value) { date = e.target.value; draw(); } };
    }
    draw();
  }

  function labTaxId(el, pre) {
    let code = byCode[pre] ? pre : "IN";
    function draw(value) {
      const c = byCode[code], rule = TAXID_RULES[code];
      const v = (value ?? c.taxId.example).toUpperCase().replace(/\s+/g, "");
      let result = "";
      if (v) {
        const fmtOk = rule.re.test(v);
        const chkOk = fmtOk && rule.check ? rule.check(v) : null;
        result = `<p>${fmtOk ? '<span class="diff-good">✓ Format valid</span>' : '<span class="diff-bad">✕ Format invalid</span>'}
          ${rule.check ? (fmtOk ? (chkOk ? ` · <span class="diff-good">✓ ${rule.checkName} passed</span>` : ` · <span class="diff-bad">✕ ${rule.checkName} failed</span>`) : "") : ""}</p>
          <p class="small muted">Pattern: <code>${esc(rule.re.source)}</code></p>`;
      }
      el.innerHTML = `
        <div class="card">
          <div class="row">
            <label>Country <select id="tc">${C.map(x => `<option value="${x.code}" ${x.code === code ? "selected" : ""}>${x.flag} ${x.name}: ${x.taxId.name}</option>`).join("")}</select></label>
            <label>Tax ID <input type="text" id="tv" value="${esc(value ?? c.taxId.example)}" style="width:240px"/></label>
          </div>
          <p class="small muted mt">Expected: ${c.taxId.format}. Example: <code>${c.taxId.example}</code></p>
          <div id="tres">${result}</div>
        </div>
        <div class="tip mt">Format checks only catch typos. In production, also verify that the ID <b>exists and is active</b> using official services: EU VIES for EU VAT numbers, the GST portal for India, ABN Lookup for Australia, HMRC's API for the UK.</div>`;
      el.querySelector("#tc").onchange = e => { code = e.target.value; draw(); };
      const inp = el.querySelector("#tv");
      inp.oninput = () => { const pos = inp.selectionStart; draw(inp.value); const n = el.querySelector("#tv"); n.focus(); n.setSelectionRange(pos, pos); };
    }
    draw();
  }

  /* ---------- quiz ---------- */
  function generateCountryQuestions() {
    const qs = [];
    const withRate = C.filter(c => c.tax.standard != null);
    withRate.forEach(c => {
      const wrong = shuffle([...new Set(withRate.map(x => x.tax.standard).filter(r => r !== c.tax.standard))]).slice(0, 3);
      qs.push(mk(`What is the standard ${c.tax.system} rate in ${c.flag} ${c.name}?`, c.tax.standard + "%", wrong.map(r => r + "%"), `${c.name}: ${c.tax.name}, standard rate ${c.tax.standard}%.`));
    });
    C.forEach(c => {
      const others = shuffle(C.filter(x => x.code !== c.code)).slice(0, 3);
      qs.push(mk(`Which country uses the tax identifier "${c.taxId.name}"?`, `${c.flag} ${c.name}`, others.map(o => `${o.flag} ${o.name}`), `Format: ${c.taxId.format}.`));
      const statuses = Object.keys(ST).filter(s => s !== c.einv.status);
      qs.push(mk(`What is the e-invoicing status in ${c.flag} ${c.name} (late 2026)?`, ST[c.einv.status].label, shuffle(statuses).slice(0, 3).map(s => ST[s].label), c.einv.summary));
      if (c.einv.status !== "none") {
        const plats = shuffle(C.filter(x => x.code !== c.code && x.einv.status !== "none")).slice(0, 3).map(x => x.einv.platform);
        qs.push(mk(`Which e-invoicing platform/system belongs to ${c.flag} ${c.name}?`, c.einv.platform, plats, c.einv.summary));
      }
    });
    return qs;
    function mk(q, correct, wrong, explain) {
      const options = shuffle([correct, ...wrong]);
      return { q, options, answer: options.indexOf(correct), explain };
    }
  }

  function runQuiz(container, questions, onFinish) {
    let i = 0, score = 0;
    const wrong = [];
    function step() {
      if (i >= questions.length) {
        const msg = onFinish ? onFinish(score, questions.length) : "";
        container.innerHTML = `
          <h2>${score}/${questions.length} correct (${pct(score, questions.length)}%)</h2>
          <p>${msg || ""}</p>
          ${wrong.length ? `<h3 class="mt">Review</h3>${wrong.map(w => `<div class="explain mb"><b>${w.q}</b><br>✓ ${w.options[w.answer]}<br><span class="small muted">${w.explain}</span></div>`).join("")}` : ""}
          <button class="btn primary mt" id="qRetry">↻ Try again</button>`;
        container.querySelector("#qRetry").onclick = () => { i = 0; score = 0; wrong.length = 0; step(); };
        return;
      }
      const q = questions[i];
      container.innerHTML = `
        <div class="row small muted"><span>Question ${i + 1} of ${questions.length}</span><span class="spacer"></span><span>Score: ${score}</span></div>
        <div class="bar mt"><div style="width:${pct(i, questions.length)}%"></div></div>
        <h3 class="mt">${q.q}</h3>
        <div class="q-options">${q.options.map((o, k) => `<button class="q-opt" data-k="${k}">${o}</button>`).join("")}</div>
        <div id="qExplain"></div>`;
      container.querySelectorAll(".q-opt").forEach(b => b.onclick = () => {
        const k = Number(b.dataset.k), ok = k === q.answer;
        if (ok) score++; else wrong.push(q);
        container.querySelectorAll(".q-opt").forEach(x => { x.disabled = true; });
        container.querySelector(`.q-opt[data-k="${q.answer}"]`).classList.add("correct");
        if (!ok) b.classList.add("wrong");
        container.querySelector("#qExplain").innerHTML = `<div class="explain">${ok ? "✅ Correct!" : "❌ Not quite."} ${q.explain}</div>
          <button class="btn primary mt" id="qNext">${i + 1 < questions.length ? "Next →" : "See results"}</button>`;
        container.querySelector("#qNext").onclick = () => { i++; step(); };
      });
    }
    step();
  }

  function pageQuiz(_, query) {
    const mode = query.get("mode");
    const modes = {
      lessons: { name: "📚 Concepts", desc: "Questions from all lessons" },
      countries: { name: "🗺️ Countries", desc: "Rates, tax IDs, mandates and platforms" },
      mixed: { name: "🎲 Mixed challenge", desc: "A bit of everything" }
    };
    if (!mode || !modes[mode]) {
      return { html: `
        <h1>Quiz</h1><p class="muted">10 random questions per round. Your best scores are saved.</p>
        <div class="grid grid-3 mt">${Object.entries(modes).map(([k, m]) => `
          <a class="card lesson-card" href="#/quiz?mode=${k}"><h2>${m.name}</h2><span class="muted">${m.desc}</span>
          <span class="small">Best: <b>${state.quizBest[k] ?? 0}%</b></span></a>`).join("")}</div>
        <p class="small muted mt">Quizzes completed: ${state.quizzesTaken}</p>` };
    }
    const lessonQs = L.flatMap(l => l.quiz);
    const pool = mode === "lessons" ? lessonQs : mode === "countries" ? generateCountryQuestions() : [...shuffle(lessonQs).slice(0, 5), ...shuffle(generateCountryQuestions()).slice(0, 5)];
    const qs = shuffle(pool).slice(0, 10);
    return {
      html: `<a href="#/quiz" class="small">← Quiz modes</a><h1 class="mt">${modes[mode].name}</h1><div class="card" id="quizBox"></div>`,
      mount() {
        runQuiz(document.getElementById("quizBox"), qs, (score, total) => {
          const p = pct(score, total);
          state.quizzesTaken++;
          const prev = state.quizBest[mode] ?? 0;
          if (p > prev) state.quizBest[mode] = p;
          save();
          return p > prev ? `🏆 New personal best! (previous ${prev}%)` : `Your best: ${prev}%`;
        });
      }
    };
  }

  /* ---------- glossary: learning cards ---------- */
  const GCATS = {
    basics: { name: "Tax basics", icon: "🧾", link: "#/lesson/indirect-tax-101" },
    einv: { name: "E-invoicing & reporting", icon: "⚡", link: "#/lesson/einvoicing-models" },
    country: { name: "Country systems", icon: "🗺️" },
    flows: { name: "Business flows", icon: "🔄", link: "#/flows" },
    loc: { name: "Localization & data", icon: "🌐", link: "#/lesson/locale-formats" }
  };
  const GMETA = {
    "VAT": ["basics"], "GST": ["basics"], "Sales tax": ["basics"], "Input tax": ["basics"], "Output tax": ["basics"],
    "Reverse charge": ["basics"], "Place of supply": ["basics"], "Zero-rated": ["basics"], "Exempt": ["basics"], "Tax point": ["basics"],
    "Credit note": ["basics"], "Withholding tax": ["basics"], "Cash accounting": ["basics"], "Split payment": ["basics"],
    "E-invoice": ["einv"], "CTC": ["einv"], "Clearance": ["einv"], "Post-audit": ["einv"], "Peppol": ["einv"], "Access Point": ["einv"],
    "5-corner model": ["einv"], "EN 16931": ["einv"], "UBL": ["einv"], "CII": ["einv"], "SAF-T": ["einv"],
    "Factur-X / ZUGFeRD": ["country", "FR"], "XRechnung": ["country", "DE"], "SdI": ["country", "IT"], "FatturaPA": ["country", "IT"],
    "CFDI": ["country", "MX"], "PAC": ["country", "MX"], "NF-e": ["country", "BR"], "CBS / IBS": ["country", "BR"], "KSeF": ["country", "PL"],
    "IRN": ["country", "IN"], "FATOORA": ["country", "SA"], "Fapiao": ["country", "CN"], "QIS": ["country", "JP"], "MTD": ["country", "GB"],
    "SII": ["country", "ES"], "VeriFactu": ["country", "ES"], "OSS": ["country", "EU"], "ViDA": ["country", "EU"],
    "Economic nexus": ["country", "US"], "Use tax": ["country", "US"], "HSN code": ["country", "IN"], "SAC code": ["country", "IN"],
    "CGST / SGST": ["country", "IN"], "UTGST": ["country", "IN"], "IGST": ["country", "IN"], "E-way bill": ["country", "IN"], "LUT": ["country", "IN"],
    "HST": ["country", "CA"], "QST": ["country", "CA"], "PST": ["country", "CA"], "ICMS": ["country", "BR"], "Por dentro": ["country", "BR"],
    "CFOP": ["country", "BR"], "NCM": ["country", "BR"], "DIFAL": ["country", "BR"],
    "Order to cash (O2C)": ["flows"], "Procure to pay (P2P)": ["flows"], "Record to report (R2R)": ["flows"], "Three-way match": ["flows"],
    "Goods receipt": ["flows"], "Landed cost": ["flows"], "Incoterms": ["flows"], "Proof of export": ["flows"], "Delivery note": ["flows"],
    "ISO 4217": ["loc"], "CLDR": ["loc"],
    "Gross-to-net": ["flows"], "PAYE / RTI": ["country", "GB"], "Single Touch Payroll": ["country", "AU"], "eSocial": ["country", "BR"],
    "Fiscalization": ["flows"], "TSE": ["country", "DE"], "Z-report": ["flows"], "Tax depreciation": ["flows"], "Capital goods scheme": ["basics"],
    "ISO 20022": ["loc"], "SEPA": ["country", "EU"], "IBAN": ["loc"], "Confirmation of payee": ["flows"],
    "Transfer pricing": ["flows"], "Arm's length principle": ["flows"], "CbCR": ["basics"], "Pillar Two": ["basics"], "Deferred tax": ["flows"],
    "Tax instalments": ["flows"], "OIDAR": ["country", "IN"], "Deemed supplier": ["basics"], "Job work": ["country", "IN"], "Excise duty": ["basics"],
    "EMCS": ["country", "EU"], "Per diem": ["flows"], "Fringe benefits tax": ["country", "AU"]
  };
  function gInfo(g) {
    const [cat = "basics", cc] = GMETA[g.term] || [];
    const country = byCode[cc];
    const flag = country ? country.flag : cc === "EU" ? "🇪🇺" : "";
    const link = country ? `#/country/${cc}` : GCATS[cat].link || "";
    const linkText = country ? `${country.name} profile →` : cat === "flows" ? "Business flows →" : "Related lesson →";
    return { cat, flag, link, linkText, known: !!state.cardsKnown[g.term] };
  }

  function pageGlossary(_, query) {
    state.cardsKnown = state.cardsKnown || {};
    const q0 = query.get("q") || "";
    const view = query.get("view") || "grid";
    const cat = GCATS[query.get("cat")] ? query.get("cat") : "all";
    const show = ["learning", "known"].includes(query.get("show")) ? query.get("show") : "all";
    const knownCount = G.filter(g => state.cardsKnown[g.term]).length;
    const link = (c, s, v = "grid") => `#/glossary?view=${v}${c !== "all" ? "&cat=" + c : ""}${s !== "all" ? "&show=" + s : ""}`;
    const inScope = g => (cat === "all" || gInfo(g).cat === cat) && (show === "all" || (show === "known") === !!state.cardsKnown[g.term]);
    const header = `
      <div class="row"><h1 style="margin:0">Learning cards</h1><span class="spacer"></span>
        ${view === "study" ? `<a class="btn" href="${link(cat, show)}">🗂️ All cards</a>` : `<a class="btn primary" href="${link(cat, show === "all" ? "learning" : show, "study")}">🃏 Study mode</a>`}
        ${view === "list" ? `<a class="btn" href="${link(cat, show)}">🗂️ Cards</a>` : `<a class="btn" href="${link(cat, show, "list")}">📋 List</a>`}
      </div>
      <div class="row mt"><div class="bar" style="flex:1;max-width:420px"><div style="width:${pct(knownCount, G.length)}%;background:var(--good)"></div></div>
        <span class="small"><b>${knownCount}</b> of ${G.length} mastered</span>
        ${knownCount ? '<button class="btn small" id="gReset">↺ Reset</button>' : ""}</div>
      <div class="row mt">
        <a class="chip ${cat === "all" ? "on" : ""}" href="${link("all", show, view)}">All (${G.length})</a>
        ${Object.entries(GCATS).map(([k, c]) => `<a class="chip ${k === cat ? "on" : ""}" href="${link(k, show, view)}">${c.icon} ${c.name} (${G.filter(g => gInfo(g).cat === k).length})</a>`).join("")}
      </div>
      <div class="row mt">
        ${[["all", "All"], ["learning", "↻ Still learning"], ["known", "✓ Mastered"]].map(([k, n]) => `<a class="chip ${k === show ? "on" : ""}" href="${link(cat, k, view)}">${n}</a>`).join("")}
        ${view !== "study" ? `<span class="spacer"></span><input type="text" id="gq" placeholder="Search terms…" value="${esc(q0)}" style="width:220px"/>` : ""}
      </div>`;
    const bindReset = () => { const r = document.getElementById("gReset"); if (r) r.onclick = () => { state.cardsKnown = {}; save(); render(); }; };
    const bindSearch = sel => {
      const inp = document.getElementById("gq"); if (!inp) return;
      const f = () => { const q = inp.value.toLowerCase(); document.querySelectorAll(sel).forEach(el => { el.style.display = el.dataset.t.includes(q) ? "" : "none"; }); };
      inp.oninput = f; f();
    };

    /* Study mode: one card at a time */
    if (view === "study") {
      let deck = shuffle(G.filter(inScope)), idx = 0;
      return {
        html: header + `
          <p class="muted small mt">Tap the card to flip it. Mark each one, and mastered cards drop out of "Still learning". Keys: ← → to move, space to flip.</p>
          <div id="studyBox"></div>`,
        mount() {
          bindReset();
          const box = document.getElementById("studyBox");
          const draw = () => {
            if (!deck.length) {
              box.innerHTML = `<div class="card mt" style="text-align:center"><h2>🎉 Nothing left here</h2><p class="muted">${show === "learning" ? "You've mastered every card in this set!" : "No cards match this filter."}</p>
                <a class="btn" href="${link(cat, "all", "study")}">Study all cards</a></div>`;
              return;
            }
            const g = deck[idx], info = gInfo(g);
            box.innerHTML = `
              <div class="flashcard mt" id="fc"><div class="flash-inner">
                <div class="flash-face front"><div><div class="small muted">${GCATS[info.cat].icon} ${GCATS[info.cat].name} ${info.flag}</div><div>${g.term}</div></div></div>
                <div class="flash-face back"><div>${g.def}${info.link ? `<div class="small mt"><a href="${info.link}">${info.linkText}</a></div>` : ""}</div></div>
              </div></div>
              <div class="row mt" style="justify-content:center">
                <button class="btn" id="fcPrev">←</button>
                <button class="btn know-no" id="fcLearn">↻ Still learning</button>
                <button class="btn know-yes" id="fcKnow">✓ I know this</button>
                <button class="btn" id="fcNext">→</button>
              </div>
              <p class="small muted" style="text-align:center">${idx + 1} / ${deck.length} ${info.known ? "· ✓ mastered" : ""}</p>`;
            const card = box.querySelector("#fc");
            card.onclick = e => { if (!e.target.closest("a")) card.classList.toggle("flipped"); };
            box.querySelector("#fcPrev").onclick = () => { idx = (idx - 1 + deck.length) % deck.length; draw(); };
            box.querySelector("#fcNext").onclick = () => { idx = (idx + 1) % deck.length; draw(); };
            box.querySelector("#fcKnow").onclick = () => {
              state.cardsKnown[g.term] = true; save();
              if (show === "learning") { deck.splice(idx, 1); if (idx >= deck.length) idx = 0; } else idx = (idx + 1) % deck.length;
              draw();
            };
            box.querySelector("#fcLearn").onclick = () => {
              delete state.cardsKnown[g.term]; save();
              if (show === "known") { deck.splice(idx, 1); if (idx >= deck.length) idx = 0; } else idx = (idx + 1) % deck.length;
              draw();
            };
          };
          const keys = e => {
            if (!document.getElementById("studyBox")) return document.removeEventListener("keydown", keys);
            const b = id => document.getElementById(id);
            if (e.key === "ArrowRight" && b("fcNext")) b("fcNext").click();
            if (e.key === "ArrowLeft" && b("fcPrev")) b("fcPrev").click();
            if (e.key === " " && e.target === document.body && b("fc")) { e.preventDefault(); b("fc").classList.toggle("flipped"); }
          };
          document.addEventListener("keydown", keys);
          draw();
        }
      };
    }

    const items = G.filter(inScope).sort((a, b) => a.term.localeCompare(b.term));
    const dataT = g => esc((g.term + " " + g.def).toLowerCase());

    /* List view */
    if (view === "list") {
      return {
        html: header + `<div class="card mt"><dl class="kv" id="glist">${items.map(g => `<dt data-t="${dataT(g)}"><b style="color:var(--text)">${gInfo(g).known ? "✓ " : ""}${g.term}</b> ${gInfo(g).flag}</dt><dd data-t="${dataT(g)}">${g.def}</dd>`).join("")}</dl></div>`,
        mount() { bindReset(); bindSearch("#glist [data-t]"); }
      };
    }

    /* Grid of flip cards (default) */
    return {
      html: header + `
        <p class="muted small mt">Tap a card to reveal the meaning, then mark whether you know it.</p>
        <div class="gcard-grid mt" id="gGrid">
          ${items.map(g => { const info = gInfo(g); return `
            <div class="gcard ${info.known ? "known" : ""}" data-t="${dataT(g)}" data-term="${esc(g.term)}">
              <div class="gcard-inner">
                <div class="gcard-face gfront">
                  <div class="gcard-top"><span>${GCATS[info.cat].icon} ${GCATS[info.cat].name}</span><span>${info.flag}</span></div>
                  <div class="gcard-term">${g.term}</div>
                  <div class="gcard-hint">${info.known ? "✓ Mastered" : "Tap to reveal"}</div>
                </div>
                <div class="gcard-face gback">
                  <div class="gcard-term small-term">${g.term}</div>
                  <div class="gcard-def">${g.def}</div>
                  <div class="gcard-actions">
                    ${info.link ? `<a href="${info.link}" class="small">${info.linkText}</a>` : "<span></span>"}
                    <span><button class="btn small know-no" data-act="learn">↻</button> <button class="btn small know-yes" data-act="know">✓ Know</button></span>
                  </div>
                </div>
              </div>
            </div>`; }).join("") || '<p class="muted">No cards match this filter.</p>'}
        </div>`,
      mount() {
        bindReset(); bindSearch("#gGrid .gcard");
        document.querySelectorAll("#gGrid .gcard").forEach(card => {
          card.addEventListener("click", e => {
            if (e.target.closest("a")) return;
            const act = e.target.closest("[data-act]");
            if (act) {
              e.stopPropagation();
              const t = card.dataset.term;
              if (act.dataset.act === "know") state.cardsKnown[t] = true; else delete state.cardsKnown[t];
              save();
              card.classList.toggle("known", !!state.cardsKnown[t]);
              card.querySelector(".gcard-hint").textContent = state.cardsKnown[t] ? "✓ Mastered" : "Tap to reveal";
              card.classList.remove("flipped");
              const n = G.filter(g => state.cardsKnown[g.term]).length;
              document.querySelector("#app .bar > div").style.width = pct(n, G.length) + "%";
              document.querySelector("#app .bar + span").innerHTML = `<b>${n}</b> of ${G.length} mastered`;
              if (show !== "all") setTimeout(() => { card.style.display = "none"; }, 250);
              return;
            }
            card.classList.toggle("flipped");
          });
        });
      }
    };
  }

  /* ---------- global search ---------- */
  function setupSearch() {
    const input = document.getElementById("globalSearch");
    const box = document.getElementById("searchResults");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) { box.classList.remove("open"); return; }
      const res = [];
      C.forEach(c => {
        const hay = [c.name, c.code, c.tax.system, c.tax.name, c.taxId.name, c.einv.platform, c.einv.formats].join(" ").toLowerCase();
        if (hay.includes(q)) res.push(`<a href="#/country/${c.code}">${c.flag} ${c.name} <small>· ${c.tax.system} ${rateText(c)} · ${c.einv.platform}</small></a>`);
      });
      L.forEach(l => { if ((l.title + " " + l.summary).toLowerCase().includes(q)) res.push(`<a href="#/lesson/${l.id}">${l.icon} ${l.title} <small>· lesson</small></a>`); });
      G.forEach(g => { if ((g.term + " " + g.def).toLowerCase().includes(q)) res.push(`<a href="#/glossary?q=${encodeURIComponent(g.term)}">📖 ${g.term} <small>· ${g.def.slice(0, 70)}…</small></a>`); });
      box.innerHTML = res.slice(0, 12).join("") || `<a><small>No results for “${esc(q)}”</small></a>`;
      box.classList.add("open");
    });
    box.addEventListener("click", () => { box.classList.remove("open"); input.value = ""; });
    document.addEventListener("click", e => { if (!e.target.closest(".search")) box.classList.remove("open"); });
  }

  /* ---------- chrome ---------- */
  function renderProgressMini() {
    const done = Object.keys(state.lessonsDone).length;
    document.getElementById("progressMini").innerHTML = `Learning progress: ${pct(done, L.length)}%<div class="bar" style="margin-top:6px"><div style="width:${pct(done, L.length)}%"></div></div>`;
  }
  function setupTheme() {
    const apply = () => {
      const dark = state.theme ? state.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    };
    document.getElementById("themeToggle").onclick = () => {
      state.theme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"; save(); apply();
    };
    apply();
  }

  window.TLA = { runQuiz, esc };
  document.getElementById("menuBtn").onclick = () => document.getElementById("sidebar").classList.toggle("open");
  window.addEventListener("hashchange", render);
  setupTheme(); setupSearch(); renderProgressMini(); render();
})();
