import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'
import { ClientShell } from '@/components/layout/ClientShell'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Erg Chebbi Luxury — Private Desert Experiences in Merzouga',
  description:
    'Exclusive desert experiences in Merzouga, Morocco. Luxury camp stays, camel trekking, quad tours, 4×4 expeditions and VIP airport transfers in Erg Chebbi.',
  keywords: 'Merzouga, Erg Chebbi, luxury desert camp, camel trekking, quad Morocco, Sahara',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <ClientShell>
          <Header />
          <main className="relative z-10">{children}</main>
          <Footer />
        </ClientShell>
      </body>
    </html>
  )
}
