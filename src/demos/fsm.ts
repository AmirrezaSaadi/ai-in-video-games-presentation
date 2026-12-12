/* =====================================================================
   A declarative finite state machine for an NPC guard.

   The transition table is data, not a nest of if-statements: each rule names
   its source state, the situation that fires it, and the destination state.
   Rules are evaluated in priority order, which is exactly the property that
   makes an FSM predictable - and exactly the property that makes it awkward
   to extend once the number of states grows.
   ===================================================================== */

export type NpcState = 'Idle' | 'Patrol' | 'Alert' | 'Chase' | 'Attack'

export const NPC_STATES: readonly NpcState[] = ['Idle', 'Patrol', 'Alert', 'Chase', 'Attack'] as const

export type Trigger =
  | 'calm'
  | 'begin patrolling'
  | 'player detected'
  | 'alarm raised'
  | 'player in attack range'
  | 'player out of attack range'
  | 'player lost'
  | 'low health'
  | 'health recovered'

/** Everything the machine is allowed to look at when deciding. */
export type Situation = {
  /** Player is inside the guard's cone of vision with clear line of sight. */
  detected: boolean
  /** Euclidean distance to the player is within attack range. */
  inAttackRange: boolean
  /** Guard health below the retreat threshold. */
  lowHealth: boolean
  /** Guard health back at full. */
  healthFull: boolean
  /** Seconds spent in the current state. */
  timeInState: number
  /** Seconds since the player was last seen (or Infinity while never seen). */
  timeSinceLost: number
}

export type Rule = {
  from: NpcState
  /** Human-readable name for the rule, shown in the demo log. */
  label: string
  trigger: Trigger
  when: (s: Situation) => boolean
  to: NpcState
}

/** Thresholds - kept in one place so the demo and the tests agree. */
export const FSM = {
  /** How long the guard waits before starting a patrol. */
  idleToPatrol: 1.4,
  /** How long the alarm takes to resolve into a pursuit. */
  alertToChase: 0.7,
  /** How long the guard looks for the player before giving up. */
  searchGiveUp: 2.2,
  /** Health fraction below which the guard breaks off and regroups. */
  lowHealthAt: 0.3,
} as const

/**
 * Rules in priority order. The first rule whose `from` matches the current
 * state and whose `when` returns true wins.
 */
export const RULES: readonly Rule[] = [
  {
    from: 'Patrol',
    label: 'wounded - break off',
    trigger: 'low health',
    when: (s) => s.lowHealth,
    to: 'Idle',
  },
  {
    from: 'Alert',
    label: 'wounded - break off',
    trigger: 'low health',
    when: (s) => s.lowHealth,
    to: 'Idle',
  },
  {
    from: 'Chase',
    label: 'wounded - break off',
    trigger: 'low health',
    when: (s) => s.lowHealth,
    to: 'Idle',
  },
  {
    from: 'Attack',
    label: 'wounded - break off',
    trigger: 'low health',
    when: (s) => s.lowHealth,
    to: 'Idle',
  },
  {
    from: 'Attack',
    label: 'target moved out of range',
    trigger: 'player out of attack range',
    when: (s) => !s.inAttackRange,
    to: 'Chase',
  },
  {
    from: 'Chase',
    label: 'target in attack range',
    trigger: 'player in attack range',
    when: (s) => s.inAttackRange,
    to: 'Attack',
  },
  {
    from: 'Patrol',
    label: 'player spotted',
    trigger: 'player detected',
    when: (s) => s.detected,
    to: 'Alert',
  },
  {
    from: 'Idle',
    label: 'player spotted',
    trigger: 'player detected',
    when: (s) => s.detected && !s.lowHealth,
    to: 'Alert',
  },
  {
    from: 'Alert',
    label: 'lost the trail',
    trigger: 'player lost',
    when: (s) => !s.detected && s.timeSinceLost > FSM.searchGiveUp,
    to: 'Patrol',
  },
  {
    from: 'Chase',
    label: 'lost the trail',
    trigger: 'player lost',
    when: (s) => !s.detected && s.timeSinceLost > 0.9,
    to: 'Alert',
  },
  {
    from: 'Alert',
    label: 'alarm raised',
    trigger: 'alarm raised',
    when: (s) => s.detected && s.timeInState > FSM.alertToChase,
    to: 'Chase',
  },
  {
    from: 'Idle',
    label: 'recovered',
    trigger: 'health recovered',
    when: (s) => s.healthFull && s.timeInState > 0.6 && !s.detected,
    to: 'Patrol',
  },
  {
    from: 'Idle',
    label: 'nothing to report',
    trigger: 'begin patrolling',
    when: (s) => s.timeInState > FSM.idleToPatrol && !s.detected,
    to: 'Patrol',
  },
] as const

