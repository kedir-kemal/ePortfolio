import type { Project } from './types'

export const demResolution: Project = {
  slug: 'dem-resolution',
  title: 'DEM Resolution and Terrain-Based Soil Erosion Modelling',
  summary: 'Research examining how elevation model spatial resolution affects the topographic LS factor used in soil erosion assessment.',
  status: 'Completed',
  tags: ['GIS', 'Remote sensing', 'Spatial analysis'],
  seed: 43,
  visual: 'terrain',
  thumbnail: { src: 'projects/dem-resolution.webp', alt: 'Illustrative terrain relief with visible ridges, valleys and elevation contours', kind: 'ai-illustration', credit: 'AI-generated conceptual terrain illustration; not an actual DEM or analysis result.' },
  overview: 'This research examined the effect of digital elevation model spatial resolution on slope-length and slope-steepness (LS) factor calculation and soil erosion estimates.',
  problem: 'Terrain representation changes with DEM resolution, which can affect the inputs to soil erosion models.',
  objectives: ['Investigate the influence of DEM spatial resolution on LS-factor calculation.', 'Examine implications for soil erosion estimation in the Andit Tid, Maybar and Hundelafto watersheds in Ethiopia.'],
  technologies: ['Digital elevation models', 'Terrain analysis', 'GIS', 'Soil erosion modelling'],
}
