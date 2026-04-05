'use client'

import { motion } from 'framer-motion'
import { Mail, MessageCircle } from 'lucide-react'
import { useSceneStore } from '@/lib/sceneStore'

const FEATURES = [
  { icon: '🌙', label: 'Luxury Camp Stays' },
  { icon: '🐪', label: 'Camel Trekking'    },
  { icon: '🏎️', label: 'Quad Adventures'   },
  { icon: '🚙', label: '4×4 Expeditions'   },
  { icon: '✈️', label: 'Airport Transfers'  },
]

export function BookingCTA() {
  const setScene = useSceneStore(s => s.setScene)

  return (
    <section
      id="book"
      className="relative z-10 py-28"
      onMouseEnter={() => setScene('transfer')}
      onMouseLeave={() => setScene('home')}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden border border-[#c8922a]/15 text-center px-8 py-20"
        >
          {/* BG layers */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(46,30,14,0.6),rgba(20,14,8,0.8),rgba(12,8,4,0.95))' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 120%, rgba(200,146,42,0.14), transparent 60%)' }} />
          <div className="absolute top-0 left-1/4 right-1/4 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(200,146,42,0.5),transparent)' }} />

          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="flex items-center justify-center gap-3 text-[10px] tracking-[0.38em] uppercase text-[#c8922a] mb-4"
            >
              <span className="w-6 h-px bg-[#c8922a]" /> Ready to Explore <span className="w-6 h-px bg-[#c8922a]" />
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="font-serif font-light text-white mb-5 leading-tight"
              style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)' }}
            >
              Plan your private<br />
              <em className="text-[#e8c06a] not-italic">Sahara escape</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
              viewport={{ once: true }} transition={{ delay: 0.3 }}
              className="text-white/50 font-light text-[15px] leading-relaxed max-w-md mx-auto mb-10"
            >
              Choose one experience or combine camp nights, camel rides, quad tours,
              and 4×4 expeditions into a seamless personal itinerary.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4 mb-16"
            >
              <a
                href="mailto:info@ergchebibiluxury.com"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#c8922a] text-[#0c0804] text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[#e8c06a] transition-colors duration-300"
              >
                <Mail size={14} /> Send a Request
              </a>
              <a
                href="https://wa.me/212600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 border border-[#c8922a]/50 text-[#c8922a] text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[#c8922a]/10 transition-colors duration-300"
              >
                <MessageCircle size={14} /> WhatsApp Us
              </a>
            </motion.div>

            <div className="border-t border-[#c8922a]/10 pt-10">
              <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                {FEATURES.map(f => (
                  <div key={f.label} className="text-center">
                    <div className="text-2xl mb-2">{f.icon}</div>
                    <div className="text-[10px] tracking-[0.18em] uppercase text-white/40">{f.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
