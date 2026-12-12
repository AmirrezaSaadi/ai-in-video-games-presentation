import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

/* =====================================================================
   Shared slide primitives.
   Each slide still owns its own layout - these only carry the pieces of
   the design system that must stay identical across the deck: the canvas
   and its background treatment, the header rule, figures and citations.
   ===================================================================== */

type SlideProps = {
  children: ReactNode
  /** Accent colour for this slide. */
  accent?: string
  accent2?: string
  /** Background variant. */
  tone?: 'default' | 'flat' | 'navy'
  /** Decorative beds. */
  bed?: 'none' | 'grid' | 'dots'
  className?: string
}

export function Slide({ children, accent, accent2, tone = 'default', bed = 'none', className = '' }: SlideProps) {
  const style: CSSProperties = {}
  if (accent) (style as Record<string, string>)['--accent'] = accent
  if (accent2) (style as Record<string, string>)['--accent-2'] = accent2
  const cls = ['slide', tone !== 'default' ? `slide--${tone}` : '', className].filter(Boolean).join(' ')
  return (
    <section className={cls} style={style} aria-label="presentation slide">
      {bed === 'grid' && <div className="grid-bed" />}
      {bed === 'dots' && <div className="dot-bed" />}
      {children}
    </section>
  )
}

/** Header strip: kicker label, hairline rule, slide index. */
export function SlideHead({ kicker, index, total, alt }: { kicker: string; index?: number; total?: number; alt?: string }) {
  return (
    <header className="s-head">
      <span className="s-kicker">{kicker}</span>
      <span className="s-head-rule" />
      {alt && <span className="s-index">{alt}</span>}
      {index !== undefined && total !== undefined && (
        <span className="s-index">
          {String(index).padStart(2, '0')}/{String(total).padStart(2, '0')}
        </span>
      )}
    </header>
  )
}

type FigureProps = {
  src: string
  alt: string
  caption?: string
  /** Aspect ratio as width / height, e.g. 16/9. Ignored when `fill`. */
  ratio?: number
  className?: string
  style?: CSSProperties
  /** Absolutely fill the parent box instead of using an aspect ratio. */
  fill?: boolean
  /** Slightly richer screen treatment for game footage. */
  treated?: boolean
  /** How the image fits its box. Defaults to contain for SVG, cover otherwise. */
  fit?: 'cover' | 'contain'
  /** Nearest-neighbour scaling, for low-resolution pixel art. */
  pixel?: boolean
}

/**
 * Image figure with an honest fallback: if an asset is missing or fails to
 * load, a labelled placeholder is shown instead of a broken image.
 */
export function Figure({
  src,
  alt,
  caption,
  ratio = 16 / 9,
  className = '',
  style,
  fill = false,
  treated = false,
  fit,
  pixel = false,
}: FigureProps) {
  const [failed, setFailed] = useState(false)
  // artwork and diagrams must never be cropped, so SVG defaults to contain
  const objectFit = fit ?? (/\.svg(\?|$)/i.test(src) ? 'contain' : 'cover')
  const cls = [
    'figure',
    fill ? 'figure--fill' : '',
    treated ? 'figure--treated' : '',
    pixel ? 'figure--pixel' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  const mediaStyle: CSSProperties = fill ? {} : ({ '--ar': String(ratio) } as CSSProperties)
  return (
    <figure className={cls} style={style}>
      <div className="figure-media" style={mediaStyle}>
        {failed ? (
          <div className="fig-missing">Image unavailable &mdash; {alt}</div>
        ) : (
          <img src={src} alt={alt} decoding="async" style={{ objectFit }} onError={() => setFailed(true)} />
        )}
      </div>
      {caption && <figcaption className="figcap">{caption}</figcaption>}
    </figure>
  )
}

/** Small inline citation marker: [1] DeepMind, Nature 2015 */
export function Cite({ n, children }: { n: number | string; children?: ReactNode }) {
  return (
    <span className="cite">
      [{n}] {children}
    </span>
  )
}

/** Numbered source list rendered in the slide footer area. */
export function Sources({ items, columns = 2 }: { items: { n: number | string; text: ReactNode }[]; columns?: number }) {
  return (
    <ol className="refs" style={{ columnCount: columns, columnGap: 44 }}>
      {items.map((it) => (
        <li key={String(it.n)}>
          <b>[{it.n}]</b>
          <span>{it.text}</span>
        </li>
      ))}
    </ol>
  )
}

/** A titled block used when a slide needs a labelled sub-region. */
export function Block({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="t-label" style={{ margin: '0 0 12px' }}>
        {title}
      </h3>
      {children}
    </div>
  )
}
