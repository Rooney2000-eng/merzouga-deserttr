'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Clock } from 'lucide-react'
import { EXPERIENCES, type Experience } from '@/lib/experiences'
import { useSceneStore } from '@/lib/sceneStore'
import type { Scene } from '@/lib/sceneStore'

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const setScene = useSceneStore(s => s.setScene)
  const [hovered, setHovered] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => { setHovered(true); setScene(exp.scene as Scene) }}
      onMouseLeave={() => { setHovered(false); setScene('home') }}
      className="group relative overflow-hidden bg-[#140e08]"
      style={{ aspectRatio: '3/4' }}
    >
      {/* Image */}
      <Image
        src={`https://images.unsplash.com/${exp.unsplashId}?auto=format&fit=crop&w=700&q=80`}
        alt={exp.title}
        fill unoptimized
        className="object-cover transition-all duration-[900ms] ease-out group-hover:scale-110 group-hover:brightness-50"
        sizes="(max-width:768px) 100vw, 33vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0804]/95 via-[#0c0804]/30 to-transparent" />

      {/* Accent corner */}
      <div className="absolute top-0 left-0 w-12 h-12 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background: exp.accentColor,
            clipPath: 'polygon(0 0, 100% 0, 0 100%)',
            opacity: 0.65,
          }}
        />
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-6">
        <span
          className="inline-block text-[10px] font-semibold tracking-[0.26em] uppercase px-3 py-1.5 mb-3 border backdrop-blur-sm"
          style={{
            color: exp.accentColor,
            borderColor: exp.accentColor + '55',
            background: 'rgba(12,8,4,0.5)',
          }}
        >
          {exp.icon} {exp.tag}
        </span>

        <h3 className="font-serif text-2xl font-light text-white mb-1 leading-tight">
          {exp.title}
        </h3>

        <div className="flex items-center gap-1.5 text-white/45 text-[11px] mb-3">
          <Clock size={11} />
          {exp.duration}
        </div>

        {/* Description — revealed on hover */}
        <div
          className="overflow-hidden transition-all duration-500"
          style={{ maxHeight: hovered ? '6rem' : '0', opacity: hovered ? 1 : 0 }}
        >
          <p className="text-[13px] font-light leading-relaxed text-white/65 mb-4">
            {exp.description}
          </p>
        </div>

        {/* Price + CTA */}
        <div
          className="flex items-center justify-between transition-all duration-500"
          style={{ opacity: hovered ? 1 : 0.6, transform: hovered ? 'translateY(0)' : 'translateY(6px)' }}
        >
          <div>
            <div className="text-[10px] tracking-[0.2em] uppercase mb-0.5" style={{ color: exp.accentColor }}>
              from
            </div>
            <div className="font-serif text-2xl" style={{ color: exp.accentColor }}>
              {exp.price}
            </div>
          </div>
          <a
            href="#book"
            className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase px-4 py-2.5 transition-all duration-300"
            style={{ background: exp.accentColor, color: '#0c0804' }}
          >
            Book <ArrowRight size={13} />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export function Experiences() {
  return (
    <section id="experiences" className="relative z-10 py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <p className="flex items-center gap-3 text-[10px] tracking-[0.38em] uppercase text-[#c8922a] mb-3">
            <span className="w-6 h-px bg-[#c8922a]" />
            Our Offerings
          </p>
          <h2
            className="font-serif font-light text-white mb-4"
            style={{ fontSize: 'clamp(2.5rem,5vw,4rem)' }}
          >
            Curated desert<br />experiences
          </h2>
          <p className="text-white/50 font-light text-[15px] leading-relaxed max-w-md">
            Each experience is crafted for the discerning traveller seeking authentic
            Saharan luxury with seamless organisation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-[#c8922a]/8">
          {EXPERIENCES.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
