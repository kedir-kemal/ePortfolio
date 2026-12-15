// verified: true means the owner confirmed it. Unverified skills are hidden on the site unless the "show unverified" toggle is used.
export type Skill = { name: string; verified: boolean }
export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: 'Programming and data',
    skills: [
      { name: 'Python', verified: true },
      { name: 'SQL', verified: false },
      { name: 'NumPy', verified: false },
      { name: 'Pandas', verified: false },
      { name: 'Matplotlib', verified: false },
      { name: 'R (introductory)', verified: false },
    ],
  },
  {
    title: 'GIS software',
    skills: [
      { name: 'QGIS', verified: true },
      { name: 'ArcGIS Pro', verified: true },
      { name: 'ERDAS', verified: false },
      { name: 'SAGA', verified: false },
    ],
  },
  {
    title: 'GeoAI and machine learning',
    skills: [
      { name: 'GeoAI', verified: true },
      { name: 'PyTorch', verified: false },
    ],
  },
  {
    title: 'Geospatial libraries',
    skills: [
      { name: 'GDAL', verified: false },
      { name: 'Rasterio', verified: false },
      { name: 'GeoPandas', verified: false },
      { name: 'Shapely', verified: false },
    ],
  },
  {
    title: 'Web GIS and databases',
    skills: [
      { name: 'PostgreSQL / PostGIS', verified: false },
      { name: 'GeoServer', verified: false },
      { name: 'MapStore', verified: false },
      { name: 'Leaflet', verified: false },
      { name: 'JavaScript, HTML, CSS', verified: false },
    ],
  },
  {
    title: 'Tools and environments',
    skills: [
      { name: 'Git and GitHub', verified: false },
      { name: 'Linux', verified: false },
      { name: 'HPC environments', verified: false },
    ],
  },
]
