// oxlint-disable react/refs -- the learner, the trail and the last-step record are mutable state
// driven by a requestAnimationFrame loop; that same loop schedules the render that reads them.
import { useEffect, useReducer, useRef, useState } from 'react'
import { ACTIONS, DEFAULT_CONFIG, QLearner } from './qlearning'
import { useCanvas } from './useCanvas'
import { usePrintMode } from '../presentation/printMode'

/* --------------------------------------------------------------- colours */

function valueColor(v: number, lo: number, hi: number): string {
  if (hi - lo < 1e-6) return 'rgba(255,255,255,0.02)'
  const t = Math.min(Math.max((v - lo) / (hi - lo), 0), 1)
  // negative values read as cold slate, positive as cyan heating toward white
  if (v <= 0) {
    const k = Math.min(Math.max(-v / Math.max(1e-6, Math.abs(lo)), 0), 1)
    return `rgba(38,54,82,${0.16 + k * 0.5})`
  }
  return `rgba(76,201,240,${0.06 + t * 0.6})`
}

export default function QLearningDemo() {
  const print = usePrintMode()
  const learner = useRef<QLearner | null>(null)
  if (learner.current === null) learner.current = new QLearner(DEFAULT_CONFIG)

  const [, bump] = useReducer((n: number) => n + 1, 0)
  const [running, setRunning] = useState(false)
  const [speed, setSpeed] = useState(40)
  const [showPolicy, setShowPolicy] = useState(true)
  const [showValues, setShowValues] = useState(true)
  const trail = useRef<number[]>([])
  const lastAction = useRef<{ action: number; reward: number; exploratory: boolean } | null>(null)

  const L = learner.current

  /* --------------------------------------------------------- training */
  useEffect(() => {
    if (!running || print) return
    let raf = 0
    const frame = () => {
      const l = learner.current
      if (!l) return
      for (let i = 0; i < speed; i += 1) {
        const chosen = l.chooseAction()
        const out = l.step()
        lastAction.current = { action: out.action, reward: out.reward, exploratory: chosen.exploratory }
      }
      trail.current.push(l.agent)
      if (trail.current.length > 70) trail.current.shift()
      bump()
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [running, speed, print])

  /* ----------------------------------------------------------- canvas */
  const { ref: canvasRef } = useCanvas((ctx, w, h) => {
    const l = learner.current
    if (!l) return
    const cols = l.cols
    const rows = l.rows
    const cell = Math.min((w - 10) / cols, (h - 10) / rows)
    const ox = (w - cell * cols) / 2
    const oy = (h - cell * rows) / 2

    ctx.fillStyle = '#05080e'
    ctx.fillRect(0, 0, w, h)

    const values = l.values()
    let lo = 0
    let hi = 0
    for (let i = 0; i < values.length; i += 1) {
      if (l.walls[i]) continue
      lo = Math.min(lo, values[i])
      hi = Math.max(hi, values[i])
    }

    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const i = y * cols + x
        const px = ox + x * cell
        const py = oy + y * cell
        if (l.walls[i]) {
          ctx.fillStyle = '#1d2739'
          ctx.fillRect(px, py, cell, cell)
          ctx.fillStyle = '#33425c'
          ctx.fillRect(px, py, cell, 2)
          continue
        }
        ctx.fillStyle = showValues ? valueColor(values[i], lo, hi) : 'rgba(255,255,255,0.02)'
        ctx.fillRect(px + 1, py + 1, cell - 2, cell - 2)
      }
    }

    // policy arrows
    if (showPolicy) {
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const i = y * cols + x
          if (l.walls[i]) continue
          if (values[i] === 0 && l.visits[i] === 0) continue
          const a = l.greedyAction(i)
          const margin = l.policyMargin(i)
          const alpha = Math.min(0.22 + margin * 1.8, 0.9)
          const cx = ox + x * cell + cell / 2
          const cy = oy + y * cell + cell / 2
          const r = cell * 0.24
          const dir = ACTIONS[a]
          ctx.strokeStyle = `rgba(234,241,251,${alpha})`
          ctx.lineWidth = 1.6
          ctx.beginPath()
          ctx.moveTo(cx - dir.dx * r, cy - dir.dy * r)
          ctx.lineTo(cx + dir.dx * r, cy + dir.dy * r)
          ctx.stroke()
          // arrow head
          ctx.fillStyle = `rgba(234,241,251,${alpha})`
          ctx.beginPath()
          const hx = cx + dir.dx * r
          const hy = cy + dir.dy * r
          const nx = -dir.dy
          const ny = dir.dx
          ctx.moveTo(hx + dir.dx * cell * 0.14, hy + dir.dy * cell * 0.14)
          ctx.lineTo(hx + nx * cell * 0.1, hy + ny * cell * 0.1)
          ctx.lineTo(hx - nx * cell * 0.1, hy - ny * cell * 0.1)
          ctx.closePath()
          ctx.fill()
        }
      }
    }

    // grid lines
    ctx.strokeStyle = 'rgba(160,190,235,0.07)'
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let x = 0; x <= cols; x += 1) {
      ctx.moveTo(ox + x * cell + 0.5, oy)
      ctx.lineTo(ox + x * cell + 0.5, oy + rows * cell)
    }
    for (let y = 0; y <= rows; y += 1) {
      ctx.moveTo(ox, oy + y * cell + 0.5)
      ctx.lineTo(ox + cols * cell, oy + y * cell + 0.5)
    }
    ctx.stroke()

    // start marker
    ctx.strokeStyle = '#34d399'
    ctx.lineWidth = 1.8
    ctx.strokeRect(ox + l.start.x * cell + 3, oy + l.start.y * cell + 3, cell - 6, cell - 6)

    // goal marker
    const gx = ox + l.goal.x * cell + cell / 2
    const gy = oy + l.goal.y * cell + cell / 2
    ctx.strokeStyle = '#e879f9'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(gx, gy, cell * 0.34, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = '#e879f9'
    ctx.beginPath()
    ctx.arc(gx, gy, cell * 0.11, 0, Math.PI * 2)
    ctx.fill()

    // trail of recent positions
    trail.current.forEach((cellIndex, idx) => {
      const alpha = ((idx + 1) / trail.current.length) * 0.3
      ctx.fillStyle = `rgba(245,178,62,${alpha})`
      ctx.fillRect(ox + (cellIndex % cols) * cell + cell * 0.3, oy + ((cellIndex / cols) | 0) * cell + cell * 0.3, cell * 0.4, cell * 0.4)
    })

    // agent
    const ax = ox + (l.agent % cols) * cell + cell / 2
    const ay = oy + ((l.agent / cols) | 0) * cell + cell / 2
    ctx.fillStyle = 'rgba(255,255,255,0.16)'
    ctx.beginPath()
    ctx.arc(ax, ay, cell * 0.4, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(ax, ay, cell * 0.24, 0, Math.PI * 2)
    ctx.fill()
  })

  const stats = {
    episodes: L.episode,
    epsilon: L.epsilon,
    stepsInEpisode: L.episodeStep,
    best: L.bestEpisodeSteps,
    successes: L.successes,
    totalReward: L.totalReward,
    lastEpisode: L.lastEpisode,
    agent: { x: L.agent % L.cols, y: (L.agent / L.cols) | 0 },
  }

  const reset = () => {
    setRunning(false)
    L.reset()
    trail.current = []
    lastAction.current = null
    bump()
  }

  if (print) return <QLearningPoster />

  return (
    <div className="demo" data-nav-ignore="true">
      <div className="demo-head">
        <span className="demo-title">Reinforcement learning &middot; tabular Q-learning</span>
        <span className="t-mono" style={{ fontSize: 12, color: 'var(--fg-faint)' }}>
          educational simulation &mdash; not a production game AI system
        </span>
      </div>

      <div className="demo-stage demo-stage--split">
        <canvas
          ref={canvasRef}
          className="demo-canvas"
          aria-label="Grid world in which a Q-learning agent learns the shortest route to the goal. The heat map shows the learned value of each cell and the arrows show the greedy policy."
        />
        <aside className="demo-side">
          <dl className="demo-readout">
            <div>
              <dt>Episodes</dt>
              <dd>{stats.episodes}</dd>
            </div>
            <div>
              <dt>Epsilon</dt>
              <dd>{stats.epsilon.toFixed(3)}</dd>
            </div>
            <div>
              <dt>Step in episode</dt>
              <dd>{stats.stepsInEpisode}</dd>
            </div>
            <div>
              <dt>Best episode</dt>
              <dd>{stats.best === null ? '\u2014' : `${stats.best} steps`}</dd>
            </div>
            <div>
              <dt>Goal reached</dt>
              <dd>{stats.successes}&times;</dd>
            </div>
            <div>
              <dt>Last action</dt>
              <dd>{lastAction.current ? ACTIONS[lastAction.current.action].name : '\u2014'}</dd>
            </div>
            <div>
              <dt>Last reward</dt>
              <dd>{lastAction.current ? lastAction.current.reward.toFixed(2) : '\u2014'}</dd>
            </div>
            <div>
              <dt>Reward / episode</dt>
              <dd>{stats.lastEpisode ? stats.lastEpisode.reward.toFixed(2) : '\u2014'}</dd>
            </div>
            <div>
              <dt>Total reward</dt>
              <dd>{stats.totalReward.toFixed(1)}</dd>
            </div>
            <div>
              <dt>Agent cell</dt>
              <dd>
                {stats.agent.x}, {stats.agent.y}
              </dd>
            </div>
          </dl>

          <ul className="legend">
            <li>
              <i style={{ background: 'rgba(76,201,240,0.5)' }} /> high state value
            </li>
            <li>
              <i style={{ background: '#1d2739' }} /> wall
            </li>
            <li>
              <i style={{ background: '#e879f9', borderRadius: '50%' }} /> goal (+1 reward)
            </li>
            <li>
              <i style={{ background: 'transparent', border: '1.5px solid #34d399' }} /> start
            </li>
            <li>
              <i style={{ background: '#ffffff', borderRadius: '50%' }} /> agent
            </li>
          </ul>

          <p className="demo-note">
            Epsilon falls from 1.0 toward 0.05, so the agent explores at first and then exploits what it has learned. Speed is
            steps per rendered frame, about &times;60 per second.
          </p>
        </aside>
      </div>

      <div className="demo-bar">
        <button className="btn btn--primary" onClick={() => setRunning((r) => !r)}>
          {running ? 'Pause' : 'Start learning'}
        </button>
        <button className="btn" onClick={reset}>
          Reset learning
        </button>
        <label className="demo-field">
          Speed
          <input
            className="slider"
            style={{ width: 160 }}
            type="range"
            min={1}
            max={600}
            step={1}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            aria-label="Environment steps per frame"
          />
          <b style={{ color: 'var(--fg-dim)' }}>{speed}/frame</b>
        </label>
        <label className="demo-field">
          <input type="checkbox" checked={showValues} onChange={(e) => setShowValues(e.target.checked)} />
          Value map
        </label>
        <label className="demo-field">
          <input type="checkbox" checked={showPolicy} onChange={(e) => setShowPolicy(e.target.checked)} />
          Policy arrows
        </label>
        <span className="demo-field" style={{ color: 'var(--fg-faint)' }}>
          &alpha; {DEFAULT_CONFIG.alpha} &middot; &gamma; {DEFAULT_CONFIG.gamma} &middot; step reward{' '}
          {DEFAULT_CONFIG.rewards.step} &middot; goal reward +{DEFAULT_CONFIG.rewards.goal}
        </span>
      </div>
    </div>
  )
}

