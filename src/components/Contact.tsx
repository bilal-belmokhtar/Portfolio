import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../profile'
import { DoodleRocket } from './Doodles'

export default function Contact() {
  const { t } = useLanguage()
  return (
    <section className="section" id="contact">
      <div className="container contact">
        <div className="contact-text">
          <h2 className="script-title">{t.contact.title}</h2>
          <p>{t.contact.subtitle}</p>
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>{t.contact.cta}</a>
          <p className="contact-email">
            {t.contact.emailLabel} <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <DoodleRocket className="contact-doodle" />
      </div>
    </section>
  )
}
