import { Cite, Figure, Slide, SlideHead } from '../components/primitives'
import { asset } from '../presentation/assets'

const TECHNIQUES = [
  {
    name: 'Gradient noise',
    detail:
      'Perlin noise (1983, described at SIGGRAPH 1985) gives smooth, controllable randomness. Summing several octaves of it produces coastlines, hills and caves.',
    meta: 'Perlin, 1983',
  },
  {
    name: 'L-systems',
    detail:
      'Lindenmayer systems (1968) are parallel rewriting grammars: apply the rules repeatedly and the result looks like a branching plant.',
    meta: 'Lindenmayer, 1968',
  },
  {
    name: 'Cellular automata',
    detail:
      'Seed a grid randomly, then repeatedly apply one local rule. Noise becomes connected, cave-like spaces.',
    meta: 'Roguelikes and beyond',
  },
  {
    name: 'BSP dungeons',
    detail:
      'Recursively split the map in two, grow one room in each leaf of the resulting tree, then connect siblings. Rooms never overlap.',
    meta: 'Rogue, Diablo',
  },
  {
    name: 'Wave function collapse',
    detail:
      'Model synthesis: treat each tile as a superposition of possibilities and collapse the most constrained one, propagating constraints. Constraints replace randomness.',
    meta: 'Merrell 2007, Gumin 2016',
  },
]

export default function Slide10PCG() {
  return (
    <Slide accent="#34d399" bed="dots">
      <SlideHead kicker="Generation" index={10} total={17} />

      <div className="s-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="rise" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 30 }}>
          <h1 className="t-title" style={{ fontSize: 46 }}>
            Procedural content generation
          </h1>
          <p className="t-small" style={{ maxWidth: 760, fontSize: 16, textAlign: 'right' }}>
            Generating content by algorithm rather than by hand - terrain, maps, levels, dungeons, items. The single most
            important correction on this slide: <b className="t-em">most PCG is not AI.</b>
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.06fr) minmax(0, 0.94fr)', gap: 26, flex: '1 1 auto', minHeight: 0 }}>
          {/* -------------------------------------------------- techniques */}
          <section className="rise" style={{ animationDelay: '80ms', minHeight: 0 }}>
            <h2 className="t-label" style={{ marginBottom: 12, color: '#34d399' }}>
              The recipe book
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {TECHNIQUES.map((t) => (
                <div key={t.name} style={{ padding: '11px 0', borderTop: '1px solid rgba(150,180,225,0.13)' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
                    <span style={{ fontSize: 16.5, fontWeight: 600, color: '#eaf1fb' }}>{t.name}</span>
                    <span className="t-mono" style={{ fontSize: 10.5, color: '#6d7f99', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
                      {t.meta}
                    </span>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: 14.5, lineHeight: 1.45, color: '#a6b6cf' }}>{t.detail}</p>
                </div>
              ))}
            </div>
            <p className="t-mono" style={{ fontSize: 11, marginTop: 12, lineHeight: 1.5 }}>
              <Cite n={20}>Togelius et al., PCG goals &amp; challenges</Cite> &nbsp;&middot;&nbsp;{' '}
              <Cite n={21}>Hendrikx et al., PCG survey</Cite>
            </p>
          </section>

          {/* -------------------------------------------------- minecraft */}
          <section className="rise" style={{ animationDelay: '140ms', display: 'flex', flexDirection: 'column', gap: 13, minHeight: 0 }}>
            <h2 className="t-label" style={{ marginBottom: 0, color: '#34d399' }}>
              Minecraft: a seed and a noise function
            </h2>
            <div style={{ display: 'flex', gap: 13 }}>
              <Figure
                src={asset('/img/minecraft-mountains.jpg')}
                alt="Minecraft mountain biome terrain"
                caption="Terrain from gradient noise"
                ratio={16 / 10}
                style={{ flex: '1 1 0', minWidth: 0 }}
              />
              <Figure
                src={asset('/img/minecraft-jungle.jpg')}
                alt="Minecraft jungle biome"
                caption="Biome selected before terrain"
                ratio={16 / 10}
                style={{ flex: '1 1 0', minWidth: 0 }}
              />
            </div>
            <ul className="bullets bullets--tight" style={{ gap: 8 }}>
              <li style={{ fontSize: 15 }}>
                Terrain is <b className="t-em">gradient noise</b> - Perlin and simplex - summed over several octaves of different
                frequency and amplitude.
              </li>
              <li style={{ fontSize: 15 }}>
                The world is a function of position and one <b className="t-em">seed</b>: the same seed always generates the same
                terrain, which is why seeds are shareable.
              </li>
              <li style={{ fontSize: 15 }}>
                Generation runs in ordered stages over 16&times;16 chunks - biomes are chosen before the terrain shape, then
                carvers, features, lighting, spawn.
              </li>
            </ul>
            <p className="t-mono" style={{ fontSize: 11, marginTop: 'auto', lineHeight: 1.5 }}>
              <Cite n={23}>Minecraft Wiki, World generation</Cite>
            </p>
          </section>

          {/* -------------------------------------------------- nms + verdict */}
          <section className="rise" style={{ animationDelay: '200ms', display: 'flex', flexDirection: 'column', gap: 13, minHeight: 0 }}>
            <h2 className="t-label" style={{ marginBottom: 0, color: '#34d399' }}>
              No Man&rsquo;s Sky: one number, a universe
            </h2>
            <div className="panel" style={{ padding: '15px 17px' }}>
              <div className="t-num" style={{ fontSize: 34, lineHeight: 1, color: '#eaf9f2' }}>
                18,446,744,073,709,551,616
              </div>
              <div className="t-mono" style={{ fontSize: 11, letterSpacing: '0.08em', color: '#8a9ab4', marginTop: 6 }}>
                PLANETS &middot; 2^64 &middot; GENERATED FROM A SINGLE SEED
              </div>
              <p className="t-small" style={{ fontSize: 14.5, marginTop: 10 }}>
                Deterministic algorithms rather than randomness: the same seed always produces the same galaxy. Hello Games then
                reworked generation after launch - <em>Atlas Rises</em> (2017) regenerated terrain and foliage - so even a
                &ldquo;fixed&rdquo; universe is a shipped, versioned artefact.
              </p>
            </div>
            <p className="t-mono" style={{ fontSize: 11, lineHeight: 1.5 }}>
              The widely quoted &ldquo;superformula and L-systems&rdquo; detail comes from Hello Games&rsquo; GDC talk and
              secondary write-ups rather than a primary technical paper - treat it as attributed, not proven.
            </p>

            <div
              style={{
                marginTop: 'auto',
                padding: '16px 18px',
                background: 'rgba(52,211,153,0.07)',
                border: '1px solid rgba(52,211,153,0.4)',
              }}
            >
              <p className="t-label" style={{ marginBottom: 8, color: '#34d399' }}>
                The correction
              </p>
              <p className="t-small" style={{ fontSize: 15, lineHeight: 1.5 }}>
                Noise, L-systems, cellular automata, BSP and wave function collapse are <b className="t-em">constructive
                algorithms</b> whose parameters are set by designers. Nothing is trained, so nothing here is AI in the machine-learning
                sense. Generation <em>by</em> machine learning has a separate name - <b className="t-em">PCGML</b>: models trained
                on existing game content (LSTMs, autoencoders, CNNs, Markov models).{' '}
                <Cite n={22}>Summerville et al.</Cite>
              </p>
            </div>
          </section>
        </div>
      </div>
    </Slide>
  )
}
