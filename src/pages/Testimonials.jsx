import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft, FaArrowRight } from 'react-icons/fa'
import { testimonials } from '../data/properties'
import CalendlySection from '../components/CalendlySection'

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
)

export default function Testimonials() {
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
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white">Client Testimonials</h1>
            <p className="text-white/50 text-sm mt-4">Home · Testimonials</p>
          </motion.div>
        </div>
      </div>

      {/* ── Summary stats ── */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20"
          >
            {/* Google rating */}
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-3 mb-2">
                <GoogleLogo />
                <span className="text-charcoal font-medium text-sm">Google Reviews</span>
              </div>
              <div className="font-playfair text-5xl font-bold text-navy">4.9</div>
              <div className="flex text-gold gap-0.5 mt-1">
                {Array(5).fill(0).map((_, i) => <FaStar key={i} size={16} />)}
              </div>
            </div>

            <div className="h-16 w-px bg-gray-200 hidden md:block" />

            <div className="flex flex-col items-center">
              <div className="font-playfair text-5xl font-bold text-navy">100+</div>
              <div className="text-charcoal font-medium text-sm mt-1">Happy Clients</div>
              <div className="text-gray-400 text-xs mt-0.5">& Growing</div>
            </div>

            <div className="h-16 w-px bg-gray-200 hidden md:block" />

            <div className="flex flex-col items-center">
              <div className="font-playfair text-5xl font-bold text-navy">98%</div>
              <div className="text-charcoal font-medium text-sm mt-1">Satisfaction Rate</div>
              <div className="text-gray-400 text-xs mt-0.5">Based on Surveys</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Reviews grid ── */}
      <section className="py-20 bg-cream">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="section-label mb-3">5-Star Reviews</p>
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle mt-4 max-w-xl mx-auto">
              Real stories from real clients. Read how Alexandra helped families buy and sell homes with confidence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-7 shadow-[0_4px_24px_rgba(11,29,58,0.07)] hover:shadow-[0_12px_40px_rgba(11,29,58,0.12)] transition-all duration-300 flex flex-col"
              >
                {/* Top: Google logo + stars */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <GoogleLogo />
                    <span className="text-xs text-gray-400 font-medium">Google Review</span>
                  </div>
                  <div className="flex text-gold gap-0.5">
                    {Array(t.rating).fill(0).map((_, j) => <FaStar key={j} size={12} />)}
                  </div>
                </div>

                {/* Quote */}
                <FaQuoteLeft className="text-gold/30 mb-3" size={20} />
                <p className="text-charcoal text-sm leading-relaxed flex-1 mb-6">
                  "{t.text}"
                </p>

                {/* Reviewer */}
                <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-navy text-sm">{t.name}</p>
                    <p className="text-gray-400 text-xs">{t.location} · {t.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leave a Review CTA ── */}
      <section className="py-16 bg-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-4">
              <GoogleLogo />
            </div>
            <h3 className="font-playfair text-3xl font-bold text-navy mb-3">Happy with Your Experience?</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto text-sm">
              Your feedback helps other buyers and sellers find the right agent. Share your experience on Google.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="#" className="btn-navy">Leave a Google Review</a>
              <Link to="/contact" className="btn-outline-navy">Contact Alexandra <FaArrowRight size={11} /></Link>
            </div>
          </motion.div>
        </div>
      </section>

      <CalendlySection />
    </div>
  )
}
