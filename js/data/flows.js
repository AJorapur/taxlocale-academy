/*
 * Business flows: where tax and legal requirements touch everyday processes.
 * FLOWS       — generic steps for the four core flows
 * FLOW_NOTES  — country-specific notes per flow step (hand-written highlights)
 * SCENARIOS   — realistic exercises combining flows and country rules
 * Content is educational and indicative (late 2026). Verify with official sources.
 */
window.FLOWS = [
  {
    id: "o2c", name: "Order to cash", icon: "💰", color: "var(--primary)",
    summary: "Selling: from the customer's order to cash in the bank. Most output-tax rules live here.",
    steps: [
      { id: "order", name: "Quote & sales order", icon: "📝",
        what: "The customer agrees to buy. Prices, quantities, delivery address and payment terms are fixed.",
        tax: ["Determine the place of supply: which country or state gets the tax", "Pick the tax category and rate per line (standard, reduced, zero, exempt, reverse charge)", "Validate the customer's tax ID (B2B vs B2C changes the rules)", "Apply exemptions only with valid certificates"],
        data: ["Customer tax ID and tax status", "Ship-to and bill-to addresses", "Product tax code / HSN / NCM per item", "Effective-dated tax rates"],
        docs: ["Quotation", "Sales order / order confirmation"] },
      { id: "ship", name: "Pick, pack & ship", icon: "🚚",
        what: "Goods leave the warehouse. Physical movement often defines the tax point and the place of supply.",
        tax: ["The shipment date can be the tax point (when VAT becomes due)", "Some countries need a transport document or tax-authority approval before goods move", "Cross-border shipments need export evidence to justify zero-rating"],
        data: ["Origin and destination", "Carrier and vehicle details", "Value of goods and customs codes"],
        docs: ["Delivery note / dispatch note", "Transport documents", "Export declaration"] },
      { id: "invoice", name: "Invoice", icon: "🧾",
        what: "The legal document that charges the customer and records output tax.",
        tax: ["Mandatory fields, sequential numbering and legal wording", "E-invoicing: structured format, clearance or real-time reporting where required", "Tax rounding rules (per line vs per invoice)", "Language and currency rules"],
        data: ["Legal entity and tax registration", "Invoice series / numbering", "Tax breakdown per rate"],
        docs: ["Tax invoice / e-invoice", "Authority response (UUID, IRN, KSeF number, stamp)"] },
      { id: "pay", name: "Payment & collection", icon: "🏦",
        what: "The customer pays, sometimes in instalments and sometimes net of taxes withheld.",
        tax: ["Cash-accounting regimes make VAT due on payment, not on invoicing", "Customers may withhold income tax or VAT and pay the net amount", "Split-payment schemes send the tax part straight to the government", "Some countries require a separate document when payment is received"],
        data: ["Payment terms and method", "Withholding certificates", "Bank details"],
        docs: ["Payment receipt", "Withholding certificate"] },
      { id: "credit", name: "Returns & credit notes", icon: "↩️",
        what: "Goods come back, prices are corrected, or invoices are cancelled.",
        tax: ["Never edit an issued invoice: issue a credit note that references it", "The credit note reverses the same tax components and rates as the original", "Credit notes are often e-invoiced or cleared just like invoices", "Returned goods may need their own transport documents"],
        data: ["Link to the original invoice", "Reason code", "Original tax breakdown"],
        docs: ["Credit note / debit note", "Return authorisation", "Return transport document"] },
      { id: "report", name: "Sales tax reporting", icon: "📊",
        what: "Output tax is declared and paid to the authorities.",
        tax: ["Periodic returns (monthly, quarterly or annual)", "Transaction-level listings in many countries", "EC sales lists for intra-EU B2B supplies", "Reconciliation with e-invoice data the authority already has"],
        data: ["Tax ledger per tax code", "Invoice-level detail"],
        docs: ["VAT/GST/sales tax return", "Sales listings"] }
    ]
  },
  {
    id: "p2p", name: "Procure to pay", icon: "🛒", color: "#7c3aed",
    summary: "Buying: from a purchase need to paying the supplier. Input-tax recovery and withholding live here.",
    steps: [
      { id: "po", name: "Supplier & purchase order", icon: "📋",
        what: "A supplier is onboarded and a purchase order is approved.",
        tax: ["Validate the supplier's tax ID and registration status", "Flag suppliers that need withholding tax or reverse charge", "Estimate the tax on the PO to budget correctly"],
        data: ["Supplier tax ID, country and tax status", "Withholding tax category", "Verified bank account"],
        docs: ["Supplier master record", "Purchase order"] },
      { id: "receipt", name: "Goods / service receipt", icon: "📦",
        what: "Goods arrive or the service is confirmed.",
        tax: ["Imports: pay or defer import VAT and customs duty at the border", "The receipt date may be the tax point for self-assessed tax", "Landed cost includes duties but not recoverable VAT"],
        data: ["Customs codes", "Import declaration references"],
        docs: ["Goods receipt note", "Import declaration / customs entry"] },
      { id: "supinv", name: "Supplier invoice", icon: "📥",
        what: "The supplier's invoice is received, checked and booked.",
        tax: ["Receive and validate structured e-invoices where mandated", "Three-way match: PO vs goods receipt vs invoice, including tax", "Input tax is recoverable only with a valid invoice and for business use", "Reverse charge: self-assess output and input tax on foreign services/goods", "Use tax (US) when the supplier didn't charge sales tax"],
        data: ["Invoice tax breakdown", "Recoverability rules per expense type"],
        docs: ["Supplier invoice / e-invoice", "Self-billed or self-assessed tax entries"] },
      { id: "pay", name: "Supplier payment", icon: "💸",
        what: "The supplier is paid.",
        tax: ["Withhold taxes and pay them to the authority", "Split-payment schemes for certain goods or customers", "Some countries require checking the supplier's bank account against official lists", "Information reporting of supplier payments (e.g. US Form 1099)"],
        data: ["Withholding rates", "Bank account verification"],
        docs: ["Payment advice", "Withholding certificate issued to the supplier"] },
      { id: "report", name: "Input tax reporting", icon: "📊",
        what: "Recoverable input tax is claimed in the tax return.",
        tax: ["Claim input tax in the correct period", "Some countries only allow credits that match the supplier's own filings", "Purchase listings and reconciliation"],
        data: ["Input tax ledger", "Supplier invoice data"],
        docs: ["VAT/GST return (input section)", "Purchase listings"] }
    ]
  },
  {
    id: "inv", name: "Inventory & logistics", icon: "🏭", color: "var(--accent)",
    summary: "Moving and holding goods. Tax can apply even when nothing is sold.",
    steps: [
      { id: "receive", name: "Receive into stock", icon: "📥",
        what: "Goods are put into a warehouse and valued.",
        tax: ["Stock value excludes recoverable VAT but includes non-recoverable taxes and duties", "Bonded / customs warehouses defer import taxes"],
        data: ["Item master with customs and tax codes", "Valuation method"],
        docs: ["Goods receipt", "Warehouse entry"] },
      { id: "transfer", name: "Transfer between sites", icon: "🔁",
        what: "Stock moves between warehouses, plants or branches of the same company.",
        tax: ["Transfers between tax registrations (states or countries) can be taxable even within one company", "Intra-EU transfers of own goods are treated as a supply plus an acquisition", "Transfers within one registration usually need only a transport document"],
        data: ["Tax registration per site", "Transfer pricing / valuation"],
        docs: ["Transfer order", "Transfer invoice or delivery note"] },
      { id: "dispatch", name: "Dispatch & transport", icon: "🚛",
        what: "Goods are shipped to customers, subcontractors or other sites.",
        tax: ["Transport documents may be mandatory and pre-registered with the authority", "Consignment stock and goods sent for processing need special treatment"],
        data: ["Route, distance, vehicle", "Consignee details"],
        docs: ["Dispatch note", "Electronic transport document"] },
      { id: "crossborder", name: "Import & export", icon: "🌍",
        what: "Goods cross borders.",
        tax: ["Customs classification (HS codes) drives duties and import VAT", "Exports are zero-rated only with proof of export", "Incoterms decide who is the importer and who pays the duties", "Postponed or deferred import VAT schemes improve cash flow"],
        data: ["HS/NCM codes, country of origin", "Incoterms", "Customs registration (e.g. EORI)"],
        docs: ["Export / import declaration", "Commercial invoice", "Proof of exit"] },
      { id: "adjust", name: "Stock adjustments", icon: "⚖️",
        what: "Write-offs, scrapping, theft, samples and own use.",
        tax: ["Input tax may have to be reversed for goods lost, destroyed or given away", "Free samples and own use can be a deemed supply"],
        data: ["Reason codes for adjustments"],
        docs: ["Stock adjustment record", "Destruction certificate"] }
    ]
  },
  {
    id: "r2r", name: "Record to report", icon: "📚", color: "var(--warn)",
    summary: "Accounting and compliance: turning transactions into books, returns and audit files.",
    steps: [
      { id: "post", name: "Posting to the ledger", icon: "✍️",
        what: "Every invoice, payment and stock movement becomes a journal entry.",
        tax: ["Separate tax accounts per tax type and component (e.g. CGST, SGST, IGST)", "Keep tax in both document and local currency", "Mapping of internal tax codes to return boxes"],
        data: ["Chart of accounts", "Tax code → account → return box mapping"],
        docs: ["Journal entries"] },
      { id: "close", name: "Period close & reconciliation", icon: "🔒",
        what: "Months and years are closed after checks.",
        tax: ["Reconcile the tax ledger with invoice registers", "Reconcile your data with what the authority received (e-invoices, supplier filings)", "Handle the fiscal year correctly: it isn't always January to December"],
        data: ["Fiscal calendar", "Open-item lists"],
        docs: ["Reconciliation reports"] },
      { id: "returns", name: "Tax returns & payments", icon: "📤",
        what: "Returns are filed and taxes paid on time.",
        tax: ["File through portals or APIs", "Correct earlier periods with amendments", "Penalties and interest for late filing"],
        data: ["Return box values", "Filing calendar per country"],
        docs: ["Tax returns", "Payment confirmations"] },
      { id: "audit", name: "Audit files", icon: "🔍",
        what: "The authority may request data in a standard format.",
        tax: ["SAF-T and national variants", "Complete audit trail from return back to source document"],
        data: ["Full ledger and master data export"],
        docs: ["SAF-T / audit file"] },
      { id: "archive", name: "Archiving & retention", icon: "🗄️",
        what: "Records are stored for the legal retention period.",
        tax: ["Keep invoices and books readable, intact and authentic for 5–10+ years", "Some countries restrict storing archives abroad", "Tax retention overrides privacy erasure requests"],
        data: ["Retention policy per document type and country"],
        docs: ["Archive / digital preservation"] }
    ]
  }
];

