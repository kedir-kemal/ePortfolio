import type { Project } from './types'

export const easternNile: Project = {
  slug: 'eastern-nile-webgis',
  title: 'Eastern Nile Water Resources WebGIS',
  summary: 'Professional WebGIS development for hydrological and environmental spatial data in the Eastern Nile Basin.',
  status: 'Professional work',
  tags: ['WebGIS', 'GIS', 'Databases'],
  seed: 39,
  visual: 'webgis',
  thumbnail: { src: 'projects/eastern-nile.webp', alt: 'Illustrative aerial river basin view with a hydrological network overlay', kind: 'ai-illustration', credit: 'AI-generated conceptual river-basin image; not an original project map or employer screenshot.' },
  overview: 'As a WebGIS developer at Hydronova, I contributed to the Eastern Nile Water Resources Models and Tools consultancy project between June 2024 and June 2025.',
  problem: 'Hydrological and environmental data need to be organised, published and presented through accessible web mapping interfaces.',
  methodology: [
    'Develop interactive web mapping interfaces for hydrological and environmental datasets.',
    'Manage spatial data using PostgreSQL/PostGIS and publish map services through GeoServer.',
    'Customise MapStore front-end components and contribute to project reports.',
  ],
  technologies: ['PostgreSQL', 'PostGIS', 'GeoServer', 'MapStore', 'WebGIS'],
  liveDemo: 'https://enwrmt.nilebasin.org/',
  liveDemoLabel: 'Explore the EN-WRMT platform',
}
