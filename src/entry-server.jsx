import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import LegalPage from './pages/LegalPage'
import { I18nProvider, LANGS, completeDict } from './i18n'

export { LANGS }
export { site } from './data/site'
export { legal } from './data/legal'

const modules = import.meta.glob('./i18n/locales/*.js', { eager: true })
export const dicts = Object.fromEntries(
  LANGS.map((l) => [l.code, completeDict(modules[`./i18n/locales/${l.code}.js`].default)]),
)

/** Used at build time to pre-render each language version to static HTML. */
export function render(lang) {
  return renderToString(
    <StrictMode>
      <App lang={lang} dict={dicts[lang]} />
    </StrictMode>,
  )
}

/** Privacy Policy and Terms pages (English, static — no hydration). */
export function renderLegal(kind) {
  return renderToString(
    <I18nProvider lang="en" dict={dicts.en}>
      <LegalPage kind={kind} />
    </I18nProvider>,
  )
}
