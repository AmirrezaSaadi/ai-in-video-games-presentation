import { Cite, Figure, Slide, SlideHead } from '../components/primitives'
import { asset } from '../presentation/assets'

type Node = { year: string; label: string; detail: string }

/** One horizontal rail with a dot per milestone; year above, label below. */
function Rail({ nodes, accent, tone = 'dim' }: { nodes: Node[]; accent: string; tone?: 'dim' | 'hot' }) {
  return (
    <div style={{ position: 'relative', display: 'flex', width: '100%' }}>
      {/* the rail itself */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 40,
          height: 1,
          background:
            tone === 'hot'
              ? `linear-gradient(90deg, ${accent}, rgba(232,121,249,0.55))`
              : 'linear-gradient(90deg, rgba(150,180,225,0.5), rgba(150,180,225,0.16))',
        }}
      />
      {nodes.map((n) => (
        <div key={n.year + n.label} style={{ flex: '1 1 0', minWidth: 0, paddingRight: 14, position: 'relative' }}>
          <div
            className="t-mono"
            style={{ fontSize: 13, letterSpacing: '0.08em', color: accent, height: 26, lineHeight: '26px' }}
          >
            {n.year}
          </div>
          <div
            style={{
              width: 11,
              height: 11,
              marginTop: 8,
              marginBottom: 12,
              background: '#05070c',
              border: `2px solid ${accent}`,
              transform: 'rotate(45deg)',
            }}
          />
          <div style={{ fontSize: 15.5, fontWeight: 600, color: '#eaf1fb', lineHeight: 1.22 }}>{n.label}</div>
          <div style={{ fontSize: 12.5, lineHeight: 1.42, color: '#8a9ab4', marginTop: 6 }}>{n.detail}</div>
        </div>
      ))}
    </div>
  )
}

const RULES_ERA: Node[] = [
  { year: '1951', label: 'NIMROD plays Nim', detail: 'A machine beats visitors at a game using explicit rules.' },
  { year: '1952', label: 'OXO on EDSAC', detail: "Tic-tac-toe as a strategy table, in Douglas's doctorate." },
  { year: '1978', label: 'Space Invaders', detail: 'The speed-up was an 8080 hardware side effect, kept as a feature.' },
  { year: '1980', label: 'Pac-Man', detail: 'Four ghosts, four targeting rules, no randomness at all.' },
  { year: '1980', label: 'Rogue', detail: 'The first known procedurally generated dungeon levels.' },
  { year: '1984', label: 'Elite', detail: 'Eight galaxies of 256 planets derived from one seed number.' },
  { year: '1989', label: 'Populous', detail: 'Followers act on their own; you cannot command them.' },
  { year: '1997', label: 'Age of Empires', detail: 'An opponent that wins by tactics, not bonus resources.' },
  { year: '2005', label: 'Halo 2', detail: 'The behaviour-tree milestone - it popularised the idea.' },
  { year: '2008', label: 'Left 4 Dead', detail: 'The AI Director paces the fight; it does not aim it.' },
]

const LEARNING_ERA: Node[] = [
  { year: '2013-15', label: 'DQN', detail: 'One network learns 49 Atari games from pixels alone.' },
  { year: '2016', label: 'AlphaGo', detail: 'Deep networks plus tree search beat a Go professional.' },
  { year: '2017', label: 'AlphaGo Zero', detail: 'The same strength from self-play, with no human games.' },
  { year: '2019', label: 'AlphaStar & OpenAI Five', detail: 'Grandmaster StarCraft II; Dota 2 world champions beaten.' },
  { year: '2022', label: 'Gran Turismo Sophy', detail: 'Outraces champion drivers - and is not in the retail game.' },
  { year: '2023+', label: 'Generative tooling', detail: 'Drafting barks, generating faces, conversational NPCs.' },
]

