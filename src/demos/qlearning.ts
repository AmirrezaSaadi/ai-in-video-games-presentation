/* =====================================================================
   Tabular Q-learning on a small grid world - plain, unoptimised and
   honest about what it is: an educational simulation of the reinforcement
   learning loop, not a production game AI system.

   Q(s, a) <- Q(s, a) + alpha * [ r + gamma * max_a' Q(s', a') - Q(s, a) ]

   Q is stored as a flat Float64Array of size rows * cols * actions, so the
   whole table can be scanned to draw the learned value function and policy.
   ===================================================================== */

export type Pt = { x: number; y: number }

export type Action = { name: string; dx: number; dy: number }

export const ACTIONS: readonly Action[] = [
  { name: 'Up', dx: 0, dy: -1 },
  { name: 'Right', dx: 1, dy: 0 },
  { name: 'Down', dx: 0, dy: 1 },
  { name: 'Left', dx: -1, dy: 0 },
] as const

/**
 * A hand-authored 16x9 maze. '#' is a wall, '.' is walkable.
 * The layout has two routes to the goal plus two dead-end pockets, which is
 * enough to make the learned value function visually interesting.
 */
export const DEFAULT_MAZE: readonly string[] = [
  '................',
  '..####...####...',
  '..#........#....',
  '..#..###...#....',
  '.....#.#........',
  '.....###....##..',
  '........##..##..',
  '..##............',
  '................',
]

export type RewardConfig = {
  /** Reward for stepping onto the goal tile. Ends the episode. */
  goal: number
  /** Small cost per step, so the agent prefers short routes. */
  step: number
  /** Cost for walking into a wall (the agent stays where it is). */
  wall: number
  /** Trajectory length that ends the episode as a failure. */
  maxStepsPerEpisode: number
}

export const DEFAULT_REWARDS: RewardConfig = {
  goal: 1,
  step: -0.02,
  wall: -0.2,
  maxStepsPerEpisode: 150,
}

export type LearnerConfig = {
  maze?: readonly string[]
  start?: Pt
  goal?: Pt
  alpha: number
  gamma: number
  /** Epsilon at episode 0 (fully exploring). */
  epsilonStart: number
  epsilonMin: number
  /** Multiplied into epsilon once per finished episode. */
  epsilonDecay: number
  rewards: RewardConfig
  seed?: number
}

export const DEFAULT_CONFIG: LearnerConfig = {
  alpha: 0.3,
  gamma: 0.94,
  epsilonStart: 1,
  epsilonMin: 0.05,
  epsilonDecay: 0.99,
  rewards: DEFAULT_REWARDS,
  seed: 20260101,
}

/** Deterministic 32-bit LCG - keeps a demo run reproducible. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

export type StepOutcome = {
  from: number
  to: number
  action: number
  reward: number
  hitWall: boolean
  reachedGoal: boolean
  timeout: boolean
  /** 0 when the episode continues, otherwise 1 (terminal target). */
  terminal: number
}

export class QLearner {
  readonly cols: number
  readonly rows: number
  readonly walls: Uint8Array
  readonly startIdx: number
  readonly goalIdx: number
  readonly start: Pt
  readonly goal: Pt
  readonly cfg: LearnerConfig

  /** Q values, action-major: index = (cell * 4) + action. */
  readonly q: Float64Array
  /** How many times each cell has been visited - drives the heat map. */
  readonly visits: Uint32Array

  episode = 0
  episodeStep = 0
  epsilon: number
  reward = 0
  /** Reward accumulated in the current episode. */
  episodeReward = 0
  /** Reward accumulated over the whole run. */
  totalReward = 0
  agent: number
  /** Best (shortest) successful episode so far, in steps. */
  bestEpisodeSteps: number | null = null
  successes = 0
  /** Most recent episode result, for the readout. */
  lastEpisode: { steps: number; reward: number; reached: boolean } | null = null

  private rng: () => number

  constructor(cfg: LearnerConfig = DEFAULT_CONFIG) {
    const maze = cfg.maze ?? DEFAULT_MAZE
    this.cfg = cfg
    this.rows = maze.length
    this.cols = maze[0].length
    this.walls = new Uint8Array(this.cols * this.rows)
    for (let y = 0; y < this.rows; y += 1) {
      for (let x = 0; x < this.cols; x += 1) {
        this.walls[y * this.cols + x] = maze[y][x] === '#' ? 1 : 0
      }
    }
    this.start = cfg.start ?? { x: 1, y: this.rows - 1 }
    this.goal = cfg.goal ?? { x: this.cols - 2, y: 1 }
    this.startIdx = this.start.y * this.cols + this.start.x
    this.goalIdx = this.goal.y * this.cols + this.goal.x
    this.q = new Float64Array(this.cols * this.rows * ACTIONS.length)
    this.visits = new Uint32Array(this.cols * this.rows)
    this.epsilon = cfg.epsilonStart
    this.agent = this.startIdx
    this.rng = makeRng(cfg.seed ?? 1)
  }

