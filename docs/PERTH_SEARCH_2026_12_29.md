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

## Release boundary

The public site runs on the eddhub-public-site Worker. The December 27 production deployment includes newer calculator, legal and Ask EDD work than the most recent accessible Git branch. Its release label references 41e7c21, absent from fetched Git history. Do not publish the older full build over it.

The source edits and a small separate Worker in edge/ share the same editorial content. The Worker targets only the public paths listed in edge/wrangler.json, uses the existing site's service binding, and leaves the original site, API, assets, operational apps and data stores in place. It never calls a customer API or records queries. Printed launch links and terms lead to the current driver page. Withdrawn artwork remains gone. No offer is reinstated.

Run npm ci, npm test, npm run check, npm run build, npm run check:worker, npm run check:site and node scripts/check-search.mjs from the repository. The last check can take an optional directory of production page captures for comparison. Bundle the adapter from edge/ using ../node_modules/.bin/wrangler deploy --config wrangler.json --dry-run --outdir ../.wrangler/seo-bundle.

For the next full website release, first integrate these source edits into the current production source and run all checks. The edd-search meta marker disables duplicate rewrites. Confirm canonical URLs, all five new FAQ answers, the sitemap and both redirect families from the native build. Then remove only the routes owned by eddhub-perth-search and retire that adapter. To revert the separate release before integration, remove only those newly added routes. The previous site will serve directly again.

## Production checks and handoff

- The public sitemap contains 19 canonical URLs. Eight older legal links still open the relevant consolidated documents and are excluded from the sitemap. Keep those links available for historic references.
- The zone's single redirect rule edd_www_public_pages is recorded in edge/www-redirect.json. It only matches GET and HEAD requests to the listed public www URLs. It keeps the original query string, including town invitations. Remove only this rule if reverting the www redirect. The two older launch routes send visitors directly to the canonical driver page without transferring tracking parameters.
- Automated checks cover the original 27-page Astro source, five viewport widths, internal links, accessibility states, the compiled Worker and local simulated submissions. The separate search test exercises both native and pre-integration rendering. Live checks use public, read-only requests. No customer data, registration submissions, operational app changes or DNS changes are needed.
- Release branch codex/perth-seo-20261229 starts from 6b41d12a6188d07776492ec9fb367c7c179668a2. Its initial release is 479ddb6f0bf9b9b1f5db0866444c6aa7887b79fc. The canonical sitemap follow-up is in this branch. Fetch the branch before integration and preserve the newer origin. No merge to the old default branch is appropriate.
