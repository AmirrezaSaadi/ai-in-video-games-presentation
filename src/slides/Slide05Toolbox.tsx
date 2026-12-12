import type { CSSProperties } from 'react'
import { Cite, Slide, SlideHead } from '../components/primitives'

/* The five families, each answering a different question. Widths and vertical
   offsets differ deliberately - these are not five equal feature cards. */
const GROUPS = [
  {
    key: 'Behaviour',
    question: 'What am I doing right now?',
    accent: '#4cc9f0',
    flex: 1,
    drop: 0,
    items: ['Finite State Machines', 'Behaviour Trees', 'Hierarchical / stack-based FSMs'],
    used: 'Almost every shipped NPC',
    cost: 'cheap',
  },
  {
    key: 'Navigation',
    question: 'How do I get there?',
    accent: '#22a7d6',
    flex: 1,
    drop: 26,
    items: ["Dijkstra's algorithm", 'A* with a heuristic', 'Navigation meshes', 'Flow fields for crowds'],
    used: 'Anything that walks on legs or wheels',
    cost: 'cheap to modest',
  },
  {
    key: 'Decision-making',
    question: 'What is the best thing to do?',
    accent: '#f5b23e',
    flex: 1.15,
    drop: 0,
    items: ['Rule-based / production rules', 'Decision trees', 'Utility AI', 'Goal-Oriented Action Planning'],
    used: 'F.E.A.R., Guild Wars 2, The Sims',
    cost: 'modest to costly',
  },
  {
    key: 'Learning',
    question: 'How do I improve with experience?',
    accent: '#e879f9',
    flex: 0.95,
    drop: 26,
    items: ['Supervised learning', 'Reinforcement learning', 'Deep RL / imitation learning'],
    used: 'Research, plus a few shipped mechanics',
    cost: 'expensive',
  },
  {
    key: 'Generation',
    question: 'How is the world created?',
    accent: '#34d399',
    flex: 1,
    drop: 0,
    items: ['Noise (Perlin, simplex)', 'L-systems', 'Cellular automata', 'BSP dungeons', 'Wave function collapse'],
    used: 'Minecraft, Elite, Diablo, No Man\u2019s Sky',
    cost: 'cheap to modest',
  },
]

export default function Slide05Toolbox() {
  return (
    <Slide accent="#4cc9f0" bed="dots">
      <SlideHead kicker="Techniques" index={5} total={17} />

      <div className="s-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="rise" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 30 }}>
          <h1 className="t-title" style={{ fontSize: 50 }}>
            The game AI <span className="t-accent">toolbox</span>
          </h1>
          <p className="t-small" style={{ maxWidth: 620, fontSize: 16, textAlign: 'right' }}>
            Five families of technique. They are not competitors - a single soldier in F.E.A.R. runs all of the first three at
            once.
          </p>
        </div>

        <div className="rise-kids" style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flex: '1 1 auto', minHeight: 0 }}>
          {GROUPS.map((g) => (
            <article
              key={g.key}
              style={
                {
                  '--accent': g.accent,
                  flex: `${g.flex} 1 0`,
                  minWidth: 0,
                  marginTop: g.drop,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  padding: '20px 18px 18px',
                  background: 'rgba(255,255,255,0.024)',
                  border: '1px solid rgba(150,180,225,0.13)',
                  minHeight: 0,
                } as CSSProperties
              }
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 22,
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  color: g.accent,
                }}
              >
                {g.key}
              </span>
              <span className="t-mono" style={{ fontSize: 12.5, lineHeight: 1.4, color: '#8a9ab4', minHeight: 34 }}>
                &ldquo;{g.question}&rdquo;
              </span>
              <ul className="bullets bullets--tight" style={{ gap: 8 }}>
                {g.items.map((it) => (
                  <li key={it} style={{ fontSize: 15.5, paddingLeft: 18 }}>
                    {it}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 7 }}>
                <span style={{ fontSize: 12.5, color: '#a6b6cf', lineHeight: 1.35 }}>{g.used}</span>
                <span
                  className="t-mono"
                  style={{
                    fontSize: 11,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: g.accent,
                    opacity: 0.85,
                  }}
                >
                  {g.cost}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div
          className="rise"
          style={{
            animationDelay: '520ms',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 26,
            borderTop: '1px solid rgba(150,180,225,0.16)',
            paddingTop: 16,
          }}
        >
          <p className="t-small" style={{ fontSize: 15.5 }}>
            <b className="t-em">Behaviour</b> answers the current moment; <b className="t-em">decision-making</b> answers what
            is worth doing; <b className="t-em">navigation</b> answers how to physically get there.
          </p>
          <p className="t-small" style={{ fontSize: 15.5 }}>
            <b className="t-em">Learning</b> replaces hand-authoring with experience, and is still rare in shipped NPCs.{' '}
            <Cite n={28}>Pfau et al., CHI PLAY 2020</Cite>
          </p>
          <p className="t-small" style={{ fontSize: 15.5 }}>
            <b className="t-em">Generation</b> builds content rather than controlling an agent - and mostly without any AI at
            all. <Cite n={22}>Summerville et al., PCGML</Cite>
          </p>
        </div>
      </div>
    </Slide>
  )
}
