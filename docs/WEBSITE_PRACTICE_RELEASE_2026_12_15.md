# EDD Hub website update · 15 December 2026

Windows owns `codex/edd-fair-deal` in `eddhubs/eddhub-public-site`. This update builds on `27f0b4da060acaf4eaa2887a67a9922b4e8a0cb3`. It covers the public site and Ask EDD. All practice inputs are fictional. This release leaves the Driver, Takeaway, Admin and registration apps, their data, payment settings and shared Testing untouched.

## What changed

- Navigation now uses Takeaways and Drivers. Public login links and repeated section labels were removed. The £50 Perth offer links to its conditions. The new illustrations show EDD scanning a slip, checking an offer on a parked scooter and handing over an order. The owner selected the earlier scooter artwork.
- The homepage and How it works use two steps per role. The dedicated pages share the same components. Takeaways scan, then check and send. Drivers can try acceptance, declining, preset or custom bids, pickup times, losing the run, confirmation and expiry. No example posts a delivery or changes a real quote.
- The calculator compares the extra commission charged for a delivered order with both EDD plans, first at base pay and then with an extra £1. The 15% input is an editable example. The example assumes one order per run and the customer delivery charge covering base driver pay.
- The checkbox controls only the optional storage currently used, which is remembered calculator inputs. Essential storage records the choice for up to 180 days. Rejecting or unticking removes saved figures. Cookie settings in the footer opens the same panel in place. No optional storage permission is inferred when browser storage fails.
- Ask EDD answers only company questions. Unsupported questions can open enquiries. The private review workflow and the separate website database continue as described in [the initial release record](WEBSITE_RELEASE_2026_12_15.md).

## App reference and maintenance

The screen reference is `eddhubs/edd-hub-pwa` at `fcd2aa3250e19a249321bafb2c5b74f2eb1b0031` on `codex/iphone-next-20261213`. The review used isolated, locally rendered Driver Next and Takeaway Next screens with mocked services. The website uses compact HTML controls with the same labels and key behaviours. Availability of individual app features can depend on build and account.

The following two files match the app source byte for byte. When updating them, compare the associated app screens, check the existing tests and rerun the browser exercise.

| App file | Public copy |
| --- | --- |
| `src/features/takeaway/order-slip-details.ts` | `src/lib/app/order-slip-details.ts` |
| `src/features/counter-offers/pay-rules.ts` | `src/lib/app/pay-rules.ts` |

The app’s protected Document reading service uses sign-in and a separate privacy choice. The public practice uses local Tesseract recognition and the shared parsing and area-price functions. The example Scone, Perth and Bridge of Earn rates exist only in the practice. Users can correct suggestions before trying Send run. No image or extracted text is uploaded by the practice. The sample has a labelled fallback if recognition fails. Uploaded photos never fall back to fabricated results.

`npm ci` installs the pinned packages. `scripts/prepare-reader.mjs` runs before dev and build, copying the worker, engine, English model and notices into ignored `public/reader/`. They are served from the website and the reader loads on demand. Test the sample and a fictional image each time the packages change.

## Public terms and help

The review covered all 12 public documents in the owner’s December edition, the document-reading and payment changes, and the subsequent app guidance for bank setup, map and location use, optional feedback and deletion receipts. The website keeps the original edition files for historical reference. Current HTML includes the dated updates. Check the wording transformations in `src/data/payment-pilot-update.ts` and `src/pages/legal/[slug].astro` against the next source edition before replacing it.

The site now describes automatic weekly card collection and Friday payout submission after Monday’s 6am UK cutoff. Bank arrival can vary. The in-app deletion instructions use Account → Account deletion → Request account deletion. The guidance covers checking completion with a personal reference where available. Support and email remain alternatives for people unable to use the app. No operational account, payment or deletion was used for these checks.

## Release and verification

Cloudflare Worker `eddhub-public-site` serves [eddhub.co.uk](https://eddhub.co.uk/) and [www.eddhub.co.uk](https://www.eddhub.co.uk/). Version `822ba5ab-0ec9-4f5c-993e-3092f6e5b71b` took traffic at 13:08 UTC. The final adjustment aligned the billing contents and the chat privacy target. Only those two HTML assets changed. Version `a5867ee4-8c97-4ab8-9001-7c9c7abd2591` reached 100% at 13:10:44 UTC under deployment `9a68051d-c7f6-42c1-9231-70dbd3b08801`. The build had 109 assets and 18 Worker modules. Existing D1, rate limit and encrypted bindings were verified before promotion.

For a rollback of the whole update, the known prior version is `bc5f7941-630b-4ba7-ae1d-e8829d80965c`. Check current traffic, credentials and bindings before any further deployment. The initial record lists a retired version that must stay inactive.

- All 36 tests passed. Astro reported zero diagnostics across 72 files. The production build and local Worker checks passed, including D1 writes, company-only replies, blocked anonymous review and private review.
- Local Chrome checked 29 pages, 1,277 internal links and 34 accessibility states with no reported failures. Layout checks ran at widths from 320 to 1,440 px. Browser tests included a second fictional image, manual pay corrections, custom bids, blocked storage, withdrawal of consent, the chat link, billing contents and chat clearance over mobile controls.
- Live Chrome exercised both hosts, the landing pages, bonus and terms, contact link, privacy, deletion, billing, FAQs, cookie settings, the two practice flows and the private inbox sign-in, refresh and lock. All three served illustrations matched the deployed file hashes. The public sample returned the Scone address, PH2 6AB and reference 042, with £5 suggested. Bridge of Earn changed the suggestion to £6. The sample, calculator and bid exercises produced only GET requests.
- At 50 orders of £25 and 15%, the comparison cost was £187.50. Monthly savings with and without a subscription were £87.51 and £62.50. With the additional £1 per run those differences became £37.51 and £12.50.
- Checks used browser viewports on Windows. They did not test physical phone cameras, submit real enquiries or exercise live payment processing.
