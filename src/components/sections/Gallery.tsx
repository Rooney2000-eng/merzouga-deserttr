'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { GALLERY_PHOTOS } from '@/lib/experiences'

const HEIGHTS = [420, 300, 380, 500, 340, 460, 310, 400]

export function Gallery() {
  return (
    <section id="gallery" className="relative z-10 py-24">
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
            Visual Journey
          </p>
          <h2
            className="font-serif font-light text-white"
            style={{ fontSize: 'clamp(2.5rem,5vw,4rem)' }}
          >
            The Sahara<br />in frames
          </h2>
        </motion.div>

        {/* Masonry grid */}
        <div
          className="border border-[#c8922a]/6"
          style={{ columnCount: 3, columnGap: '1px' }}
        >
          {GALLERY_PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="relative overflow-hidden group"
              style={{
                height: HEIGHTS[i] ?? 360,
                marginBottom: '1px',
                breakInside: 'avoid',
              }}
            >
              <Image
                src={`https://images.unsplash.com/${photo.id}?auto=format&fit=crop&w=500&h=${HEIGHTS[i] ?? 360}&q=75`}
                alt={photo.alt}
                fill unoptimized
                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-75"
                sizes="(max-width:768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-transparent group-hover:bg-[#c8922a]/8 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
