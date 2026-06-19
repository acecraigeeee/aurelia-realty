import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa'
import { motion } from 'framer-motion'

export default function SearchBar({ onSearch, compact = false }) {
  const navigate = useNavigate()
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    priceRange: '',
    beds: '',
    baths: '',
  })

  const set = (key, val) => setFilters((f) => ({ ...f, [key]: val }))

  const handleSearch = () => {
    if (onSearch) onSearch(filters)
    else navigate('/listings', { state: filters })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(11,29,58,0.12)] p-5 md:p-6"
    >
      <div className={`grid gap-3 ${compact ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'}`}>
        {/* Location */}
        <div className={`relative ${compact ? '' : 'sm:col-span-2 lg:col-span-1'}`}>
          <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gold" size={13} />
          <input
            type="text"
            placeholder="Location or ZIP code"
            value={filters.location}
            onChange={(e) => set('location', e.target.value)}
            className="input-field pl-9"
          />
        </div>

        {/* Property Type */}
        <select value={filters.type} onChange={(e) => set('type', e.target.value)} className="input-field">
          <option value="">Property Type</option>
          <option value="Single Family">Single Family</option>
          <option value="Condo">Condo</option>
          <option value="Luxury Estate">Luxury Estate</option>
          <option value="Townhouse">Townhouse</option>
          <option value="Multi-Family">Multi-Family</option>
        </select>

        {/* Price Range */}
        <select value={filters.priceRange} onChange={(e) => set('priceRange', e.target.value)} className="input-field">
          <option value="">Price Range</option>
          <option value="0-750000">Under $750K</option>
          <option value="750000-1500000">$750K – $1.5M</option>
          <option value="1500000-3000000">$1.5M – $3M</option>
          <option value="3000000-999999999">$3M+</option>
        </select>

        {/* Bedrooms */}
        <select value={filters.beds} onChange={(e) => set('beds', e.target.value)} className="input-field">
          <option value="">Bedrooms</option>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>{n}+ Beds</option>
          ))}
        </select>

        {/* Bathrooms */}
        <select value={filters.baths} onChange={(e) => set('baths', e.target.value)} className="input-field">
          <option value="">Bathrooms</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>{n}+ Baths</option>
          ))}
        </select>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="btn-navy justify-center rounded-xl w-full gap-2"
        >
          <FaSearch size={13} />
          Search
        </button>
      </div>
    </motion.div>
  )
}
