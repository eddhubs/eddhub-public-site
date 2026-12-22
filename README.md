# EDD Hub public website

[eddhub.co.uk](https://eddhub.co.uk/) runs on the Cloudflare Worker `eddhub-public-site`. This repository contains the Astro marketing site, calculator, website enquiry endpoint and Ask EDD. The operational Driver, Takeaway and Admin products live separately.

## Develop and test

Use Node 24, npm and installed Chrome. The tests use native Node TypeScript loading and SQLite. Run these commands from the repository root.

```sh
npm ci
npm test
npm run check
npm run build
npm run check:worker
npm run check:site
```

- `npm run dev` starts Astro. The postbuild step in `npm run build` writes the chat bindings to the generated Worker configuration. It makes no remote changes.
- `npm run review` after a build starts a loopback website at http://127.0.0.1:4329/ and a local reviewer view at http://127.0.0.1:4330/. These share only the local SQLite file in the ignored .wrangler folder. Use fictional questions. Enquiry submission is disabled.
- `npm run check:worker` exercises the compiled Worker using temporary local D1 and blocked external requests. `npm run check:site` runs Chrome with its own local servers on 4339 and 4340, with results under .wrangler/review.

The predev and prebuild scripts copy the browser reader and its notices into the generated public/reader directory. Use fictional slips for testing. Try both the sample and a separate fictional photo after changing recognition or price rules.

## Production

See [Make more. Keep more.](docs/WEBSITE_MOTTO_2026_12_22.md) for the local website review and [Snap and Send](docs/WEBSITE_SNAP_AND_SEND_2026_12_19.md) for the takeaway flow and calculator assumptions. [The original city invitation](docs/WEBSITE_CITY_INTEREST_2026_12_19.md) documents an earlier campaign. Any withdrawn promotions in that record remain inactive. See [Contact and sticky navigation](docs/WEBSITE_CONTACT_2026_12_19.md) for the four general enquiry topics. See [the practice screens](docs/WEBSITE_PRACTICE_RELEASE_2026_12_15.md) for the scanner and app references. [The initial release record](docs/WEBSITE_RELEASE_2026_12_15.md) covers the private inbox, rate limits and rollback restrictions.

The contact forms use `/api/website-enquiry` and the existing Supabase `website_enquiries` table. Keep `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and `EDD_REVIEW_TOKEN` in encrypted Worker secrets. Keep these values out of the repository, browser bundles, screenshots and logs. Never add a PUBLIC_ prefix. The separate chat database is only for the website.

## Maintaining the site

See [edition 2.2](docs/WEBSITE_LEGAL_2026_12_16.md) for the current website terms, privacy changes and release checks. [The earlier weekly billing release](docs/WEBSITE_BACS_PRICING_2026_12_15.md) explains the calculator assumptions.

Update charges in `src/data/pricing.ts`. Check the calculator, example text, FAQs, relevant terms and EDD answers together. Keep bidding and payment eligibility aligned with current terms.

For legal updates, preserve the approved wording, dates, HTML, edition downloads and supplements. Check the links from /legal/, account deletion, cookie controls and the chat disclosure. Run the checks above and review the built pages before publishing.
