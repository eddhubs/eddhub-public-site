# Website legal edition 2.2

The marketing site uses the same edition JSON, individual PDFs and standalone HTML as the EDD Hub web and mobile sources. The release builds from 05d19b94573b2d214cbfafe15b89e831d4462178 in eddhubs/eddhub-public-site. Older editions keep their original URLs and bytes. No app receipts, payment permissions or customer agreements are changed by the public site.

## Public links

- /legal/ lists the current terms and earlier versions. Every current document includes the edition date and its own PDF and standalone HTML. The listed company is registered in Scotland.
- /legal/privacy-notice/#delivery-customers is the public link for customers ordering through a takeaway. Give customers this link when taking orders. The same notice contains #document-reading, #work-location, #website-enquiries and #website-chat.
- /legal/cookie-notice/#website-storage explains storage controls. Optional calculator settings remain off until chosen. Enquiry records no longer include the raw referring URL or browser agent. This change does not erase historical records or change hosting logs.
- /pricing/ explains the fee at pickup, driver pay at completion, completed returns, reviewed cancellations, the 30-day trial and opt-out, and when the separately accepted 2% weekly service fee begins. Direct Debit setup depends on availability in the app. Authorising a card is a separate step.

## Release controls

Update src/data/legal-edition.json and public/legal-editions/2.2 together from the common artefacts. Run npm test, npm run check, npm run build, npm run check:worker and npm run check:site. Compare all 26 files with the same release in the app. Check the anchor targets against the actual section numbers if any document changes.

The website Worker needs its existing assets binding, D1 chat database, rate limiter, three encrypted secrets and observability. Check that the previous version still owns all traffic immediately before any promotion. After release, compare the live pages and downloads with the build, including the chat disclosure, fee example and archives. There is no D1 migration for this release. Use the verified prior Worker only for a coordinated rollback.
