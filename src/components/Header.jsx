import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPhone, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About the Agent' },
  { path: '/listings', label: 'Listings' },
  { path: '/testimonials', label: 'Testimonials' },
  { path: '/contact', label: 'Contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  const isActive = (path) => location.pathname === path

  return (
    <>
      {/* Top info bar */}
      <div className="bg-navy text-white hidden md:block">
        <div className="container-custom flex items-center justify-between py-2.5 text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:5551234567" className="flex items-center gap-2 hover:text-gold transition-colors duration-200">
              <FaPhone className="text-gold text-xs" />
              <span>(555) 123-4567</span>
            </a>
            <a href="mailto:info@aureliarealty.com" className="flex items-center gap-2 hover:text-gold transition-colors duration-200">
              <FaEnvelope className="text-gold text-xs" />
              <span>info@aureliarealty.com</span>
            </a>
          </div>
          <span className="text-white/50 text-xs tracking-wide">Serving Beverly Hills · Malibu · Greater Los Angeles</span>
        </div>
      </div>

      {/* Main header */}
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_24px_rgba(11,29,58,0.10)]' : 'bg-white shadow-sm'
        }`}
      >
        <div className="container-custom flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none group">
            <span className="font-playfair text-2xl font-bold text-navy tracking-tight group-hover:text-navy-light transition-colors duration-200">
              AURELIA
            </span>
            <span className="text-gold text-[10px] font-semibold tracking-[0.35em] uppercase -mt-0.5">
              Realty
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`relative text-sm font-medium transition-colors duration-200 group ${
                  isActive(path) ? 'text-gold' : 'text-charcoal hover:text-navy'
                }`}
              >
                {label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gold rounded-full transition-all duration-300 ${
                    isActive(path) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <Link to="/contact" className="hidden lg:flex btn-gold text-xs px-5 py-3">
            Schedule a Free Consultation
          </Link>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-navy rounded-lg hover:bg-gray-50 transition-colors"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-gray-100"
            >
              <div className="container-custom py-5 flex flex-col gap-1">
                <div className="flex flex-col gap-2 pb-4 mb-2 border-b border-gray-100">
                  <a href="tel:5551234567" className="flex items-center gap-2 text-sm text-charcoal py-1">
                    <FaPhone className="text-gold text-xs" /> (555) 123-4567
                  </a>
                  <a href="mailto:info@aureliarealty.com" className="flex items-center gap-2 text-sm text-charcoal py-1">
                    <FaEnvelope className="text-gold text-xs" /> info@aureliarealty.com
                  </a>
                </div>
                {navLinks.map(({ path, label }) => (
                  <Link
                    key={path}
                    to={path}
                    className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive(path) ? 'text-gold bg-gold/5' : 'text-charcoal hover:text-navy hover:bg-gray-50'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
                <Link to="/contact" className="btn-gold mt-3 justify-center text-sm">
                  Schedule a Free Consultation
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
