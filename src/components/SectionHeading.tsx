import { useLanguage } from '../i18n/LanguageContext'

export default function SectionHeading({ title, subtitle, swipe = false }: { title: string; subtitle: string; swipe?: boolean }) {
  const { t } = useLanguage()
  return (
    <div className="section-heading">
      <h2 className="script-title">{title}</h2>
      <p>{subtitle}</p>
      {swipe && <p className="swipe-hint">{t.nav.swipeHint}</p>}
    </div>
  )
}
