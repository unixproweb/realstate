import { useRef } from 'react'
import { img, locationName, locations, properties, sceneAlt, usd } from '../data/properties'
import { Arrow, ArrowLeft, Pin } from './Icons'
import { MaskText, Reveal, RevealImage } from './Reveal'

const featured = properties.find(p => p.id === 'casa-cumbre')!

export function Featured({ onOpen, onContact }: { onOpen: (id: string) => void; onContact: (id: string) => void }) {
  const strip = useRef<HTMLDivElement>(null)
  const loc = locations.find(l => l.id === featured.location)!
  const shift = (dir: number) => strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.6, behavior: 'smooth' })

  const specs = [
    { v: featured.beds, l: 'Bedrooms' },
    { v: featured.baths, l: 'Bathrooms' },
    { v: `${featured.size}`, l: 'm² built' },
    { v: featured.land.toLocaleString('en-US'), l: 'm² of land' },
  ]

  return (
    <section id="featured" className="relative bg-charcoal text-paper grain overflow-hidden py-24 sm:py-32 lg:py-40" aria-labelledby="featured-title">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 xl:col-span-5 lg:sticky lg:top-24 self-start">
          <RevealImage src={img(featured.scene)} alt={sceneAlt[featured.scene]} focus={featured.focus} parallax={8}
            className="aspect-[3/4] lg:aspect-auto lg:h-[82vh] w-full" />
          <p className="mt-4 flex items-center gap-2 text-[12px] text-paper/50"><Pin width={14} height={14} />{featured.address} · Illustrative</p>
        </div>

        <div className="lg:col-span-6 xl:col-span-6 xl:col-start-7 flex flex-col">
          <Reveal><p className="label text-bronze-light mb-6">Featured property</p></Reveal>
          <MaskText as="h2" text={featured.name} className="display text-[clamp(64px,10vw,168px)]" />
          <Reveal delay={0.2}><p className="mt-6 font-serif italic text-[clamp(22px,2.2vw,30px)] text-sand leading-snug max-w-[520px]">{featured.tagline}</p></Reveal>
          <Reveal delay={0.25}><p className="mt-8 text-[16px] leading-[1.8] text-paper/75 max-w-[560px]">{featured.description}</p></Reveal>

          <Reveal delay={0.3}>
            <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 border-t border-paper/15">
              {specs.map(s => (
                <div key={s.l} className="flex flex-col py-6 pr-4 border-b border-paper/15 sm:border-b-0">
                  <dt className="label text-paper/50 order-2 mt-2">{s.l}</dt>
                  <dd className="font-serif font-light text-[44px] leading-none -order-1">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-paper/15 pt-8">
              <div>
                <p className="label text-paper/50 mb-2">Guide price · illustrative</p>
                <p className="font-serif text-[40px] leading-none">{usd(featured.price)}</p>
                <p className="mt-2 text-[13px] text-paper/60">{locationName(featured.location)}, {loc.region}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => onOpen(featured.id)} className="btn-light group">View property <Arrow className="transition-transform duration-500 group-hover:translate-x-1" /></button>
                <button onClick={() => onContact(featured.id)} className="btn border border-paper/40 hover:bg-paper hover:text-charcoal">Contact agent</button>
              </div>
            </div>
          </Reveal>

          {/* Gallery strip */}
          <Reveal delay={0.1} className="mt-16">
            <div className="flex items-center justify-between mb-5">
              <p className="label text-paper/50">Gallery</p>
              <div className="flex gap-2">
                <button onClick={() => shift(-1)} className="h-11 w-11 flex items-center justify-center border border-paper/25 hover:bg-paper hover:text-charcoal transition-colors" aria-label="Previous image"><ArrowLeft /></button>
                <button onClick={() => shift(1)} className="h-11 w-11 flex items-center justify-center border border-paper/25 hover:bg-paper hover:text-charcoal transition-colors" aria-label="Next image"><Arrow /></button>
              </div>
            </div>
            <div ref={strip} tabIndex={0} aria-label="Casa Cumbre gallery" data-lenis-prevent-horizontal
              onKeyDown={e => { if (e.key === 'ArrowRight') shift(1); if (e.key === 'ArrowLeft') shift(-1) }}
              className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory">
              {featured.gallery.slice(1).map(s => (
                <figure key={s} className="group snap-start shrink-0 w-[62%] sm:w-[38%] aspect-[3/4] overflow-hidden relative">
                  <img src={img(s)} alt={sceneAlt[s]} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-lux group-hover:scale-105" />
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
