import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { applyFilters, emptyFilters, priceSteps, sizeSteps, type Filters } from '../data/filters'
import { locations, properties, propertyTypes, usdShort } from '../data/properties'
import { PropertyCard } from './PropertyCard'
import { MaskText, Reveal, ease } from './Reveal'

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'size-desc'

function Select({ id, label, value, onChange, options }:
  { id: string; label: string; value: string | number; onChange: (v: string) => void; options: { v: string | number; t: string }[] }) {
  return (
    <label htmlFor={id} className="block">
      <span className="label text-charcoal-mute">{label}</span>
      <select id={id} value={value} onChange={e => onChange(e.target.value)} className="select">
        {options.map(o => <option key={o.v} value={o.v}>{o.t}</option>)}
      </select>
    </label>
  )
}

export function Search({ filters, setFilters, onOpen }:
  { filters: Filters; setFilters: (f: Filters) => void; onOpen: (id: string) => void }) {
  const [sort, setSort] = useState<Sort>('featured')
  const set = (k: keyof Filters) => (v: string) => setFilters({ ...filters, [k]: k === 'location' || k === 'type' ? v : Number(v) })

  const results = useMemo(() => {
    const r = applyFilters(filters)
    if (sort === 'price-asc') return [...r].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...r].sort((a, b) => b.price - a.price)
    if (sort === 'size-desc') return [...r].sort((a, b) => b.size - a.size)
    return r
  }, [filters, sort])

  const active = Object.entries(filters).filter(([, v]) => v).length
  const any = (t: string) => [{ v: 0, t }]
  const counts = (label: string) => [...any('Any'), ...[1, 2, 3, 4, 5].map(n => ({ v: n, t: `${n}+ ${label}` }))]

  return (
    <section id="search" className="relative bg-ivory py-24 sm:py-32 lg:py-40" aria-labelledby="search-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-8">
            <Reveal><p className="label text-bronze mb-6">Property search</p></Reveal>
            <MaskText as="h2" text="Find the one" className="display text-[clamp(52px,8vw,136px)]" />
          </div>
          <Reveal className="lg:col-span-4 text-[13px] text-charcoal-mute lg:text-right" delay={0.15}>
            Filtering {properties.length} demonstration listings. Prices are illustrative, in US dollars.
          </Reveal>
        </div>

        <Reveal>
          <form role="search" aria-label="Filter properties" onSubmit={e => e.preventDefault()}
            className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-7 gap-x-6 gap-y-6 bg-paper p-6 sm:p-8 border hairline">
            <div className="col-span-2 md:col-span-2 xl:col-span-1">
              <Select id="f-location" label="Location" value={filters.location} onChange={set('location')}
                options={[{ v: '', t: 'All destinations' }, ...locations.map(l => ({ v: l.id, t: l.name }))]} />
            </div>
            <Select id="f-min" label="Min. price" value={filters.minPrice} onChange={set('minPrice')}
              options={[...any('No minimum'), ...priceSteps.map(p => ({ v: p, t: usdShort(p) }))]} />
            <Select id="f-max" label="Max. price" value={filters.maxPrice} onChange={set('maxPrice')}
              options={[...any('No maximum'), ...priceSteps.map(p => ({ v: p, t: usdShort(p) }))]} />
            <Select id="f-type" label="Type" value={filters.type} onChange={set('type')}
              options={[{ v: '', t: 'Any type' }, ...propertyTypes.map(t => ({ v: t, t }))]} />
            <Select id="f-beds" label="Bedrooms" value={filters.beds} onChange={set('beds')} options={counts('beds')} />
            <Select id="f-baths" label="Bathrooms" value={filters.baths} onChange={set('baths')} options={counts('baths')} />
            <Select id="f-size" label="Size" value={filters.size} onChange={set('size')}
              options={[...any('Any size'), ...sizeSteps.map(s => ({ v: s, t: `${s}+ m²` }))]} />
          </form>
        </Reveal>

        <div className="mt-8 mb-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[14px]" aria-live="polite">
            <span className="font-serif text-[28px] mr-2">{results.length}</span>
            <span className="text-charcoal-mute">of {properties.length} properties</span>
            {active > 0 && (
              <button onClick={() => setFilters(emptyFilters)} className="ml-5 link-u label text-bronze">Clear {active} filter{active > 1 ? 's' : ''}</button>
            )}
          </p>
          <label className="flex items-center gap-3">
            <span className="label text-charcoal-mute">Sort</span>
            <select id="f-sort" value={sort} onChange={e => setSort(e.target.value as Sort)} className="select w-auto py-2">
              <option value="featured">Curated order</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="size-desc">Largest first</option>
            </select>
          </label>
        </div>

        <motion.ul layout className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((p, i) => (
              <motion.li key={p.id} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.7, ease, delay: Math.min(i, 6) * 0.04 }}>
                <PropertyCard p={p} onOpen={onOpen} aspect="aspect-[4/3]" compact />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {results.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-serif text-[36px] font-light">Nothing matches — yet.</p>
            <p className="mt-3 text-charcoal-mute">Try widening the price range, or tell us what you are looking for.</p>
            <button onClick={() => setFilters(emptyFilters)} className="btn-dark mt-8">Reset filters</button>
          </div>
        )}
      </div>
    </section>
  )
}
