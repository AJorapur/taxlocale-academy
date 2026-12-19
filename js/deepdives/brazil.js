/*
 * Brazil deep dive: today's tax mix (ICMS, IPI, PIS/COFINS, ISS) and the CBS/IBS reform transition (2026–2033).
 * Based on EC 132/2023 and LC 214/2025. Future reference rates are ESTIMATES and set yearly by the Senate.
 */
(function () {
  "use strict";
  const brl = v => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);
  const pctf = v => (Math.round(v * 100) / 100).toLocaleString("en-US") + "%";

  /* ---------------- Current system tab ---------------- */
  function currentHtml() {
    return `
      <h2>Today's system: five taxes, three levels of government</h2>
      <div class="table-wrap"><table>
        <tr><th>Tax</th><th>Level</th><th>Applies to</th><th>Typical rate</th></tr>
        <tr><td><b>ICMS</b></td><td>State (27 different laws)</td><td>Goods, interstate transport, communications</td><td>Internal ~17–23%; interstate 4/7/12%</td></tr>
        <tr><td><b>IPI</b></td><td>Federal</td><td>Manufactured products (by NCM code, TIPI table)</td><td>0% to 300%+</td></tr>
        <tr><td><b>PIS + COFINS</b></td><td>Federal</td><td>Gross revenue</td><td>3.65% cumulative · 9.25% non-cumulative (with credits)</td></tr>
        <tr><td><b>ISS</b></td><td>Municipal (5,500+ municipalities)</td><td>Services on the LC 116 list</td><td>2% – 5%</td></tr>
      </table></div>
      <p class="small muted">Small businesses may choose <b>Simples Nacional</b> (revenue up to R$ 4.8M), which unifies most of these taxes into one monthly payment with its own codes (CSOSN instead of CST).</p>

      <h3 class="mt">"Por dentro": the tax inside its own base</h3>
      <p>ICMS is calculated <b>"por dentro"</b>: the tax is part of the price it is calculated on. A nominal 18% therefore costs more than 18% of the net value. The reform's CBS/IBS will be <b>"por fora"</b> (added on top, like VAT elsewhere).</p>
      <div class="card inset" id="porDentro"></div>

      <h3 class="mt">Interstate ICMS</h3>
      <ul>
        <li><b>12%</b>: the general interstate rate.</li>
        <li><b>7%</b>: from the South/Southeast (except Espírito Santo) to the North, Northeast, Center-West and Espírito Santo.</li>
        <li><b>4%</b>: imported goods (or goods with more than 40% imported content).</li>
        <li><b>DIFAL</b>: on sales to a final consumer in another state, the difference between the destination's internal rate and the interstate rate goes to the destination state.</li>
        <li><b>ICMS-ST</b> (tax substitution): for some products, the manufacturer collects ICMS for the whole downstream chain using presumed margins (MVA).</li>
      </ul>

      <h3 class="mt">The codes every fiscal document needs</h3>
      <div class="grid grid-2">
        <div class="card inset"><h3>NCM</h3><p>8-digit Mercosur product code (6-digit global HS + 2 digits). It drives IPI rates, ICMS-ST and import duties. Example: <code>8471.30.12</code> for laptops.</p></div>
        <div class="card inset"><h3>CFOP</h3><p>4-digit operation code. The first digit gives the direction and scope:</p>
          <table class="mini">
            <tr><td><code>1xxx</code> <code>2xxx</code> <code>3xxx</code></td><td>Entry: same state / other state / abroad</td></tr>
            <tr><td><code>5xxx</code> <code>6xxx</code> <code>7xxx</code></td><td>Exit: same state / other state / abroad</td></tr>
          </table>
          <p class="small">Example: <code>5102</code> resale within the state, <code>6102</code> the same sale to another state, <code>7101</code> export of own production.</p></div>
        <div class="card inset"><h3>CST / CSOSN</h3><p>Tax situation codes per tax (ICMS, IPI, PIS, COFINS). For example ICMS CST <code>00</code> fully taxed, <code>40</code> exempt, <code>60</code> ICMS already collected via ST. CSOSN is used by Simples Nacional companies.</p></div>
        <div class="card inset"><h3>CNPJ / CPF</h3><p>Company / individual tax IDs. The CNPJ becomes <b>alphanumeric</b> for new registrations from July 2026, and its check digits use ASCII values. <a href="#/labs?tab=taxid&c=BR">Try the checker →</a></p></div>
      </div>

      <h3 class="mt">💡 Developer tips</h3>
      <div class="tip">Brazilian tax logic depends on the combination of <b>origin state × destination state × NCM × CFOP × buyer type (taxpayer or final consumer) × tax regime</b>. Keep it in a rules table.</div>
      <div class="tip">Each fiscal document must be authorised by SEFAZ before goods move. Store the 44-digit access key and protocol, and support contingency issuance.</div>
      <div class="tip">Use Brazil-specialised tax engines or ERPs for production. The rule volume (27 ICMS regulations, thousands of ISS laws) is huge.</div>

      <div class="card inset mt"><h3>Check your understanding</h3><div id="brQuiz1"></div></div>`;
  }

  function currentMount(el) {
    const box = el.querySelector("#porDentro");
    const s = { net: 1000, rate: 18 };
    function draw() {
      const r = s.rate / 100;
      const gross = s.net / (1 - r), icms = gross * r, fora = s.net * r;
      box.innerHTML = `
        <h3>🧮 Por dentro vs por fora</h3>
        <div class="row">
          <label>Net value R$ <input type="number" id="pdN" value="${s.net}" min="0" step="0.01" style="width:120px"/></label>
          <label>ICMS rate % <input type="number" id="pdR" value="${s.rate}" min="0" max="50" step="0.5" style="width:80px"/></label>
        </div>
        <div class="grid grid-2 mt">
          <div class="invoice-prev"><b>Por dentro (ICMS today)</b>
            <table class="mini">
              <tr><td>Price incl. ICMS</td><td style="text-align:right">${brl(gross)}</td></tr>
              <tr><td>ICMS = ${s.rate}% × price</td><td style="text-align:right">${brl(icms)}</td></tr>
              <tr><th>Effective rate on net</th><th style="text-align:right">${pctf(r / (1 - r) * 100)}</th></tr>
            </table></div>
          <div class="invoice-prev"><b>Por fora (CBS/IBS, VAT-style)</b>
            <table class="mini">
              <tr><td>Net + tax</td><td style="text-align:right">${brl(s.net + fora)}</td></tr>
              <tr><td>Tax = ${s.rate}% × net</td><td style="text-align:right">${brl(fora)}</td></tr>
              <tr><th>Effective rate on net</th><th style="text-align:right">${pctf(s.rate)}</th></tr>
            </table></div>
        </div>
        <p class="small muted mt">Formula: gross = net ÷ (1 − rate). This gross-up is why software must know whether a rate is applied "inside" or "outside" the base.</p>`;
      box.querySelector("#pdN").onchange = e => { s.net = Number(e.target.value) || 0; draw(); };
      box.querySelector("#pdR").onchange = e => { s.rate = Math.min(90, Number(e.target.value) || 0); draw(); };
    }
    draw();
    window.TLA.runQuiz(el.querySelector("#brQuiz1"), [
      { q: "What does the first digit 6 in CFOP 6102 indicate?", options: ["Entry from abroad", "Exit within the same state", "Exit to another state", "Service"], answer: 2, explain: "5 = exit within the state, 6 = exit to another state, 7 = exit abroad." },
      { q: "With 18% ICMS calculated 'por dentro', the effective rate on the net value is about…", options: ["18%", "15.3%", "21.95%", "36%"], answer: 2, explain: "0.18 ÷ (1 − 0.18) ≈ 21.95%." },
      { q: "Which tax is collected by municipalities?", options: ["ICMS", "IPI", "ISS", "COFINS"], answer: 2, explain: "ISS is the municipal tax on services." }
    ]);
  }

  /* ---------------- Reform tab ---------------- */
  const YEARS = [2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033];
  const OLD_SHARE = { 2026: 1, 2027: 1, 2028: 1, 2029: 0.9, 2030: 0.8, 2031: 0.7, 2032: 0.6, 2033: 0 };

  function reformHtml() {
    return `
      <h2>The reform: CBS + IBS (2026–2033)</h2>
      <p>Constitutional Amendment 132/2023 and Complementary Law 214/2025 replace five taxes with a <b>dual VAT (IVA dual)</b> and a selective excise:</p>
      <div class="grid grid-3">
        <div class="card inset"><h3>CBS</h3><p>Federal <i>Contribuição sobre Bens e Serviços</i>. Replaces <b>PIS, COFINS</b> (and most of IPI).</p></div>
        <div class="card inset"><h3>IBS</h3><p>State + municipal <i>Imposto sobre Bens e Serviços</i>, run by a joint committee. Replaces <b>ICMS and ISS</b>.</p></div>
        <div class="card inset"><h3>IS</h3><p><i>Imposto Seletivo</i>: an excise on goods harmful to health or the environment (tobacco, alcohol, sugary drinks…). Starts in 2027.</p></div>
      </div>

      <h3 class="mt">Key design changes</h3>
      <ul>
        <li><b>Broad base, full credits</b>: tax paid on almost any business input can be credited (non-cumulative).</li>
        <li><b>Destination principle</b>: IBS goes to the state and municipality where the buyer is.</li>
        <li><b>"Por fora"</b>: the tax no longer sits inside its own base.</li>
        <li><b>Split payment</b>: tax can be separated automatically at payment (Pix, cards, boletos) and sent directly to the government.</li>
        <li><b>Reduced regimes</b>: 60% rate reduction (e.g. health, education, some foods), 100% reduction for the national basic food basket, plus cashback for low-income families.</li>
        <li>The combined standard rate is <b>estimated at around 26.5–28%</b>, among the highest VAT rates in the world. It is set by law and calibrated during the transition.</li>
      </ul>

      <h3 class="mt">Transition timeline</h3>
      <div class="timeline">
        <div class="tl-item"><div class="tl-date">2026</div><b>Test year</b>: CBS 0.9% + IBS 0.1% shown on documents, offsettable against PIS/COFINS. Taxpayers who meet the reporting obligations are exempt from paying them.</div>
        <div class="tl-item future"><div class="tl-date">2027</div><b>CBS in full force</b>; PIS and COFINS abolished; IPI reduced to zero (except products competing with the Manaus Free Trade Zone); IS begins.</div>
        <div class="tl-item future"><div class="tl-date">2027–2028</div>IBS stays at a symbolic 0.1% (0.05% state + 0.05% municipal).</div>
        <div class="tl-item future"><div class="tl-date">2029–2032</div>ICMS and ISS are cut to 90%, 80%, 70% and 60% of their rates, while IBS rises to replace them.</div>
        <div class="tl-item future"><div class="tl-date">2033</div><b>ICMS and ISS abolished</b>. The new system is fully in force.</div>
      </div>

      <div class="card inset mt" id="reformSim"></div>

      <h3 class="mt">What changes in your systems</h3>
      <ul class="list-check">
        <li>New IBS/CBS groups on NF-e, NFC-e, CT-e and NFS-e (defined in technical notes such as NT 2025.002), including the tax classification code <code>cClassTrib</code> and new CST codes</li>
        <li>The national standard NFS-e (from 2026) replaces thousands of municipal formats</li>
        <li>Dual calculation for years: old taxes and CBS/IBS on the same document</li>
        <li>Credit ledgers per tax (CBS, IBS-state, IBS-municipal) instead of per old tax</li>
        <li>Split payment integration with payment providers</li>
        <li>Pricing logic moves from "tax inside the price" to "tax added on top"</li>
        <li>Alphanumeric CNPJ support</li>
      </ul>

      <h3 class="mt">💡 Developer tips</h3>
      <div class="tip">Make every rate, share and rule <b>year-dependent</b>. The same sale is taxed differently in 2026, 2027, 2029 and 2033.</div>
      <div class="tip">Keep old-tax and new-tax calculations as separate tax lines so either can be switched off by date.</div>
      <div class="tip">Follow the technical notes from SEFAZ and Receita Federal closely: schemas and validation rules are still being published during the transition.</div>

      <div class="card inset mt"><h3>Check your understanding</h3><div id="brQuiz2"></div></div>`;
  }

  function reformMount(el) {
    const box = el.querySelector("#reformSim");
    const s = { kind: "goods", net: 1000, icms: 18, iss: 5, pis: 9.25, cbs: 8.8, ibs: 17.7 };
    function compute(y) {
      const old = OLD_SHARE[y];
      const pisCof = y === 2026 ? s.pis : 0;
      const local = (s.kind === "goods" ? s.icms : s.iss) * old;
      let cbs, ibs, testNote = "";
      if (y === 2026) { cbs = 0; ibs = 0; testNote = "CBS 0.9% + IBS 0.1% informed (offset)"; }
      else if (y <= 2028) { cbs = s.cbs - 0.1; ibs = 0.1; }
      else { cbs = s.cbs; ibs = s.ibs * (1 - old); }
      const parts = { "PIS/COFINS": pisCof, [s.kind === "goods" ? "ICMS" : "ISS"]: local, CBS: cbs, IBS: ibs };
      const totalRate = Object.values(parts).reduce((a, b) => a + b, 0);
      return { parts, totalRate, testNote };
    }
    function draw() {
      const colors = { "PIS/COFINS": "#94a3b8", ICMS: "#f59e0b", ISS: "#f59e0b", CBS: "var(--primary)", IBS: "var(--accent)" };
      const rows = YEARS.map(y => {
        const r = compute(y);
        return `<tr>
          <td><b>${y}</b></td>
          ${Object.entries(r.parts).map(([k, v]) => `<td>${v ? pctf(v) : '<span class="muted">—</span>'}</td>`).join("")}
          <td><b>${pctf(r.totalRate)}</b><br><span class="small muted">${brl(s.net * r.totalRate / 100)}</span></td>
          <td style="min-width:200px"><div class="stack-bar thin">${Object.entries(r.parts).filter(([, v]) => v > 0).map(([k, v]) => `<div style="flex:${v};background:${colors[k]}" title="${k} ${pctf(v)}"></div>`).join("")}<div style="flex:${Math.max(0, 40 - r.totalRate)};background:transparent"></div></div>
          ${r.testNote ? `<span class="small muted">${r.testNote}</span>` : ""}</td></tr>`;
      }).join("");
      const localName = s.kind === "goods" ? "ICMS" : "ISS";
      box.innerHTML = `
        <h3>🧮 Transition simulator</h3>
        <div class="row">
          <label>Supply <select id="rfK"><option value="goods" ${s.kind === "goods" ? "selected" : ""}>Goods (ICMS)</option><option value="services" ${s.kind === "services" ? "selected" : ""}>Services (ISS)</option></select></label>
          <label>Net value R$ <input type="number" id="rfN" value="${s.net}" min="0" style="width:110px"/></label>
          ${s.kind === "goods" ? `<label>ICMS % <input type="number" id="rfI" value="${s.icms}" step="0.5" style="width:70px"/></label>` : `<label>ISS % <input type="number" id="rfS" value="${s.iss}" step="0.5" min="2" max="5" style="width:70px"/></label>`}
          <label>PIS/COFINS <select id="rfP"><option value="9.25" ${s.pis === 9.25 ? "selected" : ""}>9.25% non-cumulative</option><option value="3.65" ${s.pis === 3.65 ? "selected" : ""}>3.65% cumulative</option></select></label>
        </div>
        <div class="row mt">
          <label>Est. CBS reference % <input type="number" id="rfC" value="${s.cbs}" step="0.1" style="width:70px"/></label>
          <label>Est. IBS reference % <input type="number" id="rfB" value="${s.ibs}" step="0.1" style="width:70px"/></label>
          <span class="small muted">Default estimate: 8.8% + 17.7% = 26.5%</span>
        </div>
        <div class="table-wrap mt"><table>
          <tr><th>Year</th><th>PIS/COFINS</th><th>${localName}</th><th>CBS</th><th>IBS</th><th>Nominal total</th><th>Mix</th></tr>${rows}
        </table></div>
        <p class="small mt"><span style="color:#94a3b8">■</span> PIS/COFINS <span style="color:#f59e0b">■</span> ${localName} <span style="color:var(--primary)">■</span> CBS <span style="color:var(--accent)">■</span> IBS</p>
        <p class="callout small">Simplified illustration: every rate is applied to the same net base, ignoring ICMS "por dentro", IPI, credits, ST, reduced regimes and the actual IBS rates set each year. Use it to understand the <b>shape</b> of the transition, not to compute real tax.</p>`;
      const bind = (id, key, num = true) => { const e = box.querySelector(id); if (e) e.onchange = () => { s[key] = num ? Number(e.value) || 0 : e.value; draw(); }; };
      bind("#rfK", "kind", false); bind("#rfN", "net"); bind("#rfI", "icms"); bind("#rfS", "iss"); bind("#rfP", "pis"); bind("#rfC", "cbs"); bind("#rfB", "ibs");
    }
    draw();
    window.TLA.runQuiz(el.querySelector("#brQuiz2"), [
      { q: "Which taxes does the IBS replace?", options: ["PIS and COFINS", "ICMS and ISS", "IPI only", "Income tax"], answer: 1, explain: "IBS (state + municipal) replaces ICMS and ISS. CBS replaces PIS/COFINS." },
      { q: "In which year are PIS and COFINS abolished and CBS fully charged?", options: ["2026", "2027", "2029", "2033"], answer: 1, explain: "2026 is a test year; CBS applies in full from 2027." },
      { q: "When are ICMS and ISS fully abolished?", options: ["2027", "2029", "2032", "2033"], answer: 3, explain: "They phase down from 2029 to 2032 and disappear in 2033." },
      { q: "What is 'split payment' in the reform?", options: ["Paying in instalments", "Automatic separation of the tax at the moment of payment", "Splitting invoices by tax", "Paying half to each state"], answer: 1, explain: "Payment providers segregate the CBS/IBS portion and send it to the government." }
    ]);
  }

  window.DEEP_DIVES = window.DEEP_DIVES || {};
  window.DEEP_DIVES.BR = [
    { key: "current", name: "ICMS, PIS/COFINS, ISS & codes", html: currentHtml, mount: currentMount },
    { key: "reform", name: "CBS/IBS reform 2026–2033", html: reformHtml, mount: reformMount }
  ];
})();
