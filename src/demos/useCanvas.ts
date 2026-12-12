import { useCallback, useEffect, useRef } from 'react'

type DrawFn = (ctx: CanvasRenderingContext2D, width: number, height: number) => void

/**
 * Keeps a canvas matched to its CSS box at device resolution and repaints it
 * whenever the component renders or the element is resized.
 * The draw callback is read through a ref, so animations can repaint by
 * bumping a render counter instead of rebuilding the canvas.
 */
export function useCanvas(draw: DrawFn) {
  const ref = useRef<HTMLCanvasElement | null>(null)
  const drawRef = useRef(draw)

  const paint = useCallback(() => {
    const canvas = ref.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (w === 0 || h === 0) return
    const pw = Math.round(w * dpr)
    const ph = Math.round(h * dpr)
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw
      canvas.height = ph
    }
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    drawRef.current(ctx, w, h)
  }, [])

  // Coalesce repaints into one per frame. Painting synchronously inside a
  // ResizeObserver callback can trigger the "ResizeObserver loop completed
  // with undelivered notifications" warning, so every request is deferred.
  const pending = useRef(false)
  const schedule = useCallback(() => {
    if (pending.current) return
    pending.current = true
    requestAnimationFrame(() => {
      pending.current = false
      paint()
    })
  }, [paint])

  // repaint after every render, keeping the latest draw callback on the ref first
  useEffect(() => {
    drawRef.current = draw
    schedule()
  })

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    // observe the container, never the canvas: changing a canvas's intrinsic
    // size must not be able to feed back into the observer
    const target: Element = canvas.parentElement ?? canvas
    const ro = new ResizeObserver(schedule)
    ro.observe(target)
    window.addEventListener('resize', schedule)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', schedule)
    }
  }, [schedule])

  return { ref, paint: schedule }
}

/** Maps a pointer event to canvas-local CSS pixel coordinates. */
export function pointerToCanvas(
  e: { clientX: number; clientY: number },
  canvas: HTMLCanvasElement | null,
): { x: number; y: number } | null {
  if (!canvas) return null
  const rect = canvas.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return null
  return {
    x: ((e.clientX - rect.left) / rect.width) * canvas.clientWidth,
    y: ((e.clientY - rect.top) / rect.height) * canvas.clientHeight,
  }
}

/** Standard rounded-rect path helper, used by several demos. */
export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}