/* =====================================================================
   Static poster for print / PDF: the same learner trained on a fixed
   schedule, drawn as SVG.
   ===================================================================== */

type PosterData = { cols: number; rows: number; walls: Uint8Array; values: Float64Array; policy: Int8Array; visits: Uint32Array; start: { x: number; y: number }; goal: { x: number; y: number } }
let posterCache: PosterData | null = null

function posterData(): PosterData {
  if (posterCache) return posterCache
  const learner = new QLearner({ ...DEFAULT_CONFIG, seed: 42 })
  let episodes = 0
  while (episodes < 1500) {
    const before = learner.episode
    learner.step()
    if (learner.episode !== before) episodes += 1
  }
  posterCache = {
    cols: learner.cols,
    rows: learner.rows,
    walls: learner.walls,
    values: learner.values(),
    policy: learner.policy(),
    visits: learner.visits,
    start: learner.start,
    goal: learner.goal,
  }
  return posterCache
}

export function QLearningPoster({ cellSize = 26 }: { cellSize?: number }) {
  const d = posterData()
  let lo = 0
  let hi = 0
  for (let i = 0; i < d.values.length; i += 1) {
    if (d.walls[i]) continue
    lo = Math.min(lo, d.values[i])
    hi = Math.max(hi, d.values[i])
  }
  const w = d.cols * cellSize
  const h = d.rows * cellSize
  return (
    <svg className="diagram" viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto' }} role="img" aria-label="Learned value function and greedy policy after 1500 Q-learning episodes">
      <rect width={w} height={h} fill="#05080e" />
      {Array.from(d.values).map((v, i) => {
        if (d.walls[i]) return null
        return (
          <rect
            key={`v${i}`}
            x={(i % d.cols) * cellSize}
            y={((i / d.cols) | 0) * cellSize}
            width={cellSize}
            height={cellSize}
            fill={valueColor(v, lo, hi)}
          />
        )
      })}
      {Array.from(d.walls).map((v, i) =>
        v ? (
          <rect key={`w${i}`} x={(i % d.cols) * cellSize} y={((i / d.cols) | 0) * cellSize} width={cellSize} height={cellSize} fill="#1d2739" />
        ) : null,
      )}
      {Array.from(d.policy).map((a, i) => {
        if (d.walls[i] || d.values[i] === 0) return null
        const cx = (i % d.cols) * cellSize + cellSize / 2
        const cy = ((i / d.cols) | 0) * cellSize + cellSize / 2
        const r = cellSize * 0.22
        const dir = ACTIONS[a]
        return (
          <line
            key={`p${i}`}
            x1={cx - dir.dx * r}
            y1={cy - dir.dy * r}
            x2={cx + dir.dx * r}
            y2={cy + dir.dy * r}
            stroke="rgba(234,241,251,0.75)"
            strokeWidth={1.6}
          />
        )
      })}
      <rect
        x={d.start.x * cellSize + 3}
        y={d.start.y * cellSize + 3}
        width={cellSize - 6}
        height={cellSize - 6}
        fill="none"
        stroke="#34d399"
        strokeWidth={2}
      />
      <circle cx={d.goal.x * cellSize + cellSize / 2} cy={d.goal.y * cellSize + cellSize / 2} r={cellSize * 0.34} fill="none" stroke="#e879f9" strokeWidth={2} />
      <text x={4} y={h - 5} fill="#8fa3bd" fontSize={cellSize * 0.44} style={{ fontFamily: 'var(--font-mono)' }}>
        greedy policy after 1500 episodes
      </text>
    </svg>
  )
}
