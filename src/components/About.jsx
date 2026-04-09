import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const BG = 'https://salsaflow.no/wp-content/uploads/2026/03/298A8719-scaled.jpg'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function About() {
  const { t } = useLang()
  const a = t.about

  return (
    <section id="about" className="relative overflow-hidden">
      {/* Top part: light cream */}
      <div className="bg-salsa-cream section-pad">
        <div className="container-max grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="tag-label">{a.tag}</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-salsa-charcoal leading-tight mb-6">
              {a.title}
            </h2>
            <p className="text-lg text-salsa-dark/80 leading-relaxed mb-6">
              {a.body}
            </p>
            <div className="inline-flex items-center gap-2 bg-salsa-red/10 text-salsa-red-dark border border-salsa-red/20 rounded px-4 py-2 text-sm font-medium">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              {a.badge}
            </div>
          </motion.div>

          <motion.div
            className="relative h-80 md:h-96 rounded overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src={BG}
              alt="Salsa class at Salsaflow Oslo – students dancing together"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-salsa-charcoal/40 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
