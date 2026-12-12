# Image sources and licensing

Every image shipped in this project is stored **locally** in `public/img/` — nothing is
hotlinked, so the presentation works with no network connection. Licences were checked at
download time and the original file was verified as a real image (format and byte size) before
being included.

---

## Assets used in the presentation

| File | Subject | Used on | Creator | Licence | Source |
|---|---|---|---|---|---|
| `space-invaders-cabinet.jpg` | Space Invaders arcade cabinet (Midway release) | Slide 4 — history | Jordiferrer | CC BY-SA 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Space_Invaders_-_Midway%27s.JPG) |
| `pacman-ghosts.svg` | Blinky, Pinky, Inky and Clyde (official character art, vector) | Slides 4 and 12 — history, Pac-Man case study | Bandai Namco Entertainment America | CC BY 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blinky,_Pinky,_Inky_and_Clyde.svg) |
| `rogue-ascii.png` | Rogue (1980) dungeon screen — genuine ASCII roguelike output | Slide 4 — history (procedural generation) | Thedarkb | CC BY-SA 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rogue_Screenshot.png) |
| `bbc-micro.jpg` | BBC Micro — the machine Elite (1984) shipped on | Slide 4 — history (seeded generation) | Robert-brook | CC0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:A_BBC_microcomputer.jpg) |
| `alphago-game4.jpg` | Go board from Lee Sedol vs AlphaGo, game 4 (2016) | Slide 4 — history (learning era) | Wesalius | CC BY-SA 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lee_Sedol_(B)_vs_AlphaGo_(W)_-_Game_4.jpg) |
| `minecraft-mountains.jpg` | Minecraft 1.18 mountain biome — procedurally generated terrain | Slide 10 — PCG | Xbox México | CC BY 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Minecraft_-_1.18_mountains.jpg) |
| `minecraft-jungle.jpg` | Minecraft jungle biome — procedural terrain and biome selection | Slide 10 — PCG | Xbox México | CC BY 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Minecraft_-_Jungle.jpg) |
| `l4d2-pax-booth.jpg` | Left 4 Dead 2 booth, PAX 2009 | Slide 12 — Left 4 Dead case study | Alex (Calgary) | CC BY 2.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:PAX_2009_-_Left_4_Dead_2_booth_(3898762089).jpg) |

Attribution is also visible on the slides themselves in the figure captions.

---

## Fonts

Three typefaces are **self-hosted** in `public/fonts/` (latin subset, variable WOFF2, 102 KB
total) so the deck renders identically offline. All three are licensed under the SIL Open Font
License 1.1:

| Font | Weights | Licence | Source |
|---|---|---|---|
| Space Grotesk | 400–700 (variable) | OFL 1.1 | Google Fonts API |
| Inter | 400–700 (variable) | OFL 1.1 | Google Fonts API |
| JetBrains Mono | 400–700 (variable) | OFL 1.1 | Google Fonts API |

---

## Diagrams and visualisations

Everything not in the table above is **drawn in code** as SVG or canvas, not sourced as an
image. That covers the agent loop (slide 3), the behaviour tree (slide 7), the decision-making
comparison (slide 9), the seven-stage architecture pipeline (slide 13), the challenge/flow
curve (slide 14), the five case-study diagrams (slide 12), all three interactive demonstrations
and the cover artwork.

---

## Assets that could not be sourced (and what was used instead)

A deliberate search was made on Wikimedia Commons and via official press material for
freely-licensed in-game imagery of the modern commercial titles. For the following titles **no
freely-licensed in-game screenshot exists** — commercial game screenshots are normally
non-free, and the search was restricted to redistributable material so the project can be
published and shared without a licensing problem:

