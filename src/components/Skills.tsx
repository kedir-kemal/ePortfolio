import { useState } from 'react'
import { skillGroups } from '../content/skills'
import Section from './Section'

export default function Skills() {
  const [showAll, setShowAll] = useState(false)
  const groups = skillGroups
    .map((g) => ({ ...g, skills: g.skills.filter((s) => showAll || s.verified) }))
    .filter((g) => g.skills.length)
  return (
    <Section id="skills" title="Technical skills" lead="Grouped by area. Only skills I have confirmed are shown.">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {groups.map((g) => (
          <div key={g.title} className="rounded-xl border border-line bg-surface p-6">
            <h3 className="text-xl font-bold">{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <li key={s.name} className={`rounded-lg px-3 py-1.5 ${s.verified ? 'bg-tint' : 'border border-dashed border-[var(--ochre)] text-[var(--ochre)]'}`}>
                  {s.name}{!s.verified && ' (unverified)'}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <button type="button" aria-pressed={showAll} onClick={() => setShowAll(!showAll)} className="mt-6 rounded-lg border border-line px-4 py-2 text-muted hover:border-accent">
        {showAll ? 'Hide unverified skills' : 'Show unverified skills (owner review)'}
      </button>
    </Section>
  )
}
