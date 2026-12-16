// Pre-renders one static HTML page per language after `vite build`:
//   dist/index.html (English), dist/ta/index.html, dist/hi/index.html
// Each page gets its own <html lang>, title, description, canonical URL,
// hreflang links, social tags and structured data, and the full page content,
// so search engines can read every language without running JavaScript.
// Also writes dist/sitemap.xml and dist/robots.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const ssrDir = resolve(root, 'dist-ssr')

const ssr = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const { render, renderLegal, legal, site, dicts } = ssr
const LANGS = ssr.LANGS.map((l) => ({ ...l, dict: dicts[l.code] }))
const template = await readFile(resolve(dist, 'index.html'), 'utf8')

const base = site.url.replace(/\/$/, '')
const abs = (path) => `${base}${path}`
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')


function structuredData(lang) {
  const t = lang.dict
  const url = abs(lang.path)
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${base}/#organization`,
        name: site.name,
        alternateName: [...new Set(LANGS.map((l) => l.dict.meta.siteName))].filter((n) => n !== site.name),
        url: `${base}/`,
        logo: abs('/og-image.png'),
        image: abs('/og-image.png'),
        description: LANGS[0].dict.meta.description,
        sameAs: [site.instagramUrl],
        email: site.email,
        telephone: site.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          postalCode: site.address.postalCode,
          addressRegion: site.address.region,
          addressCountry: site.address.country,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          telephone: site.phone,
          email: site.email,
          areaServed: 'Worldwide',
          availableLanguage: LANGS.map((l) => l.english),
        },
        areaServed: 'Worldwide',
        parentOrganization: { '@type': 'Organization', name: 'Sai Aura Infotainment' },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '10:00',
          closes: '18:00',
        },
        knowsAbout: [
          'Casting',
          'Feature film casting',
          'Short film and documentary casting',
          'Ad film casting',
          'Television and series casting',
          'Auditions',
          'Talent discovery',
        ],
        knowsLanguage: LANGS.map((l) => l.code),
      },
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: `${base}/`,
        name: site.name,
        inLanguage: LANGS.map((l) => l.code),
        publisher: { '@id': `${base}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang.code,
        isPartOf: { '@id': `${base}/#website` },
        about: { '@id': `${base}/#organization` },
        primaryImageOfPage: abs('/og-image.png'),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: lang.code,
        mainEntity: t.faq.items.map((it) => ({
          '@type': 'Question',
          name: it.q,
          acceptedAnswer: { '@type': 'Answer', text: it.a },
        })),
      },
    ],
  }
  // Keep "</script>" sequences out of the inline JSON.
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

function head(lang) {
  const t = lang.dict
  const url = abs(lang.path)
  const image = abs('/og-image.png')
  const others = LANGS.filter((l) => l.code !== lang.code)
  return [
    `<title>${esc(t.meta.title)}</title>`,
    `<meta name="description" content="${esc(t.meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${abs(l.path)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${abs('/')}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(t.meta.siteName)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(t.meta.title)}" />`,
    `<meta property="og:description" content="${esc(t.meta.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(site.name)}" />`,
    `<meta property="og:locale" content="${lang.ogLocale}" />`,
    ...others.map((l) => `<meta property="og:locale:alternate" content="${l.ogLocale}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(t.meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(t.meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${structuredData(lang)}</script>`,
  ].join('\n    ')
}

function page(lang) {
  const fonts = lang.font ? `<link href="${lang.font}" rel="stylesheet" />` : ''
  const out = template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang.code}">`)
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, head(lang))
    .replace('<!--fonts-->', fonts)
    .replace('<!--app-->', render(lang.code))
  if (out.includes('<!--app-->') || out.includes('<!--seo-->')) throw new Error('Template markers not replaced')
  return out
}

for (const lang of LANGS) {
  const file = resolve(dist, `.${lang.path}index.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page(lang))
  console.log(`prerendered ${lang.code} → ${file.replace(root + '/', '')}`)
}

// Privacy Policy and Terms: static English pages without the app script.
for (const kind of ['privacy', 'terms']) {
  const doc = legal[kind]
  const url = abs(doc.path)
  const html = template
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, [
      `<title>${esc(`${doc.title} | ${site.name}`)}</title>`,
      `<meta name="description" content="${esc(doc.description)}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:title" content="${esc(`${doc.title} | ${site.name}`)}" />`,
      `<meta property="og:url" content="${url}" />`,
    ].join('\n    '))
    .replace('<!--fonts-->', '')
    .replace(/<script type="module"[^>]*><\/script>\s*/g, '')
    .replace(/<link rel="modulepreload"[^>]*>\s*/g, '')
    .replace(/<noscript>[\s\S]*?<\/noscript>\s*/, '')
    .replace('<!--app-->', renderLegal(kind))
  const file = resolve(dist, `.${doc.path}index.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`prerendered ${kind} → ${file.replace(root + '/', '')}`)
}

// Sitemap with hreflang alternates for every language version.
const today = new Date().toISOString().slice(0, 10)
const alternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${abs(l.path)}" />`)
  .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs('/')}" />`)
  .join('\n')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map(
  (l) => `  <url>
    <loc>${abs(l.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${l.code === 'en' ? '1.0' : '0.9'}</priority>
${alternates}
  </url>`,
).join('\n')}
${['privacy', 'terms']
  .map((k) => `  <url>\n    <loc>${abs(legal[k].path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.3</priority>\n  </url>`)
  .join('\n')}
</urlset>
`
await writeFile(resolve(dist, 'sitemap.xml'), sitemap)
await writeFile(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`)
console.log('wrote sitemap.xml and robots.txt')

await rm(ssrDir, { recursive: true, force: true })
