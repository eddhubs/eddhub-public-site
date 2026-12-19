# Keep more. Make more. · 19 December 2026

Windows built this update on `codex/keep-more-make-more-20261219` in `eddhubs/eddhub-public-site`, starting at `d6882559a6950256eb5f9082dadb3c1732e12abc`. The [campaign](https://eddhub.co.uk/locations/), [driver bonus](https://eddhub.co.uk/driver-launch-bonus/) and [promotional terms](https://eddhub.co.uk/driver-launch-bonus/terms/) are live.

## Registering local interest

The homepage, main navigation, audience pages, FAQs, Contact, pricing, footer and Ask EDD lead to the shared area form. The takeaway and driver links preselect the relevant role. Dundee and Fife start with editable locations. Perth goes to the existing pilot applications. Each new launch depends on enough interest from local takeaways and drivers. There is no published launch date or numerical threshold.

A visitor can pass an invitation to a local contact through the device share menu, WhatsApp or a copyable message. The recipient gets a link such as [Stirling](https://eddhub.co.uk/locations/?town=Stirling) with only the town prefilled. None of the links carry the sender’s email or role. No referral code, automatic sends or contact uploads are involved.

The area form posts to `/api/website-enquiry` using the existing `website_enquiries` table. The Worker builds the subject and request for local launch news from a validated town, role and email. It discards optional contact fields on this route. The source is `eddhub-public-site-area-interest` and the metadata includes `campaign`, `areaKey`, `submittedPath` and `request`. The four general Contact topics still use the original flow.

In Admin, open **Website enquiries**, select **All statuses** and enter `area-interest` in **Source**. Filter by **City** and compare driver and takeaway types. Review repeat emails within each town and role, spelling variants and overlapping areas before estimating demand. The list counts submissions. Local launch emails are a follow-up for the team. This release does not send email, create accounts, enrol applicants for work or reserve bonus places.

## The £50 driver offer

Every city gets 20 places when EDD Hub opens for deliveries there. Ten eligible runs must be completed in that city, based on the takeaway pickup. A bundle counts once. Rank eligible drivers by qualifying time using platform records. Preserve existing progress, places and valid entitlements. Keep one bonus per driver across all cities and exclude drivers already entitled elsewhere from the next city’s count. EDD Hub aims to pay within 30 days of qualification. Check the published terms when reviewing a claim. City counts, eligibility verification and payments remain operational responsibilities. This website change adds no payout automation.

The sticky banner, offer page, FAQs, assistant and social preview now use the same city-neutral offer. The old printed URLs, terms and social artwork return permanent redirects to the new addresses. The registered office remains accurate. The standalone promotional terms were updated separately from the [edition 2.2 documents](WEBSITE_LEGAL_2026_12_16.md). The [CAP guidance on promotional conditions](https://www.asa.org.uk/type/non_broadcast/code_section/08.html) informed the prominent limits and link to the full terms.

To regenerate both 1200 × 630 social previews, build the site, start `npm run review`, run `node scripts/render-social-cards.mjs` in another terminal and build again. Check both images before release.

## Deployment and checks

At 13:59 UTC, Cloudflare deployment `726cef49-607c-43f1-af4d-5ea9e098ffb6` moved 100% of traffic for `eddhub-public-site` to `5a27e863-8715-413f-a437-a7698b5f33b1`. Runtime configuration, observability, asset binding, D1 chat database, rate limiter and three encrypted bindings were verified against the previous live version `47375894-1b7a-4e4f-96fc-592cca4ad27b`. The earlier city-interest draft received no traffic. Check live history and preserve binding compatibility and accrued promotional entitlements before rollback. The previous release described a single-city offer.

- All 50 tests passed. Astro checked 83 files with no errors, warnings or hints. The production build succeeded.
- Miniflare tested the compiled Worker with local enquiry storage and D1, including valid and invalid registrations, all four Contact topics, old-link redirects, company-only chat and private inbox access.
- Chrome checked 29 pages, 1,471 internal links, five viewport widths from 320 to 1,440 pixels and 40 accessibility states. No reported link, overflow, browser or automated accessibility failures. Signup failure, retry, success, both roles, share and clipboard fallback used local fixtures.
- Live checks on both hostnames covered interest links, an invitation opened by a recipient, the two regional lists, the pilot, new and old bonus URLs, all 12 promotional sections, both social assets, navigation, FAQs, contact, cookies, billing links and the 15-page smoke check. A separate retry verified file hashes for the 26 current legal files, two older PDFs, the original scooter illustration and the replacement served at the old artwork address.
- No production test enquiry or external message was sent. The live share test used simulated device and clipboard actions and inspected the WhatsApp link. No changes to operational apps, registration services, database schema or payments.
