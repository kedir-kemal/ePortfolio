import type { Project } from './types'

export const fieldBoundary: Project = {
  slug: 'field-boundary-ethiopia',
  title: 'Agricultural Field Boundary Segmentation in Ethiopian Smallholder Farming Systems',
  summary:
    'MSc thesis project on how pretrained field boundary segmentation models transfer to Ethiopian smallholder farmland, and what fine-tuning on local reference data changes.',
  status: 'In progress',
  tags: ['Remote sensing', 'Deep learning', 'GIS'],
  seed: 11,
  split: true,
  overview:
    'This project investigates how pretrained agricultural field boundary segmentation models transfer to Ethiopian smallholder landscapes. It evaluates zero-shot performance and assesses what fine-tuning with locally curated reference data improves.',
  problem:
    'Pretrained field boundary models are usually developed and tested on larger, more regular fields. Smallholder landscapes have small, irregular parcels, so it is not clear how well those models carry over.',
  objectives: [
    'Evaluate pretrained models zero-shot on Ethiopian smallholder landscapes.',
    'Compare model behaviour on high-resolution satellite imagery.',
    'Assess the quality of the available reference labels.',
    'Prepare a local reference dataset.',
    'Run fine-tuning experiments with the local data.',
    'Analyse performance across field sizes.',
  ],
  methodology: [
    'Zero-shot evaluation of pretrained segmentation models',
    'Comparison on high-resolution satellite imagery',
    'Reference label quality assessment',
    'Local dataset preparation',
    'Fine-tuning experiments',
    'Performance analysis by field size',
  ],
  technologies: ['Python', 'PyTorch', 'GIS', 'Remote sensing', 'Image segmentation', 'Deep learning', 'HPC'],
  dataSources: ['Sentinel-2 imagery', 'High-resolution satellite imagery', 'Locally curated field boundary reference data'],
  results: { status: 'Pending', note: 'Experiments are not finished. No results are reported yet.' },
}
