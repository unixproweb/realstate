// DEMONSTRATION DATA — every property, price and agent below is fictional
// and shown for illustration only. None of it is a real listing.

export const media = (file: string) => `${import.meta.env.BASE_URL}media/${file}`

export type Scene = 1 | 2 | 3 | 4 | 5 | 6
export const img = (s: Scene, small = false) => media(`scene-${s}${small ? '-sm' : ''}.jpg`)

export const sceneAlt: Record<Scene, string> = {
  1: 'White modernist terrace with a long turquoise pool framed by palms',
  2: 'Open bedroom pavilion facing forested mountains above an infinity edge',
  3: 'Freestanding stone bathtub on a terrace with valley views',
  4: 'Sunken lounge beside an infinity pool facing a rocky peak',
  5: 'Double-height dining pavilion opening onto the mountains',
  6: 'Stepping-stone pool leading to a framed view of the sea',
}

export type PropertyType = 'Villa' | 'Residence' | 'Penthouse' | 'Estate'
export const propertyTypes: PropertyType[] = ['Villa', 'Residence', 'Penthouse', 'Estate']

export interface Location {
  id: string
  name: string
  region: string
  blurb: string
  scene: Scene
  focus: string
  coords: [number, number]
}

export const locations: Location[] = [
  { id: 'tepoztlan', name: 'Tepoztlán', region: 'Morelos', scene: 4, focus: '50% 40%', coords: [18.985, -99.099],
    blurb: 'Volcanic ridges, cloud forest and a slower rhythm, an hour from the capital.' },
  { id: 'valle-de-bravo', name: 'Valle de Bravo', region: 'Estado de México', scene: 2, focus: '60% 50%', coords: [19.195, -100.131],
    blurb: 'Pine-covered hills around a lake, built for long weekends and longer summers.' },
  { id: 'malinalco', name: 'Malinalco', region: 'Estado de México', scene: 5, focus: '50% 60%', coords: [18.948, -99.494],
    blurb: 'A quiet valley of stone cliffs, orchards and walled gardens.' },
  { id: 'tulum', name: 'Tulum', region: 'Quintana Roo', scene: 6, focus: '50% 55%', coords: [20.211, -87.465],
    blurb: 'Limestone, jungle and the Caribbean, where architecture meets the shoreline.' },
  { id: 'san-miguel', name: 'San Miguel de Allende', region: 'Guanajuato', scene: 3, focus: '50% 50%', coords: [20.914, -100.743],
    blurb: 'High-desert light, courtyards and a colonial town at the edge of the view.' },
  { id: 'los-cabos', name: 'Los Cabos', region: 'Baja California Sur', scene: 1, focus: '40% 50%', coords: [22.89, -109.916],
    blurb: 'Where the desert meets the Pacific: terraces, pools and endless horizon.' },
]

export interface Agent { name: string; role: string; initials: string }
export const agents: Agent[] = [
  { name: 'Mariana Ortega', role: 'Senior Advisor · Central Mexico', initials: 'MO' },
  { name: 'Julián Ferrer', role: 'Advisor · Coast & Baja', initials: 'JF' },
  { name: 'Elena Salas', role: 'Investment Advisor', initials: 'ES' },
]

export interface Property {
  id: string
  name: string
  location: string // Location id
  address: string
  price: number // USD, illustrative
  type: PropertyType
  beds: number
  baths: number
  size: number // m² built
  land: number // m² land
  scene: Scene
  focus: string
  gallery: Scene[]
  tagline: string
  description: string
  amenities: string[]
  agent: number
  coords: [number, number]
  plan: 'linear' | 'courtyard' | 'stacked'
}

const P = (p: Property) => p

