import { Fragment, useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { legalContent, todoLabel, type LegalPageId } from '../i18n/legal'
import { profile } from '../profile'

// Rend cliquables les URL et l'adresse email présentes dans un texte.
function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.]+)/g)
  return (
    <>
      {parts.map((part, i) => {
        if (/^https?:\/\//.test(part)) {
          return (
            <a key={i} href={part} target="_blank" rel="noreferrer">
              {part.replace(/^https?:\/\//, '')}
            </a>
          )
        }
        if (part === profile.email) {
          return (
            <a key={i} href={`mailto:${part}`}>
              {part}
            </a>
          )
        }
        return <Fragment key={i}>{part}</Fragment>
      })}
    </>
  )
}

export default function LegalPage({ page }: { page: LegalPageId }) {
  const { lang, t } = useLanguage()
  const c = legalContent[lang][page]

  useEffect(() => {
    document.title = `${c.title} — ${profile.name}`
    return () => {
      document.title = `${profile.name} — ${lang === 'fr' ? 'Développeur freelance' : 'Freelance developer'}`
    }
  }, [c.title, lang])

  return (
    <main className="legal">
      <div className="container legal-inner">
        <a href="#top" className="legal-back">
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" /> {t.footer.back}
        </a>
        <h1>{c.title}</h1>
        <p className="legal-updated">{c.updated}</p>
        {c.intro && <p className="legal-intro">{c.intro}</p>}
        {c.sections.map((s) => (
          <section key={s.title} className="legal-section">
            <h2>{s.title}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p}>
                <Linkify text={p} />
              </p>
            ))}
            {s.list && (
              <ul className="checklist">
                {s.list.map((li) => (
                  <li key={li}>
                    <Linkify text={li} />
                  </li>
                ))}
              </ul>
            )}
            {s.rows && (
              <dl className="legal-rows">
                {s.rows.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value ? <Linkify text={value} /> : <span className="legal-todo">{todoLabel[lang]}</span>}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        ))}
      </div>
    </main>
  )
}
