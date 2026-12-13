import { useLanguage } from '../i18n/LanguageContext'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const { t } = useLanguage()
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading index="05" title={t.projects.title} subtitle={t.projects.subtitle} swipe />
        <div className="grid grid-projects carousel">
          {t.projects.items.map((p, i) => (
            <article key={p.title} className="project">
              <div className="project-cover" style={{ backgroundColor: p.cover }}>
                <span className="project-cover-icon">
                  <Icon name={p.icon} size={34} />
                </span>
                <span className="project-type">{p.type}</span>
                <span className="project-num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              {p.image && (
                <img
                  className="project-shot"
                  src={`${import.meta.env.BASE_URL}${p.image}`}
                  alt={p.title}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="checklist project-highlights">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <ul className="tags">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {p.link && (
                  <a className="project-link" href={p.link} target="_blank" rel="noreferrer">
                    {t.projects.viewProject} →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