  /** Clears all learned values and counters - a genuine reset of learning. */
  reset(): void {
    this.q.fill(0)
    this.visits.fill(0)
    this.episode = 0
    this.episodeStep = 0
    this.epsilon = this.cfg.epsilonStart
    this.reward = 0
    this.episodeReward = 0
    this.totalReward = 0
    this.agent = this.startIdx
    this.bestEpisodeSteps = null
    this.successes = 0
    this.lastEpisode = null
    this.rng = makeRng(this.cfg.seed ?? 1)
  }

  /** Puts the agent back at the start without forgetting anything. */
  startEpisode(): void {
    this.agent = this.startIdx
    this.episodeStep = 0
    this.episodeReward = 0
  }

  private qAt(cell: number, action: number): number {
    return this.q[cell * ACTIONS.length + action]
  }

  /** Highest Q value in a state - the "max over a' Q(s', a')" term. */
  bestQ(cell: number): number {
    let best = -Infinity
    for (let a = 0; a < ACTIONS.length; a += 1) {
      const v = this.qAt(cell, a)
      if (v > best) best = v
    }
    return best
  }

  /** Argmax over actions; ties resolve to the lowest action index. */
  greedyAction(cell: number): number {
    let bestA = 0
    let bestV = -Infinity
    for (let a = 0; a < ACTIONS.length; a += 1) {
      const v = this.qAt(cell, a)
      if (v > bestV) {
        bestV = v
        bestA = a
      }
    }
    return bestA
  }

  /** Epsilon-greedy: explore with probability epsilon, otherwise exploit. */
  chooseAction(): { action: number; exploratory: boolean } {
    if (this.rng() < this.epsilon) {
      return { action: Math.floor(this.rng() * ACTIONS.length), exploratory: true }
    }
    return { action: this.greedyAction(this.agent), exploratory: false }
  }

  private move(cell: number, action: number): { cell: number; hitWall: boolean } {
    const a = ACTIONS[action]
    const x = (cell % this.cols) + a.dx
    const y = ((cell / this.cols) | 0) + a.dy
    if (x < 0 || y < 0 || x >= this.cols || y >= this.rows) return { cell, hitWall: true }
    const ni = y * this.cols + x
    if (this.walls[ni]) return { cell, hitWall: true }
    return { cell: ni, hitWall: false }
  }

  /**
   * One environment transition plus the Q update for the transition just
   * taken. Terminal transitions are handled by dropping the bootstrap term,
   * so reaching the goal is not treated as if the run continued.
   */
  step(): StepOutcome {
    const from = this.agent
    const { action } = this.chooseAction()
    const { cell: to, hitWall } = this.move(from, action)

    let reward = this.cfg.rewards.step
    if (hitWall) reward += this.cfg.rewards.wall

    const reachedGoal = to === this.goalIdx
    if (reachedGoal) reward += this.cfg.rewards.goal

    // the episode also ends if the trajectory limit is hit
    const timeout = !reachedGoal && this.episodeStep + 1 >= this.cfg.rewards.maxStepsPerEpisode
    const terminal = reachedGoal || timeout ? 1 : 0

    const oldQ = this.qAt(from, action)
    const bootstrap = terminal && reachedGoal ? 0 : this.cfg.gamma * this.bestQ(to)
    this.q[from * ACTIONS.length + action] = oldQ + this.cfg.alpha * (reward + bootstrap - oldQ)

    this.agent = to
    this.visits[to] += 1
    this.episodeStep += 1
    this.episodeReward += reward
    this.totalReward += reward
    this.reward = reward

    if (reachedGoal || timeout) {
      this.lastEpisode = { steps: this.episodeStep, reward: this.episodeReward, reached: reachedGoal }
      if (reachedGoal) {
        this.successes += 1
        if (this.bestEpisodeSteps === null || this.episodeStep < this.bestEpisodeSteps) {
          this.bestEpisodeSteps = this.episodeStep
        }
      }
      this.episode += 1
      this.epsilon = Math.max(this.cfg.epsilonMin, this.epsilon * this.cfg.epsilonDecay)
      this.startEpisode()
    }

    return { from, to, action, reward, hitWall, reachedGoal, timeout, terminal }
  }

  /** Max Q per cell - the tabular value function, for the heat map. */
  values(): Float64Array {
    const out = new Float64Array(this.cols * this.rows)
    for (let i = 0; i < out.length; i += 1) out[i] = this.bestQ(i)
    return out
  }

  /** Greedy action per cell - the learned policy, for the arrow overlay. */
  policy(): Int8Array {
    const out = new Int8Array(this.cols * this.rows)
    for (let i = 0; i < out.length; i += 1) out[i] = this.greedyAction(i)
    return out
  }

  /** How confident the greedy policy is at a cell (max Q - 2nd best Q). */
  policyMargin(cell: number): number {
    let best = -Infinity
    let second = -Infinity
    for (let a = 0; a < ACTIONS.length; a += 1) {
      const v = this.qAt(cell, a)
      if (v > best) {
        second = best
        best = v
      } else if (v > second) {
        second = v
      }
    }
    return second === -Infinity ? 0 : best - second
  }
}
