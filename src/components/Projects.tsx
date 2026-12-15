import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../content/projects'
import Section from './Section'
import Thumb from './Thumb'
import Txt from './Txt'

export const statusClass = (s: string) =>
  s === 'Placeholder' ? 'border border-dashed border-[var(--ochre)] text-[var(--ochre)]' : 'bg-tint text-ink'

export default function Projects() {
  const tags = ['All', ...Array.from(new Set(projects.flatMap((p) => p.tags)))]
  const [tag, setTag] = useState('All')
  const list = projects.filter((p) => tag === 'All' || p.tags.includes(tag))
  return (
    <Section id="projects" title="Featured projects" lead="Open a project for its problem, methods, data and status.">
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {tags.map((t) => (
          <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)}
            className={`rounded-full border px-4 py-1.5 ${tag === t ? 'border-accent bg-accent text-accent-ink' : 'border-line hover:border-accent'}`}>
            {t}
          </button>
        ))}
      </div>
      <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug} className="overflow-hidden rounded-xl border border-line bg-surface">
            <Thumb p={p} />
            <div className="p-6">
              <span className={`inline-block rounded-full px-3 py-0.5 text-sm ${statusClass(p.status)}`}>{p.status}</span>
              <h3 className="mt-3 text-2xl font-bold">
                <Link to={`/projects/${p.slug}`} className="text-ink no-underline hover:text-accent"><Txt v={p.title} /></Link>
              </h3>
              <p className="mt-2 text-muted"><Txt v={p.summary} /></p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
