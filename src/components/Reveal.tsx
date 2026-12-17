import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode, type ElementType } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

/** Fades and lifts content into place once it enters the viewport. */
export function Reveal({ children, delay = 0, y = 36, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 1.1, ease, delay }}>
      {children}
    </motion.div>
  )
}

/** Splits a headline into words that rise from behind a mask. */
export function MaskText({ text, as = 'h2', className = '', delay = 0, stagger = 0.06, animateNow = false }:
  { text: string; as?: ElementType; className?: string; delay?: number; stagger?: number; animateNow?: boolean }) {
  const Tag = as
  const lines = text.split('\n')
  let i = 0
  const trigger = animateNow ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
  return (
    <Tag className={className} aria-label={text.replace(/\n/g, ' ')}>
      <motion.span className="block" initial="hide" {...trigger} aria-hidden>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(' ').map((w, wi) => {
              const d = delay + i++ * stagger
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
                  <motion.span className="inline-block" variants={{ hide: { y: '110%' }, show: { y: '0%', transition: { duration: 1.2, ease, delay: d } } }}>
                    {w}{wi < line.split(' ').length - 1 ? '\u00a0' : ''}
                  </motion.span>
                </span>
              )
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/** Image that unveils with a vertical wipe and settles from a slight zoom, with optional parallax. */
export function RevealImage({ src, alt, className = '', imgClass = '', focus = '50% 50%', parallax = 0, sizes, srcSet }:
  { src: string; alt: string; className?: string; imgClass?: string; focus?: string; parallax?: number; sizes?: string; srcSet?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`])
  return (
    <motion.div ref={ref} className={`relative overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 1.4, ease }}>
      <motion.img src={src} srcSet={srcSet} sizes={sizes} alt={alt} loading="lazy" decoding="async"
        style={{ objectPosition: focus, y: parallax ? y : 0 }}
        className={`absolute inset-0 h-full w-full object-cover ${parallax ? 'scale-[1.15]' : ''} ${imgClass}`}
        initial={{ scale: parallax ? 1.3 : 1.18 }} whileInView={{ scale: parallax ? 1.15 : 1 }}
        viewport={{ once: true }} transition={{ duration: 1.8, ease }} />
    </motion.div>
  )
}

export { ease }
