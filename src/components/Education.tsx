import { education, experience } from '../content/education'
import Section from './Section'
import Txt from './Txt'

export default function Education() {
  return (
    <Section id="education" title="Education" lead="Degrees and the roles I held before the MSc in Münster.">
      <ol className="space-y-8">
        {education.map((e) => (
          <li key={e.degree} className="grid gap-1 border-l-[3px] border-accent pl-5 md:grid-cols-[200px_1fr] md:gap-8 md:border-l-0 md:pl-0">
            <p className="text-muted">{e.period}</p>
            <div>
              <h3 className="text-2xl font-bold">{e.degree}</h3>
              <p className="text-muted">{e.school}</p>
              <ul className="mt-2 max-w-[70ch] list-disc space-y-1 pl-5">{e.notes.map((n) => <li key={n}>{n}</li>)}</ul>
              {'coursework' in e && <p className="mt-2">Coursework: <Txt v={e.coursework} /></p>}
            </div>
          </li>
        ))}
      </ol>
      <h3 className="mt-16 text-3xl font-bold">Experience</h3>
      <ol className="mt-8 space-y-8">
        {experience.map((e) => (
          <li key={e.role + e.period} className="grid gap-1 border-l-[3px] border-line pl-5 md:grid-cols-[200px_1fr] md:gap-8 md:border-l-0 md:pl-0">
            <p className="text-muted">{e.period}</p>
            <div>
              <h4 className="text-xl font-bold">{e.role}</h4>
              <p className="text-muted">{e.org}</p>
              <ul className="mt-2 max-w-[70ch] list-disc space-y-1 pl-5">{e.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
