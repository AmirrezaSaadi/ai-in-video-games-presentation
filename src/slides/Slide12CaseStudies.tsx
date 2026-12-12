import { useState } from 'react'
import type { ReactNode } from 'react'
import { Cite, Figure, Slide, SlideHead } from '../components/primitives'
import { asset } from '../presentation/assets'

/* ------------------------------------------------ per-game visuals */

/** Pac-Man: four ghosts, four target tiles, one shared movement routine. */
function PacmanVisual() {
  const cell = 34
  const cols = 13
  const rows = 7
  const pac = { x: 6, y: 3 }
  const at = (x: number, y: number) => ({ x: 40 + x * cell + cell / 2, y: 40 + y * cell + cell / 2 })
  const targets = [
    { name: 'Blinky', rule: 'your tile', x: pac.x, y: pac.y, color: '#ff5470' },
    { name: 'Pinky', rule: '4 tiles ahead', x: pac.x + 4, y: pac.y, color: '#e879f9' },
    { name: 'Inky', rule: 'Blinky reflected', x: pac.x + 2, y: pac.y - 3, color: '#4cc9f0' },
    { name: 'Clyde', rule: 'chases until 8 tiles', x: pac.x - 4, y: pac.y + 2, color: '#f5b23e' },
  ]
  return (
    <svg viewBox={`0 0 ${cols * cell + 80} ${rows * cell + 80}`} className="diagram" style={{ width: '100%', height: 'auto' }} role="img" aria-label="Pac-Man and the four ghosts' target tiles">
      <rect x="40" y="40" width={cols * cell} height={rows * cell} fill="#05080e" stroke="rgba(160,190,235,0.16)" />
      <g stroke="rgba(160,190,235,0.09)" strokeWidth="1">
        {Array.from({ length: cols + 1 }, (_, i) => (
          <line key={`v${i}`} x1={40 + i * cell} y1="40" x2={40 + i * cell} y2={40 + rows * cell} />
        ))}
        {Array.from({ length: rows + 1 }, (_, i) => (
          <line key={`h${i}`} x1="40" y1={40 + i * cell} x2={40 + cols * cell} y2={40 + i * cell} />
        ))}
      </g>
      {/* Pac-Man */}
      <circle cx={at(pac.x, pac.y).x} cy={at(pac.x, pac.y).y} r={cell * 0.38} fill="#ffe066" />
      <text x={at(pac.x, pac.y).x} y={at(pac.x, pac.y).y + cell + 18} textAnchor="middle" fill="#ffe066" fontSize="13" style={{ fontFamily: 'var(--font-mono)' }}>
        PAC-MAN
      </text>
      {targets.map((t) => {
        const p = at(Math.max(0, Math.min(cols - 1, t.x)), Math.max(0, Math.min(rows - 1, t.y)))
        return (
          <g key={t.name}>
            <rect x={p.x - cell / 2 + 2} y={p.y - cell / 2 + 2} width={cell - 4} height={cell - 4} fill="none" stroke={t.color} strokeWidth="2" />
            <text x={p.x} y={p.y + 5} textAnchor="middle" fill={t.color} fontSize="13" style={{ fontFamily: 'var(--font-mono)' }}>
              {t.name[0]}
            </text>
            <text x={p.x} y={p.y + cell / 2 + 17} textAnchor="middle" fill={t.color} fontSize="12.5" style={{ fontFamily: 'var(--font-mono)' }}>
              {t.rule}
            </text>
          </g>
        )
      })}
      <text x="40" y="26" fill="#a6b6cf" fontSize="13" style={{ fontFamily: 'var(--font-mono)' }}>
        ONE MOVEMENT ROUTINE &middot; FOUR TARGET TILES
      </text>
    </svg>
  )
}

