/* =====================================================================
   Verification harness for the A* and Q-learning implementations used by
   the presentation's interactive demonstrations.

   Run with:  npm run verify
   It is deliberately dependency-free: assertions only, exit code 1 on any
   failure. Nothing here ships to the browser build.
   ===================================================================== */

import { aStar, pathCost, heuristic, idx, toXY, type Grid, type Pt } from '../src/demos/astar'
import { QLearner, DEFAULT_CONFIG, makeRng, ACTIONS, DEFAULT_MAZE } from '../src/demos/qlearning'
import {
  COVER_ENEMY,
  COVER_ENEMY_CONE,
  COVER_GOAL,
  COVER_PLAYER,
  COVER_TRAIL,
  COVER_WALLS,
  END_GOAL,
  END_START,
  END_TRAIL,
  END_WALLS,
  pathD,
  pointInPolygon,
  pointInWalls,
  trailHitsCircle,
  trailHitsPolygon,
  trailHitsWalls,
  type Rect,
  type Vec,
} from '../src/data/coverArt'
import {
  RULES,
  NPC_STATES,
  transition,
  rulesFrom,
  distinctEdges,
  hasLineOfSight,
  pointInRect,
  dist,
  blockedAt,
  moveWithCollision,
  ARENA_W,
  ARENA_H,
  ARENA_WALLS,
  PATROL_ROUTE,
  GUARD_START,
  PLAYER_START,
  type NpcState,
  type Situation,
} from '../src/demos/fsm'

let passed = 0
let failed = 0
const failures: string[] = []

function check(name: string, condition: boolean, detail = ''): void {
  if (condition) {
    passed += 1
  } else {
    failed += 1
    failures.push(`${name}${detail ? ` - ${detail}` : ''}`)
  }
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps
}

/* ------------------------------------------------------------------ helpers */

function makeGrid(cols: number, rows: number, wallChance: number, rng: () => number): Grid {
  const walls = new Uint8Array(cols * rows)
  for (let i = 0; i < walls.length; i += 1) walls[i] = rng() < wallChance ? 1 : 0
  return { cols, rows, walls }
}

/** Independent reference: uniform-cost Dijkstra over the same grid. */
function dijkstra(grid: Grid, start: Pt, goal: Pt, diagonal: boolean): number {
  const { cols, rows, walls } = grid
  const dist = new Float64Array(cols * rows).fill(Infinity)
  const done = new Uint8Array(cols * rows)
  const s = idx(start.x, start.y, cols)
  const t = idx(goal.x, goal.y, cols)
  dist[s] = 0
  const dirs = diagonal
    ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]
    : [[1, 0], [-1, 0], [0, 1], [0, -1]]
  for (;;) {
    let best = -1
    let bestD = Infinity
    for (let i = 0; i < dist.length; i += 1) {
      if (!done[i] && dist[i] < bestD) {
        bestD = dist[i]
        best = i
      }
    }
    if (best === -1) break
    if (best === t) return dist[t]
    done[best] = 1
    const cx = best % cols
    const cy = (best / cols) | 0
    for (const [dx, dy] of dirs) {
      const nx = cx + dx
      const ny = cy + dy
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue
      const ni = idx(nx, ny, cols)
      if (walls[ni]) continue
      if (dx !== 0 && dy !== 0 && (walls[idx(cx + dx, cy, cols)] || walls[idx(cx, cy + dy, cols)])) continue
      const w = dx !== 0 && dy !== 0 ? Math.SQRT2 : 1
      if (dist[best] + w < dist[ni]) dist[ni] = dist[best] + w
    }
  }
  return Infinity
}

/** Independent reference: breadth-first search, for 4-way optimality checks. */
function bfsDistance(grid: Grid, start: Pt, goal: Pt): number {
  const { cols, rows, walls } = grid
  const dist = new Int32Array(cols * rows).fill(-1)
  const s = idx(start.x, start.y, cols)
  const t = idx(goal.x, goal.y, cols)
  const queue = [s]
  dist[s] = 0
  for (let head = 0; head < queue.length; head += 1) {
    const cur = queue[head]
    if (cur === t) return dist[cur]
    const cx = cur % cols
    const cy = (cur / cols) | 0
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = cx + dx
      const ny = cy + dy
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue
      const ni = idx(nx, ny, cols)
      if (walls[ni] || dist[ni] !== -1) continue
      dist[ni] = dist[cur] + 1
      queue.push(ni)
    }
  }
  return dist[t]
}

