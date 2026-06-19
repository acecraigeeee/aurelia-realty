import { motion } from 'framer-motion'
import { FaCalendarAlt, FaPhone } from 'react-icons/fa'

export default function CalendlySection() {
  return (
    <section className="py-24 bg-cream">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label mb-3">Free Consultation</p>
            <h2 className="section-title mb-5">Schedule a Free<br />Consultation</h2>
            <p className="section-subtitle max-w-md mb-8">
              Book a convenient time to discuss buying or selling your property. Alexandra will answer all your questions and create a personalized strategy for your real estate goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => document.getElementById('calendly-widget')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold"
              >
                <FaCalendarAlt size={13} />
                Book Appointment
              </button>
              <a href="tel:5551234567" className="btn-outline-navy">
                <FaPhone size={13} />
                Call Now
              </a>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 flex flex-col gap-3">
              {['No obligation, completely free', '30-minute strategy session', 'In-person or video call'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-gold/15 flex items-center justify-center text-gold text-xs font-bold">✓</span>
                  <span className="text-sm text-charcoal">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Calendly widget */}
          <motion.div
            id="calendly-widget"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(11,29,58,0.10)] overflow-hidden"
          >
            {/* Calendly inline embed placeholder */}
            <div className="bg-navy px-6 py-5">
              <h3 className="font-playfair text-white text-xl font-semibold">Book Your Session</h3>
              <p className="text-white/60 text-sm mt-1">Select a date and time that works for you</p>
            </div>
            <div className="p-6">
              {/* Simulated Calendly UI */}
              <div className="text-center mb-5">
                <p className="text-xs text-gray-400 font-medium tracking-wide uppercase">Select a Day</p>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-4">
                {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
                  <div key={d} className="text-center text-xs text-gray-400 font-medium py-1">{d}</div>
                ))}
                {Array.from({ length: 30 }, (_, i) => i + 1).map(day => {
                  const unavailable = [1,2,7,8,14,15,21,22,28,29].includes(day)
                  const highlighted = [12,17,19,25].includes(day)
                  return (
                    <button
                      key={day}
                      disabled={unavailable}
                      className={`text-xs py-2 rounded-lg font-medium transition-colors ${
                        unavailable ? 'text-gray-200 cursor-not-allowed' :
                        highlighted ? 'bg-gold text-white hover:bg-gold-dark' :
                        'text-navy hover:bg-navy hover:text-white'
                      }`}
                    >
                      {day}
                    </button>
                  )
                })}
              </div>
              <div className="border-t border-gray-100 pt-4">
                <p className="text-xs text-gray-400 font-medium tracking-wide uppercase mb-3">Available Times</p>
                <div className="grid grid-cols-3 gap-2">
                  {['9:00 AM','10:00 AM','11:00 AM','1:00 PM','2:00 PM','3:00 PM'].map(t => (
                    <button key={t} className="text-xs border border-gray-200 text-navy rounded-lg py-2 hover:border-gold hover:text-gold hover:bg-gold/5 transition-colors font-medium">
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-center text-xs text-gray-400 mt-4">
                Powered by{' '}
                <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline font-medium">
                  Calendly
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
