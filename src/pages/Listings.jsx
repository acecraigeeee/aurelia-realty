import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { FaSortAmountDown, FaThLarge, FaList } from 'react-icons/fa'
import { MdVerified } from 'react-icons/md'
import PropertyCard from '../components/PropertyCard'
import { properties } from '../data/properties'

const ITEMS_PER_PAGE = 6

const sortOptions = [
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'newest', label: 'Newest First' },
  { value: 'sqft-desc', label: 'Largest First' },
]

export default function Listings() {
  const [filters, setFilters] = useState({ city: '', type: '', priceMin: '', priceMax: '', beds: '', baths: '' })
  const [sort, setSort] = useState('price-desc')
  const [page, setPage] = useState(1)

  const set = (key, val) => { setFilters((f) => ({ ...f, [key]: val })); setPage(1) }

  const filtered = useMemo(() => {
    let list = [...properties]
    if (filters.city) list = list.filter(p => p.city.toLowerCase().includes(filters.city.toLowerCase()))
    if (filters.type) list = list.filter(p => p.type === filters.type)
    if (filters.priceMin) list = list.filter(p => p.price >= Number(filters.priceMin))
    if (filters.priceMax) list = list.filter(p => p.price <= Number(filters.priceMax))
    if (filters.beds) list = list.filter(p => p.beds >= Number(filters.beds))
    if (filters.baths) list = list.filter(p => p.baths >= Number(filters.baths))
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break
      case 'price-desc': list.sort((a, b) => b.price - a.price); break
      case 'sqft-desc': list.sort((a, b) => b.sqft - a.sqft); break
      case 'newest': list.sort((a, b) => b.yearBuilt - a.yearBuilt); break
    }
    return list
  }, [filters, sort])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const clearFilters = () => { setFilters({ city: '', type: '', priceMin: '', priceMax: '', beds: '', baths: '' }); setPage(1) }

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
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white">Property Listings</h1>
            <div className="flex items-center gap-2 mt-4">
              <MdVerified className="text-gold" />
              <span className="text-white/50 text-sm">Powered by IDX/MLS · Real-Time Listings</span>
            </div>
          </motion.div>
        </div>
      </div>

      <section className="py-12 bg-cream">
        <div className="container-custom">
          {/* ── Filters ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(11,29,58,0.08)] p-6 mb-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              <input
                type="text"
                placeholder="City or Location"
                value={filters.city}
                onChange={(e) => set('city', e.target.value)}
                className="input-field"
              />
              <select value={filters.type} onChange={(e) => set('type', e.target.value)} className="input-field">
                <option value="">All Types</option>
                <option value="Single Family">Single Family</option>
                <option value="Condo">Condo</option>
                <option value="Luxury Estate">Luxury Estate</option>
                <option value="Townhouse">Townhouse</option>
              </select>
              <select value={filters.priceMin} onChange={(e) => set('priceMin', e.target.value)} className="input-field">
                <option value="">Min Price</option>
                <option value="500000">$500K</option>
                <option value="1000000">$1M</option>
                <option value="2000000">$2M</option>
                <option value="3000000">$3M</option>
              </select>
              <select value={filters.priceMax} onChange={(e) => set('priceMax', e.target.value)} className="input-field">
                <option value="">Max Price</option>
                <option value="1000000">$1M</option>
                <option value="2000000">$2M</option>
                <option value="3000000">$3M</option>
                <option value="5000000">$5M</option>
              </select>
              <select value={filters.beds} onChange={(e) => set('beds', e.target.value)} className="input-field">
                <option value="">Bedrooms</option>
                {[2,3,4,5,6].map(n => <option key={n} value={n}>{n}+ Beds</option>)}
              </select>
              <select value={filters.baths} onChange={(e) => set('baths', e.target.value)} className="input-field">
                <option value="">Bathrooms</option>
                {[2,3,4,5].map(n => <option key={n} value={n}>{n}+ Baths</option>)}
              </select>
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
              <span className="text-sm text-gray-500">
                Showing <strong className="text-navy">{filtered.length}</strong> properties
              </span>
              <button onClick={clearFilters} className="text-xs text-gold hover:underline font-medium">
                Clear All Filters
              </button>
            </div>
          </motion.div>

          {/* ── Sort bar ── */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MdVerified className="text-gold" />
              <span>MLS data refreshed daily</span>
            </div>
            <div className="flex items-center gap-3">
              <FaSortAmountDown size={13} className="text-gray-400" />
              <select
                value={sort}
                onChange={(e) => { setSort(e.target.value); setPage(1) }}
                className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-navy focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20"
              >
                {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {/* ── Grid ── */}
          {paginated.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginated.map((property, i) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <div className="text-5xl mb-4">🏠</div>
              <p className="text-lg font-medium text-navy">No properties match your filters.</p>
              <button onClick={clearFilters} className="btn-gold mt-5">Clear Filters</button>
            </div>
          )}

          {/* ── Pagination ── */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-12">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm text-charcoal hover:border-gold hover:text-gold disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                ← Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                    n === page ? 'bg-navy text-white' : 'border border-gray-200 text-charcoal hover:border-gold hover:text-gold'
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm text-charcoal hover:border-gold hover:text-gold disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                Next →
              </button>
            </div>
          )}

          {/* IDX disclaimer */}
          <p className="text-center text-xs text-gray-400 mt-10 max-w-2xl mx-auto leading-relaxed">
            Listing information is provided for consumers' personal, non-commercial use and may not be used for any purpose other than to identify prospective properties. © 2026 CRMLS. All rights reserved. Powered by IDX/MLS.
          </p>
        </div>
      </section>
    </div>
  )
}
