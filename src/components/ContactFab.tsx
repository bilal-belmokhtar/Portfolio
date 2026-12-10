import { useEffect, useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import { profile } from '../profile'
import { mailHref } from '../mail'
import { useLanguage } from '../i18n/LanguageContext'

// Boutons « M'appeler » et « M'écrire » (nouveau message prérempli) fixés en bas d'écran sur mobile, à portée de pouce.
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
  // Permet au bouton « Revenir en haut » de se placer au-dessus de la barre quand elle est affichée.
  useEffect(() => {
    document.documentElement.classList.toggle('fab-visible', visible)
  }, [visible])
  return (
    <div className={`contact-fab ${visible ? 'is-visible' : ''}`} aria-hidden={!visible}>
      <a href={`tel:${profile.phoneIntl}`} tabIndex={visible ? 0 : -1}>
        <Phone size={16} strokeWidth={2} aria-hidden="true" />
        {t.nav.call}
      </a>
      <a href={mailHref(t.contact.mailSubject, t.contact.mailBody)} tabIndex={visible ? 0 : -1}>
        <Mail size={16} strokeWidth={2} aria-hidden="true" />
        {t.nav.write}
      </a>
    </div>
  )
}
