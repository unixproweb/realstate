import { InquiryForm } from './InquiryForm'
import { Calendar, Chat, Mail, Pin } from './Icons'
import { MaskText, Reveal } from './Reveal'

// Placeholder contact details — replace before launch.
export const contact = {
  whatsapp: '+52 00 0000 0000',
  whatsappHref: 'https://wa.me/?text=Hello%20Altura%2C%20I%20would%20like%20to%20know%20more%20about%20your%20properties.',
  email: 'concierge@altura.example',
  office: ['Office address to be confirmed', 'Mexico City'],
  hours: 'Mon–Fri · 9:00–19:00 · Viewings by appointment',
}

export function Contact({ propertyId }: { propertyId: string }) {
  return (
    <section id="contact" className="relative bg-charcoal text-paper grain py-24 sm:py-32 lg:py-44" aria-labelledby="contact-title">
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="label text-bronze-light mb-6">Contact</p></Reveal>
          <MaskText as="h2" text={'Let\u2019s begin a\nconversation'} className="display text-[clamp(46px,5.4vw,96px)]" />
          <Reveal delay={0.15}>
            <p className="mt-8 text-[16px] leading-[1.8] text-paper/70 max-w-[420px]">
              Tell us what you are looking for, or request a private viewing. An advisor will reply personally.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-12 border-t border-paper/15">
              <li className="border-b border-paper/15">
                <a href={contact.whatsappHref} target="_blank" rel="noopener" className="group flex items-center justify-between gap-4 py-5">
                  <span className="flex items-center gap-4"><Chat width={22} height={22} className="text-bronze-light" />
                    <span><span className="block label text-paper/50">WhatsApp</span><span className="text-[16px]">{contact.whatsapp}</span></span></span>
                  <span className="label link-u">Message us</span>
                </a>
              </li>
              <li className="border-b border-paper/15">
                <a href={`mailto:${contact.email}`} className="group flex items-center justify-between gap-4 py-5">
                  <span className="flex items-center gap-4"><Mail width={22} height={22} className="text-bronze-light" />
                    <span><span className="block label text-paper/50">Email</span><span className="text-[16px]">{contact.email}</span></span></span>
                  <span className="label link-u">Write</span>
                </a>
              </li>
              <li className="border-b border-paper/15 flex items-center gap-4 py-5">
                <Pin width={22} height={22} className="text-bronze-light" />
                <span><span className="block label text-paper/50">Office</span><span className="text-[16px]">{contact.office.join(' · ')}</span></span>
              </li>
              <li className="border-b border-paper/15 flex items-center gap-4 py-5">
                <Calendar width={22} height={22} className="text-bronze-light" />
                <span><span className="block label text-paper/50">Hours</span><span className="text-[16px]">{contact.hours}</span></span>
              </li>
            </ul>
            <p className="mt-4 text-[12px] text-paper/40">Contact details are placeholders for this demonstration.</p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7 lg:pt-4" delay={0.1}>
          <InquiryForm idPrefix="contact" propertyId={propertyId} dark />
        </Reveal>
      </div>
    </section>
  )
}
