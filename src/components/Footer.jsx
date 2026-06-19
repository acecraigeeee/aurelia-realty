import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

const quickLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About the Agent' },
  { path: '/listings', label: 'Property Listings' },
  { path: '/testimonials', label: 'Client Testimonials' },
  { path: '/contact', label: 'Contact Us' },
]

const services = [
  'Buyer Representation',
  'Seller Representation',
  'Luxury Home Marketing',
  'Investment Properties',
  'Relocation Services',
  'Market Analysis',
]

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Main footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <div className="font-playfair text-2xl font-bold tracking-tight">AURELIA</div>
              <div className="text-gold text-[10px] font-semibold tracking-[0.35em] uppercase">Realty</div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Premium real estate services for discerning buyers, sellers, and investors across Greater Los Angeles.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebookF, href: '#', label: 'Facebook' },
                { icon: FaInstagram, href: '#', label: 'Instagram' },
                { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:border-gold hover:text-gold hover:bg-gold/10 transition-all duration-200"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map(({ path, label }) => (
                <li key={path}>
                  <Link to={path} className="text-white/50 hover:text-gold text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="text-gold text-[8px]">▶</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Services</h4>
            <ul className="flex flex-col gap-3">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-white/50 text-sm flex items-center gap-2">
                    <span className="text-gold text-[8px]">▶</span>
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Contact Info</h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a href="tel:5551234567" className="flex items-start gap-3 text-white/50 hover:text-gold text-sm transition-colors">
                  <FaPhone className="text-gold mt-0.5 flex-shrink-0" size={13} />
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a href="mailto:info@aureliarealty.com" className="flex items-start gap-3 text-white/50 hover:text-gold text-sm transition-colors">
                  <FaEnvelope className="text-gold mt-0.5 flex-shrink-0" size={13} />
                  info@aureliarealty.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/50 text-sm">
                  <FaMapMarkerAlt className="text-gold mt-0.5 flex-shrink-0" size={13} />
                  <span>9200 Sunset Blvd, Suite 640<br />West Hollywood, CA 90069</span>
                </div>
              </li>
              <li className="text-white/50 text-sm">
                <span className="text-gold font-medium">Business Hours:</span><br />
                Mon–Fri: 9:00 AM – 6:00 PM<br />
                Sat: 10:00 AM – 4:00 PM<br />
                Sun: By Appointment
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs text-center md:text-left">
            © 2026 Aurelia Realty. All Rights Reserved. DRE #01234567
          </p>
          <p className="text-white/25 text-xs">
            Equal Housing Opportunity · MLS Member
          </p>
        </div>
      </div>
    </footer>
  )
}
