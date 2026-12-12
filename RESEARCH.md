# Research notes and sources

This file records the sources behind the presentation, the specific claims each one supports,
and — just as importantly — the claims that were **checked and then deliberately not made**
because they could not be verified from a primary source.

The numbered list matches the bracketed citations printed on the slides. The same numbers appear
in `src/data/references.ts`, which is what the deck renders.

Priority order used when choosing sources:

1. Peer-reviewed papers and university material
2. GDC talks and developer conference papers
3. Official developer, studio and engine documentation
4. Reputable technical reference material (Red Blob Games, Recast Navigation, Minecraft Wiki)
5. Encyclopaedia entries only where they cite a primary source

---

## 1. Sources, by number

### Foundations

**[1] Yannakakis, G. N. & Togelius, J. — *Artificial Intelligence and Games*, 2nd ed. (Springer, 2024)** · <https://gameaibook.org/>
Academic textbook · **Slides 3, 5.** Defines the research field of game AI as AI *in* games (controlling characters) and *for* games (content generation, player modelling), and notes the narrower industry usage. Also the source for the observation that in many games the "AI" amounts to NPCs using A* to traverse scripted points.

**[2] Dill, K. — "What is Game AI?" in *Game AI Pro*** · <https://www.gameaipro.com/papers/what-is-game-ai.html>
Practitioner textbook chapter · **Slides 3, 14, 16.** The industry definition used throughout: game AI is applied decision making whose goal is *the appearance* of intelligence and a particular player experience. Supports the central argument that an AI system can be highly effective as game AI while being neither rational nor human-intelligent.

**[3] Russell, S. & Norvig, P. — *AIMA*, 4th ed., ch. 2 "Intelligent Agents"** · <https://aima.cs.berkeley.edu/>
Academic textbook · **Slide 3.** The definition of an agent: something that perceives its environment through sensors and acts on it through actuators; the agent function maps a percept sequence to an action.

**[4] Laird, J. E. & van Lent, M. — "Human-Level AI's Killer Application: Interactive Computer Games", *AI Magazine* 22(2), 2001** · <https://ojs.aaai.org/aimagazine/index.php/aimagazine/article/view/1558>
Peer-reviewed article · **Slide 3.** Game AI fills two roles — controlling unit behaviour and acting as a strategic opponent — and game enemies must be autonomous.

### History

**[5] Pittman, J. — "The Pac-Man Dossier"** · <https://pacman.holenet.info/>
Reverse-engineering analysis, self-described as extracted from and verified against disassembly output of the original Pac-Man ROMs · **Slides 2, 4, 6, 12.**
Supports: chase and scatter differ only in the ghost's target tile; the four targeting rules (Blinky targets the player's tile, Pinky four tiles ahead, Inky reflects Blinky about a point two tiles ahead, Clyde switches to his corner within eight tiles); tile-based greedy movement with a fixed tie-break order (up, left, down, right) and no voluntary reversal; the level-1 scatter/chase timer table (7, 20, 7, 20, 5, 20, 5 seconds, then chase indefinitely); the up-direction overflow bug affecting Pinky and Inky; and the pseudo-random generator that is re-seeded identically each level and life. Also the basis for "the illusion of complex pathfinding from very simple logic".

**[12] Isla, D. — "Handling Complexity in the Halo 2 AI", GDC 2005** · <https://www.gamedeveloper.com/programming/gdc-2005-proceeding-handling-complexity-in-the-i-halo-2-i-ai>
GDC conference paper · **Slides 4, 7, 16.** The commonly cited milestone for modular, behaviour-tree-style AI in games — and the source for describing that system as a hierarchical finite state machine, a behaviour tree, or more precisely a behaviour DAG with on the order of fifty behaviours.

**[13] Iovino, M. et al. — "A Survey of Behavior Trees in Robotics and AI", arXiv:2005.05842** · <https://arxiv.org/abs/2005.05842>
Peer-reviewed survey · **Slides 5, 7, 16.** Behaviour tree node semantics (Selector/fallback, Sequence, decorators, action and condition leaves) and tick results (Success, Failure, Running); the modularity and reactivity argument for behaviour trees; and the honest statement that the origin of the technique is *not* firmly established, with ABL/Façade (2002) and Halo 2 (2005) as early milestones.

**[15] Dijkstra, E. W. — "A Note on Two Problems in Connexion with Graphs", *Numerische Mathematik* 1, 1959** · <https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF>
Peer-reviewed paper · **Slide 8.** The uniform-cost single-source shortest path algorithm, with no heuristic.

