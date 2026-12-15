import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { projects } from '../content/projects'
import { statusClass } from '../components/Projects'
import Thumb from '../components/Thumb'
import Txt from '../components/Txt'
import NotFound from './NotFound'

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-10">
    <h2 className="text-3xl font-bold">{title}</h2>
    <div className="mt-3 max-w-[68ch] space-y-3 text-lg">{children}</div>
  </section>
)
const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5">{items.map((i) => <li key={i}><Txt v={i} /></li>)}</ul>
)
const Linkish = ({ href, label }: { href?: string; label: string }) =>
  href ? <a className="font-medium text-accent underline" href={href} target="_blank" rel="noopener noreferrer">{label}</a>
       : <span className="text-muted" aria-disabled="true">{label}: not added</span>

export default function ProjectDetail() {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug)
  if (!p) return <NotFound />
  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-4xl px-5 py-12">
      <Link to="/" state={{ scroll: 'projects' }} className="inline-flex items-center gap-2 text-accent"><ArrowLeft size={18} aria-hidden /> All projects</Link>
      <div className="mt-6 overflow-hidden rounded-xl border border-line"><Thumb p={p} /></div>
      <span className={`mt-6 inline-block rounded-full px-3 py-0.5 text-sm ${statusClass(p.status)}`}>{p.status}</span>
      <h1 className="mt-3 text-4xl font-bold md:text-5xl"><Txt v={p.title} /></h1>
      {p.overview && <Block title="Overview"><p><Txt v={p.overview} /></p></Block>}
      {p.problem && <Block title="Problem"><p><Txt v={p.problem} /></p></Block>}
      {p.objectives?.length ? <Block title="Objectives"><List items={p.objectives} /></Block> : null}
      {p.methodology?.length ? <Block title="Methodology"><List items={p.methodology} /></Block> : null}
      {p.technologies?.length ? <Block title="Technologies"><List items={p.technologies} /></Block> : null}
      {p.dataSources?.length ? <Block title="Data sources"><List items={p.dataSources} /></Block> : null}
      {p.figures?.length ? (
        <Block title="Figures and maps">
          {p.figures.map((f) => (
            <figure key={f.caption}>
              {f.src && <img src={`${import.meta.env.BASE_URL}${f.src}`} alt={f.caption} className="rounded-lg border border-line" />}
              <figcaption className="text-muted">{f.caption}</figcaption>
            </figure>
          ))}
        </Block>
      ) : null}
      {p.results && (
        <Block title="Results">
          <p><span className={`rounded-full px-3 py-0.5 text-base ${p.results.status === 'Pending' ? 'bg-tint' : 'bg-accent text-accent-ink'}`}>{p.results.status}</span></p>
          {p.results.note && <p className="text-muted">{p.results.note}</p>}
        </Block>
      )}
      <Block title="Links">
        <p><Linkish href={p.github} label="GitHub repository" /></p>
        <p><Linkish href={p.docs} label="Documentation" /></p>
      </Block>
    </main>
  )
}
