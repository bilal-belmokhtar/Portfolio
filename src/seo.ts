// Balises <head> de chaque page : titre, description, liens de langue,
// aperçu réseaux sociaux et données structurées (schema.org) pour Google.
import { content, type Lang } from './i18n/content'
import { legalContent } from './i18n/legal'
import { profile } from './profile'
import { INDEXED_PAGES, LANGS, pathFor, type PageId } from './routes'

const SEO: Record<Lang, { title: string; description: string; jobTitle: string; locale: string; imageAlt: string }> = {
  fr: {
    title: 'Création de site vitrine et e-commerce pour TPE/PME, freelance La Rochelle | Bilal Belmokhtar',
    description:
      "Développeur freelance pour auto-entrepreneurs, TPE et PME partout en France, basé à La Rochelle : création de sites vitrines, boutiques en ligne, applications web et mobile, agents IA. Devis sous 24 h.",
    jobTitle: 'Développeur full-stack freelance',
    locale: 'fr_FR',
    imageAlt: 'Bilal Belmokhtar, développeur freelance : sites vitrines, e-commerce et applications pour TPE et PME',
  },
  en: {
    title: 'Websites & online stores for small businesses, freelance developer in France | Bilal Belmokhtar',
    description:
      'Freelance developer for freelancers and small businesses across France, based near La Rochelle: showcase websites, online stores, web and mobile apps, AI agents. Quote within 24 hours.',
    jobTitle: 'Freelance full-stack developer',
    locale: 'en_US',
    imageAlt: 'Bilal Belmokhtar, freelance developer: websites, online stores and applications for small businesses',
  },
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
export const absolute = (path: string) => profile.siteOrigin + path
const isReal = (url: string) => !!url && !url.endsWith('/in/') && !url.includes('example.com')

function pageMeta(lang: Lang, page: PageId) {
  if (page === 'home') return { title: SEO[lang].title, description: SEO[lang].description }
  if (page === 'not-found') {
    return { title: `Page introuvable | ${profile.name}`, description: 'Cette page est introuvable.' }
  }
  const legal = legalContent[lang][page]
  const description =
    page === 'mentions-legales'
      ? lang === 'fr'
        ? `Mentions légales du site de ${profile.name}, développeur freelance : éditeur, hébergement, propriété intellectuelle.`
        : `Legal notice for ${profile.name}'s website, freelance developer: publisher, hosting, intellectual property.`
      : lang === 'fr'
        ? `Politique de confidentialité : aucun cookie ni traceur. Données collectées, durées de conservation et vos droits.`
        : `Privacy policy: no cookies, no trackers. Data collected, retention periods and your rights.`
  return { title: `${legal.title} | ${profile.name}`, description }
}

function structuredData(lang: Lang) {
  const t = content[lang]
  const home = absolute(pathFor(lang, 'home'))
  const root = absolute(pathFor('fr', 'home'))
  const sameAs = [profile.links.github, profile.links.linkedin, profile.links.malt].filter(isReal)
  const skills = Object.values(profile.skills).flat()
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${root}#person`,
        name: profile.name,
        jobTitle: SEO[lang].jobTitle,
        url: home,
        image: absolute(`${pathFor('fr', 'home')}og-image.png`),
        sameAs,
        knowsAbout: skills,
        knowsLanguage: ['fr', 'en'],
        homeLocation: { '@type': 'AdministrativeArea', name: profile.region },
        ...(isReal(profile.email) ? { email: `mailto:${profile.email}` } : {}),
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${root}#business`,
        name: `${profile.name} — ${SEO[lang].jobTitle}`,
        description: SEO[lang].description,
        url: home,
        image: absolute(`${pathFor('fr', 'home')}og-image.png`),
        founder: { '@id': `${root}#person` },
        areaServed: [
          { '@type': 'Country', name: 'France' },
          { '@type': 'AdministrativeArea', name: profile.region },
          ...profile.cities.map((name) => ({ '@type': 'City', name })),
        ],
        address: { '@type': 'PostalAddress', addressRegion: profile.region, addressCountry: 'FR' },
        audience: {
          '@type': 'BusinessAudience',
          name: lang === 'fr' ? 'Auto-entrepreneurs, indépendants, TPE et PME' : 'Freelancers, small and medium businesses',
        },
        knowsAbout: [
          'Création de site vitrine',
          'E-commerce',
          'Boutique en ligne',
          'Agents IA',
          'AI agents',
          'Optimisation des tokens',
          'LLM token optimization',
          'Automatisation',
          'RAG',
          'Développement web',
          'Applications mobiles',
          'Sites vitrines',
        ],
        availableLanguage: ['French', 'English'],
        priceRange: lang === 'fr' ? `À partir de ${profile.prices.small} €` : `From €${profile.prices.small}`,
        currenciesAccepted: 'EUR',
        telephone: profile.phoneIntl,
        ...(isReal(profile.email) ? { email: profile.email } : {}),
        sameAs,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: t.services.title,
          itemListElement: [
            ...t.pricing.offers
              .filter((o) => o.price)
              .map((o) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: o.title, description: o.description },
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  minPrice: profile.prices[o.price!],
                  priceCurrency: 'EUR',
                },
              })),
            ...[...t.services.items, ...t.ai.items].map((s) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: s.title, description: s.description },
            })),
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${root}#website`,
        url: root,
        name: profile.name,
        inLanguage: ['fr-FR', 'en'],
        publisher: { '@id': `${root}#person` },
      },
    ],
  }
}

export function buildHead(lang: Lang, page: PageId): string {
  const { title, description } = pageMeta(lang, page)
  const url = absolute(pathFor(lang, page))
  const image = absolute(`${pathFor('fr', 'home')}og-image.png`)
  const tags: string[] = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="author" content="${esc(profile.name)}" />`,
  ]

  if (page === 'not-found') {
    tags.push('<meta name="robots" content="noindex" />')
    return tags.join('\n    ')
  }

  tags.push(`<link rel="canonical" href="${url}" />`)
  if (INDEXED_PAGES.includes(page)) {
    for (const l of LANGS) tags.push(`<link rel="alternate" hreflang="${l}" href="${absolute(pathFor(l, page))}" />`)
    tags.push(`<link rel="alternate" hreflang="x-default" href="${absolute(pathFor('fr', page))}" />`)
  }
  if (profile.googleSiteVerification) {
    tags.push(`<meta name="google-site-verification" content="${esc(profile.googleSiteVerification)}" />`)
  }
  const other: Lang = lang === 'fr' ? 'en' : 'fr'
  tags.push(
    `<meta property="og:type" content="${page === 'home' ? 'website' : 'article'}" />`,
    `<meta property="og:site_name" content="${esc(profile.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${SEO[lang].locale}" />`,
    `<meta property="og:locale:alternate" content="${SEO[other].locale}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(SEO[lang].imageAlt)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  )
  if (page === 'home') {
    const json = JSON.stringify(structuredData(lang)).replace(/</g, '\\u003c')
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }
  return tags.join('\n    ')
}
