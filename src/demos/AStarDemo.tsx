// oxlint-disable react/refs -- the animation cursor, open set and frontier live in a ref and are
// read during render on purpose: the same requestAnimationFrame loop that mutates them schedules
// the re-render that displays them, so the values can never be stale.
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { aStar, pathCost, toXY, type AStarTrace, type Grid, type Pt } from './astar'
import { pointerToCanvas, useCanvas } from './useCanvas'
import { usePrintMode } from '../presentation/printMode'

const COLS = 40
const ROWS = 22

/** Cell size and grid origin that centre the board inside the canvas box. */
function geometry(w: number, h: number) {
  const cell = Math.min((w - 12) / COLS, (h - 12) / ROWS)
  return { cell, ox: Math.round((w - cell * COLS) / 2), oy: Math.round((h - cell * ROWS) / 2) }
}

const ORTHO: number[][] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
]

const DIAGONAL: number[][] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
]

const COL = {
  bed: '#05080e',
  grid: 'rgba(160,190,235,0.055)',
  wall: '#1d2739',
  wallTop: '#33425c',
  closed: 'rgba(76,201,240,0.11)',
  frontier: 'rgba(245,178,62,0.26)',
  frontierEdge: 'rgba(245,178,62,0.55)',
  path: '#4cc9f0',
  start: '#34d399',
  goal: '#e879f9',
  current: '#ffffff',
}

type Preset = 'open' | 'rooms' | 'corridor'

function buildPreset(name: Preset): Uint8Array {
  const walls = new Uint8Array(COLS * ROWS)
  const set = (x: number, y: number) => {
    if (x >= 0 && y >= 0 && x < COLS && y < ROWS) walls[y * COLS + x] = 1
  }
  const rect = (x0: number, y0: number, x1: number, y1: number) => {
    for (let y = y0; y <= y1; y += 1) for (let x = x0; x <= x1; x += 1) set(x, y)
  }

  if (name === 'rooms') {
    rect(6, 3, 6, 9)
    rect(6, 3, 13, 3)
    rect(18, 6, 30, 6)
    rect(30, 6, 30, 15)
    rect(9, 13, 22, 13)
    rect(9, 13, 9, 19)
    rect(26, 16, 34, 16)
    rect(26, 16, 26, 19)
    rect(2, 13, 2, 16)
  }

  if (name === 'corridor') {
    for (let x = 4; x < COLS - 4; x += 5) {
      const gap = 4 + ((x * 7) % (ROWS - 8))
      for (let y = 1; y < ROWS - 1; y += 1) {
        if (Math.abs(y - gap) > 1) set(x, y)
      }
    }
  }

  return walls
}

const DEFAULT_START: Pt = { x: 3, y: 18 }
const DEFAULT_GOAL: Pt = { x: 36, y: 3 }

/**
 * A preset with the two endpoint cells guaranteed to be walkable - otherwise a
 * generated wall could seal the start before the user ever touches the grid.
 */
function presetWalls(name: Preset, start: Pt, goal: Pt): Uint8Array {
  const walls = buildPreset(name)
  walls[start.y * COLS + start.x] = 0
  walls[goal.y * COLS + goal.x] = 0
  return walls
}

