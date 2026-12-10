import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

// Bouton « Me contacter » fixé en bas d'écran sur mobile, à portée de pouce.
// Il apparaît une fois l'accueil dépassé et disparaît quand la section Contact est visible.
export default function ContactFab() {
  const { t } = useLanguage()
  const [pastHero, setPastHero] = useState(false)
  const [contactVisible, setContactVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    const contact = document.getElementById('contact')
    if (!hero || !contact) return
    const heroObs = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting))
    const contactObs = new IntersectionObserver(([e]) => setContactVisible(e.isIntersecting), { threshold: 0.2 })
    heroObs.observe(hero)
    contactObs.observe(contact)
    return () => {
      heroObs.disconnect()
      contactObs.disconnect()
    }
  }, [])

  const visible = pastHero && !contactVisible
  return (
    <a href="#contact" className={`contact-fab ${visible ? 'is-visible' : ''}`} aria-hidden={!visible} tabIndex={visible ? 0 : -1}>
      ✉️ {t.nav.cta}
    </a>
  )
}
