import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { scrollToId } from '../hooks/smooth'
import { navLinks } from './Nav'
import { contact } from './Contact'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])

  return (
    <footer ref={ref} className="relative bg-charcoal text-paper overflow-hidden border-t border-paper/10">
      <div className="wrap pt-20 pb-8 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="label text-paper/45 mb-4">Explore</p>
          <ul className="space-y-2">
            {navLinks.map(l => <li key={l.id}><a href={`#${l.id}`} onClick={e => { e.preventDefault(); scrollToId(l.id) }} className="link-u text-[15px] text-paper/80">{l.label}</a></li>)}
          </ul>
        </div>
        <div>
          <p className="label text-paper/45 mb-4">Contact</p>
          <p className="text-[15px] text-paper/80 leading-relaxed">{contact.email}<br />{contact.whatsapp}<br />{contact.office[1]}</p>
        </div>
        <div className="lg:col-span-2">
          <p className="label text-paper/45 mb-4">About this site</p>
          <p className="text-[14px] text-paper/60 leading-relaxed max-w-[460px]">
            This is a demonstration website. Altura, its properties, prices, people and contact details are fictional and shown for illustration only; they are not real listings or an offer of sale.
          </p>
        </div>
      </div>
      <motion.p aria-hidden style={{ y }} className="font-serif font-light leading-[0.8] tracking-[0.04em] text-center text-[25vw] text-paper/[0.07] select-none -mb-[3vw]">
        ALTURA
      </motion.p>
      <div className="wrap relative flex flex-wrap justify-between gap-4 border-t border-paper/10 py-6 text-[12px] text-paper/45">
        <span>© {new Date().getFullYear()} Altura · Demonstration</span>
        <a href="#top" onClick={e => { e.preventDefault(); scrollToId('top') }} className="link-u uppercase tracking-label">Back to top</a>
      </div>
    </footer>
  )
}
