import { useEffect, useState } from 'react'

export const CV_URL = `${import.meta.env.BASE_URL}cv/cv.pdf`

// The Vite dev server (and some hosts) answer 200 with index.html for missing files, so check the content type.
let cached: Promise<boolean> | undefined
export function cvExists(): Promise<boolean> {
  cached ??= fetch(CV_URL, { cache: 'no-store' })
    .then((r) => r.ok && (r.headers.get('content-type') ?? '').toLowerCase().includes('pdf'))
    .catch(() => false)
  return cached
}

export function useCv(): 'checking' | 'yes' | 'no' {
  const [state, setState] = useState<'checking' | 'yes' | 'no'>('checking')
  useEffect(() => {
    let live = true
    cvExists().then((ok) => live && setState(ok ? 'yes' : 'no'))
    return () => {
      live = false
    }
  }, [])
  return state
}
