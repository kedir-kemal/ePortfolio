import type { Project } from './types'

export const fieldBoundary: Project = {
  slug: 'field-boundary-ethiopia',
  title: 'GeoAI for Smallholder Agricultural Field Mapping',
  summary: 'Testing the transferability of Delineate Anything v2 on Ethiopian smallholder landscapes using high-resolution WorldView imagery.',
  status: 'In progress',
  tags: ['GeoAI', 'Remote sensing', 'Deep learning'],
  seed: 11,
  visual: 'fields',
  thumbnail: { src: 'projects/field-boundary.webp', alt: 'Illustrative satellite-style view of fragmented agricultural parcels with boundary overlays', kind: 'ai-illustration', credit: 'AI-generated illustration of field delineation; not actual WorldView data or model output.' },
  demo: 'iou',
  overview: 'My current MSc thesis investigates whether a pretrained agricultural field-boundary delineation model can generalise to Ethiopian smallholder landscapes and whether fine-tuning with local reference data improves its performance.',
  problem: 'Small, irregular and fragmented agricultural parcels make automated delineation challenging. Models trained in other agricultural contexts may not generalise reliably to these landscapes.',
  objectives: [
    'Evaluate zero-shot Delineate Anything v2 performance on Ethiopian WorldView imagery.',
    'Assess sensitivity to input image scale and field size.',
    'Assess whether fine-tuning improves performance on geographically held-out districts.',
  ],
  methodology: [
    'Prepare and align satellite imagery and field-boundary reference polygons.',
    'Compare zero-shot inference at multiple input scales.',
    'Fine-tune the pretrained model using local labels and geographically separated training and validation areas.',
    'Evaluate object-level matching with intersection over union (IoU), taking incomplete reference coverage into account.',
  ],
  technologies: ['Python', 'PyTorch', 'GDAL', 'Rasterio', 'GeoPandas', 'GIS', 'HPC'],
  dataSources: ['High-resolution WorldView RGB satellite imagery', 'Locally curated Ethiopian field-boundary reference polygons'],
  results: { status: 'Pending', note: 'Research is ongoing. The evaluation and findings will be shared after review.' },
}
