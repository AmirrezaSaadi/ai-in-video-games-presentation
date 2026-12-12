import type { CSSProperties } from 'react'
import { Slide, SlideHead } from '../components/primitives'

/* Each entry is a question a player would ask, paired with the technique that
   actually produces the effect - and the honest note that none of it required
   machine learning. */
const HOOKS = [
  {
    q: 'Why do the ghosts seem to know where I am going?',
    game: 'Pac-Man, 1980',
    answer:
      'Four fixed targeting rules, one per ghost. Blinky aims at your tile; Pinky aims four tiles ahead of you; Inky reflects Blinky about a point ahead of you; Clyde chases until he is eight tiles away, then loses his nerve.',
    note: 'No learning. No randomness. A hand-written state machine.',
    accent: '#f5b23e',
  },
  {
    q: 'Why do the soldiers in F.E.A.R. seem to out-think me?',
    game: 'F.E.A.R., 2005',
    answer:
      'They plan. A real-time planner searches over designer-authored actions, with preconditions and effects, to satisfy the highest-priority goal - and re-plans the moment a door is slammed in their face.',
    note: 'A planner, not a learner. A* over actions, not over pixels.',
    accent: '#ff5470',
  },
  {
    q: 'Why does my Sim keep walking to the fridge?',
    game: 'The Sims, 2000',
    answer:
      'Objects advertise what they can do for a Sim. The fridge shouts "I can satisfy Hunger". The Sim scores every advertisement against its decaying needs and picks among the best.',
    note: 'Utility scoring by hand, not a neural network.',
    accent: '#34d399',
  },
]

export default function Slide02BigQuestion() {
  return (
    <Slide accent="#4cc9f0" accent2="#8b5cf6" bed="dots">
      <SlideHead kicker="The Big Question" index={2} total={17} />

      <div className="s-body" style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
        <div className="rise">
          <h1 className="t-title" style={{ maxWidth: 1180 }}>
            What makes a game feel <span className="t-accent">intelligent</span>?
          </h1>
          <p className="t-lede" style={{ marginTop: 18, maxWidth: 1020 }}>
            Not one of the three examples below used machine learning. That mismatch - between how smart a game feels and how
            smart it actually is - is the subject of this talk.
          </p>
        </div>

        <div
          className="rise-kids"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, flex: '1 1 auto', minHeight: 0 }}
        >
          {HOOKS.map((h, i) => (
            <article
              key={h.game}
              style={
                {
                  '--accent': h.accent,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  padding: '24px 24px 22px',
                  background: 'rgba(255,255,255,0.026)',
                  border: '1px solid rgba(150,180,225,0.14)',
                  borderTop: `2px solid ${h.accent}`,
                  minHeight: 0,
                } as CSSProperties
              }
            >
              <span className="t-label" style={{ color: h.accent }}>
                Example {i + 1} &middot; {h.game}
              </span>
              <h2 className="t-h2" style={{ fontSize: 27, lineHeight: 1.18 }}>
                &ldquo;{h.q}&rdquo;
              </h2>
              <p className="t-small" style={{ fontSize: 17.5, lineHeight: 1.5 }}>
                {h.answer}
              </p>
              <p
                className="t-mono"
                style={{ marginTop: 'auto', fontSize: 13, lineHeight: 1.5, color: h.accent, opacity: 0.95 }}
              >
                {h.note}
              </p>
            </article>
          ))}
        </div>

        <div
          className="rise"
          style={{
            animationDelay: '460ms',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 30,
            borderTop: '1px solid rgba(150,180,225,0.16)',
            paddingTop: 20,
          }}
        >
          {[
            'Why do enemies appear to understand our actions?',
            'How do NPCs decide what to do next?',
            'How do games create worlds too large to build?',
            'How can a game react to how you play?',
          ].map((q, i) => (
            <div key={q} style={{ display: 'flex', gap: 12, alignItems: 'baseline' }}>
              <span className="t-mono" style={{ color: '#4cc9f0', fontSize: 13 }}>
                0{i + 1}
              </span>
              <span style={{ fontSize: 16.5, lineHeight: 1.42, color: '#a6b6cf' }}>{q}</span>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  )
}
