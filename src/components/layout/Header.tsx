'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV = [
  { label: 'Experiences', href: '#experiences' },
  { label: 'About',       href: '#about'       },
  { label: 'Gallery',     href: '#gallery'      },
  { label: 'Reviews',     href: '#reviews'      },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-[#0c0804]/90 backdrop-blur-2xl border-b border-[#c8922a]/10'
          : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-serif text-xl font-light tracking-wide text-white">
          Erg Chebbi <span className="text-[#c8922a]">Luxury</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map(item => (
            <a
              key={item.label}
              href={item.href}
              className="text-[11px] font-medium tracking-[0.22em] uppercase text-white/60 hover:text-[#c8922a] transition-colors duration-300 relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#c8922a] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href="#book"
            className="text-[11px] font-semibold tracking-[0.18em] uppercase px-5 py-2.5 border border-[#c8922a] text-[#c8922a] hover:bg-[#c8922a] hover:text-[#0c0804] transition-all duration-300"
          >
            Reserve Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(o => !o)}
          className="lg:hidden text-white/80 hover:text-[#c8922a] transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#0c0804]/96 backdrop-blur-2xl border-t border-[#c8922a]/10 px-6 py-6"
          >
            <nav className="flex flex-col gap-5">
              {NAV.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium tracking-widest uppercase text-white/70 hover:text-[#c8922a] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#book"
                onClick={() => setOpen(false)}
                className="mt-2 text-center text-sm font-semibold tracking-widest uppercase py-3 border border-[#c8922a] text-[#c8922a] hover:bg-[#c8922a] hover:text-[#0c0804] transition-all duration-300"
              >
                Reserve Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
