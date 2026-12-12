import { Cite, Slide, SlideHead } from '../components/primitives'
import QLearningDemo from '../demos/QLearningDemo'

/* The reinforcement learning loop, drawn horizontally so it can sit in the
   slide's header band. */
function RLLoop() {
  return (
    <svg
      viewBox="0 0 900 152"
      className="diagram"
      style={{ width: '100%', height: 'auto' }}
      role="img"
      aria-label="The reinforcement learning loop: the agent observes a state, chooses an action, and receives a reward from the environment"
    >
      <defs>
        <marker id="rl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="rgba(160,190,235,0.55)" />
        </marker>
        <marker id="rl-arrow-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#e879f9" />
        </marker>
      </defs>

      <text x="10" y="20" fontSize="15" fill="#a6b6cf">
        the agent is never told the right answer - only how good the last action felt
      </text>

      <rect className="d-box d-box--accent" x="10" y="36" width="300" height="86" />
      <text x="30" y="70" className="d-title" fontSize="20">
        AGENT
      </text>
      <text x="30" y="94" fontSize="14.5" fill="#a6b6cf">
        policy &pi;(a | s)
      </text>
      <text x="30" y="113" fontSize="14.5" fill="#a6b6cf">
        what to do in a state
      </text>

      <rect
        x="590"
        y="36"
        width="300"
        height="86"
        fill="rgba(139,92,246,0.07)"
        stroke="rgba(139,92,246,0.42)"
        strokeWidth="1.4"
      />
      <text x="610" y="70" className="d-title" fontSize="20" style={{ fill: '#c4b5fd' }}>
        ENVIRONMENT
      </text>
      <text x="610" y="94" fontSize="14.5" fill="#a6b6cf">
        the game: physics,
      </text>
      <text x="610" y="113" fontSize="14.5" fill="#a6b6cf">
        rules, other agents
      </text>

      <path d="M 310 56 L 588 56" className="d-line" markerEnd="url(#rl-arrow)" />
      <text x="352" y="46" fontSize="15" fill="#8a9ab4">
        action a
      </text>

      <path d="M 590 106 L 312 106" className="d-flow" markerEnd="url(#rl-arrow-a)" />
      <text x="352" y="132" fontSize="15" fill="#e879f9">
        state s&prime; and reward r
      </text>
    </svg>
  )
}

export default function Slide11MachineLearning() {
  return (
    <Slide accent="#e879f9" accent2="#8b5cf6" tone="navy">
      <SlideHead kicker="Learning" index={11} total={17} />

      <div className="s-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="rise" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)', gap: 34, alignItems: 'end' }}>
          <div>
            <h1 className="t-title" style={{ fontSize: 44 }}>
              Machine learning in games
            </h1>
            <p className="t-small" style={{ marginTop: 12, fontSize: 16.5 }}>
              Every technique so far was written by a designer. Learning replaces the designer&rsquo;s rules with experience -
              and it is still the exception in shipped NPCs.
            </p>
          </div>
          <RLLoop />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1214px) minmax(0, 1fr)', gap: 28, flex: '1 1 auto', minHeight: 0 }}>
          <div className="rise" style={{ animationDelay: '100ms', minHeight: 0 }}>
            <QLearningDemo />
            <p className="t-mono" style={{ fontSize: 11.5, marginTop: 8, color: '#6d7f99', letterSpacing: '0.06em' }}>
              LIVE Q-LEARNING &middot; tabular, real, and deliberately small - the same update rule a deep agent uses, written out
              on the right
            </p>
          </div>

          <div className="rise" style={{ animationDelay: '180ms', display: 'flex', flexDirection: 'column', gap: 11, minHeight: 0, overflow: 'hidden' }}>
            <div>
              <h2 className="t-label" style={{ marginBottom: 7 }}>
                Three flavours of learning
              </h2>
              <dl className="deflist" style={{ fontSize: 13 }}>
                <div style={{ gridTemplateColumns: '106px 1fr', padding: '6px 0' }}>
                  <dt style={{ fontSize: 13.5 }}>Supervised</dt>
                  <dd>Labelled examples; in games, imitation learning from human replays.</dd>
                </div>
                <div style={{ gridTemplateColumns: '106px 1fr', padding: '6px 0' }}>
                  <dt style={{ fontSize: 13.5 }}>Unsupervised</dt>
                  <dd>Structure with no labels - clustering, player segmentation.</dd>
                </div>
                <div style={{ gridTemplateColumns: '106px 1fr', padding: '6px 0' }}>
                  <dt style={{ fontSize: 13.5 }}>Reinforcement</dt>
                  <dd>Learn by acting, guided only by reward - never told the correct action.</dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="t-label" style={{ marginBottom: 7 }}>
                The update rule the demo is running
              </h2>
              <div
                className="t-mono"
                style={{
                  padding: '9px 12px',
                  background: 'rgba(232,121,249,0.07)',
                  border: '1px solid rgba(232,121,249,0.34)',
                  fontSize: 14,
                  lineHeight: 1.55,
                  color: '#eaf1fb',
                }}
              >
                Q(s, a) &larr; Q(s, a)
                <br />
                &nbsp;&nbsp;+ &alpha; &middot; [ r + &gamma; &middot; max<sub>a&prime;</sub> Q(s&prime;, a&prime;) &minus; Q(s, a) ]
              </div>
              <p className="t-small" style={{ fontSize: 13, marginTop: 7 }}>
                &alpha; is the learning rate, &gamma; discounts the future, and the bracket is the surprise.{' '}
                <Cite n={25}>Sutton &amp; Barto</Cite>
              </p>
            </div>

            <div>
              <h2 className="t-label" style={{ marginBottom: 6 }}>
                Exploration versus exploitation
              </h2>
              <p className="t-small" style={{ fontSize: 13.5 }}>
                The agent starts at &epsilon; = 1 and always explores; &epsilon; decays each episode until it exploits
                what it has learned. Pure exploitation never finds a better route, pure exploration never uses one.
              </p>
            </div>

            <div
              style={{
                marginTop: 'auto',
                padding: '13px 15px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(150,180,225,0.18)',
              }}
            >
              <p className="t-label" style={{ marginBottom: 6, color: '#e879f9' }}>
                Research is not shipping
              </p>
              <p className="t-small" style={{ fontSize: 13, lineHeight: 1.45 }}>
                DQN, AlphaGo and AlphaStar are research systems, not shipped opponents - Sophy out-raced champion drivers and
                is <b className="t-em">not enabled in the retail game</b>. A 2020 survey found only a small minority of shipped
                games use recent academic AI. <Cite n={24}>Mnih et al.</Cite> <Cite n={26}>Vinyals et al.</Cite>{' '}
                <Cite n={27}>Wurman et al.</Cite> <Cite n={28}>Pfau et al.</Cite>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  )
}
