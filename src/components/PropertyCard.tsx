import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useState, type MouseEvent } from 'react'
import { img, locationName, sceneAlt, usd, type Property } from '../data/properties'
import { Arrow, Specs } from './Icons'
import { ease } from './Reveal'

/** Editorial property card with a slow zoom and a cursor-following "View" disc. */
export function PropertyCard({ p, onOpen, aspect = 'aspect-[4/5]', priority = false, compact = false }:
  { p: Property; onOpen: (id: string) => void; aspect?: string; priority?: boolean; compact?: boolean }) {
  const [hover, setHover] = useState(false)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 300, damping: 30 }), y = useSpring(my, { stiffness: 300, damping: 30 })
  const move = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left); my.set(e.clientY - r.top)
  }

  return (
    <article className="group">
      <button type="button" onClick={() => onOpen(p.id)} onMouseMove={move}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        className={`relative block w-full overflow-hidden bg-sand ${aspect} cursor-none`} aria-label={`View ${p.name}, ${locationName(p.location)}`}>
        <img src={img(p.scene, compact)} srcSet={`${img(p.scene, true)} 360w, ${img(p.scene)} 720w`}
          sizes="(min-width: 1024px) 40vw, 90vw" alt={sceneAlt[p.scene]} loading={priority ? 'eager' : 'lazy'} decoding="async"
          style={{ objectPosition: p.focus }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-lux group-hover:scale-[1.06]" />
        <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-700 group-hover:bg-charcoal/15" />
        <span className="absolute left-4 top-4 label bg-paper/90 text-charcoal px-3 py-1.5">{p.type}</span>
        <motion.span aria-hidden style={{ x, y, translateX: '-50%', translateY: '-50%' }}
          animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }} transition={{ duration: 0.45, ease }}
          className="pointer-events-none absolute left-0 top-0 hidden md:flex h-24 w-24 items-center justify-center rounded-full bg-paper/90 text-charcoal label backdrop-blur">
          View
        </motion.span>
      </button>

      <div className="pt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="label text-bronze mb-2">{locationName(p.location)}</p>
          <h3 className={`font-serif font-light leading-none ${compact ? 'text-[26px]' : 'text-[clamp(28px,2.6vw,38px)]'} transition-transform duration-700 ease-lux group-hover:translate-x-1`}>{p.name}</h3>
        </div>
        <p className="shrink-0 font-serif text-[20px] pt-6">{usd(p.price)}</p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 border-t hairline pt-4">
        <Specs beds={p.beds} baths={p.baths} size={p.size} />
        <button onClick={() => onOpen(p.id)} className="group/btn shrink-0 flex items-center gap-2 label hover:text-bronze transition-colors" tabIndex={-1} aria-hidden>
          View property <Arrow className="transition-transform duration-500 group-hover/btn:translate-x-1" />
        </button>
      </div>
    </article>
  )
}
