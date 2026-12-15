import type { Project } from '../content/projects'
import GeoVisual from './GeoVisual'

const tag = 'absolute bottom-2 rounded bg-surface/90 px-2 py-0.5 text-sm text-ink'

// Illustrative graphic only. The split panel shows no model output or results.
export default function Thumb({ p }: { p: Project }) {
  return (
    <div className={`relative h-44 overflow-hidden border-b border-line ${p.status === 'Placeholder' ? 'opacity-60' : ''}`}>
      {p.split ? (
        <div className="grid h-full grid-cols-2">
          <GeoVisual seed={p.seed} n={5} slice className="h-full w-full" label="Illustration: zero-shot panel (no results shown)" />
          <GeoVisual seed={p.seed + 1} n={5} slice className="h-full w-full border-l border-line" label="Illustration: fine-tuned panel (no results shown)" />
          <span className={`${tag} left-2`}>Zero-shot</span>
          <span className={`${tag} right-2`}>Fine-tuned</span>
        </div>
      ) : (
        <GeoVisual seed={p.seed} n={5} slice className="h-full w-full" label="Illustration of field parcels" />
      )}
    </div>
  )
}
