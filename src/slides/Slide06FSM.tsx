import { Cite, Slide, SlideHead } from '../components/primitives'
import FSMDemo from '../demos/FSMDemo'

export default function Slide06FSM() {
  return (
    <Slide accent="#4cc9f0" bed="grid">
      <SlideHead kicker="Behaviour" index={6} total={17} />

      <div className="s-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="rise" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 30 }}>
          <h1 className="t-title" style={{ fontSize: 46 }}>
            Finite state machines
          </h1>
          <p className="t-small" style={{ maxWidth: 700, fontSize: 16, textAlign: 'right' }}>
            Five states, a handful of triggers, and a table saying exactly what happens next. Deterministic, trivial to debug -
            and the source of most enemy behaviour you have ever fought.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1214px) minmax(0, 1fr)', gap: 30, flex: '1 1 auto', minHeight: 0 }}>
          <div className="rise" style={{ animationDelay: '100ms', minHeight: 0 }}>
            <FSMDemo />
            <p className="t-mono" style={{ fontSize: 11.5, marginTop: 8, color: '#6d7f99', letterSpacing: '0.06em' }}>
              LIVE SIMULATION &middot; the guard's decisions come from the transition table on the right, not from scripts
              triggered at fixed positions
            </p>
          </div>

          <div className="rise" style={{ animationDelay: '180ms', display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0, overflow: 'hidden' }}>
            <div>
              <h2 className="t-label" style={{ marginBottom: 8 }}>
                How it works
              </h2>
              <dl className="deflist" style={{ fontSize: 13.5 }}>
                <div style={{ gridTemplateColumns: '88px 1fr', padding: '7px 0' }}>
                  <dt style={{ fontSize: 13.5 }}>States</dt>
                  <dd>Idle, Patrol, Alert, Chase, Attack</dd>
                </div>
                <div style={{ gridTemplateColumns: '88px 1fr', padding: '7px 0' }}>
                  <dt style={{ fontSize: 13.5 }}>Inputs</dt>
                  <dd>Player detected, in attack range, player lost, low health, timers</dd>
                </div>
                <div style={{ gridTemplateColumns: '88px 1fr', padding: '7px 0' }}>
                  <dt style={{ fontSize: 13.5 }}>Transition</dt>
                  <dd>Current state + input &rarr; next state. Rules are checked in priority order.</dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="t-label" style={{ marginBottom: 7 }}>
                Why they are everywhere
              </h2>
              <ul className="bullets bullets--tight" style={{ gap: 5 }}>
                <li style={{ fontSize: 14.5 }}>Cheap: one integer of state, no search, no planning at run time.</li>
                <li style={{ fontSize: 14.5 }}>Transparent: the designer authored every transition, so behaviour is predictable.</li>
                <li style={{ fontSize: 14.5 }}>Debuggable: print the state, print the trigger, watch the bug.</li>
              </ul>
              <p className="t-mono" style={{ fontSize: 11, marginTop: 6, lineHeight: 1.45 }}>
                F.E.A.R. shipped a whole squad shooter on a three-state machine: move, animate, use a smart object.{' '}
                <Cite n={6}>Orkin, GDC 2006</Cite>
              </p>
            </div>

            <div>
              <h2 className="t-label" style={{ marginBottom: 7 }}>
                Where they break
              </h2>
              <ul className="bullets bullets--tight" style={{ gap: 5 }}>
                <li style={{ fontSize: 14.5 }}>
                  Transitions multiply: ten states can need ninety hand-written crossings.
                </li>
                <li style={{ fontSize: 14.5 }}>
                  No memory and no plan: every situation must be anticipated by a human, in advance.
                </li>
                <li style={{ fontSize: 14.5 }}>Hierarchical and stack-based machines delay the problem; they do not remove it.</li>
              </ul>
            </div>

            <div className="panel panel--accent" style={{ marginTop: 'auto', padding: '13px 16px' }}>
              <p className="t-label" style={{ marginBottom: 6 }}>
                Pac-Man: the same idea, in 1980
              </p>
              <p className="t-small" style={{ fontSize: 13.5, lineHeight: 1.45 }}>
                Each ghost has one fixed targeting rule and shares one tile-following routine. Ties break in a fixed order (up,
                left, down, right); ghosts never voluntarily reverse; and the scatter/chase modes alternate on each level's fixed
                timer table. <Cite n={5}>Pittman, The Pac-Man Dossier</Cite>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  )
}
