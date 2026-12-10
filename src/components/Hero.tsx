import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { Enso, Hanko } from './Zen'

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="mono-label">
            <span className="dot" /> {t.hero.badge}
          </p>
          <p className="hello">
            <span className="code-comment">//</span> {t.hero.hello}
          </p>
          <h1>
            {t.hero.title} <em>{t.hero.highlight}</em>
          </h1>
          <p className="lead">{t.hero.subtitle}</p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">
              {t.hero.ctaPrimary} <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a href="#projects" className="btn btn-ghost">{t.hero.ctaSecondary}</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="wood-panel">
            <Enso />
          </div>
          <Hanko size={64} className="hero-hanko" />
        </div>
      </div>
      <div className="container">
        <dl className="stats">
          {t.hero.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
