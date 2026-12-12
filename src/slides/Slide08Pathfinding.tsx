import { Cite, Slide, SlideHead } from '../components/primitives'
import AStarDemo from '../demos/AStarDemo'

export default function Slide08Pathfinding() {
  return (
    <Slide accent="#4cc9f0" bed="grid">
      <SlideHead kicker="Navigation" index={8} total={17} />

      <div className="s-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="rise" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 30 }}>
          <h1 className="t-title" style={{ fontSize: 46 }}>
            Pathfinding and navigation
          </h1>
          <p className="t-small" style={{ maxWidth: 720, fontSize: 16, textAlign: 'right' }}>
            Navigation is the part of game AI that almost never uses machine learning, because the correct answer is knowable:
            there is a shortest route, and we can prove we found it.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1214px) minmax(0, 1fr)', gap: 30, flex: '1 1 auto', minHeight: 0 }}>
          <div className="rise" style={{ animationDelay: '100ms', minHeight: 0 }}>
            <AStarDemo />
            <p className="t-mono" style={{ fontSize: 11.5, marginTop: 8, color: '#6d7f99', letterSpacing: '0.06em' }}>
              LIVE A* &middot; drag to paint walls, drag the endpoints, then check the open set, the closed set and f = g + h on
              the right
            </p>
          </div>

          <div className="rise" style={{ animationDelay: '180ms', display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0, overflow: 'hidden' }}>
            <div>
              <h2 className="t-label" style={{ marginBottom: 8 }}>
                The evaluation function
              </h2>
              <div
                className="t-mono"
                style={{
                  padding: '11px 14px',
                  background: 'rgba(76,201,240,0.07)',
                  border: '1px solid rgba(76,201,240,0.34)',
                  fontSize: 20,
                  color: '#eaf1fb',
                  textAlign: 'center',
                }}
              >
                f(n) = g(n) + h(n)
              </div>
              <dl className="deflist" style={{ marginTop: 8, fontSize: 13 }}>
                <div style={{ gridTemplateColumns: '56px 1fr', padding: '6px 0' }}>
                  <dt style={{ fontSize: 13 }}>g(n)</dt>
                  <dd>Exact cost of the cheapest route found so far from the start to n.</dd>
                </div>
                <div style={{ gridTemplateColumns: '56px 1fr', padding: '6px 0' }}>
                  <dt style={{ fontSize: 13 }}>h(n)</dt>
                  <dd>The heuristic: an estimate of the remaining cost from n to the goal. Never measured, always guessed.</dd>
                </div>
                <div style={{ gridTemplateColumns: '56px 1fr', padding: '6px 0' }}>
                  <dt style={{ fontSize: 13 }}>f(n)</dt>
                  <dd>Estimated total cost of a route through n. A* always expands the lowest f.</dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="t-label" style={{ marginBottom: 7 }}>
                The two sets
              </h2>
              <p className="t-small" style={{ fontSize: 13.5 }}>
                <b className="t-em">Open set</b> (frontier): discovered, not yet expanded. <b className="t-em">Closed set</b>:
                already expanded. The amber cells are the open set; the blue trail is the closed set.
              </p>
            </div>

            <div>
              <h2 className="t-label" style={{ marginBottom: 7 }}>
                A* versus Dijkstra
              </h2>
              <p className="t-small" style={{ fontSize: 13.5 }}>
                Dijkstra (1959) is uniform-cost: no heuristic, so it floods outwards in every direction until the goal falls into
                the wave. Set <span className="t-mono">h(n) = 0</span> and A* becomes exactly Dijkstra.
              </p>
              <p className="t-small" style={{ fontSize: 13.5, marginTop: 6 }}>
                If h never overestimates the remaining cost it is <b className="t-em">admissible</b> - A* then returns a shortest
                path - and if <span className="t-mono">h(n) &le; cost(n,n&prime;) + h(n&prime;)</span> it is{' '}
                <b className="t-em">consistent</b>, so nothing is re-expanded. Manhattan suits 4-way grids, octile 8-way.{' '}
                <Cite n={16}>Patel, Red Blob Games</Cite>
              </p>
            </div>

            <div style={{ marginTop: 'auto' }}>
              <h2 className="t-label" style={{ marginBottom: 7 }}>
                From grid to world
              </h2>
              <p className="t-small" style={{ fontSize: 13.5 }}>
                Grids waste memory, so engines bake a <b className="t-em">navigation mesh</b>: triangles from the collision
                geometry, simplified per agent profile, searched as a graph, then string-pulled.{' '}
                <Cite n={17}>Recast &amp; Detour</Cite> For crowds a <b className="t-em">flow field</b> integrates cost-to-goal
                once and every agent reads the same direction. <Cite n={18}>Emerson, Game AI Pro ch. 23</Cite>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  )
}
