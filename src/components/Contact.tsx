import { useState, type FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { Github, Linkedin } from './Brand'
import { site } from '../content/site'
import { btnPrimary } from './Hero'
import Section from './Section'

type Errors = { name?: string; email?: string; message?: string }
type Status = 'idle' | 'sending' | 'success' | 'error' | 'mailto'

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    if (d.get('_gotcha')) return // honeypot
    const name = String(d.get('name') ?? '').trim()
    const email = String(d.get('email') ?? '').trim()
    const message = String(d.get('message') ?? '').trim()
    const err: Errors = {}
    if (!name) err.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.email = 'Enter a valid email address, for example name@example.com.'
    if (message.length < 10) err.message = 'Write a message of at least 10 characters.'
    setErrors(err)
    if (Object.keys(err).length) return

    if (!site.formspreeId) {
      // No Formspree ID configured: open the visitor's mail app instead.
      const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Message from your portfolio')}&body=${body}`
      setStatus('mailto')
      return
    }
    setStatus('sending')
    try {
      const r = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      if (!r.ok) throw new Error(String(r.status))
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const field = 'mt-1 w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink'
  const msg = (id: string, text?: string) => text && <p id={id} className="mt-1 text-[#b3261e] dark:text-[#ff9b92]">{text}</p>
  const row = 'flex items-center gap-3 text-ink'
  return (
    <Section id="contact" title="Contact" lead="Email is the quickest way to reach me.">
      <div className="grid gap-10 lg:grid-cols-[340px_1fr]">
        <ul className="space-y-4 text-lg">
          <li><a className={row} href={`mailto:${site.email}`}><Mail size={20} aria-hidden /> {site.email}</a></li>
          <li><a className={row} href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={20} aria-hidden /> LinkedIn</a></li>
          <li><a className={row} href={site.github} target="_blank" rel="noopener noreferrer"><Github size={20} aria-hidden /> GitHub</a></li>
        </ul>
        <form onSubmit={onSubmit} noValidate className="max-w-xl space-y-5" aria-describedby="form-status">
          <div>
            <label htmlFor="name" className="font-medium">Name</label>
            <input id="name" name="name" autoComplete="name" required className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
            {msg('name-err', errors.name)}
          </div>
          <div>
            <label htmlFor="email" className="font-medium">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
            {msg('email-err', errors.email)}
          </div>
          <div>
            <label htmlFor="message" className="font-medium">Message</label>
            <textarea id="message" name="message" rows={6} required className={field} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} />
            {msg('message-err', errors.message)}
          </div>
          <div className="hidden" aria-hidden="true"><label>Leave empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
          <button type="submit" disabled={status === 'sending'} className={`${btnPrimary} disabled:opacity-60`}>
            {status === 'sending' ? 'Sending' : site.formspreeId ? 'Send message' : 'Open in my email app'}
          </button>
          <div id="form-status" role="status" aria-live="polite">
            {status === 'success' && <p className="font-medium text-accent">Message sent. Thank you, I will reply by email.</p>}
            {status === 'error' && <p className="text-[#b3261e] dark:text-[#ff9b92]">The message could not be sent. Check your connection and try again, or write to {site.email}.</p>}
            {status === 'mailto' && <p className="text-muted">Your email app should open with the message filled in. If it does not, write to {site.email}.</p>}
          </div>
        </form>
      </div>
    </Section>
  )
}
