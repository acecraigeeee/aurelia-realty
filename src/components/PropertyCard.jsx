import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaBed, FaBath, FaRulerCombined, FaHeart, FaRegHeart, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { MdVerified } from 'react-icons/md'

const statusColors = {
  'For Sale': 'bg-emerald-500',
  'Pending': 'bg-amber-500',
  'Sold': 'bg-gray-500',
}

export default function PropertyCard({ property }) {
  const [imgIndex, setImgIndex] = useState(0)
  const [favorited, setFavorited] = useState(false)

  const nextImg = (e) => {
    e.preventDefault()
    setImgIndex((i) => (i + 1) % property.images.length)
  }
  const prevImg = (e) => {
    e.preventDefault()
    setImgIndex((i) => (i - 1 + property.images.length) % property.images.length)
  }

  const formatPrice = (p) =>
    p >= 1000000
      ? `$${(p / 1000000).toFixed(p % 1000000 === 0 ? 0 : 1)}M`
      : `$${p.toLocaleString()}`

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(11,29,58,0.08)] hover:shadow-[0_12px_48px_rgba(11,29,58,0.16)] transition-shadow duration-300 flex flex-col"
    >
      {/* Image carousel */}
      <div className="relative h-56 overflow-hidden group">
        <img
          src={property.images[imgIndex]}
          alt={property.address}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop' }}
        />

        {/* Status badge */}
        <span className={`absolute top-3 left-3 ${statusColors[property.status] || 'bg-gray-500'} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
          {property.status}
        </span>

        {/* Favorite */}
        <button
          onClick={(e) => { e.preventDefault(); setFavorited(!favorited) }}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/90 rounded-full shadow hover:bg-white transition-colors"
        >
          {favorited
            ? <FaHeart className="text-red-500" size={14} />
            : <FaRegHeart className="text-gray-500" size={14} />
          }
        </button>

        {/* Carousel arrows */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImg}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow"
            >
              <FaChevronLeft size={10} className="text-navy" />
            </button>
            <button
              onClick={nextImg}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow"
            >
              <FaChevronRight size={10} className="text-navy" />
            </button>
            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
              {property.images.map((_, i) => (
                <span key={i} className={`h-1 rounded-full transition-all duration-200 ${i === imgIndex ? 'bg-white w-4' : 'bg-white/50 w-1'}`} />
              ))}
            </div>
          </>
        )}

        {/* Price */}
        <div className="absolute bottom-3 left-3 bg-navy/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg">
          <span className="font-playfair text-lg font-bold">{formatPrice(property.price)}</span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col flex-1">
        {/* MLS */}
        <div className="flex items-center gap-1 mb-2">
          <MdVerified className="text-gold" size={13} />
          <span className="text-xs text-gray-400 font-medium">{property.mlsNumber} · Powered by IDX/MLS</span>
        </div>

        <h3 className="font-semibold text-navy text-base leading-snug">{property.address}</h3>
        <p className="text-gray-400 text-sm mt-0.5 mb-3">{property.city}, {property.state} {property.zip}</p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-charcoal mb-3 pb-3 border-b border-gray-100">
          <span className="flex items-center gap-1.5">
            <FaBed className="text-gold" size={13} />
            {property.beds} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <FaBath className="text-gold" size={13} />
            {property.baths} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <FaRulerCombined className="text-gold" size={13} />
            {property.sqft.toLocaleString()} ft²
          </span>
        </div>

        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 flex-1">{property.description}</p>

        <Link
          to={`/listings`}
          className="mt-4 btn-outline-navy text-xs justify-center py-2.5 px-5 rounded-xl"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  )
}
