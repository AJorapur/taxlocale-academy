/* Learning modules — written for product managers and engineers building localized apps. */
window.LESSONS = [
  {
    id: "indirect-tax-101", icon: "🧾", minutes: 6,
    title: "Indirect tax 101: VAT, GST & sales tax",
    summary: "How consumption taxes work and why VAT systems need input-credit tracking.",
    sections: [
      { h: "Three families of consumption tax", html: `
        <p>Most countries tax consumption with one of three models:</p>
        <ul>
          <li><b>VAT (Value Added Tax)</b>: charged at every stage of the supply chain. Businesses deduct the VAT they paid (<i>input tax</i>) from the VAT they charged (<i>output tax</i>). Used in 170+ countries, including the whole EU.</li>
          <li><b>GST (Goods and Services Tax)</b>: the same mechanism as VAT under another name (India, Australia, Singapore, Canada).</li>
          <li><b>Sales tax</b>: charged only once, at the final sale to the consumer. The main example is the US, where it is set by states and localities.</li>
        </ul>` },
      { h: "Worked example: the VAT credit chain (20%)", html: `
        <table class="mini">
          <tr><th>Stage</th><th>Sells for (net)</th><th>VAT charged</th><th>VAT credit</th><th>Pays to state</th></tr>
          <tr><td>Farmer → Miller</td><td>100</td><td>20</td><td>0</td><td>20</td></tr>
          <tr><td>Miller → Baker</td><td>150</td><td>30</td><td>20</td><td>10</td></tr>
          <tr><td>Baker → Consumer</td><td>200</td><td>40</td><td>30</td><td>10</td></tr>
          <tr><td colspan="4"><b>Total collected by the state</b></td><td><b>40</b></td></tr>
        </table>
        <p>The state collects 20% of the final price (40), split along the chain. To claim its credit, each business needs a <b>valid invoice</b>. That is why governments care so much about invoices.</p>` },
      { h: "Why this matters for software", html: `
        <p>Your app must record, per line: the net amount, the tax rate/category, the tax amount, and the parties' tax IDs. Purchase-side software must capture input VAT so customers can reclaim it. Sales-tax systems instead need precise <b>location</b> and <b>product taxability</b> data.</p>` }
    ],
    takeaways: ["VAT and GST are multi-stage taxes with input credits; sales tax is single-stage.", "Invoices are the legal basis for reclaiming tax.", "Store tax per line: base, category, rate, amount."],
    quiz: [
      { q: "In a VAT system, what can a business deduct from the VAT it charges customers?", options: ["Corporate income tax", "VAT paid on its own purchases (input tax)", "Payroll taxes", "Nothing"], answer: 1, explain: "The input-credit mechanism means each business only remits tax on the value it adds." },
      { q: "Which country uses a state-level sales tax instead of a VAT?", options: ["Germany", "Australia", "United States", "Japan"], answer: 2, explain: "The US has no federal VAT; 45 states plus DC levy sales tax." },
      { q: "GST in India, Australia and Singapore is essentially…", options: ["A tariff on imports", "A VAT-style multi-stage tax", "An income tax", "A payroll tax"], answer: 1, explain: "GST works like VAT, with input credits." }
    ]
  },
  {
    id: "rates-place-of-supply", icon: "📍", minutes: 7,
    title: "Rates, exemptions, reverse charge & place of supply",
    summary: "Standard vs reduced vs zero vs exempt, and how to decide WHERE a sale is taxed.",
    sections: [
      { h: "Rate categories", html: `
        <ul>
          <li><b>Standard rate</b>: applies by default (e.g. 19% in Germany).</li>
          <li><b>Reduced rates</b>: for essentials such as food and books (e.g. 7% in Germany).</li>
          <li><b>Zero-rated</b>: taxed at 0%, and the seller <i>can still reclaim</i> input tax (exports, for example).</li>
          <li><b>Exempt</b>: no VAT is charged and the seller <i>cannot reclaim</i> input tax (financial services, for example).</li>
          <li><b>Out of scope</b>: not a supply for VAT purposes at all.</li>
        </ul>
        <p class="callout">Zero-rated and exempt both show 0 on the invoice but have different accounting effects. Model them as different <b>tax categories</b>, not just "rate = 0". EN 16931 uses category codes such as S, Z, E, AE (reverse charge), K (intra-EU) and G (export).</p>` },
      { h: "Place of supply", html: `
        <p>Before applying a rate, the tax engine decides <b>which country (or state) gets the tax</b>. Typical rules:</p>
        <ul>
          <li><b>Goods</b>: usually where the goods are delivered or shipped from.</li>
          <li><b>B2B services</b>: usually where the <i>customer</i> is established.</li>
          <li><b>B2C digital services</b>: where the <i>consumer</i> lives (in the EU, declared via the OSS scheme).</li>
        </ul>
        <p>In India, place of supply also decides between CGST+SGST (same state) and IGST (different states). In Canada it picks GST, HST or GST+QST.</p>` },
      { h: "Reverse charge", html: `
        <p>In many cross-border B2B sales the <b>buyer</b> accounts for the VAT instead of the seller. The invoice shows no VAT, plus a legal mention such as <i>"Reverse charge"</i> or <i>"Autoliquidation"</i>. Your app must validate the buyer's VAT ID (e.g. via the EU VIES service) before applying it.</p>` },
      { h: "Effective dating", html: `<p>Rates change: India in 2025, Nova Scotia in 2025, Singapore in 2024. Store rates with <code>valid_from</code> / <code>valid_to</code>, and calculate based on the <b>tax point date</b> (date of supply), not "today".</p>` }
    ],
    takeaways: ["Zero-rated ≠ exempt: model tax categories, not just rates.", "Place-of-supply rules come before rate lookup.", "Reverse charge requires validated buyer tax IDs and legal wording.", "Always effective-date your rates."],
    quiz: [
      { q: "What is the key difference between zero-rated and exempt supplies?", options: ["There is none", "Zero-rated allows input tax recovery; exempt does not", "Exempt allows input tax recovery; zero-rated does not", "Zero-rated is only for services"], answer: 1, explain: "Both show 0 tax on the invoice, but only zero-rated supplies keep the right to deduct input VAT." },
      { q: "Under reverse charge, who accounts for the VAT?", options: ["The seller", "The buyer", "The bank", "The logistics provider"], answer: 1, explain: "The buyer self-assesses the VAT. The invoice shows no VAT, plus a reverse-charge mention." },
      { q: "Which date should normally decide the VAT rate on an invoice?", options: ["The date the invoice is printed", "Today's date", "The tax point / date of supply", "The payment due date"], answer: 2, explain: "Use effective-dated rates keyed on the tax point." }
    ]
  },
  {
    id: "invoice-legal-document", icon: "📄", minutes: 5,
    title: "The invoice as a legal document",
    summary: "Mandatory fields, numbering, credit notes and why you can never just edit an invoice.",
    sections: [
      { h: "Mandatory content", html: `
        <p>Most VAT countries require at least: issue date, a <b>unique sequential number</b>, supplier and customer names and addresses, tax IDs, a description of goods/services, quantity, date of supply, net amount per rate, the rate, the tax amount, and legal mentions for exemptions or reverse charge.</p>
        <p>Many countries add their own: HSN codes (India), SIREN (France), Codice Destinatario (Italy), a QR code (Saudi Arabia, Spain, India), the T-number (Japan).</p>` },
      { h: "Numbering rules", html: `
        <ul>
          <li>Numbers must be <b>unique and sequential</b>. Many authorities treat gaps as a red flag.</li>
          <li>You may use several <b>series</b> (e.g. per branch or document type), but each must be continuous.</li>
          <li>Some countries reset per fiscal year (India: max 16 characters, unique per FY).</li>
          <li>Generate numbers <b>at issuance</b>, transactionally. A draft has no legal number.</li>
        </ul>` },
      { h: "Corrections = new documents", html: `
        <p>A legal invoice is immutable once issued. To fix one you issue a <b>credit note</b> (or a "red-letter fapiao" in China, a cancellation in Mexico) that references the original. Your data model should link documents, never overwrite them.</p>` },
      { h: "Language & retention", html: `<p>Some countries require the local language (Arabic in Saudi Arabia, French in Quebec). Retention periods range from about 4 to over 10 years, and archives must stay readable, intact and authentic for all of that time.</p>` }
    ],
    takeaways: ["Sequential, gap-free numbering per series, assigned at issuance.", "Issued invoices are immutable: correct with credit notes.", "Each country adds mandatory fields: drive templates from configuration."],
    quiz: [
      { q: "A customer spots a wrong price on an issued invoice. What is the compliant fix?", options: ["Edit the invoice in the database", "Delete it and reuse the number", "Issue a credit note referencing it, then a new invoice", "Ignore it"], answer: 2, explain: "Issued invoices are immutable. Corrections are separate linked documents." },
      { q: "When should a legal invoice number be assigned?", options: ["When a draft is created", "At final issuance, transactionally", "At month end", "When paid"], answer: 1, explain: "Assigning numbers to drafts creates gaps when drafts are deleted." },
      { q: "Which is a typical India-specific invoice field?", options: ["SIREN", "HSN/SAC code", "Codice Destinatario", "T-number"], answer: 1, explain: "HSN (goods) / SAC (services) classification codes are required on Indian GST invoices." }
    ]
  },
  {
    id: "einvoicing-models", icon: "⚡", minutes: 8,
    title: "E-invoicing & continuous transaction controls (CTC)",
    summary: "Post-audit vs clearance vs real-time reporting, Peppol and the formats you'll meet.",
    sections: [
      { h: "A PDF is not an e-invoice", html: `<p>An <b>e-invoice</b> is a <i>structured</i> machine-readable document (XML/JSON) that follows a defined standard. A PDF sent by email is just an electronic picture of an invoice. Germany, France, Poland and others now require the structured kind.</p>` },
      { h: "The main models", html: `
        <ul>
          <li><b>Post-audit</b>: parties exchange e-invoices directly. The authority audits later (Germany, Australia).</li>
          <li><b>Clearance</b>: the invoice must be validated or stamped by the tax authority (or an accredited provider) <i>before</i> it is legally valid (Italy SdI, Mexico CFDI, Brazil NF-e, Poland KSeF, India IRP, Saudi Arabia FATOORA).</li>
          <li><b>Real-time reporting</b>: invoices are exchanged freely but data is reported to the authority within hours or days (Spain SII, Saudi B2C, Hungary).</li>
          <li><b>Decentralised CTC / 5-corner</b>: Peppol exchange where service providers also send tax data to the authority (France, UAE, Singapore, Belgium from 2028).</li>
        </ul>` },
      { h: "Peppol: 4 corners and 5 corners", html: `
        <p><b>Peppol</b> is an international network. The sender (corner 1) gives the invoice to its Access Point (2), which delivers it to the receiver's Access Point (3), which hands it to the receiver (4). In the <b>5-corner</b> model, the Access Points also report to the tax authority (5).</p>
        <div class="diagram">C1 Seller ➜ C2 Access Point ➜ C3 Access Point ➜ C4 Buyer<br><span>⤷ C5 Tax authority (5-corner)</span></div>` },
      { h: "Formats you'll meet", html: `
        <ul>
          <li><b>EN 16931</b>: the EU semantic standard, expressed as <b>UBL 2.1</b> or <b>UN/CEFACT CII</b>.</li>
          <li><b>Peppol BIS 3.0 / PINT</b>: Peppol profiles (PINT AE, PINT SG, JP PINT, PINT A-NZ).</li>
          <li><b>Hybrid</b>: Factur-X / ZUGFeRD is a PDF/A-3 with an XML file embedded inside.</li>
          <li><b>National</b>: FatturaPA, CFDI, NF-e, FA(3), GST INV-01 JSON.</li>
        </ul>` },
      { h: "Architecture implications", html: `<p>Clearance makes invoicing <b>asynchronous and failure-prone</b>: model statuses (draft → submitted → accepted/rejected → cancelled), retry safely with idempotency keys, plan for authority downtime (offline/contingency modes), and store the authority's response (UUID, IRN, KSeF number, stamp) as part of the legal record.</p>` }
    ],
    takeaways: ["Structured data, not PDFs.", "Clearance = no valid invoice without authority approval.", "Peppol is spreading worldwide; 5-corner adds tax reporting.", "Design invoicing as an async state machine."],
    quiz: [
      { q: "In a clearance model, when is an invoice legally valid?", options: ["When emailed", "When the buyer pays", "After validation by the tax authority / accredited provider", "At month end"], answer: 2, explain: "Clearance countries such as Italy, Mexico and Poland require pre-approval." },
      { q: "What is corner 5 in the Peppol 5-corner model?", options: ["The buyer's bank", "The tax authority", "A second buyer", "The printer"], answer: 1, explain: "Access Points report invoice data to the tax authority." },
      { q: "Factur-X / ZUGFeRD is…", options: ["A pure JSON format", "A PDF/A-3 with embedded structured XML", "A Peppol access point", "A tax ID"], answer: 1, explain: "Hybrid formats are human-readable PDFs with machine-readable XML inside." },
      { q: "Which country uses CFDI?", options: ["Brazil", "Mexico", "Spain", "Chile"], answer: 1, explain: "CFDI 4.0 is stamped by a PAC for SAT in Mexico." }
    ]
  },
  {
    id: "digital-reporting", icon: "📊", minutes: 5,
    title: "Digital reporting: SAF-T, MTD, SII & e-ledgers",
    summary: "Beyond invoices: authorities increasingly want your ledgers and returns in digital form.",
    sections: [
      { h: "Periodic returns", html: `<p>Every VAT country requires periodic returns (monthly, quarterly or annual) summarising output and input tax. More and more of them must be filed through <b>APIs</b> or as structured files, for example UK MTD, Poland JPK_V7 and India GSTR.</p>` },
      { h: "SAF-T", html: `<p>The <b>Standard Audit File for Tax</b> (OECD) is an XML export of your accounting data: general ledger, customers, suppliers, invoices and payments. Versions are used in Portugal, Poland (JPK), Norway, Romania and other countries, and France has its own FEC file. Your ERP must be able to generate it on request.</p>` },
      { h: "Real-time and near-real-time", html: `<p>Spain's SII requires invoice records within 4 days. Some countries pre-fill VAT returns from e-invoice data (Italy). The trend is that <b>the authority already knows your numbers</b>, so data quality and reconciliation are critical.</p>` }
    ],
    takeaways: ["Expect API-based filing.", "Keep ledgers exportable to SAF-T-like formats.", "Reconcile e-invoice data with returns automatically."],
    quiz: [
      { q: "What does SAF-T stand for?", options: ["Secure API For Taxes", "Standard Audit File for Tax", "Sales And Fiscal Tracking", "Simplified Accounting For Traders"], answer: 1, explain: "An OECD standard XML export of accounting data." },
      { q: "UK 'Making Tax Digital' requires…", options: ["Paper returns", "Digital records and filing via compatible software/APIs", "Clearance of every invoice", "Peppol for B2C"], answer: 1, explain: "MTD requires digital records and API filing, with 'digital links'." }
    ]
  },
  {
    id: "rounding-money", icon: "🔢", minutes: 6,
    title: "Money, precision & rounding",
    summary: "Why a one-cent difference can make an invoice non-compliant, and how to avoid it.",
    sections: [
      { h: "Never use floating point for money", html: `<p><code>0.1 + 0.2 = 0.30000000000000004</code>. Store amounts as integers in <b>minor units</b> (cents) or use a decimal type. Keep unrounded intermediate values only where the rules allow it.</p>` },
      { h: "Currency decimals differ", html: `
        <ul>
          <li><b>0 decimals</b>: JPY, KRW, CLP</li>
          <li><b>2 decimals</b>: EUR, USD, INR (most currencies)</li>
          <li><b>3 decimals</b>: KWD, BHD, OMR, JOD</li>
        </ul>
        <p>Use ISO 4217 data (e.g. <code>Intl.NumberFormat(…).resolvedOptions().maximumFractionDigits</code>) instead of hardcoding 2.</p>` },
      { h: "Per-line vs per-invoice rounding", html: `
        <p>Rounding the tax on each line and then summing can give a different total than rounding once on the invoice total. Countries prescribe or prefer one method. <b>Japan's Qualified Invoice System</b>, for example, requires rounding <b>once per tax rate per invoice</b>. Try it yourself in the <a href="#/labs">Rounding Lab</a>.</p>` },
      { h: "Tax-inclusive pricing", html: `<p>B2C prices often must include tax (EU, Australia, Singapore, Japan). Calculating backwards (<code>net = gross / (1 + rate)</code>) introduces rounding differences, so decide which value is the "source of truth" and keep it.</p>` },
      { h: "Rounding modes", html: `<p>Most tax authorities use commercial rounding (half away from zero). Banker's rounding (half to even), the default in some languages and databases, can produce non-compliant results. Make the mode explicit.</p>` }
    ],
    takeaways: ["Integers or decimals for money, never floats.", "Currency decimals come from ISO 4217 data.", "Rounding method (line vs total) is a country rule.", "Be explicit about rounding mode."],
    quiz: [
      { q: "How many decimals does the Japanese yen use?", options: ["0", "2", "3", "4"], answer: 0, explain: "JPY has no minor unit in practice: ¥1,234." },
      { q: "Japan's Qualified Invoice System requires consumption tax to be rounded…", options: ["Per line", "Once per tax rate per invoice", "Never", "Per item unit"], answer: 1, explain: "Round once per rate on each qualified invoice." },
      { q: "Which currency has 3 decimal places?", options: ["EUR", "KWD", "JPY", "GBP"], answer: 1, explain: "Kuwaiti dinar (also BHD, OMR, JOD)." }
    ]
  },
  {
    id: "locale-formats", icon: "🌐", minutes: 6,
    title: "Locale formats: numbers, dates, calendars, RTL",
    summary: "The formatting layer of localization, and how to stop hardcoding it.",
    sections: [
      { h: "Numbers", html: `
        <ul>
          <li>en-US: 1,234,567.89 · de-DE: 1.234.567,89 · fr-FR: 1 234 567,89 (narrow no-break space)</li>
          <li>en-IN: 12,34,567.89 (lakh grouping) · de-CH: 1’234’567.89</li>
          <li>ar-SA may use Arabic-Indic digits: ١٬٢٣٤٬٥٦٧٫٨٩</li>
        </ul>
        <p>Always format with <code>Intl.NumberFormat</code> / CLDR, and parse user input according to the locale.</p>` },
      { h: "Dates & calendars", html: `
        <p>03/04/2026 means March 4 in the US but 3 April in the UK. Exchange dates in <b>ISO 8601</b> (2026-04-03) and format them only for display. Some markets use other calendars: Hijri/Umm al-Qura (Saudi Arabia), Japanese era (Reiwa), Buddhist (Thailand), Persian (Iran).</p>
        <p>Fiscal years differ: India and Japan (often) April–March, Australia July–June, UK personal tax year 6 April.</p>` },
      { h: "Text direction, names, addresses", html: `<p>Arabic and Hebrew are right-to-left. Use logical CSS properties (<code>margin-inline-start</code>) and <code>dir="rtl"</code>. Name order and address formats vary (Japan: family name first; addresses from largest to smallest unit). Don't force "First / Last name" or a US-style state field.</p>` }
    ],
    takeaways: ["Use Intl/CLDR, never hand-rolled formats.", "ISO 8601 for storage & APIs.", "Support alternative calendars and fiscal years.", "Design for RTL from day one."],
    quiz: [
      { q: "How is 1234567.89 formatted in India (en-IN)?", options: ["1,234,567.89", "12,34,567.89", "1.234.567,89", "1 234 567,89"], answer: 1, explain: "Indian numbering uses lakh/crore grouping." },
      { q: "Best practice for dates in APIs and storage?", options: ["MM/DD/YYYY", "DD.MM.YYYY", "ISO 8601 (YYYY-MM-DD)", "Unix timestamps as strings in local time"], answer: 2, explain: "Store in ISO 8601 or UTC, format for display only." },
      { q: "Australia's financial year runs…", options: ["Jan–Dec", "Apr–Mar", "Jul–Jun", "Oct–Sep"], answer: 2, explain: "1 July – 30 June." }
    ]
  },
  {
    id: "privacy-residency", icon: "🔒", minutes: 5,
    title: "Data privacy, residency & retention conflicts",
    summary: "GDPR, LGPD, PIPL, DPDP and what happens when 'right to erasure' meets '10-year retention'.",
    sections: [
      { h: "The main laws", html: `
        <ul>
          <li><b>EU/EEA</b>: GDPR · <b>UK</b>: UK GDPR + DPA 2018</li>
          <li><b>Brazil</b>: LGPD · <b>India</b>: DPDP Act 2023</li>
          <li><b>China</b>: PIPL + Data Security Law (strict cross-border transfer rules)</li>
          <li><b>Saudi Arabia / UAE</b>: PDPL · <b>Japan</b>: APPI · <b>Singapore</b>: PDPA</li>
          <li><b>US</b>: state laws (CCPA/CPRA and others)</li>
        </ul>` },
      { h: "Retention vs erasure", html: `<p>A customer may ask you to delete their data, but tax law may oblige you to keep invoices for 6–10 years. Legal obligations usually override erasure. <b>Restrict</b> the data instead: lock it, limit access, and delete it automatically when retention expires. Build retention policies per country and document type.</p>` },
      { h: "Data residency", html: `<p>Some regimes require data to be stored or processed locally (China in particular; some sectors elsewhere). Tax archives sometimes must be accessible to the authority on request, and some countries require approval to store them abroad. Choose your hosting regions with this in mind.</p>` }
    ],
    takeaways: ["Tax retention usually overrides erasure: restrict, then delete on expiry.", "Retention periods differ by country.", "Check data-residency rules before choosing cloud regions."],
    quiz: [
      { q: "A German customer requests erasure, but their invoices are 3 years old. What should you do?", options: ["Delete everything immediately", "Keep invoices under restricted access until retention expires", "Ignore the request", "Move the data to another country"], answer: 1, explain: "Legal retention obligations override erasure. Restrict access and delete when retention ends." },
      { q: "Which country's regime is best known for strict data-localization and cross-border transfer rules?", options: ["Australia", "China", "Canada", "Belgium"], answer: 1, explain: "PIPL, the DSL and the CSL impose security assessments or standard contracts for transfers." }
    ]
  },
  {
    id: "architecture", icon: "🏗️", minutes: 7,
    title: "Architecting a localizable tax & invoicing system",
    summary: "Patterns that let you add a new country without rewriting your app.",
    sections: [
      { h: "Core principles", html: `
        <ol>
          <li><b>Separate the tax engine</b> from business logic. Input: parties, addresses, items, dates. Output: tax lines.</li>
          <li><b>Rules as data</b>: rates, categories, thresholds and mandatory fields live in effective-dated configuration, not code.</li>
          <li><b>Country packs / adapters</b>: one module per country (formats, numbering, e-invoicing connector, templates) behind a common interface.</li>
          <li><b>Canonical invoice model</b> close to EN 16931 / UBL, mapped to national formats at the edge.</li>
          <li><b>Immutable documents + audit trail</b>: append-only history, linked credit notes, hash chains where required.</li>
          <li><b>Async integration</b>: queues, retries, idempotency keys, status callbacks and contingency modes.</li>
        </ol>` },
      { h: "Build vs buy", html: `<p>For US sales tax, multi-country e-invoicing and Peppol, specialised providers (tax engines, Access Points, PACs, PAs, ASPs) are often mandatory or far cheaper than building your own. Keep your canonical model and adapters, and treat providers as plug-ins.</p>` },
      { h: "Testing & go-live", html: `
        <ul>
          <li>Use official validators and sandboxes (KoSIT, SdI test, ZATCA sandbox, KSeF test environment).</li>
          <li>Build golden-file tests per country: input → expected XML.</li>
          <li>Run country features behind flags, and monitor rejection rates after go-live.</li>
          <li>Subscribe to regulatory updates. This page goes out of date quickly.</li>
        </ul>` }
    ],
    takeaways: ["Tax engine + rules-as-data + country adapters.", "Canonical model mapped to local formats.", "Immutable, auditable, async.", "Validate with official tools; monitor change."],
    quiz: [
      { q: "Where should VAT rates and thresholds ideally live?", options: ["Hardcoded constants", "Effective-dated configuration/data", "In the UI", "In the PDF template"], answer: 1, explain: "Rates change. Store them as effective-dated data." },
      { q: "Why use an idempotency key when submitting to a clearance platform?", options: ["To encrypt data", "To avoid duplicate invoices when retrying after timeouts", "To compress XML", "It is required by GDPR"], answer: 1, explain: "Retries after network errors must not create duplicates." }
    ]
  },
  {
    id: "flow-o2c", track: "flows", icon: "💰", minutes: 6,
    title: "Order to cash: where output tax happens",
    summary: "Follow a sale from order to cash and see where each tax rule applies.",
    sections: [
      { h: "The flow", html: `<div class="diagram">Quote/Order ➜ Ship ➜ Invoice ➜ Payment ➜ (Returns/Credit note) ➜ Tax return</div>
        <p>Every step can carry tax logic. The earlier a tax decision is made, the cheaper mistakes are to fix: a wrong rate on the <b>order</b> becomes a wrong invoice, a wrong return and, in clearance countries, a rejected document.</p>` },
      { h: "Order: decide the tax", html: `<ul>
        <li><b>Who</b> is the customer? B2B (valid tax ID) or B2C changes the place of supply and reverse charge.</li>
        <li><b>Where</b> is the supply? The ship-to address for goods, or the customer's location for services.</li>
        <li><b>What</b> is sold? A product tax code (HSN/NCM or a taxability code) drives the rate.</li></ul>` },
      { h: "Shipment and invoice", html: `<p>The <b>tax point</b> (when tax becomes due) is often the delivery date. Some countries control the movement itself (India's e-way bill, Brazil's NF-e before goods leave, Mexico's Carta Porte). The invoice is the legal record, and in clearance countries it isn't valid until the authority approves it.</p>` },
      { h: "Payment and returns", html: `<p>Payment can trigger tax in <b>cash-accounting</b> regimes (Mexico's IVA). Customers may <b>withhold</b> taxes and pay you a net amount (India TDS, Brazil). Returns always go through a <b>credit note</b> that mirrors the original invoice's tax.</p>` }
    ],
    takeaways: ["Tax is decided at order time from who, where and what.", "Shipment can be a tax event on its own.", "Payments can trigger or reduce tax.", "Returns = credit notes that mirror the original."],
    quiz: [
      { q: "Which three facts mainly determine tax on a sales order line?", options: ["Price, colour, size", "Customer status, place of supply, product tax code", "Salesperson, discount, currency", "Warehouse, carrier, weight"], answer: 1, explain: "Who, where and what drive the tax determination." },
      { q: "In Brazil, when can goods leave the warehouse?", options: ["Any time", "After the NF-e is authorised (or in contingency mode)", "After payment", "At month end"], answer: 1, explain: "Fiscal documents must be authorised before goods move." },
      { q: "A customer pays your invoice net of withholding tax. What do you need to reconcile it?", options: ["Nothing", "The withholding certificate, to claim the tax withheld", "A new invoice", "A credit note"], answer: 1, explain: "The withheld amount is a tax prepayment you claim with the certificate." }
    ]
  },
  {
    id: "flow-p2p", track: "flows", icon: "🛒", minutes: 6,
    title: "Procure to pay: recovering input tax",
    summary: "Buying side: supplier checks, e-invoice receipt, three-way match, reverse charge and withholding.",
    sections: [
      { h: "The flow", html: `<div class="diagram">Supplier onboarding ➜ Purchase order ➜ Goods receipt ➜ Supplier invoice ➜ Payment ➜ Input tax claim</div>` },
      { h: "Supplier master data is tax data", html: `<p>Validate the supplier's tax ID and registration, store whether withholding applies, and verify the bank account (Poland's white list, fraud prevention). Bad master data causes lost tax credits later.</p>` },
      { h: "Supplier invoice: the key control", html: `<ul>
        <li><b>Receive</b> structured e-invoices where mandated (Germany since 2025, Italy SdI, Poland KSeF, India IRN).</li>
        <li><b>Three-way match</b>: the purchase order, goods receipt and invoice must agree on quantity, price <i>and tax</i>.</li>
        <li><b>Recoverability</b>: input tax is recoverable only with a valid invoice and for business use. Some countries also require the supplier to have reported it (India GSTR-2B).</li>
        <li><b>Reverse charge</b>: for foreign services and some domestic sectors, you self-assess the VAT.</li>
        <li><b>US use tax</b>: if the vendor didn't charge sales tax, you may owe it yourself.</li></ul>` },
      { h: "Payment", html: `<p>Withhold taxes where required and issue certificates. Some regimes make input credits depend on payment (Mexico, cash-based) or on paying within a deadline (India: 180 days).</p>` }
    ],
    takeaways: ["Supplier master data drives later compliance.", "Three-way match includes tax.", "Input tax is recoverable only under conditions.", "Reverse charge and use tax are self-assessed."],
    quiz: [
      { q: "What is a three-way match?", options: ["Three approvers sign a PO", "Matching PO, goods receipt and supplier invoice", "Three suppliers bid", "Matching three currencies"], answer: 1, explain: "It ensures you pay (and claim tax) only for what was ordered and received." },
      { q: "In India, when can you claim input tax credit on a supplier invoice?", options: ["Always on receipt", "When it appears in your GSTR-2B (the supplier reported it)", "Only at year end", "Never for B2B"], answer: 1, explain: "Credits are matched against suppliers' filings." },
      { q: "A US business buys taxable equipment from a vendor who charged no sales tax. What does it owe?", options: ["Nothing", "Use tax", "VAT", "Customs duty"], answer: 1, explain: "Use tax is the buyer-side counterpart to sales tax." }
    ]
  },
  {
    id: "flow-inventory", track: "flows", icon: "🏭", minutes: 5,
    title: "Inventory & logistics: tax without a sale",
    summary: "Transfers, transport documents, imports/exports and stock write-offs.",
    sections: [
      { h: "Moving goods can be a tax event", html: `<ul>
        <li><b>Transfers between registrations</b>: India treats each state GSTIN as a separate person, so a branch transfer is a taxable supply (IGST). In the EU, moving your own goods to another member state is a deemed intra-EU supply.</li>
        <li><b>Transport documents</b>: e-way bill (India), NF-e + CT-e + MDF-e (Brazil), Carta Porte (Mexico), DDT (Italy), e-İrsaliye (Türkiye).</li></ul>` },
      { h: "Import & export", html: `<p>Customs classification (HS codes) drives duties and import VAT. Exports are zero-rated only with <b>proof of export</b>. Incoterms decide who is the importer of record. Postponed import VAT (e.g. UK) avoids paying tax at the border.</p>` },
      { h: "Stock valuation and adjustments", html: `<p>Inventory cost excludes recoverable VAT but includes duties and non-recoverable taxes such as Canadian PST. Write-offs, theft or free samples can require <b>reversing input tax</b> or treating the goods as a deemed supply.</p>` }
    ],
    takeaways: ["Internal transfers can be taxable.", "Transport documents are tax documents in many countries.", "Proof of export protects zero-rating.", "Adjustments can reverse input tax."],
    quiz: [
      { q: "Why can a transfer between two warehouses of the same company be taxable?", options: ["It never is", "When the warehouses have different tax registrations (e.g. different Indian states or EU countries)", "Only if goods are damaged", "Only for food"], answer: 1, explain: "Tax registrations, not legal entities, define the parties." },
      { q: "What keeps an export zero-rated?", options: ["A sales contract", "Proof that the goods left the country", "A discount", "Payment in foreign currency"], answer: 1, explain: "Without export evidence, domestic VAT may apply." },
      { q: "Should recoverable VAT be included in inventory cost?", options: ["Yes", "No, only non-recoverable taxes and duties", "Only in Japan", "Only at year end"], answer: 1, explain: "Recoverable VAT is a receivable, not a cost." }
    ]
  },
  {
    id: "flow-r2r", track: "flows", icon: "📚", minutes: 5,
    title: "Record to report: from ledger to tax return",
    summary: "Tax accounts, reconciliations, returns, audit files and retention.",
    sections: [
      { h: "Design the tax ledger", html: `<p>Use separate accounts for each tax type and component (e.g. CGST / SGST / IGST, or GST / PST / QST). Map every internal tax code to an account <b>and</b> a tax return box, so returns can be produced automatically and audited.</p>` },
      { h: "Reconcile before you file", html: `<ul>
        <li>Tax ledger vs invoice registers</li>
        <li>Your data vs the authority's data (cleared e-invoices, supplier filings)</li>
        <li>The fiscal year calendar: April–March (India), July–June (Australia, Pakistan)</li></ul>` },
      { h: "Returns, audit files and archives", html: `<p>Returns are increasingly filed via APIs (UK MTD, India GST). Authorities can ask for <b>SAF-T</b> or national audit files (Poland JPK, Brazil SPED, France FEC). Keep a complete audit trail from return box → journal → source document, and archive for 5–10+ years in a tamper-proof way.</p>` }
    ],
    takeaways: ["Tax code → account → return box mapping.", "Reconcile with the authority's data, not just your own.", "Audit trail and archives are legal requirements."],
    quiz: [
      { q: "What should every internal tax code map to?", options: ["A colour", "A ledger account and a tax return box", "A customer", "A warehouse"], answer: 1, explain: "This mapping enables automated, auditable returns." },
      { q: "Which is an example of a national audit file?", options: ["PDF invoice", "Poland's JPK (SAF-T)", "A sales order", "An email"], answer: 1, explain: "JPK is Poland's SAF-T family." }
    ]
  },
  {
    id: "flow-h2r", track: "flows", icon: "👥", minutes: 6,
    title: "Hire to retire: payroll localization",
    summary: "Why payroll is usually the hardest part of localizing a business system.",
    sections: [
      { h: "The flow", html: `<div class="diagram">Hire ➜ Time & absence ➜ Payroll (gross-to-net) ➜ Payslip & payment ➜ Statutory reporting ➜ Exit</div>
        <p>Indirect tax rules are similar from country to country. Payroll rules are <b>completely national</b>: income tax tables, social security, statutory bonuses, leave rules and filings all differ, and they change every year.</p>` },
      { h: "Gross-to-net", html: `<p>Every payroll turns gross pay into net pay:</p>
        <div class="diagram">Gross pay + taxable benefits − employee social security − income tax withholding − other deductions = Net pay</div>
        <p>On top of that, the employer pays its own contributions, such as US FICA matching, UK employer NI or Brazil's FGTS. Rates, ceilings and thresholds are <b>effective-dated</b> and often change on the tax year start, which isn't always 1 January (UK 6 April, India 1 April, Australia 1 July).</p>` },
      { h: "Real-time and monthly reporting", html: `<ul>
        <li><b>UK</b>: a Full Payment Submission on or before every payday</li>
        <li><b>Australia</b>: Single Touch Payroll with every pay run</li>
        <li><b>Brazil</b>: eSocial events (even before an employee starts)</li>
        <li><b>France</b>: monthly DSN · <b>Norway</b>: monthly A-melding</li>
        <li><b>Mexico</b>: a stamped payroll CFDI for every payment</li></ul>` },
      { h: "Statutory extras", html: `<p>13th-month salary (Brazil and others), aguinaldo (Mexico), end-of-service benefits (Saudi Arabia, UAE), gratuity (India), severance accruals (Italy's TFR) and mandatory pension schemes. These are legal obligations, not optional HR features.</p>` }
    ],
    takeaways: ["Payroll rules are fully national and change yearly.", "Gross-to-net with effective-dated rates and ceilings.", "Many countries require real-time or monthly payroll filings.", "Statutory bonuses and severance are legal requirements."],
    quiz: [
      { q: "When must a UK employer send the Full Payment Submission?", options: ["Annually", "On or before each payday", "Quarterly", "Only for new staff"], answer: 1, explain: "Real Time Information requires the FPS on or before payment." },
      { q: "What does 'gross-to-net' mean?", options: ["Converting currencies", "Calculating net pay from gross pay by deducting taxes and contributions", "Sales minus costs", "Invoice total minus VAT"], answer: 1, explain: "It's the core payroll calculation." },
      { q: "Which country requires a stamped fiscal document (CFDI) for every salary payment?", options: ["Germany", "Mexico", "Japan", "Canada"], answer: 1, explain: "Payroll CFDIs are stamped by a PAC, just like sales invoices." }
    ]
  },
  {
    id: "flow-pos", track: "flows", icon: "🏪", minutes: 5,
    title: "Retail & POS fiscalization",
    summary: "Certified cash registers, signed receipts and real-time reporting of consumer sales.",
    sections: [
      { h: "What is fiscalization?", html: `<p>Consumer sales are often paid in cash and easy to hide, so many countries require <b>certified POS systems</b> that make every transaction tamper-proof and visible to the tax authority.</p>
        <div class="diagram">Register device ➜ Sale & receipt ➜ Sign / report ➜ Daily close (Z-report) ➜ Audit export</div>` },
      { h: "The main models", html: `<ul>
        <li><b>Security device signs each transaction</b>: Germany's TSE (KassenSichV)</li>
        <li><b>Real-time reporting per receipt</b>: Slovakia's eKasa, Pakistan's FBR integration, Brazil's NFC-e authorisation</li>
        <li><b>Daily totals transmitted</b>: Italy's telematic registers (RT)</li>
        <li><b>Certified software with hash chains</b>: France (NF525 or equivalent), Portugal, Spain (VeriFactu)</li>
        <li><b>B2C e-invoice / simplified invoice reporting</b>: Saudi Arabia (within 24 hours), Mexico's global CFDI</li></ul>` },
      { h: "Design rules", html: `<p>Never delete or edit a transaction: voids and refunds are <b>new</b> signed records. Support offline mode with later upload. Make Z-reports non-resettable. Keep journals exportable in the official audit format.</p>` }
    ],
    takeaways: ["Many countries require certified, signed or reported POS transactions.", "Voids and refunds are new records, never deletions.", "Plan offline mode and audit exports."],
    quiz: [
      { q: "What does Germany's TSE do?", options: ["Prints receipts", "Cryptographically signs every POS transaction", "Accepts card payments", "Calculates discounts"], answer: 1, explain: "The technical security device makes transactions tamper-evident." },
      { q: "A cashier made a mistake. How should the POS correct the sale?", options: ["Delete the transaction", "Record a void/refund as a new signed transaction", "Edit the amount", "Reset the Z-report"], answer: 1, explain: "Fiscal journals must stay complete and unchangeable." }
    ]
  },
  {
    id: "flow-a2r", track: "flows", icon: "🏗️", minutes: 5,
    title: "Acquire to retire: fixed assets and tax",
    summary: "Tax vs book depreciation, capital goods VAT adjustments and asset disposals.",
    sections: [
      { h: "The flow", html: `<div class="diagram">Acquire & capitalise ➜ Depreciate ➜ Adjust over time ➜ Transfer ➜ Dispose ➜ Registers</div>` },
      { h: "Several depreciation books", html: `<p>One asset, several values: <b>local accounting</b> (book), <b>tax</b> (statutory rates, accelerated or immediate expensing) and often <b>group reporting</b> (IFRS / US GAAP). Examples: US MACRS and bonus depreciation, India's block-of-assets method, Germany's immediate write-off for low-value assets, Poland's statutory rate list.</p>` },
      { h: "VAT follows the asset for years", html: `<p>In many VAT countries, input tax on capital goods is adjusted if the asset's taxable use changes during an <b>adjustment period</b> (often 5 years, up to 10–20 for buildings). Brazil spreads ICMS credits on assets over 48 months. India requires a payment when an asset is sold after input credit was claimed.</p>` },
      { h: "Disposal", html: `<p>Selling an asset is usually a taxable supply, so charge VAT/GST. The tax gain or loss uses the <b>tax</b> written-down value, which differs from the book value.</p>` }
    ],
    takeaways: ["Keep parallel depreciation books.", "Capital goods VAT can be adjusted for years.", "Disposals are taxable supplies, with tax gain/loss on tax value."],
    quiz: [
      { q: "Why do companies keep more than one depreciation book?", options: ["For backup", "Tax rules differ from accounting rules", "Banks require it", "To use more servers"], answer: 1, explain: "Tax depreciation methods and lives often differ from book depreciation." },
      { q: "What is a capital goods VAT adjustment?", options: ["A discount", "Correcting input VAT on an asset when its taxable use changes during the adjustment period", "Import duty", "A customs fee"], answer: 1, explain: "Input VAT recovery on long-lived assets is reviewed over several years." }
    ]
  },
  {
    id: "flow-treasury", track: "flows", icon: "🏦", minutes: 5,
    title: "Treasury & banking: local payment formats and FX",
    summary: "Bank account formats, payment files, statements, verification and tax exchange rates.",
    sections: [
      { h: "Banking is local", html: `<ul>
        <li><b>Account formats</b>: IBAN (Europe, Middle East), ABA routing (US), sort code (UK), BSB (Australia), IFSC (India), CLABE (Mexico)</li>
        <li><b>Payment schemes</b>: SEPA, ACH/NACHA, Bacs/Faster Payments, UPI, Pix, SPEI, NPP</li>
        <li><b>Formats</b>: ISO 20022 (pain.001 payments, camt.053 statements) is spreading worldwide, alongside national formats (CNAB in Brazil, ABA files in Australia, Zengin in Japan)</li></ul>` },
      { h: "Controls on outgoing payments", html: `<p>Verify payees (confirmation-of-payee, Poland's VAT white list), screen for sanctions, withhold taxes before paying, and follow split-payment and foreign-remittance rules (India's Form 15CA/15CB).</p>` },
      { h: "Exchange rates for tax", html: `<p>VAT on foreign-currency invoices must often be converted using a <b>prescribed rate</b>, for example Poland's NBP rate from the day before the tax point, or Mexico's official Banxico rate. Store the rate source and date with each document.</p>` }
    ],
    takeaways: ["Account and payment formats are country-specific; ISO 20022 is the common direction.", "Verify payees and screen sanctions before paying.", "Tax exchange rates are often prescribed. Store source and date."],
    quiz: [
      { q: "Which ISO 20022 message is a bank statement?", options: ["pain.001", "camt.053", "MT103", "NACHA"], answer: 1, explain: "camt.053 is the end-of-day statement; pain.001 is a payment initiation." },
      { q: "Which country's instant payment system is Pix?", options: ["India", "Brazil", "Mexico", "UK"], answer: 1, explain: "Pix is Brazil's instant payment system run by the central bank." }
    ]
  },
  {
    id: "flow-ic", track: "flows", icon: "🏢", minutes: 5,
    title: "Intercompany: transfer pricing and cross-border charges",
    summary: "How group companies charge each other, and the tax rules that follow.",
    sections: [
      { h: "The flow", html: `<div class="diagram">Agreement & pricing ➜ Intercompany invoice ➜ Withholding ➜ Settlement ➜ Reconcile & eliminate ➜ TP documentation</div>` },
      { h: "Arm's length", html: `<p>Prices between related companies must be what <b>independent parties</b> would agree. Common methods are cost plus a markup for services, resale minus for distributors, and TNMM (comparing margins). Authorities can adjust prices and tax the difference.</p>` },
      { h: "Indirect tax and withholding still apply", html: `<ul>
        <li>Intercompany invoices follow normal VAT/GST rules: cross-border services are usually under <b>reverse charge</b>.</li>
        <li>Royalties, interest and some services paid abroad face <b>withholding tax</b>, reduced by tax treaties with the right forms.</li>
        <li>India can tax supplies between related parties even without payment.</li></ul>` },
      { h: "Documentation", html: `<p>OECD three tiers: the <b>master file</b> (group overview), the <b>local file</b> (each entity's transactions) and the <b>country-by-country report</b> (groups with revenue ≥ €750M).</p>` }
    ],
    takeaways: ["Price intercompany deals at arm's length and document them.", "Normal VAT/GST and withholding rules apply between group companies.", "Both sides must reconcile before elimination."],
    quiz: [
      { q: "What does 'arm's length' mean?", options: ["Prices set by the parent", "Prices independent parties would agree", "Prices at cost", "Prices in USD"], answer: 1, explain: "It's the core transfer pricing principle." },
      { q: "From what group revenue is a country-by-country report required?", options: ["€50M", "€250M", "€750M", "€5B"], answer: 2, explain: "The OECD CbCR threshold is €750M consolidated revenue." }
    ]
  },
  {
    id: "flow-subs", track: "flows", icon: "☁️", minutes: 5,
    title: "Subscriptions & digital services: tax where the customer is",
    summary: "Location evidence, B2B vs B2C, foreign registrations and platforms.",
    sections: [
      { h: "The flow", html: `<div class="diagram">Identify customer & location ➜ Determine tax ➜ Register abroad ➜ Recurring billing ➜ Platforms ➜ Report</div>` },
      { h: "B2B vs B2C", html: `<p><b>B2B</b>: the business customer usually self-assesses the tax (reverse charge), so collect and validate its tax ID. <b>B2C</b>: you charge the <b>consumer's country</b> tax, which often means registering there.</p>` },
      { h: "Simplified registrations", html: `<p>Most countries now tax foreign digital sellers: the EU (OSS / non-Union OSS), the UK (from the first sale), India (OIDAR), Singapore (OVR), Australia, Canada, Mexico, Malaysia, Korea, Saudi Arabia and more. Thresholds vary from zero upwards.</p>` },
      { h: "Location evidence and platforms", html: `<p>Prove where consumers are: billing address, IP, bank or card country, SIM. The EU typically needs two non-contradictory pieces. App stores and marketplaces are often <b>deemed suppliers</b> that collect the tax for you. Japan added platform taxation in 2025.</p>` }
    ],
    takeaways: ["B2C digital sales are taxed where the consumer is.", "Expect foreign registrations, often from the first sale.", "Keep location evidence and handle platform sales separately."],
    quiz: [
      { q: "A non-EU company sells e-books to consumers in five EU countries. What simplifies its VAT?", options: ["Nothing", "The non-Union OSS scheme", "US sales tax", "Customs declarations"], answer: 1, explain: "One registration and return covers EU B2C digital services." },
      { q: "Who collects VAT on in-app purchases in many countries?", options: ["The developer always", "The app store as deemed supplier", "The bank", "The consumer"], answer: 1, explain: "Platforms are often deemed suppliers." }
    ]
  },
  {
    id: "flow-p2m", track: "flows", icon: "⚙️", minutes: 5,
    title: "Plan to produce: manufacturing tax topics",
    summary: "Excise duties, subcontracting and job work, bonded production and packaging taxes.",
    sections: [
      { h: "The flow", html: `<div class="diagram">Products & BOMs ➜ Materials ➜ Production ➜ Subcontracting ➜ Finished goods & excise ➜ Costing</div>` },
      { h: "Excise and environmental taxes", html: `<p>Alcohol, tobacco, energy and sugary drinks often carry <b>excise duty</b>, usually due when goods leave the factory or a duty-suspension regime (EU: electronic movement documents in EMCS). Environmental taxes are growing, for example the UK Plastic Packaging Tax.</p>` },
      { h: "Subcontracting / job work", html: `<p>Sending materials to another company for processing can be done without tax under conditions, but with <b>time limits and special returns</b> (India: 1 year for inputs, ITC-04; Brazil: specific CFOPs).</p>` },
      { h: "Special customs programmes", html: `<p>Bonded warehouses, inward processing and programmes like Mexico's IMMEX defer or avoid duties and import VAT on materials used for export production. Tracking consumption and scrap is essential for reconciliation.</p>` }
    ],
    takeaways: ["Excise is often due on release from the factory.", "Job work has time limits and returns.", "Customs programmes need precise material tracking."],
    quiz: [
      { q: "When is excise duty typically due?", options: ["When materials are ordered", "When goods leave the factory or duty-suspension", "At year end", "When the customer pays"], answer: 1, explain: "Release for consumption triggers excise." },
      { q: "In India, what happens if inputs sent to a job worker aren't returned within 1 year?", options: ["Nothing", "It becomes a deemed supply with GST payable", "The job worker owns them", "They are exempt"], answer: 1, explain: "The time limit converts the movement into a taxable supply." }
    ]
  },
  {
    id: "flow-exp", track: "flows", icon: "🧳", minutes: 4,
    title: "Employee expenses: per diems, receipts and VAT recovery",
    summary: "The tax rules behind travel and expense claims.",
    sections: [
      { h: "The flow", html: `<div class="diagram">Policy & per diems ➜ Capture receipts ➜ Approve ➜ Recover VAT ➜ Reimburse (payroll) ➜ Archive</div>` },
      { h: "Allowances", html: `<p>Tax-free per-diem and mileage rates are set by each country (e.g. UK 45p/25p per mile; IRS standard mileage rate in the US). Anything above becomes <b>taxable salary</b> through payroll.</p>` },
      { h: "Receipts as tax documents", html: `<p>To reclaim VAT you need valid tax invoices, sometimes addressed to the company. Mexico requires a CFDI and China a fapiao for deductibility. Rules on digitised receipts decide whether paper can be destroyed.</p>` },
      { h: "Blocked categories", html: `<p>Countries block or limit VAT recovery differently: UK client entertainment, India food and catering, French employee hotel stays. VAT paid in other EU countries can be reclaimed through the EU refund procedure.</p>` }
    ],
    takeaways: ["Allowances above tax-free rates are taxable pay.", "Receipts must be valid tax documents.", "VAT recovery on expenses has country-specific blocks."],
    quiz: [
      { q: "Why might an employee's expense reimbursement go through payroll?", options: ["It never does", "Amounts above tax-free limits are taxable salary", "For bank fees", "To convert currency"], answer: 1, explain: "Excess allowances and benefits are taxable income." },
      { q: "In Mexico, what makes a hotel expense deductible?", options: ["A photo of the bill", "A valid CFDI", "A credit card statement", "Manager approval"], answer: 1, explain: "Deductibility requires a CFDI." }
    ]
  },
  {
    id: "flow-ctax", track: "flows", icon: "🏛️", minutes: 6,
    title: "Corporate income tax and the global minimum tax",
    summary: "From accounting profit to tax: provisions, deferred tax, instalments and Pillar Two.",
    sections: [
      { h: "The flow", html: `<div class="diagram">Book-to-tax adjustments ➜ Tax provision ➜ Transfer pricing & CbCR ➜ Pillar Two ➜ Returns & instalments ➜ Audits</div>` },
      { h: "Book profit ≠ taxable profit", html: `<p>Adjust for non-deductible expenses, exempt income, tax vs book depreciation, interest limits and losses. <b>Deferred tax</b> captures temporary differences between book and tax values. Headline rates differ: US 21% federal, UK 25%, India about 25%, Germany about 30%, Brazil 34%, UAE 9%, Singapore 17%.</p>` },
      { h: "Pillar Two: 15% global minimum tax", html: `<p>Groups with revenue ≥ €750M must pay at least a <b>15% effective tax rate</b> in each country. Top-up taxes are collected through domestic minimum taxes (QDMTT), the income inclusion rule (IIR) or the undertaxed profits rule (UTPR). The first GloBE Information Returns are due in 2026, which means a lot of new data per entity.</p>` },
      { h: "Paying during the year", html: `<p>Most countries require advance payments: US quarterly estimates, UK quarterly instalments for large companies, India's 15/45/75/100% schedule, Mexico's monthly provisional payments.</p>` }
    ],
    takeaways: ["Taxable profit comes from book profit plus adjustments.", "Deferred tax reflects temporary differences.", "Pillar Two sets a 15% floor for large groups.", "Plan for advance payments."],
    quiz: [
      { q: "What is the Pillar Two minimum effective tax rate?", options: ["9%", "12.5%", "15%", "21%"], answer: 2, explain: "The global minimum tax is 15% per jurisdiction." },
      { q: "What does deferred tax represent?", options: ["Late tax payments", "Tax effects of temporary differences between book and tax values", "Tax on dividends", "VAT refunds"], answer: 1, explain: "It reconciles accounting and tax timing differences." }
    ]
  }
];

