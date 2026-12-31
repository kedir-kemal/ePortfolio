# AgroWatch · Crop Season Explorer

[Live dashboard](https://kedir-kemal.github.io/ePortfolio/agrowatch/)

A descriptive reanalysis of published Sentinel-2 NDVI parcel statistics for ten crop groups in Sweden (2020–2023). See the live dashboard for full methodology, data attribution, quantitative outcomes and limitations.

To reproduce the deployed analysis, from this directory run:

```bash
python -m pip install -r requirements.txt
python fetch_data.py
python analysis.py --output data.json
python -m http.server 8000
```

Open http://localhost:8000. Raw input CSVs are retrieved from the pinned source commit and verified using SHA-256 checksums. The already-generated data.json allows the dashboard to run without Python.

Source: Elhasan & Mofleh (2025), [Automatic Identification of Crop Types from Satellite Images](https://www.diva-portal.org/smash/get/diva2%3A1980872/FULLTEXT01.pdf). [Dataset](https://github.com/abodi99/Crop-type-classification/tree/81679eed378f59588dece13c9e9e841be8d0c5c1). See DATA_LICENSE.txt. This independent project does not claim original satellite processing, nationally representative estimates or a causal diagnosis of crop stress.
