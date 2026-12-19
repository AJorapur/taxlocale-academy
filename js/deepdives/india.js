/*
 * India GST deep dive: HSN/SAC codes and state-to-state (CGST/SGST/UTGST/IGST) taxation.
 * Rates reflect the GST 2.0 structure (from 22 Sept 2025) and are INDICATIVE.
 * Check the official rate notifications (cbic-gst.gov.in) before implementing.
 *
 * Registers deep-dive tabs on window.DEEP_DIVES.IN; rendered by js/app.js.
 */
(function () {
  "use strict";

  /* GST state codes = first two digits of a GSTIN.
     kind: "state" (SGST), "ut-leg" (UT with legislature → SGST), "ut" (UT without legislature → UTGST) */
  const STATES = [
    ["01", "Jammu & Kashmir", "ut-leg"], ["02", "Himachal Pradesh", "state"], ["03", "Punjab", "state"],
    ["04", "Chandigarh", "ut"], ["05", "Uttarakhand", "state"], ["06", "Haryana", "state"],
    ["07", "Delhi", "ut-leg"], ["08", "Rajasthan", "state"], ["09", "Uttar Pradesh", "state"],
    ["10", "Bihar", "state"], ["11", "Sikkim", "state"], ["12", "Arunachal Pradesh", "state"],
    ["13", "Nagaland", "state"], ["14", "Manipur", "state"], ["15", "Mizoram", "state"],
    ["16", "Tripura", "state"], ["17", "Meghalaya", "state"], ["18", "Assam", "state"],
    ["19", "West Bengal", "state"], ["20", "Jharkhand", "state"], ["21", "Odisha", "state"],
    ["22", "Chhattisgarh", "state"], ["23", "Madhya Pradesh", "state"], ["24", "Gujarat", "state"],
    ["26", "Dadra & Nagar Haveli and Daman & Diu", "ut"], ["27", "Maharashtra", "state"],
    ["29", "Karnataka", "state"], ["30", "Goa", "state"], ["31", "Lakshadweep", "ut"],
    ["32", "Kerala", "state"], ["33", "Tamil Nadu", "state"], ["34", "Puducherry", "ut-leg"],
    ["35", "Andaman & Nicobar Islands", "ut"], ["36", "Telangana", "state"],
    ["37", "Andhra Pradesh", "state"], ["38", "Ladakh", "ut"], ["97", "Other Territory", "ut"]
  ].map(([code, name, kind]) => ({ code, name, kind }));
  const stateBy = Object.fromEntries(STATES.map(s => [s.code, s]));
  const kindLabel = { state: "State → SGST", "ut-leg": "UT with legislature → SGST", ut: "UT → UTGST" };

  /* HS chapter names (2-digit level) for the decoder */
  const CHAPTERS = {
    "04": "Dairy produce, eggs, honey", "07": "Edible vegetables", "08": "Edible fruit and nuts",
    "09": "Coffee, tea, maté and spices", "10": "Cereals", "17": "Sugars and sugar confectionery",
    "19": "Preparations of cereals, flour, bakery products", "21": "Miscellaneous edible preparations",
    "22": "Beverages, spirits and vinegar", "30": "Pharmaceutical products", "33": "Essential oils, perfumery, cosmetics",
    "34": "Soap, washing preparations", "39": "Plastics and articles thereof", "40": "Rubber and articles thereof",
    "48": "Paper and paperboard", "49": "Printed books, newspapers", "52": "Cotton",
    "61": "Apparel, knitted or crocheted", "62": "Apparel, not knitted", "64": "Footwear",
    "71": "Pearls, precious stones and metals, jewellery", "72": "Iron and steel", "73": "Articles of iron or steel",
    "84": "Machinery, mechanical appliances, computers", "85": "Electrical machinery, electronics",
    "87": "Vehicles other than railway", "90": "Optical, medical and measuring instruments",
    "94": "Furniture, bedding, lamps", "95": "Toys, games, sports equipment",
    "99": "Services (SAC — Services Accounting Code)"
  };

  /* Indicative examples (GST 2.0). type: G = goods (HSN), S = services (SAC) */
  const HSN = [
    { code: "0401", type: "G", desc: "Fresh milk", rate: 0 },
    { code: "0902", type: "G", desc: "Tea", rate: 5 },
    { code: "1006", type: "G", desc: "Rice (pre-packaged & labelled)", rate: 5 },
    { code: "4901", type: "G", desc: "Printed books", rate: 0 },
    { code: "3004", type: "G", desc: "Medicaments in measured doses", rate: 5 },
    { code: "3401", type: "G", desc: "Soap", rate: 5 },
    { code: "6109", type: "G", desc: "T-shirts, knitted (sale value ≤ ₹2,500 per piece)", rate: 5, note: "Above ₹2,500 per piece → 18%. The rate depends on PRICE as well as HSN." },
    { code: "847130", type: "G", desc: "Laptops / portable computers", rate: 18 },
    { code: "851713", type: "G", desc: "Smartphones", rate: 18 },
    { code: "8528", type: "G", desc: "Television sets / monitors", rate: 18 },
    { code: "8415", type: "G", desc: "Air conditioners", rate: 18 },
    { code: "8703", type: "G", desc: "Small motor cars (within engine/length limits)", rate: 18, note: "Larger cars and SUVs → 40%." },
    { code: "2202", type: "G", desc: "Aerated / sugar-added beverages", rate: 40 },
    { code: "998314", type: "S", desc: "IT design & development services", rate: 18 },
    { code: "998313", type: "S", desc: "IT consulting & support services", rate: 18 },
    { code: "998431", type: "S", desc: "Online content / digital services", rate: 18 },
    { code: "996331", type: "S", desc: "Restaurant services (no input tax credit)", rate: 5 },
    { code: "996311", type: "S", desc: "Hotel accommodation ≤ ₹7,500 per night (no ITC)", rate: 5, note: "Above ₹7,500 per night → 18% with ITC." },
    { code: "9971", type: "S", desc: "Individual life & health insurance", rate: 0 },
    { code: "9992", type: "S", desc: "Education services (recognised institutions)", rate: 0 }
  ];

  const inr = v => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(v);
  const roundHalfUp = paise => Math.sign(paise) * Math.floor(Math.abs(paise) + 0.5 + 1e-9);
  const stateOpt = (sel, extra = "") => STATES.map(s => `<option value="${s.code}" ${s.code === sel ? "selected" : ""}>${s.code} · ${s.name}</option>`).join("") + extra;

  /* ---------------- HSN / SAC tab ---------------- */
  function hsnHtml() {
    return `
      <h2>HSN & SAC codes: classifying what you sell</h2>
      <p><b>HSN</b> (Harmonized System of Nomenclature) is the World Customs Organization's global product classification. India uses it for <b>goods</b> under GST. <b>SAC</b> (Services Accounting Code) is India's equivalent for <b>services</b>, and every SAC starts with <code>99</code>. The code decides the <b>GST rate</b> and is reported on invoices, e-invoices, GSTR-1 and e-way bills.</p>

      <h3 class="mt">How an HSN code is built</h3>
      <div class="hsn-break">
        <div><b>84</b><span>Chapter</span><small>2 digits · global</small></div>
        <div><b>8471</b><span>Heading</span><small>4 digits · global</small></div>
        <div><b>847130</b><span>Sub-heading</span><small>6 digits · global HS</small></div>
        <div><b>84713010</b><span>Tariff item</span><small>8 digits · India-specific</small></div>
      </div>
      <p class="small muted">The first 6 digits are the same worldwide (useful for cross-border catalogues). India adds 2 more digits for customs. SAC codes are 6 digits: <code>99</code> + group + service, e.g. <code>998314</code>.</p>

      <div class="card inset mt">
        <h3>🔎 HSN / SAC decoder</h3>
        <div class="row"><input type="text" id="hsnIn" value="84713010" maxlength="8" style="width:160px" placeholder="e.g. 0902" /><span class="small muted">Type 2–8 digits</span></div>
        <div id="hsnOut" class="mt"></div>
      </div>

      <h3 class="mt">How many digits must you print?</h3>
      <div class="table-wrap"><table>
        <tr><th>Aggregate annual turnover (previous FY)</th><th>B2B invoices</th><th>B2C invoices</th></tr>
        <tr><td>Up to ₹5 crore</td><td><b>4 digits</b> mandatory</td><td>Optional</td></tr>
        <tr><td>Above ₹5 crore</td><td><b>6 digits</b> mandatory</td><td><b>6 digits</b> mandatory</td></tr>
        <tr><td>Imports / exports (customs)</td><td colspan="2"><b>8 digits</b></td></tr>
      </table></div>
      <p class="small muted">GSTR-1 Table 12 (HSN summary) is reported separately for B2B and B2C, with HSN codes chosen from the portal's master list.</p>

      <h3 class="mt">Example codes and indicative GST rates</h3>
      <div class="row mb"><input type="text" id="hsnFilter" placeholder="Filter: laptop, 99, hotel…" style="width:260px"/>
        <span class="chip on" data-ht="all">All</span><span class="chip" data-ht="G">Goods (HSN)</span><span class="chip" data-ht="S">Services (SAC)</span></div>
      <div class="table-wrap"><table id="hsnTable">
        <tr><th>Code</th><th>Type</th><th>Description</th><th>GST</th></tr>
        ${HSN.map(h => `<tr data-type="${h.type}" data-t="${(h.code + " " + h.desc).toLowerCase()}">
          <td><code>${h.code}</code></td><td>${h.type === "G" ? "Goods" : "Service"}</td>
          <td>${h.desc}${h.note ? `<br><span class="small" style="color:var(--warn)">⚠ ${h.note}</span>` : ""}</td>
          <td><b>${h.rate}%</b></td></tr>`).join("")}
      </table></div>
      <p class="callout small mt">Rates are indicative (GST 2.0 structure, Sept 2025). Rates are notified per HSN and sometimes depend on price, packaging or use. Always check the official CBIC rate schedules.</p>

      <h3 class="mt">Where the code appears in your system</h3>
      <ul class="list-check">
        <li><b>Product / service master</b>: one HSN or SAC per item, plus the rate mapping</li>
        <li><b>Invoice line</b>: printed per line item</li>
        <li><b>E-invoice JSON</b> (INV-01): <code>ItemList[].HsnCd</code> plus <code>IsServc</code> ("Y" for services)</li>
        <li><b>GSTR-1 Table 12</b>: HSN-wise summary of quantity, taxable value and tax</li>
        <li><b>E-way bill</b>: HSN of the goods being moved</li>
      </ul>

      <h3 class="mt">💡 Developer tips</h3>
      <div class="tip">Store HSN as a <b>string</b>, never a number. <code>0401</code> (milk) would become <code>401</code>.</div>
      <div class="tip">The rate is not always a pure function of HSN: apparel (₹2,500 per piece) and hotels (₹7,500 per night) switch rate by price. Model rate rules as <code>HSN + condition + valid_from → rate</code>.</div>
      <div class="tip">Validate the digit count from the seller's turnover band (4 vs 6). A wrong or short HSN is a common reason the IRP rejects an e-invoice.</div>
      <div class="tip">Codes starting with <code>99</code> are services. Use this to set <code>IsServc</code> and to decide whether an e-way bill is needed (services never need one).</div>

      <div class="card inset mt"><h3>Check your understanding</h3><div id="hsnQuiz"></div></div>`;
  }

  function hsnMount(el) {
    const out = el.querySelector("#hsnOut");
    const inp = el.querySelector("#hsnIn");
    const decode = () => {
      const v = inp.value.replace(/\D/g, "");
      if (v.length < 2) { out.innerHTML = '<span class="muted small">Enter at least 2 digits.</span>'; return; }
      const ch = v.slice(0, 2);
      const isSac = ch === "99";
      const levels = isSac
        ? [["Chapter", v.slice(0, 2)], ["Heading (service section)", v.slice(0, 4)], ["Service code", v.slice(0, 6)]]
        : [["Chapter", v.slice(0, 2)], ["Heading", v.slice(0, 4)], ["Sub-heading (global HS)", v.slice(0, 6)], ["Tariff item (India)", v.slice(0, 8)]];
      const match = HSN.filter(h => v.startsWith(h.code) || h.code.startsWith(v)).slice(0, 3);
      out.innerHTML = `
        <div><b>${isSac ? "SAC (service)" : "HSN (goods)"}</b> · Chapter ${ch}: ${CHAPTERS[ch] || "<span class='muted'>(not in this demo list)</span>"}</div>
        <div class="hsn-break mt">${levels.map(([n, c], i) => {
          const full = c.length >= [2, 4, 6, 8][i];
          return `<div class="${full ? "" : "dim"}"><b>${full ? c : c + "…"}</b><span>${n}</span></div>`;
        }).join("")}</div>
        <p class="small muted mt">${isSac ? (v.length >= 6 ? "Complete 6-digit SAC." : "SAC codes are 6 digits.") :
          v.length >= 8 ? "Full 8-digit tariff item: required for imports/exports." :
          v.length >= 6 ? "6 digits: enough for any GST invoice." :
          v.length >= 4 ? "4 digits: enough for B2B invoices if turnover ≤ ₹5 crore." : "Too short for an invoice."}</p>
        ${match.length ? `<p class="small">Examples in this guide: ${match.map(m => `<code>${m.code}</code> ${m.desc} (${m.rate}%)`).join(" · ")}</p>` : ""}`;
    };
    inp.addEventListener("input", decode); decode();

    let type = "all";
    const filter = () => {
      const q = el.querySelector("#hsnFilter").value.toLowerCase();
      el.querySelectorAll("#hsnTable tr[data-t]").forEach(r => {
        r.style.display = r.dataset.t.includes(q) && (type === "all" || r.dataset.type === type) ? "" : "none";
      });
    };
    el.querySelector("#hsnFilter").addEventListener("input", filter);
    el.querySelectorAll("[data-ht]").forEach(c => c.addEventListener("click", () => {
      el.querySelectorAll("[data-ht]").forEach(x => x.classList.remove("on"));
      c.classList.add("on"); type = c.dataset.ht; filter();
    }));

    window.TLA.runQuiz(el.querySelector("#hsnQuiz"), [
      { q: "SAC codes for services in India always start with…", options: ["00", "84", "99", "IN"], answer: 2, explain: "Chapter 99 is reserved for services (SAC)." },
      { q: "A company with ₹12 crore turnover issues a B2C invoice. How many HSN digits are required?", options: ["None", "4", "6", "8"], answer: 2, explain: "Above ₹5 crore turnover, 6 digits are mandatory on all invoices, B2B and B2C." },
      { q: "Why must HSN codes be stored as strings?", options: ["They contain letters", "Leading zeros (e.g. 0401) would be lost", "The IRP requires Base64", "For encryption"], answer: 1, explain: "Chapters 01–09 start with 0. Storing the code as an integer would corrupt it." },
      { q: "Which digits of an HSN code are identical worldwide?", options: ["First 2", "First 4", "First 6", "All 8"], answer: 2, explain: "The 6-digit HS is global. Countries add national digits (India: 8)." }
    ]);
  }

  /* ---------------- State-to-state tab ---------------- */
  function gstHtml() {
    return `
      <h2>State-to-state GST: CGST, SGST, UTGST & IGST</h2>
      <p>India has a <b>dual GST</b>: both the Centre and the states tax the same supply. Which components appear on an invoice depends on just two things: the <b>supplier's location</b> (the state in its GSTIN) and the <b>place of supply</b>.</p>

      <div class="grid grid-2 mt">
        <div class="card inset"><h3>🏠 Intra-state (same state)</h3>
          <div class="flow"><span>Seller · Maharashtra</span>➜<span>Buyer · Maharashtra</span></div>
          <p><b>CGST</b> (Centre) + <b>SGST</b> (state), each <b>half</b> the rate.<br>18% → 9% CGST + 9% SGST</p>
          <p class="small muted">In UTs without a legislature: CGST + <b>UTGST</b>.</p></div>
        <div class="card inset"><h3>🚚 Inter-state (different states)</h3>
          <div class="flow"><span>Seller · Maharashtra</span>➜<span>Buyer · Karnataka</span></div>
          <p><b>IGST</b> at the full rate, collected by the Centre.<br>18% → 18% IGST</p>
          <p class="small muted">The Centre then passes the state share to the <b>destination</b> state, because GST is a destination-based tax.</p></div>
      </div>

      <div class="card inset mt" id="gstCalc"></div>

      <h3 class="mt">Scenario rules</h3>
      <div class="table-wrap"><table>
        <tr><th>Scenario</th><th>Tax charged</th><th>Notes</th></tr>
        <tr><td>Supplier and place of supply in the same state</td><td>CGST + SGST</td><td>Delhi, J&K and Puducherry count as states (SGST)</td></tr>
        <tr><td>Same UT without legislature</td><td>CGST + UTGST</td><td>Chandigarh, Ladakh, Lakshadweep, A&N, DNH & DD</td></tr>
        <tr><td>Supplier and place of supply in different states/UTs</td><td>IGST</td><td>Full rate, single component</td></tr>
        <tr><td>Supply to an SEZ unit or developer</td><td>IGST, zero-rated</td><td><b>Inter-state even within the same state.</b> Under LUT: 0% IGST</td></tr>
        <tr><td>Export of goods/services</td><td>Zero-rated</td><td>Under LUT without IGST, or pay IGST and claim a refund</td></tr>
        <tr><td>Import of goods</td><td>IGST (+ customs duty)</td><td>Collected at customs on the Bill of Entry</td></tr>
        <tr><td>Import of services (B2B)</td><td>IGST under reverse charge</td><td>Recipient pays the tax</td></tr>
        <tr><td>Stock transfer to own branch in another state</td><td>IGST</td><td>Each state GSTIN is a <b>distinct person</b>, so a tax invoice is needed</td></tr>
      </table></div>

      <h3 class="mt">Place of supply: the key rules</h3>
      <div class="table-wrap"><table>
        <tr><th>Supply type</th><th>Place of supply</th></tr>
        <tr><td>Goods with movement</td><td>Where the movement <b>ends</b> (delivery location)</td></tr>
        <tr><td>Goods: bill-to / ship-to (delivered to a third party on the buyer's instruction)</td><td>Principal place of business of the <b>bill-to</b> party</td></tr>
        <tr><td>Goods without movement (e.g. over-the-counter)</td><td>Location of the goods at delivery</td></tr>
        <tr><td>Services to a registered business (B2B)</td><td>Location of the recipient (its GSTIN state)</td></tr>
        <tr><td>Services to consumers (B2C)</td><td>Recipient's address on record, otherwise the supplier's location</td></tr>
        <tr><td>Services related to immovable property, hotels</td><td>Where the property is located</td></tr>
        <tr><td>Restaurants, events, training performed on site</td><td>Where the service is actually performed</td></tr>
      </table></div>

      <h3 class="mt">Using input tax credit (ITC) across components</h3>
      <ol>
        <li><b>IGST credit</b> must be used first: against IGST, then CGST and SGST/UTGST (in any order).</li>
        <li><b>CGST credit</b> can pay CGST or IGST, but <b>never</b> SGST.</li>
        <li><b>SGST/UTGST credit</b> can pay SGST or IGST, but <b>never</b> CGST.</li>
      </ol>
      <p class="small muted">So your ledger must track credit balances per component, not just one "GST" balance.</p>

      <h3 class="mt">E-way bill (moving goods)</h3>
      <ul>
        <li>Needed when the consignment value exceeds <b>₹50,000</b>. Every inter-state movement above this value needs one. For intra-state movement, some states set higher thresholds.</li>
        <li>Part A (invoice, HSN, value, place of delivery) + Part B (vehicle / transporter).</li>
        <li>Validity is based on distance: about 1 day per 200 km for normal cargo.</li>
        <li>Can be generated together with the e-invoice from the IRP. Never needed for services.</li>
      </ul>

      <h3 class="mt">GST state codes (first 2 digits of a GSTIN)</h3>
      <input type="text" id="stFilter" placeholder="Filter states…" style="width:240px" class="mb"/>
      <div class="table-wrap" style="max-height:340px;overflow:auto"><table id="stTable">
        <tr><th>Code</th><th>State / UT</th><th>Local component</th></tr>
        ${STATES.map(s => `<tr data-t="${(s.code + " " + s.name).toLowerCase()}"><td><code>${s.code}</code></td><td>${s.name}</td>
          <td><span class="badge ${s.kind === "ut" ? "st-scheduled" : "st-live"}">${kindLabel[s.kind]}</span></td></tr>`).join("")}
      </table></div>
      <p class="small muted">Code 25 (Daman & Diu) was merged into 26 in 2020, and 28 is the legacy Andhra Pradesh code (now 37).</p>

      <h3 class="mt">💡 Developer tips</h3>
      <div class="tip">Derive the supplier state from GSTIN digits 1–2, and the buyer's state from their GSTIN (B2B) or the ship-to address (goods).</div>
      <div class="tip">Don't use "same state → split, else IGST" as your whole rule. SEZ supplies, exports and bill-to/ship-to cases break it. In the e-invoice JSON, flag <code>IgstOnIntra = "Y"</code> when IGST applies to a supply within one state.</div>
      <div class="tip">Compute CGST and SGST <b>separately</b> on the taxable value and round each, rather than halving a rounded total. Store each component as its own tax line.</div>
      <div class="tip">Print "Place of supply: <code>29-Karnataka</code>" (code + name) on the invoice. It is mandatory and drives GSTR-1 reporting.</div>
      <div class="tip">A credit note must reverse the same components as the original invoice. If the original was IGST, the credit note is IGST too.</div>

      <div class="card inset mt"><h3>Check your understanding</h3><div id="gstQuiz"></div></div>`;
  }

  function gstMount(el) {
    const box = el.querySelector("#gstCalc");
    const s = { from: "27", to: "29", value: 10000, rate: 18, hsn: "", lut: true };
    const special = `<option value="SEZ">SEZ unit (any state)</option><option value="EXP">Outside India (export)</option>`;

    function draw() {
      const value = Math.max(0, Number(s.value) || 0);
      const paise = Math.round(value * 100);
      const from = stateBy[s.from];
      const lines = [];
      let kind, why;
      if (s.to === "EXP" || s.to === "SEZ") {
        kind = "Zero-rated (IGST)";
        why = s.to === "SEZ"
          ? "Supplies to an SEZ are treated as inter-state and zero-rated, even if the SEZ is in the supplier's own state."
          : "Exports are zero-rated inter-state supplies.";
        if (s.lut) { lines.push(["IGST", 0, 0]); why += " Under a Letter of Undertaking (LUT), no IGST is charged."; }
        else { lines.push(["IGST", s.rate, roundHalfUp(paise * s.rate / 100)]); why += " Without LUT, IGST is paid and later claimed as a refund."; }
      } else if (s.to === s.from) {
        const local = from.kind === "ut" ? "UTGST" : "SGST";
        kind = `Intra-state: CGST + ${local}`;
        why = `Supplier and place of supply are both in ${from.name}, so the tax is split equally between the Centre and the ${local === "UTGST" ? "Union Territory" : "state"}.`;
        lines.push(["CGST", s.rate / 2, roundHalfUp(paise * s.rate / 200)]);
        lines.push([local, s.rate / 2, roundHalfUp(paise * s.rate / 200)]);
      } else {
        kind = "Inter-state: IGST";
        why = `Goods/services move from ${from.name} to ${stateBy[s.to].name}. The Centre collects IGST and the ${stateBy[s.to].name} share flows to the destination state.`;
        lines.push(["IGST", s.rate, roundHalfUp(paise * s.rate / 100)]);
      }
      const taxTotal = lines.reduce((a, l) => a + l[2], 0);
      const posLabel = s.to === "EXP" ? "96-Other Countries" : s.to === "SEZ" ? `${s.from}-${from.name} (SEZ)` : `${s.to}-${stateBy[s.to].name}`;

      box.innerHTML = `
        <h3>🧮 GST split calculator</h3>
        <div class="row">
          <label>Supplier state <select id="gFrom">${stateOpt(s.from)}</select></label>
          <label>Place of supply <select id="gTo">${stateOpt(s.to, special.replace(`value="${s.to}"`, `value="${s.to}" selected`))}</select></label>
        </div>
        <div class="row mt">
          <label>Item <select id="gHsn"><option value="">— custom rate —</option>${HSN.map(h => `<option value="${h.code}" ${h.code === s.hsn ? "selected" : ""}>${h.code} · ${h.desc} (${h.rate}%)</option>`).join("")}</select></label>
          <label>Rate <select id="gRate" ${s.hsn ? "disabled" : ""}>${[0, 5, 18, 40].map(r => `<option ${r === s.rate ? "selected" : ""}>${r}</option>`).join("")}</select> %</label>
          <label>Taxable value ₹ <input type="number" id="gVal" value="${s.value}" min="0" step="0.01" style="width:130px"/></label>
          ${s.to === "EXP" || s.to === "SEZ" ? `<label><input type="checkbox" id="gLut" ${s.lut ? "checked" : ""}/> Under LUT</label>` : ""}
        </div>
        <div class="grid grid-2 mt">
          <div>
            <div class="badge st-rolling" style="font-size:.85rem">${kind}</div>
            <p class="small">${why}</p>
            <button class="btn small" id="gSwap">⇄ Swap states</button>
          </div>
          <div class="invoice-prev">
            <div class="small muted">Invoice preview</div>
            <div class="small">Supplier GSTIN: <code>${s.from}AAPFU0939F1Z…</code> <span class="muted">(state code ${s.from})</span></div>
            <div class="small">Place of supply: <b>${posLabel}</b></div>
            <table class="mini">
              <tr><td>Taxable value${s.hsn ? ` (HSN/SAC ${s.hsn})` : ""}</td><td style="text-align:right">${inr(paise / 100)}</td></tr>
              ${lines.map(l => `<tr><td>${l[0]} @ ${l[1]}%</td><td style="text-align:right">${inr(l[2] / 100)}</td></tr>`).join("")}
              <tr><th>Invoice total</th><th style="text-align:right">${inr((paise + taxTotal) / 100)}</th></tr>
            </table>
          </div>
        </div>`;

      box.querySelector("#gFrom").onchange = e => { s.from = e.target.value; draw(); };
      box.querySelector("#gTo").onchange = e => { s.to = e.target.value; draw(); };
      box.querySelector("#gRate").onchange = e => { s.rate = Number(e.target.value); draw(); };
      box.querySelector("#gVal").onchange = e => { s.value = e.target.value; draw(); };
      box.querySelector("#gHsn").onchange = e => { s.hsn = e.target.value; const h = HSN.find(x => x.code === s.hsn); if (h) s.rate = h.rate; draw(); };
      const lut = box.querySelector("#gLut"); if (lut) lut.onchange = e => { s.lut = e.target.checked; draw(); };
      box.querySelector("#gSwap").onclick = () => { if (stateBy[s.to]) { [s.from, s.to] = [s.to, s.from]; draw(); } };
    }
    draw();

    el.querySelector("#stFilter").addEventListener("input", e => {
      const q = e.target.value.toLowerCase();
      el.querySelectorAll("#stTable tr[data-t]").forEach(r => { r.style.display = r.dataset.t.includes(q) ? "" : "none"; });
    });

    window.TLA.runQuiz(el.querySelector("#gstQuiz"), [
      { q: "A Pune (Maharashtra) company sells software services at 18% to a registered client in Bengaluru (Karnataka). What tax applies?", options: ["9% CGST + 9% SGST", "18% IGST", "18% SGST", "No GST"], answer: 1, explain: "B2B services: place of supply = recipient's state (Karnataka) ≠ supplier's state, so it is inter-state and IGST applies." },
      { q: "A Gujarat supplier sells to an SEZ unit also located in Gujarat. How is it treated?", options: ["Intra-state: CGST + SGST", "Inter-state zero-rated supply", "Exempt", "UTGST"], answer: 1, explain: "Supplies to SEZs are always inter-state and zero-rated." },
      { q: "Which tax applies to an intra-state sale within Chandigarh?", options: ["CGST + SGST", "CGST + UTGST", "IGST", "None"], answer: 1, explain: "Chandigarh is a UT without a legislature, so UTGST replaces SGST." },
      { q: "Can CGST credit be used to pay SGST liability?", options: ["Yes, always", "No, never", "Only after IGST credit is used", "Only in UTs"], answer: 1, explain: "CGST credit can pay CGST or IGST, never SGST (and vice versa)." },
      { q: "A company ships stock from its Delhi warehouse to its own Haryana branch. Is GST due?", options: ["No, same company", "Yes, IGST: separate GSTINs are distinct persons", "Only CGST", "Only if sold later"], answer: 1, explain: "Each state registration is a distinct person, so inter-state stock transfers attract IGST." }
    ]);
  }

  window.DEEP_DIVES = window.DEEP_DIVES || {};
  window.DEEP_DIVES.IN = [
    { key: "hsn", name: "HSN / SAC codes", html: hsnHtml, mount: hsnMount },
    { key: "gst", name: "State-to-state GST", html: gstHtml, mount: gstMount }
  ];
})();
