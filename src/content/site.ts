import { PH } from './placeholder'

export const site = {
  name: 'Kedir Kemal Hajisheko',
  role: 'Geospatial Technologies | GeoAI | Remote Sensing',
  intro:
    'I am an MSc student in Geospatial Technologies at the University of Münster. My thesis asks how well pretrained agricultural field boundary models work on smallholder farmland in Ethiopia, and what local reference data adds.',
  email: 'kedir.hajisheko@gmail.com',
  github: 'https://github.com/kedir-kemal',
  linkedin: 'https://www.linkedin.com/in/kedir-kemal-hajisheko/',
  repo: 'https://github.com/kedir-kemal/ePortfolio',
  formspreeId: import.meta.env.VITE_FORMSPREE_ID as string | undefined,
  // Set to an image path in /public (for example 'photo.jpg') to show a profile photo.
  photo: undefined as string | undefined,
  photoNote: PH('profile photo not added'),
  nav: [
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'research', label: 'Research' },
    { id: 'cv', label: 'CV' },
    { id: 'contact', label: 'Contact' },
  ],
}
