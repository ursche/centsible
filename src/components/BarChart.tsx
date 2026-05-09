import { useState } from 'react'

export interface Bar {
  label: string
  value: number
}

interface BarChartProps {
  bars: Bar[]
  color?: string
  formatValue: (value: number) => string
}

const W = 420
const H = 180
const PAD_LEFT = 8
const PAD_BOTTOM = 22
const PAD_TOP = 18

export default function BarChart({ bars, color = '#059669', formatValue }: BarChartProps) {
  const [active, setActive] = useState<number | null>(null)
  const max = Math.max(...bars.map((b) => b.value), 1)
  const plotH = H - PAD_BOTTOM - PAD_TOP
  const slot = (W - PAD_LEFT * 2) / bars.length
  const barW = Math.min(slot * 0.55, 40)
  const maxIndex = bars.reduce((best, b, i) => (b.value > bars[best].value ? i : best), 0)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Bar chart">
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <line
          key={f}
          x1={PAD_LEFT}
          x2={W - PAD_LEFT}
          y1={PAD_TOP + plotH * (1 - f)}
          y2={PAD_TOP + plotH * (1 - f)}
          stroke="#e2e8f0"
          strokeWidth="1"
        />
      ))}
      <line
        x1={PAD_LEFT}
        x2={W - PAD_LEFT}
        y1={PAD_TOP + plotH}
        y2={PAD_TOP + plotH}
        stroke="#cbd5e1"
        strokeWidth="1"
      />
      {bars.map((bar, i) => {
        const h = (bar.value / max) * plotH
        const x = PAD_LEFT + slot * i + (slot - barW) / 2
        const y = PAD_TOP + plotH - h
        const showLabel = active === i || (active === null && i === maxIndex && bar.value > 0)
        return (
          <g key={bar.label} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}>
            <rect x={PAD_LEFT + slot * i} y={PAD_TOP} width={slot} height={plotH} fill="transparent" />
            <path
              d={`M ${x} ${y + h} L ${x} ${y + 4} Q ${x} ${y} ${x + 4} ${y} L ${x + barW - 4} ${y} Q ${x + barW} ${y} ${x + barW} ${y + 4} L ${x + barW} ${y + h} Z`}
              fill={color}
              opacity={active === null || active === i ? 1 : 0.4}
            >
              <title>{`${bar.label}: ${formatValue(bar.value)}`}</title>
            </path>
            {showLabel && (
              <text
                x={x + barW / 2}
                y={y - 6}
                textAnchor="middle"
                className="fill-slate-700 text-[11px] font-medium tabular-nums"
              >
                {formatValue(bar.value)}
              </text>
            )}
            <text
              x={PAD_LEFT + slot * i + slot / 2}
              y={H - 6}
              textAnchor="middle"
              className="fill-slate-500 text-[11px]"
            >
              {bar.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