/* -------------------------------------------------------------- A* tests */

// 1. open grid, orthogonal moves: the path must be a shortest grid path
{
  const grid = makeGrid(20, 12, 0, makeRng(1))
  const start = { x: 1, y: 1 }
  const goal = { x: 18, y: 10 }
  const trace = aStar({ grid, start, goal })
  check('A* finds a path on an empty grid', trace.found)
  check('A* path cost equals the Manhattan distance', pathCost(trace) === 17 + 9, `cost=${pathCost(trace)}`)
  check('A* path length equals cost + 1', trace.path.length === 27, `len=${trace.path.length}`)
  check('A* path starts at the start cell', trace.path[0] === idx(1, 1, 20))
  check('A* path ends at the goal cell', trace.path[trace.path.length - 1] === idx(18, 10, 20))
  check('A* explored fewer cells than the grid size', trace.expanded < 20 * 12, `expanded=${trace.expanded}`)
}

// 2. every step of the returned path is a legal move
{
  const rng = makeRng(7)
  const grid = makeGrid(24, 18, 0.22, rng)
  grid.walls[idx(1, 16, 24)] = 0
  grid.walls[idx(22, 1, 24)] = 0
  const trace = aStar({ grid, start: { x: 1, y: 16 }, goal: { x: 22, y: 1 } })
  let legal = trace.found
  for (let i = 1; i < trace.path.length; i += 1) {
    const a = toXY(trace.path[i - 1], 24)
    const b = toXY(trace.path[i], 24)
    const dx = Math.abs(a.x - b.x)
    const dy = Math.abs(a.y - b.y)
    if (!((dx === 1 && dy === 0) || (dx === 0 && dy === 1)) || grid.walls[trace.path[i]]) legal = false
  }
  check('A* path consists only of adjacent, walkable cells', legal)
  const seen = new Set(trace.closed)
  check('A* closed set contains no duplicates', seen.size === trace.closed.length)
  let allDiscovered = true
  for (const c of trace.closed) if (trace.discoveredAt[c] < 0) allDiscovered = false
  check('every closed cell was first discovered', allDiscovered)
}

// 3. a full wall blocks the goal
{
  const cols = 15
  const rows = 9
  const grid = makeGrid(cols, rows, 0, makeRng(3))
  const wallX = 7
  for (let y = 0; y < rows; y += 1) grid.walls[idx(wallX, y, cols)] = 1
  const trace = aStar({ grid, start: { x: 1, y: 4 }, goal: { x: 13, y: 4 } })
  check('A* reports failure when the goal is walled off', !trace.found)
  check('A* returns no path when unsolved', trace.path.length === 0)
}

// 4. optimality vs an independent BFS/Dijkstra on many random grids
{
  const rng = makeRng(2026)
  let comparisons = 0
  let mismatches = 0
  let solutions = 0
  for (let trial = 0; trial < 300; trial += 1) {
    const cols = 8 + Math.floor(rng() * 18)
    const rows = 8 + Math.floor(rng() * 14)
    const grid = makeGrid(cols, rows, 0.1 + rng() * 0.25, rng)
    const start = { x: Math.floor(rng() * cols), y: Math.floor(rng() * rows) }
    const goal = { x: Math.floor(rng() * cols), y: Math.floor(rng() * rows) }
    grid.walls[idx(start.x, start.y, cols)] = 0
    grid.walls[idx(goal.x, goal.y, cols)] = 0

    const trace = aStar({ grid, start, goal })
    const reference = bfsDistance(grid, start, goal)
    comparisons += 1
    if (reference >= 0) solutions += 1
    if (trace.found !== reference >= 0) mismatches += 1
    else if (trace.found && Math.abs(pathCost(trace) - reference) > 1e-9) mismatches += 1
  }
  check(
    'A* matches BFS optimal cost on 300 random 4-way grids',
    mismatches === 0,
    `mismatches=${mismatches}/${comparisons}`,
  )
  check('the random-grid battery actually produced solvable mazes', solutions > 120, `solutions=${solutions}`)
}

