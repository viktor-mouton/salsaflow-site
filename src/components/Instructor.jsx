import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const DANIEL_PHOTO = 'https://salsaflow.no/wp-content/uploads/2026/03/298A8691-scaled.jpg'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
}

export default function Instructor() {
  const { t } = useLang()
  const ins = t.instructor

  return (
    <section id="instructor" className="bg-salsa-charcoal section-pad">
      <div className="container-max">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Photo */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative overflow-hidden rounded">
              <img
                src={DANIEL_PHOTO}
                alt={ins.alt}
                className="w-full object-cover object-top max-h-[600px]"
                loading="lazy"
              />
              {/* Gold accent bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-salsa-gold" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-salsa-red text-white px-4 py-3 rounded shadow-xl text-sm font-semibold">
              15+ years dancing
            </div>
          </motion.div>

          {/* Text */}
          <div>
            <motion.span
              className="tag-label"
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              {ins.tag}
            </motion.span>

            <motion.h2
              className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight mb-1"
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              {ins.title}
            </motion.h2>

            <motion.p
              className="text-salsa-gold font-medium mb-6"
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              {ins.subtitle}
            </motion.p>

            {[ins.bio1, ins.bio2, ins.bio3].map((bio, i) => (
              <motion.p
                key={i}
                className="text-white/70 leading-relaxed mb-4"
                custom={3 + i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                {bio}
              </motion.p>
            ))}

            <motion.ul
              className="mt-6 space-y-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
            >
              {ins.credentials.map((c, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3 text-sm text-white/80"
                  variants={fadeUp}
                >
                  <span className="mt-0.5 text-salsa-gold shrink-0">✓</span>
                  {c}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  )
}
