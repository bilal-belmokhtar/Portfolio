import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Approach from './components/Approach'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ContactFab from './components/ContactFab'
import LegalPage from './components/LegalPage'
import type { LegalPageId } from './i18n/legal'

// Routage minimal par ancre : « #/mentions-legales » et « #/confidentialite »
// ouvrent les pages légales ; toute autre ancre affiche l'accueil.
const LEGAL_PAGES: LegalPageId[] = ['mentions-legales', 'confidentialite']

function currentPage(): LegalPageId | null {
  const id = window.location.hash.replace(/^#\/?/, '')
  return window.location.hash.startsWith('#/') && LEGAL_PAGES.includes(id as LegalPageId) ? (id as LegalPageId) : null
}

export default function App() {
  const [page, setPage] = useState<LegalPageId | null>(currentPage)

  useEffect(() => {
    const onHash = () => setPage(currentPage())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Après un changement de page, se placer en haut ou sur la section demandée.
  useEffect(() => {
    if (page) {
      window.scrollTo(0, 0)
      return
    }
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView()
  }, [page])

  return (
    <>
      <Header />
      {page ? (
        <LegalPage page={page} />
      ) : (
        <>
          <main>
            <Hero />
            <Approach />
            <Services />
            <Pricing />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <ContactFab />
        </>
      )}
      <Footer />
    </>
  )
}