/** F.E.A.R.: planner over actions, three-state machine underneath. */
function FearVisual() {
  const box = (x: number, y: number, w: number, h: number, label: string, sub: string, accent: string) => (
    <g key={label}>
      <rect x={x} y={y} width={w} height={h} fill={`${accent}14`} stroke={accent} strokeWidth="1.4" />
      <text x={x + 14} y={y + 26} fill="#eaf1fb" fontSize="14.5" style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
        {label}
      </text>
      <text x={x + 14} y={y + 48} fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        {sub}
      </text>
    </g>
  )
  return (
    <svg viewBox="0 0 600 434" className="diagram" style={{ width: '100%', height: 'auto' }} role="img" aria-label="F.E.A.R. architecture: perception, goal set, planner, action set and a three-state machine">
      <defs>
        <marker id="fear-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="rgba(160,190,235,0.6)" />
        </marker>
      </defs>

      {box(16, 40, 280, 66, 'Perception', 'sensors + cached cover list', '#4cc9f0')}
      {box(16, 130, 280, 66, 'Goal set', 'goals compete by priority', '#f5b23e')}
      {box(16, 220, 280, 84, 'Planner', 'A* over actions, preconditions', '#ff5470')}
      {box(16, 328, 280, 66, 'Action set', 'per character type', '#e879f9')}

      <text x="346" y="56" fill="#f5b23e" fontSize="13.5" style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
        Squad layer
      </text>
      <text x="346" y="78" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        suppression fire, flanking,
      </text>
      <text x="346" y="96" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        grenades to flush
      </text>

      {box(346, 118, 254, 66, 'Finite state machine', 'Goto / Animate / UseObject', '#8b5cf6')}
      {box(346, 210, 254, 84, 'Re-plan on failure', 'door slammed, cover lost', '#ff5470')}

      <path d="M 156 106 V 130" className="d-line" markerEnd="url(#fear-a)" />
      <path d="M 156 196 V 220" className="d-line" markerEnd="url(#fear-a)" />
      <path d="M 156 304 V 328" className="d-line" markerEnd="url(#fear-a)" />
      <path d="M 296 163 H 346" className="d-line" markerEnd="url(#fear-a)" />
      <path d="M 473 184 V 210" className="d-line" markerEnd="url(#fear-a)" />
      <path d="M 346 252 H 296" className="d-line" markerEnd="url(#fear-a)" />
      <text x="300" y="244" fill="#ff5470" fontSize="11" style={{ fontFamily: 'var(--font-mono)' }}>
        replan
      </text>

      <text x="16" y="424" fill="#8a9ab4" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        no learning in the loop - only search over authored actions
      </text>
    </svg>
  )
}

/** Left 4 Dead: the Director's intensity curve and its four-state rhythm. */
function L4DVisual() {
  const W = 560
  const H = 360
  const pts: [number, number][] = [
    [0, 300], [40, 290], [80, 250], [120, 200], [150, 150], [180, 130], [200, 120], [230, 90], [260, 130], [300, 190],
    [340, 230], [380, 250], [420, 240], [460, 190], [500, 150], [540, 120], [560, 110],
  ]
  const path = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ')
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="diagram" style={{ width: '100%', height: 'auto' }} role="img" aria-label="The Left 4 Dead AI Director's intensity curve with build-up, peak and relax phases">
      <rect x="0" y="0" width={W} height={H} fill="#05080e" />
      <g stroke="rgba(160,190,235,0.08)">
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="0" y1={60 + i * 60} x2={W} y2={60 + i * 60} />
        ))}
      </g>
      {/* phase bands */}
      <rect x="0" y="40" width="180" height="300" fill="rgba(76,201,240,0.05)" />
      <rect x="180" y="40" width="80" height="300" fill="rgba(255,84,112,0.07)" />
      <rect x="260" y="40" width="180" height="300" fill="rgba(245,178,62,0.05)" />
      <rect x="440" y="40" width="120" height="300" fill="rgba(52,211,153,0.05)" />
      {[
        { x: 90, t: 'BUILD UP', c: '#4cc9f0' },
        { x: 220, t: 'PEAK', c: '#ff5470' },
        { x: 350, t: 'SUSTAIN / RELAX', c: '#f5b23e' },
        { x: 500, t: 'BUILD UP', c: '#4cc9f0' },
      ].map((p) => (
        <text key={p.t} x={p.x} y="30" textAnchor="middle" fill={p.c} fontSize="11" style={{ fontFamily: 'var(--font-mono)' }}>
          {p.t}
        </text>
      ))}
      <path d={path} fill="none" stroke="#eaf1fb" strokeWidth="2.5" />
      <text x="14" y="120" fill="#e879f9" fontSize="11.5" style={{ fontFamily: 'var(--font-mono)' }}>
        survivor intensity = max over the team
      </text>
      <text x="14" y="140" fill="#8a9ab4" fontSize="11" style={{ fontFamily: 'var(--font-mono)' }}>
        rises with damage, incapacitation, ledge pushes,
      </text>
      <text x="14" y="156" fill="#8a9ab4" fontSize="11" style={{ fontFamily: 'var(--font-mono)' }}>
        and nearby infected deaths. it decays over time -
      </text>
      <text x="14" y="172" fill="#8a9ab4" fontSize="11" style={{ fontFamily: 'var(--font-mono)' }}>
        but not while infected are engaging someone.
      </text>
      <text x="14" y="332" fill="#a6b6cf" fontSize="11" style={{ fontFamily: 'var(--font-mono)' }}>
        high intensity -&gt; clear major threats for 30-45 s &middot; otherwise repopulate
      </text>
    </svg>
  )
}

