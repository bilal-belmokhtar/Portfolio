import { useLanguage } from '../i18n/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section className="hero" id="top">
      <div className="container">
        <span className="badge">
          <span className="dot" /> {t.hero.badge}
        </span>
        <h1>
          {t.hero.title} <span className="gradient">{t.hero.highlight}</span>
        </h1>
        <p className="lead">{t.hero.subtitle}</p>
        <div className="hero-ctas">
          <a href="#contact" className="btn btn-primary">{t.hero.ctaPrimary}</a>
          <a href="#projects" className="btn btn-ghost">{t.hero.ctaSecondary}</a>
        </div>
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
