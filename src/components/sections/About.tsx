'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const WORDS = ['Sahara','Luxury','Merzouga','Desert','Erg Chebbi','Adventure','Berber','Stars','Silence','Gold','Authentic']
const DOUBLED = [...WORDS, ...WORDS]

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="overflow-hidden py-1.5">
      <div
        className="flex gap-8 whitespace-nowrap"
        style={{
          animation: reverse
            ? 'marquee 38s linear infinite reverse'
            : 'marquee 30s linear infinite',
        }}
      >
        {DOUBLED.map((w, i) => (
          <span
            key={i}
            className="font-serif font-light italic shrink-0"
            style={{
              fontSize: 'clamp(1.8rem,4vw,3.2rem)',
              color: i % 5 === 0 ? 'rgba(200,146,42,0.28)' : 'rgba(200,146,42,0.07)',
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="relative z-10 py-24 overflow-hidden">
      {/* Marquee */}
      <div className="mb-16">
        <MarqueeRow />
        <MarqueeRow reverse />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
              <Image
                src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=700&q=80"
                alt="Merzouga desert landscape"
                fill unoptimized
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(200,146,42,0.08),transparent 60%)' }} />
            </div>
            {/* Decorative frame */}
            <div className="absolute -top-4 -right-4 bottom-4 left-4 border border-[#c8922a]/18 pointer-events-none" />
            {/* Stat card */}
            <div className="absolute bottom-8 -left-4 bg-[#140e08] border border-[#c8922a]/20 px-6 py-4 backdrop-blur-sm">
              <div className="font-serif text-4xl text-[#e8c06a]">12+</div>
              <div className="text-[10px] tracking-[0.22em] uppercase text-white/45 mt-1">Years in Merzouga</div>
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="flex items-center gap-3 text-[10px] tracking-[0.38em] uppercase text-[#c8922a] mb-4">
              <span className="w-6 h-px bg-[#c8922a]" />
              Our Story
            </p>
            <h2
              className="font-serif font-light text-white mb-6 leading-tight"
              style={{ fontSize: 'clamp(2.2rem,4.5vw,3.8rem)' }}
            >
              Born from<br />
              the <em className="text-[#c8922a]/80 not-italic">dunes</em>
            </h2>
            <p className="text-white/55 font-light text-[15px] leading-relaxed mb-6">
              We are a family-based team rooted in Merzouga, offering hand-curated desert
              journeys since 2012. Every experience is personally organised with attention
              to comfort, culture, and the raw beauty of Erg Chebbi.
            </p>
            <p className="text-white/40 font-light text-[14px] leading-relaxed mb-10">
              Our Berber guides carry generations of knowledge about the Sahara — its hidden
              valleys, ancient caravan routes, and the silence that exists only deep in the
              dunes at 3am.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3 mb-10">
              {[
                { v: '500+', l: 'Happy Travellers' },
                { v: '4.9★', l: 'Average Rating'  },
                { v: '6',    l: 'Core Experiences' },
                { v: '24h',  l: 'Response Time'    },
              ].map(s => (
                <div
                  key={s.l}
                  className="border border-[#c8922a]/12 p-4"
                  style={{ background: 'rgba(255,255,255,0.02)' }}
                >
                  <div className="font-serif text-2xl text-[#c8922a]/85">{s.v}</div>
                  <div className="text-[10px] tracking-[0.18em] uppercase text-white/40 mt-1">{s.l}</div>
                </div>
              ))}
            </div>

            <a
              href="#book"
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#c8922a] text-[#0c0804] text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[#e8c06a] transition-colors duration-300"
            >
              Begin Your Journey →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
