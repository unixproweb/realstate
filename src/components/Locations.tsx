import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { countIn, img, locations, sceneAlt } from '../data/properties'
import { Arrow } from './Icons'
import { MaskText, Reveal, ease } from './Reveal'

/** Destination index: names on one side, an atmospheric photograph that follows the selection. */
export function Locations({ onExplore }: { onExplore: (id: string) => void }) {
  const [active, setActive] = useState(0)
  const l = locations[active]
  const n = countIn(l.id)

  return (
    <section id="locations" className="relative bg-paper py-24 sm:py-32 lg:py-44 overflow-hidden" aria-labelledby="locations-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end mb-14 lg:mb-20">
          <div className="lg:col-span-7">
            <Reveal><p className="label text-bronze mb-6">Destinations</p></Reveal>
            <MaskText as="h2" text={'Places worth\narriving at'} className="display text-[clamp(52px,8vw,136px)]" />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
            <p className="text-[16px] leading-[1.8] text-charcoal-mute">Six regions of Mexico, each with its own landscape and its own way of living. Select a destination to see what is available.</p>
          </Reveal>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <ul className="lg:col-span-5 border-t hairline" role="tablist" aria-label="Destinations">
            {locations.map((loc, i) => {
              const on = i === active
              return (
                <li key={loc.id} className="border-b hairline">
                  <button role="tab" aria-selected={on} aria-controls="location-panel" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                    className="group w-full flex items-baseline justify-between gap-4 py-5 text-left">
                    <span className={`font-serif font-light text-[clamp(30px,3.2vw,48px)] leading-none transition-all duration-700 ease-lux ${on ? 'italic text-bronze translate-x-3' : 'text-charcoal/45 group-hover:text-charcoal'}`}>
                      {loc.name}
                    </span>
                    <span className={`label shrink-0 transition-colors ${on ? 'text-charcoal' : 'text-charcoal/40'}`}>{countIn(loc.id)} homes</span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div id="location-panel" role="tabpanel" aria-live="polite" className="lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] overflow-hidden bg-sand">
              <AnimatePresence initial={false}>
                <motion.img key={l.id} src={img(l.scene)} alt={sceneAlt[l.scene]} style={{ objectPosition: l.focus }}
                  initial={{ clipPath: 'inset(0 0 0 100%)', scale: 1.15 }} animate={{ clipPath: 'inset(0 0 0 0%)', scale: 1 }} exit={{ opacity: 0.6 }}
                  transition={{ duration: 1.1, ease }} className="absolute inset-0 h-full w-full object-cover" />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 text-paper">
                <AnimatePresence mode="wait">
                  <motion.div key={l.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.6, ease }}>
                    <p className="label text-sand mb-3">{l.region}</p>
                    <p className="font-serif text-[clamp(22px,2.2vw,30px)] leading-snug max-w-[440px]">{l.blurb}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-6">
                      <button onClick={() => onExplore(l.id)} className="btn-light group">
                        Explore {l.name} <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
                      </button>
                      <span className="text-[13px] text-paper/75">{n} {n === 1 ? 'property' : 'properties'} available · demo</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <p className="mt-3 text-[12px] text-charcoal-mute">{l.coords[0].toFixed(2)}° N · {Math.abs(l.coords[1]).toFixed(2)}° W · Photography illustrative</p>
          </div>
        </div>
      </div>
    </section>
  )
}
