# Artificial Intelligence in Video Games

An interactive, browser-based university presentation by **Amirreza Saadi** for an Artificial
Intelligence Fundamentals course.

*How intelligent systems create believable worlds, adaptive enemies, and engaging gameplay.*

**Open the deck:** <https://amirrezasaadi.github.io/ai-in-video-games-presentation/>

**Source code:** <https://github.com/AmirrezaSaadi/ai-in-video-games-presentation>

Seventeen slides, five families of technique, three live interactive demonstrations, a presenter
interface with speaker notes, and a print/PDF layout — frontend only, no backend, no external APIs,
nothing to install beyond Node.

---

## What this is

The talk's argument, in one line: **a game can feel intelligent while containing no intelligence at
all.** Almost every technique that produces the sensation of a thinking opponent is hand-authored
rules, graphs and search — and machine learning, which everyone assumes is doing the work, is the
smallest and least shipped part of the field.

The deck is built to be *driven* rather than read. Three demonstrations are real implementations
rather than animations:

| Demo | Slide | What it actually runs |
|---|---|---|
| **A\* pathfinding** | 8 | A full A* search over an editable 40×22 grid. Open set, closed set, `g`/`h`/`f`, and the final path, computed and then replayed step by step |
| **Finite state machine** | 6 | A guard NPC with a real transition table, five states, perception (vision cone + hearing), and a live state diagram generated from the same table |
| **Q-learning** | 11 | Tabular Q-learning in a grid world: episodes, epsilon decay, a learned value heat map and the greedy policy arrows, all computed in the browser |

---

## Requirements

- **Node.js 20 or newer** (developed and tested on Node 24.22)
- npm (or pnpm/yarn — the lockfile is npm)
- A modern desktop browser: Chrome, Edge, Firefox or Safari

No network access is required to run the presentation. Fonts and images are stored locally in
`public/`.

---

## Installation

```bash
npm install
```

## Running locally

```bash
npm run dev
```

