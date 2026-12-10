import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../profile'

export default function Contact() {
  const { t } = useLanguage()
  const socials = [
    { label: 'LinkedIn', href: profile.links.linkedin },
    { label: 'GitHub', href: profile.links.github },
    { label: 'Malt', href: profile.links.malt },
  ].filter((s) => s.href)

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-card">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.subtitle}</p>
          <a className="btn btn-light" href={`mailto:${profile.email}`}>{t.contact.cta}</a>
          <p className="contact-email">
            {t.contact.emailLabel} <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <ul className="socials">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
