# Sunshine Cast & Celeb — Landing Page

A premium, white-themed landing page with 3D effects, built with React, Vite, Tailwind CSS v4 and Framer Motion. It's frontend-only, with no backend.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Before going live

- **Explore Talent:** the hero button opens https://shinewoods.com/ in a new tab. Change `exploreTalentUrl` in `src/data/site.js` to point it somewhere else.

- **Contact details:** set `whatsappNumber` and `email` in `src/data/site.js`. Until a WhatsApp number is set, the WhatsApp button links to Instagram instead.
- **Talent and portfolio:** the profiles in `src/data/talent.js` and the images in `src/data/portfolio.js` are demo content using illustrations generated for this site (in `public/images/`). Replace them with approved artists and the agency's own photos by putting files in `public/images/` and updating the paths, for example `art('talent-1.jpg')`.
- **Contact form:** the form only checks the fields in the browser. It doesn't send anything.

## Deploy on Vercel

Import the repository in Vercel. It detects Vite on its own, and `vercel.json` sets the build command to `npm run build` and the output folder to `dist`.
