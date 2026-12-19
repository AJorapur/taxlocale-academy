/*
 * United States deep dive: economic nexus, rates & sourcing, product taxability.
 * Thresholds and rates are INDICATIVE (late 2026) and change frequently.
 * Check each state's Department of Revenue before relying on them.
 */
(function () {
  "use strict";

  /* Economic nexus thresholds (annual, typically prior or current calendar year).
     txn = transaction-count alternative (null = none); and = both tests must be met. */
  const NEXUS = [
    { st: "CA", name: "California", sales: 500000, txn: null, rate: 7.25 },
    { st: "TX", name: "Texas", sales: 500000, txn: null, rate: 6.25 },
    { st: "NY", name: "New York", sales: 500000, txn: 100, and: true, rate: 4 },
    { st: "FL", name: "Florida", sales: 100000, txn: null, rate: 6 },
    { st: "WA", name: "Washington", sales: 100000, txn: null, rate: 6.5 },
    { st: "IL", name: "Illinois", sales: 100000, txn: null, rate: 6.25 },
    { st: "PA", name: "Pennsylvania", sales: 100000, txn: null, rate: 6 },
    { st: "GA", name: "Georgia", sales: 100000, txn: 200, rate: 4 },
    { st: "NJ", name: "New Jersey", sales: 100000, txn: 200, rate: 6.625 },
    { st: "OH", name: "Ohio", sales: 100000, txn: 200, rate: 5.75 },
    { st: "MI", name: "Michigan", sales: 100000, txn: 200, rate: 6 },
    { st: "NC", name: "North Carolina", sales: 100000, txn: null, rate: 4.75 },
    { st: "CO", name: "Colorado", sales: 100000, txn: null, rate: 2.9 },
    { st: "AZ", name: "Arizona", sales: 100000, txn: null, rate: 5.6 },
    { st: "AL", name: "Alabama", sales: 250000, txn: null, rate: 4 },
    { st: "MS", name: "Mississippi", sales: 250000, txn: null, rate: 7 }
  ];
  const usd = v => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(v);
  const usd2 = v => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v);

  /* ---------------- Nexus tab ---------------- */
  function nexusHtml() {
    return `
      <h2>Nexus: when must you collect a state's sales tax?</h2>
      <p>A seller must register, collect and file in a state only once it has <b>nexus</b> (a sufficient connection) there. There are two kinds:</p>
      <div class="grid grid-2">
        <div class="card inset"><h3>🏢 Physical nexus</h3><p>Offices, employees, contractors, warehouses or inventory in the state. Inventory in an Amazon FBA warehouse counts too! Trade-show attendance can count in some states.</p></div>
        <div class="card inset"><h3>📈 Economic nexus</h3><p>Since <b>South Dakota v. Wayfair (2018)</b>, states can require remote sellers to collect once their <b>sales into the state</b> pass a threshold, even with no physical presence. All 45 sales-tax states plus DC now have such rules.</p></div>
      </div>

      <h3 class="mt">Things that trip developers up</h3>
      <ul>
        <li><b>Which sales count</b> differs by state: gross vs taxable sales, and whether marketplace sales are included.</li>
        <li><b>Measurement period</b>: previous calendar year, current year, or a rolling 12 months.</li>
        <li><b>Transaction tests</b>: "$100,000 <i>or</i> 200 transactions" in some states. Many have dropped the 200-transaction test, and New York requires <i>both</i>.</li>
        <li><b>Marketplace facilitator laws</b>: Amazon, Etsy, eBay and app stores collect on sales made through them. You still collect on your own website sales.</li>
      </ul>

      <div class="card inset mt" id="nexusCalc"></div>
      <p class="callout small mt">Thresholds are indicative for late 2026 and states change them often. Confirm with each state's Department of Revenue or your tax engine provider.</p>

      <h3 class="mt">After nexus: the compliance cycle</h3>
      <ol>
        <li><b>Register</b> for a sales tax permit <i>before</i> collecting. Collecting without a permit is illegal in many states.</li>
        <li><b>Collect</b> the right rate for each transaction (see the next tab).</li>
        <li><b>File returns</b> monthly, quarterly or annually, as the state assigns, often with zero returns required.</li>
        <li><b>Keep exemption certificates</b> (resale, nonprofit, government) for every untaxed B2B sale.</li>
      </ol>

      <h3 class="mt">💡 Developer tips</h3>
      <div class="tip">Track sales per state continuously and alert when you reach about 80% of a threshold, so registration can happen in time.</div>
      <div class="tip">Store the channel (own site vs marketplace) on every order. Marketplace orders are usually excluded from your collection, but may still count toward thresholds.</div>
      <div class="tip">The 24 <b>Streamlined Sales Tax</b> member states offer free Certified Service Providers (CSPs) to remote sellers. Worth checking before you build your own.</div>

      <div class="card inset mt"><h3>Check your understanding</h3><div id="usQuiz1"></div></div>`;
  }

  function nexusMount(el) {
    const box = el.querySelector("#nexusCalc");
    const vals = Object.fromEntries(NEXUS.map(n => [n.st, { s: 0, t: 0 }]));
    Object.assign(vals.CA, { s: 420000, t: 3100 }); Object.assign(vals.NY, { s: 610000, t: 80 });
    Object.assign(vals.GA, { s: 40000, t: 260 }); Object.assign(vals.FL, { s: 150000, t: 900 });
    Object.assign(vals.TX, { s: 380000, t: 2500 }); Object.assign(vals.CO, { s: 95000, t: 700 });

    function verdict(n, v) {
      const sOk = v.s >= n.sales, tOk = n.txn != null && v.t >= n.txn;
      const has = n.and ? sOk && v.t >= n.txn : sOk || tOk;
      const used = n.and ? Math.min(v.s / n.sales, v.t / n.txn) : Math.max(v.s / n.sales, n.txn ? v.t / n.txn : 0);
      return { has, used: Math.min(used, 1.5) };
    }
    function draw() {
      const rows = NEXUS.map(n => {
        const v = vals[n.st], r = verdict(n, v);
        const p = Math.round(r.used * 100);
        const status = r.has ? '<span class="badge st-scheduled">Nexus → register</span>' : p >= 80 ? '<span class="badge st-rolling">Approaching</span>' : '<span class="badge st-none">Below</span>';
        return `<tr>
          <td><b>${n.st}</b> ${n.name}</td>
          <td class="small">${usd(n.sales)}${n.txn ? (n.and ? ` <b>and</b> ${n.txn} txns` : ` or ${n.txn} txns`) : ""}</td>
          <td><input type="number" data-st="${n.st}" data-k="s" value="${v.s}" min="0" step="1000" style="width:110px"/></td>
          <td><input type="number" data-st="${n.st}" data-k="t" value="${v.t}" min="0" step="1" style="width:80px"/></td>
          <td style="min-width:110px"><div class="bar"><div style="width:${Math.min(p, 100)}%;${r.has ? "background:var(--warn)" : ""}"></div></div><span class="small muted">${p}%</span></td>
          <td>${status}</td></tr>`;
      }).join("");
      const count = NEXUS.filter(n => verdict(n, vals[n.st]).has).length;
      box.innerHTML = `
        <h3>🧭 Economic nexus checker</h3>
        <p class="small muted">Enter your annual sales and number of transactions into each state. The sample data shows a growing e-commerce seller.</p>
        <div class="table-wrap"><table>
          <tr><th>State</th><th>Threshold</th><th>Sales ($)</th><th>Transactions</th><th>Of threshold</th><th>Status</th></tr>${rows}
        </table></div>
        <p class="mt"><b>${count}</b> state${count === 1 ? "" : "s"} where you must register and collect.
          <button class="btn small" id="nxReset">Clear all</button></p>`;
      box.querySelectorAll("input[data-st]").forEach(i => i.onchange = () => { vals[i.dataset.st][i.dataset.k] = Number(i.value) || 0; draw(); });
      box.querySelector("#nxReset").onclick = () => { Object.values(vals).forEach(v => { v.s = 0; v.t = 0; }); draw(); };
    }
    draw();

    window.TLA.runQuiz(el.querySelector("#usQuiz1"), [
      { q: "Which 2018 Supreme Court case allowed states to tax remote sellers without physical presence?", options: ["Quill v. North Dakota", "South Dakota v. Wayfair", "Amazon v. New York", "Marbury v. Madison"], answer: 1, explain: "Wayfair overturned Quill's physical-presence rule and enabled economic nexus." },
      { q: "You sell $600,000 into New York through 60 transactions. Do you have economic nexus there?", options: ["Yes, sales exceed $500,000", "No, New York requires both $500,000 AND 100 transactions", "Yes, any sales create nexus", "Only if you have staff there"], answer: 1, explain: "New York's test is conjunctive: both conditions must be met." },
      { q: "Inventory stored in a fulfilment warehouse in a state creates…", options: ["No nexus", "Physical nexus", "Only income tax nexus", "Nexus only above $100,000"], answer: 1, explain: "Inventory is physical presence, regardless of sales volume." },
      { q: "Who usually collects sales tax on sales made through a large marketplace?", options: ["The individual seller", "The marketplace facilitator", "The buyer", "Nobody"], answer: 1, explain: "Marketplace facilitator laws shift collection to the platform." }
    ]);
  }

  /* ---------------- Rates & taxability tab ---------------- */
  function ratesHtml() {
    return `
      <h2>Rates, sourcing & product taxability</h2>
      <p>Once you have nexus, each transaction needs a rate. That rate is a <b>stack</b> of jurisdictions, and it depends on <b>where</b> the sale is sourced and <b>what</b> is being sold. There are 10,000+ taxing jurisdictions in the US.</p>

      <h3 class="mt">The rate stack</h3>
      <div class="card inset" id="stackCalc"></div>

      <h3 class="mt">Origin vs destination sourcing</h3>
      <div class="grid grid-2">
        <div class="card inset"><h3>📍 Destination (most states)</h3><p>Use the rate where the buyer <b>receives</b> the goods. This applies to all interstate remote sales.</p></div>
        <div class="card inset"><h3>🏪 Origin (some states, in-state sales)</h3><p>For sales within the state, use the rate at the <b>seller's</b> location. Examples: Arizona, Illinois, Mississippi, Missouri, Ohio, Pennsylvania, Tennessee, Texas, Utah and Virginia. California is mixed: state, county and city taxes are origin-based, district taxes destination-based.</p></div>
      </div>

      <h3 class="mt">Product taxability: same product, different answers</h3>
      <div class="table-wrap"><table>
        <tr><th>Category</th><th>Typical treatment</th><th>Examples of variation</th></tr>
        <tr><td>Tangible goods</td><td>Taxable by default</td><td>Groceries and prescription drugs are exempt or reduced in most states</td></tr>
        <tr><td>Clothing</td><td>Usually taxable</td><td>Exempt in PA, NJ and MN; NY exempts items under $110 (state portion)</td></tr>
        <tr><td>SaaS</td><td>Highly variable</td><td>Taxable in e.g. NY, WA, PA; TX taxes 80% of the price; generally not taxable in e.g. CA and FL</td></tr>
        <tr><td>Digital goods (e-books, music)</td><td>Variable</td><td>Taxable in roughly half the states</td></tr>
        <tr><td>Services</td><td>Mostly exempt</td><td>Broadly taxed in HI, NM, SD, WV; Maryland added a 3% tax on certain IT/data services in 2025</td></tr>
        <tr><td>Shipping charges</td><td>Variable</td><td>Often taxable when included with taxable goods, exempt if separately stated (rules differ)</td></tr>
      </table></div>
      <p class="small muted">Sales tax holidays (back-to-school, emergency preparedness) temporarily exempt categories in some states. Effective-dated rules handle these.</p>

      <h3 class="mt">Sales tax vs use tax</h3>
      <p>If a seller didn't charge sales tax on a taxable purchase, the <b>buyer</b> owes <b>use tax</b> at the same rate. Businesses accrue it in procurement or AP systems. That is a feature to build on the purchase side.</p>

      <h3 class="mt">💡 Developer tips</h3>
      <div class="tip"><b>ZIP codes are not tax jurisdictions.</b> One ZIP can span several cities or districts. Use rooftop-level address geocoding (or a tax engine that does it).</div>
      <div class="tip">Assign a <b>product tax code</b> to every SKU (e.g. a tax engine's SaaS or clothing code) instead of a yes/no "taxable" flag.</div>
      <div class="tip">US prices are shown <b>excluding</b> tax, and tax is added at checkout after the address is known. Recalculate when the shipping address changes.</div>
      <div class="tip">Store a jurisdiction-level breakdown (state, county, city, district) on each order line. Returns are filed by jurisdiction.</div>
      <div class="tip">Exempt B2B customers need a valid exemption certificate on file <i>per state</i>, with expiry tracking.</div>

      <div class="card inset mt"><h3>Check your understanding</h3><div id="usQuiz2"></div></div>`;
  }

  function ratesMount(el) {
    const box = el.querySelector("#stackCalc");
    const s = { st: "IL", local: [{ n: "County", r: 1.75 }, { n: "City", r: 1.25 }, { n: "Transit district", r: 1.0 }], amount: 100 };
    function draw() {
      const n = NEXUS.find(x => x.st === s.st);
      const parts = [{ n: `${n.name} (state)`, r: n.rate }, ...s.local];
      const total = parts.reduce((a, p) => a + p.r, 0);
      const cents = Math.round(s.amount * 100);
      const taxCents = parts.reduce((a, p) => a + Math.round(cents * p.r / 100), 0);
      const colors = ["var(--primary)", "#7c3aed", "var(--accent)", "var(--warn)", "#db2777"];
      box.innerHTML = `
        <div class="row">
          <label>State <select id="usSt">${NEXUS.map(x => `<option value="${x.st}" ${x.st === s.st ? "selected" : ""}>${x.name} (${x.rate}%)</option>`).join("")}</select></label>
          <label>Sale amount $ <input type="number" id="usAmt" value="${s.amount}" min="0" step="0.01" style="width:110px"/></label>
          <button class="btn small" id="usAdd">+ Local layer</button>
        </div>
        <div class="stack-bar mt">${parts.map((p, i) => `<div style="flex:${p.r || 0.001};background:${colors[i % colors.length]}" title="${p.n} ${p.r}%">${p.r ? p.r + "%" : ""}</div>`).join("")}</div>
        <div class="table-wrap mt"><table>
          <tr><th>Jurisdiction</th><th>Rate %</th><th>Tax</th><th></th></tr>
          ${parts.map((p, i) => `<tr><td>${i === 0 ? p.n : `<input type="text" data-i="${i - 1}" data-k="n" value="${window.TLA.esc(p.n)}" style="width:150px"/>`}</td>
            <td>${i === 0 ? p.r : `<input type="number" data-i="${i - 1}" data-k="r" value="${p.r}" step="0.05" min="0" style="width:80px"/>`}</td>
            <td>${usd2(Math.round(cents * p.r / 100) / 100)}</td>
            <td>${i === 0 ? "" : `<button class="btn small" data-del="${i - 1}">✕</button>`}</td></tr>`).join("")}
          <tr><th>Combined</th><th>${Math.round(total * 1000) / 1000}%</th><th>${usd2(taxCents / 100)}</th><th></th></tr>
        </table></div>
        <p class="small muted">The default stack resembles Chicago, IL (6.25 + 1.75 + 1.25 + 1.00 = 10.25%). Local rates are illustrative; edit them freely. Each layer is computed and stored separately for jurisdiction-level filing.</p>`;
      box.querySelector("#usSt").onchange = e => { s.st = e.target.value; draw(); };
      box.querySelector("#usAmt").onchange = e => { s.amount = Number(e.target.value) || 0; draw(); };
      box.querySelector("#usAdd").onclick = () => { s.local.push({ n: "Special district", r: 0.5 }); draw(); };
      box.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { s.local.splice(Number(b.dataset.del), 1); draw(); });
      box.querySelectorAll("input[data-i]").forEach(i => i.onchange = () => {
        const l = s.local[i.dataset.i]; l[i.dataset.k] = i.dataset.k === "r" ? Number(i.value) || 0 : i.value; draw();
      });
    }
    draw();

    window.TLA.runQuiz(el.querySelector("#usQuiz2"), [
      { q: "Why shouldn't you look up US sales tax rates by ZIP code alone?", options: ["ZIP codes are secret", "A ZIP code can span multiple taxing jurisdictions", "States don't use ZIP codes", "ZIP lookups are too slow"], answer: 1, explain: "ZIPs are postal routes, not tax boundaries. Use rooftop geocoding." },
      { q: "A remote seller ships from Ohio to a customer in Georgia. Which rate applies (once nexus exists)?", options: ["Ohio rate (origin)", "Georgia rate where delivered (destination)", "Average of both", "None"], answer: 1, explain: "Interstate sales are destination-sourced." },
      { q: "A business buys taxable equipment from an out-of-state seller who charged no tax. What does the business owe?", options: ["Nothing", "Use tax", "VAT", "Excise duty"], answer: 1, explain: "Use tax applies to untaxed purchases used in the state." }
    ]);
  }

  window.DEEP_DIVES = window.DEEP_DIVES || {};
  window.DEEP_DIVES.US = [
    { key: "nexus", name: "Nexus & registration", html: nexusHtml, mount: nexusMount },
    { key: "rates", name: "Rates, sourcing & taxability", html: ratesHtml, mount: ratesMount }
  ];
})();
