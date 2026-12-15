import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Github, Linkedin } from './Brand'
import { site } from '../content/site'
import { useGo } from '../lib/nav'

export default function Header() {
  const go = useGo()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const btn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (pathname !== '/') return setActive('')
    const els = site.nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const link = (id: string, label: string, mobile = false) => (
    <a
      key={id}
      href="#/"
      aria-current={active === id ? 'true' : undefined}
      onClick={(e) => {
        e.preventDefault()
        setOpen(false)
        go(id)
      }}
      className={`${mobile ? 'block py-3 text-lg' : 'py-1'} font-medium text-ink ${active === id ? 'underline decoration-accent decoration-[3px] underline-offset-[10px]' : 'hover:text-accent'}`}
    >
      {label}
    </a>
  )

  const icon = 'grid h-10 w-10 place-items-center rounded-full border border-line text-ink hover:border-accent hover:text-accent'
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5">
        <Link to="/" className="font-display text-2xl font-bold tracking-tight text-ink no-underline">
          Kedir Kemal
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {site.nav.map((n) => link(n.id, n.label))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={site.linkedin} className={`${icon} hidden sm:grid`} aria-label="LinkedIn (opens in a new tab)" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /></a>
          <a href={site.github} className={`${icon} hidden sm:grid`} aria-label="GitHub (opens in a new tab)" target="_blank" rel="noopener noreferrer"><Github size={18} /></a>
          <button ref={btn} type="button" className={`${icon} lg:hidden`} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-t border-line bg-bg px-5 pb-4 lg:hidden">
          {site.nav.map((n) => link(n.id, n.label, true))}
        </nav>
      )}
    </header>
  )
}
