import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../profile'
import { Hanko } from './Zen'
import { pathFor } from '../routes'

export default function Header() {
  const { lang, page, t } = useLanguage()
  const home = pathFor(lang, 'home')
  const other = lang === 'fr' ? 'en' : 'fr'
  const [open, setOpen] = useState(false)
  const links = [
    { href: `${home}#approach`, label: t.nav.approach },
    { href: `${home}#services`, label: t.nav.services },
    { href: `${home}#ai`, label: t.nav.ai },
    { href: `${home}#pricing`, label: t.nav.pricing },
    { href: `${home}#projects`, label: t.nav.projects },
    { href: `${home}#experience`, label: t.nav.experience },
  ]

  // Menu mobile : fermeture avec Échap et blocage du défilement de la page.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a href={`${home}#top`} className="logo" onClick={close}>
            <Hanko size={32} />
            <span className="logo-text">{profile.name}</span>
          </a>
          <nav id="main-nav" className={`nav ${open ? 'nav-open' : ''}`} aria-label="Navigation">
            {links.map((l, i) => (
              <a key={l.href} href={l.href} onClick={close}>
                <span className="nav-index">0{i + 1}</span>
                {l.label}
              </a>
            ))}
            <a href={`${home}#contact`} className="nav-contact" onClick={close}>
              {t.nav.contact}
            </a>
          </nav>
          <div className="header-actions">
            <a
              className="lang-toggle"
              href={pathFor(other, page)}
              hrefLang={other}
              lang={other}
              aria-label={lang === 'fr' ? 'English version' : 'Version française'}
            >
              {other.toUpperCase()}
            </a>
            <button
              className={`menu-toggle ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="main-nav"
              aria-label={t.nav.menu}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      {open && <div className="nav-backdrop" onClick={close} aria-hidden="true" />}
    </>
  )
}
