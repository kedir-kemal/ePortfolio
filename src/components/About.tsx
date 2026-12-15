import { about } from '../content/about'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="max-w-[62ch] space-y-5 text-lg">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="h-fit rounded-xl bg-tint p-6">
          <h3 className="text-2xl font-bold">Focus areas</h3>
          <ul className="mt-3 space-y-1">{about.focus.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </div>
    </Section>
  )
}
