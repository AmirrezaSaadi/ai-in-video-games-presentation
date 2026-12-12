import type { CSSProperties } from 'react'
import { Cite, Slide, SlideHead } from '../components/primitives'

const CHALLENGES = [
  { name: 'Performance', detail: 'The AI shares one frame with rendering, physics and audio. Planning and perception are budgeted, not free.', accent: '#4cc9f0' },
  { name: 'Computational cost', detail: 'Planner search is exponential in the worst case; studios cap planner calls per frame.', accent: '#22a7d6' },
  { name: 'Predictability', detail: 'Fully deterministic rules can be memorised and exploited - the reason ghosts are pattern-able.', accent: '#8fa3bd' },
  { name: 'Fairness', detail: 'Can the AI see through walls? Does it get resources you cannot? Players notice, and they resent it.', accent: '#f5b23e' },
  { name: 'Difficulty balancing', detail: 'Skill is a moving target. Difficulty is usually tuned on the player side, not by making the AI smarter.', accent: '#e879f9' },
  { name: 'Debugging', detail: 'Emergent behaviour is hard to reproduce. Silent failures look like the AI simply "being dumb".', accent: '#ff5470' },
  { name: 'Emergent behaviour', detail: 'Interactions between layers produce situations no designer anticipated - sometimes brilliant, sometimes broken.', accent: '#34d399' },
  { name: 'Player expectations', detail: 'Players want to feel clever. An opponent that always plays optimally removes the victory.', accent: '#c4b5fd' },
]

/** Why the strongest AI is not the best AI: skill can outrun the curve. */
function FlowCurve() {
  return (
    <svg viewBox="0 0 480 300" className="diagram" style={{ width: '100%', height: 'auto' }} role="img" aria-label="Challenge against player skill, showing the zone where a game stays engaging">
      <rect x="0" y="0" width="480" height="300" fill="#05080e" />
      {/* axes */}
      <path d="M 50 20 V 250 H 460" fill="none" stroke="rgba(160,190,235,0.35)" strokeWidth="1.5" />
      <text x="14" y="150" fill="#8a9ab4" fontSize="11" style={{ fontFamily: 'var(--font-mono)' }} transform="rotate(-90 24 150)">
        CHALLENGE
      </text>
      <text x="240" y="284" textAnchor="middle" fill="#8a9ab4" fontSize="11" style={{ fontFamily: 'var(--font-mono)' }}>
        PLAYER SKILL
      </text>

      {/* --- bands (drawn first) ---------------------------------- */}
      <rect x="50" y="20" width="410" height="72" fill="rgba(255,84,112,0.07)" />
      <polygon points="50,250 460,20 460,120 50,250" fill="rgba(245,178,62,0.07)" />
      <polygon points="50,250 460,20 460,250" fill="rgba(76,201,240,0.05)" />

      {/* --- curves ----------------------------------------------- */}
      <path d="M 50 250 C 200 230 380 200 460 190" fill="none" stroke="#4cc9f0" strokeWidth="2" />
      <path d="M 50 250 C 200 120 380 40 460 24" fill="none" stroke="#ff5470" strokeWidth="2" strokeDasharray="6 5" />

      {/* --- labels last, so no line is ever painted over its own text */}
      <text x="60" y="42" fill="#ff8fa3" fontSize="11.5" style={{ fontFamily: 'var(--font-mono)' }}>
        FRUSTRATION - the AI out-classes the player
      </text>
      <text x="60" y="108" fill="#f5b23e" fontSize="12" style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
        FLOW
      </text>
      <text x="60" y="128" fill="#8a9ab4" fontSize="10.5" style={{ fontFamily: 'var(--font-mono)' }}>
        the band a designer aims for
      </text>
      <text x="60" y="238" fill="#7f93b0" fontSize="11.5" style={{ fontFamily: 'var(--font-mono)' }}>
        BOREDOM - the AI cannot lose
      </text>
      <text x="256" y="186" fill="#4cc9f0" fontSize="11" style={{ fontFamily: 'var(--font-mono)' }}>
        a fair but mortal opponent
      </text>
      <text x="256" y="62" fill="#ff5470" fontSize="11" style={{ fontFamily: 'var(--font-mono)' }}>
        an optimal opponent
      </text>
    </svg>
  )
}

export default function Slide14Challenges() {
  return (
    <Slide accent="#ff5470" tone="flat">
      <SlideHead kicker="Limits" index={14} total={17} />

      <div className="s-body" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="rise" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 0.65fr)', gap: 40, alignItems: 'center' }}>
          <div>
            <h1 className="statement" style={{ fontSize: 54 }}>
              The smartest AI is not necessarily the <span className="t-accent">most enjoyable</span> AI.
            </h1>
            <p className="t-body" style={{ marginTop: 18, fontSize: 18.5, maxWidth: 820 }}>
              Game AI is not judged by how well it plays the game. It is judged by whether the player believes they earned the
              outcome. Every real constraint below pushes in the same direction: behaviour that is <em className="t-em">legible,
              fair and affordable</em> beats behaviour that is optimal.
            </p>
          </div>
          <FlowCurve />
        </div>

        <div
          className="rise-kids"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 1,
            background: 'rgba(150,180,225,0.14)',
            border: '1px solid rgba(150,180,225,0.14)',
            flex: '1 1 auto',
            minHeight: 0,
          }}
        >
          {CHALLENGES.map((c) => (
            <div
              key={c.name}
              style={
                {
                  '--accent': c.accent,
                  background: '#06090f',
                  padding: '20px 20px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 9,
                  borderTop: `2px solid ${c.accent}`,
                } as CSSProperties
              }
            >
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 600, color: c.accent }}>{c.name}</span>
              <span style={{ fontSize: 14.5, lineHeight: 1.45, color: '#a6b6cf' }}>{c.detail}</span>
            </div>
          ))}
        </div>

        <footer className="s-foot" style={{ paddingTop: 2 }}>
          <span style={{ maxWidth: 1300 }}>
            <Cite n={2}>Dill - game AI optimises for player experience, not intelligence</Cite> &nbsp;&middot;&nbsp;{' '}
            <Cite n={28}>Pfau et al. - why studios hesitate to adopt research AI: effectiveness, efficiency, ease of use</Cite>
          </span>
          <span className="t-mono" style={{ whiteSpace: 'nowrap' }}>
            slide 14 / 17
          </span>
        </footer>
      </div>
    </Slide>
  )
}