// 5. diagonal movement with the octile heuristic stays optimal
{
  const rng = makeRng(99)
  let mismatches = 0
  for (let trial = 0; trial < 60; trial += 1) {
    const cols = 14
    const rows = 12
    const grid = makeGrid(cols, rows, 0.18, rng)
    const start = { x: 1, y: 1 }
    const goal = { x: cols - 2, y: rows - 2 }
    grid.walls[idx(1, 1, cols)] = 0
    grid.walls[idx(cols - 2, rows - 2, cols)] = 0
    const trace = aStar({ grid, start, goal, diagonal: true })
    const reference = dijkstra(grid, start, goal, true)
    const refSolved = reference !== Infinity
    if (trace.found !== refSolved) mismatches += 1
    else if (trace.found && Math.abs(pathCost(trace) - reference) > 1e-9) mismatches += 1
  }
  check('A* with octile heuristic matches Dijkstra on 8-way grids', mismatches === 0, `mismatches=${mismatches}`)
}

// 6. the heuristic is admissible: it never overestimates the true remaining cost
{
  const rng = makeRng(4242)
  let overestimates = 0
  for (let trial = 0; trial < 100; trial += 1) {
    const cols = 16
    const rows = 16
    const grid = makeGrid(cols, rows, 0.15, rng)
    const goal = { x: cols - 2, y: rows - 2 }
    grid.walls[idx(1, 1, cols)] = 0
    grid.walls[idx(goal.x, goal.y, cols)] = 0
    const trace = aStar({ grid, start: { x: 1, y: 1 }, goal })
    if (!trace.found) continue
    // h at every closed node must not exceed its true cost to the goal
    for (const c of trace.closed) {
      const trueCost = dijkstra(grid, toXY(c, cols), goal, false)
      if (trueCost === Infinity) continue
      if (heuristic(toXY(c, cols), goal, false) > trueCost + 1e-9) overestimates += 1
    }
  }
  check('Manhattan heuristic never overestimates (admissible)', overestimates === 0, `overestimates=${overestimates}`)
}

// 7. the expansion cap is respected
{
  const grid = makeGrid(60, 60, 0, makeRng(5))
  for (let x = 0; x < 60; x += 2) for (let y = 0; y < 60; y += 1) grid.walls[idx(x, y, 60)] = 1
  const trace = aStar({ grid, start: { x: 1, y: 0 }, goal: { x: 59, y: 59 }, maxExpansions: 250 })
  check('A* honours maxExpansions', trace.closed.length <= 250, `closed=${trace.closed.length}`)
}

// 8. a walled start or goal is rejected rather than crashing
{
  const grid = makeGrid(6, 6, 0, makeRng(11))
  grid.walls[idx(2, 2, 6)] = 1
  const trace = aStar({ grid, start: { x: 2, y: 2 }, goal: { x: 5, y: 5 } })
  check('A* rejects a blocked start cell', !trace.found && trace.path.length === 0)
}

/* ------------------------------------------------- Q-learning tests */

// 9. the maze used by the demo is actually solvable
{
  const learner = new QLearner(DEFAULT_CONFIG)
  const grid: Grid = { cols: learner.cols, rows: learner.rows, walls: learner.walls }
  const d = bfsDistance(grid, learner.start, learner.goal)
  check('the demo maze has a route from start to goal', d > 0, `distance=${d}`)
  check('the demo start cell is walkable', learner.walls[learner.startIdx] === 0)
  check('the demo goal cell is walkable', learner.walls[learner.goalIdx] === 0)
}

// 10. the tabular update matches the Q-learning rule exactly
{
  const learner = new QLearner({ ...DEFAULT_CONFIG, seed: 12345 })
  let worstError = 0
  let terminalSteps = 0
  let terminalError = 0
  for (let i = 0; i < 4000; i += 1) {
    // in-place tabular Q-learning bootstraps from the table as it stood before
    // this transition, so the reference reads the pre-step snapshot
    const snapshot = learner.q.slice()
    const out = learner.step()
    let bestNext = -Infinity
    for (let a = 0; a < 4; a += 1) bestNext = Math.max(bestNext, snapshot[out.to * 4 + a])
    const oldQ = snapshot[out.from * 4 + out.action]
    // a genuine terminal transition drops the bootstrap term entirely
    const expected = out.reachedGoal
      ? oldQ + learner.cfg.alpha * (out.reward - oldQ)
      : oldQ + learner.cfg.alpha * (out.reward + learner.cfg.gamma * bestNext - oldQ)
    const actual = learner.q[out.from * 4 + out.action]
    worstError = Math.max(worstError, Math.abs(expected - actual))
    if (out.reachedGoal) {
      terminalSteps += 1
      terminalError = Math.max(terminalError, Math.abs(expected - actual))
    }
  }
  check('Q-learning update matches the textbook rule on every step', worstError < 1e-9, `worstError=${worstError}`)
  check('the run actually reached the goal at least once', terminalSteps > 0, `terminalSteps=${terminalSteps}`)
  check('terminal transitions drop the bootstrap term', terminalError < 1e-9)
}