/* Country-specific highlights: FLOW_NOTES[country][flow][step] = [notes] */
window.FLOW_NOTES = {
  IN: {
    o2c: {
      order: ["Validate the customer's GSTIN; its first 2 digits give the state", "Place of supply decides CGST + SGST (same state) vs IGST (other state)", "HSN/SAC code on every item: 4 or 6 digits depending on turnover"],
      ship: ["E-way bill required before moving goods worth over ₹50,000 (Part A + vehicle Part B)", "It can be generated together with the e-invoice"],
      invoice: ["E-invoice: upload to the IRP and print the IRN + signed QR code (turnover > ₹5 crore)", "Invoice number ≤ 16 characters, unique per financial year (April–March)"],
      pay: ["Customers may deduct income-tax TDS on services and pay you the net amount (you claim it via their certificate)", "E-commerce operators collect TCS on sales through their platforms"],
      credit: ["Credit notes reference the original invoice, reverse the same GST components, and are e-invoiced (IRN) too", "Returned goods worth over ₹50,000 also need an e-way bill"],
      report: ["GSTR-1 (outward supplies) and GSTR-3B (summary + payment)"]
    },
    p2p: {
      po: ["Validate the supplier's GSTIN and check its return-filing status"],
      supinv: ["Input tax credit only if the invoice appears in your GSTR-2B (i.e. the supplier reported it)", "Reverse charge on notified services and imported services"],
      pay: ["Pay suppliers within 180 days or reverse the input tax credit", "Deduct TDS where applicable"]
    },
    inv: {
      transfer: ["A branch transfer between states is a taxable supply: IGST + tax invoice + e-way bill", "A transfer within the same GSTIN uses a delivery challan"],
      crossborder: ["Exports zero-rated under a Letter of Undertaking (LUT)", "Imports: IGST paid at customs on the Bill of Entry; 8-digit HSN"],
      adjust: ["Input tax credit must be reversed for goods lost, stolen, destroyed or written off"]
    },
    r2r: {
      close: ["Reconcile the purchase register with GSTR-2B every month"],
      returns: ["GSTR-1, GSTR-3B monthly/quarterly; GSTR-9 annual"]
    }
  },
  BR: {
    o2c: {
      order: ["Determine the CFOP, NCM, CST and ICMS by origin state × destination state × buyer type", "Interstate sales to final consumers: DIFAL goes to the destination state", "From 2026, CBS/IBS fields are added during the reform transition"],
      ship: ["Goods cannot leave until the NF-e is authorised by SEFAZ; the DANFE travels with the goods", "Carriers issue a CT-e, and an MDF-e manifest covers the trip"],
      invoice: ["NF-e (goods) / NFS-e (services) authorisation, with a 44-digit access key", "Use contingency modes when SEFAZ is unavailable"],
      pay: ["Customers may withhold IRRF, PIS/COFINS/CSLL and ISS on services", "The reform introduces split payment: the tax part is separated at payment"],
      credit: ["Returns need a return NF-e (NF-e de devolução) referencing the original", "An authorised NF-e can normally be cancelled only within 24 hours"],
      report: ["SPED: EFD ICMS/IPI and EFD-Contribuições"]
    },
    p2p: {
      supinv: ["Confirm receipt of supplier NF-es through the recipient manifestation process (Manifestação do Destinatário)", "Tax credits (ICMS, PIS/COFINS) depend on your tax regime"]
    },
    inv: {
      transfer: ["Transfers between your own establishments still need an NF-e (e.g. CFOP 5152 / 6152)", "The ICMS treatment of interstate transfers changed after court rulings, so check the current rules"]
    },
    r2r: { audit: ["SPED ECD (accounting) and ECF (corporate income tax) files"] }
  },
  MX: {
    o2c: {
      order: ["The customer's RFC, legal name, postal code and tax regime must match SAT records exactly"],
      ship: ["Carta Porte complement on the CFDI for goods transported on federal roads"],
      invoice: ["CFDI 4.0 signed and stamped by a PAC, which assigns a UUID", "Choose the payment method: PUE (paid at once) or PPD (paid later or in instalments)"],
      pay: ["For PPD invoices, issue a payment complement CFDI (REP) every time payment is received"],
      credit: ["Credit notes are 'egreso' CFDIs related to the original UUID", "Cancellations go through SAT and may need the recipient's acceptance"]
    },
    p2p: { supinv: ["Validate each supplier CFDI with SAT", "IVA is cash-based: input VAT is creditable when you actually pay"] },
    r2r: { returns: ["Monthly declarations, DIOT supplier report, e-accounting"] }
  },
  IT: {
    o2c: {
      ship: ["A transport document (DDT) allows deferred invoicing"],
      invoice: ["FatturaPA through SdI", "Immediate invoices within 12 days; deferred invoices by the 15th of the next month (with DDT)"],
      pay: ["Split payment (scissione dei pagamenti) for sales to public administrations: they pay the VAT directly to the treasury"]
    },
    p2p: { supinv: ["Supplier invoices arrive through SdI", "Reverse-charge integrations (TD16–TD19) are also sent to SdI"] },
    r2r: { archive: ["Certified digital preservation (conservazione digitale) for 10 years"] }
  },
  PL: {
    o2c: {
      invoice: ["Invoices are issued in KSeF, which assigns the KSeF number; offline mode uses QR codes"],
      pay: ["Mandatory split payment (MPP) for listed goods on invoices over PLN 15,000"]
    },
    p2p: {
      supinv: ["Supplier invoices are received through KSeF"],
      pay: ["Pay only to bank accounts on the VAT white list for amounts over PLN 15,000, or risk joint VAT liability and losing cost deductibility"]
    },
    r2r: { returns: ["JPK_V7 with transaction-level data (monthly or quarterly)"] }
  },
  SA: {
    o2c: {
      invoice: ["Standard (B2B) invoices are cleared by FATOORA before sharing; simplified (B2C) invoices are reported within 24 hours", "QR code, cryptographic stamp, invoice hash chain; Arabic is mandatory"],
      credit: ["Credit and debit notes are cleared or reported too, referencing the original invoice"]
    },
    r2r: { archive: ["6 years (11 years for real estate)"] }
  },
  DE: {
    o2c: { invoice: ["Structured e-invoices (XRechnung / ZUGFeRD) mandatory to issue from 2027 (turnover > €800k) and from 2028 for everyone"] },
    p2p: { supinv: ["Since 2025 every business must be able to receive structured B2B e-invoices", "Input VAT deduction requires a correct invoice"] },
    r2r: {
      returns: ["Advance VAT returns (UStVA) via ELSTER"],
      archive: ["GoBD: immutable archives plus process documentation (Verfahrensdokumentation)"]
    }
  },
  FR: {
    o2c: {
      invoice: ["E-invoices go through a certified platform (PA) from Sept 2026 for large and mid-size companies, with new mandatory mentions", "Invoice lifecycle statuses are exchanged"],
      pay: ["Payment data is e-reported for services where VAT is due on receipt"],
      report: ["E-reporting of B2C and international transactions"]
    },
    r2r: { audit: ["FEC (standard accounting entries file) on request"] }
  },
  US: {
    o2c: {
      order: ["Check nexus in the destination state, then find the rate by the ship-to address (rooftop geocoding)", "Apply product taxability codes and exemption certificates"],
      ship: ["Interstate sales are destination-sourced", "Shipping charges may or may not be taxable"],
      invoice: ["No federal invoice format; show the sales tax collected"],
      credit: ["Refund the tax proportionally and adjust the state return"],
      report: ["State-by-state returns with jurisdiction-level detail"]
    },
    p2p: {
      supinv: ["Accrue use tax when a vendor didn't charge sales tax on a taxable purchase"],
      pay: ["Form 1099 information reporting for payments to contractors"]
    }
  },
  JP: {
    o2c: { invoice: ["Qualified invoice with the T + 13-digit registration number", "Round consumption tax once per rate per invoice"] },
    p2p: { supinv: ["Input credit needs a qualified invoice; invoices from unregistered suppliers are only partly deductible under transitional relief (50% from Oct 2026)"] },
    r2r: { archive: ["Electronic transaction data must be stored electronically"] }
  },
  GB: {
    o2c: { invoice: ["VAT invoice rules; mandatory e-invoicing is planned from April 2029"] },
    p2p: { supinv: ["Domestic reverse charge for construction services"] },
    inv: { crossborder: ["Postponed VAT accounting: import VAT is declared on the VAT return instead of being paid at the border"] },
    r2r: { returns: ["Making Tax Digital: returns via compatible software with digital links"] }
  },
  ES: {
    o2c: { invoice: ["VeriFactu: hash-chained billing records and a QR code on invoices (from 2027)", "SII: large companies report sales invoices within 4 days"] },
    p2p: { supinv: ["SII also requires purchase invoices to be recorded within 4 days"] }
  },
  HU: { o2c: { invoice: ["Every invoice is reported to NAV in real time (Online Számla)"] } },
  TR: { o2c: { invoice: ["e-Fatura (registered buyers, cleared via GİB) or e-Arşiv (others)"], ship: ["e-İrsaliye electronic dispatch notes"] }, r2r: { archive: ["e-Defter electronic ledgers"] } },
  CA: { o2c: { order: ["Rate depends on the destination province: GST, HST or GST + PST/QST"] }, p2p: { supinv: ["GST/HST and QST are recoverable; PST in BC, SK and MB is a cost"] } }
};

