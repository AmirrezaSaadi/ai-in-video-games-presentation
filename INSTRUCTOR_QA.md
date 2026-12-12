# Instructor Q&A — anticipated questions with prepared answers

Fourteen questions that a course instructor is likely to ask during or after the presentation,
with answers accurate enough to be given orally in an examination setting. Sources are given in
brackets using the numbering from `RESEARCH.md` / slide citations.

The same questions appear to a lesser extent in the deck's speaker notes (press **S**), where
they sit next to the slide they belong to.

---

### 1. What is the difference between a finite state machine and a behaviour tree?

Both answer "what should this agent be doing right now?", but they organise the answer
differently.

A **finite state machine** is a flat graph: the agent is in exactly one state, and hand-written
transitions move it between states. Priority is therefore encoded *inside* the transitions. It is
cheap, deterministic and directly debuggable — the designer authored every transition — but
transitions multiply combinatorially as states are added, and there is no memory or planning, so
every situation must be anticipated in advance. Orkin describes hand-embedded state machines
becoming bloated and unmanageable. [6, 13]

A **behaviour tree** is a hierarchy: nodes are ticked from the root and return Success, Failure
or Running. A Selector is an OR — it takes the first child that succeeds — and a Sequence is an
AND. Priority is encoded in the *order of the children*, which is far easier to change, and
sub-trees are reusable verbatim because a behaviour never has to state how it relates to what
follows it. [13]

