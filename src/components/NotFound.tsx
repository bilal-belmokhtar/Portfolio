import { pathFor } from '../routes'

// Page 404, bilingue : servie par GitHub Pages pour toute adresse inconnue.
export default function NotFound() {
  return (
    <main className="legal">
      <div className="container legal-inner">
        <p className="mono-label">404</p>
        <h1>Page introuvable</h1>
        <p className="legal-intro">
          Cette page n'existe pas ou a été déplacée. <a href={pathFor('fr', 'home')}>Retour à l'accueil</a>
        </p>
        <p className="legal-intro" lang="en">
          This page doesn't exist or has moved. <a href={pathFor('en', 'home')}>Back to home</a>
        </p>
      </div>
    </main>
  )
}
