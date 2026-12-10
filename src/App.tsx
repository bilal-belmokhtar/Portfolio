import Header from './components/Header'
import Hero from './components/Hero'
import Approach from './components/Approach'
import Services from './components/Services'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ContactFab from './components/ContactFab'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Approach />
        <Services />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ContactFab />
    </>
  )
}
