import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const DANCER_IMG = 'https://salsaflow.no/wp-content/uploads/2026/03/298A8751-scaled.jpg'

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
}

function DayCard({ day, index }) {
  return (
    <motion.div
      className="bg-white rounded p-8 shadow-sm"
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
    >
      <h3 className="font-serif text-2xl font-bold text-salsa-charcoal mb-1">{day.title}</h3>
      <p className="text-sm text-salsa-red font-medium mb-6 flex items-center gap-1">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
        {day.venue}
      </p>
      <div className="space-y-5">
        {day.classes.map((cls, i) => (
          <div key={i} className="border-l-2 border-salsa-gold pl-4">
            <div className="flex items-baseline gap-3 mb-1">
              <span className="font-semibold text-salsa-charcoal text-lg">{cls.time}</span>
              <span className="font-semibold text-salsa-red text-sm">{cls.level}</span>
            </div>
            <p className="text-sm text-salsa-dark/70">{cls.desc}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Timetable() {
  const { t } = useLang()
  const tm = t.timetable

  return (
    <section id="timetable" className="bg-salsa-cream section-pad">
      <div className="container-max">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="tag-label">{tm.tag}</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-salsa-charcoal mb-4">{tm.title}</h2>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-salsa-red bg-salsa-red/10 border border-salsa-red/20 px-4 py-2 rounded">
            📅 {tm.note}
          </p>
        </motion.div>

        {/* Main layout: schedule left, photo right */}
        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          {/* Schedule cards – takes 2/3 */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <DayCard day={tm.tuesday} index={0} />
              <DayCard day={tm.thursday} index={1} />
            </div>

            {/* Prices */}
            <motion.div
              className="bg-salsa-charcoal rounded p-8 text-white"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="font-serif text-2xl font-bold text-salsa-gold mb-6">{tm.prices.title}</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {tm.prices.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-white/10 pb-3">
                    <span className="text-white/80 text-sm">{item.label}</span>
                    <span className="font-semibold text-salsa-gold">{item.price}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-white/60 mb-2">💳 {tm.prices.payment}</p>
              <p className="text-sm text-salsa-gold/80">⭐ {tm.prices.discount}</p>
            </motion.div>
          </div>

          {/* Dancer photo – takes 1/3, full height */}
          <motion.div
            className="relative rounded overflow-hidden lg:min-h-[500px]"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src={DANCER_IMG}
              alt="Salsa dancer at Salsaflow Oslo"
              className="w-full h-auto lg:absolute lg:inset-0 lg:h-full lg:object-cover lg:object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-salsa-charcoal/30 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