/** Alien: Isolation: a director that knows everything, and a creature that does not. */
function AlienVisual() {
  return (
    <svg viewBox="0 0 600 420" className="diagram" style={{ width: '100%', height: 'auto' }} role="img" aria-label="Alien: Isolation's two layers: a director with full knowledge and an alien that must sense the player itself">
      <rect x="16" y="16" width="568" height="116" fill="rgba(139,92,246,0.06)" stroke="rgba(139,92,246,0.4)" strokeWidth="1.4" />
      <text x="32" y="42" fill="#c4b5fd" fontSize="15" style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
        Director (macro)
      </text>
      <text x="32" y="66" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        always knows the player&rsquo;s exact position
      </text>
      <text x="32" y="86" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        tracks a menace gauge: proximity, line of sight, blips
      </text>
      <text x="32" y="106" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        at peak menace it withdraws the creature to the vents
      </text>
      <text x="32" y="124" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        it never says where you are - only that you are near
      </text>

      <path d="M 300 132 V 156" className="d-line d-dash" />
      <text x="314" y="150" fill="#e879f9" fontSize="11.5" style={{ fontFamily: 'var(--font-mono)' }}>
        a hint about the area only
      </text>

      <rect x="16" y="156" width="568" height="156" fill="rgba(255,84,112,0.05)" stroke="rgba(255,84,112,0.4)" strokeWidth="1.4" />
      <text x="32" y="182" fill="#ff8fa3" fontSize="15" style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
        Alien (micro) - a behaviour tree, ~100 nodes
      </text>
      <text x="32" y="206" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        sensors: several vision cones, short-range traces behind it,
      </text>
      <text x="32" y="224" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        hearing with thresholds (gunfire far louder than footsteps)
      </text>
      <text x="32" y="244" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        every reading decays, so the creature forgets you
      </text>
      <text x="32" y="268" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        branches unlock across the campaign - the illusion of
      </text>
      <text x="32" y="286" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        learning, not machine learning, never triggered by deaths
      </text>

      <text x="16" y="344" fill="#c2cfe2" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        &ldquo;the alien is never allowed to cheat - you can fool it and escape it&rdquo;
      </text>
      <text x="16" y="368" fill="#8a9ab4" fontSize="11.5" style={{ fontFamily: 'var(--font-mono)' }}>
        across a 12-18 hour campaign the creature teleports twice, for cutscenes
      </text>
      <text x="16" y="392" fill="#8598b3" fontSize="11" style={{ fontFamily: 'var(--font-mono)' }}>
        two cooperating layers - not two AIs fighting each other
      </text>
    </svg>
  )
}

