# Kapongo Energy Corporation Limited

Immersive website for Kapongo Energy Corporation Limited, a Tanzania electrical engineering and contracting company established in 2017.

The public copy follows the company profile supplied for this project. It does not add revenue, headcount, contract values, accident statistics, ISO certificates, office addresses, social accounts or staff biographies that were not provided.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Photographs

`npm run photos` rebuilds the images in `public/photos` from the supplied field photographs. Each frame is sharpened and exported as JPEG, WebP and AVIF at 1280px, 2560px and 4K (3840px on the long edge). Faces and sites remain the original photographs; the extra pixels are a high-quality enlargement of those frames, not a newly generated scene.

The header, footer, introduction and favicon use the official K mark from the company logo file, unchanged in color and proportion. The file is `public/brand/kapongo-logo.png`.

Approved staff portraits can be stored as a `portrait_url` on a team row. Until then the team page uses initials. Do not generate a portrait of Ally Mnyanga.

## Environment

Copy `.env.example` to `.env.local`.

| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Frontend | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Frontend | Public anon key only |
| `VITE_SITE_URL` | Frontend | Canonical site URL |
| `VITE_GA_MEASUREMENT_ID` | Frontend | Optional. Measurement stays off until a visitor allows it |
| `RESEND_API_KEY` | Supabase secret | Transactional email |
| `INQUIRY_FROM_EMAIL` | Supabase secret | Verified sender |
| `INQUIRY_TO_EMAIL` | Supabase secret | Company inbox |

Never put the service-role key in frontend code or in `VITE_` variables.

The connected Supabase account used during development already contains an unrelated manufacturing database. Do not run this migration there. Create a dedicated Supabase project, then apply `supabase/migrations/20261218120000_kapongo_site.sql`.

## Inquiries

The quote and contact forms show a success message only after the database accepts the row.

1. Deploy `supabase/functions/notify-inquiry`.
2. Create the private storage bucket `kapongo-private` (the migration does this) and the public bucket `kapongo-public`.
3. Set the Resend secrets. Email is reported separately from storage. If mail is not configured, the inquiry can still be stored and the page says that email delivery was not confirmed.
4. Attachments are stored only when the function accepts them. Otherwise the visitor is told to email the file.

Disable public sign-ups in Supabase Auth. Create the staff user manually. The migration allows `kapongoenergcorp@gmail.com` through `kapongo_admins`. Add further emails in that table with the SQL editor. Staff sign in at `/admin`.

Confirm that the incorporation number, CRB numbers and tax identification number should remain public before launch.

## Deployment

Netlify and Vercel configuration files are included. Set the same `VITE_` variables in the host. Point `www.kapongoenergycorp.com` at the host over HTTPS.

There is no WhatsApp button and no office map. Add either only after the telephone number is confirmed on WhatsApp, or after an exact office address is verified.

## Performance

The first screen is HTML: navigation, headline and actions. Three.js scenes load after that and pause when off screen. Phones use a simpler landscape. If WebGL fails, the field photograph remains. Core Web Vitals were not measured on a Tanzanian mobile network for this build, so no score is claimed.