/* Scenario exercises */
window.SCENARIOS = [
  {
    id: "in-return", country: "IN", flow: "o2c", title: "Half an order comes back",
    story: "A company in Pune (Maharashtra) sold machine parts worth ₹2,00,000 + 18% GST to a registered customer in Bengaluru (Karnataka). Two weeks later, the customer returns half the goods.",
    questions: [
      { q: "Which GST applied on the original invoice?", options: ["9% CGST + 9% SGST", "18% IGST", "18% SGST only", "No GST, because it's B2B"], answer: 1, explain: "Different states mean an inter-state supply, so IGST applies." },
      { q: "What document records the return?", options: ["Edit the original invoice", "A credit note referencing the original invoice, reversing IGST on ₹1,00,000", "A new sales invoice with negative amounts", "Nothing; returns are ignored"], answer: 1, explain: "Issued invoices are immutable. The credit note mirrors the original tax type, is reported in GSTR-1 and is e-invoiced if e-invoicing applies." },
      { q: "The returned goods (₹1,00,000) travel back to Pune. Is an e-way bill needed?", options: ["No, returns are exempt", "Yes, the movement of goods over ₹50,000 needs one", "Only if the customer asks", "Only for exports"], answer: 1, explain: "E-way bills are about moving goods, whatever the reason for the movement." }
    ]
  },
  {
    id: "br-sefaz", country: "BR", flow: "o2c", title: "The truck is waiting, SEFAZ is down",
    story: "A São Paulo distributor has a truck loaded for a customer in Minas Gerais. The NF-e has been submitted, but the state authority (SEFAZ) isn't responding.",
    questions: [
      { q: "What should the system do?", options: ["Let the truck leave and send the NF-e later", "Issue the NF-e in an official contingency mode", "Print a regular PDF invoice instead", "Cancel the order"], answer: 1, explain: "Goods can't move without an authorised NF-e. Contingency modes are part of the official specification, so build them in." },
      { q: "Which CFOP family fits this interstate sale?", options: ["5xxx", "6xxx", "7xxx", "1xxx"], answer: 1, explain: "6xxx = exit to another state (5xxx is within the state, 7xxx is abroad)." }
    ]
  },
  {
    id: "mx-instalments", country: "MX", flow: "o2c", title: "Paid in three instalments",
    story: "A Mexican company invoices MXN 300,000 + IVA for a project. The customer will pay in three monthly instalments.",
    questions: [
      { q: "Which payment method goes on the CFDI?", options: ["PUE (paid in one payment)", "PPD (paid in instalments or later)", "Cash", "Nothing; it's optional"], answer: 1, explain: "PPD is for invoices not fully paid at issuance." },
      { q: "What must be issued when each instalment arrives?", options: ["Nothing", "A payment complement CFDI (REP)", "A new invoice for each part", "A credit note"], answer: 1, explain: "Each payment received on a PPD invoice requires a payment complement." },
      { q: "When can the customer credit the IVA?", options: ["When the invoice is received", "As each instalment is actually paid", "At year end", "Never"], answer: 1, explain: "Mexican IVA is cash-based." }
    ]
  },
  {
    id: "eu-reverse", country: "DE", flow: "p2p", title: "Consulting from another EU country",
    story: "A German company buys consulting services from a French consultancy. Both are VAT-registered.",
    questions: [
      { q: "What should the French invoice show?", options: ["20% French VAT", "19% German VAT", "No VAT, with a reverse-charge mention", "Both VATs"], answer: 2, explain: "Cross-border B2B services: the place of supply is the customer's country, and the customer accounts for the VAT." },
      { q: "What does the German buyer do?", options: ["Nothing", "Self-assess 19% German VAT and deduct it in the same return", "Pay French VAT to France", "Ask for a refund"], answer: 1, explain: "Reverse charge: output and input VAT usually cancel out for a fully taxable business." },
      { q: "What should the seller verify before applying reverse charge?", options: ["The buyer's VAT number via VIES", "The buyer's credit score", "The buyer's website", "Nothing"], answer: 0, explain: "A valid VAT ID is evidence that the customer is a business." }
    ]
  },
  {
    id: "us-nexus", country: "US", flow: "o2c", title: "A SaaS startup grows into Texas",
    story: "A California SaaS company's sales to Texas customers just passed $500,000 this year. It has never collected Texas tax.",
    questions: [
      { q: "What must happen before collecting Texas tax?", options: ["Nothing; just add tax to invoices", "Register for a Texas sales tax permit", "Register for VAT", "Ask customers to self-assess"], answer: 1, explain: "Register first. Many states treat collecting without a permit as illegal." },
      { q: "Which address determines the rate for each Texas customer?", options: ["The seller's California office", "The customer's location (destination)", "The data centre", "The customer's bank"], answer: 1, explain: "Remote sales are destination-sourced." }
    ]
  },
  {
    id: "jp-unregistered", country: "JP", flow: "p2p", title: "An invoice from a small supplier",
    story: "A Tokyo company receives an invoice from a freelance designer who is not registered as a qualified invoice issuer.",
    questions: [
      { q: "Can the company claim the full consumption tax as input credit?", options: ["Yes, always", "No, only a transitional portion (50% from Oct 2026)", "Yes, if paid in cash", "Only for food"], answer: 1, explain: "Full credit needs a qualified invoice with a T-number. Transitional relief allows partial credit." }
    ]
  },
  {
    id: "pl-whitelist", country: "PL", flow: "p2p", title: "A new bank account",
    story: "A Polish supplier emails a new bank account for a PLN 40,000 invoice. The account isn't on the VAT white list.",
    questions: [
      { q: "What's the risk of paying anyway?", options: ["None", "Joint VAT liability and losing tax deductibility of the cost", "Only a bank fee", "The invoice becomes void"], answer: 1, explain: "Payments over PLN 15,000 to accounts not on the white list carry tax risks. It may also be fraud!" },
      { q: "What should the payment process do?", options: ["Check the white list automatically before every payment run", "Check once a year", "Rely on the supplier's email", "Pay in cash"], answer: 0, explain: "Automate the check against the official list via its API." }
    ]
  },
  {
    id: "in-branch", country: "IN", flow: "inv", title: "Stock moves to your own branch",
    story: "A company moves stock worth ₹5,00,000 from its Delhi warehouse to its own branch in Haryana. Each location has its own GSTIN.",
    questions: [
      { q: "Is GST payable on this internal transfer?", options: ["No, it's the same company", "Yes, IGST: different GSTINs are distinct persons", "Only CGST", "Only if the goods are later sold"], answer: 1, explain: "Each state registration is a distinct person for GST." },
      { q: "Which documents are needed?", options: ["Delivery challan only", "Tax invoice + e-way bill", "Nothing", "Export declaration"], answer: 1, explain: "A taxable supply needs a tax invoice, and moving goods over ₹50,000 needs an e-way bill." }
    ]
  }
];

