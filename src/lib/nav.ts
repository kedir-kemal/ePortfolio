import { useLocation, useNavigate } from 'react-router-dom'

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

// Section links work from any route. HashRouter owns the URL hash, so sections are reached by scrolling, not by #anchors.
export function useGo() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return (id: string) => {
    if (pathname === '/') scrollToId(id)
    else navigate('/', { state: { scroll: id } })
  }
}
