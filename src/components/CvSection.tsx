import { Download } from 'lucide-react'
import { CV_URL, useCv } from '../lib/cv'
import { btnGhost } from './Hero'
import Section from './Section'
import { site } from '../content/site'

export default function CvSection() {
  const cv = useCv()
  return (
    <Section id="cv" title="CV">
      {cv === 'checking' && <p className="text-muted">Loading CV availability.</p>}
      {cv === 'yes' && (
        <div>
          <a href={CV_URL} download className={btnGhost}><Download size={18} aria-hidden /> Download My CV (PDF)</a>
          <object data={CV_URL} type="application/pdf" aria-label="CV preview" className="mt-6 hidden h-[720px] w-full rounded-xl border border-line md:block">
            <p>The preview is not available in this browser. Use the download button.</p>
          </object>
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
