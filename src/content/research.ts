export const research = {
  interests: [
    'GeoAI for agriculture',
    'Agricultural field boundary delineation',
    'Remote sensing and Earth observation',
    'Deep learning for image segmentation',
    'Model transferability across regions and farming systems',
  ],
  thesis: {
    title: 'Transferability of Pre-trained Agricultural Field Boundary Delineation Models to Smallholder Farming Systems',
    summary:
      'The thesis investigates the transferability of Delineate Anything v2 to Ethiopian smallholder landscapes using WorldView imagery, examining zero-shot performance, input-scale sensitivity and fine-tuning with local reference labels.',
    stage: 'Analysing experimental results and writing the thesis',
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
