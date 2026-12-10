import { ArrowRight, Phone } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../profile'
import SectionHeading from './SectionHeading'
import { Enso } from './Zen'

export default function Contact() {
  const { t } = useLanguage()
  return (
    <section className="section" id="contact">
      <div className="container contact">
        <div className="contact-text">
          <SectionHeading index="07" title={t.contact.title} />
          <p>{t.contact.subtitle}</p>
          <div className="contact-actions">
            <a className="btn btn-primary" href={`tel:${profile.phoneIntl}`}>
              <Phone size={16} strokeWidth={1.5} aria-hidden="true" /> {t.contact.call}
            </a>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
              {t.contact.cta} <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
          <p className="contact-area">{t.contact.area}</p>
          <p className="contact-email">
            {t.contact.phoneLabel} <a href={`tel:${profile.phoneIntl}`}>{profile.phone}</a>
            <br />
            {t.contact.emailLabel} <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <Enso className="contact-enso" />
      </div>
    </section>
  )
}
