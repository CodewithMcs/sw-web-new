// Central site configuration. Update these values with the official details
// before going live — anything marked PLACEHOLDER is not real contact info.

export const site = {
  name: 'Sunshine Cast & Celeb',
  // Public address of the live site — used for canonical links, hreflang,
  // the sitemap and social previews. Change this if you add your own domain.
  url: 'https://sunshine-cast-celeb.vercel.app',
  shortName: 'Sunshine',
  tagline: 'Where Talent Meets Opportunity.',
  instagramUrl: 'https://www.instagram.com/sunshine_cast_celeb/',
  instagramHandle: '@sunshine_cast_celeb',
  // Where the "Explore Talent" button sends visitors.
  exploreTalentUrl: 'https://shinewoods.com/',

  // Contact details — the same as listed on shinewoods.com.
  phone: '+91 98417 46751',
  // WhatsApp uses the same mobile number: international format, digits only.
  // If this is ever emptied, the WhatsApp button points to Instagram instead.
  whatsappNumber: '919841746751',
  email: 'fame@shinewoods.com',
  address: {
    street: 'G1 & G2 AlphaCrystal, 5/2 AndavarNagar 3rd Street, Kodambakkam',
    city: 'Chennai',
    postalCode: '600024',
    region: 'Tamil Nadu',
    country: 'IN',
  },
}

export const whatsappHref = (text = 'Hi Sunshine Cast & Celeb, I would like to know more about…') =>
  site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`
    : site.instagramUrl

// Section ids shown in the navigation; labels come from the language files.
export const navIds = ['home', 'about', 'services', 'shinewoods', 'talent', 'portfolio', 'contact']

// Demo photography is hot-linked from Unsplash (free licence). Replace with
// the agency's own approved images by dropping files into /public/images and
// using paths such as "/images/talent-1.jpg".
export const img = (id, w = 800, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=75`

export const telHref = `tel:${site.phone.replace(/[^+\d]/g, '')}`
export const addressText = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressText)}`
