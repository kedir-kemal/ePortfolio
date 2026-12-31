export function rectangleIoU(dx: number, dy: number, scale: number) {
  // Both shapes are axis-aligned squares in a synthetic 100 x 100 coordinate space.
  const a = { x: 25, y: 25, size: 50 }
  const b = { x: 50 + dx - scale / 2, y: 50 + dy - scale / 2, size: scale }
  const overlapWidth = Math.max(0, Math.min(a.x + a.size, b.x + b.size) - Math.max(a.x, b.x))
  const overlapHeight = Math.max(0, Math.min(a.y + a.size, b.y + b.size) - Math.max(a.y, b.y))
  const intersection = overlapWidth * overlapHeight
  const union = a.size ** 2 + b.size ** 2 - intersection
  return { a, b, intersection, union, iou: intersection / union }
}


export const factors = [
  { key: 'R', label: 'Rainfall erosivity (R)', initial: 300, max: 10000, step: 10 },
  { key: 'K', label: 'Soil erodibility (K)', initial: 0.03, max: 1, step: 0.001 },
  { key: 'LS', label: 'Slope length and steepness (LS)', initial: 2, max: 100, step: 0.1 },
  { key: 'C', label: 'Cover-management factor (C)', initial: 0.2, max: 1, step: 0.01 },
  { key: 'P', label: 'Support-practice factor (P)', initial: 0.8, max: 1, step: 0.01 },
]

export function rusleLoss(values: Record<string, string>): number | null {
  const valid = factors.every(f => {
    const value = values[f.key]
    return typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= f.max
  })
  return valid ? factors.reduce((a, f) => a * Number(values[f.key]), 1) : null
}
