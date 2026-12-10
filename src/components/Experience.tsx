import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../profile'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const { t } = useLanguage()
  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <SectionHeading index="06" title={t.experience.title} subtitle={t.experience.subtitle} />
        <div className="experience-layout">
          <ol className="timeline">
            {t.experience.items.map((e) => (
              <li key={e.period + e.role}>
                <span className="timeline-period">{e.period}</span>
                <h3>{e.role}</h3>
                <span className="timeline-company">{e.company}</span>
                <p>{e.description}</p>
              </li>
            ))}
          </ol>
          <div className="skills">
            <h3>{t.experience.skillsTitle}</h3>
            {Object.entries(profile.skills).map(([category, items]) => (
              <div key={category} className="skill-group">
                <h4>{category}</h4>
                <ul className="tags">
                  {items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
