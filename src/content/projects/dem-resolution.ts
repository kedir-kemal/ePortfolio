import type { Project } from './types'

export const demResolution: Project = {
  slug: 'dem-resolution',
  title: 'Impact of DEM Spatial Resolution on RUSLE LS-Factor Calculation',
  summary: '2025 research comparing three elevation datasets and three empirical LS-factor methods across the Andit Tid, Maybar and Hunde Lafto watersheds in Ethiopia.',
  status: 'Research project',
  tags: ['GIS', 'Remote sensing', 'Spatial analysis'],
  seed: 43,
  visual: 'terrain',
  thumbnail: {
    src: 'projects/dem-results/andit-tid-ls.jpg',
    alt: 'Nine original maps of the Andit Tid watershed comparing three LS-factor methods and DEM cell sizes of 12.5, 30 and 90 metres.',
    kind: 'project-image',
    credit: 'Original research output by Kedir Kemal, May 2025 progress report, Figure 5. Rows show DEM products and cell sizes; columns show empirical methods.',
  },
  overview: 'This academic research project investigates how the choice of digital elevation model (DEM) and the formulation of the slope length and steepness (LS) factor influence terrain-based erosion assessment in the Ethiopian Highlands. I analysed the Andit Tid, Maybar and Hunde Lafto watersheds, comparing spatial patterns and statistics for 27 model configurations (three watersheds, three DEM products and three LS methods).',
  problem: 'The LS factor is the dimensionless topographic component of the Revised Universal Soil Loss Equation (RUSLE). Different DEM products, grid sizes and empirical formulations can change the magnitude and spatial distribution of LS estimates, affecting the interpretation of erosion susceptibility.',
  objectives: [
    'Compare three empirical LS-factor methods and three DEM products at nominal grid sizes of 12.5, 30 and 90 m.',
    'Assess variability in LS estimates by land use/land cover, terrain position and terraced versus non-terraced landscapes.',
    'Evaluate the implications of DEM and method choice for interpreting RUSLE-based soil erosion assessments.',
  ],
  dataSources: [
    'Elevation products reported in the study: ALOS-labelled 12.5 m, Copernicus GLO-30 (30 m), and SRTM (90 m). Grid sizes and product names are as reported in the draft; the native elevation provenance of the 12.5 m product has not been independently verified.',
    'Manually digitised land use/land cover and terrace information from high-resolution imagery.',
    'Landform classes derived from the Topographic Position Index (TPI).',
  ],
  methodology: [
    'Harmonise DEM coordinate reference systems (WGS 84 / UTM zone 37N), fill sinks, and clip to watershed boundaries.',
    'Compute LS-factor raster maps in SAGA GIS using Wischmeier and Smith (1978), Moore et al. (1991), and Desmet and Govers (1996).',
    'Summarise the minimum, maximum, mean, variance and standard deviation of each model output.',
    'Compare spatial patterns and extract class-level summary statistics for land cover, TPI-based landforms and terraced versus non-terraced areas.',
  ],
  technologies: ['QGIS 3.28', 'SAGA GIS', 'Google Earth Pro', 'Raster hydrological analysis', 'Spatial statistics', 'RUSLE'],
  results: {
    status: 'Preliminary',
    note: 'Selected findings from the May 2025 research progress report. The reported values below are taken directly from its descriptive statistics and terracing tables, not simulated or independently re-analysed.',
    highlights: [
      'Method sensitivity: at 30 m in Andit Tid, mean LS was 25.60 (Wischmeier and Smith), 15.30 (Moore et al.) and 7.35 (Desmet and Govers)—a substantial difference on the same elevation product.',
      'DEM-product sensitivity: in Hunde Lafto, mean LS for Desmet and Govers was 6.46, 6.56 and 10.13 at 12.5, 30 and 90 m, respectively.',
      'Landscape comparison: for Maybar at 30 m using Desmet and Govers, mean LS was 6.35 in mapped terraced areas versus 11.58 in non-terraced areas. In Andit Tid, terrace contrasts were smaller and did not consistently follow the same direction.',
      'The original maps show more detailed spatial variation at finer grid sizes and visibly generalised patterns at 90 m.',
    ],
    limitations: [
      'The DEM products differ as well as their grid sizes; this comparison does not isolate a causal resolution effect.',
      'LS is a modelled topographic factor, not a measured erosion rate. Absolute annual soil-loss estimates and field validation are not established by the supplied report.',
      'Terraced and non-terraced areas may differ in topography and land use; their LS contrasts do not establish the causal effectiveness of terracing.',
      'The supplied report is a progress draft with inconsistencies between some narrative statements and tabulated results. This showcase uses the reported table values and preserves the original map legends; it does not claim a final or peer-reviewed result.',
    ],
  },
  figures: [
    { src: 'projects/dem-results/maybar-ls.jpg', caption: 'Maybar watershed — spatial distribution of LS across the three DEM products and empirical methods. Original research figure (Figure 7), May 2025. Note that classification breaks differ among some panels.' },
    { src: 'projects/dem-results/hunde-lafto-ls.jpg', caption: 'Hunde Lafto watershed — comparison of the nine LS-factor configurations. Original research figure (Figure 9), May 2025. Legends are reproduced as in the draft.' },
  ],
}
