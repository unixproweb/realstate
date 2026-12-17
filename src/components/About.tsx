import { img, sceneAlt } from '../data/properties'
import { MaskText, Reveal, RevealImage } from './Reveal'

const principles = [
  { t: 'Listen first', d: 'Every search begins with a conversation about how you want to live — the light you wake up to, the people you host, the years ahead — before any listing is shown.' },
  { t: 'Curate, don\u2019t list', d: 'We present fewer properties, and present them properly: with honest photography, clear plans and the context of the place around them.' },
  { t: 'Advise beyond the sale', d: 'Pricing, due diligence, legal process and the care of a home after the keys change hands are part of the same relationship.' },
]

export function About() {
  return (
    <section id="about" className="relative bg-paper py-24 sm:py-32 lg:py-44" aria-labelledby="about-title">
      <div className="wrap">
        <Reveal><p className="label text-bronze mb-10">About the agency</p></Reveal>
        <MaskText as="h2" stagger={0.025}
          text={'A home should be chosen the way\nit was designed — slowly, with\nattention to light, land and proportion.'}
          className="display text-[clamp(36px,5.4vw,92px)] max-w-[1300px]" />

        <div className="mt-20 lg:mt-28 grid gap-14 lg:grid-cols-12">
          <RevealImage src={img(3)} alt={sceneAlt[3]} parallax={10} className="lg:col-span-5 aspect-[4/5]" />
          <div className="lg:col-span-6 lg:col-start-7 flex flex-col justify-between gap-12">
            <Reveal>
              <p className="text-[18px] leading-[1.8] text-charcoal-mute max-w-[560px]">
                Altura approaches real estate as an architectural practice would: by understanding a site, its orientation and its potential before talking about price.
                Our role is to help you see a property clearly, decide with confidence and enjoy it for a long time.
              </p>
            </Reveal>
            <ol className="border-t hairline">
              {principles.map((p, i) => (
                <li key={p.t}>
                  <Reveal delay={i * 0.08} y={20}>
                    <div className="grid sm:grid-cols-[200px_1fr] gap-3 sm:gap-10 py-8 border-b hairline">
                      <h3 className="font-serif text-[28px] font-light leading-tight">{p.t}</h3>
                      <p className="text-[15px] leading-[1.8] text-charcoal-mute">{p.d}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
