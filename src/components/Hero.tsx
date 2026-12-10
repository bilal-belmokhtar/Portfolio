import { useLanguage } from '../i18n/LanguageContext'
import { DoodleCode, DoodleSparkles, Squiggle } from './Doodles'

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section className="hero" id="top">
      <DoodleCode className="hero-doodle hero-doodle-left" />
      <DoodleSparkles className="hero-doodle hero-doodle-right" />
      <div className="container hero-inner">
        <span className="badge">
          <span className="dot" /> {t.hero.badge}
        </span>
        <p className="hello">{t.hero.hello}</p>
        <h1>
          {t.hero.title}{' '}
          <span className="highlight">
            {t.hero.highlight}
            <Squiggle />
          </span>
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
