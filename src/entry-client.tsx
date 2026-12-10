import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { LanguageProvider } from './i18n/LanguageContext'
import { matchPath, pathFor } from './routes'
import { setupHashNav } from './hashNav'
import '@fontsource/shippori-mincho/latin-500.css'
import '@fontsource/shippori-mincho/latin-700.css'
import '@fontsource/manrope/latin-300.css'
import '@fontsource/manrope/latin-400.css'
import '@fontsource/manrope/latin-500.css'
import '@fontsource/manrope/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './styles/global.css'

const { lang, page } = matchPath(window.location.pathname)

// Anciennes adresses des pages légales (#/mentions-legales…) : redirection.
const legacy = window.location.hash.match(/^#\/(mentions-legales|confidentialite)$/)
if (legacy) window.location.replace(pathFor(lang, legacy[1] as 'mentions-legales' | 'confidentialite'))

const app = (
  <StrictMode>
    <LanguageProvider lang={lang} page={page}>
      <App />
    </LanguageProvider>
  </StrictMode>
)

const root = document.getElementById('root')!
// Les pages sont pré-générées au build : on « hydrate » le HTML existant.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)

setupHashNav()
