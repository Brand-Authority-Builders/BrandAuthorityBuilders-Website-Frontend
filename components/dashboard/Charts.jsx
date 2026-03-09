import { useState } from 'react'

export function StatCard({ label, value, sub, accent }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{label}</p>
      <p className={`text-3xl font-bold ${accent ? 'text-[#D34E4E]' : 'text-gray-900'}`}>{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  )
}

export function CreditBar({ label, value, max, color }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600 font-medium">{label}</span>
        <span className="font-bold text-gray-900">{value}</span>
      </div>
      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

export function CreditDonut({ label, value, total, color }) {
  const [hovered, setHovered] = useState(false)
  const SIZE = 100
  const CX = 50
  const CY = 50
  const R = 36
  const STROKE = 14
  const C = 2 * Math.PI * R

  const filledLength = total > 0 ? (value / total) * C : 0
  const emptyLength = C - filledLength

  return (
    <div
      className="flex flex-col items-center gap-2 cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} style={{ overflow: 'visible' }}>
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="#F3F4F6" strokeWidth={STROKE} />
        {filledLength > 0 && (
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke={color}
            strokeWidth={hovered ? STROKE + 4 : STROKE}
            strokeLinecap="butt"
            strokeDasharray={`${filledLength} ${emptyLength}`}
            strokeDashoffset={C / 4}
            style={{ transition: 'stroke-width 0.15s ease' }}
          />
        )}
        <text textAnchor="middle" fontFamily="inherit">
          <tspan
            x={CX}
            y={CY}
            dy="-0.25em"
            dominantBaseline="middle"
            fill={hovered ? color : '#111827'}
            fontSize="16"
            fontWeight="700"
            style={{ transition: 'fill 0.15s ease' }}
          >
            {value}
          </tspan>
          <tspan
            x={CX}
            dy="1.4em"
            dominantBaseline="middle"
            fill="#9CA3AF"
            fontSize="7"
            fontWeight="600"
            letterSpacing="0.05em"
          >
            {total > 0 ? `${Math.round((value / total) * 100)}%` : '0%'}
          </tspan>
        </text>
      </svg>
      <div className="text-center">
        <div className="flex items-center gap-1.5 justify-center">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
          <span className="text-xs font-semibold text-gray-600">{label}</span>
        </div>
        <p className="text-[10px] text-gray-400 mt-0.5">of {total} total</p>
      </div>
    </div>
  )
}

const DONUT_COLORS = ['#D34E4E', '#F2994A', '#4C77FF', '#10B981', '#8B5CF6']

export function DonutChart({ data }) {
  const [hovered, setHovered] = useState(null)
  const SIZE = 140
  const CX = 70
  const CY = 70
  const R = 46
  const STROKE = 18
  const STROKE_HOVER = 24
  const GAP = 2
  const C = 2 * Math.PI * R

  const total = data.reduce((s, d) => s + d.value, 0)
  if (total === 0) return (
    <div className="flex items-center justify-center h-28 text-xs text-gray-400">No data yet</div>
  )

  const slices = data.reduce((acc, d, i) => {
    const cumulative = acc.length > 0 ? acc[acc.length - 1].offset + (acc[acc.length - 1].value / total) * C : 0
    const length = Math.max(0, (d.value / total) * C - GAP)
    return [...acc, { ...d, length, offset: cumulative, color: DONUT_COLORS[i % DONUT_COLORS.length] }]
  }, [])

  const activeSlice = hovered !== null ? slices[hovered] : null

  return (
    <div className="flex items-center gap-5">
      <div className="relative shrink-0">
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} style={{ overflow: 'visible' }}>
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="#F3F4F6" strokeWidth={STROKE} />
          {slices.map((s, i) => (
            <circle
              key={i}
              cx={CX}
              cy={CY}
              r={R}
              fill="none"
              stroke={s.color}
              strokeWidth={hovered === i ? STROKE_HOVER : STROKE}
              strokeLinecap="butt"
              strokeDasharray={`${s.length} ${C - s.length}`}
              strokeDashoffset={C / 4 - s.offset}
              opacity={hovered !== null && hovered !== i ? 0.4 : 1}
              style={{ transition: 'stroke-width 0.15s ease, opacity 0.15s ease' }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer"
            />
          ))}
          <text textAnchor="middle" fontFamily="inherit">
            <tspan
              x={CX}
              y={CY}
              dy="-0.25em"
              dominantBaseline="middle"
              fill={activeSlice ? activeSlice.color : '#111827'}
              fontSize="20"
              fontWeight="700"
              style={{ transition: 'fill 0.15s ease' }}
            >
              {activeSlice ? activeSlice.value : total}
            </tspan>
            <tspan
              x={CX}
              dy="1.4em"
              dominantBaseline="middle"
              fill="#9CA3AF"
              fontSize="8"
              fontWeight="600"
              letterSpacing="0.05em"
            >
              {activeSlice ? activeSlice.label.toUpperCase() : 'TOTAL'}
            </tspan>
          </text>
        </svg>
      </div>

      <div className="flex flex-col gap-2.5 flex-1 min-w-0">
        {slices.map((s, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-2 cursor-pointer"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="flex items-center gap-2 min-w-0">
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-150"
                style={{
                  backgroundColor: s.color,
                  transform: hovered === i ? 'scale(1.4)' : 'scale(1)',
                }}
              />
              <span className={`text-xs truncate transition-colors duration-150 ${hovered === i ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>
                {s.label}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-xs font-bold text-gray-900">{s.value}</span>
              <span className="text-[10px] text-gray-400">
                ({Math.round((s.value / total) * 100)}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