/* ======================================================================
 * Phase 1 additions: Hire to retire, Retail & POS fiscalization,
 * Acquire to retire (fixed assets), Treasury & banking
 * ====================================================================== */
window.FLOWS.push(
  {
    id: "h2r", name: "Hire to retire", icon: "👥", color: "#db2777",
    summary: "People: hiring, payroll and leaving. Often the biggest localization effort of all, because every country has its own payroll taxes, social security and filings.",
    steps: [
      { id: "hire", name: "Hire & onboard", icon: "🤝",
        what: "A new employee joins: contract, personal data, tax and social security registration.",
        tax: ["Collect the employee's tax ID / social security number", "Tax withholding declarations or forms (e.g. allowances, chosen tax regime)", "Right-to-work and identity checks", "Register the employee with tax and social security authorities, sometimes before the first day"],
        data: ["Tax ID, social security number", "Tax status / code / regime", "Bank account", "Contract type, working hours, location"],
        docs: ["Employment contract", "Tax withholding form", "New-hire registration"] },
      { id: "time", name: "Time & absence", icon: "🗓️",
        what: "Working time, overtime, holidays, sickness and parental leave are recorded.",
        tax: ["Statutory minimum leave and public holidays differ by country and region", "Overtime premiums and night/weekend rules", "Statutory sick and parental pay, often partly reimbursed by the state"],
        data: ["Work schedules and calendars per region", "Absence types"],
        docs: ["Timesheets", "Leave records"] },
      { id: "payroll", name: "Payroll calculation", icon: "🧮",
        what: "Gross pay is turned into net pay: the gross-to-net calculation.",
        tax: ["Income tax withholding using national (and sometimes state or local) tables", "Employee and employer social security contributions, often with ceilings", "Statutory extras such as a 13th-month salary, bonuses and allowances", "Taxable benefits in kind (company car, meals, housing)", "Tax years that don't follow the calendar year (e.g. UK, India, Australia)"],
        data: ["Pay elements and their tax/social security treatment", "Effective-dated rates, thresholds and ceilings"],
        docs: ["Payroll register"] },
      { id: "pay", name: "Payslip & payment", icon: "💳",
        what: "Employees are paid and receive a payslip.",
        tax: ["Mandatory payslip contents (and sometimes a fiscal document per payment)", "Salary payment through approved channels in some countries (wage protection systems)", "Pay deadlines"],
        data: ["Bank details", "Payslip template per country/language"],
        docs: ["Payslip", "Salary bank file"] },
      { id: "report", name: "Statutory reporting & payments", icon: "📤",
        what: "Withheld taxes and contributions are paid, and the authorities receive the data.",
        tax: ["Real-time or monthly payroll filings to tax and social security authorities", "Payment deadlines for withheld tax and contributions", "Year-end certificates to employees and annual reconciliations"],
        data: ["Filing calendar", "Employee-level payroll results"],
        docs: ["Payroll tax returns", "Year-end employee certificates"] },
      { id: "exit", name: "Exit & retirement", icon: "🚪",
        what: "An employee leaves or retires.",
        tax: ["Final settlement: unused leave, notice pay, severance or end-of-service benefits", "Deregistration from social security", "Leaver certificates for the next employer", "Pension contributions and payouts"],
        data: ["Termination date and reason", "Service length (drives severance)"],
        docs: ["Final payslip", "Leaver certificate"] }
    ]
  },
  {
    id: "pos", name: "Retail & POS fiscalization", icon: "🏪", color: "#0891b2",
    summary: "Selling to consumers at the till or online. Many countries require certified cash registers or software that sign and report every receipt.",
    steps: [
      { id: "setup", name: "Register & certify devices", icon: "🔐",
        what: "Cash registers or POS software are set up for use.",
        tax: ["Use certified devices or software where fiscalization applies", "Register each register / POS with the tax authority", "Install security modules or certificates that sign transactions"],
        data: ["Device serial numbers", "Store / location registration"],
        docs: ["Device registration", "Certification documents"] },
      { id: "sale", name: "Sale & receipt", icon: "🧾",
        what: "The customer pays and gets a receipt.",
        tax: ["Tax-inclusive prices and correct VAT per item", "Mandatory receipt contents, often including a QR code or signature", "Receipts must be issued even if the customer doesn't ask (in many countries)", "Customer may request a full tax invoice instead of a simple receipt"],
        data: ["Item tax categories", "Price lists including tax"],
        docs: ["Fiscal receipt", "Simplified invoice"] },
      { id: "sign", name: "Sign & report", icon: "📡",
        what: "The transaction is secured and sent to the authority.",
        tax: ["Each transaction is signed (security device or digital signature) or hash-chained", "Real-time reporting per receipt, or periodic transmission of totals", "Offline mode with later upload when the connection fails"],
        data: ["Signature / hash chain", "Transmission status"],
        docs: ["Signed transaction log"] },
      { id: "close", name: "Daily close (Z-report)", icon: "📅",
        what: "The register is closed at the end of the day.",
        tax: ["Z-report with totals per VAT rate, which can't be reset or edited", "Daily totals sent to the authority in some countries", "Cash differences documented"],
        data: ["Totals per tax rate and payment method"],
        docs: ["Z-report / daily closing report"] },
      { id: "returns", name: "Returns, voids & corrections", icon: "↩️",
        what: "Items are returned or a transaction is cancelled.",
        tax: ["Voids and returns are recorded as new signed transactions, never deleted", "A refund receipt references the original receipt"],
        data: ["Link to the original receipt"],
        docs: ["Refund / void receipt"] },
      { id: "audit", name: "Audit export", icon: "🔍",
        what: "Auditors request the POS data.",
        tax: ["Standardised export formats for POS data", "Complete, unchangeable journals kept for the retention period"],
        data: ["Full transaction journal"],
        docs: ["POS audit export"] }
    ]
  },
  {
    id: "a2r", name: "Acquire to retire (fixed assets)", icon: "🏗️", color: "#65a30d",
    summary: "Long-lived assets such as machines, vehicles, IT equipment and buildings. Tax rules for depreciation and VAT can follow an asset for years.",
    steps: [
      { id: "acquire", name: "Acquire & capitalise", icon: "🛠️",
        what: "An asset is bought (or built) and put on the asset register.",
        tax: ["Input VAT on capital goods, sometimes with special recovery rules", "Capitalisation thresholds: low-value items may be expensed immediately", "Imported assets: customs duties and import VAT"],
        data: ["Asset class, cost, acquisition date", "Tax asset class / depreciation category"],
        docs: ["Purchase invoice", "Asset register entry"] },
      { id: "depreciate", name: "Depreciation", icon: "📉",
        what: "The cost is spread over the asset's useful life.",
        tax: ["Tax depreciation rules differ from accounting (book) depreciation", "Statutory rates, methods (straight-line, declining balance) and accelerated or immediate expensing", "Keep parallel depreciation books: local accounting, tax and group reporting"],
        data: ["Useful life and method per book", "Statutory depreciation tables"],
        docs: ["Depreciation schedule"] },
      { id: "adjust", name: "Adjustments over time", icon: "⏳",
        what: "Use of the asset changes during its life.",
        tax: ["VAT on capital goods is adjusted if taxable use changes during an adjustment period (often 5–10 years, up to 20 for buildings)", "Some countries spread input tax credits on assets over months", "Impairments and revaluations treated differently for tax"],
        data: ["Taxable vs exempt use percentage per year"],
        docs: ["VAT adjustment calculations"] },
      { id: "transfer", name: "Transfer & revaluation", icon: "🔁",
        what: "Assets move between sites, companies or countries.",
        tax: ["Transfers between tax registrations or legal entities can be taxable supplies", "Cross-border moves of assets may need customs documents"],
        data: ["Source and target entity / registration"],
        docs: ["Transfer document / invoice"] },
      { id: "dispose", name: "Disposal", icon: "🗑️",
        what: "The asset is sold, scrapped or written off.",
        tax: ["Selling an asset is usually a taxable supply (charge VAT/GST)", "Gain or loss on disposal for tax purposes (tax value ≠ book value)", "Early disposal can trigger repayment of input tax claimed"],
        data: ["Tax written-down value", "Disposal proceeds"],
        docs: ["Sales invoice", "Scrapping certificate"] },
      { id: "register", name: "Registers & reporting", icon: "📋",
        what: "Asset information is reported and kept.",
        tax: ["Fixed asset registers required by law in many countries", "Annual property / asset tax declarations in some countries", "Tax depreciation schedules attached to income tax returns"],
        data: ["Complete asset history"],
        docs: ["Fixed asset register", "Asset tax declarations"] }
    ]
  },
  {
    id: "treasury", name: "Treasury & banking", icon: "🏦", color: "#ea580c",
    summary: "Money in and out: bank accounts, payment files, statements and exchange rates. Banking formats and rules are highly local.",
    steps: [
      { id: "accounts", name: "Bank accounts & master data", icon: "🏛️",
        what: "Company, supplier and employee bank accounts are set up.",
        tax: ["Local account formats: IBAN, routing / sort / BSB / IFSC / CLABE codes", "Verify payee accounts (confirmation-of-payee services, official lists)", "Sanctions screening of counterparties"],
        data: ["Account number format per country", "Bank identifiers (BIC/SWIFT, local codes)"],
        docs: ["Bank master data"] },
      { id: "payments", name: "Payments out", icon: "📤",
        what: "Suppliers, employees and authorities are paid.",
        tax: ["National payment file formats and schemes (many moving to ISO 20022)", "Withholding tax deducted before paying", "Split-payment schemes route VAT to special accounts", "Forms and approvals for payments abroad in some countries"],
        data: ["Payment method per country", "Withholding rules", "Cut-off times and bank holidays"],
        docs: ["Payment file", "Remittance advice"] },
      { id: "collections", name: "Collections & statements", icon: "📥",
        what: "Customer payments arrive and bank statements are imported.",
        tax: ["Bank statement formats (e.g. camt.053, MT940, national formats)", "Local collection instruments: direct debit, payment slips, instant payment codes", "Matching payments to invoices; some countries need a document when payment is received"],
        data: ["Statement format per bank", "Remittance references"],
        docs: ["Bank statement", "Payment receipt"] },
      { id: "fx", name: "FX & revaluation", icon: "💱",
        what: "Foreign-currency amounts are converted and revalued.",
        tax: ["VAT on foreign-currency invoices must be converted at prescribed rates (central bank or tax authority rates)", "Month-end revaluation; realised vs unrealised FX gains for tax", "Exchange controls in some countries"],
        data: ["Official exchange-rate source and date rule"],
        docs: ["Revaluation journal"] },
      { id: "reporting", name: "Cash & regulatory reporting", icon: "📊",
        what: "Cash positions are tracked and cross-border flows reported.",
        tax: ["Central bank reporting of cross-border payments in some countries", "Transaction taxes on financial or FX operations", "Bank reconciliation as part of the period close"],
        data: ["Cross-border payment purpose codes"],
        docs: ["Bank reconciliation", "Regulatory payment reports"] }
    ]
  }
);

