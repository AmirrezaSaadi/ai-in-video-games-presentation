// oxlint-disable react/refs react-hooks/exhaustive-deps -- the whole simulation lives in a mutable
// ref that is read during render by design (the same requestAnimationFrame loop both mutates it and
// schedules the render that shows it), and `step` is deliberately not a dependency of the frame
// effect so the loop is not torn down and rebuilt on every render.
import { useEffect, useReducer, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import {
  ARENA_H,
  ARENA_W,
  ARENA_WALLS,
  FSM,
  GUARD_START,
  PATROL_ROUTE,
  PLAYER_START,
  hasLineOfSight,
  moveWithCollision,
  NPC_STATES,
  transition,
  type NpcState,
  type Rect,
  type Situation,
  type Vec,
} from './fsm'
import { useCanvas } from './useCanvas'
import { usePrintMode } from '../presentation/printMode'

/* --------------------------------------------------------------- arena */

const WORLD_W = ARENA_W
const WORLD_H = ARENA_H
const WALLS: Rect[] = ARENA_WALLS
const WAYPOINTS: Vec[] = PATROL_ROUTE

const CFG = {
  npcSpeed: 96,
  playerSpeed: 190,
  vision: 330,
  fov: (100 * Math.PI) / 180,
  attackRange: 105,
  npcMaxHp: 100,
  playerMaxHp: 100,
  npcRadius: 14,
  playerRadius: 12,
  npcRegen: 9,
  playerRegen: 7,
  damagePerSecond: 9,
}

const STATE_COLOR: Record<NpcState, string> = {
  Idle: '#a8bcd6',
  Patrol: '#4cc9f0',
  Alert: '#f5b23e',
  Chase: '#ff5470',
  Attack: '#e879f9',
}

type LogEntry = { t: number; text: string; trigger: string }

type Sim = {
  t: number
  npcPos: Vec
  facing: number
  npcHp: number
  playerPos: Vec
  playerHp: number
  crouch: boolean
  state: NpcState
  timeInState: number
  timeSinceLost: number
  lastSeen: Vec | null
  waypoint: number
  stuckFor: number
  detected: boolean
  inAttackRange: boolean
  activeEdge: string | null
  activeRule: string | null
  log: LogEntry[]
  noiseUntil: number
  forceDetect: boolean
  flash: number
  outcome: 'running' | 'player-down'
  hits: number
}

function freshSim(): Sim {
  return {
    t: 0,
    npcPos: { ...GUARD_START },
    facing: 0,
    npcHp: CFG.npcMaxHp,
    playerPos: { ...PLAYER_START },
    playerHp: CFG.playerMaxHp,
    crouch: false,
    state: 'Idle',
    timeInState: 0,
    timeSinceLost: Number.POSITIVE_INFINITY,
    lastSeen: null,
    waypoint: 1,
    stuckFor: 0,
    detected: false,
    inAttackRange: false,
    activeEdge: null,
    activeRule: null,
    log: [{ t: 0, text: 'Idle - guard is standing watch', trigger: 'spawn' }],
    noiseUntil: -1,
    forceDetect: false,
    flash: 0,
    outcome: 'running',
    hits: 0,
  }
}

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi)

function moveBody(p: Vec, dx: number, dy: number, r: number): Vec {
  return moveWithCollision(p, dx, dy, r, WALLS, WORLD_W, WORLD_H)
}

const angleTo = (from: Vec, to: Vec) => Math.atan2(to.y - from.y, to.x - from.x)

function angleDelta(a: number, b: number): number {
  let d = a - b
  while (d > Math.PI) d -= Math.PI * 2
  while (d < -Math.PI) d += Math.PI * 2
  return d
}

function turnToward(current: number, target: number, rate: number, dt: number): number {
  const d = angleDelta(target, current)
  const step = clamp(d, -rate * dt, rate * dt)
  return current + step
}

/* ------------------------------------------------------------ component */

