# EDD Hub Public Site

This is the coded public marketing website for EDD Hub, built with Astro, TypeScript and Tailwind CSS.

## What This Site Is

- Public website for `eddhub.co.uk`
- Marketing, SEO, trust, conversion and lead-generation surface
- Astro site with reusable components and a Cloudflare server endpoint for enquiries
- Mobile-first first-pass build
- Separate from the operational EDD Hub PWA/app

## What This Site Is Not

- Not the EDD Hub operational app
- Not `eddhub.app`
- Not a customer food-ordering marketplace
- Not a customer tracking or customer account system
- Not a dashboard
- Not a Wix rebuild
- Not connected to payments, authentication or a CMS

## Local Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

Preview a production build locally:

```sh
npm run preview
```

## Website Enquiry Forms

The `/contact` forms post to the server-side endpoint:

```text
/api/website-enquiry
```

The endpoint stores submissions in the shared Supabase `website_enquiries` table. It must run server-side on Cloudflare and must never expose a service role key to browser code.

Required Cloudflare variables/secrets:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Set `SUPABASE_SERVICE_ROLE_KEY` as an encrypted Cloudflare secret. Do not use a `PUBLIC_` prefix for either value.

## Legal Documents

- The public website exposes the four approved core legal documents as complete accessible HTML:
  - Driver Terms and Conditions
  - Takeaway / Restaurant Terms and Conditions
  - Privacy Notice
  - Cookie Notice
- The wider legal pack remains stored separately and should only be added to the public website if explicitly approved.
- Public PDF and DOCX downloads are not offered.
- The public Account deletion page provides a standalone request route for EDD Hub Driver and EDD Hub Takeaway users.
- Each legal document page keeps its short summary above the complete document.
- Legal documents must be reviewed and replaced when new versions are issued.
- The public site is not legal advice; its HTML must remain faithful to the approved legal documents.

## Legal Document Update Process

1. Update the complete HTML from the newly approved legal source.
2. Update legal data/page metadata if the title, version or effective date changes.
3. Run `npm.cmd run check`.
4. Run `npm.cmd run build`.
5. Review `/legal` and every linked legal document page.
6. Commit changes.

## Cloudflare Pages Target

Do not connect Cloudflare Pages or point `eddhub.co.uk` until review and explicit approval.

Intended Cloudflare Pages settings:

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`

## Current First-Pass TODOs

- Replace legal HTML and metadata when new approved versions are issued.
- Confirm final public pricing wording.
- Confirm Perth, Dundee and Fife rollout status before launch.
- Confirm any approved app registration URLs.
- Run owner review before any deployment or domain changes.
