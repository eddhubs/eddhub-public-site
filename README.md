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

- Public legal PDFs are stored in `public/legal/`.
- The public website currently exposes only the four core public legal PDFs:
  - Driver Terms and Conditions
  - Takeaway / Restaurant Terms and Conditions
  - Privacy Notice
  - Cookie Notice
- The wider legal pack remains stored separately and should only be added to the public website if explicitly approved.
- The Privacy Notice is complete accessible HTML, with the controlled PDF retained as an optional download.
- The public Account deletion page provides a standalone request route for EDD Hub Driver and EDD Hub Takeaway users.
- Other legal pages summarise each public website document and link to the controlled PDF.
- DOCX files are not used on the public website.
- Legal documents must be reviewed and replaced when new versions are issued.
- The public site is not legal advice; the PDF versions control the documents.

## Legal Document Update Process

1. Replace PDFs in `public/legal/`.
2. Update legal data/page metadata if filename, version or effective date changes.
3. Run `npm.cmd run check`.
4. Run `npm.cmd run build`.
5. Review `/legal`, `/legal/privacy-notice` and `/legal/account-deletion` as well as the linked documents.
6. Commit changes.

## Cloudflare Pages Target

Do not connect Cloudflare Pages or point `eddhub.co.uk` until review and explicit approval.

Intended Cloudflare Pages settings:

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`

## Current First-Pass TODOs

- Replace legal PDFs and metadata when new approved versions are issued.
- Confirm final public pricing wording.
- Confirm Perth, Dundee and Fife rollout status before launch.
- Confirm any approved app registration URLs.
- Run owner review before any deployment or domain changes.
