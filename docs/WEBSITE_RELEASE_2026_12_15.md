# EDD Hub website release · 15 December 2026

See [the follow-up website release](WEBSITE_PRACTICE_RELEASE_2026_12_15.md) for the current deployment and changes to the payment guidance, practice screens and cookie preferences. This document records the initial deployment.

Windows owns branch `codex/edd-fair-deal` in `eddhubs/eddhub-public-site`. The isolated checkout started at `e8239785ca22394e012cf41d4b68b894ae2130ce`. The owner approved publishing this website. The release did not change the delivery apps, app releases, shared Supabase schema, payment configuration or registration workflows.

## Published changes

- Mobile layout with EDD illustrations, reduced motion, Perth launch banner and driver bonus terms. Takeaway guidance covers scanning a slip, checking the details and automatic payment for eligible runs. Drivers can see how bidding works where enabled, including how accepting the posted price can beat their bid.
- The calculator at /pricing/#compare uses monthly single-drop runs and average food value in pence. The example rate starts at 15% and is editable. It assumes the customer delivery charge covers the base driver fee. The second scenario adds £1 per run to the shop's cost. Subscription costs £24.99 a month after the launch waiver plus £1.50 per run. No plan costs £2.50 per run. At 50 orders of £25 the 15% cost is £187.50. Including the extra pound gives £149.99 with the regular subscription or £175 without.
- The cookie banner stores the preference for up to 180 days. Only opt-in enables local calculator figures. Rejecting clears them. Cookie settings in the footer reopens the choice.
- Ask EDD uses a local similarity classifier and predefined company answers in `src/lib/edd.ts`. It cannot generate free-form content. Uncertain, private and unrelated requests get a prepared response with an enquiry route. The form receives no transcript. Maintain examples and answers together with the regression suite.

## Private chat review

The public /edd-inbox/ shell contains no chat data. The authenticated POST endpoint /api/edd-review returns up to 200 messages at a time. Refresh, search, outcomes and topic counts cover loaded rows. Use Load older messages to expand the window. Lock or close when finished.

The owner shortcut uses Windows DPAPI for the current Windows account and opens Chrome in a temporary context. A copy of `scripts/open-inbox.mjs` and playwright-core is installed locally outside Git under the user's EDD Hub Website folder. Use `node scripts/open-inbox.mjs --check` only from that authorised machine to test sign-in, refresh and lock. No chat text is printed. Removing that account or the protected key file will require re-provisioning. Rotate the Worker secret and local encrypted value together. Confirm that the previous credential and anonymous access return 401.

Chat storage uses a separate EU D1 database, `eddhub-public-chat`, with `migrations/0001_website_chat.sql` applied. Each chat has a random thread identifier. The worker omits detected sensitive details, but the filter cannot recognise all personal information. The inbox covers 30 days. Older records are removed on the next chat or review request. This is a rolling cleanup, with no scheduled deletion during inactivity. Do not paste real visitor messages into Git, tests or the bridge.

## Cloudflare release

- The initial release used version `bc5f7941-630b-4ba7-ae1d-e8829d80965c` at 100% from 12:14:16 UTC on 15 December. Both eddhub.co.uk and www.eddhub.co.uk were checked. The approved site uses 99 assets, 18 Worker modules and compatibility date 2026-04-15.
- An early local shortcut test exposed the first reviewer credential in tool error output. It was replaced. The old credential was rejected twice and the original local copy removed. The database contained only the two synthetic checks. Both were removed by matching the test conversation and exact wording. No customer conversations were present during this check.
- **Never activate version `7f61ae17-11d7-492f-bf8a-0edbe7ace5d6`** because it used that retired secret. The pre-redesign version was `6b289e8c-741f-481c-83c3-e94a5a1825cf`. Restoring that version removes chat and calculator access. Preserve D1 and review the live bindings before any rollback.
- Existing encrypted enquiry secrets stayed in place. `scripts/prepare-worker.mjs` preserves the D1 binding EDD_CHAT_DB, EDD_RATE at 30 requests per minute with separate chat and review keys, ASSETS and existing variables. Check for all three encrypted secrets in the candidate version before shifting traffic. Never include secret values in the build.
- To verify packaging locally after `npm run build`, run `npx wrangler versions upload --dry-run --keep-vars --config dist/server/wrangler.json`. A dry run verifies the package only. For an authorised future update compare the previous active version, candidate bindings and target database before promotion. Avoid running the production migration against the shared app database.

## Verification

All 31 tests passed. Astro reported no diagnostics. Local Worker tests covered D1, topic restrictions and review permissions. Chrome checked 29 pages, 1,317 internal links and 33 accessibility states at widths spanning 320–1440 px with no reported errors. Production checks covered ten URLs, the calculator, fresh cookie choices, a company question, an off-topic request and private inbox access. No genuine enquiry, payment or registration was submitted. These automated browser checks did not include a physical handset.
