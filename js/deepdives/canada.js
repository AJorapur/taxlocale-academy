/*
 * Canada deep dive: GST / HST / PST / QST by province, place of supply, recoverability.
 * Rates as of late 2026 (Nova Scotia HST 14% since 1 April 2025). Verify with CRA / provinces.
 */
(function () {
  "use strict";

  /* type: GST | HST | GST+PST | GST+QST. pst = provincial component (non-harmonized); recover = is the provincial part recoverable by businesses */
  const PROV = [
    { c: "AB", name: "Alberta", type: "GST", gst: 5, hst: 0, pst: 0 },
    { c: "BC", name: "British Columbia", type: "GST + PST", gst: 5, hst: 0, pst: 7, pstName: "PST", recover: false },
    { c: "MB", name: "Manitoba", type: "GST + RST", gst: 5, hst: 0, pst: 7, pstName: "RST", recover: false },
    { c: "NB", name: "New Brunswick", type: "HST", gst: 0, hst: 15, pst: 0 },
    { c: "NL", name: "Newfoundland and Labrador", type: "HST", gst: 0, hst: 15, pst: 0 },
    { c: "NS", name: "Nova Scotia", type: "HST", gst: 0, hst: 14, pst: 0 },
    { c: "NT", name: "Northwest Territories", type: "GST", gst: 5, hst: 0, pst: 0 },
    { c: "NU", name: "Nunavut", type: "GST", gst: 5, hst: 0, pst: 0 },
    { c: "ON", name: "Ontario", type: "HST", gst: 0, hst: 13, pst: 0 },
    { c: "PE", name: "Prince Edward Island", type: "HST", gst: 0, hst: 15, pst: 0 },
    { c: "QC", name: "Quebec", type: "GST + QST", gst: 5, hst: 0, pst: 9.975, pstName: "QST", recover: true },
    { c: "SK", name: "Saskatchewan", type: "GST + PST", gst: 5, hst: 0, pst: 6, pstName: "PST", recover: false },
    { c: "YT", name: "Yukon", type: "GST", gst: 5, hst: 0, pst: 0 }
  ];
  const byC = Object.fromEntries(PROV.map(p => [p.c, p]));
  const total = p => Math.round((p.gst + p.hst + p.pst) * 1000) / 1000;

  function html() {
    return `
      <h2>GST, HST, PST & QST: one country, four tax types</h2>
      <p>Canada has a federal <b>GST (5%)</b>. Five provinces have merged their sales tax with it into a single <b>HST</b>. Three provinces charge their own separate <b>PST/RST</b>, and Quebec charges <b>QST</b>, which is run by Revenu Québec. The rate depends on the <b>province of the place of supply</b>, not on where the seller is.</p>

      <div class="table-wrap mt"><table>
        <tr><th>Province / territory</th><th>System</th><th>Federal / harmonized</th><th>Provincial (separate)</th><th>Combined</th></tr>
        ${PROV.map(p => `<tr><td><b>${p.c}</b> ${p.name}</td><td>${p.type}</td>
          <td>${p.hst ? `HST ${p.hst}%` : `GST ${p.gst}%`}</td>
          <td>${p.pst ? `${p.pstName} ${p.pst}%` : '<span class="muted">—</span>'}</td>
          <td><b>${total(p)}%</b></td></tr>`).join("")}
      </table></div>

      <div class="card inset mt" id="caCalc"></div>

      <h3 class="mt">Place of supply (GST/HST rules)</h3>
      <div class="table-wrap"><table>
        <tr><th>Supply</th><th>Province of supply</th></tr>
        <tr><td>Tangible goods (sale)</td><td>Where the goods are <b>delivered</b> or made available</td></tr>
        <tr><td>Services (general rule)</td><td>Province of the recipient's <b>address</b> obtained in the ordinary course of business (home or business address)</td></tr>
        <tr><td>Services related to real property</td><td>Where the property is located</td></tr>
        <tr><td>Intangible property (e.g. software licences)</td><td>Where the property can be used, otherwise the recipient's address</td></tr>
      </table></div>
      <p class="small muted">PST provinces (BC, SK, MB) and Quebec apply their own rules, and they require many out-of-province and digital sellers to register.</p>

      <h3 class="mt">Recoverable or a cost?</h3>
      <ul>
        <li><b>GST/HST</b>: registered businesses recover it through <b>input tax credits (ITCs)</b>.</li>
        <li><b>QST</b>: recoverable through <b>input tax refunds (ITRs)</b>, so it works like a VAT.</li>
        <li><b>PST/RST</b> (BC, SK, MB): generally <b>not recoverable</b>. It is a real cost to the business and should be booked to expense or inventory, not to a receivable.</li>
      </ul>

      <h3 class="mt">Registration & invoices</h3>
      <ul>
        <li><b>Small supplier threshold</b>: registration is required once taxable sales exceed <b>$30,000</b> over four consecutive calendar quarters.</li>
        <li><b>Non-resident digital sellers</b> selling to Canadian consumers register under the simplified GST/HST regime ($30,000 threshold). Quebec has a similar QST regime.</li>
        <li><b>Invoice information is tiered by amount</b>: under $100, basic details; $100–$499.99, add the GST/HST number and tax amounts; $500 and over, also the buyer's name, payment terms and a description.</li>
        <li>QST is calculated on the price <b>excluding</b> GST (since 2013), which is why Quebec's total is 14.975%, not 15.47%.</li>
      </ul>

      <h3 class="mt">💡 Developer tips</h3>
      <div class="tip">Model each tax as a separate line (GST, HST, PST, QST), each computed and rounded on the net amount. Never charge HST and GST together.</div>
      <div class="tip">Determine the province from the shipping address for goods and the customer address for services. A Toronto seller shipping to Calgary charges 5% GST, not 13% HST.</div>
      <div class="tip">Print the registration numbers: BN + RT (GST/HST), QST number (10 digits + TQ + 4 digits), and the provincial PST number where applicable.</div>
      <div class="tip">Quebec customers need French (Bill 96): invoices, UI and contracts. Plan fr-CA formatting: 1 234,56 $.</div>

      <div class="card inset mt"><h3>Check your understanding</h3><div id="caQuiz"></div></div>`;
  }

  function mount(el) {
    const box = el.querySelector("#caCalc");
    const s = { prov: "QC", amount: 1000, buyer: "business" };
    const cad = v => new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(v);
    function draw() {
      const p = byC[s.prov], cents = Math.round(s.amount * 100);
      const lines = [];
      if (p.hst) lines.push({ n: "HST", r: p.hst, rec: true });
      if (p.gst) lines.push({ n: "GST", r: p.gst, rec: true });
      if (p.pst) lines.push({ n: p.pstName, r: p.pst, rec: p.recover });
      lines.forEach(l => { l.amt = Math.round(cents * l.r / 100); });
      const tax = lines.reduce((a, l) => a + l.amt, 0);
      const recoverable = s.buyer === "business" ? lines.filter(l => l.rec).reduce((a, l) => a + l.amt, 0) : 0;
      box.innerHTML = `
        <h3>🧮 Sales tax calculator</h3>
        <div class="row">
          <label>Ship-to province <select id="caP">${PROV.map(x => `<option value="${x.c}" ${x.c === s.prov ? "selected" : ""}>${x.name} (${total(x)}%)</option>`).join("")}</select></label>
          <label>Net price $ <input type="number" id="caA" value="${s.amount}" min="0" step="0.01" style="width:110px"/></label>
          <label>Buyer <select id="caB"><option value="business" ${s.buyer === "business" ? "selected" : ""}>Registered business</option><option value="consumer" ${s.buyer === "consumer" ? "selected" : ""}>Consumer</option></select></label>
        </div>
        <div class="grid grid-2 mt">
          <div class="invoice-prev">
            <div class="small muted">Invoice</div>
            <table class="mini">
              <tr><td>Net amount</td><td style="text-align:right">${cad(cents / 100)}</td></tr>
              ${lines.map(l => `<tr><td>${l.n} @ ${l.r}%</td><td style="text-align:right">${cad(l.amt / 100)}</td></tr>`).join("")}
              <tr><th>Total</th><th style="text-align:right">${cad((cents + tax) / 100)}</th></tr>
            </table>
          </div>
          <div>
            <p><b>${p.type}</b> applies because the supply is made in ${p.name}.</p>
            ${s.buyer === "business"
              ? `<p>The buyer can recover <b>${cad(recoverable / 100)}</b> through ITCs${p.c === "QC" ? "/ITRs" : ""}.
                 ${p.pst && !p.recover ? `<br><span style="color:var(--warn)">⚠ ${p.pstName} of ${cad(lines.find(l => l.n === p.pstName).amt / 100)} is a non-recoverable cost.</span>` : ""}</p>
                 <p class="small muted">Real cost to the buyer: ${cad((cents + tax - recoverable) / 100)}</p>`
              : `<p>A consumer bears the full ${cad(tax / 100)} of tax.</p>`}
          </div>
        </div>`;
      box.querySelector("#caP").onchange = e => { s.prov = e.target.value; draw(); };
      box.querySelector("#caA").onchange = e => { s.amount = Number(e.target.value) || 0; draw(); };
      box.querySelector("#caB").onchange = e => { s.buyer = e.target.value; draw(); };
    }
    draw();

    window.TLA.runQuiz(el.querySelector("#caQuiz"), [
      { q: "An Ontario company ships goods to a customer in Alberta. What tax applies?", options: ["13% HST (Ontario)", "5% GST (Alberta)", "Both", "None"], answer: 1, explain: "Goods are taxed in the province where they are delivered, and Alberta charges only GST." },
      { q: "Which provincial tax is generally NOT recoverable by businesses?", options: ["HST", "QST", "BC PST", "GST"], answer: 2, explain: "PST/RST in BC, Saskatchewan and Manitoba are retail taxes with no input credits." },
      { q: "Why is Quebec's combined rate 14.975% and not 15.47%?", options: ["Rounding", "QST is calculated on the price excluding GST", "GST is reduced in Quebec", "It's a typo"], answer: 1, explain: "Since 2013 QST no longer applies on top of GST." },
      { q: "What is the GST/HST small supplier threshold?", options: ["$10,000", "$30,000 over four quarters", "$100,000 per year", "There is none"], answer: 1, explain: "Registration is required once taxable supplies exceed $30,000 over four consecutive calendar quarters." }
    ]);
  }

  window.DEEP_DIVES = window.DEEP_DIVES || {};
  window.DEEP_DIVES.CA = [{ key: "provinces", name: "GST/HST/PST/QST by province", html, mount }];
})();