export type TransitionResult = { state: NpcState; rule: Rule | null }

/** Applies the first matching rule. Returns the same state when nothing fires. */
export function transition(current: NpcState, situation: Situation): TransitionResult {
  for (const rule of RULES) {
    if (rule.from !== current) continue
    if (rule.when(situation)) return { state: rule.to, rule }
  }
  return { state: current, rule: null }
}

/** All rules that can fire from a given state - used to draw the diagram. */
export function rulesFrom(state: NpcState): readonly Rule[] {
  return RULES.filter((r) => r.from === state && r.trigger !== 'calm')
}

/** Every distinct edge in the machine, for the transition diagram. */
export function distinctEdges(): { from: NpcState; to: NpcState; labels: string[] }[] {
  const map = new Map<string, { from: NpcState; to: NpcState; labels: string[] }>()
  for (const r of RULES) {
    if (r.trigger === 'calm') continue
    const key = `${r.from}->${r.to}`
    const existing = map.get(key)
    if (existing) {
      if (!existing.labels.includes(r.label)) existing.labels.push(r.label)
    } else {
      map.set(key, { from: r.from, to: r.to, labels: [r.label] })
    }
  }
  return [...map.values()]
}

/* ------------------------------------------------------------ kinematics */

export type Vec = { x: number; y: number }

export function dist(a: Vec, b: Vec): number {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

/**
 * Line of sight against a list of axis-aligned wall rectangles.
 * Segments are sampled, which is plenty for the demo's scale.
 */
export function hasLineOfSight(from: Vec, to: Vec, walls: Rect[], samples = 48): boolean {
  for (let i = 1; i < samples; i += 1) {
    const t = i / samples
    const x = from.x + (to.x - from.x) * t
    const y = from.y + (to.y - from.y) * t
    for (const w of walls) {
      if (x >= w.x && x <= w.x + w.w && y >= w.y && y <= w.y + w.h) return false
    }
  }
  return true
}

export type Rect = { x: number; y: number; w: number; h: number }

export function pointInRect(p: Vec, r: Rect): boolean {
  return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h
}

/**
 * Axis-aligned circle-vs-rectangle test: true when a body of radius `r` centred
 * on `p` would overlap any wall. Shared with the test suite so the arena layout
 * is checked against the exact predicate the runtime uses.
 */
export function blockedAt(p: Vec, r: number, walls: Rect[]): boolean {
  for (const w of walls) {
    if (p.x + r > w.x && p.x - r < w.x + w.w && p.y + r > w.y && p.y - r < w.y + w.h) return true
  }
  return false
}

/** Axis-separated movement, so an agent slides along a wall instead of sticking. */
export function moveWithCollision(p: Vec, dx: number, dy: number, r: number, walls: Rect[], worldW: number, worldH: number): Vec {
  const out = { x: p.x, y: p.y }
  if (!blockedAt({ x: out.x + dx, y: out.y }, r, walls)) out.x += dx
  if (!blockedAt({ x: out.x, y: out.y + dy }, r, walls)) out.y += dy
  out.x = Math.min(Math.max(out.x, r), worldW - r)
  out.y = Math.min(Math.max(out.y, r), worldH - r)
  return out
}

/* --------------------------------------------------------------- arena layout
   Kept here rather than inside the React component so the geometry can be
   asserted in the test suite: every waypoint and both spawns must be clear of
   the walls, and every patrol leg must be wall-free, or the guard jams. */

export const ARENA_W = 1000
export const ARENA_H = 700

export const ARENA_WALLS: Rect[] = [
  { x: 200, y: 140, w: 44, h: 260 },
  { x: 380, y: 270, w: 280, h: 44 },
  { x: 740, y: 300, w: 44, h: 280 },
  { x: 430, y: 470, w: 240, h: 40 },
  { x: 120, y: 540, w: 200, h: 40 },
  { x: 600, y: 80, w: 44, h: 130 },
]

/** A closed patrol circuit that runs the perimeter lanes and clears every wall. */
export const PATROL_ROUTE: Vec[] = [
  { x: 90, y: 640 },
  { x: 340, y: 660 },
  { x: 700, y: 660 },
  { x: 920, y: 600 },
  { x: 920, y: 150 },
  { x: 700, y: 60 },
  { x: 300, y: 60 },
  { x: 70, y: 200 },
]

export const GUARD_START: Vec = { x: 90, y: 640 }
export const PLAYER_START: Vec = { x: 330, y: 200 }
