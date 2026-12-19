# Contact and sticky navigation · 19 December 2026

Windows built this website update on `codex/edd-contact-20261219` from the active edition 2.2 release `15d26fde6e90d8c35bd0690f418b76b0d9b78e2b` in `eddhubs/eddhub-public-site`. The [enquiry page](https://eddhub.co.uk/contact/) is live on both site hosts.

## Visitor experience

The £50 Perth offer and the main navigation stay together while scrolling. The measured header height sets the scroll offset for links and keyboard focus, the maximum height of the mobile menu and the position of legal contents. Short screens use a smaller row. The menu scrolls independently. On Contact, Ask EDD is in the header, leaving the form clear.

Contact has an original SVG illustration of EDD at a desk. The short paper plane and steam animations respect the visitor’s motion preference. The page shows the email address, the 48-hour response target and the in-app Support route for a delivery in progress.

General is initially open. The four existing fragments still work on arrival and when navigating through browser history.

| Topic | URL fragment | Stored enquiry type |
| --- | --- | --- |
| General | `#general-enquiry` | `general` |
| Takeaway | `#takeaway-enquiry` | `takeaway` |
| Driver | `#driver-enquiry` | `driver` |
| Press & partners | `#partnership-enquiry` | `partnership` |

Name, email and message are required. Other fields remain available on demand. Each topic keeps an independent draft in the page while the visitor switches topics. A rejected submission retains the draft and shows the email fallback. A confirmed submission clears that form. The site sends to the existing `/api/website-enquiry` endpoint. No app, payment service, registration, database schema or terms changed.

## Publishing

The Cloudflare Worker `eddhub-public-site` moved to `47375894-1b7a-4e4f-96fc-592cca4ad27b` at 100% traffic at 12:38 UTC. Deployment `c00d1f1e-c7ea-46a8-a76c-296c296893a3` retained the assets, chat database, rate limiter, encrypted secrets, observability and runtime configuration. The previous verified edition 2.2 version was `f4fef3ac-c24f-4d45-afc0-4f1fda0dfccf`. Before any coordinated rollback, check current deployments and bindings. See the [edition 2.2 release record](WEBSITE_LEGAL_2026_12_16.md) for underlying policy and pricing details.

## Checks

- All 46 tests passed, Astro reported zero diagnostics and the production build completed.
- The local Worker exercised all four enquiry types with fictional data and simulated storage. Invalid input produced no insert. The D1 chat and review checks also passed.
- Chrome checked 29 pages, 1,385 internal links and 38 accessibility states. Coverage includes empty forms, optional fields, a failed send and retry, isolated drafts, history, the mobile menu in landscape and destinations below the header.
- Fifteen live URLs passed. Chrome checked the published forms, responsive layouts, sticky controls, chat opening and navigation, cookie controls, pricing and privacy destinations on the public hosts. All 26 edition 2.2 files, two archived PDFs and the selected EDD scooter matched the build by SHA-256.
- Browser checks used desktop Chrome with phone and tablet viewport sizes. They did not exercise a physical handset or send an enquiry to production.
