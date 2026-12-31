# Münster Urban Accessibility Atlas

An exploratory GIS portfolio project by Kedir Kemal Hajisheko. It compares modelled pedestrian-network proximity to straight-line distance for food shops (supermarket/convenience), pharmacies and mapped bus-stop points. It is not an official accessibility assessment, a population measure, live routing, or a claim that the author personally surveyed the city.

**Live atlas:** https://kedir-kemal.github.io/ePortfolio/munster-atlas/

## Data and scope

The OpenStreetMap PBF was downloaded on 31 December 2026 from the [BBBike Münster extract](https://download.bbbike.org/osm/bbbike/Muenster/). Its PBF header reports 2026-12-26T00:00:00Z, generator BBBike and bounds (7.35, 51.78, 7.87, 52.18). Source URL: https://download.bbbike.org/osm/bbbike/Muenster/Muenster.osm.pbf. Source SHA-256: a3e8770e965a6cccde3f419a82927d8bab51fc8ffd9b580d053ef98970014ad5. The URL changes as extracts are updated; the released filtered network snapshot is sufficient to reproduce the exact analysis without retrieving a later PBF. OSM and derived datasets are licensed under ODbL 1.0; see DATA_LICENSE.txt. All source IDs and geometry in the graph derive from OpenStreetMap.

- Local metric equirectangular approximation, centered at 51.9607°N, 7.6261°E.
- Rectangular 8 × 7 km analytical window; 2.5 km buffer in x/y for network and destinations; not municipal boundary.
- 896 regular 250 m grid centers, 835 retained within 100 m of an included graph vertex; 61 excluded, including locations with no nearby included node. Every retained center counts equally. Unreachable retained centers count as outside budget; medians exclude unreachable distances.
- 110,881 included OSM graph nodes, 243,602 directed edges inside the buffered domain.
- 126 mapped food-shopping objects, 67 pharmacies and 977 bus-stop nodes snapped within 100 m in the buffer. Distinct OSM objects are not necessarily unique physical businesses or stations; relation-only objects excluded.
- Graph edges use shared OSM node IDs, selected highway types, public/foot/access restrictions, exclusions for explicitly restricted barriers, indoor/area/motorroad ways and conservatively filtered cycleways and major roads with explicitly absent/separate sidewalks. Explicit oneway:foot tags respected. Coordinates quantised to 1 mm in the released graph, lengths recomputed from endpoints. The network is an approximation, not a fully validated pedestrian or wheelchair-routing graph.
- Destination nodes or mapped way bounding-box centers snap to nearest included node, as do origins; both straight connectors count toward the total. Multi-source Dijkstra on the reversed graph finds nearest valid destination per class. Straight-line distances use the same snap-eligible destination set. All three = maximum of the three independent nearest distances (not a chained trip). Speed is constant (default 4.8 km/h). Distance precision in dashboard data is 0.1 m.

At 15 minutes (1,200 m), 564 of 835 eligible grid centers (67.5%) have modelled access to each of the three service categories by the network, compared with 736 (88.1%) by straight-line distance, a 20.6 percentage-point gap. Food shops 79.8% vs 93.8%; pharmacies 68.0% vs 88.4%; bus stops 95.8% vs 100.0%.

Limitations: snap connectors may cross physical barriers; paths and amenities can be incomplete or out of date; access tags are not validated; POI building centers are not doors; stairs, road crossings, signals, gradients, temporary closures, operating hours and transit service frequencies are not modelled. No demographic or population data. Some graph components have no accessible service; longer-distance values may be affected by extract boundaries. These outputs are exploratory spatial screening estimates, not navigation directions or causal claims.

## Reproduce

Python 3.11+ environment, with NumPy, SciPy, Matplotlib and optional osmium (required only for creating a graph from PBF).

```bash
python -m pip install -r requirements.txt
python analysis.py --network data/network.npz --out web --figure figures/munster-accessibility.jpg
python -m unittest discover -s tests -v
cd web
python -m http.server 8000
```

Open http://localhost:8000. The portable archive includes a web copy of the exact network snapshot and code/README/license. The GitHub Pages directory includes the same network and scripts; when reproducing from that directory, use `python analysis.py --network network.npz --out . --figure munster-accessibility.jpg`. To regenerate the entire graph, supply the matching PBF with `--pbf data/munster.osm.pbf`. Later source downloads may differ. The exact source PBF itself is not bundled because of its size; the exact **derived network** is included. 

`data.json` contains metadata, ordered cells `[id,x_m,y_m,eligible,snap_m,latitude,longitude,network_m[food,pharmacy,bus,all],straight_m[food,pharmacy,bus,all]]`, and eligible study-area POI coordinates `[category_index,x_m,y_m]`. A null network value indicates no finite route or excluded origin (refer to eligible). CSV export includes chosen budget and coverage indicators. The compressed network snapshot stores integer millimetre XY, OSM node IDs, directed edge endpoint indices, destination categories/IDs/types/XY and JSON metadata. The graph and computed grid are derived OSM databases, distributed under ODbL, and the source code is provided for inspection and reproduction. No additional code license is asserted.
