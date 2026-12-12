import { Cite, Slide, SlideHead } from '../components/primitives'

const STAGES = [
  { n: 1, name: 'Environment', tech: 'the level, physics, other agents', accent: '#8fa3bd' },
  { n: 2, name: 'Perception', tech: 'sensors, line of sight, sound, memory', accent: '#4cc9f0' },
  { n: 3, name: 'Goal & decision-making', tech: 'utility scoring / planning / rules', accent: '#f5b23e' },
  { n: 4, name: 'Behaviour controller', tech: 'behaviour tree / finite state machine', accent: '#e879f9' },
  { n: 5, name: 'Pathfinding', tech: 'A* over a navigation mesh, string-pulled', accent: '#22a7d6' },
  { n: 6, name: 'Action execution', tech: 'animation, movement, audio barks', accent: '#34d399' },
  { n: 7, name: 'Feedback', tech: 'the world changed - sense it again next tick', accent: '#ff5470' },
]

function Pipeline() {
  const W = 700
  const rowH = 78
  const boxH = 60
  const top = 10
  const height = STAGES.length * rowH + 46
  const bottomRail = STAGES.length * rowH - rowH + boxH + 22
  return (
    <svg viewBox={`0 0 ${W} ${height}`} className="diagram" style={{ width: '100%', height: 'auto' }} role="img" aria-label="A seven-stage pipeline from environment to feedback, with the loop closing back to perception">
      <defs>
        <marker id="pipe-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="rgba(160,190,235,0.6)" />
        </marker>
        <marker id="pipe-hot" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#ff5470" />
        </marker>
      </defs>

      {STAGES.map((s, i) => {
        const y = top + i * rowH
        return (
          <g key={s.n}>
            <rect x="140" y={y} width={W - 150} height={boxH} fill={`${s.accent}12`} stroke={s.accent} strokeWidth="1.3" />
            <rect x="90" y={y} width="40" height={boxH} fill={`${s.accent}22`} stroke={s.accent} strokeWidth="1.3" />
            <text x="110" y={y + 37} textAnchor="middle" fill={s.accent} fontSize="20" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              {s.n}
            </text>
            <text x="162" y={y + 26} fill="#eaf1fb" fontSize="18" style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
              {s.name}
            </text>
            <text x="162" y={y + 47} fill="#a6b6cf" fontSize="14">
              {s.tech}
            </text>
            {i < STAGES.length - 1 && <path d={`M 110 ${y + boxH} V ${y + rowH}`} className="d-line" markerEnd="url(#pipe-a)" />}
          </g>
        )
      })}

      {/* feedback rail: down from the last stage, left along the bottom, up the
          left gutter and back into stage 1 - all inside the viewBox */}
      <path
        d={`M 440 ${top + (STAGES.length - 1) * rowH + boxH} V ${bottomRail} H 58 V ${top + boxH / 2} H 86`}
        fill="none"
        stroke="#ff5470"
        strokeWidth="2"
        strokeDasharray="7 7"
        markerEnd="url(#pipe-hot)"
      />
      <text x="96" y={bottomRail + 18} fill="#ff5470" fontSize="14">
        feedback: the next tick senses a world this tick just changed
      </text>
    </svg>
  )
}

const FRAME = [
  { t: '0.0 ms', text: 'Perception runs over the cached world snapshot: is the player visible, audible, in cover?' },
  { t: '0.3 ms', text: 'The decision layer scores or plans. Utility picks Attack; the behaviour tree switches to its combat branch.' },
  { t: '0.6 ms', text: 'The controller asks navigation for a path to the chosen slot behind the pillar.' },
  { t: '1.2 ms', text: 'A* returns a corridor of navmesh polygons; string-pulling turns it into three straight waypoints.' },
  { t: '1.6 ms', text: 'Execution: blend the run animation, move along the path, play the bark that tells the player what is happening.' },
  { t: '33 ms', text: 'The tick ends. The next tick perceives a world that has already changed - including because of this NPC.' },
]

export default function Slide13Architecture() {
  return (
    <Slide accent="#4cc9f0">
      <SlideHead kicker="Putting it together" index={13} total={17} />

      <div className="s-body" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 0.92fr)', gap: 40 }}>
        <div className="rise">
          <h1 className="t-title" style={{ fontSize: 44 }}>
            Everything works <span className="t-accent">together</span>
          </h1>
          <p className="t-body" style={{ marginTop: 14, fontSize: 18, maxWidth: 620 }}>
            No shipped NPC runs one algorithm. It runs a pipeline, and each stage answers a different question. Break any single
            link and the illusion collapses - which is exactly why an NPC can look brilliant in one room and imbecilic in the
            next.
          </p>
          <div style={{ marginTop: 16 }}>
            <Pipeline />
          </div>
        </div>

        <div className="rise" style={{ animationDelay: '120ms', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <h2 className="t-label" style={{ marginBottom: 12 }}>
              One frame in the life of a soldier
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {FRAME.map((f, i) => (
                <div
                  key={f.t}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '78px 1fr',
                    gap: 16,
                    padding: '11px 0',
                    borderTop: '1px solid rgba(150,180,225,0.13)',
                    position: 'relative',
                  }}
                >
                  <span className="t-mono" style={{ fontSize: 12, color: '#4cc9f0' }}>
                    {f.t}
                  </span>
                  <span style={{ fontSize: 15, lineHeight: 1.45, color: i === 5 ? '#eaf1fb' : '#a6b6cf' }}>{f.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel panel--accent" style={{ padding: '16px 18px' }}>
            <p className="t-label" style={{ marginBottom: 8 }}>
              The same soldier, four techniques
            </p>
            <p className="t-small" style={{ fontSize: 15, lineHeight: 1.5 }}>
              A behaviour tree decides <em>which</em> branch he is in. Utility or planning decides <em>what</em> is worth doing.
              A* and a navigation mesh decide <em>how</em> to get there. An animation state machine decides what his body does.
              Each layer can be replaced without rewriting the others - which is the real reason engines are structured this way.
            </p>
          </div>

          <div style={{ marginTop: 'auto' }}>
            <p className="t-small" style={{ fontSize: 15 }}>
              This is also where the budget goes. Planning is exponential in the worst case, so studios cap how many planners may
              run per frame - a hard constraint that explains a great deal of shipped AI behaviour.{' '}
              <Cite n={6}>Orkin, GDC 2006</Cite>
            </p>
          </div>
        </div>
      </div>
    </Slide>
  )
}
