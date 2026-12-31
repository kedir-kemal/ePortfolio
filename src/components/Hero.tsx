import { Download } from 'lucide-react'
import { Github, Linkedin } from './Brand'
import { site } from '../content/site'
import { research } from '../content/research'
import { useGo } from '../lib/nav'
import { CV_URL, useCv } from '../lib/cv'
import GeoVisual from './GeoVisual'

export const btnPrimary = 'inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-accent-ink no-underline hover:opacity-90'
export const btnGhost = 'inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-semibold text-ink no-underline hover:border-accent'
export const btnOff = 'inline-flex items-center gap-2 rounded-lg border border-dashed border-line px-5 py-3 font-medium text-muted'

export default function Hero() {
  const go = useGo()
  const cv = useCv()
  const icon = 'grid h-11 w-11 place-items-center rounded-full border border-line text-ink hover:border-accent hover:text-accent'
  return (
    <section id="top" aria-label="Introduction" className="mx-auto max-w-7xl px-5 pt-8 pb-4 md:pt-12">
      <div className="grid gap-10 rounded-2xl border border-line bg-surface p-6 md:p-10 lg:grid-cols-[260px_1fr] xl:grid-cols-[260px_1fr_330px]">
        <div className="mx-auto w-full max-w-[260px] lg:mx-0">
          {site.photo ? (
            <img src={`${import.meta.env.BASE_URL}${site.photo}`} alt={`Portrait of ${site.name}`} className="aspect-[4/5] w-full rounded-xl border border-line object-cover object-[50%_72%]" />
          ) : (
            <GeoVisual seed={21} className="aspect-square w-full overflow-hidden rounded-xl border border-line" />
          )}
        </div>
        <div>
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">{site.name}</h1>
          <p className="mt-3 text-xl font-medium text-accent">{site.role}</p>
          <p className="mt-6 max-w-[62ch] text-lg">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#/" className={btnPrimary} onClick={(e) => { e.preventDefault(); go('projects') }}>Explore My Projects</a>
            {cv === 'yes' ? (
              <a href={CV_URL} download="Kedir_Kemal_Hajisheko_CV.pdf" className={btnGhost}><Download size={18} aria-hidden /> Download My CV</a>
            ) : (
              <a href="#/" className={btnGhost} onClick={(e) => { e.preventDefault(); go('contact') }}>Contact me</a>
            )}
          </div>
          <div className="mt-6 flex gap-3">
            <a href={site.github} className={icon} aria-label="GitHub (opens in a new tab)" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
            <a href={site.linkedin} className={icon} aria-label="LinkedIn (opens in a new tab)" target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>
          </div>
        </div>
        <aside className="rounded-xl bg-tint p-6 lg:col-span-2 xl:col-span-1" aria-label="Summary">
          <h2 className="text-2xl font-bold">Education</h2>
          <p className="mt-2">MSc Geospatial Technologies, University of Münster <span className="text-muted">(2025–2027, expected)</span></p>
          <h2 className="mt-6 text-2xl font-bold">Research interests</h2>
          <ul className="mt-2 space-y-1">
            {research.interests.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </aside>
      </div>
    </section>
  )
}
