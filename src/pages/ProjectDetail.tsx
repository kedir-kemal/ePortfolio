import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { projects } from '../content/projects'
import { statusClass } from '../components/Projects'
import Thumb from '../components/Thumb'
import Txt from '../components/Txt'
import ProjectDemo from '../components/ProjectDemo'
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
       : null

export default function ProjectDetail() {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug)
  if (!p) return <NotFound />
  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-4xl px-5 py-12">
      <Link to="/" state={{ scroll: 'projects' }} className="inline-flex items-center gap-2 text-accent"><ArrowLeft size={18} aria-hidden /> All projects</Link>
      <div className="mt-6 overflow-hidden rounded-xl border border-line"><Thumb p={p} large /></div>
      <span className={`mt-6 inline-block rounded-full px-3 py-0.5 text-sm ${statusClass(p.status)}`}>{p.status}</span>
      <h1 className="mt-3 text-4xl font-bold md:text-5xl"><Txt v={p.title} /></h1>
      {p.liveDemo && p.liveDemoLabel && <div className="mt-5"><a href={p.liveDemo} className="inline-flex rounded-lg bg-accent px-5 py-3 font-semibold text-accent-ink no-underline" target="_blank" rel="noopener noreferrer">{p.liveDemoLabel} →</a></div>}
      {p.overview && <Block title="Overview"><p><Txt v={p.overview} /></p></Block>}
      {p.problem && <Block title="Problem"><p><Txt v={p.problem} /></p></Block>}
      {p.objectives?.length ? <Block title="Objectives"><List items={p.objectives} /></Block> : null}
      {p.methodology?.length ? <Block title="Methodology"><List items={p.methodology} /></Block> : null}
      {p.technologies?.length ? <Block title="Technologies"><List items={p.technologies} /></Block> : null}
      {p.dataSources?.length ? <Block title="Data sources"><List items={p.dataSources} /></Block> : null}
      {p.results && (
        <Block title="Results">
          <p><span className={`rounded-full px-3 py-0.5 text-base ${p.results.status === 'Complete' ? 'bg-accent text-accent-ink' : 'bg-tint'}`}>{p.results.status}</span></p>
          {p.results.note && <p className="text-muted">{p.results.note}</p>}
          {p.results.highlights?.length ? <List items={p.results.highlights} /> : null}
          {p.results.limitations?.length ? (
            <div className="mt-4 rounded-lg border border-line bg-tint p-4">
              <h3 className="font-bold">Interpretation and limitations</h3>
              <List items={p.results.limitations} />
            </div>
          ) : null}
        </Block>
      )}
      {p.figures?.length ? (
        <section className="mt-10">
          <h2 className="text-3xl font-bold">Research figures</h2>
          <div className="mt-4 space-y-6">
            {p.figures.map((f) => (
              <figure key={f.caption} className="overflow-hidden rounded-lg border border-line bg-surface">
                {f.src && <a href={`${import.meta.env.BASE_URL}${f.src}`} target="_blank" rel="noopener noreferrer"><img src={`${import.meta.env.BASE_URL}${f.src}`} alt={f.caption} className="block h-auto w-full bg-white" loading="lazy" decoding="async" /></a>}
                <figcaption className="border-t border-line p-4 text-sm text-muted">{f.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}
      {p.examples?.length ? (
        <Block title="Example workflows">
          {p.examples.map(e => <div key={e.title}><h3 className="mt-6 font-bold">{e.title}</h3><pre className="mt-2 overflow-x-auto rounded-lg border border-line bg-tint p-4 text-sm"><code>{e.code}</code></pre></div>)}
        </Block>
      ) : null}
      {p.demo && <section className="mt-10"><h2 className="text-3xl font-bold">Try it</h2><ProjectDemo kind={p.demo} /></section>}
      {(p.github || p.docs || p.liveDemo) && <Block title="Links">
        {p.github && <p><Linkish href={p.github} label={p.slug === "agrowatch" ? "GitHub source files" : "GitHub repository"} /></p>}
        {p.liveDemo && <p><Linkish href={p.liveDemo} label={p.liveDemoLabel ?? "Explore the live StoryMap"} /></p>}
        {p.docs && <p><Linkish href={p.docs} label={p.status === 'Published' ? 'Read the published article' : 'Documentation'} /></p>}
      </Block>}
    </main>
  )
}
