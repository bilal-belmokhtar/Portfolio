// Pré-génère le HTML de chaque page (FR et EN) après le build, pour que les
// moteurs de recherche reçoivent directement le contenu, sans exécuter de JavaScript.
// Génère aussi le sitemap, le robots.txt et la page 404.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const server = await import(join(root, 'dist-ssr', 'entry-server.js'))
const { render, buildHead, pathFor, INDEXED_PAGES, LANGS } = server

const profileSrc = readFileSync(join(root, 'src', 'profile.ts'), 'utf8')
const origin = profileSrc.match(/siteOrigin:\s*'([^']+)'/)[1]
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const base = pathFor('fr', 'home')

// Précharge la police des grands titres (élément principal de la page).
const fontFile = readdirSync(join(dist, 'assets')).find((f) => /shippori-mincho-latin-500-normal.*\.woff2$/.test(f))
const preload = fontFile ? `<link rel="preload" href="${base}assets/${fontFile}" as="font" type="font/woff2" crossorigin />\n    ` : ''

function page(lang, id) {
  return template
    .replace('<html lang="fr">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', preload + buildHead(lang, id))
    .replace('<!--app-html-->', render(lang, id))
}

function write(urlPath, html) {
  const rel = urlPath.slice(base.length)
  const file = join(dist, rel, rel.endsWith('.html') ? '' : 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  console.log('  ✓', urlPath)
}

for (const lang of LANGS) for (const id of INDEXED_PAGES) write(pathFor(lang, id), page(lang, id))
write(`${base}404.html`, page('fr', 'not-found'))

// Sitemap avec les versions linguistiques de chaque page.
const today = new Date().toISOString().slice(0, 10)
const urls = LANGS.flatMap((lang) =>
  INDEXED_PAGES.map((id) => {
    const alternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${origin}${pathFor(l, id)}"/>`)
    alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${pathFor('fr', id)}"/>`)
    return [
      '  <url>',
      `    <loc>${origin}${pathFor(lang, id)}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <priority>${id === 'home' ? '1.0' : '0.3'}</priority>`,
      ...alternates,
      '  </url>',
    ].join('\n')
  }),
)
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}${base}sitemap.xml\n`)
console.log('  ✓ sitemap.xml, robots.txt')

rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })
