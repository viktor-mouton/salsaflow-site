import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.15 } }),
}

const REVIEWS = [
  {
    author: 'Aleksander Elvebakk',
    text: 'Of the three salsa schools in Oslo I have tried, this is the best one.',
  },
  {
    author: 'Olivia T',
    text: "Daniel's teaching is focused on connection, flow and creating a great community. If you are looking for a good vibe, a kind and cheerful community and great Salsa dancing, join Salsaflow! I always go home with a smile on my face. \u{1F60A}",
  },
  {
    author: 'Viktor Mouton',
    text: "I really didn't know how to dance before going to salsaflow. But Daniel, our instructor, is a fantastic teacher, and made us do moves that I couldn't imagine doing before! I recommend it at all cost for all non-dancers out there, Daniel will open you a new door of dancing possibilities.",
  },
]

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

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.author}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-[#1c1c1c]/90 hover:bg-[#242424]/95 border border-white/10 hover:border-salsa-gold/40 rounded p-8 flex flex-col gap-4 transition-colors duration-200"
            >
              <div className="text-salsa-gold text-5xl font-serif leading-none select-none" aria-hidden="true">"</div>
              <p className="text-white/70 text-sm leading-relaxed italic flex-1">{review.text}</p>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold tracking-widest uppercase text-salsa-gold/70 block mb-0.5">via Google</span>
                  <h3 className="font-serif font-bold text-white">{review.author}</h3>
                </div>
                <div className="text-salsa-gold text-sm" aria-label="5 stars">★★★★★</div>
              </div>
            </motion.div>
          ))}
        </div>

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
                variants={cardVariants}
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
