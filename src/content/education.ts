import { PH } from './placeholder'

export const education = [
  {
    degree: 'MSc Geospatial Technologies',
    school: 'University of Münster, Germany (Erasmus programme)',
    period: '2025 to 2027',
    notes: ['Currently writing the MSc thesis (see Research).'],
    coursework: PH('coursework list not provided'),
  },
  {
    degree: 'MSc Remote Sensing and Geoinformatics',
    school: 'Addis Ababa University, School of Earth Sciences, Ethiopia',
    period: 'December 2023 to June 2025',
    notes: [
      'Thesis: Impact of DEM spatial resolution on LS-factor calculation and its implication on soil erosion estimation, Andit Tid, Maybar and Hundelafto watersheds, Ethiopia.',
    ],
  },
  {
    degree: 'BSc Geographic Information Science',
    school: 'Hawassa University, Wondo Genet College of Forestry and Natural Resources, Ethiopia',
    period: '2017 to 2020',
    notes: ['Undergraduate project: a web mapping application of forest cover change history in the Wondo Genet subwatershed.'],
  },
]

export const experience = [
  {
    role: 'WebGIS Developer',
    org: 'Hydronova (consultancy project: Eastern Nile Water Resources Models and Tools)',
    period: 'June 2024 to June 2025',
    notes: [
      'Built interactive Web-GIS applications for hydrological and environmental data in the Eastern Nile Basin.',
      'Managed PostgreSQL/PostGIS databases and published spatial data through GeoServer.',
      'Customised MapStore front-ends and wrote project reports.',
    ],
  },
  {
    role: 'Graduate Assistant',
    org: 'Oda Bultum University, Department of GIS, Institute of Land Administration',
    period: 'November 2021 to December 2023',
    notes: [
      'Demonstrated in GIS and remote sensing laboratory classes.',
      'Prepared teaching materials and supported exams and lab sessions.',
    ],
  },
]
