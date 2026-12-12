import { Cite, Slide, SlideHead } from '../components/primitives'

/* The agent loop, drawn once and reused conceptually by later slides. */
function AgentLoop() {
  return (
    <svg viewBox="0 0 900 640" className="diagram" style={{ width: '100%', height: 'auto' }} role="img" aria-label="An agent perceives its environment, decides, and acts on the environment">
      <defs>
        <marker id="s3-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="rgba(160,190,235,0.55)" />
        </marker>
        <marker id="s3-arrow-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#4cc9f0" />
        </marker>
      </defs>

      {/* agent container */}
      <rect x="30" y="80" width="430" height="480" fill="rgba(76,201,240,0.035)" stroke="rgba(76,201,240,0.34)" strokeWidth="1.4" />
      <text x="46" y="66" className="d-title" style={{ fill: '#4cc9f0' }}>
        AGENT (the NPC)
      </text>

      <rect className="d-box d-box--accent" x="70" y="120" width="350" height="84" />
      <text x="90" y="152" className="d-title">1 &nbsp;Perception</text>
      <text x="90" y="178">sensors: sight, hearing, memory of last known position</text>

      <rect x="70" y="236" width="350" height="150" fill="rgba(255,255,255,0.03)" stroke="rgba(160,190,235,0.3)" strokeWidth="1.4" />
      <text x="90" y="268" className="d-title">2 &nbsp;Decision-making</text>
      <text x="90" y="296">pick the next action from the current state</text>
      <text x="90" y="322" className="d-label">finite state machine &middot; behaviour tree</text>
      <text x="90" y="344" className="d-label">utility scoring &middot; goal-oriented planning</text>
      <text x="90" y="366" className="d-label">learned policy (rare in shipped games)</text>

      <rect className="d-box" x="70" y="418" width="350" height="84" />
      <text x="90" y="450" className="d-title">3 &nbsp;Action</text>
      <text x="90" y="476">actuators: move, shoot, speak, open a door, call for help</text>

      {/* internal flow */}
      <path d="M 245 204 L 245 236" className="d-line" markerEnd="url(#s3-arrow)" />
      <path d="M 245 386 L 245 418" className="d-line" markerEnd="url(#s3-arrow)" />

      {/* environment */}
      <rect x="600" y="180" width="280" height="280" fill="rgba(139,92,246,0.05)" stroke="rgba(139,92,246,0.36)" strokeWidth="1.4" />
      <text x="620" y="214" className="d-title" style={{ fill: '#c4b5fd' }}>
        ENVIRONMENT
      </text>
      <text x="620" y="242" className="d-label">the level, the physics, the other</text>
      <text x="620" y="262" className="d-label">NPCs, and - critically - the player</text>
      <rect x="620" y="290" width="240" height="42" fill="rgba(255,255,255,0.04)" stroke="rgba(160,190,235,0.22)" />
      <text x="636" y="316">shared world state</text>
      <rect x="620" y="344" width="240" height="42" fill="rgba(255,255,255,0.04)" stroke="rgba(160,190,235,0.22)" />
      <text x="636" y="370">navmesh, cover points, damage</text>
      <rect x="620" y="398" width="240" height="42" fill="rgba(255,255,255,0.04)" stroke="rgba(160,190,235,0.22)" />
      <text x="636" y="424">audio &amp; visual events</text>

      {/* sense / act loop */}
      <path d="M 600 262 L 460 262" className="d-line d-dash" markerEnd="url(#s3-arrow)" />
      <text x="480" y="252" className="d-lab">percepts</text>

      <path d="M 420 500 C 420 580, 740 600, 740 460" className="d-flow" markerEnd="url(#s3-arrow-a)" />
      <text x="470" y="600" className="d-lab" style={{ fill: '#4cc9f0' }}>
        actions change the world, which changes the next percept
      </text>

      {/* player */}
      <circle cx="860" cy="120" r="16" fill="#eaf1fb" />
      <circle cx="860" cy="120" r="30" fill="none" stroke="rgba(234,241,251,0.28)" strokeWidth="1.6" />
      <text x="880" y="126" className="d-label" style={{ fill: '#eaf1fb' }}>
        the player
      </text>
      <path d="M 846 150 L 800 190" className="d-line d-dash" />
    </svg>
  )
}

export default function Slide03WhatIsGameAI() {
  return (
    <Slide accent="#4cc9f0" bed="grid">
      <SlideHead kicker="Foundations" index={3} total={17} />

      <div className="s-body" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 0.95fr)', gap: 44 }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h1 className="t-title rise" style={{ fontSize: 54 }}>
            What is <span className="t-accent">game AI</span>?
          </h1>

          <p className="t-body rise" style={{ marginTop: 20, animationDelay: '80ms', fontSize: 19 }}>
            The industry definition is refreshingly blunt: game AI is <em className="t-em">applied decision making</em> in the
            context of games, and its job is to produce the <em className="t-em">appearance</em> of intelligence and a
            particular player experience - not human-level intelligence. <Cite n={2}>Dill, Game AI Pro</Cite>
          </p>

          <p className="t-body rise" style={{ marginTop: 14, animationDelay: '140ms', fontSize: 19 }}>
            Academically the field is broader: AI <em className="t-em">in</em> games (controlling characters) and AI{' '}
            <em className="t-em">for</em> games (generating content, modelling players). <Cite n={1}>Yannakakis &amp; Togelius</Cite>
          </p>

          <div className="rise" style={{ animationDelay: '220ms', marginTop: 26 }}>
            <h2 className="t-label" style={{ marginBottom: 12 }}>
              The vocabulary
            </h2>
            <dl className="deflist">
              <div>
                <dt>Agent</dt>
                <dd>
                  Anything that perceives its environment through sensors and acts on it through actuators; its agent function
                  maps a percept sequence to an action. <Cite n={3}>Russell &amp; Norvig, AIMA</Cite>
                </dd>
              </div>
              <div>
                <dt>NPC</dt>
                <dd>
                  A computer-controlled character. Unlike a physics object it can <b>act</b>, not merely be acted upon, and it
                  runs a sense &rarr; think &rarr; act cycle.
                </dd>
              </div>
              <div>
                <dt>Environment</dt>
                <dd>
                  The level, its geometry, the other agents and the player - plus the shared world state the AI is allowed to
                  consult.
                </dd>
              </div>
              <div>
                <dt>Autonomy</dt>
                <dd>
                  The enemy must decide for itself; AI in games fills two roles, controlling individual units and acting as a
                  strategic opponent. <Cite n={4}>Laird &amp; van Lent</Cite>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <AgentLoop />
          <div className="panel panel--accent rise" style={{ animationDelay: '300ms', padding: '18px 22px' }}>
            <p className="t-label" style={{ marginBottom: 8 }}>
              The distinction this whole talk rests on
            </p>
            <p className="t-small" style={{ fontSize: 16.5 }}>
              <b className="t-em">Game AI is not academic AI.</b> Academic AI asks whether the system is rational or
              intelligent. Game AI asks whether the player is having a good time. A hand-written rule that produces a
              memorable chase is a success even though it learns nothing.
            </p>
          </div>
        </div>
      </div>
    </Slide>
  )
}
