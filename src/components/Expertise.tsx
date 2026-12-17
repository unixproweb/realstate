import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { useState, type MouseEvent } from 'react'
import { img, sceneAlt, services } from '../data/properties'
import { MaskText, Reveal, ease } from './Reveal'
import { Arrow } from './Icons'

/** Services as an editorial index; on desktop a photograph trails the cursor. */
export function Expertise() {
  const [active, setActive] = useState<number | null>(null)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 140, damping: 22 }), y = useSpring(my, { stiffness: 140, damping: 22 })
  const move = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left); my.set(e.clientY - r.top)
  }

  return (
    <section id="expertise" className="relative bg-ivory py-24 sm:py-32 lg:py-44" aria-labelledby="expertise-title">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
          <Reveal><p className="label text-bronze mb-6">Our expertise</p></Reveal>
          <MaskText as="h2" text={'Every side\nof property'} className="display text-[clamp(48px,6vw,96px)]" />
          <Reveal delay={0.15}>
            <p className="mt-8 text-[16px] leading-[1.8] text-charcoal-mute max-w-[380px]">
              One relationship that covers the whole life of a property — finding it, understanding its value, buying well and looking after it afterwards.
            </p>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7 lg:col-start-6" onMouseMove={move} onMouseLeave={() => setActive(null)}>
          <ul className="border-t hairline">
            {services.map((s, i) => (
              <li key={s.title} onMouseEnter={() => setActive(i)}>
                <Reveal delay={i * 0.05} y={24}>
                  <div className="group grid grid-cols-[1fr_auto] sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto] gap-x-8 gap-y-3 items-baseline border-b hairline py-8 sm:py-10 cursor-default">
                    <h3 className="font-serif font-light text-[clamp(30px,3.4vw,52px)] leading-[1] transition-all duration-700 ease-lux group-hover:translate-x-3 group-hover:italic group-hover:text-bronze">
                      {s.title}
                    </h3>
                    <p className="col-span-2 sm:col-span-1 row-start-2 sm:row-start-auto text-[15px] leading-relaxed text-charcoal-mute max-w-[360px]">{s.text}</p>
                    <Arrow className="row-start-1 col-start-2 sm:col-start-3 text-charcoal/40 transition-all duration-700 group-hover:text-bronze group-hover:-rotate-45" width={22} height={22} />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <AnimatePresence>
            {active !== null && (
              <motion.div aria-hidden key="float" style={{ x, y, translateX: '-50%', translateY: '-60%' }}
                initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }} transition={{ duration: 0.5, ease }}
                className="pointer-events-none absolute left-0 top-0 hidden lg:block w-[220px] aspect-[3/4] overflow-hidden z-10 shadow-2xl">
                <AnimatePresence initial={false}>
                  <motion.img key={active} src={img(services[active].scene, true)} alt={sceneAlt[services[active].scene]}
                    initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease }}
                    className="absolute inset-0 h-full w-full object-cover" />
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
