import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebookF, FaInstagram, FaLinkedinIn, FaCheckCircle } from 'react-icons/fa'

const officeInfo = [
  {
    icon: FaPhone,
    label: 'Phone',
    value: '(555) 123-4567',
    href: 'tel:5551234567',
  },
  {
    icon: FaEnvelope,
    label: 'Email',
    value: 'info@aureliarealty.com',
    href: 'mailto:info@aureliarealty.com',
  },
  {
    icon: FaMapMarkerAlt,
    label: 'Office',
    value: '9200 Sunset Blvd, Suite 640\nWest Hollywood, CA 90069',
    href: null,
  },
  {
    icon: FaClock,
    label: 'Business Hours',
    value: 'Mon–Fri: 9:00 AM – 6:00 PM\nSat: 10:00 AM – 4:00 PM\nSun: By Appointment',
    href: null,
  },
]

const socials = [
  { icon: FaFacebookF, label: 'Facebook', href: '#' },
  { icon: FaInstagram, label: 'Instagram', href: '#' },
  { icon: FaLinkedinIn, label: 'LinkedIn', href: '#' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <div>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, #C9A96E 0, #C9A96E 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }}
        />
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="section-label mb-3 text-gold">Aurelia Realty</p>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white">Contact Us</h1>
            <p className="text-white/50 text-sm mt-4">Home · Contact</p>
          </motion.div>
        </div>
      </div>

      {/* ── Contact Split ── */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            {/* Left: Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="section-label mb-3">Get in Touch</p>
              <h2 className="section-title mb-4">Let's Start a Conversation</h2>
              <p className="section-subtitle mb-10">
                Whether you're ready to buy, sell, or just exploring your options — Alexandra is here to help. Reach out and she'll respond within 1 business hour.
              </p>

              <div className="flex flex-col gap-6 mb-10">
                {officeInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-gold" size={15} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">{label}</p>
                      {href ? (
                        <a href={href} className="text-navy font-medium hover:text-gold transition-colors text-sm whitespace-pre-line">{value}</a>
                      ) : (
                        <p className="text-charcoal text-sm whitespace-pre-line font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div>
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-4">Follow Us</p>
                <div className="flex gap-3">
                  {socials.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-charcoal hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-200"
                    >
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-[0_8px_48px_rgba(11,29,58,0.10)] p-8 border border-gray-100"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <FaCheckCircle className="text-emerald-500 mx-auto mb-5" size={52} />
                  <h3 className="font-playfair text-2xl font-bold text-navy mb-3">Message Sent!</h3>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
                    Thank you for reaching out! Alexandra will contact you within 1 business hour.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', message: '' }) }}
                    className="btn-outline-navy mt-8 text-xs"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 className="font-playfair text-2xl font-bold text-navy mb-1">Send a Message</h3>
                  <p className="text-gray-400 text-sm mb-7">We'll get back to you within 1 business hour.</p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                      <label className="text-xs font-semibold text-charcoal uppercase tracking-wide mb-1.5 block">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John & Jane Smith"
                        value={form.name}
                        onChange={(e) => set('name', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-charcoal uppercase tracking-wide mb-1.5 block">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => set('email', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-charcoal uppercase tracking-wide mb-1.5 block">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="(555) 000-0000"
                        value={form.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-charcoal uppercase tracking-wide mb-1.5 block">Message *</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Tell us about your real estate goals..."
                        value={form.message}
                        onChange={(e) => set('message', e.target.value)}
                        className="input-field resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-gold justify-center w-full mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </span>
                      ) : 'Get In Touch'}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Google Maps ── */}
      <section className="bg-cream py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <p className="section-label mb-3">Find Us</p>
            <h2 className="section-title">Our Office Location</h2>
          </motion.div>

          {/* Office card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt className="text-gold" size={18} />
              </div>
              <div>
                <h4 className="font-semibold text-navy">Aurelia Realty — West Hollywood Office</h4>
                <p className="text-gray-500 text-sm">9200 Sunset Blvd, Suite 640, West Hollywood, CA 90069</p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=9200+Sunset+Blvd+West+Hollywood+CA"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-navy text-xs whitespace-nowrap"
            >
              Get Directions
            </a>
          </motion.div>

          {/* Map embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(11,29,58,0.10)] h-96 border border-gray-100"
          >
            <iframe
              title="Aurelia Realty Office Location"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.0127516714427!2d-118.38906082432148!3d34.09005207314553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bb8b0a5e3ef5%3A0x3e2ecfe2c2e5e7f!2s9200%20Sunset%20Blvd%2C%20West%20Hollywood%2C%20CA%2090069!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              style={{ border: 0 }}
              allowFullScreen
            />
          </motion.div>
        </div>
      </section>
    </div>
  )
}
