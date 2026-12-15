import { useMemo } from 'react'

function rng(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Poly = { pts: string; fill: number; hi: boolean }

// Procedural field-parcel patchwork: a jittered lattice whose cells are kept as quads or split into triangles.
function build(seed: number, n: number): Poly[] {
  const r = rng(seed)
  const s = 400 / n
  const v: [number, number][][] = []
  for (let y = 0; y <= n; y++) {
    v[y] = []
    for (let x = 0; x <= n; x++) {
      const jx = x === 0 || x === n ? 0 : (r() - 0.5) * s * 0.7
      const jy = y === 0 || y === n ? 0 : (r() - 0.5) * s * 0.7
      v[y][x] = [x * s + jx, y * s + jy]
    }
  }
  const out: Poly[] = []
  const f = (p: [number, number][]) => p.map((q) => q.map((c) => c.toFixed(1)).join(',')).join(' ')
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const a = v[y][x], b = v[y][x + 1], c = v[y + 1][x + 1], d = v[y + 1][x]
      if (r() < 0.4) {
        const flip = r() < 0.5
        const [p1, p2] = flip ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]
        out.push({ pts: f(p1), fill: Math.floor(r() * 6) + 1, hi: r() < 0.07 })
        out.push({ pts: f(p2), fill: Math.floor(r() * 6) + 1, hi: r() < 0.07 })
      } else {
        out.push({ pts: f([a, b, c, d]), fill: Math.floor(r() * 6) + 1, hi: r() < 0.07 })
      }
    }
  }
  return out
}

export default function GeoVisual({ seed = 7, n = 7, className = '', slice = false, label }: { seed?: number; n?: number; className?: string; slice?: boolean; label?: string }) {
  const polys = useMemo(() => build(seed, n), [seed, n])
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      preserveAspectRatio={slice ? 'xMidYMid slice' : 'xMidYMid meet'}
      role="img"
      aria-label={label ?? 'Abstract illustration of irregular agricultural field parcels'}
    >
      {polys.map((p, i) => (
        <polygon key={i} points={p.pts} fill={`var(--f${p.fill})`} />
      ))}
      {polys.map((p, i) => (
        <polygon
          key={`l${i}`}
          points={p.pts}
          pathLength={1}
          fill="none"
          stroke={p.hi ? 'var(--accent)' : 'var(--ink)'}
          strokeOpacity={p.hi ? 1 : 0.45}
          strokeWidth={p.hi ? 3 : 1.4}
          strokeLinejoin="round"
          className="parcel-line"
          style={{ ['--i' as string]: i }}
        />
      ))}
    </svg>
  )
}
