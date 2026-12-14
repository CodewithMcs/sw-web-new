// Central site configuration. Update these values with the official details
// before going live — anything marked PLACEHOLDER is not real contact info.

export const site = {
  name: 'Sunshine Cast & Celeb',
  shortName: 'Sunshine',
  tagline: 'Where Talent Meets Opportunity.',
  instagramUrl: 'https://www.instagram.com/sunshine_cast_celeb/',
  instagramHandle: '@sunshine_cast_celeb',
  // Where the "Explore Talent" button sends visitors.
  exploreTalentUrl: 'https://shinewoods.com/',

  // PLACEHOLDER: add the official WhatsApp number in international format,
  // digits only (e.g. "919876543210"). While empty, the WhatsApp button
  // points visitors to Instagram instead.
  whatsappNumber: '',

  // PLACEHOLDER: replace with the official email address.
  email: 'hello@example.com',
}

export const whatsappHref = site.whatsappNumber
  ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
      'Hi Sunshine Cast & Celeb, I would like to know more about…',
    )}`
  : site.instagramUrl

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'talent', label: 'Talent' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
]

// Artwork lives in /public/images. To use real photos, drop files there
// (e.g. talent-1.jpg) and update the paths in the data files.
export const art = (name) => `/images/${name}`
