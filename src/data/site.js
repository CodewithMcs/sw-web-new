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

// Demo photography is hot-linked from Unsplash (free licence). Replace with
// the agency's own approved images by dropping files into /public/images and
// using paths such as "/images/talent-1.jpg".
export const img = (id, w = 800, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=75`
