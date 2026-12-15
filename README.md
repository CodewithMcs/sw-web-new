# Sunshine Cast & Celeb — Landing Page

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

- **Contact details:** set `whatsappNumber` and `email` in `src/data/site.js`. Until a WhatsApp number is set, the WhatsApp button links to Instagram instead.
- **Talent and portfolio:** the profiles in `src/data/talent.js` and the images in `src/data/portfolio.js` are demo content using Unsplash stock photos. Replace them with approved artists and the agency's own photos by putting files in `public/images/` and pointing to paths like `/images/talent-1.jpg`.
- **Contact form:** the form only checks the fields in the browser. It doesn't send anything.

## Deploy on Vercel

Import the repository in Vercel. It detects Vite on its own, and `vercel.json` sets the build command to `npm run build` and the output folder to `dist`.
