import { Link } from 'react-router-dom'
import { research } from '../content/research'
import Section from './Section'
import Txt from './Txt'

type Item = { citation: string; url?: string }
function ListBlock({ title, items }: { title: string; items: Item[] }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <h3 className="text-xl font-bold">{title}</h3>
      {items.length ? (
        <ul className="mt-3 space-y-3">
          {items.map((i) => (
            <li key={i.citation}>
              {i.citation}{' '}
              {i.url && <a href={i.url} className="text-accent underline" target="_blank" rel="noopener noreferrer">DOI link</a>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-muted">None added yet.</p>
      )}
    </div>
  )
}

export default function Research() {
  const t = research.thesis
  return (
    <Section id="research" title="Research">
      <div className="rounded-xl bg-tint p-6 md:p-8">
        <h3 className="text-2xl font-bold">MSc thesis</h3>
        <p className="mt-2 max-w-[62ch] font-display text-2xl font-medium">{t.title}</p>
        <p className="mt-3 max-w-[68ch] text-lg">{t.summary}</p>
        <p className="mt-3">Stage: <Txt v={t.stage} /></p>
        <p className="mt-1">Supervisor: <Txt v={t.supervisor} /></p>
        <p className="mt-4"><Link to={`/projects/${t.projectSlug}`} className="font-medium text-accent underline">Read the project page</Link></p>
      </div>
      <h3 className="mt-12 text-2xl font-bold">Research interests</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {research.interests.map((i) => <li key={i} className="rounded-lg border border-line px-3 py-1.5">{i}</li>)}
      </ul>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <ListBlock title="Publications" items={research.publications} />
        <ListBlock title="Presentations" items={research.presentations} />
        <ListBlock title="Posters" items={research.posters} />
        <ListBlock title="Other outputs" items={research.outputs} />
      </div>
    </Section>
  )
}