export default function Slide04History() {
  return (
    <Slide accent="#4cc9f0" accent2="#e879f9">
      <SlideHead kicker="A Brief History" index={4} total={17} />

      <div className="s-body" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="rise" style={{ display: 'flex', alignItems: 'baseline', gap: 26 }}>
          <h1 className="t-title" style={{ fontSize: 50 }}>
            From rule tables to <span className="t-accent">learned policies</span>
          </h1>
          <p className="t-small" style={{ maxWidth: 520, fontSize: 16 }}>
            The first forty years of game AI are almost entirely hand-authored rules. Learning-based systems arrive late, and
            mostly in research.
          </p>
        </div>

        <section className="rise" style={{ animationDelay: '80ms' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
            <span className="t-label" style={{ color: '#4cc9f0' }}>
              Era I &middot; hand-written intelligence
            </span>
            <span style={{ flex: 1, height: 1, background: 'rgba(150,180,225,0.18)' }} />
          </div>
          <Rail nodes={RULES_ERA} accent="#4cc9f0" />
        </section>

        <section className="rise" style={{ animationDelay: '160ms' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 9 }}>
            <span className="t-mono" style={{ fontSize: 10.5, letterSpacing: '0.16em', color: '#6d7f99' }}>
              VISUAL ANCHORS, 1978 - 2016
            </span>
            <span style={{ flex: 1, height: 1, background: 'rgba(150,180,225,0.12)' }} />
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            <Figure
              src={asset('/img/space-invaders-cabinet.jpg')}
              alt="Space Invaders arcade cabinet"
              caption="Space Invaders, 1978"
              ratio={16 / 9}
              style={{ flex: '1 1 0', minWidth: 0 }}
            />
            <Figure
              src={asset('/img/pacman-ghosts.svg')}
              alt="Blinky, Pinky, Inky and Clyde"
              caption="The four Pac-Man ghosts, 1980"
              ratio={16 / 9}
              style={{ flex: '1 1 0', minWidth: 0, background: '#070a11' }}
            />
            <Figure
              src={asset('/img/bbc-micro.jpg')}
              alt="BBC Micro computer"
              caption="BBC Micro - the machine Elite shipped on, 1984"
              ratio={16 / 9}
              style={{ flex: '1 1 0', minWidth: 0 }}
            />
            <Figure
              src={asset('/img/rogue-ascii.png')}
              alt="Rogue ASCII dungeon screen"
              caption="Rogue, 1980 - generated dungeons"
              ratio={16 / 9}
              fit="contain"
              style={{ flex: '1 1 0', minWidth: 0, background: '#070a11' }}
            />
            <Figure
              src={asset('/img/alphago-game4.jpg')}
              alt="Go board diagram of AlphaGo versus Lee Sedol, game 4"
              caption="AlphaGo vs Lee Sedol, game 4, 2016"
              ratio={16 / 9}
              style={{ flex: '1 1 0', minWidth: 0 }}
            />
          </div>
        </section>

        <section
          className="rise"
          style={{
            animationDelay: '240ms',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <span className="t-label" style={{ color: '#e879f9', whiteSpace: 'nowrap' }}>
            Era II &middot; learned and generated
          </span>
          <span style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(232,121,249,0.55), rgba(150,180,225,0.16))' }} />
        </section>

        <section className="rise" style={{ animationDelay: '300ms' }}>
          <Rail nodes={LEARNING_ERA} accent="#e879f9" tone="hot" />
        </section>

        <footer className="s-foot" style={{ paddingTop: 4 }}>
          <span style={{ maxWidth: 1180 }}>
            <Cite n={5}>Pac-Man Dossier, ROM-verified</Cite> &nbsp;&middot;&nbsp; <Cite n={12}>Isla, GDC 2005</Cite>{' '}
            &nbsp;&middot;&nbsp; <Cite n={7}>Booth, Valve 2009</Cite> &nbsp;&middot;&nbsp; <Cite n={24}>Mnih et al., Nature 2015</Cite>{' '}
            &nbsp;&middot;&nbsp; <Cite n={26}>Vinyals et al., Nature 2019</Cite> &nbsp;&middot;&nbsp; <Cite n={27}>Wurman et al., Nature 2022</Cite>
          </span>
          <span className="t-mono" style={{ whiteSpace: 'nowrap' }}>
            full list &rarr; slide 16
          </span>
        </footer>
      </div>
    </Slide>
  )
}
