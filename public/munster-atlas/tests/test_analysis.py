import json, unittest, math
from pathlib import Path
import numpy as np
from scipy.spatial import cKDTree
from analysis import network_distances,walkable,blocked_node,CATEGORIES
ROOT=Path(__file__).resolve().parents[1]
class Algorithms(unittest.TestCase):
 def test_directed_graph_and_connector(self):
  p=np.array([[0.,0.],[10.,0.],[20.,0.]])
  edges=np.array([[0,1],[1,2]])
  w=np.array([10.,10.])
  distances,valid=network_distances(p,edges,w,np.array([[20.,2.]]),cKDTree(p))
  self.assertTrue(valid[0]);np.testing.assert_allclose(distances,[22,12,2])
  distances,_=network_distances(p,edges,w,np.array([[0.,0.]]),cKDTree(p))
  self.assertEqual(distances[0],0);self.assertTrue(np.isinf(distances[1:]).all())
 def test_destination_snap(self):
  p=np.array([[0.,0.],[10.,0.]])
  d,v=network_distances(p,np.array([[0,1]]),np.array([10.]),np.array([[500.,500.]]),cKDTree(p))
  self.assertFalse(v[0]);self.assertTrue(np.isinf(d).all())
 def test_access_rules(self):
  self.assertTrue(walkable({'highway':'footway'}))
  self.assertFalse(walkable({'highway':'footway','access':'private'}))
  self.assertTrue(walkable({'highway':'footway','access':'private','foot':'yes'}))
  self.assertFalse(walkable({'highway':'cycleway'}))
  self.assertTrue(walkable({'highway':'cycleway','foot':'designated'}))
  self.assertTrue(blocked_node({'barrier':'wall'}))
  self.assertFalse(blocked_node({'barrier':'bollard'}))
class ReleasedResults(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  path=ROOT/'web/data.json' if (ROOT/'web/data.json').exists() else ROOT/'data.json'
  cls.data=json.loads(path.read_text())
 def test_counts(self):
  m=self.data['meta']; cells=self.data['cells']; eligible=[c for c in cells if c[3]]
  self.assertEqual(len(cells),896);self.assertEqual(len(eligible),835);self.assertEqual(len(cells)-len(eligible),61)
  self.assertEqual(m['graph_nodes'],110881);self.assertEqual(m['directed_edges'],243602)
  self.assertEqual(m['osm_timestamp'],'2026-12-26T00:00:00Z')
  for i,key in enumerate(CATEGORIES+['all']):
   n=sum(c[7][i] is not None and c[7][i]<=1200 for c in eligible)
   s=sum(c[8][i] is not None and c[8][i]<=1200 for c in eligible)
   self.assertEqual(n,m['statistics'][key]['network_within'])
   self.assertEqual(s,m['statistics'][key]['straight_within'])
   self.assertLessEqual(n,s)
 def test_distance_consistency(self):
  for c in self.data['cells']:
   if not c[3]:
    self.assertTrue(all(v is None for v in c[7]+c[8]));continue
   self.assertTrue(c[4]<=100.0)
   for r,s in zip(c[7],c[8]):
    self.assertIsNotNone(s);self.assertGreaterEqual(s,0)
    if r is not None:self.assertGreaterEqual(r+1e-8,s)
   if all(v is not None for v in c[7][:3]):self.assertEqual(c[7][3],max(c[7][:3]))
   else:self.assertIsNone(c[7][3])
   self.assertEqual(c[8][3],max(c[8][:3]))
 def test_default_result(self):
  m=self.data['meta']['statistics']['all']
  self.assertEqual(m['network_within'],564);self.assertEqual(m['straight_within'],736)
if __name__=='__main__':unittest.main()
