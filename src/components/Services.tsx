import { useLanguage } from '../i18n/LanguageContext'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function Services() {
  const { t } = useLanguage()
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading title={t.services.title} subtitle={t.services.subtitle} swipe />
        <div className="grid grid-services carousel">
          {t.services.items.map((s) => (
            <article key={s.title} className={`card${s.featured ? ' card-featured' : ''}`}>
              <div className="card-icon">
                <Icon name={s.icon} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <ul className="checklist">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
