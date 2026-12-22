# Make more. Keep more.

Local public website review, 22 December 2026. Based on `e3d2184`, which withdrew the driver launch offer. This review made no production changes.

## What visitors see

- Drivers see **Make more.** alongside “Don’t just reject. Have a say!” The £5 example shows how to ask for £6 and explains how another driver can take the run first.
- Takeaways see **Keep more.** alongside “Snap and Send”. They set the price for each run. The two-step practice, automatic pay footnote and calculator stay in place.
- The homepage, nine town banners and three area invitation pages use the combined line in driver-first order. Page titles, image descriptions, the 1200 × 630 town graphic, invitations, enquiry subjects and Ask EDD use the same wording. The town share image has a new versioned URL to refresh the preview when fetched.

## Where to maintain it

`src/data/motto.ts` defines the lines and their order. `RoleMotto.astro` highlights each role’s line. Regenerate the town image with `node scripts/render-social-cards.mjs` while the freshly built local review server is running. Check the words on the image as well as its alt text.

Town forms now submit `make-more-keep-more`. The enquiry endpoint accepts the previous campaign identifier from forms already open and normalises it before writing the subject and metadata. It retains the existing area-interest source, role and town fields. Previous records are unchanged.

## Local verification

- All 52 unit tests passed. Astro checked 90 files with no errors, warnings or hints.
- The build passed. Vite warned about Node imports in the OCR dependencies during prerendering. The local Cloudflare simulator used its fallback for request metadata. Slip practice and compiled Worker checks passed.
- Chrome checked 27 public pages, 1,296 internal links and 40 accessibility states with no errors or axe findings. Checks included bidding, slip practice, pricing, cookie preferences, invite sharing, Ask EDD and private conversation review.
- Seven pages at 320, 390, 768, 1024 and 1440 CSS pixels passed the additional heading and overflow checks. Phone checks used Chrome emulation. The phone and desktop screenshots and town graphic were also reviewed visually.
- A scan of 89 web files found no previous motto or withdrawn offer in the public output. All seven driver registration links and 94 historical legal files were preserved. Retired pages, terms and artwork still returned plain 410 responses without redirects.
- Enquiries and chat used local test storage. No live submissions, messages, deployments, app changes or social posts were made.
