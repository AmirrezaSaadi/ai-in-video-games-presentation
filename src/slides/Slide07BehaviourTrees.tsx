import { Cite, Slide, SlideHead } from '../components/primitives'

/* Behaviour tree for the same guard, drawn as the structure a designer would
   actually author: sequence = AND, selector = OR, leaves = condition/action. */
function TreeDiagram() {
  const W = 880
  const H = 560
  const box = (x: number, y: number, w: number, h: number, kind: 'sel' | 'seq' | 'cond' | 'act') => {
    const stroke = kind === 'sel' ? '#f5b23e' : kind === 'seq' ? '#4cc9f0' : kind === 'cond' ? '#8b5cf6' : '#34d399'
    const fill = kind === 'sel' ? 'rgba(245,178,62,0.1)' : kind === 'seq' ? 'rgba(76,201,240,0.09)' : kind === 'cond' ? 'rgba(139,92,246,0.1)' : 'rgba(52,211,153,0.09)'
    return { rect: <rect key={`r${x}${y}`} x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth="1.5" rx="2" />, stroke }
  }
  const edge = (x1: number, y1: number, x2: number, y2: number) => (
    <path key={`e${x1}${y1}${x2}${y2}`} d={`M ${x1} ${y1} V ${(y1 + y2) / 2} H ${x2} V ${y2}`} fill="none" stroke="rgba(160,190,235,0.4)" strokeWidth="1.5" />
  )
  const label = (x: number, y: number, text: string, size = 14, fill = '#eaf1fb', mono = false) => (
    <text
      key={`t${x}${y}${text}`}
      x={x}
      y={y}
      fill={fill}
      style={{ fontFamily: mono ? 'var(--font-mono)' : 'var(--font-display)', fontSize: size, fontWeight: mono ? 400 : 600 }}
    >
      {text}
    </text>
  )
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="diagram" style={{ width: '100%', height: 'auto' }} role="img" aria-label="A behaviour tree for the guard: a root selector choosing between combat and patrol branches">
      {/* root */}
      {box(180, 6, 520, 56, 'sel').rect}
      {label(198, 30, '?', 19, '#f5b23e')}
      {label(224, 30, 'Selector', 17)}
      {label(224, 50, 'OR - the first child that succeeds wins', 14, '#8a9ab4')}
      {edge(440, 62, 200, 106)}
      {edge(440, 62, 400, 106)}
      {edge(440, 62, 640, 106)}

      {/* combat branch */}
      {box(90, 106, 220, 40, 'seq').rect}
      {label(104, 131, 'Sequence  (AND)')}
      {box(70, 176, 260, 38, 'cond').rect}
      {label(84, 200, 'canSeePlayer?', 14, '#c4b5fd', true)}

      {box(20, 250, 160, 40, 'seq').rect}
      {label(32, 275, 'Sequence')}
      {box(0, 320, 200, 38, 'cond').rect}
      {label(12, 344, 'inAttackRange?', 13.5, '#c4b5fd', true)}
      {box(0, 370, 200, 38, 'act').rect}
      {label(12, 394, 'Attack', 14, '#6ee7b7', true)}

      {box(228, 250, 160, 40, 'seq').rect}
      {label(240, 275, 'Sequence')}
      {box(210, 320, 200, 38, 'cond').rect}
      {label(222, 344, 'hasAmmo?', 13.5, '#c4b5fd', true)}
      {box(210, 370, 200, 38, 'act').rect}
      {label(222, 394, 'TakeCover', 14, '#6ee7b7', true)}

      {edge(200, 146, 200, 176)}
      {edge(200, 214, 100, 250)}
      {edge(200, 214, 308, 250)}
      {edge(100, 290, 100, 320)}
      {edge(100, 358, 100, 370)}
      {edge(308, 290, 308, 320)}
      {edge(308, 358, 308, 370)}

      {/* patrol branch */}
      {box(520, 106, 300, 40, 'seq').rect}
      {label(534, 131, 'Sequence  (AND)')}
      {box(520, 176, 300, 38, 'cond').rect}
      {label(534, 200, 'noThreat?', 14, '#c4b5fd', true)}
      {box(520, 240, 300, 38, 'act').rect}
      {label(534, 264, 'Patrol', 14, '#6ee7b7', true)}
      {edge(670, 146, 670, 176)}
      {edge(670, 214, 670, 240)}

      {/* call for help, as a decorator example */}
      {box(500, 320, 340, 78, 'act').rect}
      {label(514, 346, 'CallForHelp   (action leaf)', 14, '#6ee7b7', true)}
      {label(514, 372, 'wrapped in a Repeat decorator that', 12.5, '#8a9ab4')}
      {label(514, 388, 'ticks it until it returns Success', 12.5, '#8a9ab4')}

      {/* tick legend */}
      {box(20, 440, 820, 100, 'seq').rect}
      {label(38, 468, 'One tick, from the root', 15)}
      {label(38, 492, 'Selector asks child 1 -> Sequence checks canSeePlayer?', 12.5, '#a6b6cf', true)}
      {label(38, 510, 'Success -> checks inAttackRange? -> Success -> Attack returns Running', 12.5, '#a6b6cf', true)}
      {label(38, 528, 'Running = "still working, tick me again". Failure = the Selector moves to child 2.', 12.5, '#a6b6cf', true)}
    </svg>
  )
}

