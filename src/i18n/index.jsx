import { createContext, useContext } from 'react'
import en from './locales/en'

export { LANGS, DEFAULT_LANG, getLang, langFromPath } from './langs'

// Each language is its own small file, downloaded only on that language's page.
const loaders = import.meta.glob('./locales/*.js')

/** Fills anything missing in a translation with the English text. */
function withFallback(base, over) {
  if (Array.isArray(base) || typeof base !== 'object' || base === null) return over ?? base
  const out = { ...base }
  for (const k of Object.keys(over || {})) out[k] = withFallback(base[k], over[k])
  return out
}

export const completeDict = (dict) => withFallback(en, dict)

export async function loadDict(code) {
  if (code === 'en') return en
  const load = loaders[`./locales/${code}.js`]
  return load ? completeDict((await load()).default) : en
}

const I18nContext = createContext({ lang: 'en', t: en })

export function I18nProvider({ lang, dict, children }) {
  return <I18nContext.Provider value={{ lang, t: dict || en }}>{children}</I18nContext.Provider>
}

export const useI18n = () => useContext(I18nContext)
