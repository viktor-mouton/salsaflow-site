import { motion } from 'framer-motion'
import { useForm, ValidationError } from '@formspree/react'
import { useLang } from '../context/LanguageContext'

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
}

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  const [state, handleSubmit] = useForm("xrerglkd")

  return (
    <section id="contact" className="bg-salsa-cream section-pad">
      <div className="container-max">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="tag-label">{c.tag}</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-salsa-charcoal">{c.title}</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="bg-salsa-red/10 rounded p-3 mt-1">
                <svg className="w-5 h-5 text-salsa-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-salsa-red/80 mb-1">{c.address_label}</p>
                <p className="font-medium text-salsa-charcoal">{c.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-salsa-red/10 rounded p-3 mt-1">
                <svg className="w-5 h-5 text-salsa-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-salsa-red/80 mb-1">{c.phone_label}</p>
                <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="font-medium text-salsa-charcoal hover:text-salsa-red transition-colors">
                  {c.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-salsa-red/10 rounded p-3 mt-1">
                <svg className="w-5 h-5 text-salsa-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-salsa-red/80 mb-1">{c.email_label}</p>
                <a href={`mailto:${c.email}`} className="font-medium text-salsa-charcoal hover:text-salsa-red transition-colors">
                  {c.email}
                </a>
              </div>
            </div>

            {/* Embedded map */}
            <div className="rounded overflow-hidden border border-salsa-dark/10 mt-2">
              <iframe
                title="Salsaflow Oslo location"
                src="https://maps.google.com/maps?q=Ebbells+gate+1,+Oslo,+Norway&output=embed&z=15"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            {state.succeeded ? (
              <div className="bg-salsa-red/10 border border-salsa-red/30 rounded p-8 text-center">
                <div className="text-4xl mb-3">✓</div>
                <p className="font-semibold text-salsa-red text-lg">Message sent!</p>
                <p className="text-sm text-salsa-dark/70 mt-1">We'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" aria-label="Contact form">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-salsa-dark mb-1">
                    {c.form.name} *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    className="w-full border border-salsa-dark/20 rounded px-4 py-3 text-sm bg-white focus:outline-none focus:border-salsa-red focus:ring-1 focus:ring-salsa-red transition"
                    placeholder={c.form.name}
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="text-xs text-salsa-red mt-1" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-salsa-dark mb-1">
                    {c.form.email} *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    className="w-full border border-salsa-dark/20 rounded px-4 py-3 text-sm bg-white focus:outline-none focus:border-salsa-red focus:ring-1 focus:ring-salsa-red transition"
                    placeholder={c.form.email}
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-xs text-salsa-red mt-1" />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-salsa-dark mb-1">
                    {c.form.message} *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    className="w-full border border-salsa-dark/20 rounded px-4 py-3 text-sm bg-white focus:outline-none focus:border-salsa-red focus:ring-1 focus:ring-salsa-red transition resize-none"
                    placeholder={c.form.message}
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-xs text-salsa-red mt-1" />
                </div>
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full bg-salsa-red hover:bg-salsa-red-dark text-white font-semibold py-4 rounded tracking-wide transition-all duration-200 hover:shadow-lg hover:shadow-salsa-red/30 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {c.form.submit}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
