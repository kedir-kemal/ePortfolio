import type { Project } from './types'

export const mapEthiopia: Project = {
  slug: 'map-ethiopia',
  title: 'mapEthiopia — Spatial Data for R',
  summary: 'An open-source R package for discovering and retrieving analysis-ready spatial datasets for Ethiopia.',
  status: 'In development',
  tags: ['R', 'GIS', 'Open source'],
  seed: 18,
  visual: 'data',
  thumbnail: { src: 'projects/map-ethiopia.jpg', alt: 'Map of Ethiopian administrative regions plotted from the mapEthiopia repository GeoPackage', kind: 'project-image', credit: 'Map rendered from the mapEthiopia repository, ethiopia_regions.gpkg (2025-01-01 vintage). Hatched areas are marked contested in the source dataset.', source: 'https://github.com/kedir-kemal/mapEthiopia/blob/main/vignettes/ethiopia_regions.gpkg' },
  overview: 'I develop mapEthiopia to make Ethiopian geospatial data easier to discover, access and use in reproducible R workflows. The package provides getter functions for vector, raster and tabular data, with dynamic retrieval for larger external datasets.',
  problem: 'Spatial datasets are often distributed across different sources and formats. Repeated download and preparation steps make it harder to reproduce spatial analyses.',
  methodology: [
    'Expose common administrative and socioeconomic datasets through consistent getter functions.',
    'Retrieve large external raster datasets on demand instead of bundling them into the package.',
    'Use spatial objects and dataset metadata to support downstream analysis.',
    'Provide documentation, example workflows and dataset discovery functions.',
  ],
  technologies: ['R', 'sf', 'terra', 'dplyr', 'GitHub'],
  dataSources: ['Administrative boundaries', 'Population statistics', 'CHIRPS rainfall', 'TerraClimate', 'ESA WorldCover', 'WorldPop', 'Hydrographic basins'],
  examples: [
    { title: 'Install the development version', code: 'install.packages("remotes")\nremotes::install_github("kedir-kemal/mapEthiopia")\nlibrary(mapEthiopia)' },
    { title: 'Explore datasets and map administrative regions', code: 'eth_list_datasets()\nregions <- eth_get_regions()\nplot(regions["adm1_name"])' },
    { title: 'Retrieve monthly rainfall for 2020', code: 'rain <- eth_get_rainfall(year = 2020, month = 1:12)\nterra::plot(rain)' },
  ],
  github: 'https://github.com/kedir-kemal/mapEthiopia',
  docs: 'https://github.com/kedir-kemal/mapEthiopia#readme',
}