/** Runs the learner until it has finished `episodes` episodes (or a step cap). */
function train(learner: QLearner, episodes: number, stepCap = 2_000_000): number {
  const start = learner.episode
  let steps = 0
  while (learner.episode - start < episodes && steps < stepCap) {
    learner.step()
    steps += 1
  }
  return steps
}

// 11. the greedy policy converges to a working route
{
  const learner = new QLearner(DEFAULT_CONFIG)
  const steps = train(learner, 1500)
  check('epsilon decays to its floor', approx(learner.epsilon, DEFAULT_CONFIG.epsilonMin), `epsilon=${learner.epsilon}`)
  check('training needed a plausible number of steps', steps > 10_000 && steps < 400_000, `steps=${steps}`)
  check('most late episodes are successful', learner.successes / learner.episode > 0.6, `successes=${learner.successes}/${learner.episode}`)

  let cell = learner.startIdx
  let walked = 0
  const limit = 400
  while (cell !== learner.goalIdx && walked < limit) {
    const a = learner.greedyAction(cell)
    const nx = (cell % learner.cols) + ACTIONS[a].dx
    const ny = ((cell / learner.cols) | 0) + ACTIONS[a].dy
    const ni = ny * learner.cols + nx
    if (nx < 0 || ny < 0 || nx >= learner.cols || ny >= learner.rows || learner.walls[ni]) break
    cell = ni
    walked += 1
  }
  check('the learned greedy policy walks start -> goal without exploring', cell === learner.goalIdx, `stopped after ${walked} steps`)
  check('the learned route is not absurdly long', walked > 0 && walked <= 60, `steps=${walked}`)
  check('a successful episode was recorded', learner.bestEpisodeSteps !== null && learner.bestEpisodeSteps! > 0)
  check(
    'value has propagated back to the start cell',
    learner.bestQ(learner.startIdx) > 0.05,
    `bestQ(start)=${learner.bestQ(learner.startIdx).toFixed(3)}`,
  )
  check('cells adjacent to the goal carry high value', (() => {
    const g = learner.goalIdx
    const nbrs = [g - 1, g + 1, g - learner.cols, g + learner.cols]
    return nbrs.some((n) => n >= 0 && n < learner.cols * learner.rows && !learner.walls[n] && learner.bestQ(n) > 0.5)
  })())
  const policy = learner.policy()
  check('the policy array covers every cell', policy.length === learner.cols * learner.rows)
  const values = learner.values()
  check('the value array covers every cell', values.length === learner.cols * learner.rows)
}

// 12. same seed, same result - the demo is reproducible
{
  const a = new QLearner({ ...DEFAULT_CONFIG, seed: 777 })
  const b = new QLearner({ ...DEFAULT_CONFIG, seed: 777 })
  for (let i = 0; i < 3000; i += 1) {
    a.step()
    b.step()
  }
  let identical = true
  for (let i = 0; i < a.q.length; i += 1) {
    if (a.q[i] !== b.q[i]) {
      identical = false
      break
    }
  }
  check('identical seeds produce identical Q tables', identical)
}

// 13. reset really forgets
{
  const learner = new QLearner(DEFAULT_CONFIG)
  for (let i = 0; i < 500; i += 1) learner.step()
  learner.reset()
  let allZero = true
  for (let i = 0; i < learner.q.length; i += 1) if (learner.q[i] !== 0) allZero = false
  check('reset clears every Q value', allZero)
  check('reset restores epsilon', approx(learner.epsilon, DEFAULT_CONFIG.epsilonStart))
  check('reset restores the agent to the start cell', learner.agent === learner.startIdx)
  check('reset clears the episode counter', learner.episode === 0)
}

