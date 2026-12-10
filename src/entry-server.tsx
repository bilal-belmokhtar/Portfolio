import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { LanguageProvider } from './i18n/LanguageContext'
import type { Lang } from './i18n/content'
import type { PageId } from './routes'
export { buildHead } from './seo'
export { INDEXED_PAGES, LANGS, pathFor } from './routes'

// Utilisé au build par scripts/prerender.mjs pour générer le HTML de chaque page.
export function render(lang: Lang, page: PageId): string {
  return renderToString(
    <StrictMode>
      <LanguageProvider lang={lang} page={page}>
        <App />
      </LanguageProvider>
    </StrictMode>,
  )
}
