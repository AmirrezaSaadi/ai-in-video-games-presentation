import { Slide } from '../components/primitives'

/**
 * Slide 1 - cover.
 * The presenter's name is part of the cover composition, not an afterthought:
 * it sits in a bordered plate on the same axis as the title block.
 */
export default function Slide01Cover() {
  return (
    <Slide accent="#4cc9f0" accent2="#8b5cf6" tone="navy" className="cover">
      <div className="bloom" style={{ width: 900, height: 900, left: -280, top: -420, background: 'rgba(76,201,240,0.24)' }} />
      <div className="bloom" style={{ width: 780, height: 780, right: -180, bottom: -320, background: 'rgba(139,92,246,0.26)' }} />

      {/* decorative arena: a maze with a live search path and a pursuer */}
      <svg
        className="cover-art"
        viewBox="0 0 860 1000"
        aria-hidden="true"
        style={{ position: 'absolute', right: -40, top: 40, width: 900, height: '100%', opacity: 0.95 }}
      >
        <defs>
          <linearGradient id="cover-path" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#4cc9f0" stopOpacity="0.15" />
            <stop offset="0.45" stopColor="#4cc9f0" />
            <stop offset="1" stopColor="#e879f9" />
          </linearGradient>
          <radialGradient id="cover-glow" cx="0.5" cy="0.5">
            <stop offset="0" stopColor="#ff5470" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ff5470" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cover-glow2" cx="0.5" cy="0.5">
            <stop offset="0" stopColor="#e879f9" stopOpacity="0.6" />
            <stop offset="1" stopColor="#e879f9" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* faint grid */}
        <g stroke="rgba(160,190,235,0.045)" strokeWidth="1">
          {Array.from({ length: 23 }, (_, i) => (
            <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="1000" />
          ))}
          {Array.from({ length: 26 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 40} x2="860" y2={i * 40} />
          ))}
        </g>

        {/* wall segments, reading as a level */}
        <g fill="#131c2c" opacity="0.92">
          <rect x="200" y="120" width="40" height="320" />
          <rect x="120" y="560" width="360" height="40" />
          <rect x="560" y="240" width="40" height="280" />
          <rect x="360" y="800" width="320" height="40" />
          <rect x="680" y="520" width="40" height="240" />
        </g>
        <g fill="rgba(160,190,235,0.16)">
          <rect x="200" y="120" width="40" height="3" />
          <rect x="120" y="560" width="360" height="3" />
          <rect x="560" y="240" width="40" height="3" />
          <rect x="360" y="800" width="320" height="3" />
          <rect x="680" y="520" width="40" height="3" />
        </g>

        {/* expanded nodes, drifting away from the current frontier */}
        <g fill="rgba(76,201,240,0.085)">
          {[
            [80, 160], [120, 200], [160, 160], [80, 240], [160, 240], [200, 200], [40, 320], [120, 360], [80, 440],
            [160, 480], [240, 520], [320, 440], [400, 480], [480, 400], [480, 320], [560, 160], [640, 120], [720, 160],
            [760, 240], [800, 320], [760, 400], [720, 600], [600, 640], [520, 680], [440, 720], [360, 760], [280, 840],
            [200, 880], [120, 920], [240, 960],
          ].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="40" height="40" />
          ))}
        </g>

        {/* the search path itself */}
        <path
          d="M 100 940 L 180 940 L 180 800 L 340 800 L 340 620 L 480 620 L 480 440 L 600 440 L 600 200 L 720 200 L 720 100"
          fill="none"
          stroke="url(#cover-path)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 100 940 L 180 940 L 180 800 L 340 800 L 340 620 L 480 620 L 480 440 L 600 440 L 600 200 L 720 200 L 720 100"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeDasharray="10 22"
          strokeLinecap="round"
          opacity="0.85"
          style={{ animation: 'coverDash 2.6s linear infinite' }}
        />

        {/* pursuing enemy with a vision cone */}
        <g>
          <path d="M 132 700 L 22 620 L 22 780 Z" fill="rgba(255,84,112,0.16)" />
          <circle cx="132" cy="700" r="46" fill="url(#cover-glow)" />
          <circle cx="132" cy="700" r="15" fill="#ff5470" />
        </g>

        {/* goal */}
        <g>
          <circle cx="720" cy="100" r="52" fill="url(#cover-glow2)" />
          <circle cx="720" cy="100" r="22" fill="none" stroke="#e879f9" strokeWidth="3" />
          <circle cx="720" cy="100" r="8" fill="#e879f9" />
        </g>

        {/* player */}
        <circle cx="100" cy="940" r="13" fill="#eaf1fb" />
        <circle cx="100" cy="940" r="24" fill="none" stroke="rgba(234,241,251,0.3)" strokeWidth="2" />
      </svg>

      <div className="vignette" />

      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%', width: '62%' }}>
        <header className="rise" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span className="brand-dot" style={{ width: 9, height: 9, background: '#4cc9f0', transform: 'rotate(45deg)', display: 'inline-block' }} />
          <span className="s-kicker" style={{ letterSpacing: '0.26em' }}>
            Artificial Intelligence Fundamentals
          </span>
        </header>

        <div style={{ marginTop: 'auto', marginBottom: 0 }}>
          <h1 className="t-hero rise" style={{ animationDelay: '80ms', maxWidth: 900 }}>
            Artificial Intelligence
            <br />
            <span className="t-grad">in Video Games</span>
          </h1>

          <div
            className="rise"
            style={{
              animationDelay: '180ms',
              marginTop: 34,
              width: 120,
              height: 2,
              background: 'linear-gradient(90deg,#4cc9f0,#8b5cf6)',
            }}
          />

          <p className="t-lede rise" style={{ animationDelay: '240ms', marginTop: 30, maxWidth: 760, fontSize: 28 }}>
            How intelligent systems create believable worlds, adaptive enemies, and engaging gameplay.
          </p>

          <div
            className="rise"
            style={{
              animationDelay: '340ms',
              marginTop: 54,
              display: 'inline-flex',
              alignItems: 'stretch',
              border: '1px solid rgba(160,190,235,0.28)',
              background: 'rgba(255,255,255,0.03)',
            }}
          >
            <span style={{ width: 3, background: 'linear-gradient(180deg,#4cc9f0,#8b5cf6)' }} />
            <span style={{ padding: '16px 26px 18px' }}>
              <span className="t-label" style={{ display: 'block', marginBottom: 8 }}>
                Presented by
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 34,
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  color: '#eaf1fb',
                }}
              >
                Amirreza Saadi
              </span>
            </span>
          </div>
        </div>

        <footer
          className="rise"
          style={{
            animationDelay: '440ms',
            marginTop: 62,
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#6d7f99',
          }}
        >
          <span>17 slides</span>
          <span style={{ width: 26, height: 1, background: 'rgba(160,190,235,0.3)' }} />
          <span>Use &larr; &rarr; to navigate</span>
          <span style={{ width: 26, height: 1, background: 'rgba(160,190,235,0.3)' }} />
          <span>Press ? for controls</span>
        </footer>
      </div>
    </Slide>
  )
}
