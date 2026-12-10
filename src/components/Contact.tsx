import { ArrowRight } from 'lucide-react'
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
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>
            {t.contact.cta} <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <p className="contact-area">{t.contact.area}</p>
          <p className="contact-email">
            {t.contact.emailLabel} <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <Enso className="contact-enso" />
      </div>
    </section>
  )
}
