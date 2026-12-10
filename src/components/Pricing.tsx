import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../profile'
import SectionHeading from './SectionHeading'

export default function Pricing() {
  const { t } = useLanguage()
  const p = t.pricing
  const { min, max } = profile.rates
  return (
    <section className="section section-alt" id="pricing">
      <div className="container">
        <SectionHeading index="04" title={p.title} subtitle={p.subtitle} />
        <div className="pricing">
          <div className="pricing-rate">
            <p className="mono-label">{p.rangeLabel}</p>
            <p className="pricing-amount">
              {min} € <span className="pricing-dash">—</span> {max} €{p.unit && <span className="pricing-unit"> {p.unit}</span>}
            </p>
            <div className="pricing-scale" aria-hidden="true">
              <span className="pricing-bar" />
              <span className="pricing-scale-labels">
                <span>{p.scaleLow}</span>
                <span>{p.scaleHigh}</span>
              </span>
            </div>
            <a href="#contact" className="btn btn-primary">
              {t.hero.ctaPrimary} <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <p className="pricing-vat">{p.vat}</p>
          </div>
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
        </div>
      </div>
    </section>
  )
}