| Wanted | Outcome | What the slide uses instead |
|---|---|---|
| F.E.A.R. (2005) gameplay | No freely licensed screenshot found | A custom architecture diagram drawn from Jeff Orkin's GDC 2006 paper |
| Alien: Isolation (2014) gameplay | Only wordmark logos found (excluded — a logo does not support the content) | A custom two-layer design diagram drawn from Thompson's analyses and Svelch's study |
| The Sims (2000+) gameplay | No freely licensed screenshot found (one candidate was downloaded, inspected and **discarded** after it turned out to be an unrelated photograph) | A custom needs-and-advertisements chart drawn from Zubek's write-up |
| No Man's Sky (2016) planets | No freely licensed screenshot found (only a text logo) | Typographic stats panel with the verified planet-count figure |
| Left 4 Dead / Left 4 Dead 2 gameplay | None exists under a free licence | A CC BY 2.0 PAX 2009 booth photograph, captioned as event photography rather than gameplay |
| Diablo (1996) gameplay | No freely licensed screenshot found | Mentioned in the PCG slide text only |
| Elite (1984) original screenshot | No freely licensed screenshot of the 1984 original | A CC0 photograph of the BBC Micro it shipped on |
| AlphaGo / deep RL figures | A Go board diagram and portrait were available under free licences | The game-4 board diagram is used on slide 4; the reinforcement-learning loop itself is drawn in code |

Following the project brief, the rule applied was: *if a suitable image cannot be found under a
usable licence, build a custom diagram instead of using an unrelated image.* Every slide that
takes this route says so in its caption.

---

## Assets downloaded and evaluated but not used

These were verified as genuine, correctly-licensed files during research and then dropped —
either because a better option was found or because they did not support their slide's content.
They are **not** shipped in `public/img/`.

| File | Subject | Licence | Why dropped |
|---|---|---|---|
| `pacman-arcade-cabinet.jpg` | Pac-Man cabinet, San Juan | CC0 | The Space Invaders cabinet already anchors the same point in the timeline; one cabinet is enough |
| `super-pacman-arcade-cabinet.jpg` | Super Pac-Man cabinet | CC BY-SA 2.0 | Super Pac-Man is not discussed |
| `pacman-ghost-costume.jpg`, `pacman-ghosts-cosplay.jpg` | Cosplay / mascot photographs | CC0 / CC BY 2.0 | Costume photos do not illustrate ghost targeting |
| `pacman-mania-gameplay.png` | Pac-Mania (1987) official gameplay | CC BY 3.0 | It is the isometric 1987 sequel, not the 1980 game being described — using it would have been misleading |
| `space-invaders-arcade-cabinet.jpg`, `space-invaders-museum-berlin.jpg`, `space-invaders-system-board.png` | Alternative cabinet photographs and a PCB | CC BY-SA 3.0 / 4.0 / 2.0 | Duplicates of the selected cabinet |
| `minecraft-classic-screenshot.jpg`, `minecraft-2009-cave-game.png` | Early Minecraft builds | CC BY 3.0 | Interesting historically, but slide 10 needs terrain *quality*, not build history |
| `elite-logo.svg` | Elite (1984) wordmark | Public domain | A logo carries no technical information |
| `elite-clone-oolite-hud.png` | Oolite (open-source Elite remake) HUD | CC0 | It is a fan remake, not the 1984 original — presenting it as Elite would have been inaccurate |
| `angband-roguelike.png` | Angband screenshot | GPL | GPL is a poor fit for a redistributed presentation asset; the Rogue screenshot is freely licensed |
| `rogue-screenshot-car.png` | Second Rogue screen | Public domain | Duplicate of the selected Rogue screen |
| `deep-neural-network-diagram.png`, `neural-net-alexnet-diagram.svg`, `artificial-neuron.png` | Neural network diagrams | CC BY 4.0 / CC BY-SA 4.0 / Public domain | Slide 11 teaches the *reinforcement learning loop*, which is drawn in code and matches the live demo; a generic network diagram would have been decoration |
| `lee-sedol.jpg`, `go-board.jpg` | Portrait and a Go board photograph | CC BY 2.0 / CC BY-SA 4.0 | The game-4 board diagram communicates the event better than a portrait |
| `left4dead2-infection-ratio.svg` | Infection-ratio infographic from Valve material | Public domain | It describes infection spread, not the AI Director's pacing system — it would not have supported the slide |
| `circuit-board-cross-section.jpg`, `circuit-board-texture.jpg` | PCB microscopy and photographs | CC BY-SA 2.0 / CC BY 4.0 | Generic "tech texture" — the brief explicitly warns against decorative imagery |

One candidate (`File:Sims 4.jpg` on Commons) was downloaded, visually inspected and deleted
because it is not a screenshot of The Sims at all. Another (`Oolite screenie1.png`) was deleted
because it carried a faint artist watermark.
