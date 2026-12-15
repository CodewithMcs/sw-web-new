import { createContext, useContext } from 'react'
import en from './en'
import ta from './ta'
import hi from './hi'

/** Supported languages. `path` is where each version lives on the site. */
export const LANGS = [
  { code: 'en', label: 'English', short: 'EN', path: '/', dict: en },
  { code: 'ta', label: 'தமிழ்', short: 'தமிழ்', path: '/ta/', dict: ta },
  { code: 'hi', label: 'हिन्दी', short: 'हिन्दी', path: '/hi/', dict: hi },
]

export const DEFAULT_LANG = 'en'

export const getLang = (code) => LANGS.find((l) => l.code === code) || LANGS[0]

/** "/ta/" or "/ta" → "ta"; anything else → "en". */
export function langFromPath(pathname = '/') {
  const first = pathname.split('/').filter(Boolean)[0]
  return LANGS.some((l) => l.code === first) ? first : DEFAULT_LANG
}

const I18nContext = createContext({ lang: DEFAULT_LANG, t: en })

export function I18nProvider({ lang, children }) {
  const value = { lang, t: getLang(lang).dict }
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export const useI18n = () => useContext(I18nContext)
