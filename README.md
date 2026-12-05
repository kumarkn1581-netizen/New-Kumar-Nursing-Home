# New Kumar Nursing Home

Next.js website and appointment request form for New Kumar Nursing Home in Naubatpur, Patna.

## Run locally

Use Node.js 24.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Visitors can request a preferred date and time of day. The form shows an appointment ID after Web3Forms accepts the request. Reception calls the patient to confirm a visit.

## Appointment email

Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` before building. Web3Forms sends the appointment ID, patient name, mobile number, visit type, preferred date and preferred time to the inbox associated with that key.

## Hosting

Build with `npm run build` and run with `npm start`. Use a Node.js host with HTTPS. Keep any legacy appointment database or backups outside publicly served folders and follow the nursing home’s retention process.

Set `SITE_URL` to the public HTTPS origin, such as `https://example.com`, before building. The canonical URLs, language alternates, social preview images, and `/sitemap.xml` use this origin. On Vercel, the production domain from `VERCEL_PROJECT_PRODUCTION_URL` is used when `SITE_URL` is unset.