export default function FSMDemo() {
  const print = usePrintMode()
  const sim = useRef<Sim>(freshSim())
  const keys = useRef<Record<string, boolean>>({})
  const [, bump] = useReducer((n: number) => n + 1, 0)
  const [playing, setPlaying] = useState(true)
  const [autoWander, setAutoWander] = useState(false)
  const [timeScale, setTimeScale] = useState(1)
  const [arenaFocused, setArenaFocused] = useState(false)

  const reset = () => {
    sim.current = freshSim()
    setPlaying(true)
    bump()
  }

  /* ------------------------------------------------------ simulation */
  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = 0

    const frame = (now: number) => {
      const dt = last === 0 ? 1 / 60 : Math.min((now - last) / 1000, 1 / 20)
      last = now
      step(dt * timeScale)
      bump()
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [playing, timeScale, autoWander])

  // hoisted function declaration: the frame effect above can reference it safely
  function step(dt: number) {
    const s = sim.current
    if (s.outcome !== 'running') return
    s.t += dt

    // ---------------------------------------------------- perception
    const r = CFG.npcRadius + CFG.playerRadius
    const d = Math.hypot(s.playerPos.x - s.npcPos.x, s.playerPos.y - s.npcPos.y)
    const los = hasLineOfSight(s.npcPos, s.playerPos, WALLS, 40)
    const heard = s.t < s.noiseUntil
    const effectiveVision = CFG.vision * (s.crouch ? 0.55 : 1)
    const inCone = Math.abs(angleDelta(angleTo(s.npcPos, s.playerPos), s.facing)) < CFG.fov / 2
    const seen = d < effectiveVision && inCone && los
    s.detected = seen || heard || s.forceDetect
    s.inAttackRange = d < CFG.attackRange + r && los

    if (s.detected) {
      s.timeSinceLost = 0
      s.lastSeen = { ...s.playerPos }
    } else {
      s.timeSinceLost += dt
    }

    // ------------------------------------------------------ decision
    const situation: Situation = {
      detected: s.detected,
      inAttackRange: s.inAttackRange,
      lowHealth: s.npcHp < CFG.npcMaxHp * FSM.lowHealthAt,
      healthFull: s.npcHp >= CFG.npcMaxHp - 0.5,
      timeInState: s.timeInState,
      timeSinceLost: s.timeSinceLost,
    }
    const result = transition(s.state, situation)
    if (result.rule) {
      const entry: LogEntry = {
        t: s.t,
        text: `${s.state} \u2192 ${result.state} - ${result.rule.label}`,
        trigger: result.rule.trigger,
      }
      s.log = [...s.log.slice(-9), entry]
      s.activeEdge = `${s.state}->${result.state}`
      s.activeRule = result.rule.label
      s.state = result.state
      s.timeInState = 0
      if (result.state === 'Idle') {
        s.waypoint = (s.waypoint + 1) % WAYPOINTS.length
      }
    } else {
      s.timeInState += dt
    }

    // ------------------------------------------------------ behaviour
    let desiredFacing = s.facing

    if (s.state === 'Idle') {
      s.npcHp = Math.min(CFG.npcMaxHp, s.npcHp + CFG.npcRegen * dt)
      if (s.lastSeen && s.timeSinceLost < 3) desiredFacing = angleTo(s.npcPos, s.lastSeen)
    } else if (s.state === 'Patrol') {
      const wp = WAYPOINTS[s.waypoint]
      const dp = Math.hypot(wp.x - s.npcPos.x, wp.y - s.npcPos.y)
      if (dp < 26) {
        s.waypoint = (s.waypoint + 1) % WAYPOINTS.length
        s.stuckFor = 0
      } else {
        desiredFacing = angleTo(s.npcPos, wp)
        const before = { ...s.npcPos }
        const f = Math.cos(desiredFacing) * CFG.npcSpeed * dt
        const g = Math.sin(desiredFacing) * CFG.npcSpeed * dt
        s.npcPos = moveBody(s.npcPos, f, g, CFG.npcRadius)
        const moved = Math.hypot(s.npcPos.x - before.x, s.npcPos.y - before.y)
        if (moved < CFG.npcSpeed * dt * 0.4) {
          // a wall is in the way: slide along it, and if that fails, skip ahead
          s.stuckFor += dt
          const side = desiredFacing + (Math.sin(s.t * 2.2) > 0 ? Math.PI / 2 : -Math.PI / 2)
          s.npcPos = moveBody(
            s.npcPos,
            Math.cos(side) * CFG.npcSpeed * dt,
            Math.sin(side) * CFG.npcSpeed * dt,
            CFG.npcRadius,
          )
          if (s.stuckFor > 0.7) {
            s.waypoint = (s.waypoint + 1) % WAYPOINTS.length
            s.stuckFor = 0
          }
        } else {
          s.stuckFor = 0
        }
      }
    } else if (s.state === 'Alert') {
      const target = s.detected ? s.playerPos : s.lastSeen
      if (target) desiredFacing = angleTo(s.npcPos, target)
    } else if (s.state === 'Chase') {
      const target = s.detected ? s.playerPos : s.lastSeen ?? s.playerPos
      desiredFacing = angleTo(s.npcPos, target)
      const before = { ...s.npcPos }
      const f = Math.cos(desiredFacing) * CFG.npcSpeed * 1.35 * dt
      const g = Math.sin(desiredFacing) * CFG.npcSpeed * 1.35 * dt
      s.npcPos = moveBody(s.npcPos, f, g, CFG.npcRadius)
      // simple obstacle unstick: if we made no progress, sidestep
      if (Math.hypot(s.npcPos.x - before.x, s.npcPos.y - before.y) < 0.2) {
        const side = desiredFacing + (Math.sin(s.t * 3) > 0 ? Math.PI / 2 : -Math.PI / 2)
        s.npcPos = moveBody(s.npcPos, Math.cos(side) * CFG.npcSpeed * dt, Math.sin(side) * CFG.npcSpeed * dt, CFG.npcRadius)
      }
    } else if (s.state === 'Attack') {
      desiredFacing = angleTo(s.npcPos, s.playerPos)
      s.flash = 1
      s.playerHp = Math.max(0, s.playerHp - CFG.damagePerSecond * dt)
      s.hits += 1
      if (s.playerHp <= 0) s.outcome = 'player-down'
    }

    s.facing = turnToward(s.facing, desiredFacing, s.state === 'Attack' ? 9 : 4.5, dt)
    s.flash = Math.max(0, s.flash - dt * 4)

    // ---------------------------------------------------- player side
    if (s.outcome === 'running') {
      if (autoWander) {
        const phase = s.t * 0.55
        const target: Vec = {
          x: 500 + Math.cos(phase) * 330,
          y: 350 + Math.sin(phase * 1.7) * 250,
        }
        const dir = angleTo(s.playerPos, target)
        s.playerPos = moveBody(s.playerPos, Math.cos(dir) * CFG.playerSpeed * 0.75 * dt, Math.sin(dir) * CFG.playerSpeed * 0.75 * dt, CFG.playerRadius)
      } else {
        let mx = 0
        let my = 0
        if (keys.current.w || keys.current.arrowup) my -= 1
        if (keys.current.s || keys.current.arrowdown) my += 1
        if (keys.current.a || keys.current.arrowleft) mx -= 1
        if (keys.current.d || keys.current.arrowright) mx += 1
        if (mx !== 0 || my !== 0) {
          const len = Math.hypot(mx, my)
          const speed = CFG.playerSpeed * (s.crouch ? 0.55 : 1)
          s.playerPos = moveBody(s.playerPos, (mx / len) * speed * dt, (my / len) * speed * dt, CFG.playerRadius)
        }
      }
      if (s.state !== 'Attack') s.playerHp = Math.min(CFG.playerMaxHp, s.playerHp + CFG.playerRegen * dt)
    }
  }

  /* -------------------------------------------------------- keyboard */
  const onCanvasKeyDown = (e: ReactKeyboardEvent<HTMLCanvasElement>) => {
    const k = e.key.toLowerCase()
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      keys.current[k] = true
      e.preventDefault()
      // keep the deck from paging while the arena has focus
      e.stopPropagation()
      bump()
    }
  }
  const onCanvasKeyUp = (e: ReactKeyboardEvent<HTMLCanvasElement>) => {
    const k = e.key.toLowerCase()
    if (k in keys.current) {
      keys.current[k] = false
      e.stopPropagation()
    }
  }

  // release keys if the canvas loses focus mid-press
  const clearKeys = () => {
    keys.current = {}
  }

  /* ---------------------------------------------------------- canvas */
  const { ref: canvasRef } = useCanvas((ctx, w, h) => {
    const s = sim.current
    const scale = Math.min(w / WORLD_W, h / WORLD_H)
    const ox = (w - WORLD_W * scale) / 2
    const oy = (h - WORLD_H * scale) / 2

    ctx.fillStyle = '#05080e'
    ctx.fillRect(0, 0, w, h)
    ctx.save()
    ctx.translate(ox, oy)
    ctx.scale(scale, scale)

    // floor
    ctx.fillStyle = '#070b12'
    ctx.fillRect(0, 0, WORLD_W, WORLD_H)
    ctx.strokeStyle = 'rgba(160,190,235,0.05)'
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let x = 0; x <= WORLD_W; x += 50) {
      ctx.moveTo(x, 0)
      ctx.lineTo(x, WORLD_H)
    }
    for (let y = 0; y <= WORLD_H; y += 50) {
      ctx.moveTo(0, y)
      ctx.lineTo(WORLD_W, y)
    }
    ctx.stroke()

    // attack range ring
    ctx.strokeStyle = 'rgba(255,84,112,0.16)'
    ctx.setLineDash([8, 8])
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.arc(s.npcPos.x, s.npcPos.y, CFG.attackRange, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])

    // vision cone
    const coneColor = s.detected ? 'rgba(255,84,112,0.16)' : 'rgba(76,201,240,0.11)'
    const range = CFG.vision * (s.crouch ? 0.55 : 1)
    const grad = ctx.createRadialGradient(s.npcPos.x, s.npcPos.y, 20, s.npcPos.x, s.npcPos.y, range)
    grad.addColorStop(0, coneColor)
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.moveTo(s.npcPos.x, s.npcPos.y)
    ctx.arc(s.npcPos.x, s.npcPos.y, range, s.facing - CFG.fov / 2, s.facing + CFG.fov / 2)
    ctx.closePath()
    ctx.fill()

    // walls
    for (const wl of WALLS) {
      ctx.fillStyle = '#1d2739'
      ctx.fillRect(wl.x, wl.y, wl.w, wl.h)
      ctx.fillStyle = '#33425c'
      ctx.fillRect(wl.x, wl.y, wl.w, 3)
      ctx.fillStyle = 'rgba(0,0,0,0.35)'
      ctx.fillRect(wl.x, wl.y + wl.h - 3, wl.w, 3)
    }

    // last known position
    if (s.lastSeen && !s.detected && s.timeSinceLost < FSM.searchGiveUp) {
      ctx.strokeStyle = 'rgba(245,178,62,0.85)'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(s.lastSeen.x - 8, s.lastSeen.y - 8)
      ctx.lineTo(s.lastSeen.x + 8, s.lastSeen.y + 8)
      ctx.moveTo(s.lastSeen.x + 8, s.lastSeen.y - 8)
      ctx.lineTo(s.lastSeen.x - 8, s.lastSeen.y + 8)
      ctx.stroke()
    }

    // line of sight
    if (s.detected) {
      ctx.strokeStyle = 'rgba(255,84,112,0.55)'
      ctx.setLineDash([6, 6])
      ctx.lineWidth = 1.6
      ctx.beginPath()
      ctx.moveTo(s.npcPos.x, s.npcPos.y)
      ctx.lineTo(s.playerPos.x, s.playerPos.y)
      ctx.stroke()
      ctx.setLineDash([])
    }

    // player
    ctx.fillStyle = '#0a0f19'
    ctx.beginPath()
    ctx.arc(s.playerPos.x, s.playerPos.y, CFG.playerRadius + 3, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#eaf1fb'
    ctx.beginPath()
    ctx.arc(s.playerPos.x, s.playerPos.y, CFG.playerRadius, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = s.crouch ? '#f5b23e' : 'rgba(234,241,251,0.35)'
    ctx.lineWidth = 2
    ctx.setLineDash(s.crouch ? [4, 3] : [])
    ctx.beginPath()
    ctx.arc(s.playerPos.x, s.playerPos.y, CFG.playerRadius + 6, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])

    // npc
    const color = STATE_COLOR[s.state]
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(s.npcPos.x, s.npcPos.y, CFG.npcRadius, 0, Math.PI * 2)
    ctx.fill()
    ctx.save()
    ctx.translate(s.npcPos.x, s.npcPos.y)
    ctx.rotate(s.facing)
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(CFG.npcRadius + 12, 0)
    ctx.lineTo(CFG.npcRadius - 2, -8)
    ctx.lineTo(CFG.npcRadius - 2, 8)
    ctx.closePath()
    ctx.fill()
    // muzzle flash while attacking
    if (s.flash > 0) {
      ctx.fillStyle = `rgba(232,121,249,${0.85 * s.flash})`
      ctx.beginPath()
      ctx.arc(CFG.npcRadius + 20, 0, 7 * s.flash + 3, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()

    // state badge above the guard
    ctx.font = '600 17px "Space Grotesk", Inter, sans-serif'
    ctx.textAlign = 'center'
    const label = s.state.toUpperCase()
    const tw = ctx.measureText(label).width
    ctx.fillStyle = 'rgba(5,8,14,0.82)'
    ctx.fillRect(s.npcPos.x - tw / 2 - 8, s.npcPos.y - CFG.npcRadius - 34, tw + 16, 22)
    ctx.fillStyle = color
    ctx.fillText(label, s.npcPos.x, s.npcPos.y - CFG.npcRadius - 18)

    ctx.restore()
  })

  const s = sim.current

  if (print) return <FSMPoster />

  return (
    <div className="demo" data-nav-ignore="true">
      <div className="demo-head">
        <span className="demo-title">Finite state machine &middot; guard NPC</span>
        <span className="t-mono" style={{ fontSize: 12, color: 'var(--fg-faint)' }}>
          click the arena, then WASD to move the player &middot; Shift to crouch
        </span>
      </div>

      <div className="demo-stage demo-stage--split">
        <canvas
          ref={canvasRef}
          className="demo-canvas"
          tabIndex={0}
          onKeyDown={onCanvasKeyDown}
          onKeyUp={onCanvasKeyUp}
          onBlur={() => {
            clearKeys()
            setArenaFocused(false)
          }}
          onFocus={() => setArenaFocused(true)}
          onPointerDown={(e: ReactPointerEvent<HTMLCanvasElement>) => e.currentTarget.focus()}
          aria-label="Top-down arena. Move the white player with W A S D or the arrow keys and watch the guard change state."
        />

        <aside className="demo-side demo-side--wide">
          <FSMDiagram current={s.state} activeEdge={s.activeEdge} />

          <dl className="demo-readout">
            <div>
              <dt>State</dt>
              <dd style={{ color: STATE_COLOR[s.state] }}>{s.state}</dd>
            </div>
            <div>
              <dt>Time in state</dt>
              <dd>{s.timeInState.toFixed(1)} s</dd>
            </div>
            <div>
              <dt>Player detected</dt>
              <dd style={{ color: s.detected ? '#ff5470' : 'var(--fg-dim)' }}>{s.detected ? 'yes' : 'no'}</dd>
            </div>
            <div>
              <dt>In attack range</dt>
              <dd>{s.inAttackRange ? 'yes' : 'no'}</dd>
            </div>
            <div>
              <dt>Guard health</dt>
              <dd>{Math.round(s.npcHp)}</dd>
            </div>
            <div>
              <dt>Player health</dt>
              <dd style={{ color: s.playerHp < 40 ? '#ff5470' : undefined }}>{Math.round(s.playerHp)}</dd>
            </div>
            <div>
              <dt>Last rule fired</dt>
              <dd style={{ fontSize: 11 }}>{s.activeRule ?? '&mdash;'}</dd>
            </div>
          </dl>

          <div className="demo-log" style={{ flex: '0 0 120px' }}>
            {s.log
              .slice(-5)
              .reverse()
              .map((l, i) => (
                <div key={`${l.t}-${i}`} style={{ opacity: 1 - i * 0.11 }}>
                  <b>{l.t.toFixed(1)}s</b> {l.text}
                </div>
              ))}
          </div>
        </aside>
      </div>

      <div className="demo-bar">
        <button className="btn btn--primary" onClick={() => setPlaying((p) => !p)}>
          {playing ? 'Pause' : 'Play'}
        </button>
        <button className="btn" onClick={reset}>
          Reset
        </button>
        <button
          className="btn"
          onClick={() => {
            sim.current.noiseUntil = sim.current.t + 1.2
            bump()
          }}
          title="A heard sound alerts the guard even without line of sight"
        >
          Throw a rock
        </button>
        <button
          className="btn"
          aria-pressed={s.forceDetect}
          onClick={() => {
            sim.current.forceDetect = !sim.current.forceDetect
            bump()
          }}
          title="Pretend the guard can always see the player"
        >
          Force detection
        </button>
        <button
          className="btn"
          onClick={() => {
            sim.current.npcHp = CFG.npcMaxHp * 0.2
            bump()
          }}
          title="Drop the guard's health below the 30% retreat threshold in one click"
        >
          Wound guard
        </button>
        <button
          className="btn"
          onClick={() => {
            sim.current.npcHp = CFG.npcMaxHp
            sim.current.playerHp = CFG.playerMaxHp
            sim.current.outcome = 'running'
            bump()
          }}
        >
          Heal
        </button>
        <label className="demo-field">
          <input type="checkbox" checked={autoWander} onChange={(e) => setAutoWander(e.target.checked)} />
          Auto-play player
        </label>
        <label className="demo-field">
          Time
          <input
            className="slider"
            type="range"
            min={0.25}
            max={2}
            step={0.25}
            value={timeScale}
            onChange={(e) => setTimeScale(Number(e.target.value))}
          />
          <b style={{ color: 'var(--fg-dim)' }}>{timeScale}&times;</b>
        </label>
        <label className="demo-field">
          <input
            type="checkbox"
            checked={s.crouch}
            onChange={(e) => {
              sim.current.crouch = e.target.checked
              bump()
            }}
          />
          Crouch
        </label>
        {!arenaFocused && <span className="demo-field" style={{ color: 'var(--accent)' }}>arena not focused</span>}
        {s.outcome === 'player-down' && <span className="demo-field" style={{ color: '#ff5470' }}>player down &mdash; reset</span>}
      </div>
    </div>
  )
}

