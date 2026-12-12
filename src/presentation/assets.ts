/**
 * Resolve a file in `public/` against the base the deck is served from.
 *
 * The deck runs from the site root in development and from a repository
 * subpath on GitHub Pages, so image URLs cannot be hard-coded as `/img/...`.
 * Vite rewrites `url()` references inside CSS with the base automatically, but
 * a path that only exists as a runtime string in JSX has to do it itself.
 *
 * Only needed for files in `public/`. Anything imported as a module is handled
 * by the bundler.
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\/+/, '')}`
}
