import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../profile'

export default function Header() {
  const { lang, t, toggle } = useLanguage()
  const [open, setOpen] = useState(false)
  const links = [
    { href: '#approach', label: t.nav.approach },
    { href: '#services', label: t.nav.services },
    { href: '#projects', label: t.nav.projects },
    { href: '#experience', label: t.nav.experience },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="logo" aria-label={profile.name}>
          <span className="logo-mark">{profile.initials}</span>
          <span className="logo-text">{profile.name}</span>
        </a>
        <nav className={`nav ${open ? 'nav-open' : ''}`} aria-label="Navigation">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="lang-toggle" onClick={toggle} aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}>
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <button className="menu-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
