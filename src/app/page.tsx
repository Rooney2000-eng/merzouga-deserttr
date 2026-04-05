import { Hero }       from '@/components/sections/Hero'
import { Experiences } from '@/components/sections/Experiences'
import { About }       from '@/components/sections/About'
import { Gallery }     from '@/components/sections/Gallery'
import { Reviews }     from '@/components/sections/Reviews'
import { BookingCTA }  from '@/components/sections/BookingCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Experiences />
      <About />
      <Gallery />
      <Reviews />
      <BookingCTA />
    </>
  )
}