// 14. wall bumps are penalised and do not teleport the agent
{
  const learner = new QLearner({ ...DEFAULT_CONFIG, seed: 4242 })
  learner.epsilon = 1
  let bumps = 0
  let badMove = 0
  for (let i = 0; i < 6000; i += 1) {
    const from = learner.agent
    const out = learner.step()
    if (out.hitWall) {
      bumps += 1
      if (out.to !== from) badMove += 1
    } else if (out.to === from && !out.reachedGoal) {
      badMove += 1
    }
  }
  check('wall collisions occur while exploring', bumps > 0, `bumps=${bumps}`)
  check('a wall collision never moves the agent', badMove === 0, `badMoves=${badMove}`)
}

// 15. rewards add up: total reward equals the sum of the episode rewards
{
  const learner = new QLearner({ ...DEFAULT_CONFIG, seed: 31 })
  let sum = 0
  let lastEpisode = 0
  for (let i = 0; i < 3000; i += 1) {
    const before = learner.episode
    const out = learner.step()
    sum += out.reward
    if (learner.episode !== before) lastEpisode = learner.lastEpisode?.reward ?? 0
  }
  check('total reward equals the sum of per-step rewards', approx(learner.totalReward, sum, 1e-6), `${learner.totalReward} vs ${sum}`)
  check('episode and total counters stay consistent', learner.episode > 0 && Number.isFinite(lastEpisode))
}

// 16. learning actually improves: the short-run average must beat the first episodes
{
  const learner = new QLearner({ ...DEFAULT_CONFIG, seed: 8675309 })
  const first10: number[] = []
  const last10: number[] = []
  const record = (target: number[]) => {
    let n = 0
    while (n < 10) {
      const before = learner.episode
      learner.step()
      if (learner.episode !== before) {
        target.push(learner.lastEpisode?.steps ?? learner.cfg.rewards.maxStepsPerEpisode)
        n += 1
      }
    }
  }
  record(first10)
  train(learner, 900)
  record(last10)
  const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length
  check('episodes get shorter as learning proceeds', avg(last10) < avg(first10) * 0.7, `first=${avg(first10).toFixed(1)} last=${avg(last10).toFixed(1)}`)
}

/* -------------------------------------------------------- maze sanity */

{
  const widths = new Set(DEFAULT_MAZE.map((r) => r.length))
  check('every maze row has the same width', widths.size === 1, `widths=${[...widths].join(',')}`)
  check('the maze contains walls and open space', DEFAULT_MAZE.some((r) => r.includes('#')) && DEFAULT_MAZE.some((r) => r.includes('.')))
}

/* ------------------------------------------------ finite state machine */

// 17. the transition table is well formed
{
  const valid = new Set<string>(NPC_STATES)
  let badTargets = 0
  let selfLoops = 0
  for (const r of RULES) {
    if (!valid.has(r.from) || !valid.has(r.to)) badTargets += 1
    if (r.from === r.to) selfLoops += 1
  }
  check('every rule names valid source and destination states', badTargets === 0, `bad=${badTargets}`)
  check('no rule is a self-loop', selfLoops === 0, `selfLoops=${selfLoops}`)

  const edges = distinctEdges()
  const reachable = new Set<string>(['Idle'])
  for (let pass = 0; pass < NPC_STATES.length + 1; pass += 1) {
    for (const e of edges) if (reachable.has(e.from)) reachable.add(e.to)
  }
  const unreachable = NPC_STATES.filter((s) => !reachable.has(s))
  check('every state is reachable from Idle', unreachable.length === 0, `unreachable=${unreachable.join(',')}`)

  const withExit = NPC_STATES.filter((s) => rulesFrom(s).length > 0)
  check('every state has at least one outgoing transition', withExit.length === NPC_STATES.length)

  const sameTriggerTargets = new Map<string, Set<string>>()
  for (const r of RULES) {
    const key = `${r.from}|${r.trigger}`
    const set = sameTriggerTargets.get(key) ?? new Set<string>()
    set.add(r.to)
    sameTriggerTargets.set(key, set)
  }
  let contradictory = 0
  for (const set of sameTriggerTargets.values()) if (set.size > 1) contradictory += 1
  check('no trigger maps to two different targets from the same state', contradictory === 0, `pairs=${contradictory}`)
}

