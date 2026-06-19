import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaArrowRight, FaCheck, FaMapMarkerAlt } from 'react-icons/fa'
import AnimatedCounter from '../components/AnimatedCounter'

const stats = [
  { end: 250, suffix: '+', label: 'Homes Sold', sub: 'Throughout LA Area' },
  { end: 98, suffix: '%', label: 'Client Satisfaction', sub: 'Based on Reviews' },
  { end: 10, suffix: '+', label: 'Years Experience', sub: 'In Luxury Real Estate' },
  { end: 4.9, suffix: '★', label: 'Google Rating', sub: '100+ Reviews', decimals: 1 },
]

const certifications = [
  'National Association of Realtors (NAR)',
  'Certified Residential Specialist (CRS)',
  'Accredited Buyer Representative (ABR)',
  'Luxury Home Marketing Specialist',
  'Certified Negotiation Expert (CNE)',
  'California Association of Realtors (CAR)',
]

const areas = [
  'Beverly Hills', 'Bel Air', 'Malibu', 'Santa Monica',
  'Brentwood', 'Pacific Palisades', 'Calabasas', 'Sherman Oaks',
  'Studio City', 'Encino', 'Pasadena', 'Los Angeles',
]

export default function About() {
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
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white">About the Agent</h1>
            <p className="text-white/50 text-sm mt-4">Home · About the Agent</p>
          </motion.div>
        </div>
      </div>

      {/* ── Agent Profile ── */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(11,29,58,0.18)]">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"
                  alt="Alexandra Whitmore, Realtor"
                  className="w-full h-auto object-cover"
                />
                {/* Gold accent border */}
                <div className="absolute inset-0 rounded-2xl border border-gold/20" />
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-6 -right-6 bg-navy text-white rounded-2xl p-5 shadow-xl hidden md:block"
              >
                <div className="font-playfair text-3xl font-bold text-gold">10+</div>
                <div className="text-sm font-medium mt-0.5">Years of Excellence</div>
                <div className="text-white/50 text-xs mt-0.5">in Luxury Real Estate</div>
              </motion.div>

              {/* Decorative element */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-gold/30 rounded-2xl -z-10" />
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="section-label mb-3">Your Agent</p>
              <h2 className="section-title mb-2">Alexandra Whitmore</h2>
              <p className="text-gold font-medium text-base mb-6">Licensed Realtor · DRE #01234567</p>

              <div className="space-y-4 text-charcoal leading-relaxed text-sm mb-8">
                <p>
                  With over a decade of experience in Greater Los Angeles luxury real estate, Alexandra Whitmore has built a reputation for exceptional service, market expertise, and unwavering dedication to her clients' success.
                </p>
                <p>
                  A Beverly Hills native, Alexandra combines intimate local knowledge with a global marketing approach to help buyers discover their dream homes and assist sellers in achieving maximum value. Her client-first philosophy and transparent communication style have earned her a loyal following of repeat clients and referrals.
                </p>
                <p>
                  When you work with Alexandra, you gain not just a realtor but a trusted advisor who will guide you every step of the journey — from initial consultation through closing and beyond.
                </p>
              </div>

              {/* Areas served */}
              <div className="mb-7">
                <h4 className="font-semibold text-navy text-sm mb-3 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-gold" size={13} />
                  Areas Served
                </h4>
                <div className="flex flex-wrap gap-2">
                  {areas.map((area) => (
                    <span key={area} className="text-xs bg-beige text-charcoal px-3 py-1.5 rounded-full font-medium">{area}</span>
                  ))}
                </div>
              </div>

              {/* Social icons */}
              <div className="flex items-center gap-3 mb-8">
                {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-charcoal hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-200">
                    <Icon size={13} />
                  </a>
                ))}
              </div>

              <Link to="/contact" className="btn-gold">
                Get in Touch <FaArrowRight size={11} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-20 bg-navy">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">By the Numbers</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white">A Track Record of Success</h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/8 hover:border-gold/30 transition-all duration-300"
              >
                <div className="font-playfair text-4xl md:text-5xl font-bold text-gold mb-2">
                  <AnimatedCounter end={s.end} suffix={s.suffix} decimals={s.decimals || 0} />
                </div>
                <div className="text-white font-semibold text-sm">{s.label}</div>
                <div className="text-white/40 text-xs mt-1">{s.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section className="py-20 bg-cream">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="section-label mb-3">Credentials</p>
            <h2 className="section-title">Certifications & Affiliations</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm"
              >
                <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
                  <FaCheck className="text-gold" size={12} />
                </div>
                <span className="text-sm text-charcoal font-medium">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <p className="section-label mb-4">Ready to Work Together?</p>
            <h2 className="section-title mb-5 max-w-lg mx-auto">Let's Find Your Perfect Home</h2>
            <p className="section-subtitle max-w-md mx-auto mb-10">
              Schedule a free consultation and let Alexandra guide you through buying or selling with confidence.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="btn-gold">Get in Touch</Link>
              <Link to="/listings" className="btn-outline-navy">View Listings</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
