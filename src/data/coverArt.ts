/**
 * Geometry for the decorative maze on the first and last slides.
 *
 * It lives here rather than inline in the two slide components because the
 * search trail has to route *around* the wall blocks - a trail that runs
 * through a wall looks like a bug, and it has been one. Keeping the walls and
 * the trail in one typed module lets the test suite assert the relationship
 * instead of trusting two hand-edited copies to stay in step.
 */

export type Vec = [number, number]

export type Rect = { x: number; y: number; w: number; h: number }

/** Wall blocks on the cover (viewBox 0 0 860 1000). */
export const COVER_WALLS: Rect[] = [
  { x: 200, y: 120, w: 40, h: 320 },
  { x: 120, y: 560, w: 360, h: 40 },
  { x: 560, y: 240, w: 40, h: 280 },
  { x: 360, y: 800, w: 320, h: 40 },
  { x: 680, y: 520, w: 40, h: 240 },
]

/** Wall blocks on the closing slide (viewBox 0 0 860 1000). */
export const END_WALLS: Rect[] = [
  { x: 120, y: 180, w: 40, h: 300 },
  { x: 300, y: 480, w: 360, h: 40 },
  { x: 620, y: 220, w: 40, h: 240 },
]

/** The search trail, as an orthogonal polyline from the player to the goal. */
export const COVER_TRAIL: Vec[] = [
  [100, 940],
  [100, 660],
  [640, 660],
  [640, 180],
  [720, 180],
  [720, 100],
]

export const END_TRAIL: Vec[] = [
  [100, 100],
  [100, 560],
  [460, 560],
  [460, 880],
  [780, 880],
  [780, 940],
]

/** Marker positions; each trail must begin and end on these. */
export const COVER_PLAYER: Vec = [100, 940]
export const COVER_GOAL: Vec = [720, 100]
export const END_START: Vec = [100, 100]
export const END_GOAL: Vec = [780, 940]

/** SVG path data for an orthogonal polyline. */
export function pathD(points: Vec[]): string {
  return points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ')
}

/** True when the axis-aligned segment a-b passes through the rectangle. */
export function segmentHitsRect(a: Vec, b: Vec, r: Rect, pad = 0): boolean {
  const x1 = r.x - pad
  const y1 = r.y - pad
  const x2 = r.x + r.w + pad
  const y2 = r.y + r.h + pad
  const steps = 512
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps
    const x = a[0] + (b[0] - a[0]) * t
    const y = a[1] + (b[1] - a[1]) * t
    if (x >= x1 && x <= x2 && y >= y1 && y <= y2) return true
  }
  return false
}

/**
 * True when any leg of the trail crosses a wall. The stroke is 7 units wide,
 * so the default padding is half of that: a line running exactly along a wall
 * edge would still be drawn over it.
 */
export function trailHitsWalls(points: Vec[], walls: Rect[], pad = 3.5): boolean {
  for (let i = 0; i < points.length - 1; i += 1) {
    for (const w of walls) {
      if (segmentHitsRect(points[i], points[i + 1], w, pad)) return true
    }
  }
  return false
}

/** True when a point lies inside any wall. */
export function pointInWalls(p: Vec, walls: Rect[]): boolean {
  return walls.some((w) => p[0] >= w.x && p[0] <= w.x + w.w && p[1] >= w.y && p[1] <= w.y + w.h)
}
