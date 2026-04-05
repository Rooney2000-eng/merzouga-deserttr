const LINKS = {
  Experiences: [
    'Luxury Camp Stays',
    'Camel Trekking',
    'Quad / ATV Tours',
    '4×4 Expeditions',
    'Airport Transfers',
    'Custom Packages',
  ],
  Contact: [
    'info@ergchebibiluxury.com',
    'WhatsApp Us',
    'Merzouga, Morocco',
    'Fast 24h Response',
  ],
}

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#c8922a]/10" style={{ background: 'rgba(12,8,4,0.96)', backdropFilter: 'blur(16px)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="font-serif text-xl font-light mb-4">
              Erg Chebbi <span className="text-[#c8922a]">Luxury</span>
            </div>
            <p className="text-white/40 font-light text-sm leading-relaxed max-w-xs">
              Private luxury desert experiences in Merzouga, Morocco. Family-owned
              and operated since 2012 with a passion for the Sahara.
            </p>
          </div>

          {Object.entries(LINKS).map(([heading, items]) => (
            <div key={heading}>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#c8922a] mb-5">
                {heading}
              </div>
              <ul className="space-y-3">
                {items.map(item => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-white/40 font-light text-sm hover:text-[#c8922a]/80 transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#c8922a]/8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-white/25 text-xs">© 2025 Erg Chebbi Luxury · All rights reserved</span>
          <span className="text-white/25 text-xs">Merzouga · Erg Chebbi · Morocco 🇲🇦</span>
        </div>
      </div>
    </footer>
  )
}