**[14] Hart, P. E., Nilsson, N. J. & Raphael, B. — "A Formal Basis for the Heuristic Determination of Minimum Cost Paths", *IEEE Trans. SSC* 4(2), 1968** · <https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf>
Peer-reviewed paper · **Slides 8, 16.** A* and its optimality property — the key citation for the distinction that A* is a *search* algorithm, not a learning algorithm.

**[24] Mnih, V. et al. — "Human-level control through deep reinforcement learning", *Nature* 518, 2015** · <https://www.nature.com/articles/nature14236>
Peer-reviewed paper · **Slides 4, 11, 15, 16.** DQN learns 49 Atari 2600 games from pixels and score alone, with one algorithm, architecture and set of hyperparameters, reaching the level of a professional human games tester; also the argument that function approximation is needed because tabular methods cannot cover high-dimensional state spaces.

**[32] Silver, D. et al. — "Mastering the game of Go with deep neural networks and tree search", *Nature* 529, 2016** · <https://www.nature.com/articles/nature16961>
Peer-reviewed paper · **Slides 4, 15.** Policy and value networks combined with Monte-Carlo tree search; the first program to beat a human professional at full-size Go.

### Techniques

**[6] Orkin, J. — "Three States and a Plan: The A.I. of F.E.A.R.", GDC 2006** · <https://www.gamedevs.org/uploads/three-states-plan-ai-of-fear.pdf>
GDC conference paper · **Slides 5, 6, 9, 12, 13, 16.** The single most load-bearing source in the deck. Supports: GOAP as real-time planning over goals and an action set; the STRIPS lineage; A* used to plan *actions* as well as paths; the fact that the resulting finite state machine has only three states (Goto, Animate, UseSmartObject); goals competing by priority with re-planning when preconditions fail (the unopened door); per-NPC perception with cached cover knowledge; the "designers create spaces full of opportunities the AI can exploit" philosophy; the rat with no attack action falling back to a lower-priority goal; and — crucially — that hand-written state machines become bloated and unmanageable as behaviour grows.

**[7] Booth, M. — "The AI Systems of Left 4 Dead", Valve, 2009** · <https://steamcdn-a.akamaihd.net/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf>
Developer conference material · **Slides 4, 12, 16.** The procedural population system and the AI Director; the Active Area Set; and the framing of "structured unpredictability" for replayability.

**[8] Thompson, T. — "The Perfect Organism: The AI of Alien: Isolation", Game Developer** · <https://www.gamedeveloper.com/design/the-perfect-organism-the-ai-of-alien-isolation>
Developer press analysis, corroborated by the studio's own talk · **Slides 12, 16.** The macro/micro split — a Director that always knows the player's position where the creature must hunt using its own sensors; the menace gauge built from proximity, actual line of sight and reachable tracker blips; and the Director's withdrawal of the creature to the vents when menace peaks.

**[9] Švelch, J. — "Should the Monster Play Fair? Reception of Artificial Intelligence in Alien: Isolation", *Game Studies* 20(2), 2020** · <https://gamestudies.org/2002/articles/jaroslav_svelch>
Peer-reviewed article · **Slide 12.** The design intent and its reception; "the alien is never allowed to cheat — you can fool it, you can surprise it and you can escape it"; and the fact that the creature teleports only twice in a whole campaign, both times to make a cutscene work.

**[10] Zubek, R. — "Needs-Based AI"** · <http://robert.zubek.net/publications/Needs-Based-AI-draft.pdf>
Technical write-up · **Slides 9, 12.** The mechanics of The Sims' model: examine the objects around you, find out what they advertise, score each advertisement against your current needs, act on the best; and the design insight that behaviour data lives on the objects, which makes it easy to configure.

