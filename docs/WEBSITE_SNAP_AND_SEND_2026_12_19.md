# Snap and Send · 19 December 2026

Windows updated the public website from `576dd7f2f7305c3c904387dd14e3ea781d4d6a77` on `codex/keep-more-make-more-20261219`. The [takeaway page](https://eddhub.co.uk/for-takeaways/), [homepage](https://eddhub.co.uk/) and [How it works](https://eddhub.co.uk/how-it-works/) use the same Snap and Send name. The app setup and AI explanation use one short footnote. The two practice actions retain the review of the address and driver pay before sending.

## Calculator

[Pricing](https://eddhub.co.uk/pricing/#compare), Home and Takeaways now ask for monthly orders, average food order and the extra delivery commission. They ignore the old driver field saved by some visitors. Only the three current fields are saved when visitors opt in and change figures. The Just Eat example remains food sales multiplied by the entered percentage.

The EDD comparison illustrates a customer delivery charge of £5 covering £5 of driver pay. The 2% service fee on driver pay and run fees still applies, and a further £1 offered to the driver adds £1.02 to the business cost. The four-week rounding estimate, both plans, subscription-free launch period and both comparisons are retained. No operational rates or agreements changed.

## Release

The `eddhub-public-site` Worker moved to `fd04aac0-72a0-42f6-b409-5c5bae414ea5` at 100% at 14:26 UTC, deployment `432a5c03-b8a4-4f56-8e87-266c7f8bc7bd`. The previous version was `5a27e863-8715-413f-a437-a7698b5f33b1`. Settings, bindings and runtime were verified. Check live history before any rollback.

All 50 unit tests passed. Astro checked 83 files without diagnostics. The production build and local Worker tests passed. Chrome checked 29 pages, 1,471 internal links and 40 accessibility states at five widths. Signed-out live checks on both hosts verified the headings, notes, three fields, changing commission, £375 at 15% and £450 at 18% on £2,500 of food sales. Local browser checks also covered a previously stored pay value. No real enquiries, chat, registrations or payments were created.

## Takeaway counter

At 15:28 UTC on 19 December, deployment `b27eccd3-530c-4808-82fc-9f63272f8e58` moved the public Worker to `e6764450-91fe-4e52-93ff-ff4551371d45` at 100%. The preceding version was `fd04aac0-72a0-42f6-b409-5c5bae414ea5` from `67652a3059b054db15789a3923f4900a3df78ba9`. The release preserved the six bindings, runtime, handlers and Worker settings. Check current traffic and compatibility before any rollback.

The [takeaway page](https://eddhub.co.uk/for-takeaways/) pairs Snap and Send with the existing EDD slip artwork, a new illustrated counter and the reason to use it on a busy night. The AI and pay settings remain a footnote. The scene uses inline SVG, native details and a short animation respecting reduced motion. The markup and positioning live in `src/components/TakeawayCounter.astro`. Keep the receipt scan aligned with the underlying 1448 × 1086 artwork.

Opening the counter starts the same on-device fictional scan as the practice screen. Users can check the address and pay, send a practice run, or select Start over to try a different fictional slip. Closing the counter resets the form and cancels any scan. Ask EDD moves out of the way when the counter or practice screen reaches its corner. The home and How it works practice screens stay open as before.

All 50 tests passed. Astro checked 84 files without diagnostics. The production build and local Worker checks passed. Browser QA covered 29 pages, 1,471 internal links and 40 accessibility states. The new assertions cover keyboard activation, closing and reopening, and clearing reviewed details. Extra Chrome checks covered 15 viewport sizes from 320 to 1,680 pixels. Live checks on both hosts at 375, 390 and 1,440 pixels verified the sample address, £5 example, practice send, close, links and comparison. No production registration, real dispatch or payment was made.
