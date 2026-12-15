import { Link } from 'react-router-dom'
import { btnPrimary } from '../components/Hero'

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="text-5xl font-bold">Page not found</h1>
      <p className="mt-4 text-lg text-muted">This address does not match a page on the site.</p>
      <Link to="/" className={`${btnPrimary} mt-8`}>Back to the home page</Link>
    </main>
  )
}