/** The Sims: needs decay, objects advertise, the Sim scores and picks. */
function SimsVisual() {
  const needs = [
    { n: 'Hunger', v: 0.18 },
    { n: 'Bladder', v: 0.72 },
    { n: 'Energy', v: 0.34 },
    { n: 'Hygiene', v: 0.61 },
    { n: 'Fun', v: 0.45 },
    { n: 'Social', v: 0.52 },
    { n: 'Comfort', v: 0.8 },
    { n: 'Room', v: 0.66 },
  ]
  const ads = [
    { n: 'Fridge: +Hunger', score: 0.93 },
    { n: 'Toilet: +Bladder', score: 0.44 },
    { n: 'Shower: +Hygiene', score: 0.31 },
    { n: 'TV: +Fun', score: 0.27 },
    { n: 'Sofa: +Comfort', score: 0.19 },
    { n: 'Phone: +Social', score: 0.12 },
  ]
  return (
    <svg viewBox="0 0 560 400" className="diagram" style={{ width: '100%', height: 'auto' }} role="img" aria-label="The Sims: eight decaying motives and the scored advertisements of nearby objects">
      <text x="16" y="24" fill="#a6b6cf" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        MOTIVES (-100 to +100, decaying at different rates)
      </text>
      {needs.map((m, i) => {
        const x = 16 + (i % 4) * 136
        const y = 40 + Math.floor(i / 4) * 62
        return (
          <g key={m.n}>
            <text x={x} y={y + 12} fill="#eaf1fb" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
              {m.n}
            </text>
            <rect x={x} y={y + 20} width="100" height="9" fill="rgba(255,255,255,0.07)" />
            <rect x={x} y={y + 20} width={100 * m.v} height="9" fill={m.v < 0.3 ? '#ff5470' : '#4cc9f0'} />
            <text x={x + 110} y={y + 29} fill="#8a9ab4" fontSize="10.5" style={{ fontFamily: 'var(--font-mono)' }}>
              {Math.round(m.v * 100)}
            </text>
          </g>
        )
      })}

      <text x="16" y="180" fill="#a6b6cf" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
        NEARBY OBJECTS ADVERTISE, THE SIM SCORES, THEN PICKS AMONG THE BEST
      </text>
      {ads.map((a, i) => {
        const y = 196 + i * 32
        return (
          <g key={a.n}>
            <text x="16" y={y + 12} fill="#eaf1fb" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
              {a.n}
            </text>
            <rect x="230" y={y + 2} width="260" height="12" fill="rgba(255,255,255,0.07)" />
            <rect x="230" y={y + 2} width={260 * a.score} height="12" fill={a.score > 0.5 ? '#34d399' : 'rgba(52,211,153,0.35)'} />
            <text x={506} y={y + 12} fill="#8a9ab4" fontSize="10.5" style={{ fontFamily: 'var(--font-mono)' }}>
              {a.score.toFixed(2)}
            </text>
          </g>
        )
      })}
      <text x="16" y="392" fill="#8a9ab4" fontSize="11.5" style={{ fontFamily: 'var(--font-mono)' }}>
        per-motive curves &middot; personality weights &middot; proximity &middot; hard predicates
      </text>
    </svg>
  )
}

/* --------------------------------------------------------------- data */

type Case = {
  key: string
  name: string
  year: string
  hook: string
  accent: string
  summary: string
  points: string[]
  refs: number[]
  visual: ReactNode
  photo?: { src: string; alt: string; caption: string }
  photoNote?: string
}

