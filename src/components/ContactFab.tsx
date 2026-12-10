import { useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

// Bouton « Me contacter » fixé en bas d'écran sur mobile, à portée de pouce.
// Il apparaît une fois l'accueil dépassé et disparaît quand la section Contact est visible.
export default function ContactFab() {
  const { t } = useLanguage()
  const [pastHero, setPastHero] = useState(false)
  const [contactVisible, setContactVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    const targets = [document.getElementById('contact'), document.querySelector('.footer')].filter((el): el is HTMLElement => !!el)
    if (!hero || !targets.length) return
    const seen = new Set<Element>()
    const heroObs = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting))
    const contactObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
        setContactVisible(seen.size > 0)
      },
      { threshold: 0.15 },
    )
    heroObs.observe(hero)
    targets.forEach((t) => contactObs.observe(t))
    return () => {
      heroObs.disconnect()
      contactObs.disconnect()
    }
  }, [])

  const visible = pastHero && !contactVisible
  return (
    <a href="#contact" className={`contact-fab ${visible ? 'is-visible' : ''}`} aria-hidden={!visible} tabIndex={visible ? 0 : -1}>
      <Mail size={16} strokeWidth={2} aria-hidden="true" style={{ verticalAlign: '-3px', marginRight: '0.45rem' }} />
      {t.nav.cta}
    </a>
  )
}