// 18. each priority rule fires exactly when it should
{
  const S = (over: Partial<Situation>): Situation => ({
    detected: false,
    inAttackRange: false,
    lowHealth: false,
    healthFull: false,
    timeInState: 0,
    timeSinceLost: Infinity,
    ...over,
  })

  check('Patrol + spotted player -> Alert', transition('Patrol', S({ detected: true, timeSinceLost: 0 })).state === 'Alert')
  check(
    'Alert + alarm raised -> Chase',
    transition('Alert', S({ detected: true, timeInState: 1, timeSinceLost: 0 })).state === 'Chase',
  )
  check(
    'Alert + trail lost -> back to Patrol',
    transition('Alert', S({ detected: false, timeSinceLost: 5 })).state === 'Patrol',
  )
  check(
    'Chase + target close -> Attack',
    transition('Chase', S({ detected: true, inAttackRange: true, timeSinceLost: 0 })).state === 'Attack',
  )
  check(
    'Attack + target out of reach -> Chase',
    transition('Attack', S({ detected: true, inAttackRange: false, timeSinceLost: 0 })).state === 'Chase',
  )
  check('Chase + briefly lost -> Alert (search, not patrol)', transition('Chase', S({ timeSinceLost: 1.5 })).state === 'Alert')
  check('Idle stays Idle while calm and fresh', transition('Idle', S({ timeInState: 0.2 })).state === 'Idle')
  check('Idle starts patrolling once bored', transition('Idle', S({ timeInState: 2 })).state === 'Patrol')
  check('Idle + wounded does not engage', transition('Idle', S({ detected: true, lowHealth: true, timeSinceLost: 0 })).state === 'Idle')
  check('wounded Patrol breaks off', transition('Patrol', S({ detected: true, lowHealth: true })).state === 'Idle')
  check('wounded Attack breaks off', transition('Attack', S({ detected: true, inAttackRange: true, lowHealth: true })).state === 'Idle')
  check('Idle + recovered -> Patrol', transition('Idle', S({ healthFull: true, timeInState: 1 })).state === 'Patrol')

  // priority: the wounded break-off must beat the in-range attack rule
  const woundedInRange = transition('Attack', S({ inAttackRange: true, lowHealth: true, detected: true }))
  check('the low-health rule outranks everything else', woundedInRange.state === 'Idle', `got ${woundedInRange.state}`)
  check('the winning rule is reported back for the log', woundedInRange.rule?.trigger === 'low health')

  // determinism
  const a = transition('Chase', S({ detected: true }))
  const b = transition('Chase', S({ detected: true }))
  check('transition() is deterministic', a.state === b.state && a.rule?.label === b.rule?.label)
}

// 19. a scripted encounter produces the expected state sequence
{
  const script: { name: string; sit: Partial<Situation> }[] = [
    { name: 'calm start', sit: { timeInState: 0.2 } },
    { name: 'still calm', sit: { timeInState: 1.9 } },
    { name: 'player steps into view', sit: { detected: true, timeInState: 0.1, timeSinceLost: 0 } },
    { name: 'alarm resolves', sit: { detected: true, timeInState: 0.9, timeSinceLost: 0 } },
    { name: 'player dashes away', sit: { detected: true, inAttackRange: false, timeSinceLost: 0 } },
    { name: 'guard closes in', sit: { detected: true, inAttackRange: true, timeSinceLost: 0 } },
    { name: 'player breaks line of sight', sit: { detected: true, inAttackRange: false, timeSinceLost: 0 } },
    { name: 'long gone', sit: { timeSinceLost: 4 } },
    { name: 'wounded, breaks off', sit: { lowHealth: true, timeSinceLost: 4 } },
    { name: 'patched up', sit: { healthFull: true, timeSinceLost: 6, timeInState: 1 } },
  ]
  const base: Situation = {
    detected: false,
    inAttackRange: false,
    lowHealth: false,
    healthFull: false,
    timeInState: 0,
    timeSinceLost: Infinity,
  }
  let state: NpcState = 'Idle'
  const seen: NpcState[] = [state]
  const triggers: string[] = []
  for (const stepDef of script) {
    const res = transition(state, { ...base, ...stepDef.sit })
    if (res.rule) triggers.push(res.rule.trigger)
    state = res.state
    seen.push(state)
  }
  // Idle holds until bored, then Patrol -> Alert -> Chase -> (closes in) Attack,
  // breaks off when the target escapes, searches, gives up, is wounded, recovers.
  const expected: NpcState[] = [
    'Idle',
    'Patrol',
    'Alert',
    'Chase',
    'Chase',
    'Attack',
    'Chase',
    'Alert',
    'Idle',
    'Patrol',
  ]
  check(
    'the scripted encounter walks the expected state sequence',
    seen.slice(1).join('>') === expected.join('>'),
    `got ${seen.slice(1).join('>')}`,
  )
  check('the encounter logged real triggers', triggers.length >= 6, `triggers=${triggers.length}`)
}