const CASES: Case[] = [
  {
    key: 'pacman',
    name: 'Pac-Man',
    year: '1980',
    hook: 'Four enemies, four personalities, zero learning',
    accent: '#f5b23e',
    summary:
      'The canonical example that a convincing opponent needs no intelligence at all. Chase and scatter use the same movement code; the only difference is which tile each ghost is aiming at.',
    points: [
      'Chase and scatter differ only in the ghost\u2019s target tile. Movement is one shared routine.',
      'Blinky targets your tile; Pinky aims 4 tiles ahead; Inky reflects Blinky about a point 2 tiles ahead of you; Clyde chases until he is within 8 tiles, then heads home.',
      'Entering a tile, a ghost checks the legal exits and takes the one whose test tile is closest to its target by straight-line distance. Ties break in a fixed order: up, left, down, right.',
      'Ghosts never voluntarily reverse. The system forces a reversal only on specific mode changes - which is why mode timing is a playable trick.',
      'An up-facing overflow bug shifts Pinky\u2019s target 4 tiles up and 4 left; Inky inherits the same bug. Human players learned to exploit it.',
      'Frightened mode uses a pseudo-random generator, but it is re-seeded identically every level and every life - so even the "random" part is repeatable.',
    ],
    refs: [5],
    visual: <PacmanVisual />,
    photo: { src: asset('/img/pacman-ghosts.svg'), alt: 'Blinky, Pinky, Inky and Clyde', caption: 'Blinky, Pinky, Inky, Clyde - Bandai Namco official art' },
  },
  {
    key: 'fear',
    name: 'F.E.A.R.',
    year: '2005',
    hook: 'Planning, not learning - and the AI tells you what it is doing',
    accent: '#ff5470',
    summary:
      'Goal-Oriented Action Planning brought academic STRIPS planning into a shooter: characters own competing goals and an action set, and an A* search builds a plan at run time.',
    points: [
      'Goals describe a desired world state. Actions declare preconditions and effects. The AI works out the dependencies itself rather than following authored transitions.',
      'A* plans sequences of actions as well as paths. When a plan fails - an unopened door, lost cover - the character re-plans from the new state.',
      'Underneath, the finite state machine has only three states: Goto, Animate, UseSmartObject. The complexity lives in the planner, not in the state graph.',
      'Each soldier senses the world itself and caches world knowledge: which cover nodes are valid, which it has already claimed.',
      'Coordination is a separate squad layer - suppression fire, flanking, grenades to flush - plus audible barks that telegraph intent, so the player can read the plan.',
      'Level design is the fuel: furniture for cover, windows to dive through, several entrances. Designers build spaces that offer opportunities; they do not script the fight.',
    ],
    refs: [6],
    visual: <FearVisual />,
    photoNote: 'No freely licensed F.E.A.R. screenshot exists, so the architecture is drawn from Orkin\u2019s GDC 2006 paper instead.',
  },
  {
    key: 'l4d',
    name: 'Left 4 Dead',
    year: '2008',
    hook: 'An AI Director that manages drama, not soldiers',
    accent: '#4cc9f0',
    summary:
      'The AI Director is not the zombie AI. It is a pacing manager that estimates how frightened the survivors are and reshapes the encounter population around that number.',
    points: [
      'Each survivor gets an "emotional intensity" estimate - rising with damage, incapacitation, being pushed off a ledge, and with nearby infected deaths (weighted by inverse distance). The Director tracks the maximum across the team.',
      'Intensity decays over time, except while infected are actively engaging a survivor.',
      'A simple four-state machine drives the population: Build Up until the team peaks, Sustain Peak for a few seconds, then Relax - minimal threats for 30-45 seconds or until the team advances far enough.',
      'Population is created and destroyed around the team\u2019s moving Active Area Set, so hundreds of enemies come from a small pool of reused entities.',
      'Mob spawn intervals are randomised (roughly 90-180 s on Normal), and a Boomer\u2019s vomit forces one immediately.',
      'Item and weapon placement is procedural but designer-seeded: authors build several candidate caches and the Director chooses which ones actually exist.',
      'Valve deliberately kept the algorithms simple - in their words, the simplest approaches worked.',
    ],
    refs: [7],
    visual: <L4DVisual />,
    photo: { src: asset('/img/l4d2-pax-booth.jpg'), alt: 'Left 4 Dead 2 booth at PAX 2009', caption: 'Left 4 Dead 2, PAX 2009 - the only freely licensed L4D imagery available' },
  },
  {
    key: 'alien',
    name: 'Alien: Isolation',
    year: '2014',
    hook: 'One layer knows everything, the other must find you',
    accent: '#e879f9',
    summary:
      'Two cooperating layers: a Director that always knows exactly where you are, and a creature that has to earn that information with its own senses. The result is tension that cannot be memorised.',
    points: [
      'The Director is macro: it tracks your position and a menace gauge built from proximity, actual line of sight, and motion-tracker blips the creature could plausibly reach.',
      'The Alien is micro: a behaviour tree of roughly a hundred nodes, about thirty of them top-level, covering attack, investigate, vents and flee-from-fire.',
      'It senses with several vision cones, short-range traces behind it - you cannot hide by simply walking behind it - hearing with severity thresholds, and touch. Every reading decays, so it forgets.',
      'The Director only ever hints at your general area. The creature decides for itself whether it has actually detected you, which is why hiding keeps working.',
      'When menace peaks the Director withdraws it to the vents - not out of mercy, but because players who are never released from fear stop making progress.',
      'Parts of the behaviour tree are locked at the start and unlock as the campaign progresses: the illusion of learning, achieved with a boolean, not a network - and the unlocks are never triggered by your deaths.',
      'Across the whole campaign the creature teleports twice, both times so a cutscene works. "The alien is never allowed to cheat."',
    ],
    refs: [8, 9],
    visual: <AlienVisual />,
    photoNote: 'No freely licensed Alien: Isolation screenshot exists; the two-layer design is drawn from Thompson\u2019s analyses and Svelch\u2019s reception study.',
  },
  {
    key: 'sims',
    name: 'The Sims',
    year: '2000',
    hook: 'Objects advertise, needs decide, the player stays in charge',
    accent: '#34d399',
    summary:
      'Needs-based utility AI at domestic scale: eight motives decay, every object advertises what it can do about them, and the Sim scores the offers against its own state.',
    points: [
      'Eight motives - hunger, hygiene, bladder, energy, fun, social, comfort, room - each on a -100 to +100 scale, decaying at different rates tuned to a human day.',
      'Objects broadcast advertisements: a toilet advertises relief of the bladder motive. The fridge announces hunger; the chair offers comfort.',
      'The advertised reward is weighted by the Sim\u2019s current motive levels through per-motive curves, by personality traits, by proximity, and by hard predicates such as children being unable to use the stove.',
      'The Sim ranks the scored interactions and then picks randomly among the top scorers rather than always taking the maximum - deliberately, to avoid robotic repetition and leave room for the player.',
      'Free will is a toggle and is capped. In the shipped game Sims autonomously handle little beyond basic bodily needs; jobs, bills, exercise and children need your command.',
      'Because the behaviour data lives on the objects rather than in the Sim, Maxis could add hundreds of objects and expansion packs without touching the AI code.',
    ],
    refs: [10, 11],
    visual: <SimsVisual />,
    photoNote: 'No freely licensed The Sims screenshot exists; the needs-and-advertisements model is drawn from Zubek\u2019s write-up and Maxis developer accounts.',
  },
]

