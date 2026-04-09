import { useState, useEffect } from 'react'
import { useLang } from '../context/LanguageContext'

const LOGO = 'https://salsaflow.no/wp-content/uploads/2026/03/Salsalogo-339x339.png'

export default function Navbar() {
  const { t, lang, toggleLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { key: 'about', href: '#about' },
    { key: 'instructor', href: '#instructor' },
    { key: 'offer', href: '#offer' },
    { key: 'timetable', href: '#timetable' },
    { key: 'testimonials', href: '#testimonials' },
    { key: 'contact', href: '#contact' },
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-salsa-charcoal/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 shrink-0">
          <img
            src={LOGO}
            alt="Salsaflow Oslo logo"
            width={60}
            height={60}
            className="rounded-full bg-white"
          />
          <span className="font-serif font-bold text-white text-lg tracking-wide">Salsaflow</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-white/80">
          {links.map(link => (
            <li key={link.key}>
              <a
                href={link.href}
                className="hover:text-salsa-gold transition-colors duration-200"
              >
                {t.nav[link.key]}
              </a>
            </li>
          ))}
        </ul>

        {/* Lang switcher + hamburger */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLang}
            aria-label={lang === 'en' ? 'Switch to Norwegian (NO)' : 'Switch to English (EN)'}
            className="text-xs font-semibold tracking-widest text-white/70 hover:text-salsa-gold border border-white/20 hover:border-salsa-gold rounded px-2 py-1 transition-all duration-200"
          >
            {lang === 'en' ? 'NO' : 'EN'}
          </button>
          <button
            className="md:hidden text-white p-1"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-salsa-charcoal/98 backdrop-blur-sm px-6 pb-6 pt-2">
          <ul className="flex flex-col gap-4 text-white/90 text-sm font-medium">
            {links.map(link => (
              <li key={link.key}>
                <a href={link.href} onClick={closeMenu} className="block hover:text-salsa-gold transition-colors">
                  {t.nav[link.key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
