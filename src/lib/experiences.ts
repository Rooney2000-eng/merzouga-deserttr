export type Scene = 'home' | 'camp' | 'camel' | 'quad' | 'fourx4' | 'transfer' | 'tours'

export interface Experience {
  id: string
  tag: string
  title: string
  description: string
  price: string
  duration: string
  scene: Scene
  unsplashId: string
  accentColor: string
  gradient: string
  icon: string
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'camp',
    tag: 'Luxury Camp',
    title: 'Desert Camp Stay',
    description: 'Spend the night in a private luxury tent amid the golden dunes of Erg Chebbi under a blanket of Saharan stars. Gourmet dinner, Berber music, total silence.',
    price: '€180',
    duration: '1–7 nights',
    scene: 'camp',
    unsplashId: 'photo-1548625149-720754816931',
    accentColor: '#e8c06a',
    gradient: 'from-amber-950 via-yellow-950 to-stone-950',
    icon: '🏕️',
  },
  {
    id: 'camel',
    tag: 'Camel Trekking',
    title: 'Camel Trekking',
    description: 'Ride through sculpted dunes at sunrise or sunset, guided by Berber nomads who know every ridge of Erg Chebbi by heart.',
    price: '€65',
    duration: '1–3 hours',
    scene: 'camel',
    unsplashId: 'photo-1451337516015-6b6e9a44a8a3',
    accentColor: '#d4a870',
    gradient: 'from-orange-950 via-amber-950 to-stone-950',
    icon: '🐪',
  },
  {
    id: 'quad',
    tag: 'Quad / ATV',
    title: 'Quad & ATV Tours',
    description: 'Feel the rush of speeding across open desert on a private quad adventure — safety briefing, protective gear, and breathtaking dune landscapes.',
    price: '€90',
    duration: '1–3 hours',
    scene: 'quad',
    unsplashId: 'photo-1494564605686-2e931f77a8e2',
    accentColor: '#ff6b35',
    gradient: 'from-red-950 via-orange-950 to-stone-950',
    icon: '🏎️',
  },
  {
    id: 'fourx4',
    tag: '4×4 Expedition',
    title: 'Private 4×4 Expedition',
    description: 'Reach remote valleys, ancient kasbahs, and hidden oases only accessible by Land Cruiser with a local expert guide who knows the real Sahara.',
    price: '€220',
    duration: 'Half or full day',
    scene: 'fourx4',
    unsplashId: 'photo-1469474968028-56623f02e42e',
    accentColor: '#7aba50',
    gradient: 'from-green-950 via-emerald-950 to-stone-950',
    icon: '🚙',
  },
  {
    id: 'transfer',
    tag: 'VIP Transfer',
    title: 'Airport Transfer',
    description: 'Seamless private transfers from Ouarzazate, Errachidia, or Marrakech. Air-conditioned 4×4, punctual pickup, and a warm welcome to the desert.',
    price: '€120',
    duration: 'Any distance',
    scene: 'transfer',
    unsplashId: 'photo-1436491865332-7a61a109cc05',
    accentColor: '#4a8ac8',
    gradient: 'from-blue-950 via-indigo-950 to-stone-950',
    icon: '✈️',
  },
  {
    id: 'tours',
    tag: 'Custom Package',
    title: 'Bespoke Sahara Tour',
    description: 'Design your perfect desert itinerary — combine camp nights, camel rides, quad touring, 4×4 expeditions, and cultural visits into one seamless journey.',
    price: 'From €300',
    duration: '1–14 days',
    scene: 'tours',
    unsplashId: 'photo-1516483638261-f4dbaf036963',
    accentColor: '#c8922a',
    gradient: 'from-amber-950 via-stone-950 to-neutral-950',
    icon: '🗺️',
  },
]

export const GALLERY_PHOTOS = [
  { id: 'photo-1548625149-720754816931', alt: 'Luxury camp at dusk' },
  { id: 'photo-1493246507139-91e8fad9978e', alt: 'Golden dunes' },
  { id: 'photo-1451337516015-6b6e9a44a8a3', alt: 'Camel caravan at sunset' },
  { id: 'photo-1516483638261-f4dbaf036963', alt: 'Sahara desert view' },
  { id: 'photo-1469474968028-56623f02e42e', alt: 'Desert sky at night' },
  { id: 'photo-1508739773434-c26b3d09e071', alt: 'Merzouga dunes' },
  { id: 'photo-1529963183134-61a90db47eaf', alt: 'Desert camp fire' },
  { id: 'photo-1541448559720-4b03a4f2e70b', alt: 'Erg Chebbi panorama' },
]

export const TESTIMONIALS = [
  { name: 'Sarah M.', country: '🇬🇧 United Kingdom', rating: 5, quote: 'The most magical nights of my life — sleeping under a canopy of stars in the most comfortable luxury tent I could imagine.' },
  { name: 'Jean-Pierre L.', country: '🇫🇷 France', rating: 5, quote: 'The camel trek at sunrise was absolutely breathtaking. Our guide knew every dune by name and shared incredible stories of the Sahara.' },
  { name: 'Andreas K.', country: '🇩🇪 Germany', rating: 5, quote: 'The 4x4 expedition took us to places no tourist bus ever reaches. Raw, wild, and indescribably beautiful. We will return next year.' },
  { name: 'Yuki T.', country: '🇯🇵 Japan', rating: 5, quote: 'Booking was effortless, the transfer was perfectly timed, and the camp exceeded every expectation we had.' },
  { name: 'Miguel R.', country: '🇪🇸 Spain', rating: 5, quote: 'The quad biking on the dunes was pure adrenaline. Professional, safe, and genuinely passionate about the desert.' },
]
