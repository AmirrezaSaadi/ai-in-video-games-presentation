import { Cite, Slide, SlideHead } from '../components/primitives'

/* The agent loop, drawn once and reused conceptually by later slides. */
function AgentLoop() {
  return (
    <svg viewBox="0 0 820 560" className="diagram" style={{ width: '100%', height: 'auto' }} role="img" aria-label="An agent perceives its environment, decides, and acts on the environment">
      <defs>
        <marker id="s3-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="rgba(160,190,235,0.55)" />
        </marker>
        <marker id="s3-arrow-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#4cc9f0" />
        </marker>
      </defs>

      <text x="20" y="26" fontSize="15" fill="#a6b6cf">
        actions change the world, which changes the next percept
      </text>

      {/* agent container */}
      <rect x="10" y="72" width="430" height="440" fill="rgba(76,201,240,0.035)" stroke="rgba(76,201,240,0.34)" strokeWidth="1.4" />
      <text x="24" y="60" className="d-title" style={{ fill: '#4cc9f0' }}>
        AGENT (the NPC)
      </text>

      <rect className="d-box d-box--accent" x="40" y="96" width="370" height="94" />
      <text x="58" y="126" className="d-title" fontSize="20">
        1 &nbsp;Perception
      </text>
      <text x="58" y="152" fontSize="14" fill="#c2cfe2">
        sensors: sight, hearing, memory
      </text>
      <text x="58" y="174" fontSize="14" fill="#c2cfe2">
        of the last known position
      </text>

      <rect x="40" y="216" width="370" height="168" fill="rgba(255,255,255,0.03)" stroke="rgba(160,190,235,0.3)" strokeWidth="1.4" />
      <text x="58" y="246" className="d-title" fontSize="20">
        2 &nbsp;Decision-making
      </text>
      <text x="58" y="272" fontSize="14" fill="#c2cfe2">
        pick the next action from the state
      </text>
      <text x="58" y="300" fontSize="13.5" fill="#93a5c0">
        finite state machine &middot; behaviour tree
      </text>
      <text x="58" y="322" fontSize="13.5" fill="#93a5c0">
        utility scoring &middot; goal-oriented planning
      </text>
      <text x="58" y="344" fontSize="13.5" fill="#93a5c0">
        learned policy (rare in shipped games)
      </text>

      <rect className="d-box" x="40" y="408" width="370" height="94" />
      <text x="58" y="438" className="d-title" fontSize="20">
        3 &nbsp;Action
      </text>
      <text x="58" y="464" fontSize="14" fill="#c2cfe2">
        actuators: move, shoot, speak,
      </text>
      <text x="58" y="486" fontSize="14" fill="#c2cfe2">
        open a door, call for help
      </text>

      {/* internal flow */}
      <path d="M 225 190 L 225 216" className="d-line" markerEnd="url(#s3-arrow)" />
      <path d="M 225 384 L 225 408" className="d-line" markerEnd="url(#s3-arrow)" />

      {/* environment */}
      <rect x="560" y="170" width="250" height="300" fill="rgba(139,92,246,0.05)" stroke="rgba(139,92,246,0.36)" strokeWidth="1.4" />
      <text x="578" y="202" className="d-title" style={{ fill: '#c4b5fd' }}>
        ENVIRONMENT
      </text>
      <text x="578" y="232" fontSize="13.5" fill="#93a5c0">
        the level, the physics,
      </text>
      <text x="578" y="252" fontSize="13.5" fill="#93a5c0">
        the other NPCs, and you
      </text>
      <rect x="578" y="274" width="214" height="40" fill="rgba(255,255,255,0.04)" stroke="rgba(160,190,235,0.22)" />
      <text x="592" y="300" fontSize="14" fill="#c2cfe2">
        shared world state
      </text>
      <rect x="578" y="320" width="214" height="40" fill="rgba(255,255,255,0.04)" stroke="rgba(160,190,235,0.22)" />
      <text x="592" y="346" fontSize="14" fill="#c2cfe2">
        navmesh, cover points
      </text>
      <rect x="578" y="366" width="214" height="40" fill="rgba(255,255,255,0.04)" stroke="rgba(160,190,235,0.22)" />
      <text x="592" y="392" fontSize="14" fill="#c2cfe2">
        audio &amp; visual events
      </text>

      {/* sense loop */}
      <path d="M 556 240 L 446 240" className="d-line d-dash" markerEnd="url(#s3-arrow)" />
      <text x="466" y="228" fontSize="13.5" fill="#93a5c0">
        percepts
      </text>

      {/* act loop */}
      <path d="M 225 502 C 225 542, 700 548, 700 474" className="d-flow" markerEnd="url(#s3-arrow-a)" />

      {/* the player */}
      <circle cx="740" cy="64" r="14" fill="#eaf1fb" />
      <circle cx="740" cy="64" r="28" fill="none" stroke="rgba(234,241,251,0.28)" strokeWidth="1.6" />
      <text x="740" y="108" textAnchor="middle" fontSize="13.5" fill="#eaf1fb">
        the player
      </text>
      <path d="M 740 92 L 706 164" className="d-line d-dash" />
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
