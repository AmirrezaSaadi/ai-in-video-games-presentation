const ROWS: { keys: string; label: string }[] = [
  { keys: '→', label: 'Next slide' },
  { keys: '←', label: 'Previous slide' },
  { keys: 'Space', label: 'Next slide' },
  { keys: 'Home / End', label: 'First / last slide' },
  { keys: '1 – 9', label: 'Jump to slide' },
  { keys: 'F', label: 'Toggle fullscreen' },
  { keys: '+ / −', label: 'Zoom in / out on the slide' },
  { keys: '0', label: 'Reset zoom to fit the window' },
  { keys: 'Esc', label: 'Exit fullscreen / close overlay' },
  { keys: 'O', label: 'Slide overview' },
  { keys: 'S', label: 'Speaker notes' },
  { keys: 'B', label: 'Blank screen (blackout)' },
  { keys: 'P or Ctrl/Cmd + P', label: 'Print / Save as PDF' },
  { keys: '?', label: 'This shortcut list' },
]

export default function HelpOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
      <div className="help">
        <h2>Presentation controls</h2>
        <p className="sub">
          Keyboard navigation is ignored while focus is inside a demonstration control, so you can drive the demos without
          advancing the deck.
        </p>
        <div className="help-grid">
          {ROWS.map((r) => (
            <div className="help-row" key={r.label}>
              <span>{r.label}</span>
              <span className="kbd">{r.keys}</span>
            </div>
          ))}
        </div>
        <button className="btn" style={{ marginTop: 26 }} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}
