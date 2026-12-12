import type { CSSProperties } from 'react'
import { Cite, Slide, SlideHead } from '../components/primitives'

const LANES = [
  {
    key: 'Shipped today',
    status: 'IN RELEASED GAMES',
    accent: '#34d399',
    solid: true,
    items: [
      { t: 'Generative tooling for writing', d: 'Ubisoft Ghostwriter generates first-draft NPC barks so writers select and polish, rather than write every variation. Announced 2023.', refs: [29] },
      { t: 'Conversational NPCs', d: 'NVIDIA ACE bundles LLM, speech and facial animation models; listed adopters include KRAFTON for PUBG co-play characters.', refs: [30] },
      { t: 'ML inside the production pipeline', d: 'Facial animation, motion capture cleanup, animation blending, matchmaking and cheat detection - invisible, but shipped.' },
      { t: 'Learned behaviour as a core mechanic', d: 'Forza\u2019s Drivatar is imitation learning from player data, cited as one of the rare shipped cases where academic AI entered the product.', refs: [28] },
    ],
  },
  {
    key: 'Experimental',
    status: 'RESEARCH, SOMETIMES ON REAL ENGINES',
    accent: '#f5b23e',
    solid: true,
    items: [
      { t: 'LLM-driven social agents', d: 'Generative Agents puts 25 language-model agents in a sandbox with memory, reflection and planning. A research artefact, not a game.', refs: [31] },
      { t: 'PCG via machine learning', d: 'PCGML trains models on existing content - LSTMs, autoencoders, CNNs, Markov models - instead of writing a generator by hand.', refs: [22] },
      { t: 'Superhuman play in research', d: 'DQN across 49 Atari games, AlphaGo and AlphaZero, AlphaStar at Grandmaster StarCraft II, OpenAI Five beating Dota 2 world champions.', refs: [24, 26, 32] },
      { t: 'Deep RL against champions - not in the box', d: 'Gran Turismo Sophy out-raced champion drivers, but its interface is not enabled in the commercial game.', refs: [27] },
    ],
  },
  {
    key: 'Speculative',
    status: 'NOT ESTABLISHED',
    accent: '#8b5cf6',
    solid: false,
    items: [
      { t: 'Whole NPC casts driven by language models', d: 'Plausible within a demo; unproven for a shipped AAA cast where every line must be authored, rated, localised and reproducible.' },
      { t: 'Worlds that keep evolving from play', d: 'Continuous generation from player behaviour is easy to demonstrate and very hard to bound - and unbounded generation breaks pacing, balance and certification.' },
      { t: 'End-to-end generated content pipelines', d: 'Replacing authored design rather than assisting it. The tooling trend points this way; the shipped evidence does not yet.' },
    ],
  },
]

export default function Slide15Future() {
  return (
    <Slide accent="#8b5cf6" accent2="#4cc9f0" tone="navy">
      <SlideHead kicker="What comes next" index={15} total={17} />

      <div className="s-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="rise" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 30 }}>
          <h1 className="t-title" style={{ fontSize: 46 }}>
            The future - in <span className="t-accent">three lanes</span>
          </h1>
          <p className="t-small" style={{ maxWidth: 780, fontSize: 16, textAlign: 'right' }}>
            Everything here is sorted by evidence, not by enthusiasm. The right-hand lane is speculation, and it is labelled as
            speculation.
          </p>
        </div>

        <div className="rise-kids" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, flex: '1 1 auto', minHeight: 0 }}>
          {LANES.map((lane) => (
            <section
              key={lane.key}
              style={
                {
                  '--accent': lane.accent,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  padding: '20px 20px 18px',
                  border: `1px ${lane.solid ? 'solid' : 'dashed'} ${lane.accent}${lane.solid ? '' : '88'}`,
                  background: lane.solid ? `${lane.accent}0d` : 'rgba(255,255,255,0.014)',
                  minHeight: 0,
                } as CSSProperties
              }
            >
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, color: lane.accent }}>{lane.key}</div>
                <div className="t-mono" style={{ fontSize: 10.5, letterSpacing: '0.16em', color: '#7f93b0', marginTop: 5 }}>
                  {lane.status}
                </div>
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 12, margin: 0, padding: 0, listStyle: 'none' }}>
                {lane.items.map((it) => (
                  <li key={it.t}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: '#eaf1fb', lineHeight: 1.3 }}>{it.t}</div>
                    <div style={{ fontSize: 13.5, lineHeight: 1.45, color: '#a6b6cf', marginTop: 3 }}>
                      {it.d}
                      {it.refs && (
                        <>
                          {' '}
                          {it.refs.map((n) => (
                            <Cite key={n} n={n} />
                          ))}
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div
          className="rise"
          style={{
            animationDelay: '520ms',
            display: 'flex',
            gap: 18,
            alignItems: 'center',
            padding: '14px 18px',
            background: 'rgba(232,121,249,0.07)',
            border: '1px solid rgba(232,121,249,0.36)',
          }}
        >
          <span className="t-label" style={{ color: '#e879f9', whiteSpace: 'nowrap' }}>
            The constraint that decides all of this
          </span>
          <span style={{ fontSize: 15, color: '#dfe8f6', lineHeight: 1.45 }}>
            Game AI must be deterministic, debuggable, and fit inside a frame budget - the same reasons studios under-adopt
            academic AI. A transformer is not exempt from those constraints; it just makes them harder to satisfy.
          </span>
        </div>
      </div>
    </Slide>
  )
}
