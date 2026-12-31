import { test } from 'node:test'
import assert from 'node:assert/strict'
import { rectangleIoU, rusleLoss } from '../src/lib/projectMath.ts'

test('identical rectangles have IoU of one', () => assert.equal(rectangleIoU(0,0,50).iou,1))
test('disjoint rectangles have IoU of zero', () => assert.equal(rectangleIoU(50,0,50).iou,0))
test('partial overlap uses intersection divided by union', () => {
  const result = rectangleIoU(25,0,50)
  assert.equal(result.intersection,1250)
  assert.equal(result.union,3750)
  assert.equal(result.iou,1/3)
})
test('concentric smaller prediction has correct area ratio', () => assert.equal(rectangleIoU(0,0,25).iou,0.25))
const sample = { R:'300',K:'0.03',LS:'2',C:'0.2',P:'0.8' }
test('RUSLE example and sensitivity', () => {
  assert.ok(Math.abs(rusleLoss(sample)-2.88)<1e-10)
  assert.ok(Math.abs(rusleLoss({...sample,R:'600'})-5.76)<1e-10)
  assert.equal(rusleLoss({...sample,C:'0'}),0)
})
test('invalid inputs do not produce a numerical result', () => {
  for (const C of ['','-1','abc','Infinity','1.1']) assert.equal(rusleLoss({...sample,C}),null)
})
