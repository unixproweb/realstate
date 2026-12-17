import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'
import { lockScroll, scrollToId } from '../hooks/smooth'
import { ease } from './Reveal'
import { Close } from './Icons'

export const navLinks = [
  { id: 'collection', label: 'Collection' },
  { id: 'featured', label: 'Featured' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'locations', label: 'Locations' },
  { id: 'search', label: 'Search' },
  { id: 'about', label: 'About' },
]

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-baseline gap-2 ${className}`}>
      <span className="font-serif text-[26px] leading-none tracking-[0.18em]">ALTURA</span>
      <span className="hidden sm:inline text-[10px] uppercase tracking-label opacity-60">Private Real Estate</span>
    </span>
  )
}

export function Nav() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', v => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(v > window.innerHeight * 0.85)
    setHidden(v > 400 && v > prev + 4 && !open)
    if (v < prev - 4) setHidden(false)
  })

  useEffect(() => {
    lockScroll(open)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => { setOpen(false); setTimeout(() => scrollToId(id), open ? 450 : 0) }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.8, ease, delay: hidden ? 0 : 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${solid ? 'bg-paper/85 text-charcoal backdrop-blur-md border-b hairline' : 'text-paper'}`}>
        <nav className="wrap flex h-[72px] items-center justify-between" aria-label="Main">
          <a href="#top" onClick={e => { e.preventDefault(); go('top') }} aria-label="Altura, back to top"><Logo /></a>
          <ul className="hidden lg:flex items-center gap-9">
            {navLinks.map(l => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={e => { e.preventDefault(); go(l.id) }} className="link-u label py-1">{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <a href="#contact" onClick={e => { e.preventDefault(); go('contact') }}
              className={`hidden sm:inline-flex btn h-10 px-5 border ${solid ? 'border-charcoal hover:bg-charcoal hover:text-paper' : 'border-paper/60 hover:bg-paper hover:text-charcoal'}`}>
              Book a viewing
            </a>
            <button onClick={() => setOpen(true)} className="lg:hidden flex h-11 w-11 flex-col items-center justify-center gap-[6px]" aria-label="Open menu" aria-expanded={open}>
              <span className="block h-px w-7 bg-current" /><span className="block h-px w-7 bg-current translate-x-1" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label="Menu"
            className="fixed inset-0 z-[60] bg-charcoal text-paper grain flex flex-col"
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease }}>
            <div className="wrap flex h-[72px] items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center" aria-label="Close menu" autoFocus><Close width={24} height={24} /></button>
            </div>
            <ul className="wrap flex-1 flex flex-col justify-center gap-1">
              {[...navLinks, { id: 'contact', label: 'Contact' }].map((l, i) => (
                <li key={l.id} className="overflow-hidden">
                  <motion.a href={`#${l.id}`} onClick={e => { e.preventDefault(); go(l.id) }}
                    className="display block text-[clamp(44px,12vw,84px)] py-1 hover:text-bronze-light hover:italic transition-colors"
                    initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.05 }}>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div className="wrap pb-10 grid grid-cols-2 gap-4 text-[13px] text-paper/60" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.6 } }} exit={{ opacity: 0 }}>
              <p>concierge@altura.example<br />By appointment</p>
              <p className="text-right">Demonstration site<br />Fictional listings</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
