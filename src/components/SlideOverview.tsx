import type { CSSProperties } from 'react'
import type { SlideDef } from '../presentation/types'

export default function SlideOverview({
  slides,
  current,
  onJump,
  onClose,
}: {
  slides: SlideDef[]
  current: number
  onJump: (index: number) => void
  onClose: () => void
}) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Slide overview">
      <div className="overlay-head">
        <div>
          <div className="overlay-title">Slide overview</div>
          <div className="overlay-hint" style={{ marginTop: 6 }}>
            {slides.length} slides &middot; click a slide to jump &middot; press O or Esc to close
          </div>
        </div>
        <button className="nav-btn" onClick={onClose} aria-label="Close overview">
          Close
        </button>
      </div>
      <div className="overlay-body">
        <div className="ov-grid">
          {slides.map((s, i) => (
            <button
              key={s.id}
              className="ov-thumb"
              aria-current={i === current}
              onClick={() => onJump(i)}
              style={s.accent ? ({ '--accent': s.accent } as CSSProperties) : undefined}
            >
              <span className="ov-n">
                {String(i + 1).padStart(2, '0')} &nbsp;/&nbsp; {s.chapter}
              </span>
              <span className="ov-t">{s.title}</span>
              <span className="ov-mini" style={{ background: s.accent ? s.accent : undefined }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
