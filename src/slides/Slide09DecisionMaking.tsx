import { Cite, Slide, SlideHead } from '../components/primitives'

const APPROACHES = [
  {
    name: 'Rule-based',
    accent: '#8fa3bd',
    how: 'A list of if-then rules, checked in a fixed order. The classic expert-system split between a knowledge base of facts/rules and an engine that applies them.',
    here: 'Retreat - the rule "health below 30% -> retreat" sits above everything else in the list.',
    authored: 'Low, and it never generalises',
    runtime: 'Trivial',
    shipped: 'Almost every enemy before 2005',
  },
  {
    name: 'Decision tree',
    accent: '#4cc9f0',
    how: 'Nested questions, each chosen to split the data on the most informative attribute (smallest entropy, as in ID3).',
    here: 'Attack - provided the tree asks "in range?" before "low health?". Reorder the tree and the answer changes.',
    authored: 'Medium; needs pruning or it overfits',
    runtime: 'Trivial',
    shipped: 'Common as an authored behaviour, rare as a learned one',
  },
  {
    name: 'Utility AI',
    accent: '#f5b23e',
    how: 'Score every option with a formula and take the best - or draw randomly from the best few. Behaviour emerges from the numbers instead of the designer ordering everything.',
    here: 'Cover 0.72, Retreat 0.54, Attack 0.41, Call for help 0.33 -> Take Cover. Change one coefficient and every decision shifts smoothly.',
    authored: 'Medium-high: coefficients, curves, weights',
    runtime: 'One pass over the options',
    shipped: 'The Sims; Guild Wars 2 (Infinite Axis Utility System)',
  },
  {
    name: 'GOAP',
    accent: '#ff5470',
    how: 'Goals describe a desired world state; actions declare preconditions and effects. A* searches the action space for a plan that reaches the top-priority goal - and re-plans when a precondition fails.',
    here: 'KillEnemy has no valid plan (no ammo, low health), so the planner falls through to Survivability and returns MoveToCover -> Reload. F.E.A.R.\u2019s rat has no attack action at all, so it falls back to the Patrol goal.',
    authored: 'Low: authored actions, not transitions',
    runtime: 'Highest - a search per replan',
    shipped: 'F.E.A.R. (2005), and its successors',
  },
]

export default function Slide09DecisionMaking() {
  return (
    <Slide accent="#f5b23e">
      <SlideHead kicker="Decision-making" index={9} total={17} />

      <div className="s-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="rise" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 30 }}>
          <h1 className="t-title" style={{ fontSize: 46 }}>
            How an NPC chooses its <span className="t-accent">next action</span>
          </h1>
          <p className="t-small" style={{ maxWidth: 700, fontSize: 16, textAlign: 'right' }}>
            One scenario, four architectures: a wounded soldier with five options - Attack, Take Cover, Retreat, Search, Call for
            help. Watch how the choice is made, not just what is chosen.
          </p>
        </div>

        <div className="rise" style={{ animationDelay: '80ms', display: 'flex', gap: 10 }}>
          {['Attack', 'Take Cover', 'Retreat', 'Search', 'Call for help'].map((o) => (
            <span key={o} className="tag tag--accent" style={{ fontSize: 12.5 }}>
              {o}
            </span>
          ))}
        </div>

        <div className="rise-kids" style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '186px minmax(0, 1.15fr) minmax(0, 1.25fr) 168px 128px 218px',
              gap: 18,
              paddingBottom: 10,
              borderBottom: '1px solid rgba(150,180,225,0.28)',
            }}
          >
            {['Approach', 'How it decides', 'What it chooses here', 'Authoring cost', 'Runtime cost', 'Shipped in'].map((h, i) => (
              <span key={h} className="t-label" style={{ fontSize: 11.5, textAlign: i >= 3 ? 'left' : 'left' }}>
                {h}
              </span>
            ))}
          </div>

          {APPROACHES.map((a) => (
            <div
              key={a.name}
              style={{
                display: 'grid',
                gridTemplateColumns: '186px minmax(0, 1.15fr) minmax(0, 1.25fr) 168px 128px 218px',
                gap: 18,
                padding: '15px 0',
                borderBottom: '1px solid rgba(150,180,225,0.11)',
                alignItems: 'start',
              }}
            >
              <div>
                <div style={{ fontSize: 19, fontWeight: 600, color: a.accent, fontFamily: 'var(--font-display)' }}>{a.name}</div>
              </div>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.45, color: '#a6b6cf' }}>{a.how}</p>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.45, color: '#dfe8f6' }}>{a.here}</p>
              <span style={{ fontSize: 13.5, lineHeight: 1.4, color: '#8a9ab4' }}>{a.authored}</span>
              <span style={{ fontSize: 13.5, lineHeight: 1.4, color: '#8a9ab4' }}>{a.runtime}</span>
              <span style={{ fontSize: 13.5, lineHeight: 1.4, color: '#8a9ab4' }}>{a.shipped}</span>
            </div>
          ))}
        </div>

        <footer className="s-foot" style={{ paddingTop: 2 }}>
          <span style={{ maxWidth: 1240 }}>
            <Cite n={6}>Orkin, Three States and a Plan, GDC 2006 - GOAP, preconditions and effects</Cite>{' '}
            &nbsp;&middot;&nbsp; <Cite n={19}>Mark, Infinite Axis Utility System</Cite> &nbsp;&middot;&nbsp;{' '}
            <Cite n={10}>Zubek, Needs-Based AI</Cite>
          </span>
          <span className="t-mono" style={{ whiteSpace: 'nowrap', color: '#f5b23e' }}>
            cost rises left to right &rarr;
          </span>
        </footer>
      </div>
    </Slide>
  )
}
