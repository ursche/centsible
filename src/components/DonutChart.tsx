import { useState } from 'react'

export interface DonutSlice {
  label: string
  value: number
  color: string
}

interface DonutChartProps {
  slices: DonutSlice[]
  centerLabel: string
  formatValue: (value: number) => string
}

const SIZE = 180
const RADIUS = 80
const THICKNESS = 22
const GAP_DEG = 2

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function arcPath(startDeg: number, endDeg: number): string {
  const c = SIZE / 2
  const rOuter = RADIUS
  const rInner = RADIUS - THICKNESS
  const s1 = polar(c, c, rOuter, startDeg)
  const e1 = polar(c, c, rOuter, endDeg)
  const s2 = polar(c, c, rInner, endDeg)
  const e2 = polar(c, c, rInner, startDeg)
  const large = endDeg - startDeg > 180 ? 1 : 0
  return [
    `M ${s1.x} ${s1.y}`,
    `A ${rOuter} ${rOuter} 0 ${large} 1 ${e1.x} ${e1.y}`,
    `L ${s2.x} ${s2.y}`,
    `A ${rInner} ${rInner} 0 ${large} 0 ${e2.x} ${e2.y}`,
    'Z',
  ].join(' ')
}

export default function DonutChart({ slices, centerLabel, formatValue }: DonutChartProps) {
  const [active, setActive] = useState<number | null>(null)
  const total = slices.reduce((sum, s) => sum + s.value, 0)

  if (total <= 0 || slices.length === 0) return null

  let cursor = 0
  const arcs = slices.map((slice, i) => {
    const sweep = (slice.value / total) * 360
    const start = cursor + GAP_DEG / 2
    const end = cursor + Math.max(sweep - GAP_DEG / 2, GAP_DEG / 2 + 0.1)
    cursor += sweep
    return { ...slice, path: arcPath(start, Math.min(end, cursor)), index: i }
  })

  const shown = active !== null ? slices[active] : null

  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="h-44 w-44 shrink-0"
        role="img"
        aria-label={`Donut chart: ${centerLabel}`}
      >
        {arcs.map((arc) => (
          <path
            key={arc.label}
            d={arc.path}
            fill={arc.color}
            opacity={active === null || active === arc.index ? 1 : 0.35}
            onMouseEnter={() => setActive(arc.index)}
            onMouseLeave={() => setActive(null)}
          >
            <title>{`${arc.label}: ${formatValue(arc.value)}`}</title>
          </path>
        ))}
        <text
          x={SIZE / 2}
          y={SIZE / 2 - 4}
          textAnchor="middle"
          className="fill-slate-900 text-[15px] font-bold"
        >
          {formatValue(shown ? shown.value : total)}
        </text>
        <text
          x={SIZE / 2}
          y={SIZE / 2 + 14}
          textAnchor="middle"
          className="fill-slate-500 text-[10px]"
        >
          {shown ? shown.label : centerLabel}
        </text>
      </svg>
      <ul className="min-w-40 flex-1 space-y-1.5">
        {slices.map((slice, i) => (
          <li
            key={slice.label}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className={`flex items-center justify-between gap-3 rounded px-1.5 py-0.5 text-sm ${
              active === i ? 'bg-slate-50' : ''
            }`}
          >
            <span className="flex items-center gap-2 text-slate-700">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: slice.color }} />
              {slice.label}
            </span>
            <span className="tabular-nums text-slate-600">
              {formatValue(slice.value)}
              <span className="ml-1.5 text-xs text-slate-400">
                {Math.round((slice.value / total) * 100)}%
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