// 20. line of sight respects wall rectangles
{
  const walls = [{ x: 40, y: 0, w: 20, h: 100 }]
  check('line of sight is blocked by a wall', !hasLineOfSight({ x: 0, y: 50 }, { x: 100, y: 50 }, walls))
  check('line of sight is clear around a wall', hasLineOfSight({ x: 0, y: 150 }, { x: 100, y: 150 }, walls))
  check('point-in-rect detects containment', pointInRect({ x: 50, y: 50 }, walls[0]))
  check('point-in-rect rejects outside points', !pointInRect({ x: 10, y: 50 }, walls[0]))
  check('distance is euclidean', approx(dist({ x: 0, y: 0 }, { x: 3, y: 4 }), 5))
}

/* ------------------------------------------------------- arena geometry */

// 21. the arena layout cannot trap the guard or spawn the player in a wall
{
  const GUARD_R = 14
  const PLAYER_R = 12
  const trapped = PATROL_ROUTE.filter((wp) => blockedAt(wp, GUARD_R, ARENA_WALLS))
  check('no patrol waypoint sits inside a wall', trapped.length === 0, `trapped=${JSON.stringify(trapped)}`)
  check('the guard does not spawn inside a wall', !blockedAt(GUARD_START, GUARD_R, ARENA_WALLS))
  check('the player does not spawn inside a wall', !blockedAt(PLAYER_START, PLAYER_R, ARENA_WALLS))
  check('the patrol route is a usable loop', PATROL_ROUTE.length >= 6)

  // every leg of the circuit must be walkable in a straight line
  const blockedLegs: string[] = []
  for (let i = 0; i < PATROL_ROUTE.length; i += 1) {
    const a = PATROL_ROUTE[i]
    const b = PATROL_ROUTE[(i + 1) % PATROL_ROUTE.length]
    if (!hasLineOfSight(a, b, ARENA_WALLS, 160)) blockedLegs.push(`${i}->${(i + 1) % PATROL_ROUTE.length}`)
  }
  check('every patrol leg is clear of walls', blockedLegs.length === 0, `blocked legs: ${blockedLegs.join(', ')}`)

  // spawns must be inside the world bounds
  const inBounds = (p: { x: number; y: number }, r: number) =>
    p.x >= r && p.y >= r && p.x <= ARENA_W - r && p.y <= ARENA_H - r
  check('the guard spawns inside the arena', inBounds(GUARD_START, GUARD_R))
  check('the player spawns inside the arena', inBounds(PLAYER_START, PLAYER_R))
}

// 22. the guard actually completes a full patrol lap (this is the regression test
//     for the bug where it walked into a wall and stood there forever)
{
  const dt = 1 / 60
  const speed = 96
  const R = 14
  let pos = { ...GUARD_START }
  let wpIdx = 1
  let stuckFor = 0
  const visited = new Set<number>([0])
  const timeLimit = 120
  let t = 0

  while (t < timeLimit && visited.size < PATROL_ROUTE.length) {
    const wp = PATROL_ROUTE[wpIdx]
    const d = Math.hypot(wp.x - pos.x, wp.y - pos.y)
    if (d < 26) {
      visited.add(wpIdx)
      wpIdx = (wpIdx + 1) % PATROL_ROUTE.length
      stuckFor = 0
      continue
    }
    const ang = Math.atan2(wp.y - pos.y, wp.x - pos.x)
    const before = { ...pos }
    pos = moveWithCollision(pos, Math.cos(ang) * speed * dt, Math.sin(ang) * speed * dt, R, ARENA_WALLS, ARENA_W, ARENA_H)
    const moved = Math.hypot(pos.x - before.x, pos.y - before.y)
    if (moved < speed * dt * 0.4) {
      stuckFor += dt
      const side = ang + Math.PI / 2
      pos = moveWithCollision(pos, Math.cos(side) * speed * dt, Math.sin(side) * speed * dt, R, ARENA_WALLS, ARENA_W, ARENA_H)
      if (stuckFor > 0.7) {
        wpIdx = (wpIdx + 1) % PATROL_ROUTE.length
        stuckFor = 0
      }
    } else {
      stuckFor = 0
    }
    t += dt
  }

  check(
    'the guard reaches every waypoint on the patrol circuit',
    visited.size === PATROL_ROUTE.length,
    `visited ${visited.size}/${PATROL_ROUTE.length} in ${t.toFixed(1)}s`,
  )
  check('the lap finishes in a sensible time', t < 60, `lap took ${t.toFixed(1)}s`)
  check('the guard never ends up inside a wall while patrolling', !blockedAt(pos, R, ARENA_WALLS))
}

