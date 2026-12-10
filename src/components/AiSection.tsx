import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

// Section dédiée à l'expertise IA : agents, optimisation des tokens,
// pertinence des réponses et automatisation de bout en bout.
export default function AiSection() {
  const { t } = useLanguage()
  const ai = t.ai
  return (
    <section className="section section-ai" id="ai">
      <div className="container">
        <SectionHeading index="03" title={ai.title} subtitle={ai.subtitle} />
        <div className="ai-layout">
          <div className="ai-grid">
            {ai.items.map((item) => (
              <article key={item.title} className="ai-item">
                <span className="ai-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <figure className="ai-pipeline">
            <figcaption>
              <span className="code-comment">//</span> {ai.pipelineTitle}
            </figcaption>
            <ol>
              {ai.pipeline.map((p, i) => (
                <li key={p.step}>
                  <span className="ai-step-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ai-step">{p.step}()</span>
                  <span className="ai-step-detail">{p.detail}</span>
                </li>
              ))}
            </ol>
            <a href="#contact" className="btn btn-light">
              {ai.cta} <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </figure>
        </div>
      </div>
    </section>
  )
}
