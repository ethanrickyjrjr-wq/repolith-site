import { useMemo, useState } from 'react'
import { Eyebrow, H2, Lede, Section } from '../ui'

// Journal events per day, read from the author's live `.repolith/` store on 2026-08-30.
// One entry per (file, event): claim, deny, wait, commit note, plan registration, overlap, coedit.
// Days with no activity are absent here and rendered as 0.
const RAW: [string, number][] = [
  ['2026-06-29', 236], ['2026-06-30', 852], ['2026-07-01', 1356], ['2026-07-02', 1029], ['2026-07-03', 1552],
  ['2026-07-04', 505], ['2026-07-05', 1902], ['2026-07-06', 1212], ['2026-07-07', 1052], ['2026-07-08', 971],
  ['2026-07-09', 1377], ['2026-07-10', 1177], ['2026-07-11', 1800], ['2026-07-12', 2158], ['2026-07-13', 1146],
  ['2026-07-14', 1860], ['2026-07-15', 943], ['2026-07-16', 1168], ['2026-07-17', 1312], ['2026-07-18', 958],
  ['2026-07-19', 1581], ['2026-07-20', 1405], ['2026-07-21', 283], ['2026-07-22', 941], ['2026-07-23', 484],
  ['2026-07-24', 6], ['2026-07-25', 49], ['2026-07-26', 579], ['2026-07-27', 13], ['2026-07-30', 80],
  ['2026-07-31', 33], ['2026-08-01', 7], ['2026-08-02', 631], ['2026-08-03', 1236], ['2026-08-04', 1640],
  ['2026-08-05', 810], ['2026-08-06', 1844], ['2026-08-07', 187], ['2026-08-08', 2], ['2026-08-09', 188],
  ['2026-08-10', 1226], ['2026-08-11', 1452], ['2026-08-12', 1926], ['2026-08-18', 397], ['2026-08-19', 952],
  ['2026-08-28', 131], ['2026-08-30', 459],
]

const STATS: [string, string][] = [
  ['914', 'Claude Code sessions'],
  ['20,994', 'file claims'],
  ['3,168', 'edits denied'],
  ['552', 'auto-waits'],
  ['250', 'plans registered'],
  ['17', 'plan overlaps caught'],
  ['4', 'deadlocks surfaced'],
]

function series() {
  const map = new Map(RAW)
  const out: { date: string; n: number }[] = []
  const d = new Date('2026-06-29T00:00:00Z')
  const end = new Date('2026-08-30T00:00:00Z')
  while (d <= end) {
    const k = d.toISOString().slice(0, 10)
    out.push({ date: k, n: map.get(k) ?? 0 })
    d.setUTCDate(d.getUTCDate() + 1)
  }
  return out
}

const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

function ActivityChart() {
  const data = useMemo(series, [])
  const [hover, setHover] = useState<number | null>(null)

  const W = 640
  const H = 140
  const padL = 34
  const padB = 20
  const padT = 8
  const plotW = W - padL
  const plotH = H - padB - padT
  const gap = 2
  const n = data.length
  const bw = (plotW - gap * (n - 1)) / n
  const max = 2200
  const y = (v: number) => padT + plotH - (v / max) * plotH
  const ticks = [0, 1000, 2000]
  const monthStarts = data.map((d, i) => (d.date.endsWith('-01') ? i : -1)).filter((i) => i >= 0)

  const bar = (i: number, v: number) => {
    const x = padL + i * (bw + gap)
    const top = y(v)
    const base = padT + plotH
    const r = Math.min(3, bw / 2, Math.max(0, base - top))
    if (v === 0) return `M${x},${base - 1}h${bw}v1h-${bw}z`
    return `M${x},${base}V${top + r}q0,-${r} ${r},-${r}h${bw - 2 * r}q${r},0 ${r},${r}V${base}z`
  }

  const h = hover !== null ? data[hover] : null

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="Journal events per day, June 29 to August 30, 2026">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={padL} x2={W} y1={y(t)} y2={y(t)} stroke="var(--color-line)" strokeWidth="1" />
            <text x={padL - 6} y={y(t) + 3.5} textAnchor="end" fontSize="9" fill="var(--color-ink-3)" fontFamily="var(--font-mono)">
              {t === 0 ? '0' : `${t / 1000}k`}
            </text>
          </g>
        ))}
        {data.map((d, i) => (
          <path key={d.date} d={bar(i, d.n)} fill="var(--color-teal)" opacity={hover === null || hover === i ? 1 : 0.45} />
        ))}
        {monthStarts.map((i) => (
          <text key={i} x={padL + i * (bw + gap)} y={H - 5} fontSize="9" fill="var(--color-ink-3)" fontFamily="var(--font-mono)">
            {fmtDate(data[i].date)}
          </text>
        ))}
        {/* hit targets larger than the marks */}
        {data.map((d, i) => (
          <rect
            key={`hit-${d.date}`}
            x={padL + i * (bw + gap) - gap / 2}
            y={padT}
            width={bw + gap}
            height={plotH}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          />
        ))}
      </svg>
      {h && hover !== null && (
        <div
          className="pointer-events-none absolute -top-1 -translate-x-1/2 -translate-y-full rounded-md border border-line-2 bg-bg-3 px-2.5 py-1.5 font-mono text-[11px] text-ink shadow-lg"
          style={{ left: `${((padL + hover * (bw + gap) + bw / 2) / W) * 100}%` }}
        >
          <div className="text-ink-3">{fmtDate(h.date)}</div>
          <div>{h.n.toLocaleString('en-US')} events</div>
        </div>
      )}
      <details className="mt-3 text-xs text-ink-3">
        <summary className="cursor-pointer select-none hover:text-ink-2">Table view</summary>
        <div className="mt-2 max-h-48 overflow-auto rounded-lg border border-line">
          <table className="w-full text-left font-mono">
            <thead className="sticky top-0 bg-bg-2 text-ink-3">
              <tr>
                <th className="px-3 py-1.5 font-medium">day</th>
                <th className="px-3 py-1.5 font-medium">events</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d) => (
                <tr key={d.date} className="border-t border-line text-ink-2">
                  <td className="px-3 py-1">{d.date}</td>
                  <td className="px-3 py-1 tabular-nums">{d.n.toLocaleString('en-US')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  )
}

export default function Proof() {
  return (
    <Section id="proof" className="border-t border-line py-20">
      <Eyebrow>In use</Eyebrow>
      <H2>Used daily, under real parallel-session load.</H2>
      <Lede>
        These numbers are read straight from the author's own <code className="font-mono text-ink">.repolith/</code> store —
        two repos, June 29 to August 30, 2026. Not a benchmark; a habit. Every denied edit below is a silent overwrite
        that didn't happen.
      </Lede>

      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4 lg:grid-cols-7">
        {STATS.map(([v, k]) => (
          <div key={k} className="bg-bg-2 px-4 py-5">
            <dd className="text-2xl font-semibold tabular-nums tracking-tight text-ink">{v}</dd>
            <dt className="mt-1 text-xs text-ink-3">{k}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-6 rounded-xl border border-line bg-bg-2 p-5">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-medium text-ink">Journal events per day</h3>
          <p className="text-xs text-ink-3">claims · denies · waits · commit notes · plans · overlaps — gaps are days off</p>
        </div>
        <ActivityChart />
      </div>
    </Section>
  )
}
