import type { ReactNode } from 'react'

export default function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mx-auto max-w-7xl px-5 py-16 md:py-20">
      <h2 id={`${id}-h`} className="text-4xl font-bold md:text-5xl">{title}</h2>
      {lead && <p className="mt-4 max-w-[62ch] text-lg text-muted">{lead}</p>}
      <div className="mt-10">{children}</div>
    </section>
  )
}
