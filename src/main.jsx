import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { langFromPath } from './i18n'
import './index.css'

const root = document.getElementById('root')
const lang = langFromPath(window.location.pathname)
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
)

// Production pages are pre-rendered (see scripts/prerender.mjs), so attach to
// the existing HTML; in development the page starts empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
