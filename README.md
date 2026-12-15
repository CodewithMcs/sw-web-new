# Sunshine Cast & Celeb — Website

A cinematic landing page in 10 languages, built with React, Vite, Tailwind CSS v4 and Framer Motion. It's frontend-only, with no backend.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Languages and SEO

| Language | Address | Text file |
| --- | --- | --- |
| English | `/` | `src/i18n/locales/en.js` |
| Tamil | `/ta/` | `src/i18n/locales/ta.js` |
| Hindi | `/hi/` | `src/i18n/locales/hi.js` |
| Telugu | `/te/` | `src/i18n/locales/te.js` |
| Malayalam | `/ml/` | `src/i18n/locales/ml.js` |
| Kannada | `/kn/` | `src/i18n/locales/kn.js` |
| Marathi | `/mr/` | `src/i18n/locales/mr.js` |
| Bengali | `/bn/` | `src/i18n/locales/bn.js` |
| Spanish | `/es/` | `src/i18n/locales/es.js` |
| French | `/fr/` | `src/i18n/locales/fr.js` |

- **Editing text:** every visible word is in the files above, which all share the same structure. When you change one, change the others to match. Anything missing from a translation falls back to English.
- **Adding a language:** add it to `src/i18n/langs.js` and create `src/i18n/locales/<code>.js`. Each visitor only downloads their own language.
- **Pre-rendered pages:** `npm run build` builds the app, then `scripts/prerender.mjs` writes one ready-made HTML page per language. Each page has its own title, description, canonical link, hreflang links, social-preview tags and structured data (Organization, WebSite, WebPage and FAQPage). The build also writes `sitemap.xml` and `robots.txt`.
- **Site address:** `url` in `src/data/site.js` is used for canonical links, hreflang and the sitemap. Update it if you add your own domain.
- **Google:** add the site in Google Search Console and submit `/sitemap.xml`.
- **Translations:** the non-English text was written for this site. Have native speakers review it before launch, especially Tamil.

## Before going live

- **Shinewoods:** the hero button and the Shinewoods section open https://shinewoods.com/ in a new tab. Change `exploreTalentUrl` in `src/data/site.js` to point it somewhere else.

- **Contact details:** phone, WhatsApp, email and address are in `src/data/site.js`. They match the details listed on shinewoods.com.
- **Photos:** every image is demo stock photography from Unsplash and is used only once on the page. They are set in `src/data/services.js`, `src/data/portfolio.js` and the section files under `src/sections/`. Replace them with the agency's own photos by putting files in `public/images/` and pointing to paths like `/images/portfolio-1.jpg`.
- **Contact form:** inquiries are sent by the serverless function `api/contact.js`, which validates them again on the server and emails them through [Resend](https://resend.com). It switches on only when these Vercel environment variables are set (Project → Settings → Environment Variables), followed by a redeploy:
  - `RESEND_API_KEY` (required): a Resend API key.
  - `CONTACT_TO_EMAIL` (optional): the inbox that receives inquiries. Default: `fame@shinewoods.com`.
  - `CONTACT_FROM_EMAIL` (optional): the sender, e.g. `Sunshine Website <web@your-verified-domain>`. Until a domain is verified in Resend, its test sender `onboarding@resend.dev` can only deliver to the Resend account's own address.

  The form asks `GET /api/contact` whether sending is configured. If it is, the form shows **Send Inquiry** and reports success only after the server confirms the email was accepted; on any failure it says so and offers retry, WhatsApp and email. If it is not configured, the form delivers through the verified business channels in `src/data/site.js`: **Send via WhatsApp** opens WhatsApp to `whatsappNumber`, and **Send via Email** opens the visitor's email app addressed to `email`, with every detail filled in. Both modes have a hidden spam-trap field and block repeat submits; the server also rate-limits each IP to 5 inquiries per 10 minutes.
  - **To receive inquiries directly by email instead:** add a Vercel serverless function (for example `api/contact.js`) that sends mail through a provider such as Resend, Postmark or SendGrid. Store the provider's API key as a Vercel environment variable. Then change `onSubmit` in `src/components/ContactForm.jsx` to `POST` the form values to `/api/contact`. Nothing like this is set up yet; it needs an email-provider account and API key.
- **Privacy Policy and Terms:** `/privacy/` and `/terms/` are generated from `src/data/legal.js`. They are in English only and describe how the site works today. Have them reviewed by a legal adviser, and update them if you add analytics, cookies or a server-side form.
- **Testimonials:** the site has no client quotes. The "How We Work" section explains the process instead. Add real testimonials only with the clients' permission.

## Deploy on Vercel

Import the repository in Vercel. It detects Vite on its own, and `vercel.json` sets the build command to `npm run build` and the output folder to `dist`.
