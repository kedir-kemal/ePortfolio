import type { Project } from './types'

export const easternNile: Project = {
  slug: 'eastern-nile-webgis',
  title: 'Eastern Nile Water Resources WebGIS',
  summary: 'Professional WebGIS development for hydrological and environmental spatial data in the Eastern Nile Basin.',
  status: 'Professional work',
  tags: ['WebGIS', 'GIS', 'Databases'],
  seed: 39,
  visual: 'webgis',
  thumbnail: { src: 'projects/entro-platform.webp', alt: 'Screenshot of the EN-WRMT WebGIS showing Eastern Nile river networks, flow stations and rainfall stations over satellite imagery', kind: 'project-image', credit: 'Original screenshot supplied by Kedir Kemal from the Eastern Nile Water Resources Models and Tools team consultancy project (Nile Basin Initiative / ENTRO).', source: 'https://enwrmt.nilebasin.org/' },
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