/* =====================================================================
   Live state diagram. Rectangles are positioned by hand so the layout is
   stable and readable; the machine's own transition table drives the edges.
   ===================================================================== */

const NODE_POS: Record<NpcState, { x: number; y: number }> = {
  Idle: { x: 74, y: 62 },
  Patrol: { x: 248, y: 44 },
  Alert: { x: 352, y: 148 },
  Chase: { x: 246, y: 244 },
  Attack: { x: 82, y: 186 },
}

const EDGES: [NpcState, NpcState][] = [
  ['Idle', 'Patrol'],
  ['Idle', 'Alert'],
  ['Patrol', 'Alert'],
  ['Patrol', 'Idle'],
  ['Alert', 'Chase'],
  ['Alert', 'Patrol'],
  ['Alert', 'Idle'],
  ['Chase', 'Attack'],
  ['Chase', 'Alert'],
  ['Chase', 'Idle'],
  ['Attack', 'Chase'],
  ['Attack', 'Idle'],
]

export function FSMDiagram({ current, activeEdge }: { current: NpcState; activeEdge: string | null }) {
  const R = 36
  return (
    <svg viewBox="24 16 380 276" className="diagram" style={{ width: '100%', height: 'auto' }} role="img" aria-label="Guard finite state machine">
      <defs>
        <marker id="fsm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="rgba(160,190,235,0.5)" />
        </marker>
        <marker id="fsm-arrow-hot" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#4cc9f0" />
        </marker>
      </defs>

      {EDGES.map(([from, to], i) => {
        const a = NODE_POS[from]
        const b = NODE_POS[to]
        const key = `${from}->${to}`
        const hot = activeEdge === key
        const dx = b.x - a.x
        const dy = b.y - a.y
        const len = Math.hypot(dx, dy)
        // stop the line at the circle edge so arrowheads stay visible
        const ux = dx / len
        const uy = dy / len
        const ax = a.x + ux * R
        const ay = a.y + uy * R
        const bx = b.x - ux * (R + 7)
        const by = b.y - uy * (R + 7)
        // bow each edge slightly so reciprocal edges do not overlap
        const bow = (from < to ? 1 : -1) * (i % 2 === 0 ? 16 : 22)
        const mx = (ax + bx) / 2 - uy * bow
        const my = (ay + by) / 2 + ux * bow
        return (
          <path
            key={key}
            d={`M ${ax} ${ay} Q ${mx} ${my} ${bx} ${by}`}
            fill="none"
            stroke={hot ? '#4cc9f0' : 'rgba(160,190,235,0.26)'}
            strokeWidth={hot ? 2.4 : 1.2}
            markerEnd={hot ? 'url(#fsm-arrow-hot)' : 'url(#fsm-arrow)'}
          />
        )
      })}

      {NPC_STATES.map((name) => {
        const p = NODE_POS[name]
        const active = name === current
        return (
          <g key={name}>
            <circle
              cx={p.x}
              cy={p.y}
              r={R}
              fill={active ? STATE_COLOR[name] : '#0a1020'}
              stroke={active ? STATE_COLOR[name] : 'rgba(160,190,235,0.55)'}
              strokeWidth={active ? 2.4 : 1.4}
            />
            <text
              x={p.x}
              y={p.y + 5}
              textAnchor="middle"
              fill={active ? '#04060b' : '#d3dff0'}
              style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: active ? 700 : 500 }}
            >
              {name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/* --------------------------------------------- static print poster */
export function FSMPoster() {
  const s = freshSim()
  s.state = 'Chase'
  s.lastSeen = { x: 640, y: 380 }
  return (
    <div className="demo">
      <div className="demo-head">
        <span className="demo-title">Finite state machine &middot; guard NPC</span>
        <span className="t-mono" style={{ fontSize: 12, color: 'var(--fg-faint)' }}>
          static snapshot
        </span>
      </div>
      <div className="demo-stage demo-stage--split">
        <svg viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} className="diagram" style={{ width: '100%', height: '100%' }} role="img" aria-label="Arena snapshot with the guard chasing the player">
          <rect width={WORLD_W} height={WORLD_H} fill="#070b12" />
          {WALLS.map((wl, i) => (
            <rect key={i} x={wl.x} y={wl.y} width={wl.w} height={wl.h} fill="#1d2739" />
          ))}
          <circle cx={s.npcPos.x} cy={s.npcPos.y} r={CFG.attackRange} fill="none" stroke="rgba(255,84,112,0.2)" strokeDasharray="8 8" />
          <path
            d={`M ${s.npcPos.x} ${s.npcPos.y} L ${s.npcPos.x + Math.cos(s.facing - CFG.fov / 2) * CFG.vision} ${
              s.npcPos.y + Math.sin(s.facing - CFG.fov / 2) * CFG.vision
            } A ${CFG.vision} ${CFG.vision} 0 0 1 ${s.npcPos.x + Math.cos(s.facing + CFG.fov / 2) * CFG.vision} ${
              s.npcPos.y + Math.sin(s.facing + CFG.fov / 2) * CFG.vision
            } Z`}
            fill="rgba(255,84,112,0.14)"
          />
          <circle cx={s.playerPos.x} cy={s.playerPos.y} r={CFG.playerRadius} fill="#eaf1fb" />
          <circle cx={s.npcPos.x} cy={s.npcPos.y} r={CFG.npcRadius} fill="#ff5470" />
          <text x={s.npcPos.x} y={s.npcPos.y - 32} textAnchor="middle" fill="#ff5470" fontSize={22} style={{ fontFamily: 'var(--font-display)' }}>
            CHASE
          </text>
          <text x={s.lastSeen!.x + 14} y={s.lastSeen!.y - 12} fill="#f5b23e" fontSize={18} style={{ fontFamily: 'var(--font-mono)' }}>
            last known position
          </text>
          <path
            d={`M ${s.npcPos.x} ${s.npcPos.y} L ${s.playerPos.x} ${s.playerPos.y}`}
            stroke="rgba(255,84,112,0.6)"
            strokeDasharray="6 6"
            fill="none"
          />
        </svg>
        <aside className="demo-side demo-side--wide">
          <FSMDiagram current="Chase" activeEdge="Alert->Chase" />
        </aside>
      </div>
    </div>
  )
}
