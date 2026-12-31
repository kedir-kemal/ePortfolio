import { PH } from './placeholder'

export const site = {
  name: 'Kedir Kemal Hajisheko',
  role: 'Geospatial Technologies | GeoAI | Remote Sensing',
  intro:
    'I am a geospatial professional and Erasmus Mundus MSc student at the University of Münster, working across GeoAI, Earth observation and WebGIS. I develop spatial data workflows, interactive mapping applications and machine-learning approaches to agricultural and environmental challenges.',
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
