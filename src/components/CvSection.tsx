import { Download, ExternalLink } from 'lucide-react'
import { CV_URL, useCv } from '../lib/cv'
import { btnGhost, btnPrimary } from './Hero'
import Section from './Section'
import { site } from '../content/site'

export default function CvSection() {
  const cv = useCv()
  return (
    <Section id="cv" title="CV">
      {cv === 'checking' && <p className="text-muted">Loading CV availability.</p>}
      {cv === 'yes' && (
        <div className="flex flex-wrap gap-3">
          <a href={CV_URL} target="_blank" rel="noopener noreferrer" className={btnPrimary}><ExternalLink size={18} aria-hidden /> View CV</a>
          <a href={CV_URL} download="Kedir_Kemal_Hajisheko_CV.pdf" className={btnGhost}><Download size={18} aria-hidden /> Download CV (PDF)</a>
        </div>
      )}
      {cv === 'no' && (
        <div className="max-w-[62ch] rounded-xl border border-line bg-surface p-6">
          <p className="text-lg">Please contact me for a current copy of my CV.</p>
          <a className="mt-4 inline-block font-medium text-accent underline" href={`mailto:${site.email}?subject=CV%20request`}>Request CV by email</a>
        </div>
      )}
    </Section>
  )
}
