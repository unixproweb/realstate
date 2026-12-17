import { AnimatePresence, MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { emptyFilters, type Filters } from './data/filters'
import { properties } from './data/properties'
import { lockScroll, scrollToId, useSmoothScroll } from './hooks/smooth'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Collection } from './components/Collection'
import { Featured } from './components/Featured'
import { Expertise } from './components/Expertise'
import { Locations } from './components/Locations'
import { Search } from './components/Search'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { PropertyDetail } from './components/PropertyDetail'

// A property view can be linked directly with #<property-id>.
const fromHash = () => {
  const h = location.hash.slice(1)
  return properties.some(p => p.id === h) ? h : null
}

export default function App() {
  useSmoothScroll()
  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [open, setOpen] = useState<string | null>(fromHash)
  const [contactFor, setContactFor] = useState('')

  useEffect(() => {
    lockScroll(!!open)
    try { history.replaceState(null, '', open ? `#${open}` : location.pathname + location.search) } catch { /* sandboxed */ }
  }, [open])

  useEffect(() => {
    const onHash = () => setOpen(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const openProperty = useCallback((id: string) => setOpen(id), [])
  const close = useCallback(() => setOpen(null), [])

  const search = (f: Partial<Filters>) => { setFilters({ ...emptyFilters, ...f }); scrollToId('search') }
  const contactAbout = (id: string) => { setContactFor(id); scrollToId('contact') }

  return (
    <MotionConfig reducedMotion="user">
      <a href="#collection" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:left-4 focus:top-4 focus:bg-paper focus:px-4 focus:py-2">Skip to properties</a>
      <Nav />
      <main>
        <Hero onSearch={search} />
        <Collection onOpen={openProperty} />
        <Featured onOpen={openProperty} onContact={contactAbout} />
        <Expertise />
        <Locations onExplore={id => search({ location: id })} />
        <Search filters={filters} setFilters={setFilters} onOpen={openProperty} />
        <About />
        <Contact propertyId={contactFor} />
      </main>
      <Footer />
      <AnimatePresence>
        {open && <PropertyDetail key="detail" id={open} onClose={close} onOpen={openProperty} />}
      </AnimatePresence>
    </MotionConfig>
  )
}
