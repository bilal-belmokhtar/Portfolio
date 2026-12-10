import type { Lang } from './i18n/content'

// Chaque page a sa propre adresse, dans chaque langue : c'est ce qui permet
// à Google d'indexer séparément la version française et la version anglaise.
export type PageId = 'home' | 'mentions-legales' | 'confidentialite' | 'not-found'

export const INDEXED_PAGES: Exclude<PageId, 'not-found'>[] = ['home', 'mentions-legales', 'confidentialite']
export const LANGS: Lang[] = ['fr', 'en']

const SLUGS: Record<Lang, Record<Exclude<PageId, 'not-found'>, string>> = {
  fr: { home: '', 'mentions-legales': 'mentions-legales/', confidentialite: 'confidentialite/' },
  en: { home: 'en/', 'mentions-legales': 'en/legal-notice/', confidentialite: 'en/privacy/' },
}

// Chemin de base du site (« /Portfolio/ » sur GitHub Pages, « / » avec un nom de domaine).
export const BASE = import.meta.env.BASE_URL

export function pathFor(lang: Lang, page: PageId): string {
  return BASE + (page === 'not-found' ? SLUGS[lang].home : SLUGS[lang][page])
}

// Retrouve la langue et la page à partir d'une adresse.
export function matchPath(pathname: string): { lang: Lang; page: PageId } {
  let rel = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\//, '')
  rel = rel.replace(/index\.html$/, '')
  if (rel && !rel.endsWith('/')) rel += '/'
  for (const lang of LANGS) {
    for (const page of INDEXED_PAGES) {
      if (SLUGS[lang][page] === rel) return { lang, page }
    }
  }
  return { lang: rel.startsWith('en/') ? 'en' : 'fr', page: 'not-found' }
}
