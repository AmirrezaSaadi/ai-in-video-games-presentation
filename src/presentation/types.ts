import type { ComponentType } from 'react'

/** A speaker-note block. Headings group the note content. */
export type NotesBlock = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  /** Anticipated instructor questions with answers. */
  qa?: { q: string; a: string }[]
}

export type SlideDef = {
  /** Stable id, used for the overview and deep links. */
  id: string
  /** Short title shown in the overview grid and the chapter readout. */
  title: string
  /** Section of the talk this slide belongs to. */
  chapter: string
  /** Optional accent override (any CSS colour). */
  accent?: string
  /** Speaker notes, hidden by default and shown in the presenter drawer. */
  notes: NotesBlock[]
  Component: ComponentType
}
