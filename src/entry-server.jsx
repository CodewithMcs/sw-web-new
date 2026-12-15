import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

export { LANGS } from './i18n'
export { site } from './data/site'

/** Used at build time to pre-render each language version to static HTML. */
export function render(lang) {
  return renderToString(
    <StrictMode>
      <App lang={lang} />
    </StrictMode>,
  )
}
