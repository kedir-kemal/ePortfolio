import type { Project } from '../content/projects'
import GeoVisual from './GeoVisual'

export default function Thumb({ p, large = false }: { p: Project; large?: boolean }) {
  const visual = p.thumbnail
  if (!visual) return (
    <div className="relative h-52 overflow-hidden border-b border-line bg-tint">
      <GeoVisual seed={p.seed} n={6} slice className="h-full w-full" label="Abstract illustration, not a model result" />
      <span className="absolute bottom-2 left-2 rounded bg-surface px-2 py-0.5 text-xs text-ink">Illustration</span>
    </div>
  )
  const actual = visual.kind === 'project-image'
  const image = (
    <img
      src={`${import.meta.env.BASE_URL}${visual.src}`}
      alt={visual.alt}
      loading="lazy"
      decoding="async"
      className={large
        ? 'block max-h-[34rem] w-full bg-white object-contain'
        : `block h-full w-full ${actual ? 'bg-[#f6f9f6] object-contain' : 'object-cover'}`}
    />
  )
  return (
    <figure className={large ? 'bg-surface' : 'border-b border-line'}>
      <div className={large ? 'bg-tint' : 'h-52 overflow-hidden bg-tint'}>
        {image}
      </div>
      {large ? (
        <figcaption className="border-t border-line px-4 py-3 text-sm text-muted">
          {visual.credit}{visual.source && <>{' '}<a className="text-accent underline" href={visual.source} target="_blank" rel="noopener noreferrer">Original source</a></>}
        </figcaption>
      ) : (
        <figcaption className="border-t border-line bg-tint px-4 py-1.5 text-xs text-muted">
          {actual ? 'Original project visual' : 'AI-generated illustration'}
        </figcaption>
      )}
    </figure>
  )
}
