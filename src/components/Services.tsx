import { useLanguage } from '../i18n/LanguageContext'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function Services() {
  const { t } = useLanguage()
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading index="02" title={t.services.title} subtitle={t.services.subtitle} />
        <div className="audience">
          <h3 className="audience-title">{t.services.audienceTitle}</h3>
          <ul className="audience-list">
            {t.services.audience.map((a) => (
              <li key={a.title}>
                <span className="audience-icon">
                  <Icon name={a.icon} size={20} />
                </span>
                <div>
                  <strong>{a.title}</strong>
                  <p>{a.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="swipe-hint">{t.nav.swipeHint}</p>
        <div className="grid grid-services carousel">
          {t.services.items.map((s, i) => (
            <article key={s.title} className={`card${s.featured ? ' card-featured' : ''}`}>
              <div className="card-top">
                <span className="card-icon">
                  <Icon name={s.icon} size={22} />
                </span>
                <span className="card-num">{String(i + 1).padStart(2, '0')}</span>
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
