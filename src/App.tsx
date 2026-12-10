import Header from './components/Header'
import Hero from './components/Hero'
import Approach from './components/Approach'
import Services from './components/Services'
import AiSection from './components/AiSection'
import Pricing from './components/Pricing'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ContactFab from './components/ContactFab'
import LegalPage from './components/LegalPage'
import NotFound from './components/NotFound'
import BackToTop from './components/BackToTop'
import { useLanguage } from './i18n/LanguageContext'

export default function App() {
  const { page } = useLanguage()
  return (
    <>
      <Header />
      {page === 'home' ? (
        <>
          <main>
            <Hero />
            <Approach />
            <Services />
            <AiSection />
            <Pricing />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <ContactFab />
        </>
      ) : page === 'not-found' ? (
        <NotFound />
      ) : (
        <LegalPage page={page} />
      )}
      <Footer />
      <BackToTop />
    </>
  )
}
