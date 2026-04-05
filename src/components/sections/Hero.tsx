'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section id="hero" className="relative min-h-svh flex flex-col justify-end pb-20 overflow-hidden">
      {/* Hero image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1548625149-720754816931?auto=format&fit=crop&w=1920&q=85"
          alt="Erg Chebbi luxury desert camp at sunset"
          fill priority unoptimized
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0804] via-[#0c0804]/55 to-[#0c0804]/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0804]/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16,1,0.3,1] }}
          className="flex items-center gap-3 text-[11px] font-medium tracking-[0.36em] uppercase text-[#c8922a] mb-5"
        >
          <span className="w-8 h-px bg-[#c8922a]" />
          Merzouga · Erg Chebbi · Morocco
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16,1,0.3,1] }}
          className="font-serif font-light text-white leading-[1.02] mb-6"
          style={{ fontSize: 'clamp(3.2rem,8vw,7rem)' }}
        >
          Where the{' '}
          <em className="text-[#e8c06a] not-italic">Sahara</em>
          <br />meets luxury
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16,1,0.3,1] }}
          className="text-base font-light leading-[1.85] text-white/65 max-w-lg mb-10"
        >
          Exclusive desert experiences in the heart of Erg Chebbi — luxury camp stays,
          camel trekking, quad adventures, and private 4×4 expeditions across Morocco's
          most spectacular dunes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16,1,0.3,1] }}
          className="flex flex-wrap items-center gap-5"
        >
          <a
            href="#book"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#c8922a] text-[#0c0804] text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[#e8c06a] transition-colors duration-300 group"
          >
            Reserve Your Stay
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#experiences"
            className="text-[11px] font-medium tracking-[0.16em] uppercase text-white/55 hover:text-[#c8922a] border-b border-white/20 hover:border-[#c8922a]/50 pb-0.5 transition-all duration-300"
          >
            Explore Experiences
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10"
        >
          {[
            { v: '12+',  l: 'Years in Merzouga' },
            { v: '500+', l: 'Happy Guests'      },
            { v: '4.9★', l: 'Average Rating'    },
            { v: '24h',  l: 'Response Promise'  },
          ].map(s => (
            <div key={s.l}>
              <div className="font-serif text-2xl text-[#c8922a]">{s.v}</div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-white/40 mt-0.5">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2 pointer-events-none"
      >
        <div className="h-10 w-px" style={{ background: 'linear-gradient(to bottom, #c8922a, transparent)' }} />
        <span className="text-[9px] tracking-[0.28em] uppercase text-white/35" style={{ writingMode: 'vertical-rl' }}>
          Scroll
        </span>
      </motion.div>
    </section>
  )
}
