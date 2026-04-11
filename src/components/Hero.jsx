import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const HERO_IMG = 'https://salsaflow.no/wp-content/uploads/2026/03/9b45f58e-784b-4722-8410-51371838b5fc.jpg'
const LOGO = '/Salsalogo-410x410.png'

export default function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-salsa-charcoal via-[#1f0a08] to-salsa-red-dark overflow-hidden"
      aria-label="Hero section"
    >
      {/* Full-width background image */}
      <motion.img
        src={HERO_IMG}
        alt="Salsa dancers at Salsaflow Oslo"
        className="absolute inset-0 w-full h-full object-cover object-[50%_45%]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />
      {/* Gradient overlay so left content stays readable */}
      <div className="absolute inset-0 bg-gradient-to-l from-salsa-charcoal/45 via-salsa-charcoal/20 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 w-full py-24 md:py-0 min-h-screen flex items-center">
        {/* Left: Logo + subtitle + CTAs */}
        <div className="flex flex-col justify-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-4 drop-shadow-lg">
            Salsaflow <span className="block md:inline">Oslo</span>
          </h1>
          <motion.img
            src={LOGO}
            alt="Salsaflow Oslo"
            width={410}
            height={410}
            className="mb-8 self-start w-[min(112px,36%)] md:w-[min(224px,100%)]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />

          <motion.p
            className="text-xl md:text-2xl text-white/85 font-light leading-relaxed mb-10 max-w-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {h.subtitle}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <a
              href="#timetable"
              className="bg-salsa-red hover:bg-salsa-red-dark text-white font-semibold px-8 py-4 rounded-sm tracking-wide transition-all duration-200 hover:shadow-lg hover:shadow-salsa-red/30 hover:-translate-y-0.5 text-center"
            >
              {h.cta_primary}
            </a>
            <a
              href="#contact"
              className="border border-white/50 hover:border-salsa-gold text-white hover:text-salsa-gold font-semibold px-8 py-4 rounded-sm tracking-wide transition-all duration-200 hover:-translate-y-0.5 text-center"
            >
              {h.cta_secondary}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        aria-hidden="true"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  )
}
