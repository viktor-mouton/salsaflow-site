import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const BG = 'https://salsaflow.no/wp-content/uploads/2026/03/298A8725-scaled.jpg'

const ICONS = {
  group: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>
  ),
  private: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
    </svg>
  ),
  custom: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
    </svg>
  ),
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15 },
  }),
}

export default function Services() {
  const { t } = useLang()
  const s = t.services

  const cards = [
    { key: 'group', data: s.group, icon: ICONS.group },
    { key: 'private', data: s.private, icon: ICONS.private },
    { key: 'custom', data: s.custom, icon: ICONS.custom },
  ]

  return (
    <section id="offer" className="relative overflow-hidden">
      {/* Background image with dark overlay */}
      <div
        className="absolute inset-0 bg-cover"
        style={{ backgroundImage: `url(${BG})`, backgroundPosition: 'center 30%' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-salsa-charcoal/62" />

      <div className="relative z-10 section-pad">
        <div className="container-max">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="tag-label">{s.tag}</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">{s.title}</h2>
            <p className="text-white/60 max-w-xl mx-auto">{s.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {cards.map(({ key, data, icon }, i) => (
              <motion.div
                key={key}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-[#1c1c1c]/90 hover:bg-[#242424]/95 border border-white/10 hover:border-salsa-gold/40 rounded p-8 flex flex-col gap-4 transition-colors duration-200"
              >
                <div className="text-salsa-gold">{icon}</div>
                <div>
                  <span className="text-xs font-semibold tracking-widest uppercase text-salsa-gold/70 block mb-1">
                    {data.badge}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white">{data.title}</h3>
                </div>
                <ul className="space-y-2 mt-2">
                  {data.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-white/70">
                      <span className="text-salsa-gold shrink-0 mt-0.5">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-auto text-sm font-semibold text-salsa-gold hover:text-salsa-gold-light underline underline-offset-4 transition-colors"
                >
                  ↗ {t.nav.contact}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
