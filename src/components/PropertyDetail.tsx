import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { agents, img, locationName, locations, properties, sceneAlt, usd, type Property } from '../data/properties'
import { Arrow, ArrowLeft, Bath, Bed, Area, Check, Chat, Close, Pin } from './Icons'
import { InquiryForm } from './InquiryForm'
import { FloorPlan, MapView } from './Plans'
import { PropertyCard } from './PropertyCard'
import { contact } from './Contact'
import { ease } from './Reveal'

const Section = ({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) => (
  <section id={id} className="grid gap-8 lg:grid-cols-12 py-14 sm:py-20 border-t hairline">
    <h2 className="lg:col-span-3 label text-bronze pt-2">{title}</h2>
    <div className="lg:col-span-9">{children}</div>
  </section>
)

/** Full-screen property page, opened over the site with a curtain transition. */
export function PropertyDetail({ id, onClose, onOpen }: { id: string; onClose: () => void; onOpen: (id: string) => void }) {
  const p = properties.find(x => x.id === id) as Property
  const loc = locations.find(l => l.id === p.location)!
  const agent = agents[p.agent]
  const scroller = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const [shot, setShot] = useState(0)
  const gallery = p.gallery
  const similar = properties.filter(x => x.id !== p.id && (x.location === p.location || x.type === p.type)).slice(0, 3)

  useEffect(() => {
    closeBtn.current?.focus({ preventScroll: true })
    scroller.current?.scrollTo({ top: 0 })
    setShot(0)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setShot(s => (s + 1) % gallery.length)
      if (e.key === 'ArrowLeft') setShot(s => (s - 1 + gallery.length) % gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [id, onClose, gallery.length])

  const toInquiry = () => scroller.current?.querySelector('#detail-inquiry')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <motion.div role="dialog" aria-modal="true" aria-label={`${p.name}, property details`}
      className="fixed inset-0 z-[70]" initial="hide" animate="show" exit="hide">
      {/* Curtain */}
      <motion.div className="absolute inset-0 bg-charcoal" variants={{ hide: { clipPath: 'inset(100% 0 0 0)' }, show: { clipPath: 'inset(0% 0 0 0)' } }} transition={{ duration: 0.8, ease }} />
      <motion.div ref={scroller} data-lenis-prevent className="absolute inset-0 overflow-y-auto overscroll-contain bg-paper"
        variants={{ hide: { clipPath: 'inset(100% 0 0 0)' }, show: { clipPath: 'inset(0% 0 0 0)' } }} transition={{ duration: 0.9, ease, delay: 0.12 }}>

        {/* Top bar */}
        <div className="sticky top-0 z-20 bg-paper/90 backdrop-blur-md border-b hairline">
          <div className="wrap flex h-[64px] items-center justify-between gap-4">
            <button ref={closeBtn} onClick={onClose} className="group flex items-center gap-3 label">
              <ArrowLeft className="transition-transform duration-500 group-hover:-translate-x-1" /> <span className="hidden sm:inline">Back to Altura</span>
            </button>
            <p className="font-serif text-[22px] truncate">{p.name}</p>
            <div className="flex items-center gap-3">
              <button onClick={toInquiry} className="hidden sm:inline-flex btn-dark h-10 px-5">Enquire</button>
              <button onClick={onClose} className="h-11 w-11 flex items-center justify-center" aria-label="Close property"><Close width={22} height={22} /></button>
            </div>
          </div>
        </div>

        {/* Hero */}
        <div className="wrap grid gap-10 lg:grid-cols-12 pt-8 lg:pt-12 pb-14">
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="relative aspect-[3/4] lg:aspect-auto lg:h-[calc(100svh-140px)] overflow-hidden bg-sand">
              <motion.img key={gallery[shot]} src={img(gallery[shot])} alt={sceneAlt[gallery[shot]]}
                style={{ objectPosition: shot === 0 ? p.focus : '50% 50%' }}
                initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease }}
                className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-paper">
                <span className="label bg-charcoal/50 backdrop-blur px-3 py-1.5">{shot + 1} / {gallery.length}</span>
                <div className="flex gap-2">
                  <button onClick={() => setShot(s => (s - 1 + gallery.length) % gallery.length)} className="h-11 w-11 flex items-center justify-center bg-charcoal/50 backdrop-blur hover:bg-paper hover:text-charcoal transition-colors" aria-label="Previous image"><ArrowLeft /></button>
                  <button onClick={() => setShot(s => (s + 1) % gallery.length)} className="h-11 w-11 flex items-center justify-center bg-charcoal/50 backdrop-blur hover:bg-paper hover:text-charcoal transition-colors" aria-label="Next image"><Arrow /></button>
                </div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {gallery.map((s, i) => (
                <button key={i} onClick={() => setShot(i)} aria-label={`Show image ${i + 1}`} aria-current={i === shot}
                  className={`relative aspect-square overflow-hidden transition-opacity ${i === shot ? 'opacity-100 ring-1 ring-charcoal ring-offset-2 ring-offset-paper' : 'opacity-50 hover:opacity-100'}`}>
                  <img src={img(s, true)} alt="" className="absolute inset-0 h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <motion.div className="lg:col-span-6 lg:col-start-7 xl:col-start-7 flex flex-col justify-center"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.5 }}>
            <p className="label text-bronze flex items-center gap-2"><Pin width={14} height={14} />{locationName(p.location)} · {loc.region}</p>
            <h1 className="display text-[clamp(56px,8vw,132px)] mt-5">{p.name}</h1>
            <p className="mt-5 font-serif italic text-[26px] text-charcoal-mute leading-snug max-w-[520px]">{p.tagline}</p>
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 border-y hairline">
              {[
                { i: <Bed width={20} height={20} />, v: p.beds, l: 'Bedrooms' },
                { i: <Bath width={20} height={20} />, v: p.baths, l: 'Bathrooms' },
                { i: <Area width={20} height={20} />, v: `${p.size}`, l: 'm² built' },
                { i: <Area width={20} height={20} />, v: p.land ? p.land.toLocaleString('en-US') : '—', l: 'm² land' },
              ].map(s => (
                <div key={s.l} className="py-5 pr-3 flex flex-col gap-2">
                  <dt className="order-2 label text-charcoal-mute">{s.l}</dt>
                  <dd className="flex items-center gap-2 font-serif text-[34px] leading-none"><span className="text-bronze">{s.i}</span>{s.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="label text-charcoal-mute">Guide price · illustrative</p>
                <p className="font-serif text-[44px] leading-none mt-2">{usd(p.price)}</p>
                <p className="mt-2 text-[13px] text-charcoal-mute">{p.type} · {p.address}</p>
              </div>
              <button onClick={toInquiry} className="btn-dark group">Request a viewing <Arrow className="transition-transform duration-500 group-hover:translate-x-1" /></button>
            </div>
            <p className="mt-6 text-[12px] text-charcoal-mute">Demonstration listing. This property, its price and its agent are fictional.</p>
          </motion.div>
        </div>

        <div className="wrap">
          <Section title="The property">
            <p className="font-serif text-[clamp(24px,2.4vw,34px)] font-light leading-[1.4] max-w-[880px]">{p.description}</p>
          </Section>

          <Section title="Amenities">
            <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {p.amenities.map(a => (
                <li key={a} className="flex items-center gap-3 py-4 border-b hairline text-[16px]"><Check className="text-bronze" />{a}</li>
              ))}
            </ul>
          </Section>

          <Section title="Floor plan"><FloorPlan plan={p.plan} /></Section>

          <Section title="Location">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
              <MapView coords={p.coords} label={`${locationName(p.location)}, ${loc.region}`} />
              <div>
                <p className="font-serif text-[28px] font-light leading-snug">{loc.blurb}</p>
                <p className="mt-5 text-[14px] text-charcoal-mute">Exact address shared with registered buyers after a first conversation.</p>
              </div>
            </div>
          </Section>

          <Section title="Your advisor">
            <div className="flex flex-wrap items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-charcoal text-sand font-serif text-[28px]" aria-hidden>{agent.initials}</span>
                <div>
                  <p className="font-serif text-[32px] leading-none">{agent.name}</p>
                  <p className="mt-2 text-[14px] text-charcoal-mute">{agent.role} · fictional advisor</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={contact.whatsappHref} target="_blank" rel="noopener" className="btn-line"><Chat /> WhatsApp</a>
                <button onClick={toInquiry} className="btn-dark">Schedule a viewing</button>
              </div>
            </div>
          </Section>

          <Section title="Enquire" id="detail-inquiry">
            <InquiryForm idPrefix="detail" propertyId={p.id} />
          </Section>

          {similar.length > 0 && (
            <section className="py-16 border-t hairline">
              <h2 className="display text-[clamp(40px,5vw,72px)] mb-10">You may also consider</h2>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {similar.map(s => <PropertyCard key={s.id} p={s} onOpen={onOpen} aspect="aspect-[4/3]" compact />)}
              </div>
            </section>
          )}
        </div>
        <div className="bg-charcoal text-paper/50 text-[12px] py-6"><div className="wrap">Altura · Demonstration website · All listings fictional</div></div>
      </motion.div>
    </motion.div>
  )
}
