// Navigation vers les sections sans laisser d'ancre (#contact…) dans l'adresse.
// Sinon, rouvrir ou rafraîchir la page renverrait à la dernière section cliquée
// au lieu du début du site.
const clean = () => history.replaceState(history.state, '', window.location.pathname + window.location.search)

export function setupHashNav() {
  // Arrivée avec une ancre (lien depuis une page légale, lien partagé) :
  // le navigateur a déjà défilé jusqu'à la section, on retire l'ancre de l'adresse.
  if (window.location.hash && !window.location.hash.startsWith('#/')) {
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
    target?.scrollIntoView()
    clean()
  }

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const link = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null
    if (!link || link.target) return
    const url = new URL(link.href)
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)))
    if (!target) return
    e.preventDefault()
    // On attend que le menu mobile se ferme (il bloque le défilement) avant de défiler.
    requestAnimationFrame(() => requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth' })))
    if (window.location.hash) clean()
  })
}
