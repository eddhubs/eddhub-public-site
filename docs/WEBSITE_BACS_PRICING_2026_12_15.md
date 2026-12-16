# Weekly delivery pricing and collection

This website candidate builds on `codex/edd-fair-deal` at `cdd036fcfb42c24ab85e867c2309f78431452744`. That branch contains the December practice screens and public site. The July `main` branch predates those releases. The public site does not create Stripe mandates, grant card authority, collect charges or change anyone’s agreement.

## Pricing and payment copy

The pricing page, calculator, driver and takeaway pages, practice text, FAQs and Ask EDD explain the same new agreement. A takeaway pays 2% on the credited weekly delivery subtotal before VAT, including driver pay, qualifying run fees and chargeable cancellations or returns. The monthly subscription is excluded. Earlier weeks and issued invoices keep their original prices. The fee starts with the first full billing week after separate agreement.

Bacs is the default after setup. A separately authorised card can be used if no mandate is active when collection starts. After a Direct Debit fails for insufficient funds, a single backup attempt requires confirmation that the original payment has been cancelled. Other failures need review. Eligible Friday payouts carry no driver processing fee. Bank arrival can be later.

## Calculator assumptions

Each order is one single-drop run. For the monthly comparison, customer delivery charges cover base driver pay. Driver pay is still included in the service fee base. Each of four example billing weeks contains a whole number of runs, split as evenly as possible. The estimate rounds the service fee once per week to the nearest penny with half a penny rounded up. Different billing dates, credits, bundled runs and VAT can affect actual invoices.

- At 100 runs, £5 base pay, £25 food value and 15% extra commission, the comparison amount is £375. The subscribed estimate is £187.99 including £13 of service fees and a £24.99 subscription. The no-plan estimate is £265 including £15 of service fees.
- Adding £1 to each driver offer costs the takeaway £102 for 100 runs. Drivers receive an additional £100. The £2 difference is the service fee on the increased pay. EDD Hub does not fund this extra offer.
- Separately, a £1 lower qualifying run charge reduces the service fee by 2p. At 25 qualifying runs, £25.50 covers the monthly subscription for that example.
- The fourth calculator figure is base driver pay. The website stores it in this browser only if the visitor has opted in to saving calculator figures. Previously saved figures remain readable.

## Document controls and release

Use the same edition JSON and matching standalone HTML and PDFs as the app. This change replaces per-paragraph text substitutions with direct rendering from the edition. The website retains extra notices for its own practice tools, chat and cookie settings. Previous edition 2.0, its updates and earlier archives remain available. If revising the app documents before release, copy the revised canonical edition to `src/data/legal-edition.json` and `public/legal-editions/2.1/` together.

Before publishing, compare the effective terms, billing controls and independent authorisations with the actual app rollout. Check the production branch and current Cloudflare Worker bindings against the December release notes. Preserve the chat D1 database, rate limiter and encrypted secrets. No database changes are needed for this website update.

## Local checks

Run `npm ci`, `npm test`, `npm run check`, `npm run build`, `npm run check:worker` and `npm run check:site`. To use an installed Chromium executable, set `EDD_BROWSER_PATH` to its absolute path. The tests use synthetic data. No live Stripe, payment, customer enquiry or production chat is required.
