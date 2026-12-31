import { skillGroups } from '../content/skills'
import Section from './Section'

export default function Skills() {
  const groups = skillGroups
    .map((g) => ({ ...g, skills: g.skills.filter((s) => s.verified) }))
    .filter((g) => g.skills.length)
  return (
    <Section id="skills" title="Technical skills">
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
    </Section>
  )
}
