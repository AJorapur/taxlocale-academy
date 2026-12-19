# TaxLocale Academy

An interactive learning app about **taxation, e-invoicing and legal mandates across countries**, written for people building localized software.

## Run it
No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8765   # then open http://localhost:8765
```

## Features
- **Learn**: 9 lessons (VAT/GST/sales tax, rates & place of supply, invoices, e-invoicing/CTC & Peppol, digital reporting, rounding, locale formats, privacy & retention, architecture), each with a mini quiz
- **Countries**: 30 markets with tax rates, tax IDs, e-invoicing model and milestones, invoice/reporting rules, live `Intl` formats, a dev checklist and official sources
- **India deep dive**: HSN/SAC codes (structure, decoder, digit rules, example rates) and state-to-state GST (CGST/SGST/UTGST/IGST rules, place of supply, ITC order, e-way bill, state codes, split calculator)
- **US deep dive**: economic nexus checker, rate stacking, sourcing, product taxability, use tax
- **Canada deep dive**: GST/HST/PST/QST by province, recoverability calculator, place of supply
- **Brazil deep dive**: ICMS/PIS/COFINS/ISS, por dentro vs por fora, NCM/CFOP/CST, CBS/IBS transition simulator 2026–2033
- **Business flows**: order to cash, procure to pay, inventory & logistics, record to report, hire to retire (payroll), retail & POS fiscalization, acquire to retire (fixed assets), treasury & banking, intercompany, subscriptions & digital services, plan to produce, employee expenses, corporate income tax, with tax touchpoints per step, country specifics, 26 scenario exercises and 13 lessons
- **Compare**: side-by-side table for up to 5 countries
- **Mandate timeline**: upcoming e-invoicing milestones, positioned against today's date
- **Dev labs**: rounding lab (per-line vs per-invoice, rounding modes, tax-inclusive), format lab, tax ID checker (regex + ABN/CNPJ checksums)
- **Quiz**: concept, country and mixed modes
- **Learning cards**: 71 flip cards in 5 categories, "I know this / still learning" tracking, study mode and list view
- Progress, checklists and theme are saved in `localStorage`

## Structure
```
index.html
css/styles.css
js/data/countries.js   ← country knowledge base (add countries here)
js/data/lessons.js     ← lessons, quiz questions, glossary
js/deepdives/*.js      ← country deep dives (India, US, Canada, Brazil)
js/app.js              ← router, pages, labs, quiz
```

## Adding a country
Copy an entry in `js/data/countries.js`, fill in its fields, and (optionally) add a tax ID rule to `TAXID_RULES` in `js/app.js`. Quiz questions are generated from the data automatically. For extra country tabs, register them on `window.DEEP_DIVES.<CODE>` (see `js/deepdives/india.js`).

> ⚠️ Educational content, current as of late 2026. Tax rates and mandate dates change often. Verify with official sources before implementing.

## Install on your phone (offline PWA)
The app is a Progressive Web App: `manifest.webmanifest` + `sw.js` cache every file so it works offline after the first visit.

1. Host the folder on any **HTTPS** static host (GitHub Pages, Netlify, Cloudflare Pages…). Service workers need HTTPS, except on `localhost`.
2. Open the URL on your phone:
   - **iPhone (Safari):** Share → *Add to Home Screen*
   - **Android (Chrome):** ⋮ menu → *Install app* / *Add to Home screen*
3. Launch it from the home screen. It opens full-screen and works offline.

Online, the app always loads the latest files; the cache is only used offline. Bump `VERSION` in `sw.js` when you add or remove files.
