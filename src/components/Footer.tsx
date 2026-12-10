import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../profile'
import { Hanko } from './Zen'

export default function Footer() {
  const { t } = useLanguage()
  const nav = [
    { href: '#approach', label: t.nav.approach },
    { href: '#services', label: t.nav.services },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#projects', label: t.nav.projects },
    { href: '#experience', label: t.nav.experience },
    { href: '#contact', label: t.nav.contact },
  ]
  const socials = [
    { label: 'LinkedIn', href: profile.links.linkedin },
    { label: 'GitHub', href: profile.links.github },
    { label: 'Malt', href: profile.links.malt },
  ].filter((s) => s.href)

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-tagline">{t.footer.tagline}</p>
        <div className="footer-grid">
          <div className="footer-brand">
            <Hanko size={44} />
            <div>
              <p className="footer-logo">{profile.name}</p>
              <p className="footer-copy">
                © {new Date().getFullYear()} · {t.footer.rights}
              </p>
              <p className="footer-legal">
                <a href="#/mentions-legales">{t.footer.legal}</a>
                <span aria-hidden="true"> · </span>
                <a href="#/confidentialite">{t.footer.privacy}</a>
              </p>
            </div>
          </div>
          <div>
            <h4>{t.footer.navTitle}</h4>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{t.footer.followTitle}</h4>
            <ul>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
