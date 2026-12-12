/* Progress bar: a thin gradient fill plus one clickable tick per slide. */

export default function ProgressBar({
  total,
  current,
  onJump,
}: {
  total: number
  current: number
  onJump: (index: number) => void
}) {
  const pct = total <= 1 ? 100 : ((current + 1) / total) * 100
  return (
    <div className="progress" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current + 1} aria-label="Presentation progress">
      <div className="progress-fill" style={{ width: `${pct}%` }} />
      <div className="progress-ticks">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            role="button"
            tabIndex={-1}
            title={`Slide ${i + 1}`}
            onClick={() => onJump(i)}
            style={{ background: i === current ? 'rgba(255,255,255,0.06)' : undefined }}
          />
        ))}
      </div>
    </div>
  )
}
