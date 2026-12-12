/* Minimal inline icon set - stroked, 24x24 viewBox, inherits currentColor. */

const base = {
  viewBox: '0 0 24 24',
  'aria-hidden': true as const,
  focusable: 'false' as const,
}

export const IconPrev = () => (
  <svg {...base}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
)

export const IconNext = () => (
  <svg {...base}>
    <path d="M9 5l7 7-7 7" />
  </svg>
)

export const IconGrid = () => (
  <svg {...base}>
    <rect x="3.5" y="3.5" width="7" height="7" />
    <rect x="13.5" y="3.5" width="7" height="7" />
    <rect x="3.5" y="13.5" width="7" height="7" />
    <rect x="13.5" y="13.5" width="7" height="7" />
  </svg>
)

export const IconNotes = () => (
  <svg {...base}>
    <path d="M4 4.5h11l5 5v10H4z" />
    <path d="M8 11h8M8 15h5" />
  </svg>
)

export const IconExpand = () => (
  <svg {...base}>
    <path d="M4 9V4h5M20 15v5h-5M20 9V4h-5M4 15v5h5" />
  </svg>
)

export const IconShrink = () => (
  <svg {...base}>
    <path d="M9 4v5H4M15 20v-5h5M15 4v5h5M9 20v-5H4" />
  </svg>
)

export const IconHelp = () => (
  <svg {...base}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9.6 9.4a2.5 2.5 0 1 1 3.2 2.4c-.6.2-.8.7-.8 1.3v.4M12 16.6v.1" />
  </svg>
)

export const IconPrint = () => (
  <svg {...base}>
    <path d="M7 9V3.5h10V9" />
    <path d="M4.5 9h15v7h-3v4.5h-9V16h-3z" />
  </svg>
)

export const IconClose = () => (
  <svg {...base}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)
