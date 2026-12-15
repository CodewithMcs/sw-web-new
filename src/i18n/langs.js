// Every language the site is published in. `path` is its address on the site;
// the text lives in ./locales/<code>.js. `font` loads a Google font for scripts
// that Cormorant Garamond and Manrope don't cover.
const noto = (...families) =>
  `https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}:wght@400;500;600;700`).join('&')}&display=swap`

export const LANGS = [
  { code: 'en', label: 'English', english: 'English', ogLocale: 'en_IN' },
  { code: 'ta', label: 'தமிழ்', english: 'Tamil', ogLocale: 'ta_IN', font: noto('Noto+Sans+Tamil', 'Noto+Serif+Tamil') },
  { code: 'hi', label: 'हिन्दी', english: 'Hindi', ogLocale: 'hi_IN', font: noto('Noto+Sans+Devanagari', 'Noto+Serif+Devanagari') },
  { code: 'te', label: 'తెలుగు', english: 'Telugu', ogLocale: 'te_IN', font: noto('Noto+Sans+Telugu', 'Noto+Serif+Telugu') },
  { code: 'ml', label: 'മലയാളം', english: 'Malayalam', ogLocale: 'ml_IN', font: noto('Noto+Sans+Malayalam', 'Noto+Serif+Malayalam') },
  { code: 'kn', label: 'ಕನ್ನಡ', english: 'Kannada', ogLocale: 'kn_IN', font: noto('Noto+Sans+Kannada', 'Noto+Serif+Kannada') },
  { code: 'mr', label: 'मराठी', english: 'Marathi', ogLocale: 'mr_IN', font: noto('Noto+Sans+Devanagari', 'Noto+Serif+Devanagari') },
  { code: 'bn', label: 'বাংলা', english: 'Bengali', ogLocale: 'bn_IN', font: noto('Noto+Sans+Bengali', 'Noto+Serif+Bengali') },
  { code: 'es', label: 'Español', english: 'Spanish', ogLocale: 'es_ES' },
  { code: 'fr', label: 'Français', english: 'French', ogLocale: 'fr_FR' },
].map((l) => ({ ...l, path: l.code === 'en' ? '/' : `/${l.code}/` }))

export const DEFAULT_LANG = 'en'
export const getLang = (code) => LANGS.find((l) => l.code === code) || LANGS[0]

/** "/ta/" or "/ta" → "ta"; anything else → "en". */
export function langFromPath(pathname = '/') {
  const first = pathname.split('/').filter(Boolean)[0]
  return LANGS.some((l) => l.code === first) ? first : DEFAULT_LANG
}
