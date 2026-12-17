import { motion } from 'framer-motion'
import { useState } from 'react'
import type { Property } from '../data/properties'

type Room = [x: number, y: number, w: number, h: number, label: string, kind?: 'pool' | 'out']
type Level = { name: string; rooms: Room[] }

// Schematic plans for illustration only — not drawings of any real building.
const plans: Record<Property['plan'], Level[]> = {
  linear: [{ name: 'Main level', rooms: [
    [20, 40, 140, 150, 'Primary suite'], [160, 40, 110, 150, 'Living'], [270, 40, 100, 150, 'Dining'], [370, 40, 90, 90, 'Kitchen'],
    [370, 130, 90, 60, 'Pantry'], [460, 40, 120, 150, 'Bedrooms'], [20, 190, 560, 50, 'Terrace', 'out'], [60, 260, 480, 60, 'Infinity pool', 'pool'],
  ] }],
  courtyard: [{ name: 'Main level', rooms: [
    [20, 30, 180, 120, 'Living'], [200, 30, 200, 60, 'Gallery'], [400, 30, 180, 120, 'Primary suite'], [20, 150, 110, 170, 'Kitchen'],
    [130, 90, 340, 160, 'Courtyard', 'out'], [470, 150, 110, 170, 'Bedrooms'], [130, 250, 340, 70, 'Pool', 'pool'],
  ] }],
  stacked: [
    { name: 'Ground', rooms: [[20, 40, 220, 170, 'Living & dining'], [240, 40, 130, 100, 'Kitchen'], [240, 140, 130, 70, 'Media'], [370, 40, 210, 170, 'Guest suites'], [20, 210, 560, 40, 'Terrace', 'out'], [40, 270, 520, 50, 'Pool', 'pool']] },
    { name: 'Upper', rooms: [[20, 40, 260, 190, 'Primary suite'], [280, 40, 150, 120, 'Study'], [280, 160, 150, 70, 'Dressing'], [430, 40, 150, 190, 'Bedrooms'], [20, 230, 560, 60, 'Roof terrace', 'out']] },
  ],
}

export function FloorPlan({ plan }: { plan: Property['plan'] }) {
  const levels = plans[plan]
  const [lv, setLv] = useState(0)
  const level = levels[Math.min(lv, levels.length - 1)]
  return (
    <div>
      {levels.length > 1 && (
        <div className="flex gap-2 mb-5" role="tablist" aria-label="Floor">
          {levels.map((l, i) => (
            <button key={l.name} role="tab" aria-selected={i === lv} onClick={() => setLv(i)}
              className={`h-10 px-4 label border transition-colors ${i === lv ? 'bg-charcoal text-paper border-charcoal' : 'border-charcoal/25 hover:border-charcoal'}`}>{l.name}</button>
          ))}
        </div>
      )}
      <svg viewBox="0 0 600 340" className="w-full h-auto bg-paper border hairline" role="img" aria-label={`Schematic floor plan, ${level.name}`}>
        <defs>
          <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v6" stroke="#BFAE92" strokeWidth="1" /></pattern>
        </defs>
        {level.rooms.map(([x, y, w, h, label, kind], i) => (
          <motion.g key={`${level.name}-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06, duration: 0.5 }}>
            <rect x={x} y={y} width={w} height={h}
              fill={kind === 'pool' ? '#cfe3e6' : kind === 'out' ? 'url(#hatch)' : '#FAF8F4'}
              stroke="#1B1A18" strokeWidth={kind ? 0.8 : 2} strokeDasharray={kind === 'out' ? '4 3' : undefined} />
            <text x={x + w / 2} y={y + h / 2} textAnchor="middle" dominantBaseline="middle" fontFamily="Manrope, sans-serif" fontSize="11" letterSpacing="1.5" fill="#1B1A18">
              {label.toUpperCase()}
            </text>
          </motion.g>
        ))}
        <g transform="translate(560 300)" fill="none" stroke="#94744F"><circle r="14" /><path d="M0 -10 L4 4 L0 1 L-4 4Z" fill="#94744F" /></g>
      </svg>
      <p className="mt-3 text-[12px] text-charcoal-mute">Schematic plan for illustration — not to scale.</p>
    </div>
  )
}

/** Stylised location map (no external tiles), with a link out to a real map. */
export function MapView({ coords, label }: { coords: [number, number]; label: string }) {
  const seed = Math.abs(Math.round(coords[0] * 1000 + coords[1] * 100))
  const rings = Array.from({ length: 9 }, (_, i) => i)
  const href = `https://www.google.com/maps/search/?api=1&query=${coords[0]},${coords[1]}`
  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden bg-ivory border hairline">
        <svg viewBox="0 0 600 375" className="absolute inset-0 h-full w-full" aria-hidden>
          {rings.map(i => (
            <ellipse key={i} cx={300 + ((seed >> i) % 60) - 30} cy={190 + ((seed >> (i + 2)) % 40) - 20}
              rx={50 + i * 38} ry={30 + i * 24} fill="none" stroke="#BFAE92" strokeWidth="0.8" opacity={0.9 - i * 0.07}
              transform={`rotate(${(seed % 50) - 25} 300 190)`} />
          ))}
          <path d={`M0 ${120 + (seed % 80)} C 180 ${80 + (seed % 60)}, 360 ${300 - (seed % 70)}, 600 ${210 + (seed % 50)}`} stroke="#94744F" strokeWidth="2" fill="none" />
          <path d={`M${180 + (seed % 120)} 0 C ${260} 140, ${340 - (seed % 50)} 230, ${420} 375`} stroke="#1B1A18" strokeWidth="0.8" strokeDasharray="5 4" fill="none" opacity=".5" />
        </svg>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="absolute -inset-6 rounded-full bg-bronze/20 animate-ping" />
          <span className="relative block h-4 w-4 rounded-full bg-charcoal ring-4 ring-paper" />
        </div>
        <div className="absolute left-4 bottom-4 bg-paper/90 px-4 py-3">
          <p className="label text-bronze">{label}</p>
          <p className="text-[13px] text-charcoal-mute mt-1">{coords[0].toFixed(3)}° N, {Math.abs(coords[1]).toFixed(3)}° W · approximate</p>
        </div>
      </div>
      <a href={href} target="_blank" rel="noopener" className="mt-3 inline-block link-u label">Open area in Google Maps ↗</a>
    </div>
  )
}
