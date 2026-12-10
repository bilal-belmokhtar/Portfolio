import { useLanguage } from '../i18n/LanguageContext'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function Approach() {
  const { t } = useLanguage()
  return (
    <section className="section section-alt" id="approach">
      <div className="container">
        <div className="approach-layout">
          <div className="approach-intro">
            <SectionHeading index="01" title={t.approach.title} />
            {t.approach.intro.map((p, i) => (
              <p key={i} className={i === t.approach.intro.length - 1 ? 'approach-promise' : undefined}>
                {p}
              </p>
            ))}
          </div>
          <div className="pillars">
            {t.approach.items.map((p) => (
              <article key={p.title} className="pillar">
                <div className="pillar-icon">
                  <Icon name={p.icon} size={20} />
                </div>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
