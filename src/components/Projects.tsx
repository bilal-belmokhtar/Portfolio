import { useLanguage } from '../i18n/LanguageContext'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const { t } = useLanguage()
  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <SectionHeading title={t.projects.title} subtitle={t.projects.subtitle} swipe />
        <div className="grid grid-projects carousel">
          {t.projects.items.map((p) => (
            <article key={p.title} className="card project">
              <span className="project-type">{p.type}</span>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
