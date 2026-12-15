import { site } from '../content/site'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-8 text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>
          Source on{' '}
          <a className="text-accent underline" href={site.repo} target="_blank" rel="noopener noreferrer">GitHub</a>
        </p>
      </div>
    </footer>
  )
}
