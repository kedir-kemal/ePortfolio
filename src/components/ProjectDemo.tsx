import { useState } from 'react'
import { factors, rectangleIoU, rusleLoss } from '../lib/projectMath'

const panel = 'mt-4 rounded-xl border border-line bg-surface p-5 md:p-6'
const field = 'mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2 text-ink'


function IouLab() {
  const [dx, setDx] = useState(12)
  const [dy, setDy] = useState(6)
  const [size, setSize] = useState(50)
  const [threshold, setThreshold] = useState(0.5)
  const { a, b, intersection, union, iou } = rectangleIoU(dx, dy, size)
  const sliders = [
    { label: 'Horizontal offset', value: dx, min: -25, max: 25, set: setDx },
    { label: 'Vertical offset', value: dy, min: -25, max: 25, set: setDy },
    { label: 'Prediction size', value: size, min: 20, max: 50, set: setSize },
  ]
  return (
    <div className={panel}>
      <h3 className="text-xl font-bold">Interactive IoU explorer</h3>
      <p className="mt-2 text-sm text-muted">Educational example with synthetic geometry — not satellite data or thesis results. Change the prediction and matching threshold to see how overlap affects a single pair.</p>
      <div className="mt-5 grid items-start gap-6 sm:grid-cols-2">
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-line bg-tint" role="img" aria-label={`Reference and predicted squares, intersection over union ${iou.toFixed(3)}`}>
            <div className="absolute border-2 border-accent bg-accent/20" style={{ left: a.x+'%', top:a.y+'%', width:a.size+'%', height:a.size+'%' }} />
            <div className="absolute border-2 border-dashed border-[var(--ochre)] bg-[var(--ochre)]/15" style={{ left:b.x+'%', top:b.y+'%', width:b.size+'%', height:b.size+'%' }} />
          </div>
          <div className="mt-2 flex flex-wrap gap-3 text-xs">
            <span className="flex items-center gap-1"><span className="size-3 border-2 border-accent" /> Reference</span>
            <span className="flex items-center gap-1"><span className="size-3 border-2 border-dashed border-[var(--ochre)]" /> Prediction</span>
          </div>
        </div>
        <div className="space-y-3">
          {sliders.map((s) => <label key={s.label} className="block text-sm font-medium">{s.label}: {s.value}<input type="range" min={s.min} max={s.max} value={s.value} onChange={(e) => s.set(Number(e.target.value))} className="block w-full accent-[var(--accent)]" /></label>)}
          <label className="block text-sm font-medium">Matching threshold
            <select className={field} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))}>
              {[0.25, 0.5, 0.75].map(t => <option key={t} value={t}>{t.toFixed(2)}</option>)}
            </select>
          </label>
          <button type="button" className="rounded-lg border border-line px-3 py-1 text-sm hover:border-accent" onClick={() => {setDx(12);setDy(6);setSize(50);setThreshold(.5)}}>Reset example</button>
        </div>
      </div>
      <div className="mt-5 grid gap-2 rounded-lg bg-tint p-4 sm:grid-cols-2" aria-live="polite">
        <div><p className="text-sm text-muted">Intersection / union</p><p className="font-display text-xl font-bold">{intersection.toFixed(0)} / {union.toFixed(0)}</p></div>
        <div><p className="text-sm text-muted">IoU · {iou >= threshold ? 'Matched' : 'Not matched'}</p><p className="font-display text-2xl font-bold text-accent">{iou.toFixed(3)}</p></div>
      </div>
      <p className="mt-3 text-sm text-muted">IoU is the shared area divided by the combined area. Dataset-level precision and recall also depend on matching across all reference and predicted objects.</p>
    </div>
  )
}


function RusleLab() {
  const initial = () => Object.fromEntries(factors.map(f => [f.key, String(f.initial)]))
  const [values, setValues] = useState(initial)
  const loss = rusleLoss(values)
  return (
    <div className={panel}>
      <h3 className="text-xl font-bold">RUSLE sensitivity explorer</h3>
      <p className="mt-2 text-sm text-muted">A simplified educational calculation (A = R × K × LS × C × P) with illustrative inputs, not measured Guder catchment data or a site-specific erosion prediction.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {factors.map(f => <label key={f.key} className="text-sm font-medium">{f.label}<input className={field} type="number" min={0} max={f.max} step={f.step} value={values[f.key]} onChange={e => setValues(v => ({...v, [f.key]: e.target.value}))} /></label>)}
        <div aria-live="polite" className="rounded-lg bg-tint p-4">
          <p className="text-sm text-muted">Illustrative annual soil loss</p>
          <p className="font-display text-2xl font-bold text-accent">{loss === null ? 'Check inputs' : loss.toLocaleString('en', { maximumFractionDigits: 2 })}</p>
          <p className="text-xs text-muted">t/ha/year, if supplied factors use compatible RUSLE units</p>
        </div>
      </div>
      {loss === null && <p className="mt-3 text-sm text-muted">Use non-negative numbers within the example input ranges.</p>}
      <button type="button" onClick={() => setValues(initial())} className="mt-4 rounded-lg border border-line px-3 py-1 text-sm hover:border-accent">Reset example</button>
    </div>
  )
}

export default function ProjectDemo({ kind }: { kind: 'iou' | 'rusle' }) {
  return kind === 'iou' ? <IouLab /> : <RusleLab />
}
