import { HelmetProvider } from 'react-helmet-async'
import { LanguageProvider } from './context/LanguageContext'
import SEOHead from './seo/SEOHead'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Instructor from './components/Instructor'
import Services from './components/Services'
import Timetable from './components/Timetable'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <SEOHead />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Instructor />
          <Services />
          <Timetable />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </LanguageProvider>
    </HelmetProvider>
  )
}
