import type { Project } from './types'

export const guder: Project = {
  slug: 'guder-soil-erosion',
  title: 'WebGIS for Soil Erosion Risk Assessment',
  summary: 'Published research combining Earth observation, RUSLE and WebGIS for soil-conservation planning in the Guder River catchment, Ethiopia.',
  status: 'Published',
  tags: ['WebGIS', 'Remote sensing', 'GIS'],
  seed: 27,
  visual: 'erosion',
  demo: 'rusle',
  overview: 'This co-authored study developed a WebGIS decision-support system for assessing soil erosion risk in the Guder watershed, part of the Abay River Basin. The system was designed to make mapped erosion information accessible to decision-makers.',
  problem: 'Soil erosion affects agricultural productivity and water quality. Spatially explicit risk information helps identify priority areas for conservation.',
  methodology: [
    'Estimate soil erosion factors from rainfall, soil properties, terrain and remote sensing inputs.',
    'Integrate the Revised Universal Soil Loss Equation (RUSLE) within a GIS workflow.',
    'Prioritise sub-watersheds by erosion risk and develop a web-based decision-support interface.',
  ],
  technologies: ['GIS', 'Remote sensing', 'RUSLE', 'WebGIS'],
  dataSources: ['Rainfall, soil properties and topography', 'Sentinel-2 imagery'],
  results: { status: 'Complete', note: 'The published study reports that 33.3% of the watershed had very high modelled annual soil loss (>50 t/ha/year). The study and its limitations are available in the linked article.' },
  docs: 'https://doi.org/10.1016/j.geogeo.2025.100387',
}
