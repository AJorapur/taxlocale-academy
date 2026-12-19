/*
 * Country knowledge base for TaxLocale Academy.
 * Content reflects the regulatory picture as of late 2026. Rates and mandate
 * dates change often — always confirm against the official sources listed.
 *
 * einv.status values: live | rolling-out | scheduled | voluntary | none
 */
window.COUNTRIES = [
  {
    code: "IN", name: "India", flag: "🇮🇳", region: "Asia-Pacific",
    locale: "en-IN", currency: "INR", languages: "English, Hindi (+ 20 other official languages)",
    tax: {
      system: "GST", name: "Goods and Services Tax (CGST + SGST / IGST)", standard: 18,
      rates: [
        { rate: 0, label: "Nil / exempt", examples: "Fresh food, healthcare, education" },
        { rate: 5, label: "Merit rate", examples: "Essentials, packaged food items" },
        { rate: 18, label: "Standard", examples: "Most goods & services, software, SaaS" },
        { rate: 40, label: "Special (demerit)", examples: "Tobacco, luxury cars, sin goods" }
      ],
      notes: "Since the GST 2.0 reform (22 Sept 2025) the main slabs are 5% and 18%, plus 40% for sin/luxury goods. Intra-state supplies split tax into CGST + SGST; inter-state supplies charge IGST."
    },
    taxId: { name: "GSTIN", format: "15 chars: 2-digit state code + 10-char PAN + entity no. + 'Z' + check char", example: "27AAPFU0939F1ZV" },
    einv: {
      status: "live", model: "Clearance (CTC)", platform: "IRP — Invoice Registration Portal",
      formats: "GST INV-01 JSON schema",
      summary: "B2B invoices are uploaded to the IRP which returns an Invoice Reference Number (IRN) and a signed QR code that must be printed on the invoice. Mandatory above ₹5 crore aggregate turnover."
    },
    milestones: [
      { date: "2020-10-01", text: "E-invoicing mandatory for turnover > ₹500 crore" },
      { date: "2023-08-01", text: "Threshold lowered to turnover > ₹5 crore" },
      { date: "2025-04-01", text: "Businesses with turnover ≥ ₹10 crore must report e-invoices within 30 days" },
      { date: "2025-09-22", text: "GST 2.0 rate rationalisation: 5% / 18% / 40% slabs" }
    ],
    reporting: ["GSTR-1 (outward supplies)", "GSTR-3B (summary return + payment)", "GSTR-9 (annual)", "E-way bill for goods movement > ₹50,000"],
    invoice: ["Serial number ≤ 16 characters, unique per financial year", "Supplier & recipient GSTIN (B2B)", "HSN (goods) / SAC (services) codes", "Place of supply (drives CGST+SGST vs IGST)", "IRN + signed QR code when e-invoicing applies"],
    fiscalYear: "1 April – 31 March",
    privacy: "Digital Personal Data Protection (DPDP) Act 2023; Rules notified Nov 2025 with phased compliance",
    retention: "72 months from the due date of the annual return",
    devTips: [
      "Use the Indian numbering system: 12,34,567.89 (lakh/crore grouping). Intl with 'en-IN' handles it.",
      "Determine CGST+SGST vs IGST from supplier state vs place of supply — this is a core tax-engine rule.",
      "Invoice numbers reset per financial year (April), not per calendar year.",
      "Build retry/idempotency around IRP calls — duplicate IRN requests are rejected."
    ],
    sources: [
      { label: "GST Portal", url: "https://www.gst.gov.in" },
      { label: "E-Invoice System", url: "https://einvoice1.gst.gov.in" }
    ]
  },
  {
    code: "DE", name: "Germany", flag: "🇩🇪", region: "Europe",
    locale: "de-DE", currency: "EUR", languages: "German",
    tax: {
      system: "VAT", name: "Umsatzsteuer (USt / MwSt)", standard: 19,
      rates: [
        { rate: 19, label: "Standard", examples: "Most goods and services" },
        { rate: 7, label: "Reduced", examples: "Food, books, public transport, hotel stays" },
        { rate: 0, label: "Zero", examples: "Residential solar panels" }
      ],
      notes: "Small businesses (Kleinunternehmer) under the turnover threshold may issue invoices without VAT and must state the exemption."
    },
    taxId: { name: "USt-IdNr.", format: "DE + 9 digits (plus a separate local Steuernummer)", example: "DE123456789" },
    einv: {
      status: "rolling-out", model: "Post-audit, decentralised (no government platform)", platform: "Direct exchange, Peppol for B2G",
      formats: "XRechnung (UBL/CII), ZUGFeRD 2.x / Factur-X (EN 16931 profiles)",
      summary: "Since 2025 every business must be able to RECEIVE structured B2B e-invoices. Issuing them becomes mandatory in 2027 (turnover > €800k) and for everyone in 2028. Plain PDFs no longer count as e-invoices."
    },
    milestones: [
      { date: "2020-11-27", text: "XRechnung mandatory for invoices to federal authorities (B2G)" },
      { date: "2025-01-01", text: "All B2B businesses must be able to receive e-invoices" },
      { date: "2027-01-01", text: "Issuing e-invoices mandatory for prior-year turnover > €800,000" },
      { date: "2028-01-01", text: "Issuing e-invoices mandatory for all B2B businesses" }
    ],
    reporting: ["UStVA — advance VAT return via ELSTER (monthly/quarterly)", "Annual VAT return", "ZM — EC Sales List for intra-EU supplies"],
    invoice: ["Full name & address of supplier and customer", "Tax number or VAT ID", "Sequential unique invoice number", "Delivery/service date", "Net amount per rate, rate and tax amount", "Reason for exemption / reverse charge note"],
    fiscalYear: "Usually calendar year (other year-ends allowed)",
    privacy: "EU GDPR + Bundesdatenschutzgesetz (BDSG)",
    retention: "8 years for invoices/vouchers (since 2025), 10 years for books; GoBD rules for digital archives",
    devTips: [
      "Number format 1.234,56 € — the decimal separator is a comma and the € symbol comes after the number.",
      "Support both XRechnung (pure XML) and ZUGFeRD (PDF/A-3 with embedded XML) on the inbound side.",
      "GoBD requires immutable, auditable storage: no silent edits to posted invoices.",
      "Validate against the KoSIT validator before going live."
    ],
    sources: [
      { label: "Federal Central Tax Office (BZSt)", url: "https://www.bzst.de" },
      { label: "XRechnung (KoSIT)", url: "https://xeinkauf.de/xrechnung/" }
    ]
  },
  {
    code: "FR", name: "France", flag: "🇫🇷", region: "Europe",
    locale: "fr-FR", currency: "EUR", languages: "French",
    tax: {
      system: "VAT", name: "Taxe sur la valeur ajoutée (TVA)", standard: 20,
      rates: [
        { rate: 20, label: "Standard", examples: "Most goods and services" },
        { rate: 10, label: "Intermediate", examples: "Restaurants, passenger transport, renovation" },
        { rate: 5.5, label: "Reduced", examples: "Most food, books, energy" },
        { rate: 2.1, label: "Super-reduced", examples: "Reimbursable medicines, press" }
      ],
      notes: "Corsica and the overseas departments have their own specific rates."
    },
    taxId: { name: "N° TVA intracommunautaire / SIREN", format: "FR + 2-char key + 9-digit SIREN (SIRET = SIREN + 5 digits)", example: "FR40123456789" },
    einv: {
      status: "rolling-out", model: "Hybrid CTC via certified platforms (decentralised clearance)", platform: "Plateformes Agréées (PA, formerly PDP) + public directory",
      formats: "UBL, UN/CEFACT CII, Factur-X",
      summary: "B2B e-invoices go through certified platforms (PA) which forward tax data to the administration. B2C and cross-border transactions are covered by separate e-reporting."
    },
    milestones: [
      { date: "2026-09-01", text: "All businesses must receive e-invoices; large & mid-size companies must issue + e-report" },
      { date: "2027-09-01", text: "SMEs and micro-businesses must issue e-invoices and e-report" }
    ],
    reporting: ["CA3 monthly VAT return (CA12 annual for small businesses)", "E-reporting of B2C & cross-border transactions", "FEC — standard accounting entries file for audits"],
    invoice: ["SIREN of both parties (new mandatory mention)", "Delivery address if different from billing", "Nature of transaction: goods, services or both", "Option for VAT on payments (TVA sur les débits) where applicable", "Sequential numbering without gaps"],
    fiscalYear: "Usually calendar year",
    privacy: "EU GDPR + Loi Informatique et Libertés (CNIL)",
    retention: "10 years (Commercial Code); 6 years for tax purposes",
    devTips: [
      "French uses a narrow no-break space as the thousands separator: 1 234,56 €. Don't replace it with a regular space.",
      "POS / cash register software must meet anti-fraud requirements (NF525 or equivalent certification).",
      "Integrate with a PA rather than the tax authority directly — pick a partner early.",
      "Lifecycle statuses (received, approved, paid…) must be exchanged — model invoice status as a state machine."
    ],
    sources: [
      { label: "impots.gouv.fr — e-invoicing", url: "https://www.impots.gouv.fr/facturation-electronique-et-plateformes-agreees" }
    ]
  },
  {
    code: "IT", name: "Italy", flag: "🇮🇹", region: "Europe",
    locale: "it-IT", currency: "EUR", languages: "Italian",
    tax: {
      system: "VAT", name: "Imposta sul valore aggiunto (IVA)", standard: 22,
      rates: [
        { rate: 22, label: "Standard", examples: "Most goods and services" },
        { rate: 10, label: "Reduced", examples: "Hotels, restaurants, some food" },
        { rate: 5, label: "Reduced", examples: "Some social services, feminine hygiene" },
        { rate: 4, label: "Super-reduced", examples: "Basic food, newspapers, books" }
      ],
      notes: "Exempt invoices above €77.47 need a €2 stamp duty (imposta di bollo)."
    },
    taxId: { name: "Partita IVA / Codice Fiscale", format: "IT + 11 digits; Codice Fiscale is 16 alphanumeric chars for individuals", example: "IT12345678901" },
    einv: {
      status: "live", model: "Clearance (CTC)", platform: "SdI — Sistema di Interscambio",
      formats: "FatturaPA XML",
      summary: "The EU pioneer: all domestic B2B, B2C and B2G invoices have gone through SdI since 2019. Recipients are addressed by a 7-char Codice Destinatario or a certified email (PEC)."
    },
    milestones: [
      { date: "2015-03-31", text: "B2G e-invoicing mandatory for all public administrations" },
      { date: "2019-01-01", text: "B2B and B2C e-invoicing mandatory via SdI" },
      { date: "2022-07-01", text: "Cross-border invoice data reported through SdI (replaces 'esterometro')" },
      { date: "2024-01-01", text: "Extended to all flat-rate (forfettario) taxpayers" }
    ],
    reporting: ["LIPE — quarterly VAT settlement data", "Annual VAT return", "Pre-filled VAT registers from SdI data"],
    invoice: ["Codice Destinatario or PEC address", "Document type code (TD01 invoice, TD04 credit note…)", "Nature code (N1–N7) for non-taxable lines", "Digital signature where required"],
    fiscalYear: "Usually calendar year",
    privacy: "EU GDPR + Italian Privacy Code (Garante)",
    retention: "10 years, in certified digital preservation (conservazione digitale)",
    devTips: [
      "SdI responds asynchronously with notifications (RC delivered, NS rejected…) — design for async status updates.",
      "A rejected invoice (scarto) is treated as never issued: you can resend it with the same number within 5 days.",
      "Map your internal tax codes to Natura codes for exempt / out-of-scope lines."
    ],
    sources: [
      { label: "Agenzia delle Entrate — Fatturazione elettronica", url: "https://www.agenziaentrate.gov.it" },
      { label: "FatturaPA", url: "https://www.fatturapa.gov.it" }
    ]
  },
  {
    code: "ES", name: "Spain", flag: "🇪🇸", region: "Europe",
    locale: "es-ES", currency: "EUR", languages: "Spanish (Catalan, Basque, Galician regionally)",
    tax: {
      system: "VAT", name: "Impuesto sobre el Valor Añadido (IVA)", standard: 21,
      rates: [
        { rate: 21, label: "Standard", examples: "Most goods and services" },
        { rate: 10, label: "Reduced", examples: "Hospitality, transport, some food" },
        { rate: 4, label: "Super-reduced", examples: "Bread, milk, books, medicines" }
      ],
      notes: "The Canary Islands use IGIC (7% standard) and Ceuta/Melilla use IPSI instead of IVA — the same country, different tax!"
    },
    taxId: { name: "NIF (VAT: NIF-IVA)", format: "ES + 9 chars (letter/digit combinations)", example: "ESB12345678" },
    einv: {
      status: "scheduled", model: "Real-time reporting (SII) + certified billing software (VeriFactu)", platform: "AEAT; regional TicketBAI in the Basque Country",
      formats: "SII XML; VeriFactu records with hash chaining & QR code",
      summary: "Large companies already report invoices in near real time via SII. VeriFactu requires certified billing software with chained hashes and a QR code on every invoice. A general B2B e-invoicing mandate (Crea y Crece law) is awaiting final regulation."
    },
    milestones: [
      { date: "2017-07-01", text: "SII real-time VAT reporting for turnover > €6M (4-day deadline)" },
      { date: "2027-01-01", text: "VeriFactu mandatory for corporate taxpayers (postponed from 2026)" },
      { date: "2027-07-01", text: "VeriFactu mandatory for other taxpayers and self-employed" }
    ],
    reporting: ["Modelo 303 — VAT return", "Modelo 390 — annual summary", "SII for large taxpayers", "Modelo 349 — EC Sales List"],
    invoice: ["Full invoice (factura completa) vs simplified (factura simplificada, B2C ≤ €400)", "Invoice series + number", "NIF of both parties", "VeriFactu QR code and legend (when applicable)"],
    fiscalYear: "Usually calendar year",
    privacy: "EU GDPR + LOPDGDD",
    retention: "4 years for tax (statute of limitations), 6 years under the Commercial Code",
    devTips: [
      "Quirk: in 'es-ES', Intl doesn't group 4-digit numbers — 1234,56 but 12.345,67. Don't 'fix' it.",
      "Detect Canary Islands addresses (postcodes 35xxx/38xxx) to apply IGIC instead of IVA.",
      "VeriFactu records must be chained: each record includes the hash of the previous one — never delete or reorder.",
      "Basque provinces run TicketBAI/Batuz with their own rules and endpoints."
    ],
    sources: [
      { label: "Agencia Tributaria (AEAT)", url: "https://sede.agenciatributaria.gob.es" }
    ]
  },
  {
    code: "PL", name: "Poland", flag: "🇵🇱", region: "Europe",
    locale: "pl-PL", currency: "PLN", languages: "Polish",
    tax: {
      system: "VAT", name: "Podatek od towarów i usług (VAT)", standard: 23,
      rates: [
        { rate: 23, label: "Standard", examples: "Most goods and services" },
        { rate: 8, label: "Reduced", examples: "Construction (housing), some food, hotels" },
        { rate: 5, label: "Reduced", examples: "Basic food, books" },
        { rate: 0, label: "Zero", examples: "Intra-EU supplies, exports" }
      ],
      notes: "Mandatory split payment (MPP) applies to certain goods for invoices over PLN 15,000."
    },
    taxId: { name: "NIP", format: "10 digits (PL prefix for EU VAT)", example: "PL1234567890" },
    einv: {
      status: "rolling-out", model: "Clearance (CTC)", platform: "KSeF — National e-Invoicing System",
      formats: "FA(3) structured XML",
      summary: "Invoices are issued through KSeF, which assigns a KSeF number. Large taxpayers started February 2026, everyone else April 2026, micro-businesses in 2027."
    },
    milestones: [
      { date: "2026-02-01", text: "KSeF mandatory for issuing (sales > PLN 200M); everyone must receive" },
      { date: "2026-04-01", text: "KSeF mandatory for all other VAT taxpayers" },
      { date: "2027-01-01", text: "Micro-businesses (≤ PLN 10,000 monthly sales) join; penalties apply" }
    ],
    reporting: ["JPK_V7M / JPK_V7K — SAF-T VAT file (monthly/quarterly)", "VAT white list checks of supplier bank accounts"],
    invoice: ["KSeF number as the legal invoice identifier", "NIP of both parties", "MPP note ('mechanizm podzielonej płatności') where required", "Offline mode QR codes when KSeF is unavailable"],
    fiscalYear: "Usually calendar year",
    privacy: "EU GDPR (UODO is the supervisor)",
    retention: "5 years from the end of the year in which the tax became due",
    devTips: [
      "Like Spanish, Polish locale formatting doesn't group 4-digit numbers: 1234,56 zł.",
      "Plan for KSeF downtime: offline invoices need QR codes and must be uploaded later.",
      "Check supplier bank accounts against the VAT white list before paying large amounts."
    ],
    sources: [
      { label: "KSeF — Ministry of Finance", url: "https://ksef.podatki.gov.pl" }
    ]
  },
  {
    code: "BE", name: "Belgium", flag: "🇧🇪", region: "Europe",
    locale: "nl-BE", currency: "EUR", languages: "Dutch, French, German",
    tax: {
      system: "VAT", name: "BTW / TVA", standard: 21,
      rates: [
        { rate: 21, label: "Standard", examples: "Most goods and services" },
        { rate: 12, label: "Intermediate", examples: "Restaurant food (excl. drinks), social housing" },
        { rate: 6, label: "Reduced", examples: "Basic food, books, medicines" },
        { rate: 0, label: "Zero", examples: "Newspapers, some recycling" }
      ],
      notes: "Belgium is one of the first EU countries with a general B2B e-invoicing mandate."
    },
    taxId: { name: "VAT / Enterprise number", format: "BE + 10 digits (starting with 0 or 1)", example: "BE0123456789" },
    einv: {
      status: "live", model: "Post-audit via Peppol (4-corner), moving to e-reporting (5-corner)", platform: "Peppol network",
      formats: "Peppol BIS Billing 3.0 (UBL)",
      summary: "Since 1 Jan 2026 all Belgian VAT-registered businesses must send and receive structured e-invoices for domestic B2B transactions, by default over Peppol. Real-time e-reporting to the authority is planned for 2028."
    },
    milestones: [
      { date: "2026-01-01", text: "Domestic B2B e-invoicing mandatory (Peppol by default)" },
      { date: "2028-01-01", text: "Planned near-real-time e-reporting (5-corner model)" }
    ],
    reporting: ["Periodic VAT return (monthly/quarterly)", "Annual customer listing", "Intra-EU listing"],
    invoice: ["Enterprise number of both parties", "Sequential numbering", "Language rules depend on the region of the business seat"],
    fiscalYear: "Usually calendar year",
    privacy: "EU GDPR",
    retention: "10 years",
    devTips: [
      "Invoice language may be legally determined by region (Flanders → Dutch). Support nl, fr and de templates.",
      "Look up customers in the Peppol directory by enterprise number before sending."
    ],
    sources: [
      { label: "FPS Finance — e-invoicing", url: "https://finance.belgium.be/en/enterprises/vat/e-invoicing" }
    ]
  },
  {
    code: "GB", name: "United Kingdom", flag: "🇬🇧", region: "Europe",
    locale: "en-GB", currency: "GBP", languages: "English (Welsh in Wales)",
    tax: {
      system: "VAT", name: "Value Added Tax", standard: 20,
      rates: [
        { rate: 20, label: "Standard", examples: "Most goods and services" },
        { rate: 5, label: "Reduced", examples: "Domestic energy, children's car seats" },
        { rate: 0, label: "Zero", examples: "Most food, books, children's clothes" }
      ],
      notes: "Registration threshold £90,000. Northern Ireland still follows EU VAT rules for goods (XI prefix)."
    },
    taxId: { name: "VAT registration number", format: "GB + 9 digits (XI prefix for Northern Ireland goods)", example: "GB123456789" },
    einv: {
      status: "scheduled", model: "Digital record keeping (MTD); e-invoicing mandate announced", platform: "HMRC MTD APIs; Peppol used in public sector",
      formats: "MTD-compatible software; Peppol BIS in NHS",
      summary: "Making Tax Digital requires digital records and API-based VAT returns. The government has announced mandatory B2B/B2G e-invoicing from April 2029."
    },
    milestones: [
      { date: "2019-04-01", text: "Making Tax Digital for VAT (turnover above threshold)" },
      { date: "2022-04-01", text: "MTD for VAT extended to all VAT-registered businesses" },
      { date: "2029-04-01", text: "Planned mandatory B2B/B2G e-invoicing" }
    ],
    reporting: ["VAT return via MTD-compatible software (usually quarterly)", "Digital links between records required"],
    invoice: ["Unique sequential number", "Supplier VAT number", "Time of supply (tax point)", "Simplified invoices allowed for retail sales ≤ £250"],
    fiscalYear: "Personal tax year 6 April – 5 April; companies choose their own",
    privacy: "UK GDPR + Data Protection Act 2018 (amended by the Data (Use and Access) Act 2025)",
    retention: "6 years",
    devTips: [
      "MTD requires 'digital links': no copying and pasting figures by hand into returns.",
      "HMRC fraud-prevention headers must be sent with every MTD API call.",
      "Distinguish GB vs XI VAT numbers in post-Brexit flows."
    ],
    sources: [
      { label: "GOV.UK — VAT", url: "https://www.gov.uk/topic/business-tax/vat" }
    ]
  },
  {
    code: "US", name: "United States", flag: "🇺🇸", region: "Americas",
    locale: "en-US", currency: "USD", languages: "English (Spanish widely used)",
    tax: {
      system: "Sales tax", name: "State & local sales and use tax", standard: null,
      rates: [
        { rate: 0, label: "No state sales tax", examples: "Alaska*, Delaware, Montana, New Hampshire, Oregon" },
        { rate: 6, label: "Typical state rate", examples: "e.g. Florida, Pennsylvania" },
        { rate: 7.25, label: "Highest state base", examples: "California (plus local district taxes)" }
      ],
      notes: "No federal VAT. 45 states + DC levy sales tax, plus thousands of local jurisdictions — combined rates can exceed 10%. *Alaska allows local sales taxes."
    },
    taxId: { name: "EIN (businesses) / SSN (individuals)", format: "EIN: 9 digits as XX-XXXXXXX", example: "12-3456789" },
    einv: {
      status: "none", model: "No mandate", platform: "Voluntary networks (e.g. DBNAlliance)",
      formats: "Not regulated",
      summary: "No federal e-invoicing mandate. The complexity is sales tax determination: rates and taxability vary by state, county, city and product."
    },
    milestones: [
      { date: "2018-06-21", text: "South Dakota v. Wayfair — states may tax remote sellers via economic nexus" }
    ],
    reporting: ["State sales tax returns (monthly/quarterly/annual per state)", "Form 1099 information returns (1099-NEC, 1099-K…)", "Exemption certificate management"],
    invoice: ["No federal invoice format", "Show the sales tax collected", "Keep resale/exemption certificates on file"],
    fiscalYear: "Federal government: Oct–Sep; companies often use the calendar year",
    privacy: "No federal law; state laws such as CCPA/CPRA (California), plus ~20 other states",
    retention: "Generally 3–7 years depending on the record",
    devTips: [
      "Don't build sales tax tables yourself: use a tax engine with rooftop-level geolocation and product taxability codes.",
      "Track economic nexus thresholds per state (commonly $100,000 of sales).",
      "SaaS and digital goods are taxable in some states and exempt in others.",
      "Dates are MM/DD/YYYY: 03/04/2026 is March 4, not April 3."
    ],
    sources: [
      { label: "IRS", url: "https://www.irs.gov" },
      { label: "Streamlined Sales Tax", url: "https://www.streamlinedsalestax.org" }
    ]
  },
  {
    code: "CA", name: "Canada", flag: "🇨🇦", region: "Americas",
    locale: "en-CA", currency: "CAD", languages: "English, French",
    tax: {
      system: "GST/HST", name: "GST, HST + provincial PST/QST", standard: 5,
      rates: [
        { rate: 5, label: "GST (federal)", examples: "AB, territories; + PST in BC (7%), SK (6%), MB (7%)" },
        { rate: 13, label: "HST Ontario", examples: "Harmonized federal + provincial" },
        { rate: 14, label: "HST Nova Scotia", examples: "Since 1 April 2025" },
        { rate: 15, label: "HST Atlantic", examples: "NB, NL, PEI" },
        { rate: 14.975, label: "GST + QST Quebec", examples: "5% GST + 9.975% QST" }
      ],
      notes: "The rate depends on the province of the place of supply."
    },
    taxId: { name: "Business Number (BN) + program account", format: "9 digits + RT + 4 digits", example: "123456789RT0001" },
    einv: {
      status: "none", model: "No mandate", platform: "Peppol under consultation",
      formats: "Not regulated",
      summary: "No e-invoicing mandate yet. Provincial tax determination and Quebec's French-language rules are the main localization topics."
    },
    milestones: [
      { date: "2025-04-01", text: "Nova Scotia HST reduced from 15% to 14%" }
    ],
    reporting: ["GST/HST return to CRA", "QST return to Revenu Québec", "Provincial PST returns"],
    invoice: ["Information tiered by amount: < $100, $100–$499.99 (add GST/HST no.), ≥ $500 (add buyer name, terms)", "Tax shown per tax type (GST, PST, QST)", "Bilingual or French documents for Quebec"],
    fiscalYear: "Federal government: 1 April – 31 March; companies choose",
    privacy: "PIPEDA (federal); Quebec Law 25; Alberta & BC PIPA",
    retention: "6 years",
    devTips: [
      "'en-CA' formats dates as ISO YYYY-MM-DD; 'fr-CA' formats money as 1 234,56 $.",
      "Quebec's Charter of the French Language (Bill 96) requires French in UI, contracts and invoices.",
      "Tax rates depend on the destination province — store multiple tax components per line."
    ],
    sources: [
      { label: "Canada Revenue Agency", url: "https://www.canada.ca/en/revenue-agency.html" },
      { label: "Revenu Québec", url: "https://www.revenuquebec.ca" }
    ]
  },
  {
    code: "MX", name: "Mexico", flag: "🇲🇽", region: "Americas",
    locale: "es-MX", currency: "MXN", languages: "Spanish",
    tax: {
      system: "VAT", name: "Impuesto al Valor Agregado (IVA)", standard: 16,
      rates: [
        { rate: 16, label: "Standard", examples: "Most goods and services" },
        { rate: 8, label: "Border region", examples: "Qualifying northern & southern border zones" },
        { rate: 0, label: "Zero", examples: "Basic food, medicines, exports" }
      ],
      notes: "IVA and income tax withholding (retenciones) are common in B2B services."
    },
    taxId: { name: "RFC", format: "12 chars (companies) / 13 chars (individuals)", example: "ABC010101AB1" },
    einv: {
      status: "live", model: "Clearance (CTC)", platform: "SAT via an authorised PAC",
      formats: "CFDI 4.0 XML",
      summary: "Every invoice is a CFDI: an XML signed by the issuer and stamped (timbrado) by an authorised certification provider (PAC), which assigns a UUID (folio fiscal)."
    },
    milestones: [
      { date: "2014-01-01", text: "CFDI e-invoicing mandatory for all taxpayers" },
      { date: "2023-04-01", text: "CFDI 4.0 the only accepted version" }
    ],
    reporting: ["Monthly VAT & income tax declarations", "Contabilidad electrónica (e-accounting) to SAT", "DIOT — supplier transactions report"],
    invoice: ["Recipient name, RFC, postal code and tax regime must match SAT records exactly", "CFDI use code (Uso CFDI)", "Payment complement (REP) for instalment/deferred payments", "Carta Porte complement for goods transport"],
    fiscalYear: "Calendar year (mandatory)",
    privacy: "Federal Law on Protection of Personal Data held by Private Parties (new law 2025)",
    retention: "5 years",
    devTips: [
      "The #1 cause of stamping errors: customer data that doesn't exactly match SAT records. Validate on customer creation.",
      "Cancellations go through SAT and can require recipient acceptance — model cancellation as a workflow.",
      "Store the stamped XML as the legal original. The PDF is only a representation."
    ],
    sources: [
      { label: "SAT", url: "https://www.sat.gob.mx" }
    ]
  },
  {
    code: "BR", name: "Brazil", flag: "🇧🇷", region: "Americas",
    locale: "pt-BR", currency: "BRL", languages: "Portuguese",
    tax: {
      system: "Multiple → dual VAT", name: "ICMS, IPI, PIS/COFINS, ISS → CBS + IBS (reform)", standard: null,
      rates: [
        { rate: 18, label: "ICMS (state, typical)", examples: "Goods; varies ~17–23% by state" },
        { rate: 9.25, label: "PIS/COFINS (non-cumulative)", examples: "Federal contributions" },
        { rate: 5, label: "ISS (municipal, max)", examples: "Services, 2–5% by municipality" },
        { rate: 1, label: "CBS 0.9% + IBS 0.1% (2026 test)", examples: "Informational test rates during the transition" }
      ],
      notes: "Tax reform (EC 132/2023, LC 214/2025) replaces 5 taxes with a dual VAT: CBS (federal) and IBS (state + municipal), plus a Selective Tax (IS). Transition runs 2026–2033."
    },
    taxId: { name: "CNPJ (companies) / CPF (individuals)", format: "CNPJ: 14 chars XX.XXX.XXX/XXXX-XX (alphanumeric from July 2026); CPF: 11 digits", example: "12.345.678/0001-95" },
    einv: {
      status: "live", model: "Clearance (CTC)", platform: "SEFAZ (state) / national NFS-e environment",
      formats: "NF-e (model 55), NFC-e (65), NFS-e, CT-e — XML",
      summary: "Brazil is the world's most mature clearance country: every fiscal document must be authorised by the tax authority before goods move. The reform adds CBS/IBS fields to all documents from 2026."
    },
    milestones: [
      { date: "2006-04-01", text: "NF-e rollout begins" },
      { date: "2026-01-01", text: "Reform test year: CBS 0.9% + IBS 0.1% on documents; national NFS-e standard" },
      { date: "2026-07-01", text: "Alphanumeric CNPJ starts being issued" },
      { date: "2027-01-01", text: "CBS fully in force; PIS/COFINS abolished" },
      { date: "2029-01-01", text: "Gradual ICMS/ISS phase-out and IBS phase-in begins" },
      { date: "2033-01-01", text: "New system fully in force; ICMS and ISS abolished" }
    ],
    reporting: ["SPED: EFD ICMS/IPI, EFD-Contribuições, ECD, ECF", "Monthly state and municipal filings"],
    invoice: ["SEFAZ authorisation protocol + 44-digit access key", "NCM product codes and CFOP operation codes", "DANFE printed representation"],
    fiscalYear: "Calendar year",
    privacy: "LGPD (Lei Geral de Proteção de Dados)",
    retention: "5 years (often longer in practice)",
    devTips: [
      "Make CNPJ validation alphanumeric-ready now: don't store it as a number.",
      "Expect years of dual calculation (old taxes + CBS/IBS) during the transition — design the tax engine for it.",
      "Contingency modes (when SEFAZ is offline) are part of the spec, not an edge case.",
      "Format: R$ 1.234,56 and dates DD/MM/YYYY."
    ],
    sources: [
      { label: "Receita Federal", url: "https://www.gov.br/receitafederal" },
      { label: "Portal NF-e", url: "https://www.nfe.fazenda.gov.br" }
    ]
  },
  {
    code: "SA", name: "Saudi Arabia", flag: "🇸🇦", region: "Middle East",
    locale: "ar-SA", currency: "SAR", languages: "Arabic",
    tax: {
      system: "VAT", name: "Value Added Tax", standard: 15,
      rates: [
        { rate: 15, label: "Standard", examples: "Most goods and services (since July 2020)" },
        { rate: 0, label: "Zero", examples: "Exports, international transport, some medicines" }
      ],
      notes: "Part of the GCC VAT framework; Saudi Arabia has the highest GCC rate."
    },
    taxId: { name: "VAT registration number (TIN)", format: "15 digits, starting and ending with 3", example: "300000000000003" },
    einv: {
      status: "live", model: "Clearance (B2B) + reporting (B2C)", platform: "ZATCA FATOORA",
      formats: "UBL 2.1 XML; PDF/A-3 with embedded XML; QR code",
      summary: "Phase 2 (integration) is rolled out in waves by revenue. Standard (B2B) tax invoices are cleared before sharing; simplified (B2C) invoices are reported within 24 hours. Each invoice carries a cryptographic stamp, hash chain and QR code."
    },
    milestones: [
      { date: "2021-12-04", text: "Phase 1 (Generation): electronic invoices mandatory" },
      { date: "2023-01-01", text: "Phase 2 (Integration) wave 1 begins — later waves by revenue threshold" }
    ],
    reporting: ["VAT return (monthly if revenue > SAR 40M, otherwise quarterly)", "Real-time clearance/reporting through FATOORA"],
    invoice: ["Arabic is mandatory (bilingual allowed)", "Invoice UUID, counter (ICV) and previous invoice hash (PIH)", "TLV-encoded Base64 QR code", "Cryptographic stamp from a ZATCA-issued certificate"],
    fiscalYear: "Commonly calendar year; Hijri year allowed for some",
    privacy: "Personal Data Protection Law (PDPL), enforced since Sept 2024",
    retention: "6 years (11 years for real-estate / capital assets)",
    devTips: [
      "Support right-to-left (RTL) layouts and Arabic invoices with proper font shaping.",
      "'ar-SA' uses Arabic-Indic digits (١٢٣) by default, and the default calendar has changed between CLDR versions. Set it explicitly: 'ar-SA-u-ca-islamic-umalqura' (Hijri) or 'ar-SA-u-ca-gregory'.",
      "The hash chain means invoices must be generated in strict order per device/EGS unit.",
      "Each invoicing solution unit needs onboarding (CSR → compliance CSID → production CSID)."
    ],
    sources: [
      { label: "ZATCA — E-Invoicing", url: "https://zatca.gov.sa/en/E-Invoicing/Pages/default.aspx" }
    ]
  },
  {
    code: "AE", name: "United Arab Emirates", flag: "🇦🇪", region: "Middle East",
    locale: "en-AE", currency: "AED", languages: "Arabic (English widely used in business)",
    tax: {
      system: "VAT", name: "Value Added Tax", standard: 5,
      rates: [
        { rate: 5, label: "Standard", examples: "Most goods and services (since 2018)" },
        { rate: 0, label: "Zero", examples: "Exports, international transport, some healthcare & education" }
      ],
      notes: "Corporate tax of 9% on profits above AED 375,000 has applied since financial years starting 1 June 2023."
    },
    taxId: { name: "TRN (Tax Registration Number)", format: "15 digits", example: "100123456700003" },
    einv: {
      status: "scheduled", model: "Decentralised CTC via Peppol (5-corner)", platform: "Accredited Service Providers (ASPs) + FTA",
      formats: "PINT AE (Peppol)",
      summary: "B2B and B2G invoices will be exchanged through accredited service providers on Peppol, which also report tax data to the Federal Tax Authority. A pilot starts July 2026; mandates begin in 2027."
    },
    milestones: [
      { date: "2026-07-01", text: "E-invoicing pilot programme begins" },
      { date: "2027-01-01", text: "Mandatory for businesses with revenue ≥ AED 50M (ASP appointed by 31 July 2026)" },
      { date: "2027-07-01", text: "Mandatory for all other businesses (ASP appointed by 31 March 2027)" },
      { date: "2027-10-01", text: "Mandatory for government entities" }
    ],
    reporting: ["VAT return (usually quarterly) via EmaraTax", "Corporate tax return"],
    invoice: ["Tax invoice with TRN, 'Tax Invoice' title", "Amounts in AED (or converted at a stated rate)", "Simplified tax invoice allowed in some cases"],
    fiscalYear: "Calendar year common; any 12-month period allowed",
    privacy: "Federal PDPL (Decree-Law 45/2021); DIFC and ADGM have their own regimes",
    retention: "5 years (longer for real estate)",
    devTips: [
      "The weekend is Saturday–Sunday (since 2022), but many regional neighbours use Friday–Saturday.",
      "Choose an ASP early: integration is through them, not directly with the FTA.",
      "Offer Arabic + English templates and make sure RTL works."
    ],
    sources: [
      { label: "Federal Tax Authority", url: "https://tax.gov.ae" },
      { label: "Ministry of Finance — e-invoicing", url: "https://mof.gov.ae/einvoicing/" }
    ]
  },
  {
    code: "JP", name: "Japan", flag: "🇯🇵", region: "Asia-Pacific",
    locale: "ja-JP", currency: "JPY", languages: "Japanese",
    tax: {
      system: "Consumption tax", name: "消費税 (Consumption tax, national + local)", standard: 10,
      rates: [
        { rate: 10, label: "Standard", examples: "Most goods and services (7.8% national + 2.2% local)" },
        { rate: 8, label: "Reduced", examples: "Food & non-alcoholic drinks (not dine-in), newspaper subscriptions" }
      ],
      notes: "The same burger can be 8% (takeaway) or 10% (eat-in)!"
    },
    taxId: { name: "Qualified invoice issuer registration number", format: "T + 13 digits", example: "T1234567890123" },
    einv: {
      status: "voluntary", model: "Qualified Invoice System (QIS); Peppol voluntary", platform: "Peppol (JP PINT, run by the Digital Agency)",
      formats: "JP PINT (Peppol)",
      summary: "Since Oct 2023 buyers can only claim input tax credits with a 'qualified invoice' from a registered issuer. E-invoicing via Peppol is voluntary but growing."
    },
    milestones: [
      { date: "2019-10-01", text: "Rate increased to 10% with 8% reduced rate" },
      { date: "2023-10-01", text: "Qualified Invoice System starts" },
      { date: "2024-01-01", text: "Electronic transaction data must be stored electronically (Electronic Books Act)" }
    ],
    reporting: ["Annual consumption tax return (interim filings for larger taxpayers)"],
    invoice: ["Registration number T + 13 digits", "Tax amount per rate, rounded ONCE per invoice per rate", "Items subject to the reduced rate must be marked"],
    fiscalYear: "Often 1 April – 31 March",
    privacy: "Act on the Protection of Personal Information (APPI)",
    retention: "7 years",
    devTips: [
      "Rounding trap: under QIS, tax must be rounded once per rate per invoice, not per line.",
      "JPY has no minor unit — ¥1,234, never ¥1,234.00.",
      "Support the Japanese imperial calendar (Reiwa) — Intl: 'ja-JP-u-ca-japanese'.",
      "Name order is family name first; addresses run from large to small (prefecture → building)."
    ],
    sources: [
      { label: "National Tax Agency", url: "https://www.nta.go.jp/english/" },
      { label: "Digital Agency — Peppol", url: "https://www.digital.go.jp/en/policies/electronic_invoice" }
    ]
  },
  {
    code: "CN", name: "China", flag: "🇨🇳", region: "Asia-Pacific",
    locale: "zh-CN", currency: "CNY", languages: "Simplified Chinese",
    tax: {
      system: "VAT", name: "增值税 (Value Added Tax)", standard: 13,
      rates: [
        { rate: 13, label: "Standard", examples: "Sale & import of goods, processing services" },
        { rate: 9, label: "Reduced", examples: "Transport, construction, real estate, agricultural products" },
        { rate: 6, label: "Services", examples: "Modern services, financial services, telecom value-added" },
        { rate: 3, label: "Small-scale taxpayers", examples: "Simplified method" }
      ],
      notes: "The new VAT Law took effect on 1 January 2026, replacing the provisional regulations."
    },
    taxId: { name: "Unified Social Credit Code (USCC)", format: "18 alphanumeric characters", example: "91110000600037341L" },
    einv: {
      status: "live", model: "Clearance (CTC)", platform: "Golden Tax System — fully digitalised e-fapiao (数电发票)",
      formats: "Fully digitalised e-fapiao (XML/OFD/PDF)",
      summary: "Invoices are official tax documents (fapiao) issued through the tax authority's systems. Fully digitalised e-fapiao, which need no special hardware, have been rolled out nationwide."
    },
    milestones: [
      { date: "2021-12-01", text: "Fully digitalised e-fapiao pilot begins" },
      { date: "2024-12-01", text: "Fully digitalised e-fapiao rolled out nationally" },
      { date: "2026-01-01", text: "VAT Law takes effect" }
    ],
    reporting: ["Monthly/quarterly VAT returns", "Credit-limit based fapiao issuance quotas"],
    invoice: ["Special VAT fapiao (allows input credit) vs general fapiao", "Buyer name and USCC", "Credit notes are issued as 'red-letter' fapiao"],
    fiscalYear: "Calendar year (mandatory)",
    privacy: "PIPL, Data Security Law, Cybersecurity Law — localisation and cross-border transfer rules",
    retention: "10 years for accounting records (30 years for some vouchers)",
    devTips: [
      "Data localisation: personal and 'important' data may need to stay on servers in mainland China.",
      "You correct a fapiao by issuing a red-letter fapiao, never by editing it.",
      "Large numbers are often read in units of 10,000 (万). Consider this for display in dashboards.",
      "Many western services (maps, fonts, analytics) are not reachable in China — check your app's dependencies."
    ],
    sources: [
      { label: "State Taxation Administration", url: "https://www.chinatax.gov.cn/eng/" }
    ]
  },
  {
    code: "AU", name: "Australia", flag: "🇦🇺", region: "Asia-Pacific",
    locale: "en-AU", currency: "AUD", languages: "English",
    tax: {
      system: "GST", name: "Goods and Services Tax", standard: 10,
      rates: [
        { rate: 10, label: "Standard", examples: "Most goods and services" },
        { rate: 0, label: "GST-free", examples: "Basic food, health, education, exports" }
      ],
      notes: "'Input-taxed' supplies (financial services, residential rent) carry no GST but also no input credit. That is different from GST-free!"
    },
    taxId: { name: "ABN (Australian Business Number)", format: "11 digits with checksum", example: "51 824 753 556" },
    einv: {
      status: "voluntary", model: "Peppol (4-corner), voluntary for B2B", platform: "Peppol network (ATO is the Peppol authority)",
      formats: "Peppol PINT A-NZ",
      summary: "No B2B mandate. Commonwealth government agencies must be able to receive Peppol e-invoices, and they pay e-invoices faster."
    },
    milestones: [
      { date: "2000-07-01", text: "GST introduced at 10%" },
      { date: "2022-07-01", text: "Commonwealth agencies must be able to receive Peppol e-invoices" }
    ],
    reporting: ["BAS — Business Activity Statement (monthly/quarterly)", "Single Touch Payroll (STP Phase 2)"],
    invoice: ["Tax invoice required for sales over A$82.50 incl. GST", "'Tax invoice' title, ABN, GST amount or 'total price includes GST'"],
    fiscalYear: "1 July – 30 June",
    privacy: "Privacy Act 1988 (strengthened in 2024)",
    retention: "5 years",
    devTips: [
      "The financial year starts 1 July: reports titled 'FY27' cover Jul 2026 – Jun 2027.",
      "Validate ABNs with the official weighted checksum.",
      "Prices shown to consumers must include GST."
    ],
    sources: [
      { label: "Australian Taxation Office", url: "https://www.ato.gov.au" }
    ]
  },
  {
    code: "SG", name: "Singapore", flag: "🇸🇬", region: "Asia-Pacific",
    locale: "en-SG", currency: "SGD", languages: "English, Malay, Mandarin, Tamil",
    tax: {
      system: "GST", name: "Goods and Services Tax", standard: 9,
      rates: [
        { rate: 9, label: "Standard", examples: "Most goods and services (since 1 Jan 2024)" },
        { rate: 0, label: "Zero-rated", examples: "Exports, international services" }
      ],
      notes: "Registration threshold S$1M. Overseas vendors of digital services and low-value goods must register (OVR regime)."
    },
    taxId: { name: "UEN / GST registration number", format: "9–10 characters (UEN)", example: "201912345K" },
    einv: {
      status: "rolling-out", model: "Peppol 5-corner (InvoiceNow)", platform: "InvoiceNow via Peppol Access Points → IRAS",
      formats: "Peppol PINT SG",
      summary: "GST-registered businesses are being phased into sending invoice data to IRAS through InvoiceNow solutions, starting with new GST registrants."
    },
    milestones: [
      { date: "2024-01-01", text: "GST raised from 8% to 9%" },
      { date: "2025-05-01", text: "InvoiceNow soft launch: voluntary adoption by GST-registered businesses" },
      { date: "2025-11-01", text: "Mandatory for newly incorporated companies registering voluntarily" },
      { date: "2026-04-01", text: "Mandatory for all new voluntary GST registrants" }
    ],
    reporting: ["GST F5 return (quarterly)", "Invoice data transmitted via InvoiceNow"],
    invoice: ["Tax invoice with GST registration number", "Simplified tax invoice for sales ≤ S$1,000", "Prices shown to consumers must include GST"],
    fiscalYear: "Company-chosen; government uses 1 April – 31 March",
    privacy: "Personal Data Protection Act (PDPA) 2012",
    retention: "5 years",
    devTips: [
      "Use a Peppol Access Point that supports the IRAS (5th corner) data flow.",
      "Show GST-inclusive prices to consumers."
    ],
    sources: [
      { label: "IRAS — GST InvoiceNow", url: "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/gst-invoicenow-requirement" }
    ]
  },
  {
    code: "CZ", name: "Czech Republic", flag: "🇨🇿", region: "Europe",
    locale: "cs-CZ", currency: "CZK", languages: "Czech",
    tax: {
      system: "VAT", name: "Daň z přidané hodnoty (DPH)", standard: 21,
      rates: [
        { rate: 21, label: "Standard", examples: "Most goods and services" },
        { rate: 12, label: "Reduced", examples: "Food, medicines, books, accommodation, public transport" },
        { rate: 0, label: "Zero / exempt with credit", examples: "Exports, intra-EU supplies" }
      ],
      notes: "Since 2024 the former 10% and 15% reduced rates have been merged into a single 12% rate."
    },
    taxId: { name: "DIČ (VAT number)", format: "CZ + 8–10 digits", example: "CZ12345678" },
    einv: {
      status: "voluntary", model: "Post-audit; detailed transaction reporting (control statement)", platform: "Financial Administration (EPO portal)",
      formats: "ISDOC (national), EN 16931 for B2G",
      summary: "There is no B2B e-invoicing mandate, but VAT payers file a monthly control statement with invoice-level data, so the authority can match buyers and sellers. Public bodies must accept structured e-invoices."
    },
    milestones: [
      { date: "2016-01-01", text: "Control statement (kontrolní hlášení) introduced" },
      { date: "2023-01-01", text: "Electronic sales records (EET) abolished" },
      { date: "2024-01-01", text: "Reduced VAT rates merged into a single 12% rate" }
    ],
    reporting: ["VAT return (monthly or quarterly)", "Control statement with invoice-level data (monthly for legal entities)", "EC Sales List (souhrnné hlášení)"],
    invoice: ["DIČ of supplier and customer", "Unique sequential number", "Date of taxable supply (DUZP), which can differ from the issue date", "Tax per rate, shown in CZK even if invoiced in a foreign currency"],
    fiscalYear: "Usually calendar year",
    privacy: "EU GDPR + Czech Personal Data Processing Act",
    retention: "10 years for VAT documents",
    devTips: [
      "Control statement: invoices above CZK 10,000 are reported individually, so keep invoice-level tax data queryable.",
      "Store the date of taxable supply (DUZP) separately from the issue date. It drives the VAT period.",
      "Czech format: 1 234,56 Kč with the symbol after the amount; dates are written d. M. yyyy.",
      "Support ISDOC import/export for local accounting systems."
    ],
    sources: [{ label: "Financial Administration of the Czech Republic", url: "https://www.financnisprava.cz" }]
  },
  {
    code: "DK", name: "Denmark", flag: "🇩🇰", region: "Europe",
    locale: "da-DK", currency: "DKK", languages: "Danish",
    tax: {
      system: "VAT", name: "Merværdiafgift (moms)", standard: 25,
      rates: [
        { rate: 25, label: "Standard (only rate)", examples: "Almost all goods and services, including food" },
        { rate: 0, label: "Zero", examples: "Newspapers, exports, intra-EU supplies" }
      ],
      notes: "Denmark has a single VAT rate and no reduced rates, which makes it one of the simplest VAT systems in the EU."
    },
    taxId: { name: "CVR number / VAT number", format: "DK + 8-digit CVR number", example: "DK12345678" },
    einv: {
      status: "voluntary", model: "Post-audit; B2G e-invoicing mandatory; digital bookkeeping rules", platform: "NemHandel / Peppol",
      formats: "OIOUBL, Peppol BIS Billing 3.0",
      summary: "Denmark was the first country to require e-invoices for all public-sector suppliers (2005). B2B e-invoicing is voluntary, but the Bookkeeping Act requires many companies to use registered digital bookkeeping systems that can send and receive e-invoices."
    },
    milestones: [
      { date: "2005-02-01", text: "E-invoicing mandatory for all suppliers to the public sector" },
      { date: "2024-01-01", text: "Digital bookkeeping requirements begin phasing in (Bookkeeping Act)" }
    ],
    reporting: ["VAT return (monthly, quarterly or half-yearly by turnover)", "EU sales list"],
    invoice: ["CVR/VAT number of the seller", "Unique sequential number", "VAT amount in DKK", "EAN/GLN location number for public-sector invoices"],
    fiscalYear: "Usually calendar year",
    privacy: "EU GDPR + Danish Data Protection Act",
    retention: "5 years",
    devTips: [
      "Public-sector invoices are routed by EAN/GLN location number. Make it a required field for those customers.",
      "Bookkeeping systems must store vouchers digitally and support automatic e-invoice exchange. Check the registration requirements.",
      "Format: 1.234,56 kr. and dates dd.mm.yyyy."
    ],
    sources: [
      { label: "Danish Tax Agency (Skattestyrelsen)", url: "https://skat.dk" },
      { label: "Danish Business Authority", url: "https://erhvervsstyrelsen.dk" }
    ]
  },
  {
    code: "HU", name: "Hungary", flag: "🇭🇺", region: "Europe",
    locale: "hu-HU", currency: "HUF", languages: "Hungarian",
    tax: {
      system: "VAT", name: "Általános forgalmi adó (ÁFA)", standard: 27,
      rates: [
        { rate: 27, label: "Standard", examples: "Most goods and services (highest standard rate in the EU)" },
        { rate: 18, label: "Reduced", examples: "Some dairy and bakery products, commercial accommodation" },
        { rate: 5, label: "Reduced", examples: "Medicines, books, some food, new homes" }
      ],
      notes: "Hungary is one of the pioneers of real-time transaction reporting in Europe."
    },
    taxId: { name: "Adószám (tax number) / EU VAT number", format: "8-digit core + check digit + county code (xxxxxxxx-y-zz); EU VAT HU + 8 digits", example: "HU12345678" },
    einv: {
      status: "live", model: "Real-time invoice reporting (RTIR)", platform: "NAV Online Számla",
      formats: "NAV Online Invoice XML (v3.0)",
      summary: "Every invoice issued by a Hungarian taxpayer is reported to the tax authority (NAV) in real time, through invoicing software via API. NAV uses this data to pre-fill VAT return drafts (eÁFA)."
    },
    milestones: [
      { date: "2018-07-01", text: "Real-time reporting of domestic B2B invoices with VAT ≥ HUF 100,000" },
      { date: "2020-07-01", text: "All domestic B2B invoices reported, regardless of amount" },
      { date: "2021-01-01", text: "Extended to B2C and cross-border invoices" },
      { date: "2024-01-01", text: "eÁFA: NAV-prepared VAT return drafts" }
    ],
    reporting: ["VAT return (monthly, quarterly or annual)", "Real-time invoice data to NAV", "Audit file export on request"],
    invoice: ["Buyer's tax number for domestic B2B", "Invoicing software must meet NAV technical requirements", "VAT also stated in HUF when invoicing in a foreign currency"],
    fiscalYear: "Usually calendar year",
    privacy: "EU GDPR + Hungarian Info Act",
    retention: "8 years",
    devTips: [
      "Reporting is synchronous with issuance. Queue and retry the NAV API calls, and keep the transaction IDs.",
      "Hungarian dates are year-first: 2026. 03. 04. Names are written family name first.",
      "HUF has 2 decimals in ISO 4217, but cash payments round to 5 forints.",
      "Number format: 1 234,56 Ft."
    ],
    sources: [{ label: "NAV — Online Számla", url: "https://onlineszamla.nav.gov.hu" }]
  },
  {
    code: "ID", name: "Indonesia", flag: "🇮🇩", region: "Asia-Pacific",
    locale: "id-ID", currency: "IDR", languages: "Indonesian (Bahasa Indonesia)",
    tax: {
      system: "VAT", name: "Pajak Pertambahan Nilai (PPN)", standard: 12,
      rates: [
        { rate: 12, label: "Statutory (luxury goods)", examples: "Goods subject to luxury-goods sales tax" },
        { rate: 11, label: "Effective rate (most goods & services)", examples: "12% applied to a base of 11/12 of the price" },
        { rate: 0, label: "Zero", examples: "Exports" }
      ],
      notes: "Since 1 Jan 2025 the statutory rate is 12%. For most non-luxury items the tax base is 11/12 of the selling price, which keeps the effective rate at 11%."
    },
    taxId: { name: "NPWP", format: "16 digits (aligned with the national ID number, NIK, for individuals)", example: "0123456789012345" },
    einv: {
      status: "live", model: "Clearance (CTC)", platform: "DJP Coretax (formerly e-Faktur)",
      formats: "Coretax e-Faktur (XML)",
      summary: "VAT invoices (Faktur Pajak) must be created electronically and approved by the tax authority (DJP), which assigns the serial number. Since 2025 this runs on the new Coretax system."
    },
    milestones: [
      { date: "2016-07-01", text: "e-Faktur mandatory for all VAT-registered businesses (PKP)" },
      { date: "2025-01-01", text: "Coretax system launched; VAT rate 12% (11% effective for most goods)" }
    ],
    reporting: ["Monthly VAT return (SPT Masa PPN)", "Withholding tax returns"],
    invoice: ["DJP-approved Faktur Pajak serial number", "Buyer's NPWP/NIK", "Invoices in Bahasa Indonesia"],
    fiscalYear: "Calendar year (typical)",
    privacy: "Personal Data Protection Law (UU PDP, No. 27/2022)",
    retention: "10 years",
    devTips: [
      "Implement the 11/12 tax-base rule explicitly. Don't simply hardcode an 11% rate.",
      "IDR has 2 decimals in ISO 4217, but in practice amounts are whole rupiah. Format with maximumFractionDigits: 0.",
      "Format: Rp1.234.567 and dates dd/mm/yyyy."
    ],
    sources: [{ label: "Directorate General of Taxes (DJP)", url: "https://www.pajak.go.id" }]
  },
  {
    code: "MY", name: "Malaysia", flag: "🇲🇾", region: "Asia-Pacific",
    locale: "ms-MY", currency: "MYR", languages: "Malay, English",
    tax: {
      system: "SST", name: "Sales and Service Tax", standard: 10,
      rates: [
        { rate: 10, label: "Sales tax (standard)", examples: "Most manufactured & imported goods" },
        { rate: 5, label: "Sales tax (reduced)", examples: "Selected goods" },
        { rate: 8, label: "Service tax (standard)", examples: "Most taxable services" },
        { rate: 6, label: "Service tax (reduced)", examples: "Food & beverage, telecom, parking, logistics" }
      ],
      notes: "Not a VAT: GST was abolished in 2018. Sales tax is charged once, at manufacture or import; service tax applies to listed services. The scope of service tax was expanded in July 2025."
    },
    taxId: { name: "TIN + SST registration number", format: "TIN: type prefix + digits (e.g. C… for companies)", example: "C2584563200" },
    einv: {
      status: "rolling-out", model: "Clearance (CTC)", platform: "MyInvois (IRBM / LHDN)",
      formats: "UBL 2.1 (XML/JSON)",
      summary: "E-invoices are validated by the Inland Revenue Board (IRBM) through the MyInvois portal or API, which returns a unique ID and QR code. The rollout is phased by annual turnover; the smallest businesses are exempt."
    },
    milestones: [
      { date: "2024-08-01", text: "MyInvois mandatory for turnover > RM 100M" },
      { date: "2025-01-01", text: "Turnover RM 25M–100M" },
      { date: "2025-07-01", text: "Turnover RM 5M–25M; service tax scope expanded" },
      { date: "2026-01-01", text: "Turnover RM 1M–5M (below RM 1M exempt)" }
    ],
    reporting: ["SST-02 return (every 2 months)", "E-invoice validation via MyInvois"],
    invoice: ["MyInvois validation (unique ID + QR code)", "Supplier and buyer TIN", "Consolidated e-invoices allowed for B2C transactions"],
    fiscalYear: "Company-chosen",
    privacy: "Personal Data Protection Act 2010 (amended 2024)",
    retention: "7 years",
    devTips: [
      "Use consolidated e-invoices for B2C, but certain industries must issue them per transaction.",
      "The 72-hour window lets buyers reject and suppliers cancel validated e-invoices. Model it as a status workflow.",
      "Format: RM1,234.56."
    ],
    sources: [
      { label: "LHDN — MyInvois", url: "https://www.hasil.gov.my/en/e-invoice/" },
      { label: "Royal Malaysian Customs — SST", url: "https://mysst.customs.gov.my" }
    ]
  },
  {
    code: "NO", name: "Norway", flag: "🇳🇴", region: "Europe",
    locale: "nb-NO", currency: "NOK", languages: "Norwegian (Bokmål, Nynorsk)",
    tax: {
      system: "VAT", name: "Merverdiavgift (MVA)", standard: 25,
      rates: [
        { rate: 25, label: "Standard", examples: "Most goods and services" },
        { rate: 15, label: "Reduced", examples: "Food and non-alcoholic drinks" },
        { rate: 12, label: "Low", examples: "Passenger transport, hotels, cinema" },
        { rate: 0, label: "Zero", examples: "Books, newspapers, exports" }
      ],
      notes: "Norway is not in the EU, so EU VAT rules (OSS, intra-EU reverse charge) don't apply. It runs its own VOEC scheme for low-value imports."
    },
    taxId: { name: "Organisation number + MVA", format: "9 digits; VAT-registered businesses append 'MVA'", example: "NO123456785MVA" },
    einv: {
      status: "voluntary", model: "Post-audit; B2G mandatory via Peppol; SAF-T", platform: "Peppol (EHF)",
      formats: "EHF / Peppol BIS Billing 3.0",
      summary: "Suppliers to the public sector must send EHF (Peppol) e-invoices. B2B e-invoicing is widespread but voluntary. Digital accounting systems must be able to export SAF-T Financial on request."
    },
    milestones: [
      { date: "2019-04-01", text: "EHF e-invoices mandatory for suppliers to the public sector" },
      { date: "2020-01-01", text: "SAF-T Financial mandatory for digital accounting systems (on request)" },
      { date: "2022-01-01", text: "New VAT return format based on SAF-T tax codes" }
    ],
    reporting: ["VAT return (bimonthly by default)", "SAF-T Financial on request", "A-melding (monthly payroll reporting)"],
    invoice: ["Organisation number followed by 'MVA'", "Sequential number", "VAT per rate"],
    fiscalYear: "Usually calendar year",
    privacy: "GDPR (via the EEA) + Norwegian Personal Data Act",
    retention: "5 years for primary documentation",
    devTips: [
      "Map internal tax codes to standard SAF-T tax codes. The VAT return uses them directly.",
      "Format: 1 234,56 kr and dates dd.mm.yyyy.",
      "Support Bokmål (nb) as the default Norwegian locale, not the generic 'no'."
    ],
    sources: [
      { label: "Norwegian Tax Administration (Skatteetaten)", url: "https://www.skatteetaten.no" },
      { label: "Peppol / EHF (DFØ)", url: "https://anskaffelser.no" }
    ]
  },
  {
    code: "PK", name: "Pakistan", flag: "🇵🇰", region: "Asia-Pacific",
    locale: "en-PK", currency: "PKR", languages: "Urdu, English",
    tax: {
      system: "Sales tax", name: "Federal sales tax (goods) + provincial sales tax (services)", standard: 18,
      rates: [
        { rate: 18, label: "Standard (goods, federal)", examples: "Most goods" },
        { rate: 0, label: "Zero-rated / exempt", examples: "Exports, some essentials" },
        { rate: 15, label: "Provincial tax on services (typical)", examples: "Rates vary by province (around 13–16%)" }
      ],
      notes: "The Federal Board of Revenue (FBR) collects sales tax on goods, while each province collects sales tax on services through its own revenue authority (e.g. PRA, SRB). A service can be taxed differently depending on the province."
    },
    taxId: { name: "NTN / STRN", format: "NTN: 7 digits + check digit; STRN: 13 digits", example: "1234567-8" },
    einv: {
      status: "rolling-out", model: "Real-time digital invoicing integration", platform: "FBR digital invoicing / POS integration",
      formats: "FBR API (JSON) with QR code",
      summary: "Large retailers must integrate their POS systems with FBR in real time, and digital invoicing integration is being mandated for sales-tax-registered businesses. Invoices then carry an FBR invoice number and QR code."
    },
    milestones: [],
    reporting: ["Monthly sales tax return (FBR)", "Provincial service tax returns", "Withholding tax statements"],
    invoice: ["STRN of the seller (and buyer for B2B)", "FBR invoice number + QR code where integration applies", "HS code of the goods"],
    fiscalYear: "1 July – 30 June",
    privacy: "No comprehensive data protection law in force yet (a bill is pending)",
    retention: "6 years",
    devTips: [
      "Fiscal year runs July–June, so 'FY2027' means Jul 2026 – Jun 2027.",
      "Split tax engines into federal goods tax and provincial service tax.",
      "Lakh/crore grouping (12,34,567) is common in Pakistan, even though some locales show 1,234,567.",
      "Support Urdu (right-to-left) for customer-facing documents."
    ],
    sources: [{ label: "Federal Board of Revenue", url: "https://www.fbr.gov.pk" }]
  },
  {
    code: "PT", name: "Portugal", flag: "🇵🇹", region: "Europe",
    locale: "pt-PT", currency: "EUR", languages: "Portuguese",
    tax: {
      system: "VAT", name: "Imposto sobre o Valor Acrescentado (IVA)", standard: 23,
      rates: [
        { rate: 23, label: "Standard (mainland)", examples: "Most goods and services" },
        { rate: 13, label: "Intermediate", examples: "Restaurants, some food" },
        { rate: 6, label: "Reduced", examples: "Basic food, books, medicines" },
        { rate: 22, label: "Standard (Madeira)", examples: "Madeira: 22% / 12% / 5%" },
        { rate: 16, label: "Standard (Azores)", examples: "Azores: 16% / 9% / 4%" }
      ],
      notes: "Same country, three rate sets: mainland, Madeira and the Azores. The rate depends on where the supply takes place."
    },
    taxId: { name: "NIF", format: "9 digits with a mod-11 check digit (PT prefix for EU VAT)", example: "PT123456789" },
    einv: {
      status: "voluntary", model: "Certified invoicing software + monthly invoice reporting (SAF-T PT)", platform: "Tax and Customs Authority (AT)",
      formats: "SAF-T (PT) XML; CIUS-PT (UBL) for B2G",
      summary: "Invoices must be issued by AT-certified software, which signs each document with a hash chain and prints the ATCUD code and a QR code. Invoice data is sent to AT monthly. Structured e-invoicing is mandatory only for B2G."
    },
    milestones: [
      { date: "2013-01-01", text: "Certified software and monthly invoice data communication (SAF-T PT)" },
      { date: "2023-01-01", text: "ATCUD unique document code mandatory on all invoices" }
    ],
    reporting: ["VAT return (monthly or quarterly)", "Monthly invoice SAF-T (PT) communication", "Annual accounting SAF-T (PT)"],
    invoice: ["ATCUD (series validation code + sequential number)", "QR code", "Software certificate number", "Characters from the document hash signature"],
    fiscalYear: "Usually calendar year",
    privacy: "EU GDPR + Law 58/2019",
    retention: "10 years",
    devTips: [
      "Register each invoice series with AT before use to get its validation code. The ATCUD combines it with the sequence number.",
      "Every document is signed with a hash of the previous one, so never delete or renumber documents.",
      "Check where the supply takes place (mainland, Madeira, Azores) to pick the right rate set.",
      "Format: 1234,56 € (4-digit numbers aren't grouped) and dates dd/mm/yyyy."
    ],
    sources: [{ label: "Portal das Finanças (AT)", url: "https://www.portaldasfinancas.gov.pt" }]
  },
  {
    code: "SK", name: "Slovakia", flag: "🇸🇰", region: "Europe",
    locale: "sk-SK", currency: "EUR", languages: "Slovak",
    tax: {
      system: "VAT", name: "Daň z pridanej hodnoty (DPH)", standard: 23,
      rates: [
        { rate: 23, label: "Standard", examples: "Most goods and services (raised from 20% in 2025)" },
        { rate: 19, label: "Reduced", examples: "Selected food items, electricity" },
        { rate: 5, label: "Reduced", examples: "Basic food, medicines, books, accommodation, restaurants" }
      ],
      notes: "The 2025 consolidation package raised the standard rate to 23% and restructured the reduced rates."
    },
    taxId: { name: "IČ DPH", format: "SK + 10 digits", example: "SK1234567890" },
    einv: {
      status: "scheduled", model: "Decentralised Peppol exchange + reporting (planned)", platform: "Peppol network + Financial Administration",
      formats: "Peppol BIS / EN 16931",
      summary: "Domestic B2B e-invoicing with near-real-time reporting to the tax authority is planned from 2027. B2C sales already go through the eKasa online cash register system."
    },
    milestones: [
      { date: "2019-07-01", text: "eKasa: online cash registers report every receipt in real time" },
      { date: "2025-01-01", text: "Standard VAT rate raised to 23%" },
      { date: "2027-01-01", text: "Planned mandatory domestic B2B e-invoicing" }
    ],
    reporting: ["VAT return (monthly or quarterly)", "Control statement (kontrolný výkaz)", "EC Sales List"],
    invoice: ["IČ DPH of supplier and customer", "Sequential number", "eKasa unique receipt ID (OKP/UID) on B2C receipts"],
    fiscalYear: "Usually calendar year",
    privacy: "EU GDPR + Slovak Act 18/2018",
    retention: "10 years",
    devTips: [
      "POS software must integrate with eKasa: every receipt is registered online, with an offline fallback.",
      "Plan Peppol connectivity for the 2027 B2B mandate.",
      "Format: 1 234,56 € and dates d. M. yyyy."
    ],
    sources: [{ label: "Financial Administration of the Slovak Republic", url: "https://www.financnasprava.sk" }]
  },
  {
    code: "KR", name: "South Korea", flag: "🇰🇷", region: "Asia-Pacific",
    locale: "ko-KR", currency: "KRW", languages: "Korean",
    tax: {
      system: "VAT", name: "부가가치세 (Value Added Tax)", standard: 10,
      rates: [
        { rate: 10, label: "Standard (only rate)", examples: "Most goods and services" },
        { rate: 0, label: "Zero", examples: "Exports, international transport" }
      ],
      notes: "Basic necessities (unprocessed food, medical, education) are exempt. Small individual businesses may use a simplified taxation method."
    },
    taxId: { name: "Business Registration Number (BRN)", format: "10 digits (xxx-xx-xxxxx)", example: "123-45-67890" },
    einv: {
      status: "live", model: "Real-time reporting (e-tax invoice)", platform: "National Tax Service (NTS) — Hometax",
      formats: "NTS e-tax invoice XML",
      summary: "B2B transactions require an electronic tax invoice, transmitted to the National Tax Service by the day after issuance. This has been mandatory for corporations since 2011, and for individual businesses above a turnover threshold."
    },
    milestones: [
      { date: "2011-01-01", text: "E-tax invoices mandatory for all corporations" },
      { date: "2024-07-01", text: "Mandatory for individual businesses with turnover ≥ KRW 80M" }
    ],
    reporting: ["VAT return twice a year (with quarterly preliminary returns)", "E-tax invoice transmission to NTS"],
    invoice: ["E-tax invoice approval number", "BRN of both parties", "Transmission by the day after issuance"],
    fiscalYear: "Usually calendar year",
    privacy: "Personal Information Protection Act (PIPA), one of the strictest in Asia",
    retention: "5 years",
    devTips: [
      "KRW has no decimals: ₩1,234,568.",
      "Dates are year-first (2026. 3. 4.) and names are family name first.",
      "Strict consent and data-localization practices under PIPA. Map consent flows carefully."
    ],
    sources: [{ label: "National Tax Service", url: "https://www.nts.go.kr/english/" }]
  },
  {
    code: "TR", name: "Türkiye", flag: "🇹🇷", region: "Europe",
    locale: "tr-TR", currency: "TRY", languages: "Turkish",
    tax: {
      system: "VAT", name: "Katma Değer Vergisi (KDV)", standard: 20,
      rates: [
        { rate: 20, label: "Standard", examples: "Most goods and services (since July 2023)" },
        { rate: 10, label: "Reduced", examples: "Some food, textiles, restaurant services" },
        { rate: 1, label: "Super-reduced", examples: "Basic food, newspapers, some agricultural products" }
      ],
      notes: "VAT withholding (KDV tevkifatı) is common: for some services, the buyer withholds part of the VAT."
    },
    taxId: { name: "VKN (companies) / TCKN (individuals)", format: "VKN: 10 digits; TCKN: 11 digits", example: "1234567890" },
    einv: {
      status: "live", model: "Clearance (CTC)", platform: "Revenue Administration (GİB) or private integrators",
      formats: "UBL-TR 1.2 (e-Fatura, e-Arşiv, e-İrsaliye)",
      summary: "e-Fatura (B2B between registered users) is cleared through GİB. Invoices to others go out as e-Arşiv and are reported. e-İrsaliye (dispatch notes) and e-Defter (ledgers) complete the system. Turnover thresholds are lowered over time."
    },
    milestones: [
      { date: "2014-01-01", text: "e-Fatura mandatory for the first designated taxpayers" },
      { date: "2023-07-10", text: "Standard VAT rate raised from 18% to 20%" }
    ],
    reporting: ["Monthly VAT return (KDV 1)", "e-Defter (electronic ledger) filing", "Ba-Bs forms (purchases/sales reconciliation)"],
    invoice: ["ETTN (unique UUID) for every e-document", "Buyer VKN/TCKN", "Invoices must be issued within 7 days of delivery"],
    fiscalYear: "Calendar year",
    privacy: "Personal Data Protection Law (KVKK, No. 6698)",
    retention: "10 years (commercial code)",
    devTips: [
      "The Turkish 'i' problem: 'i'.toUpperCase() is 'İ' in Turkish. Use toLocaleUpperCase('tr-TR') for display and locale-independent case for identifiers.",
      "Check whether a customer is a registered e-Fatura user (GİB list) to decide between e-Fatura and e-Arşiv.",
      "Format: ₺1.234.567,89 and dates dd.mm.yyyy."
    ],
    sources: [{ label: "Revenue Administration (GİB) — e-Belge", url: "https://ebelge.gib.gov.tr" }]
  },
  {
    code: "VN", name: "Vietnam", flag: "🇻🇳", region: "Asia-Pacific",
    locale: "vi-VN", currency: "VND", languages: "Vietnamese",
    tax: {
      system: "VAT", name: "Thuế giá trị gia tăng (VAT)", standard: 10,
      rates: [
        { rate: 10, label: "Standard", examples: "Most goods and services" },
        { rate: 8, label: "Temporary reduction", examples: "Many goods & services (excludes telecom, finance, real estate, etc.)" },
        { rate: 5, label: "Reduced", examples: "Clean water, medical equipment, some agricultural products" },
        { rate: 0, label: "Zero", examples: "Exports" }
      ],
      notes: "A new VAT Law took effect on 1 July 2025. The temporary 2-point reduction (10% → 8%) has been extended several times, so check the current resolution."
    },
    taxId: { name: "Mã số thuế (MST)", format: "10 digits (13 for dependent units)", example: "0101234567" },
    einv: {
      status: "live", model: "Clearance (CTC)", platform: "General Department of Taxation (GDT)",
      formats: "GDT e-invoice XML",
      summary: "E-invoices have been mandatory nationwide since July 2022. Most invoices carry a tax authority code issued before sending. Decree 70/2025 extended the rules, for example to e-invoices generated from cash registers."
    },
    milestones: [
      { date: "2022-07-01", text: "E-invoices mandatory nationwide (Decree 123/2020)" },
      { date: "2025-06-01", text: "Decree 70/2025 amendments take effect" },
      { date: "2025-07-01", text: "New VAT Law takes effect" }
    ],
    reporting: ["Monthly or quarterly VAT return", "E-invoice data transmitted to GDT"],
    invoice: ["Tax authority code (for coded invoices)", "Invoice template symbol and series", "Seller's MST, and the buyer's for B2B"],
    fiscalYear: "Calendar year (typical)",
    privacy: "Personal Data Protection Law (effective 2026) and Decree 13/2023",
    retention: "10 years",
    devTips: [
      "VND has no decimals: 1.234.568 ₫.",
      "Vietnamese needs full Unicode support with diacritics, and names are family name first.",
      "Make the temporary 8% rate effective-dated. It has an expiry date that keeps being extended."
    ],
    sources: [{ label: "General Department of Taxation", url: "https://www.gdt.gov.vn" }]
  }
];

window.EINV_STATUS = {
  "live": { label: "Live mandate", cls: "st-live" },
  "rolling-out": { label: "Rolling out", cls: "st-rolling" },
  "scheduled": { label: "Scheduled", cls: "st-scheduled" },
  "voluntary": { label: "Voluntary", cls: "st-voluntary" },
  "none": { label: "No mandate", cls: "st-none" }
};

/* Cross-border / regional milestones shown on the timeline */
window.REGIONAL_MILESTONES = [
  { code: "EU", flag: "🇪🇺", name: "European Union", date: "2025-03-11", text: "ViDA (VAT in the Digital Age) package adopted" },
  { code: "EU", flag: "🇪🇺", name: "European Union", date: "2030-07-01", text: "ViDA: e-invoicing and digital reporting for intra-EU B2B transactions" },
  { code: "EU", flag: "🇪🇺", name: "European Union", date: "2035-01-01", text: "ViDA: national systems must converge with the EU standard (EN 16931)" }
];
