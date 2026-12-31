import type { Project } from './types'

export const munsterAtlas: Project = {
  slug: 'munster-atlas',
  title: 'Münster Urban Accessibility Atlas',
  summary: 'Interactive GIS analysis of walking access to food shops, pharmacies and bus stops, comparing network-based and straight-line distances across central Münster.',
  status: 'Completed',
  tags: ['GIS', 'WebGIS', 'Python', 'Spatial analysis', 'Data visualization'],
  seed: 53,
  visual: 'data',
  thumbnail: {src: 'projects/munster-accessibility.jpg', alt: 'Actual central Münster 250 metre grid of modelled walking time to all three service types, alongside a bar chart comparing network and straight-line access', kind: 'project-image', credit: 'Original computed map and coverage comparison. © OpenStreetMap contributors (ODbL), BBBike Münster snapshot dated 26 December 2026.', source: 'https://www.openstreetmap.org/copyright'},
  overview: 'A practical spatial-analysis and WebGIS portfolio project examining how mapped pedestrian connectivity affects access to everyday services in central Münster, Germany. The study compares network distances to straight-line distance at 896 regularly spaced grid locations. The interactive atlas allows users to explore service categories, time budgets, walking speeds, and individual grid cells.',
  problem: 'Straight-line proximity can suggest access that is not supported by mapped pedestrian connectivity. A systematic, network-based comparison provides a more realistic screening measure of local accessibility.',
  objectives: [
    'Construct a pedestrian-relevant spatial graph from open map data and analyse three everyday service categories.',
    'Quantify the difference between straight-line and network-based proximity for a consistent sample of locations.',
    'Publish an interactive, accessible map explorer with transparent data, methods and CSV export.',
  ],
  dataSources: [
    'OpenStreetMap contributors, ODbL 1.0; BBBike Münster PBF extract with header timestamp 26 December 2026. Data source checksum and exact derived network are available with the dashboard.',
    'Regular 250 m grid of location centers across a defined 8 × 7 km analytical window, with a 2.5 km network buffer. No population data were used.',
  ],
  methodology: [
    'Filter pedestrian-relevant highways using mapped way and node access tags, and connect edges by shared OpenStreetMap node identifiers.',
    'Calculate metric edge lengths with a local projection; construct a directed graph respecting explicit foot one-way restrictions.',
    'Snap origin grid centers and mapped destinations to included graph nodes within 100 m and include both connector distances.',
    'Run multi-source Dijkstra for each service class and compare its nearest network distance with straight-line distance to the same eligible destination objects.',
    'Publish a static interactive map with network, straight-line and access-gap views; select a time budget and walking speed, inspect cells, and export the grid.',
  ],
  technologies: ['Python', 'NumPy', 'SciPy', 'PyOsmium', 'OpenStreetMap', 'Network analysis', 'Matplotlib', 'HTML/CSS/JavaScript', 'GitHub Pages'],
  results: {
    status: 'Complete',
    note: 'Computed screening results from the 26 December 2026 OSM extract, using a 15-minute budget at 4.8 km/h (1,200 m) on the defined central study area.',
    highlights: [
      'The buffered graph contains 110,881 nodes and 243,602 directed edges. Of 896 grid centers, 835 meet the 100 m network snapping rule.',
      'All three destination categories are individually within a 15-minute modelled walk from 564 of 835 eligible centers (67.5%), compared with 736 (88.1%) by straight-line distance: a 20.6 percentage-point difference.',
      'Network versus straight-line coverage: food shops 79.8% vs 93.8%; pharmacies 68.0% vs 88.4%; mapped bus stops 95.8% vs 100.0%.',
    ],
    limitations: [
      'Coverage counts eligible grid centers, not residents or area-weighted population; scope is the defined rectangular study area, not the municipality.',
      'Modelled paths depend on OSM mapping completeness, access tags, graph connectivity, snapping and destination representation. No field validation or accessibility audit was performed.',
      'Constant walking speed excludes crossing delays, opening hours, restrictions not mapped in OSM, elevation effects, disability-access details and transit frequency. “All three” means independent nearest destinations, not one multi-stop trip.',
    ],
  },
  liveDemo: 'https://kedir-kemal.github.io/ePortfolio/munster-atlas/',
  liveDemoLabel: 'Open the interactive accessibility atlas',
  github: 'https://github.com/kedir-kemal/ePortfolio/tree/main/public/munster-atlas',
  docs: 'https://kedir-kemal.github.io/ePortfolio/munster-atlas/#method',
}
