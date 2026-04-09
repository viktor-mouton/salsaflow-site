import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
}

export default function Testimonials() {
  const { t } = useLang()
  const te = t.testimonials

  return (
    <section id="testimonials" className="bg-salsa-charcoal section-pad">
      <div className="container-max">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="tag-label">{te.tag}</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">{te.title}</h2>
        </motion.div>

        {/* Quote */}
        <motion.div
          className="max-w-3xl mx-auto text-center mb-20"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-salsa-gold text-7xl font-serif leading-none mb-4 select-none" aria-hidden="true">"</div>
          <blockquote className="text-xl md:text-2xl text-white/80 font-light leading-relaxed italic mb-8">
            {te.quote}
          </blockquote>
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-px bg-salsa-gold mb-3" />
            <span className="font-semibold text-white tracking-wider uppercase text-sm">{te.author}</span>
            <span className="text-xs text-white/50 tracking-widest uppercase">{te.role}</span>
          </div>
        </motion.div>

        {/* CTA banner */}
        <motion.p
          className="text-center text-white/60 text-lg max-w-2xl mx-auto mb-16 leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {te.cta}
        </motion.p>

        {/* Audience grid */}
        <div>
          <motion.h3
            className="font-serif text-2xl font-bold text-white text-center mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {te.audience.title}
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {te.audience.items.map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white/5 hover:bg-white/10 border border-white/10 rounded p-6 text-center transition-colors duration-200"
              >
                <div className="text-4xl mb-3" aria-hidden="true">{item.icon}</div>
                <div className="font-semibold text-white mb-1">{item.label}</div>
                <div className="text-xs text-white/50">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
