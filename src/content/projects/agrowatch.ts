import type { Project } from './types'

export const agroWatch: Project = {
  slug: 'agrowatch',
  title: 'AgroWatch — Crop Season Explorer',
  summary: 'Interactive Earth observation analysis of 38,196 Swedish agricultural field records, comparing satellite-derived NDVI across crops, years and repeated blocks.',
  status: 'Completed',
  tags: ['Remote sensing', 'Python', 'Data science', 'Data visualization'],
  seed: 31,
  visual: 'fields',
  thumbnail: {src: 'projects/agrowatch-results.jpg', alt: 'Actual NDVI seasonal profiles for spring barley and differences between annual and repeated-block changes for five Swedish crops', kind: 'project-image', credit: 'Original analysis using published Sentinel-2 NDVI data from Elhasan & Mofleh (2025).', source: 'https://github.com/abodi99/Crop-type-classification/tree/81679eed378f59588dece13c9e9e841be8d0c5c1'},
  overview: 'A portfolio case study exploring crop-specific vegetation changes using published multi-year Earth observation data from Sweden. The interactive dashboard compares temporal NDVI profiles, data coverage, seasonal summaries and changes in matched agricultural block IDs.',
  problem: 'Comparing satellite-derived vegetation metrics across years can be misleading if crop types, sample composition or missing data differ. This project investigates how those factors affect the interpretation of descriptive seasonal differences.',
  objectives: [
    'Compare crop-specific NDVI profiles and their variability across four years.',
    'Identify temporal data gaps and use a comparable seasonal window.',
    'Contrast annual-sample differences with changes in repeated agricultural blocks.',
  ],
  methodology: [
    'Verify source data against the pinned public Git repository and SHA-256 checksums; audit missing values and NDVI ranges.',
    'Aggregate 38,196 source records into 36,512 block-year-crop units, averaging repeated records within the same unit.',
    'Use weekly medians, interquartile ranges and the mean of per-block seasonal averages for complete weeks 12–35.',
    'Match complete block IDs and crop codes between years; summarize the distribution of within-block changes.',
    'Publish an interactive dashboard with crop and year filters, coverage charts, matched-block summaries and CSV export.',
  ],
  technologies: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'JavaScript', 'HTML/CSS', 'GitHub Pages'],
  dataSources: ['Elhasan, A. & Mofleh, A. (2025). Automatic Identification of Crop Types from Satellite Images, Jönköping University. Public derived Sentinel-2 NDVI and Sentinel-1 VV data; this case study analyzes NDVI.', 'Swedish Board of Agriculture crop code reference, 2022.'],
  results: {
    status: 'Complete',
    note: 'Descriptive analysis of the full published annual CSVs, not an inference about all Swedish agricultural fields.',
    highlights: [
      '38,196 field records, 10 crop groups, 4 years; 36,511 of 36,512 block-year-crop units have complete NDVI in weeks 12–35.',
      'Spring barley seasonal mean NDVI declined from 0.405 in 2020 to 0.352 in 2023; mean change across 135 repeated blocks was −0.042.',
      'Winter rapeseed annual-sample mean decreased by 0.033, but the paired mean increased by 0.022 across 21 matches—illustrating sample-composition sensitivity.',
    ],
    limitations: [
      'The data are a crop-balanced research sample, not a population survey or area-weighted estimate.',
      'Repeated block IDs do not guarantee identical parcel geometry; no geometry or raw imagery is provided.',
      'Published composites include interpolated values, and early weeks have variable coverage. NDVI changes do not establish drought, yield, or causation.',
    ],
  },
  liveDemo: 'https://kedir-kemal.github.io/ePortfolio/agrowatch/',
  liveDemoLabel: 'Open the interactive crop dashboard',
  github: 'https://github.com/kedir-kemal/ePortfolio/tree/main/public/agrowatch',
  docs: 'https://kedir-kemal.github.io/ePortfolio/agrowatch/#method',
}
