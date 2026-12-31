import type { Project } from './types'

export const fieldBoundary: Project = {
  slug: 'field-boundary-ethiopia',
  title: 'GeoAI for Smallholder Agricultural Field Mapping',
  summary: 'Evaluating pretrained Delineate Anything v2 on Ethiopian smallholder landscapes: preliminary held-out labelled-field recall of 67.1% before and 83.0% after local fine-tuning at the calibrated scale.',
  status: 'In progress',
  tags: ['GeoAI', 'Remote sensing', 'Deep learning'],
  seed: 11,
  visual: 'fields',
  thumbnail: { src: 'projects/field-results/held-out-recall.webp', alt: 'Preliminary held-out reference-field recall at IoU 0.50: original 5.8% and fine-tuned 35.7% at native scale; original 67.1% and fine-tuned 83.0% at calibrated scale.', kind: 'project-image', credit: 'Actual preliminary thesis results, redrawn from the Results and Discussion presentation draft for January 2027 (slide 4). Evaluation covers 926 labelled fields in 50 geographically held-out WorldView images; not overall mapping accuracy.' },
  demo: 'iou',
  overview: 'My current MSc thesis investigates whether a pretrained agricultural field-boundary delineation model can generalise to Ethiopian smallholder landscapes and whether fine-tuning with local reference data improves its performance.',
  problem: 'Small, irregular and fragmented agricultural parcels make automated delineation challenging. Models trained in other agricultural contexts may not generalise reliably to these landscapes.',
  objectives: [
    'Evaluate zero-shot Delineate Anything v2 performance on Ethiopian WorldView imagery.',
    'Assess sensitivity to input image scale and field size.',
    'Assess whether fine-tuning improves performance on geographically held-out districts.',
  ],
  methodology: [
    'Prepare and align 190 WorldView RGB images and reference polygons across nine Ethiopian districts: 114 training images, 26 validation images and 50 geographically held-out test images.',
    'Compare zero-shot inference at multiple nominal effective pixel spacings and select the operating scale using training and validation data only.',
    'Fine-tune the pretrained model using local labels and geographically separated training and validation areas.',
    'Evaluate object-level matching with intersection over union (IoU), taking incomplete reference coverage into account.',
  ],
  technologies: ['Python', 'PyTorch', 'GDAL', 'Rasterio', 'GeoPandas', 'GIS', 'HPC'],
  dataSources: ['High-resolution WorldView RGB satellite imagery', 'Locally curated Ethiopian field-boundary reference polygons'],
  results: {
    status: 'Preliminary',
    note: 'These figures are taken from the current thesis results-and-discussion draft prepared for January 2027. The main test contains 50 WorldView images, 926 eligible labelled fields and three geographically held-out woredas. Recall is measured at IoU ≥ 0.50.',
    highlights: [
      'Input scale: validation-chip recall increased from 0.5% at the native 0.536 m spacing to 51.4% at the selected nominal 1.43 m spacing. This chip-level scale sweep is separate from the held-out pipeline test.',
      'Held-out test: scale calibration increased the original-model recall from 5.8% at native scale to 67.1% at 1.43 m. Local fine-tuning raised recall further to 83.0% at the same scale (+15.9 percentage points; preliminary paired source-image bootstrap 95% CI: +10.7 to +23.3 percentage points).',
      'Recall gains varied by field size and district. For fields below 0.10 ha, recall increased from 18.2% to 77.3% (n = 22), while recall for fields of at least 1 ha fell from 67.6% to 57.4% (n = 68). Kobo showed the largest gain among the three held-out districts.',
    ],
    limitations: [
      'Incomplete reference coverage means recall measures recovery of eligible labelled fields, not complete detection or overall accuracy. Unlabelled predictions cannot automatically be treated as false positives.',
      'Evidence is limited to the selected held-out woredas; transferability to other geographic regions and imagery is not established by this test.',
      'These results remain preliminary and subject to verification and thesis review.',
    ],
  },
  figures: [
    { src: 'projects/field-results/scale-sensitivity.webp', caption: 'Original thesis figure: chip-level zero-shot scale sensitivity (training n = 1,329; validation n = 479). The selected nominal spacing was 1.43 m, chosen without using the held-out test. Source: January 2027 results presentation draft, slide 3.' },
    { src: 'projects/field-results/field-size-recall.webp', caption: 'Reference-conditioned recall by field area at nominal 1.43 m, shown with the number of scored reference fields in each class. Redrawn from the preliminary thesis presentation draft, slide 5; n = 926.' },
    { src: 'projects/field-results/woreda-recall.webp', caption: 'Reference-conditioned recall by geographically held-out woreda at nominal 1.43 m. Redrawn from the preliminary thesis presentation draft, slide 5; n = 926.' },
  ],
}
