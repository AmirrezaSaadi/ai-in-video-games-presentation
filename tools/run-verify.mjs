/* Bundles the TypeScript verification harness to a temporary ESM file and runs
   it in Node. Uses rolldown, which ships with Vite 8, so the project needs no
   extra test-time dependency. */

import { rolldown } from 'rolldown'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const outfile = path.join(here, '.verify.mjs')

const bundle = await rolldown({ input: path.join(here, 'verify.ts') })
await bundle.write({ file: outfile, format: 'esm' })
await bundle.close()

await import(pathToFileURL(outfile).href)
