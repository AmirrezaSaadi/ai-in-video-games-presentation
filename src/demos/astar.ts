/* =====================================================================
   A* search over a uniform-cost grid, with a full step trace so the UI can
   animate the search honestly (no fake "looks intelligent" playback).

   f(n) = g(n) + h(n)
     g(n) - exact cost of the cheapest known path from start to n
     h(n) - heuristic estimate of the remaining cost from n to the goal
     f(n) - estimated total cost of a path through n
   ===================================================================== */

export type Pt = { x: number; y: number }

export type AStarTrace = {
  /** True when a path from start to goal was found. */
  found: boolean
  /** Cell indices (y * cols + x) in the order they were taken off the open set. */
  closed: number[]
  /** Step at which each cell was first added to the open set, or -1. */
  discoveredAt: Int32Array
  /** g(n): best known cost from the start to each cell. */
  g: Float64Array
  /** h(n): heuristic estimate from each cell to the goal. */
  h: Float64Array
  /** parent cell index for path reconstruction, -1 for none. */
  parent: Int32Array
  /** Final path as cell indices, start -> goal inclusive (empty if unsolved). */
  path: number[]
  /** Grid geometry the trace was computed against. */
  cols: number
  rows: number
  diagonal: boolean
  /** Number of cells removed from the open set before termination. */
  expanded: number
  /** Length of the found path in cells (0 when unsolved). */
  pathLength: number
}

export type Grid = {
  cols: number
  rows: number
  /** 1 = blocked, 0 = walkable. Indexed y * cols + x. */
  walls: Uint8Array
}

/** Min-heap keyed on f, with a tie-break on h so the search prefers nodes nearer the goal. */
class MinHeap {
  private f: number[] = []
  private h: number[] = []
  private v: number[] = []

  get size(): number {
    return this.v.length
  }

  push(value: number, f: number, h: number): void {
    this.v.push(value)
    this.f.push(f)
    this.h.push(h)
    let i = this.v.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.less(i, p)) {
        this.swap(i, p)
        i = p
      } else break
    }
  }

  pop(): number {
    const top = this.v[0]
    const last = this.v.length - 1
    this.swap(0, last)
    this.v.pop()
    this.f.pop()
    this.h.pop()
    let i = 0
    const n = this.v.length
    for (;;) {
      const l = 2 * i + 1
      const r = l + 1
      let m = i
      if (l < n && this.less(l, m)) m = l
      if (r < n && this.less(r, m)) m = r
      if (m === i) break
      this.swap(i, m)
      i = m
    }
    return top
  }

  private less(a: number, b: number): boolean {
    if (this.f[a] !== this.f[b]) return this.f[a] < this.f[b]
    return this.h[a] < this.h[b]
  }

  private swap(a: number, b: number): void {
    ;[this.v[a], this.v[b]] = [this.v[b], this.v[a]]
    ;[this.f[a], this.f[b]] = [this.f[b], this.f[a]]
    ;[this.h[a], this.h[b]] = [this.h[b], this.h[a]]
  }
}

export function idx(x: number, y: number, cols: number): number {
  return y * cols + x
}

export function toXY(i: number, cols: number): Pt {
  return { x: i % cols, y: Math.floor(i / cols) }
}

const D4 = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const

const D8 = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
] as const

/**
 * Heuristic. Manhattan distance when only orthogonal moves are allowed,
 * octile distance when diagonal moves are allowed. Both are admissible:
 * they never overestimate the true remaining cost.
 */
export function heuristic(a: Pt, b: Pt, diagonal: boolean): number {
  const dx = Math.abs(a.x - b.x)
  const dy = Math.abs(a.y - b.y)
  if (!diagonal) return dx + dy
  const d = Math.SQRT2
  return dx > dy ? d * dy + (dx - dy) : d * dx + (dy - dx)
}

/** Convenience wrapper kept next to the heuristic so the two stay consistent. */
export function heuristicAt(cell: number, goal: Pt, cols: number, diagonal: boolean): number {
  return heuristic(toXY(cell, cols), goal, diagonal)
}

export type AStarOptions = {
  grid: Grid
  start: Pt
  goal: Pt
  diagonal?: boolean
  /** Hard cap on expansions, so a pathological grid cannot freeze the UI. */
  maxExpansions?: number
}

/**
 * Runs A* to completion and returns the full trace.
 * The open set is a priority queue keyed on f(n); the closed set is recorded
 * in pop order so the demonstration can replay exactly what the algorithm did.
 */
export function aStar({ grid, start, goal, diagonal = false, maxExpansions = 20000 }: AStarOptions): AStarTrace {
  const { cols, rows, walls } = grid
  const n = cols * rows
  const g = new Float64Array(n).fill(Infinity)
  const h = new Float64Array(n)
  const parent = new Int32Array(n).fill(-1)
  const discoveredAt = new Int32Array(n).fill(-1)
  const closedFlag = new Uint8Array(n)
  const closed: number[] = []

  const startI = idx(start.x, start.y, cols)
  const goalI = idx(goal.x, goal.y, cols)

  if (walls[startI] || walls[goalI]) {
    return { found: false, closed, discoveredAt, g, h, parent, path: [], cols, rows, diagonal, expanded: 0, pathLength: 0 }
  }

  const dirs = diagonal ? D8 : D4
  const heap = new MinHeap()

  h[startI] = heuristic(start, goal, diagonal)
  g[startI] = 0
  discoveredAt[startI] = 0
  heap.push(startI, h[startI], h[startI])

  let step = 0
  let found = false

  while (heap.size > 0 && closed.length < maxExpansions) {
    const current = heap.pop()
    if (closedFlag[current]) continue
    closedFlag[current] = 1
    closed.push(current)
    step += 1

    if (current === goalI) {
      found = true
      break
    }

    const cx = current % cols
    const cy = (current / cols) | 0

    for (const [dx, dy] of dirs) {
      const nx = cx + dx
      const ny = cy + dy
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue
      const ni = idx(nx, ny, cols)
      if (walls[ni]) continue
      // no corner cutting on diagonals
      if (dx !== 0 && dy !== 0 && (walls[idx(cx + dx, cy, cols)] || walls[idx(cx, cy + dy, cols)])) continue

      const stepCost = dx !== 0 && dy !== 0 ? Math.SQRT2 : 1
      const tentative = g[current] + stepCost
      if (tentative < g[ni]) {
        g[ni] = tentative
        parent[ni] = current
        h[ni] = heuristic({ x: nx, y: ny }, goal, diagonal)
        if (discoveredAt[ni] === -1) discoveredAt[ni] = step
        heap.push(ni, tentative + h[ni], h[ni])
      }
    }
  }

  const path: number[] = []
  if (found) {
    let c = goalI
    while (c !== -1) {
      path.push(c)
      if (c === startI) break
      c = parent[c]
    }
    path.reverse()
  }

  return {
    found,
    closed,
    discoveredAt,
    g,
    h,
    parent,
    path,
    cols,
    rows,
    diagonal,
    expanded: closed.length,
    pathLength: path.length,
  }
}

/** Cost of a path in grid units, using the same step costs as the search. */
export function pathCost(trace: AStarTrace): number {
  if (trace.path.length < 2) return 0
  let total = 0
  for (let i = 1; i < trace.path.length; i += 1) {
    const a = toXY(trace.path[i - 1], trace.cols)
    const b = toXY(trace.path[i], trace.cols)
    total += a.x !== b.x && a.y !== b.y ? Math.SQRT2 : 1
  }
  return total
}
