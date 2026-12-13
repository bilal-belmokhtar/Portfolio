import { ArrowRight, Check, Phone, Zap } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../profile'

const flashPrice = (n: number) => Math.round((n * (100 - profile.flashDiscount)) / 100)

export default function Hero() {
  const { lang, t } = useLanguage()
  const n = String(profile.flashDiscount)
  const price = flashPrice(profile.prices.showcase)
  const priceText = lang === 'fr' ? `${price.toLocaleString('fr-FR')}\u00a0€` : `€${price.toLocaleString('en-US')}`
  const fill = (s: string) => s.replace('{n}', n).replace('{price}', priceText)
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-text">
          <p className="mono-label">
            <span className="dot" /> {t.hero.badge}
          </p>
          <p className="hello">
            <span className="code-comment">//</span> {t.hero.hello}
          </p>
          <h1>
            {t.hero.title} <em>{fill(t.hero.highlight)}</em>
          </h1>
          <p className="lead">{t.hero.subtitle}</p>
          <ul className="hero-points">
            {t.hero.points.map((pt) => (
              <li key={pt}>
                <Check size={16} strokeWidth={2} aria-hidden="true" /> {pt}
              </li>
            ))}
          </ul>
          <a href="#pricing" className="hero-flash">
            <Zap size={14} strokeWidth={1.8} aria-hidden="true" /> {fill(t.hero.flash)}
          </a>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">
              {t.hero.ctaPrimary} <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a href={`tel:${profile.phoneIntl}`} className="btn btn-ghost">
              <Phone size={16} strokeWidth={1.5} aria-hidden="true" /> {profile.phone}
            </a>
          </div>
        </div>
      </div>
      <div className="container">
        <dl className="stats">
          {t.hero.stats.map((s) => (
            <div key={s.label}>
              <dt>{fill(s.value)}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
