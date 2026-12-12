import { Slide, SlideHead } from '../components/primitives'
import { REFERENCES } from '../data/references'

const TAKEAWAYS = [
  {
    n: '01',
    text: 'Game AI is far broader than machine learning. Most of it is hand-designed rules, graphs and search.',
  },
  {
    n: '02',
    text: 'Traditional algorithms still carry the industry: A* for movement, state machines and behaviour trees for behaviour, utility scoring for choices.',
  },
  {
    n: '03',
    text: 'The techniques are not competitors. A single NPC runs perception, decision-making, navigation and animation layers at once.',
  },
  {
    n: '04',
    text: 'Good game AI optimises the player\u2019s experience, not its own scoreboard. An AI that never loses is a broken game.',
  },
  {
    n: '05',
    text: 'The likely future is hybrid: authored systems with learned and generative components inside them, not learned systems replacing them.',
  },
]

/* The most load-bearing sources for an oral presentation. */
const SELECTED = [1, 2, 5, 6, 7, 8, 12, 13, 14, 16, 17, 22, 24, 26, 27, 28]

export default function Slide16Takeaways() {
  return (
    <Slide accent="#4cc9f0" bed="dots">
      <SlideHead kicker="Takeaways &amp; References" index={16} total={17} />

      <div className="s-body" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 44 }}>
        <div className="rise">
          <h1 className="t-title" style={{ fontSize: 44, marginBottom: 22 }}>
            Five things worth <span className="t-accent">remembering</span>
          </h1>
          <ol className="numlist" style={{ gap: 18 }}>
            {TAKEAWAYS.map((t) => (
              <li key={t.n} style={{ gridTemplateColumns: '52px 1fr', gap: 18 }}>
                <span className="n" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>
                  {t.n}
                </span>
                <span style={{ fontSize: 17.5, lineHeight: 1.45, color: '#dfe8f6' }}>{t.text}</span>
              </li>
            ))}
          </ol>

          <div className="panel" style={{ marginTop: 26, padding: '16px 18px' }}>
            <p className="t-label" style={{ marginBottom: 7 }}>
              If you remember one thing
            </p>
            <p className="t-small" style={{ fontSize: 16 }}>
              A game can feel intelligent while containing no intelligence at all. Pac-Man&rsquo;s ghosts are four rules and a
              timer table - and they are still studied forty-five years later.
            </p>
          </div>
        </div>

        <div className="rise" style={{ animationDelay: '120ms', display: 'flex', flexDirection: 'column' }}>
          <h2 className="t-label" style={{ marginBottom: 14 }}>
            References
          </h2>
          <ol className="refs" style={{ columnCount: 1, gap: 7 }}>
            {REFERENCES.filter((r) => SELECTED.includes(r.n)).map((r) => (
              <li key={r.n} style={{ fontSize: 12.5, gridTemplateColumns: '26px 1fr' }}>
                <b>[{r.n}]</b>
                <span>
                  {r.full} <a href={r.url}>{r.url.replace(/^https?:\/\//, '').slice(0, 46)}</a>
                </span>
              </li>
            ))}
          </ol>
          <p className="t-mono" style={{ fontSize: 11, marginTop: 14, lineHeight: 1.5, color: '#6d7f99' }}>
            The complete source list - all {REFERENCES.length} sources, the slides that cite them, and the specific claims each
            one supports - is in <b>RESEARCH.md</b> in the project folder. Image licensing is documented in <b>ASSETS.md</b>.
          </p>
        </div>
      </div>
    </Slide>
  )
}
