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