const NODES = [
  { name: 'Selector', role: 'OR / fallback', detail: 'Tries children left to right; succeeds on the first success, fails only if all fail.', accent: '#f5b23e' },
  { name: 'Sequence', role: 'AND', detail: 'Runs children left to right; fails on the first failure, succeeds when all succeed.', accent: '#4cc9f0' },
  { name: 'Condition', role: 'leaf check', detail: 'A yes/no question about the world: can I see the player? do I have ammo?', accent: '#8b5cf6' },
  { name: 'Action', role: 'leaf act', detail: 'Does something: attack, move to cover, play a bark, throw a grenade.', accent: '#34d399' },
  { name: 'Decorator', role: 'modifier', detail: 'Wraps one child: Invert, Repeat, Cooldown, TimeLimit, "succeed once".', accent: '#e879f9' },
]

export default function Slide07BehaviourTrees() {
  return (
    <Slide accent="#4cc9f0">
      <SlideHead kicker="Behaviour" index={7} total={17} />

      <div className="s-body" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.06fr) minmax(0, 0.94fr)', gap: 36 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="rise">
            <h1 className="t-title" style={{ fontSize: 46 }}>
              Behaviour trees
            </h1>
            <p className="t-body" style={{ marginTop: 14, fontSize: 18.5 }}>
              A behaviour tree is the same decision-making job as an FSM, organised as a <b className="t-em">tree</b> instead of
              a graph. Behaviours become reusable blocks you drop into a parent, so you never have to say how one behaviour
              relates to the next. <Cite n={13}>Iovino et al., survey</Cite>
            </p>
          </div>
          <div className="rise" style={{ animationDelay: '90ms' }}>
            <TreeDiagram />
          </div>
        </div>

        <div className="rise" style={{ animationDelay: '140ms', display: 'flex', flexDirection: 'column', gap: 18, minHeight: 0 }}>
          <div>
            <h2 className="t-label" style={{ marginBottom: 10 }}>
              Node types
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {NODES.map((n) => (
                <div
                  key={n.name}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '110px 1fr',
                    gap: 14,
                    padding: '10px 0',
                    borderTop: '1px solid rgba(150,180,225,0.13)',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 15.5, fontWeight: 600, color: n.accent }}>{n.name}</div>
                    <div className="t-mono" style={{ fontSize: 10.5, letterSpacing: '0.1em', color: '#6d7f99' }}>
                      {n.role}
                    </div>
                  </div>
                  <div style={{ fontSize: 14.5, lineHeight: 1.45, color: '#a6b6cf' }}>{n.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="t-label" style={{ marginBottom: 10 }}>
              Finite state machine vs behaviour tree
            </h2>
            <table className="tbl" style={{ fontSize: 14.5 }}>
              <thead>
                <tr>
                  <th></th>
                  <th>Finite state machine</th>
                  <th>Behaviour tree</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Structure</td>
                  <td>Flat graph of states</td>
                  <td>Hierarchical tree of tasks</td>
                </tr>
                <tr>
                  <td>Reuse</td>
                  <td>Behaviours get duplicated per state</td>
                  <td>Sub-trees are reused verbatim</td>
                </tr>
                <tr>
                  <td>Priority</td>
                  <td>Encoded in transitions</td>
                  <td>Explicit in the child order</td>
                </tr>
                <tr>
                  <td>Growth</td>
                  <td>Degrades: transitions multiply</td>
                  <td>Scales: add a branch, add a sub-tree</td>
                </tr>
                <tr>
                  <td>Best for</td>
                  <td>A few clearly defined modes</td>
                  <td>Deep, layered, reusable behaviour</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="panel" style={{ padding: '14px 18px', marginTop: 'auto' }}>
            <p className="t-label" style={{ marginBottom: 7 }}>
              Who invented them?
            </p>
            <p className="t-small" style={{ fontSize: 14.5, lineHeight: 1.5 }}>
              Damian Isla&rsquo;s GDC 2005 talk on the Halo 2 AI is the milestone that made behaviour trees mainstream - but Halo
              2 did not invent them, and Isla himself described that system as a hierarchical state machine and a behaviour DAG.
              Mateas &amp; Stern&rsquo;s ABL, used in the interactive drama <em>Façade</em> (2002), comes earlier, and academics
              still describe the true origin as unclear. <Cite n={12}>Isla, GDC 2005</Cite>{' '}
              <Cite n={13}>Iovino et al.</Cite>
            </p>
          </div>
        </div>
      </div>
    </Slide>
  )
}