window.GLOSSARY = [
  { term: "VAT", def: "Value Added Tax: a multi-stage consumption tax in which businesses deduct input tax from output tax." },
  { term: "GST", def: "Goods and Services Tax: a VAT-style tax used in India, Australia, Singapore, Canada and elsewhere." },
  { term: "Sales tax", def: "A single-stage tax charged at the final sale to the consumer (e.g. US states)." },
  { term: "Input tax", def: "VAT/GST paid on purchases, which a business can usually reclaim." },
  { term: "Output tax", def: "VAT/GST charged to customers on sales." },
  { term: "Reverse charge", def: "A mechanism where the buyer, not the seller, accounts for VAT. Common in cross-border B2B." },
  { term: "Place of supply", def: "Rules deciding which jurisdiction has the right to tax a transaction." },
  { term: "Zero-rated", def: "Taxed at 0%, with the right to reclaim input tax (e.g. exports)." },
  { term: "Exempt", def: "No VAT charged and no right to reclaim the related input tax (e.g. financial services)." },
  { term: "Tax point", def: "The date a supply is treated as happening for VAT purposes. It decides the rate and reporting period." },
  { term: "E-invoice", def: "A structured, machine-readable invoice (XML/JSON) in a defined standard. A PDF is not one." },
  { term: "CTC", def: "Continuous Transaction Controls: real-time or near-real-time sharing of transaction data with tax authorities." },
  { term: "Clearance", def: "A CTC model where the authority (or a provider it accredits) must validate an invoice before it is legally valid." },
  { term: "Post-audit", def: "A model where invoices are exchanged directly and audited by the authority later." },
  { term: "Peppol", def: "An international network and set of specifications for exchanging e-documents via Access Points." },
  { term: "Access Point", def: "A certified Peppol service provider that sends and receives documents on behalf of businesses." },
  { term: "5-corner model", def: "Peppol exchange in which Access Points also report invoice data to the tax authority (the 5th corner)." },
  { term: "EN 16931", def: "The European semantic standard for e-invoices, with UBL and CII syntaxes." },
  { term: "UBL", def: "Universal Business Language: an OASIS XML standard for business documents." },
  { term: "CII", def: "Cross Industry Invoice: the UN/CEFACT XML syntax for invoices." },
  { term: "Factur-X / ZUGFeRD", def: "Hybrid e-invoice: a PDF/A-3 with embedded CII XML (France/Germany)." },
  { term: "XRechnung", def: "Germany's national EN 16931 profile, mandatory for B2G." },
  { term: "SdI", def: "Sistema di Interscambio: Italy's central clearance platform." },
  { term: "FatturaPA", def: "Italy's national XML e-invoice format." },
  { term: "CFDI", def: "Comprobante Fiscal Digital por Internet: Mexico's stamped XML invoice." },
  { term: "PAC", def: "Proveedor Autorizado de Certificación: a provider authorised to stamp CFDIs in Mexico." },
  { term: "NF-e", def: "Nota Fiscal Eletrônica: Brazil's authorised electronic invoice for goods." },
  { term: "CBS / IBS", def: "Brazil's new dual VAT: CBS (federal) and IBS (state + municipal), phased in from 2026 to 2033." },
  { term: "KSeF", def: "Krajowy System e-Faktur: Poland's national clearance e-invoicing system." },
  { term: "IRN", def: "Invoice Reference Number: a unique hash issued by India's IRP for each e-invoice." },
  { term: "FATOORA", def: "Saudi Arabia's e-invoicing programme run by ZATCA." },
  { term: "Fapiao", def: "An official Chinese tax invoice issued through tax authority systems." },
  { term: "QIS", def: "Japan's Qualified Invoice System, required for input tax credits since Oct 2023." },
  { term: "SAF-T", def: "Standard Audit File for Tax: an OECD XML format for exporting accounting data." },
  { term: "MTD", def: "Making Tax Digital: the UK programme requiring digital records and API-based returns." },
  { term: "SII", def: "Suministro Inmediato de Información: Spain's near-real-time VAT reporting." },
  { term: "VeriFactu", def: "Spain's requirements for certified billing software, with hash-chained records and QR codes." },
  { term: "OSS", def: "One-Stop Shop: an EU scheme to declare B2C cross-border VAT in a single member state." },
  { term: "ViDA", def: "VAT in the Digital Age: the EU reform introducing digital reporting for intra-EU B2B from 2030." },
  { term: "Economic nexus", def: "A US rule that makes remote sellers collect a state's sales tax once they pass sales thresholds." },
  { term: "ISO 4217", def: "The standard for currency codes and their minor units (decimals)." },
  { term: "CLDR", def: "Unicode Common Locale Data Repository, the source of locale formats used by Intl APIs." },
  { term: "HSN code", def: "Harmonized System of Nomenclature: the WCO product classification. India requires 4–8 digits on GST invoices depending on turnover." },
  { term: "SAC code", def: "Services Accounting Code: India's 6-digit classification for services, always starting with 99." },
  { term: "CGST / SGST", def: "Central and State GST: each half of the rate, charged on intra-state supplies in India." },
  { term: "UTGST", def: "Union Territory GST: replaces SGST in Indian UTs without a legislature (e.g. Chandigarh, Ladakh)." },
  { term: "IGST", def: "Integrated GST: charged by the Indian Centre on inter-state supplies and imports, then shared with the destination state." },
  { term: "E-way bill", def: "An Indian electronic document required to move goods worth over ₹50,000." },
  { term: "LUT", def: "Letter of Undertaking: lets Indian exporters and SEZ suppliers make zero-rated supplies without paying IGST." },
  { term: "Use tax", def: "US tax owed by the buyer on taxable purchases where the seller charged no sales tax." },
  { term: "HST", def: "Harmonized Sales Tax: combined federal GST + provincial tax in ON, NS, NB, NL and PEI." },
  { term: "QST", def: "Quebec Sales Tax (9.975%), administered by Revenu Québec and recoverable through input tax refunds." },
  { term: "PST", def: "Provincial Sales Tax in BC, SK (and RST in MB): a retail tax that businesses generally cannot recover." },
  { term: "ICMS", def: "Brazil's state tax on goods, transport and communications, calculated 'por dentro'. Abolished by 2033." },
  { term: "Por dentro", def: "A Brazilian method where the tax is included in its own calculation base, raising the effective rate." },
  { term: "CFOP", def: "Brazil's 4-digit fiscal operation code. Its first digit indicates entry/exit and intra-state/inter-state/foreign." },
  { term: "NCM", def: "Mercosur's 8-digit product nomenclature (HS 6 digits + 2), used on Brazilian fiscal documents." },
  { term: "DIFAL", def: "Brazilian ICMS rate difference owed to the destination state on interstate sales to final consumers." },
  { term: "Split payment", def: "A mechanism where the tax portion of a payment is separated automatically and sent to the government (Brazil's reform, Poland's MPP)." },
  { term: "Order to cash (O2C)", def: "The selling process, from customer order through shipment, invoicing and payment collection." },
  { term: "Procure to pay (P2P)", def: "The buying process, from purchase order through goods receipt, supplier invoice and payment." },
  { term: "Record to report (R2R)", def: "The accounting process, from journal entries through period close to financial and tax reporting." },
  { term: "Three-way match", def: "A check that the purchase order, goods receipt and supplier invoice agree before paying." },
  { term: "Goods receipt", def: "Recording that purchased goods have arrived. It can define the tax point for self-assessed tax." },
  { term: "Landed cost", def: "The full cost of imported goods, including freight, duties and non-recoverable taxes." },
  { term: "Withholding tax", def: "Tax deducted by the payer from a payment and paid to the authority on the payee's behalf." },
  { term: "Cash accounting", def: "A VAT regime where tax becomes due or creditable when payment is made, not at invoicing." },
  { term: "Incoterms", def: "International trade terms (e.g. EXW, DAP, DDP) defining who handles transport, risk, import duties and taxes." },
  { term: "Proof of export", def: "Evidence that goods left the country, needed to justify zero-rating an export." },
  { term: "Delivery note", def: "A document accompanying goods in transit. In some countries it is a regulated tax document." },
  { term: "Gross-to-net", def: "The payroll calculation from gross pay to net pay, deducting income tax and social security contributions." },
  { term: "PAYE / RTI", def: "UK Pay As You Earn withholding, reported to HMRC in Real Time Information submissions on or before each payday." },
  { term: "Single Touch Payroll", def: "Australia's system for reporting payroll data to the ATO with every pay run." },
  { term: "eSocial", def: "Brazil's unified digital system for reporting employment, payroll and social security events." },
  { term: "Fiscalization", def: "Legal requirements for certified cash registers or POS software that sign or report consumer transactions to the tax authority." },
  { term: "TSE", def: "Technical security device that cryptographically signs every cash register transaction in Germany (KassenSichV)." },
  { term: "Z-report", def: "A non-resettable end-of-day cash register report with totals per tax rate." },
  { term: "Tax depreciation", def: "Depreciation computed under tax law, often different from accounting depreciation in rates, methods and timing." },
  { term: "Capital goods scheme", def: "Rules that adjust input VAT on long-lived assets when their taxable use changes during an adjustment period." },
  { term: "ISO 20022", def: "A global standard for financial messages, e.g. pain.001 (payment initiation) and camt.053 (bank statement)." },
  { term: "SEPA", def: "Single Euro Payments Area: harmonised euro credit transfers and direct debits across 36 European countries." },
  { term: "IBAN", def: "International Bank Account Number: a standard account format with country code and check digits." },
  { term: "Confirmation of payee", def: "A check that the account name matches the intended recipient before a payment is sent." },
  { term: "Transfer pricing", def: "Rules for pricing transactions between related companies so profits are taxed where value is created." },
  { term: "Arm's length principle", def: "The standard that related-party prices must match what independent parties would agree." },
  { term: "CbCR", def: "Country-by-country report: profits, taxes and activity per jurisdiction for groups with revenue ≥ €750M." },
  { term: "Pillar Two", def: "The OECD global minimum tax ensuring large groups pay at least 15% effective tax in every country." },
  { term: "Deferred tax", def: "Tax effect of temporary differences between accounting and tax values of assets and liabilities." },
  { term: "Tax instalments", def: "Advance payments of corporate income tax during the year (estimated, provisional or advance tax)." },
  { term: "OIDAR", def: "India's 'online information and database access or retrieval' services, taxed when supplied by foreign providers to Indian consumers." },
  { term: "Deemed supplier", def: "A platform or marketplace treated by law as the seller for tax purposes, responsible for collecting VAT/GST." },
  { term: "Job work", def: "Processing of goods by another business on behalf of the owner. India allows tax-free movement within time limits." },
  { term: "Excise duty", def: "A tax on specific goods such as alcohol, tobacco and fuel, usually due when goods leave the factory or warehouse." },
  { term: "EMCS", def: "The EU Excise Movement and Control System for moving excise goods under duty suspension." },
  { term: "Per diem", def: "A daily allowance for business travel. Tax-free up to rates set by each country." },
  { term: "Fringe benefits tax", def: "Australia's employer tax on non-cash benefits given to employees, such as entertainment or cars." },
  { term: "Credit note", def: "A document that reduces or cancels a previously issued invoice." }
];