export const properties: Property[] = [
  P({ id: 'casa-cumbre', name: 'Casa Cumbre', location: 'tepoztlan', address: 'Ridge road, Tepoztlán', price: 4_850_000, type: 'Villa',
    beds: 5, baths: 6, size: 640, land: 3200, scene: 4, focus: '50% 45%', gallery: [4, 2, 5, 3, 1], agent: 0, coords: [18.991, -99.09], plan: 'linear',
    tagline: 'A house that faces the mountain, and nothing else.',
    description: 'Set on a stone ledge below the ridge, Casa Cumbre is organised as a single white line: every room opens fully to the valley, and an infinity pool runs the length of the living pavilion. Interiors are kept deliberately quiet — pale stone, limewash and linen — so the landscape does the work.',
    amenities: ['Infinity pool', 'Sunken outdoor lounge', 'Retractable glass walls', 'Chef\u2019s kitchen', 'Guest pavilion', 'Solar array', 'Rainwater harvesting', 'Wine room'] }),
  P({ id: 'pabellon-nube', name: 'Pabellón Nube', location: 'valle-de-bravo', address: 'Avándaro hills, Valle de Bravo', price: 3_200_000, type: 'Residence',
    beds: 4, baths: 4, size: 480, land: 2100, scene: 2, focus: '55% 50%', gallery: [2, 3, 4, 5], agent: 0, coords: [19.18, -100.12], plan: 'courtyard',
    tagline: 'Sleeping in the canopy, waking above the clouds.',
    description: 'A pavilion house raised among the pines, with bedrooms that open on three sides. Morning mist settles below the infinity edge; by noon the whole valley is in view.',
    amenities: ['Infinity edge terrace', 'Fireplace lounge', 'Outdoor bath', 'Forest trail access', 'Studio'] }),
  P({ id: 'casa-piedra', name: 'Casa Piedra', location: 'malinalco', address: 'Barrio de San Martín, Malinalco', price: 2_450_000, type: 'Villa',
    beds: 4, baths: 5, size: 420, land: 1800, scene: 5, focus: '50% 60%', gallery: [5, 4, 2, 3], agent: 2, coords: [18.95, -99.49], plan: 'courtyard',
    tagline: 'A dining hall cut into the cliff.',
    description: 'A double-height dining pavilion anchors this villa, framed by raw rock on one side and the valley on the other. Gardens step down in terraces to a heated pool.',
    amenities: ['Double-height pavilion', 'Orchard', 'Heated pool', 'Outdoor kitchen', 'Library'] }),
  P({ id: 'umbral-del-mar', name: 'Umbral del Mar', location: 'tulum', address: 'Beach zone, Tulum', price: 5_600_000, type: 'Villa',
    beds: 5, baths: 5, size: 560, land: 1400, scene: 6, focus: '50% 55%', gallery: [6, 1, 3, 2], agent: 1, coords: [20.19, -87.45], plan: 'linear',
    tagline: 'A threshold of water between the house and the sea.',
    description: 'Stepping stones cross a reflecting pool to a single framed opening onto the Caribbean. Thick limestone walls keep the interiors cool; the roof terrace looks over the jungle canopy.',
    amenities: ['Reflecting pool', 'Direct beach path', 'Roof terrace', 'Cenote-style plunge pool', 'Staff quarters'] }),
  P({ id: 'patio-alto', name: 'Patio Alto', location: 'san-miguel', address: 'Los Frailes, San Miguel de Allende', price: 1_950_000, type: 'Residence',
    beds: 3, baths: 4, size: 340, land: 900, scene: 3, focus: '50% 50%', gallery: [3, 2, 5], agent: 2, coords: [20.9, -100.75], plan: 'courtyard',
    tagline: 'Desert light, poured into a stone bath.',
    description: 'A contemporary courtyard house where the main suite opens to a private terrace with a freestanding stone tub and a long view to the reservoir.',
    amenities: ['Private courtyard', 'Terrace bath', 'Rooftop mirador', 'Studio', 'Two-car garage'] }),
  P({ id: 'linea-pacifico', name: 'Línea Pacífico', location: 'los-cabos', address: 'Pacific corridor, Los Cabos', price: 7_400_000, type: 'Estate',
    beds: 6, baths: 7, size: 890, land: 5200, scene: 1, focus: '35% 50%', gallery: [1, 6, 4, 3, 5], agent: 1, coords: [22.92, -109.95], plan: 'stacked',
    tagline: 'A long pool, a long roof, a long horizon.',
    description: 'A desert estate composed of one continuous roof plane floating over glass. A 40-metre pool runs from the palms to the living room; guest suites sit in separate pavilions.',
    amenities: ['40 m pool', 'Guest pavilions', 'Spa & gym', 'Palm garden', 'Cinema', 'Ocean views'] }),
  P({ id: 'mirador-tepozteco', name: 'Mirador Tepozteco', location: 'tepoztlan', address: 'Valle de Atongo, Tepoztlán', price: 1_380_000, type: 'Residence',
    beds: 3, baths: 3, size: 260, land: 1100, scene: 5, focus: '50% 35%', gallery: [5, 4, 2], agent: 0, coords: [18.97, -99.11], plan: 'linear',
    tagline: 'A compact house with an outsized view.',
    description: 'A single-storey residence designed around one long table and one long window. Ideal as a weekend house or a first step into the region.',
    amenities: ['Garden', 'Plunge pool', 'Outdoor dining', 'Solar heating'] }),
  P({ id: 'bosque-claro', name: 'Bosque Claro', location: 'valle-de-bravo', address: 'Rancho Avándaro, Valle de Bravo', price: 2_150_000, type: 'Villa',
    beds: 5, baths: 5, size: 520, land: 4000, scene: 4, focus: '30% 60%', gallery: [4, 2, 3], agent: 0, coords: [19.17, -100.14], plan: 'stacked',
    tagline: 'A clearing in the forest, a pool at its edge.',
    description: 'A villa of separate volumes connected by covered walkways, arranged around a sunken lounge and pool that look out over the lake.',
    amenities: ['Sunken lounge', 'Lake views', 'Separate guest house', 'Equestrian access'] }),
  P({ id: 'atico-cielo', name: 'Ático Cielo', location: 'los-cabos', address: 'Marina district, Los Cabos', price: 2_900_000, type: 'Penthouse',
    beds: 3, baths: 4, size: 310, land: 0, scene: 6, focus: '50% 30%', gallery: [6, 1, 3], agent: 1, coords: [22.88, -109.91], plan: 'stacked',
    tagline: 'A rooftop of water and sky.',
    description: 'A full-floor penthouse with a private roof pool, framed openings toward the bay and a wraparound terrace for evenings outdoors.',
    amenities: ['Private roof pool', 'Concierge', 'Wraparound terrace', 'Two parking spaces', 'Storage'] }),
  P({ id: 'hacienda-luz', name: 'Hacienda Luz', location: 'san-miguel', address: 'Countryside, San Miguel de Allende', price: 3_850_000, type: 'Estate',
    beds: 6, baths: 6, size: 760, land: 12000, scene: 1, focus: '70% 50%', gallery: [1, 3, 5, 2], agent: 2, coords: [20.95, -100.7], plan: 'courtyard',
    tagline: 'Land, light and room for a family to grow.',
    description: 'A countryside estate where a restored main house meets a new pool pavilion. Space for vineyards, horses or simply silence.',
    amenities: ['Pool pavilion', 'Vineyard-ready land', 'Stables', 'Chapel', 'Guest casitas'] }),
  P({ id: 'casa-selva', name: 'Casa Selva', location: 'tulum', address: 'Region 15, Tulum', price: 1_650_000, type: 'Residence',
    beds: 3, baths: 3, size: 280, land: 700, scene: 2, focus: '70% 60%', gallery: [2, 6, 3], agent: 1, coords: [20.22, -87.48], plan: 'linear',
    tagline: 'A bedroom open to the jungle.',
    description: 'A residence in the jungle with fully opening bedroom walls, shaded terraces and a narrow lap pool.',
    amenities: ['Lap pool', 'Jungle garden', 'Roof terrace', 'Rental-ready'] }),
  P({ id: 'roca-viva', name: 'Roca Viva', location: 'malinalco', address: 'Cerro de los Ídolos, Malinalco', price: 1_120_000, type: 'Residence',
    beds: 2, baths: 3, size: 210, land: 950, scene: 3, focus: '50% 70%', gallery: [3, 5, 4], agent: 2, coords: [18.94, -99.5], plan: 'linear',
    tagline: 'A small house against a large rock.',
    description: 'A two-bedroom retreat that leans against a natural rock face, with a bathing terrace and an orchard below.',
    amenities: ['Bathing terrace', 'Orchard', 'Outdoor shower', 'Fire pit'] }),
]

export const locationName = (id: string) => locations.find(l => l.id === id)?.name ?? id
export const countIn = (id: string) => properties.filter(p => p.location === id).length

export const usd = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
export const usdShort = (n: number) => (n >= 1_000_000 ? `US$${(n / 1_000_000).toFixed(n % 1_000_000 ? 2 : 0)}M` : `US$${Math.round(n / 1000)}K`)

export const services = [
  { title: 'Residential Properties', scene: 2 as Scene, text: 'Homes for everyday life, chosen for light, proportion and neighbourhood as much as for square metres.' },
  { title: 'Luxury Homes', scene: 4 as Scene, text: 'Architect-designed villas and estates, presented with the care they were built with.' },
  { title: 'Commercial Real Estate', scene: 5 as Scene, text: 'Hospitality, retail and mixed-use spaces in destinations with lasting demand.' },
  { title: 'Property Investment', scene: 6 as Scene, text: 'Clear analysis of yield, rental potential and long-term value before any decision.' },
  { title: 'Property Advisory', scene: 3 as Scene, text: 'Independent guidance on pricing, due diligence, legal process and timing.' },
  { title: 'Property Management', scene: 1 as Scene, text: 'Ongoing care for homes and rentals, so owners can simply arrive.' },
]