/* ------------------------------------------------------- cover-art trails */
// The decorative search trail on the first and last slides must route around
// the wall blocks, not through them, and must still run from the marker that
// represents the player to the marker that represents the goal.
{
  const cases: { name: string; trail: Vec[]; walls: Rect[]; from: Vec; to: Vec }[] = [
    { name: 'cover', trail: COVER_TRAIL, walls: COVER_WALLS, from: COVER_PLAYER, to: COVER_GOAL },
    { name: 'closing slide', trail: END_TRAIL, walls: END_WALLS, from: END_START, to: END_GOAL },
  ]

  for (const { name, trail, walls, from, to } of cases) {
    check(`the ${name} trail has at least two legs`, trail.length >= 2, `points=${trail.length}`)
    check(`the ${name} trail is orthogonal`, trail.slice(1).every((p, i) => p[0] === trail[i][0] || p[1] === trail[i][1]))
    check(`the ${name} trail starts on the player marker`, trail[0][0] === from[0] && trail[0][1] === from[1])
    const last = trail[trail.length - 1]
    check(`the ${name} trail ends on the goal marker`, last[0] === to[0] && last[1] === to[1])

    const inWall = trail.filter((p) => pointInWalls(p, walls))
    check(`no ${name} waypoint sits inside a wall`, inWall.length === 0, `inside=${JSON.stringify(inWall)}`)
    check(`no ${name} leg crosses a wall`, !trailHitsWalls(trail, walls), `trail=${pathD(trail)}`)
    check(`no marker on the ${name} art sits inside a wall`, !pointInWalls(from, walls) && !pointInWalls(to, walls))
    check(`the ${name} art has walls to route around`, walls.length >= 3)
  }
}

// 2b. the cover art's pursuer: the trail must not run through the enemy, its
//     glow, or the vision cone it is looking down
{
  const bodyR = COVER_ENEMY.body
  const glowR = COVER_ENEMY.glow
  const centre: Vec = [COVER_ENEMY.x, COVER_ENEMY.y]

  check('the pursuer is a triangle-plus-body, not a stray point', COVER_ENEMY_CONE.length === 3 && bodyR > 0)
  check('the pursuer does not stand inside a wall', !pointInWalls(centre, COVER_WALLS), `at ${JSON.stringify(centre)}`)
  check(
    'no cover leg crosses the pursuer itself',
    !trailHitsCircle(COVER_TRAIL, centre, bodyR),
    `trail=${pathD(COVER_TRAIL)}`,
  )
  check(
    'no cover leg crosses the pursuer glow',
    !trailHitsCircle(COVER_TRAIL, centre, glowR),
    `trail=${pathD(COVER_TRAIL)}`,
  )
  check(
    'no cover leg runs through the vision cone',
    !trailHitsPolygon(COVER_TRAIL, COVER_ENEMY_CONE),
    `trail=${pathD(COVER_TRAIL)}`,
  )
  check('no cover waypoint sits in the vision cone', !COVER_TRAIL.some((p) => pointInPolygon(p, COVER_ENEMY_CONE)))
  check('the pursuer is inside the art frame', centre[0] > 0 && centre[1] > 0 && centre[0] < 860 && centre[1] < 1000)
}

/* ------------------------------------------------------------- report */

console.log(`\n  algorithm verification: ${passed} passed, ${failed} failed\n`)
if (failed > 0) {
  for (const f of failures) console.log(`  FAIL  ${f}`)
  console.log('')
  process.exit(1)
}
console.log('  all checks passed\n')