/* Country notes for the Phase 1 flows (merged into FLOW_NOTES) */
(function (extra) {
  Object.entries(extra).forEach(([cc, flows]) => { window.FLOW_NOTES[cc] = Object.assign(window.FLOW_NOTES[cc] || {}, flows); });
})({
  GB: {
    h2r: {
      hire: ["New starters give a P45 from their previous employer or complete a starter checklist; this sets the tax code", "Right-to-work checks before employment starts"],
      payroll: ["PAYE income tax via tax codes plus employee and employer National Insurance; tax year runs 6 April – 5 April", "Workplace pension auto-enrolment for eligible staff"],
      report: ["Real Time Information: a Full Payment Submission (FPS) to HMRC on or before each payday"],
      exit: ["Leavers receive a P45; employees get a P60 after each tax year"]
    },
    treasury: { payments: ["Bacs (3-day cycle), Faster Payments and CHAPS", "Confirmation of Payee checks the account name before paying"] }
  },
  US: {
    h2r: {
      hire: ["Form W-4 (federal withholding) and Form I-9 (employment eligibility); many states have their own withholding forms"],
      payroll: ["Federal, state and sometimes local income tax withholding", "FICA: Social Security 6.2% (up to a wage base) + Medicare 1.45%, matched by the employer"],
      report: ["Form 941 quarterly; Form W-2 to employees and the SSA by 31 January; state unemployment (SUI) filings"]
    },
    pos: { sale: ["No fiscalization devices, but the sales tax rate depends on the store's (or delivery) jurisdiction, including sales tax holidays"] },
    a2r: {
      depreciate: ["MACRS tax depreciation; Section 179 expensing and bonus depreciation allow immediate write-offs"],
      register: ["Many states levy property tax on business personal property (annual declarations)"]
    },
    treasury: {
      payments: ["ACH (NACHA file format), Fedwire; cheques are still common", "Sanctions (OFAC) screening of payees"],
      accounts: ["ABA routing number + account number (no IBAN)"]
    }
  },
  IN: {
    h2r: {
      hire: ["PAN is required for tax deduction; employee chooses the old or new income tax regime"],
      payroll: ["TDS on salary; Employees' Provident Fund (12% employee + employer), ESI for lower wage levels, state professional tax", "The four Labour Codes (in force since Nov 2025) change wage definitions that drive PF and gratuity"],
      report: ["Quarterly TDS return (Form 24Q) and annual Form 16 certificate to employees", "Monthly PF and ESI filings"],
      exit: ["Gratuity after the qualifying service period; full and final settlement"]
    },
    pos: { sale: ["B2C invoices from large businesses (turnover > ₹500 crore) must carry a dynamic QR code; B2C is outside IRN e-invoicing"] },
    a2r: {
      acquire: ["Input tax credit on capital goods is allowed in full (unless blocked, e.g. some motor vehicles)"],
      depreciate: ["Income-tax depreciation uses blocks of assets on written-down value; book depreciation follows Companies Act useful lives"],
      dispose: ["Selling an asset on which credit was taken: pay the higher of GST on the sale value or the credit taken reduced by 5 percentage points per quarter of use"]
    },
    treasury: {
      accounts: ["IFSC code identifies the bank branch"],
      payments: ["NEFT, RTGS, IMPS and UPI", "TDS withheld from payments must be deposited by the 7th of the following month", "Payments abroad: Form 15CA / 15CB and withholding under the tax treaty"]
    }
  },
  AU: {
    h2r: {
      payroll: ["PAYG withholding and the superannuation guarantee (12% of ordinary earnings)"],
      report: ["Single Touch Payroll Phase 2: payroll data sent to the ATO with every pay run", "Payday Super (from July 2026): super contributions paid within days of each payday"]
    },
    treasury: { accounts: ["BSB number + account number"], payments: ["BECS direct entry (ABA files) and the New Payments Platform (NPP / PayTo)"] }
  },
  NO: { h2r: { report: ["A-melding: monthly report of income, tax withheld, employer contributions and employment details"] } },
  DE: {
    h2r: {
      hire: ["Retrieve the employee's tax class and data electronically (ELStAM); register with social insurance"],
      report: ["Monthly wage tax return (Lohnsteuer-Anmeldung) and electronic social insurance notifications"]
    },
    pos: {
      setup: ["Cash registers need a certified technical security device (TSE) and must be registered with the tax office"],
      sale: ["Receipt obligation (Belegausgabepflicht): a receipt must be offered for every sale"],
      sign: ["The TSE signs every transaction (KassenSichV)"],
      audit: ["DSFinV-K standard export for tax audits"]
    },
    a2r: {
      acquire: ["Low-value assets up to €800 net can be expensed immediately; €250–1,000 items can be pooled over 5 years"],
      adjust: ["Input VAT adjustment period: 5 years (10 years for real estate)"]
    },
    treasury: { payments: ["SEPA credit transfers and direct debits (ISO 20022 pain.001 / pain.008); euro instant payments with Verification of Payee"] }
  },
  FR: {
    h2r: { report: ["DSN (déclaration sociale nominative): monthly payroll and social data filing", "Income tax withheld at source (prélèvement à la source) since 2019"] },
    pos: { setup: ["POS software must meet anti-fraud requirements (NF525 or equivalent certification)"], close: ["Inalterable daily, monthly and annual closures"] },
    a2r: { depreciate: ["Excess tax depreciation is recorded in the accounts (amortissements dérogatoires)"], adjust: ["VAT regularisation over 5 years (20 years for buildings)"] },
    treasury: { payments: ["SEPA payments; euro instant payments with Verification of Payee"] }
  },
  BR: {
    h2r: {
      hire: ["Hiring events reported through eSocial before the employee starts"],
      payroll: ["INSS social security, FGTS deposit (8%), IRRF income tax withholding", "13th salary paid in two instalments; vacation pay plus a one-third bonus"],
      report: ["eSocial events for payroll; DCTFWeb for contributions"]
    },
    pos: { sale: ["Consumer sales use the NFC-e (model 65), authorised by SEFAZ, with a QR code on the receipt"] },
    a2r: { acquire: ["ICMS credit on fixed assets is taken over 48 months (CIAP control)"], adjust: ["The tax reform allows immediate CBS/IBS credits on assets"] },
    treasury: { payments: ["Pix (instant), boletos, TED; CNAB 240/400 bank file formats"], fx: ["IOF tax on foreign exchange and credit operations"] }
  },
  MX: {
    h2r: {
      payroll: ["ISR withholding, IMSS social security, INFONAVIT housing; aguinaldo (year-end bonus of at least 15 days' pay) and PTU profit sharing"],
      pay: ["A payroll CFDI (CFDI de nómina) must be stamped for every salary payment"]
    },
    pos: { sale: ["Sales to the general public can be grouped into a 'global' CFDI using the generic RFC XAXX010101000; customers can request their own CFDI"] },
    a2r: { depreciate: ["Maximum tax depreciation rates are set by law per asset type, with inflation adjustment"] },
    treasury: { accounts: ["CLABE: 18-digit interbank account number"], payments: ["SPEI interbank transfers"], fx: ["Foreign-currency CFDIs use the exchange rate published by Banxico in the official gazette (DOF)"] }
  },
  SA: {
    h2r: { payroll: ["GOSI social insurance contributions"], pay: ["Wage Protection System: salaries paid through approved banking channels and reported"], exit: ["End-of-service benefit based on years of service"] },
    pos: { sign: ["Simplified (B2C) invoices are reported to FATOORA within 24 hours, with a QR code on each receipt"] }
  },
  AE: { h2r: { pay: ["Wage Protection System (WPS): salaries paid via approved agents"], exit: ["End-of-service gratuity under the Labour Law"] } },
  JP: {
    h2r: { payroll: ["Income tax withholding with year-end adjustment (nenmatsu chōsei); resident tax collected through payroll"] },
    a2r: { register: ["Annual depreciable asset tax declaration to municipalities (by 31 January)"] },
    treasury: { payments: ["Zengin domestic transfer format"] }
  },
  CN: { h2r: { payroll: ["Cumulative individual income tax withholding; social insurance and housing fund rates vary by city"] }, treasury: { fx: ["CNY is subject to exchange controls; cross-border payments need supporting documents"] } },
  IT: { h2r: { report: ["Monthly UniEmens social security reporting; annual CU certificate to employees"], exit: ["TFR severance accrued every year"] }, pos: { sign: ["Telematic cash registers (RT) send daily totals to the Revenue Agency"] } },
  ES: { h2r: { report: ["Social security via the RED/SILTRA system; withholding returns Modelo 111 (periodic) and 190 (annual)"] }, pos: { sign: ["VeriFactu billing records also apply to POS software (from 2027); TicketBAI in the Basque Country"] } },
  PL: {
    pos: { sign: ["Online cash registers send data to the central repository (CRK)"] },
    a2r: { acquire: ["Low-value assets up to PLN 10,000 can be expensed immediately"], depreciate: ["Tax depreciation rates come from the statutory list based on the fixed-asset classification (KŚT)"] },
    treasury: { payments: ["Split payment (MPP) routes VAT to a separate VAT account", "Check the VAT white list before paying"], fx: ["VAT on foreign-currency invoices uses the NBP average rate from the last working day before the tax point"] }
  },
  SK: { pos: { sign: ["eKasa: every receipt registered online in real time, with an offline fallback"] } },
  PT: { pos: { sale: ["Receipts from certified software carry the ATCUD code and QR code"] } },
  HU: { pos: { sign: ["Online cash registers transmit data to NAV"] } },
  TR: { pos: { setup: ["New-generation cash registers (Yeni Nesil ÖKC) connected to the Revenue Administration"] } },
  PK: { pos: { sign: ["Tier-1 retailers' POS systems are integrated with FBR in real time; receipts carry an FBR invoice number and QR code"] } },
  CA: { treasury: { accounts: ["Transit + institution + account numbers"], payments: ["Payments Canada systems (Lynx, ACH with CPA-005 files)"] } }
});

