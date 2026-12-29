# Perth search plan and release notes

29 December 2026

## Who should find each page

Start with Perth, Scotland. A shop that needs help tonight and a driver looking for work have different questions. Give each an answer on the existing page and a direct route to the right application. Use Scotland on the homepage to distinguish Perth from its Australian namesake. Keep other towns on the interest list until both sides can use the service there.

| Page | Search phrases to test | Visitor's decision |
| --- | --- | --- |
| [Home](https://eddhub.co.uk/) | takeaway delivery drivers Perth Scotland, local delivery drivers Perth | Choose driving or getting help with an order. |
| [Drivers](https://eddhub.co.uk/for-drivers/) | food delivery driver jobs Perth, self-employed delivery work Perth, flexible takeaway delivery work | Check a route and the whole offer. Decide whether to accept, pass or suggest a different price. |
| [Takeaways](https://eddhub.co.uk/for-takeaways/) | find a takeaway delivery driver Perth, last minute driver cover, restaurant delivery drivers on demand | Ask for one run when the shop's own drivers are busy. |
| [Perth](https://eddhub.co.uk/locations/perth/) | EDD Hub Perth, Perth takeaway delivery pilot | Check pilot availability, learn how each side works and apply. |
| [Costs](https://eddhub.co.uk/pricing/) | takeaway delivery driver costs, restaurant delivery cost calculator, price per delivery | Compare driver pay and fees for individual runs and bundles. |
| [How it works](https://eddhub.co.uk/how-it-works/) | how to request a takeaway driver, bid for food delivery work | Try a practice order or bid. |
| [FAQs](https://eddhub.co.uk/faqs/) | evening delivery jobs Perth own car, driver for one takeaway order, delivery for restaurant phone orders | Check approval, independence, vehicle requirements and order types. |
| [Locations](https://eddhub.co.uk/locations/) | delivery driver work Scotland, takeaway drivers Dundee, food delivery work Fife | Distinguish the Perth pilot from expressions of interest elsewhere. |

These are hypotheses based on public search results and the service. No monthly volumes, cost per click, difficulty scores or Google positions have been inferred. Broad searches for “delivery drivers” mix parcel couriers, employed roles and food delivery. A search for “takeaway delivery Perth” also brings up consumer ordering. The merchant copy specifies the person requesting a driver. No customer ordering, guaranteed hours, unverified coverage or job vacancy markup.

## Competition observed in public results

Searches combined Perth or Scotland with “food delivery driver jobs”, “evening takeaway delivery driver jobs own car”, “on demand delivery drivers for restaurants”, “backup delivery drivers for takeaways” and “delivery for own website orders”. UK comparisons below describe competing search results. They do not establish that each provider operates in Perth.

| Result | What attracts the visitor | What to make clear on EDD Hub |
| --- | --- | --- |
| [Just Eat on Indeed in Perth](https://uk.indeed.com/viewjob?jk=076a73d0473ec9aa) and [local LinkedIn listing](https://uk.linkedin.com/jobs/view/delivery-rider-car-at-just-eat-takeaway-com-4491970377) | Job listings lead with city, vehicle, flexible hours and driver requirements. | Answer the own-car and evening questions. Explain independent work and the lack of guaranteed runs. |
| [MealShift](https://mealshift.co.uk/become-a-driver/) | Independent drivers choose offers and hours. | Show the counter-offer and pickup time a driver can propose. |
| [Dream Drivers](https://dreamdrivers.co.uk/driver-share) and [DriverStop](https://driverstop.co.uk/) | A shared driver shift or hourly cover can suit shops that expect a busy evening. | Explain when one order or a bundle from the same pickup makes sense. Avoid claiming that one arrangement always costs less. |
| [Emergency Takeaway](https://www.emergencytakeaway.com/emergency-delivery) | Immediate backup when a driver is missing. | Describe the dinner rush, request and confirmation. Avoid promising an arrival time. |
| [Stuart](https://info.stuart.com/delivery-for-restaurants) and [MealShift for restaurants](https://mealshift.co.uk/) | Restaurants can arrange delivery for their own sales channels. | Make phone and website orders explicit and link to the cost calculator. |

## How to judge results

In [Search Console](https://search.google.com/search-console), inspect the homepage, both role pages and the Perth page. Compare the declared and selected canonical URLs. Check the last read and status for [sitemap.xml](https://eddhub.co.uk/sitemap.xml). Inspect the old printed URLs for redirection. Google's reporting can lag deployment.

Use Search results, Web, United Kingdom. Export the available pre-release baseline and compare the next complete 28 days against the prior 28. Separate branded searches from unbranded terms. Filter by page and then query. Compare impressions, clicks, click-through rate and average position for each group. Run a separate filter for terms containing Perth. That is a query filter, not a user's city. Review applications by role separately where data exists. Search Console clicks alone cannot demonstrate signups. For high impressions with few clicks, review the title and description. For little visibility, check indexing and relevance before adding pages.

## Search Console baseline

On 29 December 2026 Google verified the domain owner. Preserve the verification TXT record when changing DNS. Google read the submitted sitemap successfully and discovered 19 URLs. Its historical report listed 22 indexed URLs, 19 alternatives with a canonical, 7 redirects and one missing old takeaway PDF. These counts include previous versions of the site and are separate from the sitemap result.

From 28 September through 27 December, Web search recorded 11 clicks from 968 impressions, 1.1% CTR and average position 9.6 across all queries. The top query “edd hub” supplied five clicks and “eddhub” one. The Perth page recorded one click from 19 impressions. Those results predate the new titles and copy. Overall position includes brand terms and cannot estimate position for a specific local query.

## Full public website release

The initial search branch codex/perth-seo-20261229 (af926ecf445673b65b9d9ae105f81711df7cc7be) descended from 6b41d12. Cloudflare was serving a newer build labelled 41e7c21 from 27 December. Its original source commit was absent from the remote. Publishing either older branch alone would lose production features.

The integration branch codex/perth-full-release-20261229 starts at af926ec. The public site now includes the Perth content in Astro. Restored the newer practice bids and help panels, bundle example, weekly card and shortfall wording, queue, substitutes, Ask EDD and legal edition 3.0 from the actual production output. This is a reconstruction of the missing source changes. Keep any separate unpublished source work when reconciling other machines. The compiled Ask EDD module matched byte for byte. Edition 3.0 downloads were retained unchanged alongside 2.0, 2.1 and 2.2. Eight historic pages still lead to the relevant clauses. The old numbered takeaway PDF leads to the current terms and their download.

The old bonus paths now redirect to Drivers. Campaign artwork stays withdrawn. No live registration, operational app, payment, database or customer record changes are part of this website deployment.

## Validation and deployment

- Run npm ci, npm test, npm run check, npm run build, npm run check:worker, npm run check:site and node scripts/check-search.mjs. Browser tests use a local stand-in for storage. The release checks passed 58 tests, 27 public pages, 1,308 internal links, 40 accessibility states and five widths.
- Compared the integration build with 176 production resources including the inbox shell. All 28 page structures, scripts and styles matched after normalising component scope IDs, order of head resources, the search marker and negligible build-platform CSS colour rounding. Another 146 files matched exactly. Cloudflare adds crawler rules to robots.txt.
- Preview the branch before a fast-forward to main. Verify live responses and the deployed version. The native edd-search marker avoids a second rewrite during cutover. Retire only the routes listed in edge/wrangler.json for eddhub-perth-search after checking the native sitemap, FAQ and campaign redirects. The adapter source in edge/ is retained for rollback. Do not deploy it as part of a normal release.
- Keep the two existing www routes and the edd_www_public_pages rule recorded in edge/www-redirect.json. The rule preserves the original query on the listed public URLs. Retired printed links instead go straight to the canonical driver page without tracking parameters.
- Rollback reference for the public site is Cloudflare Worker version 1d07b5c7-c357-4115-be6f-d0ddadafdb13. Restore the search adapter routes with that version if reverting the whole integration. Do not overwrite any newer unrelated releases.
- The website release job ran in a cloud checkout of eddhubs/eddhub-public-site. No Windows or Mac workspace was used. The OneDrive Engineering Bridge was unavailable. Use the verified release branch and Git history as the handoff before continuing on another workstation.