Practical rule: use an FSM when the behaviour genuinely is a small number of clearly defined
modes (a door, a turret, F.E.A.R.'s three-state character machine), and a behaviour tree when
there is real hierarchy to express and behaviour to reuse.

---

### 2. What is a heuristic in A*, and what makes one valid?

A heuristic `h(n)` is an estimate of the remaining cost from node `n` to the goal. It is
computed from the node itself, not measured by searching, so it can be wrong — its only job is to
steer the search. A* expands the node with the lowest `f(n) = g(n) + h(n)`, where `g(n)` is the
exact cost of the cheapest route found so far. [14, 16]

For A* to be **guaranteed optimal**, the heuristic must be **admissible**: it must never
overestimate the true remaining cost. Manhattan distance is admissible on a four-way grid because
no path can be shorter than that many orthogonal steps; octile distance is admissible for eight-way
movement. If the heuristic is also **consistent** — `h(n) ≤ cost(n, n′) + h(n′)` — then `f` never
decreases along a path and no node ever needs re-expanding. Consistency implies admissibility, but
not the reverse. [16]

A heuristic that overestimates is still useful: it breaks the optimality guarantee in exchange for
speed, and is called weighted A*.

---

### 3. How does A* differ from Dijkstra's algorithm?

Dijkstra (1959) is uniform-cost, uninformed search: it expands nodes in order of `g` alone, so the
search floods outward in every direction until the goal falls into the wave. It always finds a
shortest path, and it explores far more nodes than necessary because it has no idea where the goal
is. [15]

A* (1968) adds the heuristic term and expands by `f = g + h`, so the search is pulled toward the
goal. The relationship is exact: setting `h(n) = 0` for every node turns A* into Dijkstra. That is
a useful sanity check — if a heuristic is not measurably reducing the number of expanded nodes,
something is wrong with it. [14, 16]

The trade-off is that A*'s optimality depends on a property of the heuristic, whereas Dijkstra's
does not depend on anything.

---

### 4. What is Utility AI?

Utility AI scores every candidate action with a numeric formula and picks the best one — or draws
randomly from the best few. Instead of a designer hand-ordering behaviours or writing a transition
for every case, the designer authors *functions* and the ordering emerges from the numbers. [19]

The consequences are worth stating precisely:

- The AI is **less brittle**: adding a new consideration changes scores smoothly rather than
  requiring a new branch. There is no combinatorial explosion of transitions.
- It **blends** rather than switches. A wounded, low-ammo enemy changes its preference gradually as
  the inputs move, instead of snapping to a different state.
- The cost moves to **tuning**: coefficients and response curves must be authored and balanced.

Dave Mark's Infinite Axis Utility System is the canonical formulation, deployed at ArenaNet for
*Guild Wars 2*. The Sims is the same idea at domestic scale: objects advertise what they offer,
the Sim scores each advertisement against its decaying motives, and it picks among the top
scorers. [10, 11, 19]

It is **not** machine learning — nothing is fitted to data; the curves are hand-placed.

---

### 5. What is GOAP?

Goal-Oriented Action Planning is a real-time planner built for F.E.A.R. by Jeff Orkin. A **goal**
describes a desired world state; an **action** declares preconditions that must hold before it can
run and effects that it produces. The agent then searches — with A*, over the space of actions
rather than positions — for a sequence of actions that reaches its highest-priority goal. Because
dependencies are resolved at run time, designers author actions and goals instead of transitions. [6]

Two properties make it distinctive:

- **Re-planning is the feature.** If a plan fails — the player slams a door — the character
  re-plans from the new state rather than falling back to a fixed behaviour.
- **Decoupling pays off.** In F.E.A.R., a rat could share the soldier's goals but had no attack
  action, so when the Kill goal could not be planned it fell through to a lower-priority Patrol
  goal. New enemy types could be built by recombining existing goals and actions. [6]

The cost is run-time search, which is exponential in the worst case — which is why studios cap how
many planners may run per frame.

The academic ancestor is STRIPS (1971). GOAP plans over hand-authored actions; it does not learn.

---

### 6. What is the difference between supervised and reinforcement learning?

**Supervised learning** is given a dataset of inputs with correct outputs and learns a mapping from
one to the other. It is told the answer for every example. In games the natural use is imitation
learning: learn to reproduce human replays, as *Forza*'s Drivatar does. [28]

**Reinforcement learning** is never told the right answer. The agent acts in an environment,
observes a state, chooses an action, receives a scalar reward, and must work out which of its own
earlier actions deserved credit for that reward — the credit assignment problem. It learns a
**policy**: which action to take in each state, chosen to maximise long-run reward. [25]

The consequences of that difference are the interesting part. Supervised learning needs labelled
data, which is expensive but stable. Reinforcement learning needs only a reward function and an
environment to practise in — but that environment is usually the game itself, it needs enormous
amounts of experience (OpenAI Five played roughly 180 years of Dota 2 per day against itself), and
it optimises exactly what the reward says rather than what the designer meant.

---

### 7. What is a reward function, and why is it dangerous?

The reward function is the numeric signal the agent tries to maximise: in the deck's demo, +1 for
reaching the goal, −0.02 per step, −0.2 for walking into a wall. It defines the problem the agent is
solving.

It is dangerous for two reasons.

First, the agent optimises what you *wrote*, not what you *meant*. A reward that pays for surviving
produces an agent that hides forever. Reward shaping is therefore a real engineering discipline, and
a badly shaped function produces a perfectly optimal policy for the wrong game.

Second, reward determines behaviour more strongly than any other design choice. If the step penalty
is zero the agent wanders; if it is too large relative to the goal reward, the goal stops pulling
because the discounted future reward cannot outweigh the cost of getting there. In the demo, γ = 0.94
over roughly twenty-five steps means the goal's pull at the start is about 0.2 — small, which is
exactly why learning takes hundreds of episodes.

---

### 8. Does procedural generation always require AI?

No — and the more useful framing is that almost all shipped procedural generation requires *no* AI
in the machine-learning sense.

Procedural content generation is defined as the algorithmic generation of content with limited or
no human contribution. [20] The techniques used in shipped games — Perlin noise, L-systems,
cellular automata, binary space partitioning, wave function collapse — are *constructive
algorithms* whose parameters are set by designers by hand. Nothing is trained. Rogue's structured
3×3 room grid in 1980, Elite's seeded galaxy in 1984, Minecraft's octave-summed noise, Diablo's
dynamic random level generator: all deterministic procedures. [21, 22, 23]

Generation *by* machine learning does exist and has its own name — **PCGML** — where a model is
trained on existing game content. That is a research area, not how shipped PCG normally works. [22]

---

### 9. Why do games still use traditional AI algorithms?

Because they are cheap, deterministic, debuggable, and they can be *proven* correct. A* returns a
shortest path, and that is a theorem, not a hope. A state machine's behaviour is entirely authored,
so when something goes wrong a developer can read the transition and fix it.

The behavioural evidence is that the dominant tradition of shipped game AI is hand-designed rules,
state machines, behaviour trees and pathfinding. Machine learning is comparatively recent and
remains the exception rather than the norm. [1, 2]

A 2020 survey of industry professionals found only a small minority of shipped games harness recent
scientific AI advances, and identified what practitioners actually value: plausible outputs
(effectiveness), computational performance (efficiency) and ease of implementation. The explicit
reasons given for not adopting research AI were determinism, debuggability and production cost. [28]

---

### 10. What does the AI Director in Left 4 Dead do?

It is not the zombie AI. It is a **pacing manager** that reshapes the encounter population around
how the players are feeling. [7]

Mechanically:

1. It estimates each survivor's "emotional intensity" — rising with damage taken, incapacitation,
   being pushed off a ledge, and nearby infected deaths (weighted by inverse distance to the
   survivor).
2. It tracks the **maximum** intensity across the four survivors, so the team's most-stressed member
   drives the pacing.
3. If intensity is too high, it withdraws major threats for roughly 30–45 seconds.
4. Otherwise it builds an interesting population of threats.

That decision is made by a deliberately simple four-state machine (Build Up, Sustain Peak, Peak,
Relax). Population is created and destroyed around the team's moving Active Area Set, which is how
hundreds of enemies come from a small pool of reused entities. Mob spawn intervals are randomised
(roughly 90–180 seconds on Normal), and a Boomer's vomit forces one immediately. Items are
procedural but designer-seeded: authors build candidate caches and the Director chooses which
exist. [7]

The design goal was replayable drama: scripting was rejected because players learn scripts and
suspense dies with them.

---

### 11. Can an NPC combine an FSM and pathfinding?

Yes — and almost every NPC that moves does. They answer different questions at different layers.

A decision layer (a behaviour tree, an FSM, utility scoring or a planner) decides *that* the NPC
wants to be somewhere: "move to cover behind that pillar". A navigation layer (A* over a navigation
mesh, with string-pulling) decides *how* to physically get there. Neither layer knows much about the
other: the decision layer does not care about polygons, and the pathfinder does not care why that
destination was chosen.

F.E.A.R. is a clean published example of three layers stacked at once — a planner choosing actions,
a navigation system executing movement, and a three-state machine (Goto, Animate, UseSmartObject)
driving the character's body. [6] Slide 13 of the deck diagrams the full seven-stage pipeline.

---

### 12. Why is the strongest possible enemy AI not necessarily desirable?

Because the product is the player's experience, not the AI's score.

An opponent that beats the player consistently removes the player's agency; an opponent that cannot
lose removes the tension. The design target sits in the band between frustration and boredom — the
same flow zone that difficulty design has always aimed at. Both extremes are failures, and the
strongest AI is one of them.

This is not a philosophical nicety; it is the stated definition of the field. Game AI is defined by
its goal of creating the appearance of intelligence and a particular player experience, and is
judged on whether the player believes they earned the outcome. [2]

Two supporting details from the case studies make this concrete. Pac-Man's ghosts are exploitable
*by design*, and that exploitability is why forty-five years later people still play and study it.
*Alien: Isolation* deliberately withdraws the creature when the player's fear peaks — not out of
mercy, but because a player who is never released from pressure stops making progress and the
session dies. [5, 8]

---

### 13. What are the limitations of machine learning in games?

Four, in rough order of severity.

1. **Determinism and reproducibility.** A shipped game must produce the same outcome from the same
   save. A learned policy introduces run-to-run variance and makes bug reports hard to reproduce.
2. **Debuggability and explainability.** When an authored rule misbehaves, a developer can read it.
   When a network misbehaves, there may be no account of why — and that matters enormously when the
   AI breaks a mission, a difficulty curve or a certification requirement.
3. **Authoring control.** Designers need to guarantee that a specific encounter happens a specific
   way. A learned policy is difficult to constrain without harming the behaviour it was trained for.
4. **Cost.** Training needs enormous experience — OpenAI Five played roughly 180 years of Dota 2 per
   day against itself, and Gran Turismo Sophy's results came from large-scale training runs. [27]

The verifiable evidence for all of this is that the headline results — DQN across 49 Atari games,
AlphaGo and AlphaZero, AlphaStar at Grandmaster StarCraft II, OpenAI Five beating Dota 2 world
champions — are research systems. Where deep RL has been applied to a commercial franchise,
Gran Turismo Sophy's interface is explicitly *not* enabled in the retail game. [24, 26, 27]

---

### 14. How do developers debug complex AI behaviour?

Almost entirely by making the system legible, at several levels.

- **Visualise the state.** Debug overlays draw the current state or the active branch of the tree in
  the world, so behaviour can be seen rather than inferred. The FSM demonstration on slide 6 ships
  its own version of this: the diagram is generated from the same transition table the simulation
  runs, so what lights up is what actually fired.
- **Log transitions with their triggers.** Every state change in the demo is written with a
  timestamp and the rule that fired it. "It chased me for no reason" becomes "it went to Chase
  because the alarm resolved, and it had seen you 1.4 seconds earlier".
- **Draw perception.** Render the vision cone, the hearing radius and the last known position. Most
  "unfair AI" reports are perception bugs, and they are obvious the moment perception is visible.
- **Draw the path** the navigation layer actually returned, not the one it was asked for.
- **Keep the algorithms simple enough to reason about.** Valve's own account of the Left 4 Dead
  Director is that the simplest approaches worked best, and that it was tuned by heavy playtesting
  rather than complexity. [7]
- **Reproduce with seeds.** Deterministic systems let a bug be replayed from a seed and a save.

The through-line: an AI you cannot inspect is an AI you cannot ship. That is also the strongest
argument for traditional architectures over learned ones in production.
