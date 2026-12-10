import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../profile'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

const euros = (n: number, lang: string) => (lang === 'fr' ? `${n.toLocaleString('fr-FR')} €` : `€${n.toLocaleString('en-US')}`)

export default function Pricing() {
  const { lang, t } = useLanguage()
  const p = t.pricing
  return (
    <section className="section section-alt" id="pricing">
      <div className="container">
        <SectionHeading index="04" title={p.title} subtitle={p.subtitle} />
        <div className="price-grid">
          {p.offers.map((o) => (
            <article key={o.title} className={`price-card${o.featured ? ' is-featured' : ''}`}>
              {o.featured && <span className="price-badge">{p.popular}</span>}
              <span className="price-icon">
                <Icon name={o.icon} size={22} />
              </span>
              <h3>{o.title}</h3>
              <p className="price-amount">
                {o.price ? (
                  <>
                    <span className="price-from">{p.from}</span>
                    {euros(profile.prices[o.price], lang)}
                  </>
                ) : (
                  p.onQuote
                )}
              </p>
              <p className="price-desc">{o.description}</p>
              <ul className="checklist">
                {o.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="pricing-footer">
          <div className="pricing-details">
            <div>
              <h3>{p.factorsTitle}</h3>
              <ul className="checklist">
                {p.factors.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{p.includedTitle}</h3>
              <ul className="checklist">
                {p.included.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pricing-cta">
            <a href="#contact" className="btn btn-primary">
              {t.hero.ctaPrimary} <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <p className="pricing-vat">{p.vat}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