export default function AStarDemo() {
  const print = usePrintMode()
  const [preset, setPreset] = useState<Preset>('rooms')
  const [walls, setWalls] = useState<Uint8Array>(() => presetWalls('rooms', DEFAULT_START, DEFAULT_GOAL))
  const [start, setStart] = useState<Pt>(DEFAULT_START)
  const [goal, setGoal] = useState<Pt>(DEFAULT_GOAL)
  const [diagonal, setDiagonal] = useState(false)
  const [speed, setSpeed] = useState(4)
  const [running, setRunning] = useState(false)
  const [trace, setTrace] = useState<AStarTrace | null>(null)
  const [, bump] = useReducer((n: number) => n + 1, 0)

  const anim = useRef({ cursor: 0, closed: new Set<number>(), frontier: new Set<number>(), current: -1 })
  const dragMode = useRef<'paint' | 'erase' | 'start' | 'goal' | null>(null)

  const grid: Grid = useMemo(() => ({ cols: COLS, rows: ROWS, walls }), [walls])

  const resetRun = useCallback(() => {
    setRunning(false)
    setTrace(null)
    anim.current = { cursor: 0, closed: new Set<number>(), frontier: new Set<number>(), current: -1 }
    bump()
  }, [])
  const applyPreset = (name: Preset) => {
    setPreset(name)
    setWalls(presetWalls(name, start, goal))
    resetRun()
  }

  /**
   * Advances the visualisation by one pop from the open set: the node becomes
   * closed, and any neighbour first discovered at this step enters the
   * frontier. Mirrors exactly what aStar() did when it ran.
   */
  const advanceOne = (tr: AStarTrace) => {
    const a = anim.current
    const node = tr.closed[a.cursor]
    a.closed.add(node)
    a.frontier.delete(node)
    a.current = node
    const cx = node % COLS
    const cy = (node / COLS) | 0
    for (const [dx, dy] of tr.diagonal ? DIAGONAL : ORTHO) {
      const nx = cx + dx
      const ny = cy + dy
      if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) continue
      const nb = ny * COLS + nx
      if (tr.discoveredAt[nb] === a.cursor + 1) a.frontier.add(nb)
    }
    a.cursor += 1
  }

  const resetAnim = () => {
    anim.current = { cursor: 0, closed: new Set<number>(), frontier: new Set<number>(), current: -1 }
  }

  /* --------------------------------------------------------- simulation */
  useEffect(() => {
    if (!running) return
    let raf = 0
    const loop = () => {
      const tr = trace
      if (!tr) {
        setRunning(false)
        return
      }
      for (let i = 0; i < speed; i += 1) {
        if (anim.current.cursor >= tr.closed.length) {
          setRunning(false)
          bump()
          return
        }
        advanceOne(tr)
      }
      bump()
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [running, speed, trace])

  const beginRun = () => {
    if (trace && anim.current.cursor < trace.closed.length) {
      setRunning(true)
      return
    }
    const fresh = aStar({ grid, start, goal, diagonal })
    resetAnim()
    setTrace(fresh)
    setRunning(fresh.closed.length > 0)
  }

  const stepOnce = () => {
    let tr = trace
    if (!tr) {
      tr = aStar({ grid, start, goal, diagonal })
      resetAnim()
      setTrace(tr)
    }
    if (anim.current.cursor >= tr.closed.length) return
    advanceOne(tr)
    bump()
  }

  /* ------------------------------------------------------------- canvas */
  const { ref: canvasRef } = useCanvas((ctx, w, h) => {
    const { cell, ox, oy } = geometry(w, h)
    const gridW = cell * COLS
    const gridH = cell * ROWS
    const a = anim.current
    const tr = trace

    ctx.fillStyle = COL.bed
    ctx.fillRect(0, 0, w, h)

    // bed grid
    ctx.strokeStyle = COL.grid
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let x = 0; x <= COLS; x += 1) {
      ctx.moveTo(ox + x * cell + 0.5, oy)
      ctx.lineTo(ox + x * cell + 0.5, oy + gridH)
    }
    for (let y = 0; y <= ROWS; y += 1) {
      ctx.moveTo(ox, oy + y * cell + 0.5)
      ctx.lineTo(ox + gridW, oy + y * cell + 0.5)
    }
    ctx.stroke()

    // closed set
    if (tr) {
      ctx.fillStyle = COL.closed
      for (const c of a.closed) {
        const x = c % COLS
        const y = (c / COLS) | 0
        if (c === tr.path[0] || c === tr.path[tr.path.length - 1]) continue
        ctx.fillRect(ox + x * cell, oy + y * cell, cell, cell)
      }
    }

    // frontier / open set
    if (tr) {
      ctx.fillStyle = COL.frontier
      ctx.strokeStyle = COL.frontierEdge
      ctx.lineWidth = 1
      for (const c of a.frontier) {
        const x = c % COLS
        const y = (c / COLS) | 0
        ctx.fillRect(ox + x * cell + 1, oy + y * cell + 1, cell - 2, cell - 2)
      }
    }

    // walls
    for (let i = 0; i < walls.length; i += 1) {
      if (!walls[i]) continue
      const x = i % COLS
      const y = (i / COLS) | 0
      ctx.fillStyle = COL.wall
      ctx.fillRect(ox + x * cell, oy + y * cell, cell, cell)
      ctx.fillStyle = COL.wallTop
      ctx.fillRect(ox + x * cell, oy + y * cell, cell, 2)
    }

    // final path
    const finished = tr ? a.cursor >= tr.closed.length : false
    if (tr && finished && tr.path.length > 1) {
      ctx.strokeStyle = 'rgba(76,201,240,0.35)'
      ctx.lineWidth = cell * 0.62
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.beginPath()
      tr.path.forEach((c, i) => {
        const p = toXY(c, COLS)
        const px = ox + p.x * cell + cell / 2
        const py = oy + p.y * cell + cell / 2
        if (i === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      })
      ctx.stroke()

      ctx.strokeStyle = COL.path
      ctx.lineWidth = Math.max(2, cell * 0.22)
      ctx.stroke()
    }

    // current node
    if (tr && a.current >= 0 && !finished) {
      const x = a.current % COLS
      const y = (a.current / COLS) | 0
      ctx.strokeStyle = COL.current
      ctx.lineWidth = 2
      ctx.strokeRect(ox + x * cell + 1, oy + y * cell + 1, cell - 2, cell - 2)
    }

    // start marker
    ctx.strokeStyle = COL.start
    ctx.lineWidth = 2
    const sx = ox + start.x * cell
    const sy = oy + start.y * cell
    ctx.strokeRect(sx + 2, sy + 2, cell - 4, cell - 4)
    ctx.fillStyle = COL.start
    ctx.fillRect(sx + cell / 2 - 3, sy + cell / 2 - 3, 6, 6)

    // goal marker (concentric target)
    const gx = ox + goal.x * cell + cell / 2
    const gy = oy + goal.y * cell + cell / 2
    ctx.strokeStyle = COL.goal
    ctx.lineWidth = 2
    for (const r of [cell * 0.42, cell * 0.28, cell * 0.13]) {
      ctx.beginPath()
      ctx.arc(gx, gy, r, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.fillStyle = COL.goal
    ctx.beginPath()
    ctx.arc(gx, gy, 2.6, 0, Math.PI * 2)
    ctx.fill()
  })

  /* -------------------------------------------------------- interaction */
  const cellAt = (e: ReactPointerEvent<HTMLCanvasElement>): Pt | null => {
    const canvas = canvasRef.current
    const p = pointerToCanvas(e, canvas)
    if (!p || !canvas) return null
    const { cell, ox, oy } = geometry(canvas.clientWidth, canvas.clientHeight)
    const x = Math.floor((p.x - ox) / cell)
    const y = Math.floor((p.y - oy) / cell)
    if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return null
    return { x, y }
  }

  const paintAt = (p: Pt) => {
    if (p.x === start.x && p.y === start.y) return
    if (p.x === goal.x && p.y === goal.y) return
    const i = p.y * COLS + p.x
    const next = walls.slice()
    next[i] = dragMode.current === 'erase' ? 0 : 1
    if (next[i] === walls[i]) return
    setWalls(next)
    setTrace(null)
    anim.current = { cursor: 0, closed: new Set<number>(), frontier: new Set<number>(), current: -1 }
    setRunning(false)
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const p = cellAt(e)
    if (!p) return
    e.currentTarget.setPointerCapture(e.pointerId)
    if (p.x === start.x && p.y === start.y) dragMode.current = 'start'
    else if (p.x === goal.x && p.y === goal.y) dragMode.current = 'goal'
    else dragMode.current = walls[p.y * COLS + p.x] ? 'erase' : 'paint'
    if (dragMode.current === 'paint' || dragMode.current === 'erase') paintAt(p)
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const mode = dragMode.current
    if (!mode) return
    const p = cellAt(e)
    if (!p) return
    if (mode === 'start') {
      if (walls[p.y * COLS + p.x] || (p.x === goal.x && p.y === goal.y)) return
      setStart(p)
      resetRun()
    } else if (mode === 'goal') {
      if (walls[p.y * COLS + p.x] || (p.x === start.x && p.y === start.y)) return
      setGoal(p)
      resetRun()
    } else {
      paintAt(p)
    }
  }

  const endDrag = () => {
    dragMode.current = null
  }

  /* ---------------------------------------------------------- readouts */
  const a = anim.current
  const finished = trace ? a.cursor >= trace.closed.length : false
  const solved = finished && trace ? trace.found : false
  const cur = trace && a.current >= 0 ? a.current : null
  const status = !trace ? 'Ready' : finished ? (trace.found ? 'Path found' : 'No path exists') : running ? 'Searching' : 'Paused'

  if (print) return <AStarPoster />

  return (
    <div className="demo" data-nav-ignore="true">
      <div className="demo-head">
        <span className="demo-title">A* pathfinding &middot; live search</span>
        <span className="t-mono" style={{ fontSize: 12, color: 'var(--fg-faint)' }}>
          {COLS} &times; {ROWS} grid &middot; {diagonal ? '8-way movement' : '4-way movement'}
        </span>
      </div>

      <div className="demo-stage demo-stage--split">
        <canvas
          ref={canvasRef}
          className="demo-canvas"
          style={{ cursor: 'crosshair' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          tabIndex={0}
          aria-label="Interactive A* pathfinding grid. Drag to paint walls; drag the green square or the magenta target to move them."
        />
        <aside className="demo-side">
          <dl className="demo-readout">
            <div>
              <dt>Status</dt>
              <dd>{status}</dd>
            </div>
            <div>
              <dt>Open set</dt>
              <dd>{a.frontier.size}</dd>
            </div>
            <div>
              <dt>Closed set</dt>
              <dd>{a.closed.size}</dd>
            </div>
            <div>
              <dt>g(n)</dt>
              <dd>{cur !== null && trace ? trace.g[cur].toFixed(2) : '&mdash;'}</dd>
            </div>
            <div>
              <dt>h(n)</dt>
              <dd>{cur !== null && trace ? trace.h[cur].toFixed(2) : '&mdash;'}</dd>
            </div>
            <div>
              <dt>f = g + h</dt>
              <dd>{cur !== null && trace ? (trace.g[cur] + trace.h[cur]).toFixed(2) : '&mdash;'}</dd>
            </div>
            <div>
              <dt>Expanded</dt>
              <dd>{trace ? Math.min(a.cursor, trace.closed.length) : 0}</dd>
            </div>
            <div>
              <dt>Path</dt>
              <dd>
                {trace && finished ? (trace.found ? `${trace.pathLength} cells, cost ${pathCost(trace).toFixed(1)}` : 'unreachable') : '&mdash;'}
              </dd>
            </div>
          </dl>

          <ul className="legend">
            <li>
              <i style={{ background: '#1d2739' }} /> wall
            </li>
            <li>
              <i style={{ background: 'rgba(245,178,62,0.5)' }} /> open (frontier)
            </li>
            <li>
              <i style={{ background: 'rgba(76,201,240,0.32)' }} /> closed (expanded)
            </li>
            <li>
              <i style={{ background: '#4cc9f0' }} /> final path
            </li>
            <li>
              <i style={{ background: 'transparent', border: '1.5px solid #34d399' }} /> start
            </li>
            <li>
              <i style={{ background: 'transparent', border: '1.5px solid #e879f9', borderRadius: '50%' }} /> goal
            </li>
          </ul>

          <p className="demo-note">
            Drag on the grid to paint or erase walls. Drag the green square or the magenta target to move the endpoints.
          </p>
        </aside>
      </div>

      <div className="demo-bar">
        <button className="btn btn--primary" onClick={() => (running ? setRunning(false) : beginRun())}>
          {running ? 'Pause' : trace && !finished ? 'Resume' : 'Run search'}
        </button>
        <button className="btn" onClick={stepOnce} disabled={running || solved}>
          Step
        </button>
        <button className="btn" onClick={resetRun}>
          Reset
        </button>

        <span className="nav-divider" />

        <label className="demo-field">
          Speed
          <input
            className="slider"
            type="range"
            min={1}
            max={60}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            aria-label="Steps per animation frame"
          />
          <b style={{ color: 'var(--fg-dim)' }}>{speed}&times;</b>
        </label>

        <label className="demo-field">
          <input
            type="checkbox"
            checked={diagonal}
            onChange={(e) => {
              setDiagonal(e.target.checked)
              resetRun()
            }}
          />
          Diagonals
        </label>

        <span className="nav-divider" />

        <div style={{ display: 'flex', gap: 6 }}>
          <button className={`btn${preset === 'open' ? ' btn--ghost' : ''}`} onClick={() => applyPreset('open')} aria-pressed={preset === 'open'}>
            Open
          </button>
          <button className={`btn${preset === 'rooms' ? ' btn--ghost' : ''}`} onClick={() => applyPreset('rooms')} aria-pressed={preset === 'rooms'}>
            Rooms
          </button>
          <button className={`btn${preset === 'corridor' ? ' btn--ghost' : ''}`} onClick={() => applyPreset('corridor')} aria-pressed={preset === 'corridor'}>
            Corridors
          </button>
        </div>
      </div>
    </div>
  )
}

/* =====================================================================
   Static poster for print / PDF export: the same A* implementation run on
   a fixed example, drawn as SVG so a printed slide shows a real result
   instead of a blank canvas.
   ===================================================================== */
export function AStarPoster({ compact = false }: { compact?: boolean }) {
  const cols = 30
  const rows = 16
  const walls = new Uint8Array(cols * rows)
  const rect = (x0: number, y0: number, x1: number, y1: number) => {
    for (let y = y0; y <= y1; y += 1) for (let x = x0; x <= x1; x += 1) walls[y * cols + x] = 1
  }
  rect(5, 2, 5, 9)
  rect(5, 2, 12, 2)
  rect(15, 5, 25, 5)
  rect(25, 5, 25, 12)
  rect(8, 12, 19, 12)
  const start = { x: 2, y: 14 }
  const goal = { x: 27, y: 2 }
  const trace = aStar({ grid: { cols, rows, walls }, start, goal })
  const cell = compact ? 12 : 20
  const w = cols * cell
  const h = rows * cell

  return (
    <svg className="diagram" viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto' }} role="img" aria-label="A* search result on a grid with obstacles">
      <rect x={0} y={0} width={w} height={h} fill="#05080e" />
      {Array.from(walls).map((v, i) =>
        v ? (
          <rect key={`w${i}`} x={(i % cols) * cell} y={((i / cols) | 0) * cell} width={cell} height={cell} fill="#1d2739" />
        ) : null,
      )}
      {trace.closed.map((c) => (
        <rect
          key={`c${c}`}
          x={(c % cols) * cell}
          y={((c / cols) | 0) * cell}
          width={cell}
          height={cell}
          fill="rgba(76,201,240,0.11)"
        />
      ))}
      {trace.path.length > 1 && (
        <polyline
          points={trace.path.map((c) => `${(c % cols) * cell + cell / 2},${((c / cols) | 0) * cell + cell / 2}`).join(' ')}
          fill="none"
          stroke="#4cc9f0"
          strokeWidth={cell * 0.22}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      <rect x={start.x * cell + 2} y={start.y * cell + 2} width={cell - 4} height={cell - 4} fill="none" stroke="#34d399" strokeWidth={2} />
      <circle cx={goal.x * cell + cell / 2} cy={goal.y * cell + cell / 2} r={cell * 0.42} fill="none" stroke="#e879f9" strokeWidth={2} />
      <circle cx={goal.x * cell + cell / 2} cy={goal.y * cell + cell / 2} r={cell * 0.14} fill="#e879f9" />
      <text x={cell * 0.6} y={h - cell * 0.5} fill="#6d7f99" fontSize={cell * 0.62}>
        open set = discovered but not yet expanded &middot; closed set = expanded &middot; {trace.expanded} nodes expanded &middot; path cost{' '}
        {trace.found ? pathCost(trace).toFixed(1) : 'n/a'}
      </text>
    </svg>
  )
}