Vite prints a local URL (by default <http://localhost:5173>). Open it and press **F** for
fullscreen.

## Production build

```bash
npm run build      # type-checks, then builds to dist/
npm run preview    # serves the built output to check it
```

`dist/` is a plain static site — drop it on any static host, or open it from disk. There is no
server component.

### Other scripts

```bash
npm run verify      # runs the algorithm + state-machine test suite (82 checks)
npm run typecheck   # tsc -b
npm run lint        # oxlint
```

---

## Presentation controls

| Key | Action |
|---|---|
| `→` `↓` `Space` `PageDown` | Next slide |
| `←` `↑` `PageUp` | Previous slide |
| `Home` / `End` | First / last slide |
| `1`–`9` | Jump to a slide |
| `F` | Toggle fullscreen |
| `+` / `−` | Zoom the slide in / out |
| `0` | Reset the zoom to fit the window |
| `O` | Slide overview (click any slide to jump) |
| `S` | Speaker notes drawer (with a presentation timer) |
| `B` | Blank the screen (blackout) |
| `P` or `Ctrl/Cmd + P` | Print / Save as PDF |
| `?` | Keyboard shortcut list |
| `Esc` | Exit fullscreen, or close any overlay |

There are also on-screen controls: a progress bar with one clickable tick per slide, previous/next
buttons with a slide counter, a zoom readout (`100%` fits the window exactly), and a click zone on
either edge of the stage.

**Auto-hiding chrome:** while the pointer is away from the controls the interface fades out, so only
the slide is on screen. Move the pointer to the bottom strip (or the top strip, or the bottom-right
corner) and the controls fade back in; they also appear for a few seconds after any keyboard
navigation. Three faint dots in the bottom-right corner mark the hot zone.

**Zooming:** the whole 1920×1080 canvas is scaled as a unit — text is vector, so it stays sharp at
every zoom level, and the fit-to-window scale is recomputed on every resize, so the deck stays
responsive at any window size. Zoom past the window and the stage scrolls instead of clipping.

**Keyboard isolation:** navigation keys are ignored while focus is inside a demonstration, so you
can operate the demos without accidentally advancing the slide. Click the arena in the FSM demo to
focus it; click elsewhere (or press `Esc`) to hand control back to the deck.

---

## How to use the interactive demonstrations

### A\* pathfinding (slide 8)

1. Press **Run search** to watch A* flood outward from the start. On an open grid it expands in a
   diamond, because Manhattan distance makes every direction look equally promising.
2. Switch preset to **Rooms** and run it again — the closed set collapses into a corridor. Same
   algorithm, different geometry.
3. **Drag on the grid** to paint walls; **drag the green square or the magenta target** to move the
   endpoints. Wall the goal off completely and run it: the status reads *No path exists* and you can
   see the search fill everything it can reach.
4. Turn on **Diagonals** to watch the heuristic switch to octile distance and the path start cutting
   corners (except where cutting would clip a wall).
5. **Step** advances one expansion at a time so you can narrate a single decision. **Speed** controls
   how many expansions happen per frame.
6. The side panel reports the live open set, closed set, and the `g`, `h` and `f` of the node
   currently being expanded.

### Finite state machine (slide 6)

1. **Click the arena once to focus it**, then drive the white player with **W A S D** (or the arrow
   keys). Hold **Shift** to crouch, which shrinks the guard's effective vision range.
2. Walk into the guard's cone in the open and watch Patrol → Alert → Chase → Attack. Break line of
   sight behind a wall and watch it pursue your last known position, search, and give up.
3. Prefer the buttons when teaching, because each isolates one rule:
   - **Throw a rock** — the guard goes to Alert from a sound it heard with no line of sight, which
     demonstrates that perception is not only sight.
   - **Force detection** — pretends the guard can always see you.
   - **Wound guard** — drops health below the 30% threshold in one click, and the wounded
     break-off rule immediately outranks the attack rule.
   - **Heal** / **Reset** / **Pause** / **Time scale**.
4. The diagram on the right is generated from the same transition table the simulation runs, so the
   lit node and the lit edge are what actually fired. The log underneath timestamps every
   transition with the rule that caused it, and scrolls once it fills.

### Q-learning (slide 11)

1. Press **Start learning**. At first the agent staggers around — that is epsilon at 1, pure
   exploration, and episodes are slow.
2. Watch the **value heat map**: a gradient grows outward from the magenta goal as reward
   propagates backwards, roughly one step per successful episode.
3. Once episodes start succeeding, the **policy arrows** organise into a route from the green start
   to the goal. *Best episode* falls, epsilon decays toward 0.05, and the wandering stops.
4. Raise **Speed** to a few hundred steps per frame to compress several hundred episodes into a few
   seconds.
5. Press **Reset learning** and run it again — the value map really does return to nothing, because
   the Q table is cleared rather than hidden.

This one is deliberately small and is labelled on the slide as an educational simulation, not a
production game AI system. The update rule it runs is printed next to it.

---

## Printing and PDF export

Press **P** (or use the browser's Print → Save as PDF). The layout is already prepared:

- Each of the 17 slides prints as exactly one page, 1920 × 1080 px (a custom `@page` size of
  508 mm × 285.75 mm).
- All on-screen chrome — navigation, progress bar, demo control bars — is excluded.
- Speaker notes are never printed.
- Interactive demonstrations are replaced by static, pre-computed figures, so no printed page shows
  a blank canvas or a half-finished animation.
- Backgrounds are preserved; enable "Background graphics" in the print dialog if your browser asks.

---

## Project structure

```text
src/
├── components/
│   ├── PresentationController.tsx   slide state, keyboard map, print deck
│   ├── Navigation.tsx               on-screen controls
│   ├── ProgressBar.tsx              progress + clickable per-slide ticks
│   ├── SlideOverview.tsx            the overview grid (O)
│   ├── SpeakerNotes.tsx             presenter drawer with a timer (S)
│   ├── HelpOverlay.tsx              shortcut reference (?)
│   ├── primitives.tsx               shared slide pieces: Slide, SlideHead, Figure, Cite, Sources
│   └── icons.tsx
├── demos/
│   ├── astar.ts                     A* + a step trace for honest replay
│   ├── AStarDemo.tsx                the interactive grid
│   ├── fsm.ts                       the guard's transition table + line-of-sight maths
│   ├── FSMDemo.tsx                  the arena simulation and the live state diagram
│   ├── qlearning.ts                 tabular Q-learning
│   ├── QLearningDemo.tsx            the learning demo and its value/policy rendering
│   └── useCanvas.ts                 canvas sizing, DPR handling, pointer mapping
├── slides/                          one component per slide + index.ts (registry and notes)
├── data/references.ts               the numbered source list the slides cite
├── presentation/                    types, hooks, print-mode context
└── styles/                          fonts.css, global.css (design system), presentation.css (chrome)
tools/
├── verify.ts                        the test suite: A*, Q-learning and the state machine
└── run-verify.mjs                   bundles and runs it with rolldown (ships with Vite)
public/
├── fonts/                           self-hosted variable WOFF2 (OFL 1.1)
└── img/                             locally stored, licence-checked images
```

Each slide is an independent component that owns its own layout. The controller only knows: which
slide is current, how to move between slides, how to print, and where the notes are.

---

## Tests and verification

`npm run verify` runs 72 assertions against the real code paths — not mocks:

- **A\*** — optimality checked against an independent breadth-first search on 300 random four-way
  grids and against an independent Dijkstra on 60 eight-way grids; path legality; no duplicate
  closed nodes; the heuristic verified admissible by brute force against true remaining cost; the
  expansion cap; blocked start/goal handling.
- **Q-learning** — every transition's table update checked against the textbook rule
  `Q(s,a) ← Q(s,a) + α[r + γ·max Q(s′,a′) − Q(s,a)]` with a pre-step snapshot; terminal transitions
  verified to drop the bootstrap term; determinism under a fixed seed; reset actually clearing the
  table; wall collisions never moving the agent; the learned greedy policy verified to walk from
  start to goal; episodes verified to get shorter as learning proceeds.
- **Finite state machine** — transition-table well-formedness (valid states, reachable states, no
  dead ends, no contradictory rules); each priority rule fired in isolation; the low-health rule
  verified to outrank everything else; a scripted encounter verified to produce the exact expected
  state sequence; line-of-sight and point-in-rectangle geometry.

Layout is also checked mechanically: the build was audited by measuring every element of all 17
slides against the 1920 × 1080 canvas to confirm nothing overflows or is clipped.

---

## Documentation

| File | Contents |
|---|---|
| `Agent.md` | The original project brief |
| `RESEARCH.md` | Every source, what it supports, and the list of widely-repeated claims that were checked and deliberately **not** made |
| `ASSETS.md` | Image and font provenance, licences, and what was used instead where no freely licensed image exists |
| `INSTRUCTOR_QA.md` | Fourteen anticipated instructor questions with prepared answers |
| `screenshots/` | A PNG of every slide, captured from the running deck |

---

## Accessibility and performance notes

- The stage is a fixed 1920 × 1080 canvas scaled to fit any viewport, so the layout is identical on
  every screen and simply gets larger or smaller.
- `prefers-reduced-motion` disables all entrance animations and transitions.
- Every interactive control is a real focusable element with an accessible name; the demos expose
  `aria-label` descriptions of what they show.
- Total page weight is roughly 6 MB, almost all of it the eight images. JavaScript is about 430 KB
  uncompressed. There is no runtime network access at all.

---

## Limitations, stated honestly

- **No freely licensed in-game screenshots exist** for F.E.A.R., Alien: Isolation, The Sims or No
  Man's Sky. Rather than pad the slides with unrelated stock imagery, those case studies use custom
  technical diagrams drawn from the developer sources, and say so in their captions. See `ASSETS.md`.
- **The guard NPC on slide 6 uses direct steering, not pathfinding** — it walks straight at the
  player and sidesteps when it jams. Real navigation is deliberately kept separate on slide 8.
- **The reinforcement learning demo is tabular and tiny** (144 states). It is an honest
  demonstration of the update rule, not a claim about production-scale deep RL.
- **Two claims are reported as attributed rather than proven** and are labelled as such in the deck:
  the "superformula and L-systems" account of No Man's Sky's generation, and the exact node counts
  in Alien: Isolation's behaviour tree.