window.SCENARIOS.push(
  {
    id: "gb-starter", country: "GB", flow: "h2r", title: "A new starter with no P45",
    story: "A new employee joins a UK company mid-year but has lost the P45 from their previous job.",
    questions: [
      { q: "How does payroll get the right tax information?", options: ["Guess the tax code", "The employee completes a starter checklist", "Wait until the P45 is found before paying", "No tax is deducted"], answer: 1, explain: "The starter checklist lets payroll assign a tax code until HMRC sends an updated one." },
      { q: "When must the payroll data reach HMRC?", options: ["At year end", "On or before each payday (Full Payment Submission)", "Quarterly", "Only when asked"], answer: 1, explain: "Under Real Time Information, the FPS is due on or before the payment date." }
    ]
  },
  {
    id: "mx-payroll", country: "MX", flow: "h2r", title: "Paying salaries in Mexico",
    story: "A company pays its 50 employees in Mexico every two weeks.",
    questions: [
      { q: "What fiscal document is needed for each salary payment?", options: ["None", "A payroll CFDI (CFDI de nómina) for each employee's payment", "One CFDI per year", "A sales invoice"], answer: 1, explain: "Every payroll payment must be documented with a stamped payroll CFDI." },
      { q: "Which year-end payment is mandatory?", options: ["13th salary of one month", "Aguinaldo of at least 15 days' pay", "None", "Holiday bonus of 50%"], answer: 1, explain: "The aguinaldo is due by 20 December." }
    ]
  },
  {
    id: "de-bakery", country: "DE", flow: "pos", title: "A bakery's new cash register",
    story: "A German bakery chain installs new cash registers in its shops.",
    questions: [
      { q: "What must each register have?", options: ["Nothing special", "A certified technical security device (TSE) that signs every transaction", "A printer only", "A connection to the customer's bank"], answer: 1, explain: "KassenSichV requires a TSE, and the registers must be reported to the tax office." },
      { q: "A customer buys a pretzel and says they don't need a receipt. What happens?", options: ["No receipt is created", "The receipt must still be offered/produced (electronically or on paper)", "The sale is not recorded", "The cashier deletes the transaction"], answer: 1, explain: "The receipt obligation applies to every sale. The transaction is always recorded and signed." }
    ]
  },
  {
    id: "mx-global", country: "MX", flow: "pos", title: "Hundreds of anonymous sales a day",
    story: "A Mexican convenience store makes hundreds of small cash sales a day to customers who don't ask for an invoice.",
    questions: [
      { q: "How are these sales documented?", options: ["They aren't", "In a global CFDI to the generic RFC XAXX010101000", "One sales invoice per month on paper", "Only in the cash book"], answer: 1, explain: "Sales to the general public are grouped into a global CFDI; customers can still ask for their own CFDI." }
    ]
  },
  {
    id: "in-asset-sale", country: "IN", flow: "a2r", title: "Selling a machine after two years",
    story: "An Indian manufacturer bought a machine for ₹10,00,000 + 18% GST and claimed ₹1,80,000 input tax credit. After exactly 2 years (8 quarters) it sells the machine for ₹3,00,000.",
    questions: [
      { q: "How is the GST on the sale determined?", options: ["Always 18% of ₹3,00,000", "The higher of GST on the sale value or the credit reduced by 5 percentage points per quarter", "No GST on used assets", "Repay the full ₹1,80,000"], answer: 1, explain: "Credit after 8 quarters: ₹1,80,000 × (100% − 40%) = ₹1,08,000. GST on the sale: ₹54,000. The higher amount, ₹1,08,000, is payable." }
    ]
  },
  {
    id: "de-laptop", country: "DE", flow: "a2r", title: "A €700 laptop",
    story: "A German company buys a laptop for €700 net.",
    questions: [
      { q: "How can it be treated for tax?", options: ["Must be depreciated over 3 years", "Can be expensed immediately as a low-value asset (up to €800 net)", "Not deductible", "Depreciated over 10 years"], answer: 1, explain: "Low-value assets up to €800 net can be written off in the year of purchase." }
    ]
  },
  {
    id: "pl-fx", country: "PL", flow: "treasury", title: "An invoice in euros",
    story: "A Polish company issues an invoice in EUR for goods delivered on Thursday 10 December.",
    questions: [
      { q: "Which exchange rate converts the VAT into PLN?", options: ["The rate on the payment date", "The NBP average rate from the last working day before the tax point (Wednesday 9 December)", "Any commercial bank rate", "The rate at year end"], answer: 1, explain: "Polish VAT uses the NBP average rate from the working day before the tax point." }
    ]
  },
  {
    id: "in-foreign-pay", country: "IN", flow: "treasury", title: "Paying a foreign consultant",
    story: "An Indian company pays a US consulting firm for services delivered remotely.",
    questions: [
      { q: "What must be checked before the payment?", options: ["Nothing; it's a foreign company", "Withholding tax under Indian law and the tax treaty, plus Form 15CA/15CB for the remittance", "Only the exchange rate", "GST registration of the US firm"], answer: 1, explain: "Payments abroad need withholding analysis and the remittance forms. The Indian company also pays GST on the imported services under reverse charge." }
    ]
  }
);
