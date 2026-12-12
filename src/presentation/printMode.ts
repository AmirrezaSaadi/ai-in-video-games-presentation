import { createContext, useContext } from 'react'

/**
 * True while a slide is being rendered inside the hidden print deck.
 * Interactive demonstrations read this and render a static poster instead of
 * live simulation, so a printed / PDF-exported slide is cheap to lay out and
 * never captures a mid-animation frame.
 */
export const PrintModeContext = createContext(false)

export function usePrintMode(): boolean {
  return useContext(PrintModeContext)
}
