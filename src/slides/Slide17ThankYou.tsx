import { Slide } from '../components/primitives'

/** Slide 17 - closes the loop by mirroring the cover's composition. */
export default function Slide17ThankYou() {
  return (
    <Slide accent="#4cc9f0" accent2="#8b5cf6" tone="navy">
      <div className="bloom" style={{ width: 900, height: 900, right: -240, top: -340, background: 'rgba(139,92,246,0.26)' }} />
      <div className="bloom" style={{ width: 700, height: 700, left: -260, bottom: -280, background: 'rgba(76,201,240,0.22)' }} />

      <svg
        viewBox="0 0 860 1000"
        aria-hidden="true"
        style={{ position: 'absolute', left: -60, top: 40, width: 900, height: '100%', opacity: 0.85 }}
      >
        <defs>
          <linearGradient id="end-path" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#4cc9f0" stopOpacity="0.12" />
            <stop offset="0.5" stopColor="#4cc9f0" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <g stroke="rgba(160,190,235,0.06)" strokeWidth="1">
          {Array.from({ length: 23 }, (_, i) => (
            <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="1000" />
          ))}
          {Array.from({ length: 26 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 40} x2="860" y2={i * 40} />
          ))}
        </g>
        <rect x="120" y="180" width="40" height="300" fill="#131c2c" />
        <rect x="300" y="480" width="360" height="40" fill="#131c2c" />
        <rect x="620" y="220" width="40" height="240" fill="#131c2c" />
        <path
          d="M 100 100 L 100 560 L 460 560 L 460 880 L 780 880 L 780 940"
          fill="none"
          stroke="url(#end-path)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 100 100 L 100 560 L 460 560 L 460 880 L 780 880 L 780 940"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeDasharray="10 22"
          strokeLinecap="round"
          opacity="0.9"
          style={{ animation: 'coverDash 2.6s linear infinite' }}
        />
        <circle cx="100" cy="100" r="13" fill="#34d399" />
        <circle cx="780" cy="940" r="14" fill="#e879f9" />
        <circle cx="780" cy="940" r="30" fill="none" stroke="#e879f9" strokeWidth="2" opacity="0.5" />
      </svg>

      <div className="vignette" />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          marginLeft: 'auto',
          width: '54%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          textAlign: 'right',
        }}
      >
        <header className="rise" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span className="s-kicker">Artificial Intelligence in Video Games</span>
          <span
            style={{ width: 9, height: 9, background: '#4cc9f0', transform: 'rotate(45deg)', display: 'inline-block' }}
          />
        </header>

        <div style={{ marginTop: 'auto', marginBottom: 'auto' }}>
          <h1 className="t-hero rise" style={{ fontSize: 118, animationDelay: '80ms' }}>
            Thank <span className="t-grad">you</span>
          </h1>
          <p className="rise" style={{ animationDelay: '180ms', marginTop: 26, fontSize: 38, color: '#dfe8f6', fontFamily: 'var(--font-display)', fontWeight: 500 }}>
            Questions?
          </p>
          <div
            className="rise"
            style={{
              animationDelay: '240ms',
              marginTop: 34,
              marginLeft: 'auto',
              width: 120,
              height: 2,
              background: 'linear-gradient(90deg, #4cc9f0, #8b5cf6)',
            }}
          />
          <p className="t-lede rise" style={{ animationDelay: '300ms', marginTop: 26, maxWidth: 620, marginLeft: 'auto', fontSize: 19 }}>
            Every claim in this deck carries a source. The full list, the assets and the anticipated questions are in
            RESEARCH.md, ASSETS.md and INSTRUCTOR_QA.md.
          </p>
        </div>

        <div className="rise repo-card" style={{ animationDelay: '340ms' }}>
          <a
            className="repo-row"
            href="https://amirrezasaadi.github.io/ai-in-video-games-presentation/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="repo-row__label">Open the deck</span>
            <span className="repo-row__url">amirrezasaadi.github.io/ai-in-video-games-presentation</span>
          </a>
          <a
            className="repo-row"
            href="https://github.com/AmirrezaSaadi/ai-in-video-games-presentation"
            target="_blank"
            rel="noreferrer"
          >
            <span className="repo-row__label">Source code</span>
            <span className="repo-row__url">github.com/AmirrezaSaadi/ai-in-video-games-presentation</span>
          </a>
        </div>

        <footer
          className="rise"
          style={{
            animationDelay: '380ms',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--fg-faint)',
          }}
        >
          <span>Presented by</span>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: '-0.01em', textTransform: 'none', color: '#eaf1fb' }}>
            Amirreza Saadi
          </span>
        </footer>
      </div>
    </Slide>
  )
}
