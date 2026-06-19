import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaPaperPlane } from 'react-icons/fa'
import { IoChatbubbleEllipsesSharp } from 'react-icons/io5'
import { Link } from 'react-router-dom'

const quickReplies = [
  { label: '📅 Schedule Appointment', action: 'schedule' },
  { label: '🏠 View Listings', action: 'listings' },
  { label: '💰 Sell My Home', action: 'sell' },
  { label: '📞 Contact Agent', action: 'contact' },
]

const botResponses = {
  schedule: "Great! You can book a free 30-minute consultation using our calendar. Alexandra will discuss your goals and create a personalized plan. 👇",
  listings: "We have exclusive properties across Beverly Hills, Malibu, Bel Air, and Greater Los Angeles. Check out our listings page for all available homes! 🏡",
  sell: "Thinking of selling? Alexandra's proven strategy gets homes sold fast — often above asking price. Let's chat about your property's value!",
  contact: "You can reach Alexandra directly at (555) 123-4567 or info@aureliarealty.com. She typically responds within 1 hour during business hours.",
  default: "Thanks for your message! Alexandra will follow up with you shortly. For immediate assistance, call (555) 123-4567.",
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi 👋 I'm Aurelia's virtual assistant. How can I help you today?" }
  ])
  const [input, setInput] = useState('')
  const [showQuick, setShowQuick] = useState(true)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const addMessage = (text, from = 'user') => {
    setMessages((m) => [...m, { from, text }])
  }

  const handleQuickReply = (action) => {
    const label = quickReplies.find(q => q.action === action)?.label || ''
    addMessage(label)
    setShowQuick(false)
    setTimeout(() => {
      addMessage(botResponses[action] || botResponses.default, 'bot')
    }, 600)
  }

  const handleSend = () => {
    if (!input.trim()) return
    addMessage(input)
    setInput('')
    setShowQuick(false)
    setTimeout(() => {
      addMessage(botResponses.default, 'bot')
    }, 800)
  }

  return (
    <>
      {/* Toggle button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-4 md:right-6 z-50 w-14 h-14 bg-navy rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(11,29,58,0.35)] text-white"
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                <FaTimes size={18} />
              </motion.span>
            : <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                <IoChatbubbleEllipsesSharp size={22} />
              </motion.span>
          }
        </AnimatePresence>
        {!open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full border-2 border-white" />
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-4 md:right-6 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-[0_16px_64px_rgba(11,29,58,0.20)] overflow-hidden flex flex-col"
            style={{ maxHeight: '500px' }}
          >
            {/* Header */}
            <div className="bg-navy px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center text-gold font-playfair font-bold text-sm">A</div>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">Aurelia Assistant</p>
                <p className="text-white/50 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" /> Online now
                </p>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/50 hover:text-white transition-colors">
                <FaTimes size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3" style={{ minHeight: '200px', maxHeight: '300px' }}>
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.from === 'user'
                        ? 'bg-navy text-white rounded-br-sm'
                        : 'bg-gray-100 text-charcoal rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {/* Quick reply buttons */}
              {showQuick && messages.length === 1 && (
                <div className="flex flex-col gap-2 mt-1">
                  {quickReplies.map((q) => (
                    <button
                      key={q.action}
                      onClick={() => handleQuickReply(q.action)}
                      className="text-left text-sm bg-white border border-gray-200 text-navy px-4 py-2.5 rounded-xl hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-200 font-medium"
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Links row */}
            <div className="flex gap-2 px-4 pb-2">
              <Link to="/contact" onClick={() => setOpen(false)} className="text-xs text-gold hover:underline">Contact</Link>
              <span className="text-gray-200">·</span>
              <Link to="/listings" onClick={() => setOpen(false)} className="text-xs text-gold hover:underline">Listings</Link>
              <span className="text-gray-200">·</span>
              <Link to="/about" onClick={() => setOpen(false)} className="text-xs text-gold hover:underline">About</Link>
            </div>

            {/* Input */}
            <div className="border-t border-gray-100 px-4 py-3 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1 text-sm border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all"
              />
              <button
                onClick={handleSend}
                className="w-9 h-9 bg-gold text-white rounded-full flex items-center justify-center hover:bg-gold-dark transition-colors flex-shrink-0"
              >
                <FaPaperPlane size={13} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
