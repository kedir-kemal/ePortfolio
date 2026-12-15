import { Download } from 'lucide-react'
import { CV_URL, useCv } from '../lib/cv'
import { btnGhost } from './Hero'
import Section from './Section'

export default function CvSection() {
  const cv = useCv()
  return (
    <Section id="cv" title="CV">
      {cv === 'checking' && <p className="text-muted">Checking for the CV file.</p>}
      {cv === 'yes' && (
        <div>
          <a href={CV_URL} download className={btnGhost}><Download size={18} aria-hidden /> Download My CV (PDF)</a>
          <object data={CV_URL} type="application/pdf" aria-label="CV preview" className="mt-6 hidden h-[720px] w-full rounded-xl border border-line md:block">
            <p>The preview is not available in this browser. Use the download button.</p>
          </object>
        </div>
      )}
      {cv === 'no' && (
        <div className="max-w-[62ch] rounded-xl border-2 border-dashed border-[var(--ochre)] p-6">
          <p className="text-lg"><span className="ph">[PLACEHOLDER: CV PDF not added]</span></p>
          <p className="mt-3 text-muted">Add the file at <code>public/cv/cv.pdf</code> and rebuild. The download button and preview appear automatically.</p>
          <p className="mt-4"><span className="rounded-lg border border-dashed border-line px-4 py-2 text-muted" aria-disabled="true">Download CV: not added</span></p>
        </div>
      )}
    </Section>
  )
}
