import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import Navigation from './Navigation'
import ProgressBar from './ProgressBar'
import SlideOverview from './SlideOverview'
import SpeakerNotes from './SpeakerNotes'
import HelpOverlay from './HelpOverlay'
import { PrintModeContext } from '../presentation/printMode'
import { useFullscreen, useStageScale } from '../presentation/hooks'
import type { SlideDef } from '../presentation/types'

const STORAGE_KEY = 'aigames.slide'

function readInitialIndex(total: number): number {
  if (typeof window === 'undefined') return 0
  const hash = window.location.hash.match(/^#slide-(\d+)$/)
  if (hash) return Math.min(Math.max(Number(hash[1]) - 1, 0), total - 1)
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved) {
    const n = Number(saved)
    if (Number.isFinite(n)) return Math.min(Math.max(n, 0), total - 1)
  }
  return 0
}

/**
 * The whole presentation controller: current slide, transitions, keyboard
 * shortcuts, fullscreen, progress, overview, speaker notes and the hidden
 * print deck that powers "Save as PDF". Deliberately small - the slides own
 * their own content and layout.
 */
export default function PresentationController({ slides }: { slides: SlideDef[] }) {
  const total = slides.length
  const [index, setIndex] = useState(() => readInitialIndex(total))
  const [dir, setDir] = useState<'next' | 'prev'>('next')
  const [overviewOpen, setOverviewOpen] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [blackout, setBlackout] = useState(false)
  const [hintVisible, setHintVisible] = useState(true)
  /** Multiplier on top of the fit scale: 1 = fit the window exactly. */
  const [zoom, setZoom] = useState(1)
  /** Chrome (nav, progress, labels) hides until the pointer enters a hot zone. */
  const [chromeVisible, setChromeVisible] = useState(false)
  const chromeTimer = useRef<number | null>(null)

  const fitScale = useStageScale()
  const scale = fitScale * zoom
  const { isFull, toggle: toggleFullscreen, exit: exitFullscreen, supported: fsSupported } = useFullscreen()

  // a ref mirror so the stable paging callbacks below always see the live index.
  // assigned in an effect rather than during render; effects flush before the next
  // user event, so a keypress can never act on a stale index.
  const indexRef = useRef(index)
  useEffect(() => {
    indexRef.current = index
  }, [index])

  /* ------------------------------------------------------------- paging */
  const go = useCallback(
    (target: number) => {
      setIndex((prev) => {
        const nextIndex = Math.min(Math.max(target, 0), total - 1)
        if (nextIndex !== prev) setDir(nextIndex > prev ? 'next' : 'prev')
        return nextIndex
      })
    },
    [total],
  )

  const next = useCallback(() => go(indexRef.current + 1), [go])
  const prev = useCallback(() => go(indexRef.current - 1), [go])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(index))
  }, [index])

  useEffect(() => {
    const t = window.setTimeout(() => setHintVisible(false), 9000)
    return () => window.clearTimeout(t)
  }, [])

  /* ---------------------------------------------------------- chrome zones */
  // The controls live in the bottom strip and the top strip. Moving the pointer
  // into either zone reveals all of the chrome; leaving hides it again.
  const revealChrome = useCallback(() => {
    setChromeVisible(true)
    if (chromeTimer.current) window.clearTimeout(chromeTimer.current)
    chromeTimer.current = window.setTimeout(() => setChromeVisible(false), 2800)
  }, [])

  useEffect(() => {
    const inZone = (x: number, y: number) => {
      const h = window.innerHeight
      const w = window.innerWidth
      // proportional, but capped, so a short window is not mostly hot zone
      const bottom = h - Math.min(130, h * 0.22)
      const top = Math.min(104, h * 0.18)
      const cornerX = w - Math.min(300, w * 0.3)
      const cornerY = h - Math.min(240, h * 0.36)
      return y >= bottom || y <= top || (x >= cornerX && y >= cornerY)
    }
    const onMove = (e: PointerEvent) => {
      const zone = inZone(e.clientX, e.clientY)
      // inside a zone the reveal timer must not fire: it would hide the chrome
      // again while the pointer is still sitting over the controls
      if (zone && chromeTimer.current) {
        window.clearTimeout(chromeTimer.current)
        chromeTimer.current = null
      }
      setChromeVisible((prev) => (prev === zone ? prev : zone))
    }
    // capture phase: another handler calling stopPropagation must not be able
    // to swallow the event and freeze the chrome in one state
    window.addEventListener('pointermove', onMove, { capture: true })
    return () => {
      window.removeEventListener('pointermove', onMove, { capture: true })
      if (chromeTimer.current) window.clearTimeout(chromeTimer.current)
    }
  }, [])

  /* ---------------------------------------------------------------- zoom */
  const zoomBy = useCallback((factor: number) => {
    setZoom((z) => Math.min(2.4, Math.max(0.55, Math.round(z * factor * 100) / 100)))
  }, [])

  const closeOverlays = useCallback(() => {
    setOverviewOpen(false)
    setNotesOpen(false)
    setHelpOpen(false)
  }, [])

  /* -------------------------------------------------------- keyboard map */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // never hijack browser or OS shortcuts
      if (e.metaKey || e.ctrlKey || e.altKey) return

      const target = e.target
      // keydown can be dispatched on the window or a non-element node in some
      // environments, so only treat real elements as interactive targets
      const el = target instanceof Element ? target : null
      const inControl = Boolean(
        el?.closest('input, select, textarea, [contenteditable="true"], [data-nav-ignore="true"]'),
      )

      if (e.key === 'Escape') {
        if (blackout) setBlackout(false)
        else if (overviewOpen || notesOpen || helpOpen) closeOverlays()
        else if (document.fullscreenElement) void exitFullscreen()
        return
      }

      if (inControl) return

      const onButton = Boolean(el?.closest('button, [role="button"], a[href]'))

      // navigating with the keyboard briefly shows the chrome, so the slide
      // counter is visible while the pointer is nowhere near a hot zone
      const advance = () => {
        next()
        revealChrome()
      }
      const back = () => {
        prev()
        revealChrome()
      }
      const jump = (n: number) => {
        go(n)
        revealChrome()
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
          e.preventDefault()
          advance()
          return
        case ' ':
          // Space activates a focused control, so leave it alone there
          if (onButton) return
          e.preventDefault()
          advance()
          return
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault()
          back()
          return
        case 'Home':
          e.preventDefault()
          jump(0)
          return
        case 'End':
          e.preventDefault()
          jump(total - 1)
          return
        default:
          break
      }

      const k = e.key.toLowerCase()

      if (k >= '1' && k <= '9' && !onButton) {
        const target1 = Number(k) - 1
        if (target1 < total) jump(target1)
        return
      }

      switch (k) {
        case 'f':
          void toggleFullscreen()
          break
        case '+':
        case '=':
          zoomBy(1.15)
          revealChrome()
          break
        case '-':
        case '_':
          zoomBy(1 / 1.15)
          revealChrome()
          break
        case '0':
          setZoom(1)
          revealChrome()
          break
        case 'o':
          setOverviewOpen((v) => !v)
          setHelpOpen(false)
          break
        case 's':
          setNotesOpen((v) => !v)
          break
        case 'b':
          setBlackout((v) => !v)
          break
        case 'p':
          window.print()
          break
        case '?':
        case 'h':
          setHelpOpen((v) => !v)
          setOverviewOpen(false)
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [blackout, closeOverlays, exitFullscreen, go, helpOpen, next, notesOpen, overviewOpen, prev, revealChrome, total, toggleFullscreen, zoomBy])

  /* ------------------------------------------------------------ renders */
  const current = slides[index]
  const nextSlide = slides[index + 1]
  const CurrentSlide = current.Component

  const appStyle = useMemo(
    () => ({ '--stage-scale': String(scale), '--zoom': String(zoom) }) as CSSProperties,
    [scale, zoom],
  )
  const chromeShown = chromeVisible || overviewOpen || notesOpen || helpOpen

  return (
    <div className="app" data-chrome={chromeShown ? 'shown' : 'hidden'} style={appStyle}>
      {/* ---------------------------------------------- on-screen deck */}
      <div className="app-screen" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
        <ProgressBar total={total} current={index} onJump={go} />

        <div className="brandbar">
          <span className="brand-dot" />
          <span>
            <b>AI in Video Games</b> &nbsp;&middot;&nbsp; Amirreza Saadi
          </span>
        </div>

        <div className="stage-wrap">
          {/* clickable paging edges, clear of the slide's inner content */}
          <button
            className="edge edge--prev"
            onClick={() => {
              prev()
              revealChrome()
            }}
            aria-label="Previous slide"
            tabIndex={-1}
          />
          <button
            className="edge edge--next"
            onClick={() => {
              next()
              revealChrome()
            }}
            aria-label="Next slide"
            tabIndex={-1}
          />

          {/* the sizer carries the scaled layout size, so the wrapper scrolls
              correctly when the deck is zoomed past the window */}
          <div className="stage-sizer" style={{ width: 1920 * scale, height: 1080 * scale }}>
            <div className="stage" data-dir={dir} key={current.id} style={{ transform: `scale(${scale})` }}>
              <CurrentSlide />
            </div>
          </div>
        </div>

        <div className="chapter">
          <b>{String(index + 1).padStart(2, '0')}</b> &nbsp;{current.chapter}
        </div>

        {hintVisible && !overviewOpen && !notesOpen && !helpOpen && (
          <div className="hint">
            <span>
              <b>&larr; &rarr;</b> navigate
            </span>
            <span>
              <b>+ &minus;</b> zoom
            </span>
            <span>
              <b>O</b> overview
            </span>
            <span>
              <b>S</b> notes
            </span>
            <span>
              <b>?</b> shortcuts
            </span>
          </div>
        )}

        {/* a quiet affordance so the hidden controls can be found */}
        <div className="chrome-handle" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <Navigation
          current={index}
          total={total}
          zoom={zoom}
          isFull={isFull}
          fullscreenSupported={fsSupported}
          overviewOpen={overviewOpen}
          notesOpen={notesOpen}
          onPrev={() => {
            prev()
            revealChrome()
          }}
          onNext={() => {
            next()
            revealChrome()
          }}
          onZoomIn={() => {
            zoomBy(1.15)
            revealChrome()
          }}
          onZoomOut={() => {
            zoomBy(1 / 1.15)
            revealChrome()
          }}
          onZoomReset={() => {
            setZoom(1)
            revealChrome()
          }}
          onToggleOverview={() => {
            setOverviewOpen((v) => !v)
            setHelpOpen(false)
            revealChrome()
          }}
          onToggleNotes={() => {
            setNotesOpen((v) => !v)
            revealChrome()
          }}
          onToggleFullscreen={() => void toggleFullscreen()}
          onHelp={() => {
            setHelpOpen((v) => !v)
            setOverviewOpen(false)
          }}
          onPrint={() => window.print()}
        />

        {overviewOpen && (
          <SlideOverview
            slides={slides}
            current={index}
            onJump={(i) => {
              go(i)
              setOverviewOpen(false)
            }}
            onClose={() => setOverviewOpen(false)}
          />
        )}

        {notesOpen && (
          <SpeakerNotes
            slide={current}
            nextSlide={nextSlide}
            index={index}
            total={total}
            onClose={() => setNotesOpen(false)}
          />
        )}

        {helpOpen && <HelpOverlay onClose={() => setHelpOpen(false)} />}

        {blackout && (
          <div className="blackout" onClick={() => setBlackout(false)} role="button" tabIndex={-1}>
            blackout &mdash; press B to resume
          </div>
        )}
      </div>

      {/* -------------------------------------------------- print deck */}
      <div className="print-deck" aria-hidden="true">
        {slides.map((s, i) => {
          const Comp = s.Component
          return (
            <div className="print-page" key={s.id}>
              <PrintModeContext.Provider value={true}>
                <Comp />
              </PrintModeContext.Provider>
              <span className="print-mark">
                {String(i + 1).padStart(2, '0')}/{String(total).padStart(2, '0')} &nbsp;&middot;&nbsp; AI in Video Games
                &nbsp;&middot;&nbsp; Amirreza Saadi
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
