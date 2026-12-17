import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type FormEvent } from 'react'
import { properties } from '../data/properties'
import { Arrow, Check } from './Icons'
import { ease } from './Reveal'

/**
 * Enquiry + appointment form. This is a demonstration: nothing is sent anywhere.
 * Wire `onSubmit` to your CRM, email service or form backend before launch.
 */
export function InquiryForm({ idPrefix, propertyId = '', dark = false, withAppointment = true }:
  { idPrefix: string; propertyId?: string; dark?: boolean; withAppointment?: boolean }) {
  const [prop, setProp] = useState(propertyId)
  const [mode, setMode] = useState<'in-person' | 'video'>('in-person')
  const [sent, setSent] = useState(false)
  useEffect(() => setProp(propertyId), [propertyId])

  const id = (s: string) => `${idPrefix}-${s}`
  const field = `field ${dark ? 'border-paper/25 placeholder:text-paper/40 text-paper' : ''}`
  const lab = `label ${dark ? 'text-paper/55' : 'text-charcoal-mute'}`
  const today = new Date()
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease }}
            className="py-16" role="status">
            <span className={`flex h-14 w-14 items-center justify-center rounded-full border ${dark ? 'border-paper/40' : 'border-charcoal/30'}`}><Check width={22} height={22} /></span>
            <p className="mt-8 font-serif text-[40px] font-light leading-tight">Thank you.</p>
            <p className={`mt-4 max-w-[420px] leading-relaxed ${dark ? 'text-paper/70' : 'text-charcoal-mute'}`}>
              Your request was recorded on this page only. This is a demonstration site, so no message has been sent to anyone.
            </p>
            <button onClick={() => setSent(false)} className="mt-8 link-u label">Send another request</button>
          </motion.div>
        ) : (
          <motion.form key="form" data-keep onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="grid gap-x-8 gap-y-7 sm:grid-cols-2" aria-label="Enquiry form">
            <label htmlFor={id('name')}><span className={lab}>Full name</span>
              <input id={id('name')} name="name" required autoComplete="name" className={field} placeholder="Your name" /></label>
            <label htmlFor={id('email')}><span className={lab}>Email</span>
              <input id={id('email')} name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" /></label>
            <label htmlFor={id('phone')}><span className={lab}>Phone / WhatsApp</span>
              <input id={id('phone')} name="phone" type="tel" autoComplete="tel" className={field} placeholder="+52 …" /></label>
            <label htmlFor={id('interest')}><span className={lab}>I am interested in</span>
              <select id={id('interest')} name="interest" className={`select ${dark ? 'text-paper border-paper/25 [&>option]:text-charcoal' : ''}`} defaultValue="buying">
                <option value="buying">Buying a home</option>
                <option value="selling">Selling a property</option>
                <option value="investment">Investment</option>
                <option value="advisory">Advisory</option>
                <option value="management">Property management</option>
              </select></label>
            <label htmlFor={id('property')} className="sm:col-span-2"><span className={lab}>Property (optional)</span>
              <select id={id('property')} name="property" value={prop} onChange={e => setProp(e.target.value)} className={`select ${dark ? 'text-paper border-paper/25 [&>option]:text-charcoal' : ''}`}>
                <option value="">No specific property</option>
                {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select></label>

            {withAppointment && (
              <fieldset className="sm:col-span-2 grid gap-x-8 gap-y-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                <legend className={`${lab} mb-4`}>Request an appointment</legend>
                <label htmlFor={id('date')}><span className={lab}>Preferred date</span>
                  <input id={id('date')} name="date" type="date" min={minDate} className={`${field} ${dark ? '[color-scheme:dark]' : ''}`} /></label>
                <label htmlFor={id('time')}><span className={lab}>Time</span>
                  <select id={id('time')} name="time" defaultValue="morning" className={`select ${dark ? 'text-paper border-paper/25 [&>option]:text-charcoal' : ''}`}>
                    <option value="morning">Morning</option><option value="midday">Midday</option><option value="afternoon">Afternoon</option>
                  </select></label>
                <div className="flex gap-2" role="radiogroup" aria-label="Meeting type">
                  {(['in-person', 'video'] as const).map(m => (
                    <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)}
                      className={`h-11 px-4 label border transition-colors ${mode === m ? (dark ? 'bg-paper text-charcoal border-paper' : 'bg-charcoal text-paper border-charcoal') : (dark ? 'border-paper/30' : 'border-charcoal/25')}`}>
                      {m === 'in-person' ? 'In person' : 'Video call'}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <label htmlFor={id('message')} className="sm:col-span-2"><span className={lab}>Message</span>
              <textarea id={id('message')} name="message" rows={3} className={`${field} resize-none`} placeholder="Tell us what you are looking for" /></label>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className={`text-[12px] max-w-[340px] ${dark ? 'text-paper/45' : 'text-charcoal-mute'}`}>Demonstration form — submissions are not sent or stored.</p>
              <button type="submit" className={`${dark ? 'btn-light' : 'btn-dark'} group`}>
                Send request <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
