import { ArrowRight, LifeBuoy, Zap } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../profile'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

const euros = (n: number, lang: string) => (lang === 'fr' ? `${n.toLocaleString('fr-FR')} €` : `€${n.toLocaleString('en-US')}`)

const discounted = (n: number) => Math.round((n * (100 - profile.flashDiscount)) / 100)

export default function Pricing() {
  const { lang, t } = useLanguage()
  const p = t.pricing
  const pct = (s: string) => s.replace('{n}', String(profile.flashDiscount))
  return (
    <section className="section section-alt" id="pricing">
      <div className="container">
        <SectionHeading index="02" title={p.title} subtitle={p.subtitle} />
        <div className="flash-offer">
          <span className="flash-badge">
            <Zap size={14} strokeWidth={1.8} aria-hidden="true" /> {p.flash.badge}
          </span>
          <div>
            <p className="flash-title">{pct(p.flash.title)}</p>
            <p className="flash-text">{pct(p.flash.text)}</p>
          </div>
        </div>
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
                    {euros(discounted(profile.prices[o.price]), lang)}
                    <span className="price-was">
                      {p.flash.was} <s>{euros(profile.prices[o.price], lang)}</s>
                    </span>
                  </>
                ) : (
                  <>
                    {p.onQuote}
                    <span className="price-was">{pct(p.flash.quote)}</span>
                  </>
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
        <div className="maintenance">
          <div className="maintenance-main">
            <p className="maintenance-label">
              <LifeBuoy size={16} strokeWidth={1.6} aria-hidden="true" /> {p.maintenance.label}
            </p>
            <h3>{p.maintenance.title.replace('{m}', String(profile.maintenance.freeMonths))}</h3>
            <p className="maintenance-text">{p.maintenance.text}</p>
            <p className="maintenance-price">
              <span className="price-from">{p.maintenance.then}</span>
              {euros(profile.maintenance.monthly, lang)} <small>{p.maintenance.perMonth}</small>
            </p>
          </div>
          <ul className="checklist">
            {p.maintenance.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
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
