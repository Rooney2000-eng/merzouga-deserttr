'use client'

import { motion } from 'framer-motion'
import { TESTIMONIALS } from '@/lib/experiences'

export function Reviews() {
  return (
    <section id="reviews" className="relative z-10 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <p className="flex items-center gap-3 text-[10px] tracking-[0.38em] uppercase text-[#c8922a] mb-3">
            <span className="w-6 h-px bg-[#c8922a]" />
            Guest Voices
          </p>
          <h2
            className="font-serif font-light text-white"
            style={{ fontSize: 'clamp(2.5rem,5vw,4rem)' }}
          >
            Stories from<br />the{' '}
            <em className="text-[#c8922a]/80 not-italic">dunes</em>
          </h2>
        </motion.div>

        <div
          className="flex gap-5 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="flex-none w-80 md:w-96 border border-[#c8922a]/12 p-7 hover:border-[#c8922a]/28 transition-colors duration-300"
              style={{
                scrollSnapAlign: 'start',
                background: 'rgba(255,255,255,0.02)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <div className="text-[#c8922a] text-sm tracking-wider mb-4">
                {'★'.repeat(t.rating)}
              </div>
              <p className="font-serif text-[17px] font-light italic leading-relaxed text-white/85 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="border-t border-[#c8922a]/10 pt-4">
                <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#c8922a]">
                  {t.name}
                </div>
                <div className="text-[11px] text-white/40 mt-1">{t.country}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
