import { IconClose, IconExpand, IconGrid, IconHelp, IconNext, IconNotes, IconPrev, IconPrint, IconShrink } from './icons'

type Props = {
  current: number
  total: number
  zoom: number
  isFull: boolean
  fullscreenSupported: boolean
  overviewOpen: boolean
  notesOpen: boolean
  onPrev: () => void
  onNext: () => void
  onZoomIn: () => void
  onZoomOut: () => void
  onZoomReset: () => void
  onToggleOverview: () => void
  onToggleNotes: () => void
  onToggleFullscreen: () => void
  onHelp: () => void
  onPrint: () => void
}

export default function Navigation({
  current,
  total,
  zoom,
  isFull,
  fullscreenSupported,
  overviewOpen,
  notesOpen,
  onPrev,
  onNext,
  onZoomIn,
  onZoomOut,
  onZoomReset,
  onToggleOverview,
  onToggleNotes,
  onToggleFullscreen,
  onHelp,
  onPrint,
}: Props) {
  return (
    <div className="nav-cluster">
      <button className="nav-btn" onClick={onPrev} aria-label="Previous slide" title="Previous slide (Left arrow)">
        <IconPrev />
      </button>

      <span className="nav-count" aria-label={`Slide ${current + 1} of ${total}`}>
        {String(current + 1).padStart(2, '0')} <i>/ {String(total).padStart(2, '0')}</i>
      </span>

      <button className="nav-btn" onClick={onNext} aria-label="Next slide" title="Next slide (Right arrow, Space)">
        <IconNext />
      </button>

      <span className="nav-divider" />

      <button className="nav-btn" onClick={onZoomOut} aria-label="Zoom out" title="Zoom out (-)">
        <span style={{ fontSize: 17, lineHeight: 1 }}>&minus;</span>
      </button>
      <button
        className="nav-btn nav-btn--zoom"
        onClick={onZoomReset}
        title="Reset zoom to fit (0)"
        aria-label={`Zoom ${Math.round(zoom * 100)} percent. Click to fit to window`}
      >
        {Math.round(zoom * 100)}%
      </button>
      <button className="nav-btn" onClick={onZoomIn} aria-label="Zoom in" title="Zoom in (+)">
        <span style={{ fontSize: 17, lineHeight: 1 }}>+</span>
      </button>

      <span className="nav-divider" />

      <button
        className="nav-btn"
        onClick={onToggleOverview}
        aria-pressed={overviewOpen}
        aria-label="Slide overview"
        title="Slide overview (O)"
      >
        <IconGrid />
        <span>Overview</span>
      </button>

      <button className="nav-btn" onClick={onToggleNotes} aria-pressed={notesOpen} aria-label="Speaker notes" title="Speaker notes (S)">
        <IconNotes />
        <span>Notes</span>
      </button>

      <span className="nav-divider" />

      <button className="nav-btn" onClick={onHelp} aria-label="Keyboard shortcuts" title="Keyboard shortcuts (?)">
        <IconHelp />
      </button>

      <button className="nav-btn" onClick={onPrint} aria-label="Print or export to PDF" title="Print / Save as PDF (P)">
        <IconPrint />
      </button>

      {fullscreenSupported && (
        <button
          className="nav-btn"
          onClick={onToggleFullscreen}
          aria-pressed={isFull}
          aria-label={isFull ? 'Exit fullscreen' : 'Enter fullscreen'}
          title={isFull ? 'Exit fullscreen (F, Esc)' : 'Enter fullscreen (F)'}
        >
          {isFull ? <IconShrink /> : <IconExpand />}
        </button>
      )}

      {overviewOpen && (
        <button className="nav-btn" onClick={onToggleOverview} aria-label="Close overview" title="Close (Esc)">
          <IconClose />
        </button>
      )}
    </div>
  )
}