export default function Slide12CaseStudies() {
  const [active, setActive] = useState(0)
  const c = CASES[active]

  return (
    <Slide accent={c.accent} accent2="#8b5cf6" bed="grid">
      <SlideHead kicker="Case studies" index={12} total={17} alt={`${active + 1} of ${CASES.length}`} />

      <div className="s-body" style={{ display: 'flex', gap: 26, flex: '1 1 auto', minHeight: 0 }}>
        {/* ------------------------------------------------------ selector */}
        <nav style={{ flex: '0 0 268px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className="t-label" style={{ marginBottom: 4 }}>
            Pick a game
          </span>
          {CASES.map((x, i) => (
            <button
              key={x.key}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              style={{
                textAlign: 'left',
                padding: '13px 14px',
                background: i === active ? `${x.accent}1f` : 'rgba(255,255,255,0.022)',
                border: `1px solid ${i === active ? x.accent : 'rgba(150,180,225,0.13)'}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                transition: 'background 140ms ease, border-color 140ms ease',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, color: i === active ? x.accent : '#eaf1fb' }}>
                  {x.name}
                </span>
                <span className="t-mono" style={{ fontSize: 11, color: '#6d7f99' }}>
                  {x.year}
                </span>
              </span>
              <span style={{ fontSize: 12.5, lineHeight: 1.35, color: '#8a9ab4' }}>{x.hook}</span>
            </button>
          ))}
          <p className="demo-note" style={{ marginTop: 'auto', fontSize: 11.5, color: '#6d7f99' }}>
            Five shipped systems, five different architectures - and not one of them uses machine learning.
          </p>
        </nav>

        {/* -------------------------------------------------------- detail */}
        <div key={c.key} style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 14 }} className="rise">
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <h1 className="t-h2" style={{ fontSize: 40, color: c.accent }}>
              {c.name}
            </h1>
            <span className="t-mono" style={{ fontSize: 12.5, color: '#6d7f99', letterSpacing: '0.14em' }}>
              {c.year} &middot; WHAT THE CODE ACTUALLY DOES
            </span>
          </div>

          <p className="t-body" style={{ fontSize: 18, maxWidth: 900 }}>
            {c.summary}
          </p>

          <ul className="bullets" style={{ gap: 10 }}>
            {c.points.map((p) => (
              <li key={p.slice(0, 28)} style={{ fontSize: 15.5, lineHeight: 1.45 }}>
                {p}
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 'auto', display: 'flex', gap: 22, alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <span className="cite">
              {c.refs.map((n) => (
                <Cite key={n} n={n}>
                  {' '}
                </Cite>
              ))}
              {c.photoNote && <span style={{ marginLeft: 8 }}>{c.photoNote}</span>}
            </span>
          </div>
        </div>

        {/* --------------------------------------------------------- visual */}
        <div style={{ flex: '0 0 574px', display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0 }}>
          <div style={{ border: '1px solid rgba(150,180,225,0.14)', background: '#05080e', padding: 12 }}>{c.visual}</div>
          {c.photo && <Figure src={c.photo.src} alt={c.photo.alt} caption={c.photo.caption} ratio={16 / 9} />}
        </div>
      </div>
    </Slide>
  )
}
