import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { locations, media, propertyTypes } from '../data/properties'
import type { Filters } from '../data/filters'
import { reducedMotion } from '../hooks/smooth'
import { ease } from './Reveal'
import { Arrow } from './Icons'

const Line = ({ children, delay, className = '' }: { children: string; delay: number; className?: string }) => (
  <span className={`block overflow-hidden ${className}`}>
    <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.5, ease, delay }}>{children}</motion.span>
  </span>
)

export function Hero({ onSearch }: { onSearch: (f: Partial<Filters>) => void }) {
  const ref = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [loc, setLoc] = useState('')
  const [type, setType] = useState('')
  const [playing, setPlaying] = useState(true)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const winScale = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const topY = useTransform(scrollYProgress, [0, 1], ['0%', '-60%'])
  const botY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  useEffect(() => {
    if (reducedMotion()) { video.current?.pause(); setPlaying(false) }
  }, [])

  const toggle = () => {
    const v = video.current
    if (!v) return
    if (v.paused) { v.play().catch(() => {}); setPlaying(true) } else { v.pause(); setPlaying(false) }
  }

  const submit = (e: FormEvent) => { e.preventDefault(); onSearch({ location: loc, type }) }

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[680px] overflow-hidden bg-charcoal text-paper grain" aria-label="Introduction">
      {/* Ambient backdrop for wide screens */}
      <img src={media('hero-poster.jpg')} alt="" aria-hidden className="absolute inset-0 hidden lg:block h-full w-full object-cover opacity-[0.16] blur-2xl scale-110" />

      {/* Video: full-bleed on mobile, a tall architectural window on desktop */}
      <div className="absolute inset-0 lg:flex lg:items-center lg:justify-center lg:pt-6">
        <motion.div style={{ scale: winScale }}
          initial={{ clipPath: 'inset(48% 0% 48% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} transition={{ duration: 1.8, ease, delay: 0.1 }}
          className="relative h-full w-full lg:h-[76vh] lg:w-auto lg:aspect-[9/16] overflow-hidden">
          <video ref={video} className="absolute inset-0 h-full w-full object-cover" src={media('hero.mp4')} poster={media('hero-poster.jpg')}
            autoPlay muted loop playsInline preload="auto" aria-label="Video tour of a white modernist villa above forested mountains" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/55 via-charcoal/10 to-charcoal/80 lg:from-charcoal/35 lg:via-charcoal/20 lg:to-charcoal/45" />
        </motion.div>
      </div>

      {/* Headline: crosses the window with an inverting blend on desktop */}
      <h1 className="sr-only">Find your place beyond ordinary.</h1>
      <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col justify-center pb-[18vh] lg:pb-[12vh] [text-shadow:0_2px_40px_rgba(27,26,24,0.35)]">
        <motion.div style={{ y: topY }} className="wrap">
          <p className="display uppercase text-[clamp(54px,10.6vw,200px)] text-paper">
            <Line delay={0.6}>Find your</Line>
            <Line delay={0.72} className="lg:pl-[38%]">place</Line>
          </p>
        </motion.div>
        <motion.div style={{ y: botY }} className="wrap mt-[2vh]">
          <p className="display uppercase italic text-[clamp(40px,6.8vw,128px)] text-paper/95 lg:text-right">
            <Line delay={0.9}>Beyond</Line>
            <Line delay={1.0} className="lg:pr-[4%]">ordinary.</Line>
          </p>
        </motion.div>
      </div>

      {/* Supporting copy and the property search */}
      <motion.div style={{ opacity: fade }} className="absolute inset-x-0 bottom-0 z-10">
        <div className="wrap pb-6 sm:pb-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 1.3 }}
            className="max-w-[360px] text-[15px] leading-relaxed text-paper/85">
            Exceptional properties. Distinctive locations. A more considered way to discover real estate.
          </motion.p>

          <motion.form onSubmit={submit} role="search" aria-label="Quick property search"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 1.45 }}
            className="grid grid-cols-2 sm:grid-cols-[1fr_1fr_auto] bg-charcoal/55 backdrop-blur-xl border border-paper/15 text-paper lg:w-[640px]">
            <label className="px-5 py-3 border-r border-paper/15">
              <span className="label block text-paper/55 mb-1">Location</span>
              <select value={loc} onChange={e => setLoc(e.target.value)} className="w-full bg-transparent outline-none appearance-none cursor-pointer text-[15px]">
                <option value="" className="text-charcoal">All destinations</option>
                {locations.map(l => <option key={l.id} value={l.id} className="text-charcoal">{l.name}</option>)}
              </select>
            </label>
            <label className="px-5 py-3 sm:border-r border-paper/15">
              <span className="label block text-paper/55 mb-1">Property type</span>
              <select value={type} onChange={e => setType(e.target.value)} className="w-full bg-transparent outline-none appearance-none cursor-pointer text-[15px]">
                <option value="" className="text-charcoal">Any type</option>
                {propertyTypes.map(t => <option key={t} className="text-charcoal">{t}</option>)}
              </select>
            </label>
            <button type="submit" className="group col-span-2 sm:col-span-1 flex items-center justify-center gap-3 bg-paper text-charcoal px-7 h-14 sm:h-auto label hover:bg-bronze hover:text-paper transition-colors duration-500">
              Discover <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
            </button>
          </motion.form>
        </div>
        <div className="wrap hidden lg:flex items-center justify-between border-t border-paper/15 py-4 text-[11px] uppercase tracking-label text-paper/55">
          <span>18°59′ N · 99°06′ W</span>
          <button onClick={toggle} className="link-u uppercase" aria-pressed={!playing}>{playing ? 'Pause film' : 'Play film'}</button>
          <span>Scroll to explore</span>
        </div>
      </motion.div>
    </section>
  )
}
