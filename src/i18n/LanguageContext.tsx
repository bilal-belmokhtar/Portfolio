import { createContext, useContext, type ReactNode } from 'react'
import { content, type Content, type Lang } from './content'
import type { PageId } from '../routes'

// La langue et la page viennent de l'adresse (/ = français, /en/ = anglais) :
// chaque version a sa propre URL, indexable par les moteurs de recherche.
interface LanguageContextValue {
  lang: Lang
  page: PageId
  t: Content
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ lang, page, children }: { lang: Lang; page: PageId; children: ReactNode }) {
  return <LanguageContext.Provider value={{ lang, page, t: content[lang] }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
