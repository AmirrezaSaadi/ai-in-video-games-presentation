import { formatClock, useElapsedTimer } from '../presentation/hooks'
import { IconClose } from './icons'
import type { SlideDef } from '../presentation/types'

/**
 * Presenter drawer: hidden by default, opened with S or the Notes button.
 * Shows the notes for the current slide plus a one-line preview of the next
 * slide, so the presenter always knows where the talk is going.
 */
export default function SpeakerNotes({
  slide,
  nextSlide,
  index,
  total,
  onClose,
}: {
  slide: SlideDef
  nextSlide?: SlideDef
  index: number
  total: number
  onClose: () => void
}) {
  const timer = useElapsedTimer()

  return (
    <aside className="notes" role="dialog" aria-label="Speaker notes">
      <div className="notes-head">
        <div>
          <div className="notes-kicker">
            Speaker notes &middot; {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
          </div>
          <h3 className="notes-title">{slide.title}</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            className="nav-btn"
            onClick={timer.toggle}
            aria-pressed={timer.running}
            title={timer.running ? 'Pause timer' : 'Start timer'}
          >
            {formatClock(timer.seconds)}
          </button>
          <button className="nav-btn" onClick={timer.reset} title="Reset timer" aria-label="Reset timer">
            Reset
          </button>
          <button className="nav-btn" onClick={onClose} aria-label="Close speaker notes">
            <IconClose />
          </button>
        </div>
      </div>

      <div className="notes-body">
        {slide.notes.map((block) => (
          <section key={block.heading}>
            <h4>{block.heading}</h4>
            {block.paragraphs?.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            {block.bullets && block.bullets.length > 0 && (
              <ul>
                {block.bullets.map((b) => (
                  <li key={b.slice(0, 40)}>{b}</li>
                ))}
              </ul>
            )}
            {block.qa?.map(({ q, a }) => (
              <div className="qa" key={q}>
                <b>{q}</b>
                <span>{a}</span>
              </div>
            ))}
          </section>
        ))}

        {nextSlide && (
          <section>
            <h4>Coming next</h4>
            <p>
              <b style={{ color: '#dfe8f6' }}>
                {String(index + 2).padStart(2, '0')} &middot; {nextSlide.title}
              </b>
              <br />
              {nextSlide.chapter}
            </p>
          </section>
        )}
      </div>
    </aside>
  )
}
