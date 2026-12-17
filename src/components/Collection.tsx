import { properties } from '../data/properties'
import { scrollToId } from '../hooks/smooth'
import { PropertyCard } from './PropertyCard'
import { MaskText, Reveal } from './Reveal'
import { Arrow } from './Icons'

// Asymmetric, magazine-like placements on a 12-column grid.
const slots = [
  { id: 'linea-pacifico', cls: 'lg:col-span-6 lg:col-start-1', aspect: 'aspect-[4/5]' },
  { id: 'umbral-del-mar', cls: 'lg:col-span-4 lg:col-start-9 lg:mt-[28vh]', aspect: 'aspect-[3/4]' },
  { id: 'pabellon-nube', cls: 'lg:col-span-4 lg:col-start-2 lg:mt-24', aspect: 'aspect-[3/4]' },
  { id: 'casa-piedra', cls: 'lg:col-span-5 lg:col-start-7 lg:mt-[6vh]', aspect: 'aspect-[4/5]' },
  { id: 'patio-alto', cls: 'lg:col-span-5 lg:col-start-1 lg:mt-[4vh]', aspect: 'aspect-[4/5]' },
  { id: 'atico-cielo', cls: 'lg:col-span-4 lg:col-start-8 lg:mt-[22vh]', aspect: 'aspect-[3/4]' },
]

export function Collection({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <section id="collection" className="relative bg-paper py-24 sm:py-32 lg:py-44" aria-labelledby="collection-title">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-16 lg:mb-28">
          <div className="lg:col-span-7">
            <Reveal><p className="label text-bronze mb-6">The collection</p></Reveal>
            <MaskText as="h2" text={'Selected\nresidences'} className="display text-[clamp(56px,9vw,150px)]" />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
            <p className="text-[17px] leading-relaxed text-charcoal-mute max-w-[420px]">
              A small number of homes, chosen for their architecture, their setting and the life they make possible.
            </p>
            <p className="mt-5 text-[12px] text-charcoal-mute/80">Demonstration listings — names, prices and details are fictional and illustrative.</p>
          </Reveal>
        </div>

        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-0">
          {slots.map((s, i) => {
            const p = properties.find(x => x.id === s.id)!
            return (
              <Reveal key={s.id} className={s.cls} delay={(i % 2) * 0.12}>
                <PropertyCard p={p} onOpen={onOpen} aspect={s.aspect} />
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-20 lg:mt-32 flex justify-center">
          <button onClick={() => scrollToId('search')} className="btn-line group">
            Browse all {properties.length} properties <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>
    </section>
  )
}
