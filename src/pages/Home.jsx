import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaSearch, FaArrowRight, FaStar, FaHome, FaAward, FaUsers, FaCheckCircle } from 'react-icons/fa'
import SearchBar from '../components/SearchBar'
import PropertyCard from '../components/PropertyCard'
import CalendlySection from '../components/CalendlySection'
import { properties } from '../data/properties'

const fadeUp = { initial: { opacity: 0, y: 32 }, animate: { opacity: 1, y: 0 } }

const trustBadges = [
  { value: '★★★★★', label: 'Google Reviews', sub: '100+ Five-Star Reviews' },
  { value: 'Licensed', label: 'Realtor', sub: 'DRE #01234567' },
  { value: '250+', label: 'Properties Sold', sub: 'Throughout LA Area' },
  { value: '10+', label: 'Years Experience', sub: 'In Luxury Real Estate' },
]

const whyUs = [
  {
    icon: '🏆',
    title: 'Proven Track Record',
    desc: '250+ successful closings with an average sale price 4% above list price. Results that speak for themselves.',
  },
  {
    icon: '🤝',
    title: 'White-Glove Service',
    desc: "Every client gets dedicated, personal attention. You're not just a transaction — you're a relationship for life.",
  },
  {
    icon: '📊',
    title: 'Market Intelligence',
    desc: 'Deep expertise in Greater LA luxury market with access to off-market opportunities before they hit MLS.',
  },
]

export default function Home() {
  const featured = properties.filter((p) => p.featured)

  return (
    <div>
      {/* ── Hero ── */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/65 to-navy/25" />

        <div className="relative z-10 container-custom text-white pt-16 pb-44">
          <motion.div className="max-w-3xl" initial="initial" animate="animate" transition={{ staggerChildren: 0.12 }}>
            <motion.p {...fadeUp} transition={{ duration: 0.6 }} className="section-label mb-5 text-gold">
              Aurelia Realty · Luxury Real Estate
            </motion.p>
            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.7 }}
              className="font-playfair text-5xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.1] mb-6"
            >
              Helping You Buy and Sell Homes with{' '}
              <span className="text-gold italic">Confidence</span>
            </motion.h1>
            <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.1 }} className="text-white/75 text-xl md:text-2xl leading-relaxed mb-10">
              Trusted real estate services for buyers, sellers, and investors.
            </motion.p>
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-wrap gap-4">
              <Link to="/listings" className="btn-gold">
                <FaSearch size={13} /> Search Homes
              </Link>
              <Link to="/contact" className="btn-outline-white">
                Schedule a Free Consultation
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Trust badges strip */}
        <div className="absolute bottom-0 inset-x-0 z-10">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 bg-white/10 backdrop-blur-md border-t border-white/15"
            >
              {trustBadges.map((b, i) => (
                <div key={i} className="flex flex-col items-center text-center py-6 px-4 border-r border-white/10 last:border-r-0">
                  <span className="text-gold font-playfair text-xl font-bold">{b.value}</span>
                  <span className="text-white font-semibold text-sm mt-1">{b.label}</span>
                  <span className="text-white/50 text-xs mt-0.5">{b.sub}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Property Search ── */}
      <section className="py-20 bg-cream">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="section-label mb-3">Find Your Dream Home</p>
            <h2 className="section-title">Search Properties</h2>
            <p className="section-subtitle mt-4 max-w-xl mx-auto">
              Explore exclusive listings across Greater Los Angeles — from Beverly Hills estates to Malibu oceanfront retreats.
            </p>
          </motion.div>
          <SearchBar />
        </div>
      </section>

      {/* ── Featured Listings ── */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12"
          >
            <div>
              <p className="section-label mb-3">Curated Selection</p>
              <h2 className="section-title">Featured Listings</h2>
            </div>
            <Link to="/listings" className="btn-outline-navy mt-6 md:mt-0">
              View All Listings <FaArrowRight size={11} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((property, i) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Aurelia ── */}
      <section className="py-20 bg-navy">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">Why Choose Aurelia Realty</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white">Your Trusted Real Estate Partner</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyUs.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -4 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/8 hover:border-gold/30 transition-all duration-300"
              >
                <div className="text-4xl mb-5">{item.icon}</div>
                <h3 className="font-playfair text-xl text-white font-semibold mb-3">{item.title}</h3>
                <p className="text-white/55 leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }}
            className="flex justify-center mt-12"
          >
            <Link to="/about" className="btn-gold">
              Meet Alexandra <FaArrowRight size={11} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── What Clients Say (mini) ── */}
      <section className="py-20 bg-beige">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="section-label mb-3">Client Testimonials</p>
            <h2 className="section-title">What Clients Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Michael T.', text: 'Professional and responsive throughout the entire process. Sold our home above asking in under 2 weeks!' },
              { name: 'Jennifer R.', text: 'Made selling our home stress-free. Excellent negotiator and always kept us informed every step of the way.' },
              { name: 'David C.', text: 'Highly recommended and very knowledgeable. Found our dream Malibu home in a competitive market.' },
            ].map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-7 shadow-[0_4px_24px_rgba(11,29,58,0.06)] card-hover"
              >
                <div className="flex text-gold gap-0.5 mb-4">
                  {Array(5).fill(0).map((_, j) => <FaStar key={j} size={14} />)}
                </div>
                <p className="text-charcoal text-sm leading-relaxed mb-5 italic">"{r.text}"</p>
                <p className="text-navy font-semibold text-sm">— {r.name}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mt-10">
            <Link to="/testimonials" className="btn-outline-navy">
              Read All Reviews <FaArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Calendly ── */}
      <CalendlySection />

      {/* ── CTA Banner ── */}
      <section
        className="py-20 bg-cover bg-center relative"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop')` }}
      >
        <div className="absolute inset-0 bg-navy/88" />
        <div className="relative z-10 container-custom text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <p className="section-label mb-4 text-gold">Ready to Get Started?</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-5 max-w-2xl mx-auto">
              Your Next Chapter Starts Here
            </h2>
            <p className="text-white/65 text-lg max-w-xl mx-auto mb-10">
              Whether buying, selling, or investing — Alexandra is ready to guide you to success.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="btn-gold">Get In Touch</Link>
              <Link to="/listings" className="btn-outline-white">Browse Listings</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
