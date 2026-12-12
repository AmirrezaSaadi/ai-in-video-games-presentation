import { useEffect, useState } from 'react'

/**
 * The stage is a fixed 1920x1080 design canvas. This hook measures the
 * viewport and returns the scale factor that fits it with a small margin.
 */
export function useStageScale(): number {
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const measure = () => {
      const availW = Math.max(window.innerWidth - 40, 320)
      // 58px reserved above the slide + 74px below (see .stage-wrap) + slack
      const availH = Math.max(window.innerHeight - 140, 200)
      setScale(Math.min(availW / 1920, availH / 1080))
    }
    measure()
    window.addEventListener('resize', measure)
    window.addEventListener('orientationchange', measure)
    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('orientationchange', measure)
    }
  }, [])

  return scale
}

/** Tracks fullscreen state and exposes a safe toggle (no-op if unsupported). */
export function useFullscreen() {
  const [isFull, setIsFull] = useState(false)

  useEffect(() => {
    const sync = () => setIsFull(Boolean(document.fullscreenElement))
    sync()
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  const toggle = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await document.documentElement.requestFullscreen()
      }
    } catch {
      /* the browser refused (e.g. iframe without allowfullscreen) - stay put */
    }
  }

  const exit = async () => {
    if (!document.fullscreenElement) return
    try {
      await document.exitFullscreen()
    } catch {
      /* ignore */
    }
  }

  return { isFull, toggle, exit, supported: typeof document.documentElement.requestFullscreen === 'function' }
}

/** mm:ss presentation timer used in the speaker-notes drawer. */
export function useElapsedTimer() {
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [running])

  return {
    seconds,
    running,
    toggle: () => setRunning((r) => !r),
    reset: () => {
      setRunning(false)
      setSeconds(0)
    },
  }
}

export function formatClock(total: number): string {
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
