import { PH } from './placeholder'

export const research = {
  interests: [
    'GeoAI for agriculture',
    'Agricultural field boundary delineation',
    'Remote sensing and Earth observation',
    'Deep learning for image segmentation',
    'Model transferability across regions and farming systems',
  ],
  thesis: {
    title: 'Transferability of Pretrained Agricultural Field Boundary Segmentation Models to Smallholder Farming Systems',
    summary:
      'The thesis investigates how pretrained segmentation models transfer to Ethiopian smallholder landscapes, evaluates their zero-shot performance, and assesses what fine-tuning with locally curated reference data improves.',
    stage: PH('current thesis stage (for example data preparation, fine-tuning running, writing)'),
    supervisor: PH('supervisor name, if you want it shown'),
    projectSlug: 'field-boundary-ethiopia',
  },
  publications: [
    {
      citation:
        'Hajisheko, K.K., Suryabhagavan, K.V., Soumya, K. (2025). WebGIS-based decision support system for soil erosion risk assessment for Guder River catchment, Ethiopia. Geosystems and Geoenvironment, 4(2), 100387.',
      url: 'https://doi.org/10.1016/j.geogeo.2025.100387',
    },
  ] as { citation: string; url?: string }[],
  presentations: [] as { citation: string; url?: string }[],
  posters: [] as { citation: string; url?: string }[],
  outputs: [] as { citation: string; url?: string }[],
}
