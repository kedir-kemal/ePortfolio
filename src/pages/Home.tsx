import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import About from '../components/About'
import Contact from '../components/Contact'
import CvSection from '../components/CvSection'
import Education from '../components/Education'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Research from '../components/Research'
import Skills from '../components/Skills'
import { scrollToId } from '../lib/nav'

export default function Home() {
  const { state } = useLocation()
  useEffect(() => {
    const id = (state as { scroll?: string } | null)?.scroll
    if (id) setTimeout(() => scrollToId(id), 50)
  }, [state])
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Research />
      <CvSection />
      <Contact />
    </main>
  )
}
