import type { SVGProps } from 'react'

const base = (p: SVGProps<SVGSVGElement>) => ({
  width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, ...p,
})

export const Arrow = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M4 12h15M14 6l6 6-6 6" /></svg>
export const ArrowLeft = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M20 12H5M10 6l-6 6 6 6" /></svg>
export const Close = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M5 5l14 14M19 5L5 19" /></svg>
export const Bed = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M6.5 11.5h.01" /></svg>
export const Bath = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2ZM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2" /></svg>
export const Area = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M4 4h16v16H4zM4 9h5V4M15 20v-5h5" /></svg>
export const Pin = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.3" /></svg>
export const Mail = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></svg>
export const Calendar = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5" /></svg>
export const Chat = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.1L4 20Z" /><path d="M9 10.5c.5 2 2 3.5 4.5 4.3l1.2-1.1 1.8.8" /></svg>
export const Plus = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M12 5v14M5 12h14" /></svg>
export const Check = (p: SVGProps<SVGSVGElement>) => <svg {...base(p)}><path d="M5 12.5l4.5 4.5L19 7" /></svg>

/** Compact spec row: type · beds · baths · m² */
export function Specs({ beds, baths, size, className = '' }: { beds: number; baths: number; size: number; className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-charcoal-mute ${className}`}>
      <li className="flex items-center gap-1.5"><Bed /><span>{beds}<span className="sr-only"> bedrooms</span></span></li>
      <li className="flex items-center gap-1.5"><Bath /><span>{baths}<span className="sr-only"> bathrooms</span></span></li>
      <li className="flex items-center gap-1.5"><Area /><span>{size.toLocaleString('en-US')} m²</span></li>
    </ul>
  )
}
