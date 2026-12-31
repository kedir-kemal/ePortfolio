// Only skills supported by the owner's existing experience, research and public code are shown.
export type Skill = { name: string; verified: boolean }
export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: 'Programming and data',
    skills: [
      { name: 'Python', verified: true },
      { name: 'SQL', verified: true },
      { name: 'NumPy', verified: false },
      { name: 'Pandas', verified: false },
      { name: 'Matplotlib', verified: false },
      { name: 'R', verified: true },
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
      { name: 'PyTorch', verified: true },
    ],
  },
  {
    title: 'Geospatial libraries',
    skills: [
      { name: 'GDAL', verified: true },
      { name: 'Rasterio', verified: true },
      { name: 'GeoPandas', verified: true },
      { name: 'Shapely', verified: true },
    ],
  },
  {
    title: 'Web GIS and databases',
    skills: [
      { name: 'PostgreSQL / PostGIS', verified: true },
      { name: 'GeoServer', verified: true },
      { name: 'MapStore', verified: true },
      { name: 'Leaflet', verified: false },
      { name: 'JavaScript, HTML, CSS', verified: false },
    ],
  },
  {
    title: 'Tools and environments',
    skills: [
      { name: 'Git and GitHub', verified: true },
      { name: 'Linux', verified: true },
      { name: 'HPC environments', verified: true },
    ],
  },
]
