import type { Project } from '../content/projects'
import GeoVisual from './GeoVisual'
import { ArrowRight, Database, Layers, Map, Mountain, Network } from 'lucide-react'

const visual = {
  data: { Icon: Database, labels: ['Discover', 'Retrieve', 'Analyse'] },
  erosion: { Icon: Layers, labels: ['Spatial factors', 'RUSLE', 'Risk map'] },
  webgis: { Icon: Network, labels: ['PostGIS', 'GeoServer', 'MapStore'] },
  terrain: { Icon: Mountain, labels: ['DEM scale', 'LS factor', 'Erosion'] },
}

export default function Thumb({ p }: { p: Project }) {
  const type = p.visual
  const config = type && type !== 'fields' ? visual[type] : undefined
  return (
    <div className="relative h-44 overflow-hidden border-b border-line bg-tint">
      {config ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-3 text-accent">
          <config.Icon size={40} strokeWidth={1.5} aria-hidden />
          <div className="flex w-full max-w-[25rem] flex-wrap items-center justify-center gap-1">
            {config.labels.map((label, i) => (
              <span key={label} className="flex items-center gap-1">
                {i > 0 && <ArrowRight size={14} aria-hidden />}
                <span className="rounded-md border border-line bg-surface px-2 py-1 text-center text-xs font-medium text-ink">{label}</span>
              </span>
            ))}
          </div>
        </div>
      ) : (
        <>
          <GeoVisual seed={p.seed} n={6} slice className="h-full w-full" label="Abstract illustration of agricultural parcels; not a model result" />
          <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-surface px-2 py-0.5 text-xs text-ink"><Map size={14} aria-hidden /> Illustrative parcels</span>
        </>
      )}
    </div>
  )
}
