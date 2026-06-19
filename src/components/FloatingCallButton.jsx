import { motion } from 'framer-motion'
import { FaPhone } from 'react-icons/fa'

export default function FloatingCallButton() {
  return (
    <motion.a
      href="tel:5551234567"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 left-4 z-50 md:hidden flex items-center gap-2 bg-gold text-white pl-3 pr-4 py-3 rounded-full shadow-lg font-semibold text-sm"
    >
      <motion.span
        animate={{ rotate: [0, 15, -15, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3, delay: 2 }}
      >
        <FaPhone size={16} />
      </motion.span>
      Call Now
    </motion.a>
  )
}