**[11] Brown, M. (Game Maker's Toolkit) — "The Genius AI Behind The Sims"** · <https://gmtk.substack.com/p/the-genius-ai-behind-the-sims>
Technical analysis · **Slide 12.** The eight motives and their scale and decay; the per-motive curves, personality weighting and proximity; the hard predicates; and the deliberate random choice among top-scoring interactions rather than always taking the maximum.

**[16] Patel, A. — Red Blob Games: "Introduction to the A* Algorithm", "Heuristics", "Implementation of A*"** · <https://www.redblobgames.com/pathfinding/a-star/introduction.html>
Technical reference · **Slides 8, 16.** f(n) = g(n) + h(n); admissibility and consistency; the observation that h = 0 reduces A* to Dijkstra and a very large h turns it into greedy best-first search; heuristic choice matching the movement model (Manhattan for 4-way, octile for 8-way); and the open set / closed set / priority queue implementation.

**[17] Recast Navigation — "Introduction: What is a Navmesh"** · <https://recastnav.com/md_Docs_2__1__Introduction.html>
Official engine documentation · **Slides 8, 16.** Navigation meshes as simplified traversable-area geometry built from colliders; agent profiles (radius, height, slope, step-up); grid search being slow because grids produce very many nodes; navmesh generation by voxelising and re-triangulating input geometry; Recast for building and Detour for runtime queries; and the funnel / string-pulling step that turns a polygon corridor into waypoints.

**[18] Emerson, E. — "Crowd Pathfinding and Steering Using Flow Field Tiles", *Game AI Pro* ch. 23** · <https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter23_Crowd_Pathfinding_and_Steering_Using_Flow_Field_Tiles.pdf>
Practitioner book chapter · **Slides 8, 16.** Flow fields — a cost field, an integration field built by flood-fill from the goal, and a per-cell flow direction — so that moving any number of agents to the same destination costs the same.

**[19] Mark, D. — "The Infinite Axis Utility System"** · <https://www.gameai.com/iaus.php>
Developer technical page (GDC AI Summit talks, 2013 and 2015) · **Slides 9, 16.** Utility AI as scoring every behaviour so that priorities emerge from the numbers rather than being hand-ordered, and its deployment at ArenaNet for *Guild Wars 2*.

### Generation

**[20] Togelius, J. et al. — "Procedural Content Generation: Goals, Challenges and Actionable Steps", 2013** · <https://julian.togelius.com/Togelius2013Procedural.pdf>
Academic paper · **Slide 10.** The definition of PCG as generating game content algorithmically with limited or no human contribution — which is what makes the "PCG is not automatically AI" distinction precise.

**[21] Hendrikx, M. et al. — "Procedural Content Generation for Games: A Survey", ACM TOMM, 2013** · <https://www.cse.unr.edu/~adamsc/Papers%20Referenced/Procedural%20Content%20Generation%20for%20Games%20A%20Survey.pdf>
Peer-reviewed survey · **Slide 10.** PCG as the application of a well-defined procedure to generate content rather than producing it manually, spanning computer graphics, image processing, artificial intelligence and other disciplines — i.e. AI/ML is one possible basis, not a requirement.

**[22] Summerville, A. et al. — "Procedural Content Generation via Machine Learning (PCGML)", *IEEE Transactions on Games*, 2018** · <https://arxiv.org/abs/1702.00539>
Peer-reviewed survey · **Slides 5, 10, 15, 16.** The explicit contrast that the deck is built on: most shipped PCG is constructive — grammars, noise, search — with parameters hand-set by designers, whereas PCGML trains models (LSTMs, autoencoders, CNNs, Markov models, n-grams) on existing game content.

**[23] Minecraft Wiki — "World generation"** · <https://minecraft.wiki/w/World_generation>
Official game wiki · **Slide 10.** Terrain produced by gradient noise (Perlin and simplex) with octave parameters; a seed making the world a deterministic function of position; worlds built from 16×16 chunks; ordered generation stages with biomes decided before terrain; and more than 18 quintillion possible worlds.

### Learning and the future

**[25] Sutton, R. S. & Barto, A. G. — *Reinforcement Learning: An Introduction*, 2nd ed.** · <http://incompleteideas.net/book/the-book-2nd.html>
Academic textbook · **Slides 11, 16.** The agent/environment/state/action/reward/policy framework, temporal-difference learning, and the exploration–exploitation trade-off including epsilon-greedy and softmax exploration.

**[26] Vinyals, O. et al. — "Grandmaster level in StarCraft II using multi-agent reinforcement learning", *Nature* 575, 2019** · <https://www.nature.com/articles/s41586-019-1724-z>
Peer-reviewed paper · **Slides 4, 11, 15, 16.** AlphaStar reaching Grandmaster for all three races and ranking above 99.8% of ranked human players — a research result, not a shipped game AI.

**[27] Wurman, P. R. et al. — "Outracing champion Gran Turismo drivers with deep reinforcement learning", *Nature* 602, 2022** · <https://www.nature.com/articles/s41586-021-04357-7>
Peer-reviewed paper · **Slides 4, 11, 15, 16.** GT Sophy beat champion Gran Turismo drivers — and the paper states the agent interface is **not** enabled in commercial versions of the game. This is the cleanest published example of the research-versus-shipping gap in the whole deck.

**[28] Pfau, J., Smeddinck, J. D. & Malaka, R. — "The Case for Usable AI: What Industry Professionals Make of Academic AI in Video Games", CHI PLAY 2020** · <https://www.smeddinck.com/files/papers/TheCaseForUsableAI.pdf>
Peer-reviewed conference paper · **Slides 5, 11, 14, 15, 16.** Only a small minority of shipped games harness recent scientific AI advances; academic methods appear mainly where the AI is the core mechanic (the RL companion in *Black & White*, dynamic difficulty in *Halo 2* and *Left 4 Dead*, the Drivatar in *Forza*); and practitioners judge AI on effectiveness, efficiency and ease of implementation.

**[29] Ubisoft La Forge — "The Convergence of AI and Creativity: Introducing Ghostwriter", 2023** · <https://www.ubisoft.com/en-us/studio/laforge/news/7Cm07zbBGy4Xml6WgYi25d/the-convergence-of-ai-and-creativity-introducing-ghostwriter>
Official studio announcement (GDC 2023) · **Slide 15.** A shipped in-house tool that generates first-draft NPC barks for writers to select and polish, explicitly positioned as assisting rather than replacing writers.

**[30] NVIDIA — "Introducing NVIDIA ACE for Games", 2023** · <https://www.nvidia.com/en-us/geforce/news/nvidia-ace-for-games-generative-ai-npcs/>
Official vendor announcement · **Slide 15.** A suite of generative models (language, speech recognition, text-to-speech, facial animation) for conversational NPCs, with listed adopters including KRAFTON for PUBG co-play characters.

**[31] Park, J. S. et al. — "Generative Agents: Interactive Simulacra of Human Behavior", UIST 2023** · <https://arxiv.org/abs/2304.03442>
Peer-reviewed paper · **Slide 15.** 25 language-model-driven agents in a sandbox, with memory, reflection and planning — presented as research, not as a shipped game system.

---

## 2. Relevant sources used to verify a point but not cited on the slides

- **L4D AI Director detail** — Booth, M. "Replayable Cooperative Game Design: Left 4 Dead", GDC 2009 · <https://cdn.fastly.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf> — the four-state pacing machine (Build Up / Sustain Peak / Peak / Relax), the intensity inputs (damage, incapacitation, ledge pushes, nearby infected deaths weighted by inverse distance), the 30–45 s relax window, and the 90–180 s mob spawn intervals.
- **Alien: Isolation designer talk** — Bray, A. "It's in the Vents: The AI of Alien: Isolation", nucl.ai 2016 · <https://archives.nucl.ai/recording/its-in-the-vents-the-ai-of-alien-isolation/> — the two-layer design and the "psychopathic serendipity" goal.
- **Alien: Isolation mod analysis** — Thompson, T. "Revisiting the AI of Alien: Isolation" · <https://www.gamedeveloper.com/design/revisiting-the-ai-of-alien-isolation> — behaviour-tree size (~100 nodes, ~30 top-level), the faked-learning branch unlocks, and the sensory model including short-range traces behind the creature.
- **F.E.A.R. planning cost** — Prevost, Cardon, Jacopin, Cazenave & Guettier, "Planning for millions of NPCs in Real-Time", IEEE SSCI 2022 · <https://www.lamsade.dauphine.fr/~cazenave/papers/IEEE_SSCI_2022_SSCI_2022_FinalSubmission.pdf> — search-based planning is exponential in the worst case, and studios cap planner calls per frame.
- **F.E.A.R. developer interview** — Digitec interview with Jeff Orkin · <https://www.digitec.ch/en/page/why-the-ai-in-fear-is-considered-a-reference-and-which-game-could-change-that-8751> — the AI continuously communicates what it knows, because coordination the player cannot hear does not read as coordination.
- **Unreal Engine behaviour trees** — Epic Games official documentation · <https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-trees-in-unreal-engine> — behaviour tree assets paired with Blackboard keys, i.e. the technique is standard shipped tooling.
- **The Sims motives and free will** — Maher, J. "The Life and Times of Maxis, Part 3: The Sims", The Digital Antiquarian · <https://www.filfre.net/2026/08/the-life-and-times-of-maxis-part-3-the-sims/> — the motive engine and advertisement model; Will Wright on objects "shouting" what they satisfy; and the deliberate capping of free will in the shipped game.
- **Rogue as first PCG** — *Critical Studies in Media Communication*, 2025 · <https://www.tandfonline.com/doi/full/10.1080/15295036.2025.2589899> — Rogue's developers found pure randomness insufficient and used a structured 3×3 grid of rooms joined by corridors.
- **Diablo's procedural pitch** — Brown, J. A. "Pitching Diablo", ICGA Journal · <https://journals.sagepub.com/doi/10.3233/ICG-180066> — "the heart of Diablo is the randomly created dungeon", plus the DRLG generator for its dungeon levels.
- **Perlin noise** — <https://en.wikipedia.org/wiki/Perlin_noise> — developed 1983, described at SIGGRAPH 1985, Academy Award for technical achievement 1997; simplex noise as the successor.
- **L-systems** — <https://en.wikipedia.org/wiki/L-system> — Lindenmayer, 1968; parallel rewriting grammars used to model plant growth.
- **Model synthesis / wave function collapse** — <https://en.wikipedia.org/wiki/Model_synthesis> — Merrell's 2007 model synthesis, Gumin's 2016 implementation that popularised the name, and shipped uses in *Bad North*, *Townscaper* and *Caves of Qud*.
- **Cellular automata for caves** — Kun, J. "The Cellular Automaton Method for Cave Generation" · <https://www.jeremykun.com/2012/07/29/the-cellular-automaton-method-for-cave-generation/>
- **BSP dungeon generation** — <https://eskerda.com/bsp-dungeon-generation/>

---

## 3. Claims checked and deliberately NOT made

This section exists because the brief requires avoiding popular myths. Each of these was found
during research, examined, and then excluded or explicitly caveated.

| Claim that is widely repeated | Why it is not stated as fact | What the deck says instead |
|---|---|---|
| F.E.A.R. ran "70 goals and 120 actions" | This figure is repeated across many secondary write-ups but could not be confirmed from Orkin's paper or any primary developer source | Describes the architecture (competing goals, an action set, A* over actions) without the unverified counts |
| F.E.A.R.'s AI reads player input / learns | Not true. It is a planner over hand-authored actions and goals | States plainly that nothing is learned and no input channel is read |
| Pac-Man's ghosts move randomly | Movement is deterministic and greedy; the one pseudo-random element is re-seeded identically each level | Gives the four targeting rules, the fixed tie-break order and the timer table |
| Ghosts are "smart maze solvers" | They look only one tile ahead and greedily minimise straight-line distance to a target tile | Describes the local greedy rule, which is why they can be manipulated |
| Behaviour trees were invented in Halo 2 | Isla's own description of the Halo 2 system is a hierarchical state machine / behaviour DAG; ABL in *Façade* (2002) is earlier; surveys call the origin unclear | Credits Halo 2 with popularising the technique and names the ambiguity |
| Alien: Isolation has "two AIs fighting each other" | The two layers cooperate; the Director paces tension, the creature decides whether it has detected the player | Presents it as two cooperating layers and explains why hiding still works |
| The alien in Alien: Isolation learns via machine learning | Behaviour-tree branches unlock across the campaign; the unlocks are not triggered by player deaths | Calls it the illusion of learning, achieved with a boolean, and notes the trigger condition |
| The alien has a "smell" sense | Could not be verified from a primary source | Lists vision (including short traces behind it), hearing with severity thresholds, and touch |
| Left 4 Dead's AI Director is the zombie AI | The Director manages pacing and population; the Infected's own behaviour is a separate layer | States the distinction at the top of the case study |
| L4D enemy and item placement is fully random | Designers author candidate locations; the Director chooses among them | Calls it "procedural but designer-seeded" |
| The Sims features advanced AI and full autonomy | Free will is a toggle, deliberately capped; jobs, bills and children need player commands | States the capped autonomy and the utility-scoring mechanism |
| A Sim always takes the single best action | It ranks scored interactions and picks randomly among the top scorers | States the deliberate randomness and why it exists |
| The Sims learns from the player | Hand-authored curves and hard predicates; nothing is fitted | States that nothing is learned |
| Space Invaders deliberately programmed a difficulty curve | The acceleration is a hardware side effect of the 8080 rendering fewer sprites | Presents it as emergent difficulty that was recognised and kept |
| No Man's Sky uses the Superformula and L-systems | Traced to the studio's GDC talk and secondary write-ups rather than a primary technical paper | Reports it as attributed rather than proven |
| StarCraft II uses triangulated navmeshes, hierarchical A* and flow fields | The detailed account comes from community research citing a GDC talk, not a primary Blizzard source | Attributes flow fields to *Supreme Commander 2* and Game AI Pro ch. 23, which is verifiable |
| Procedural generation is AI | Most shipped PCG is constructive algorithm design with hand-set parameters | The correction is the headline of slide 10, with PCGML named as the learning-based variant |
| A* is machine learning | It is a search algorithm with a proven optimality property | Called out explicitly on slide 8 and in the speaker notes |
| Procedural generation always requires AI | It does not, and the reverse framing is more useful | Same as above |
| A scripted NPC is machine learning | Scripting is hand-authored; it cannot do anything it was not written to do | Slide 3's distinction panel and slide 5's families |
