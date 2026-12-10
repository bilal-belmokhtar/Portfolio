import { useLanguage } from '../i18n/LanguageContext'

export default function SectionHeading({ index, title, subtitle, swipe = false }: { index: string; title: string; subtitle?: string; swipe?: boolean }) {
  const { t } = useLanguage()
  return (
    <div className="section-heading">
      <p className="section-index">
        <span>{index}</span>
        <span className="section-rule" />
      </p>
      <h2>{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      {swipe && <p className="swipe-hint">{t.nav.swipeHint}</p>}
    </div>
  )
}
