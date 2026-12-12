import type { SlideDef } from '../presentation/types'

import Slide01Cover from './Slide01Cover'
import Slide02BigQuestion from './Slide02BigQuestion'
import Slide03WhatIsGameAI from './Slide03WhatIsGameAI'
import Slide04History from './Slide04History'
import Slide05Toolbox from './Slide05Toolbox'
import Slide06FSM from './Slide06FSM'
import Slide07BehaviourTrees from './Slide07BehaviourTrees'
import Slide08Pathfinding from './Slide08Pathfinding'
import Slide09DecisionMaking from './Slide09DecisionMaking'
import Slide10PCG from './Slide10PCG'
import Slide11MachineLearning from './Slide11MachineLearning'
import Slide12CaseStudies from './Slide12CaseStudies'
import Slide13Architecture from './Slide13Architecture'
import Slide14Challenges from './Slide14Challenges'
import Slide15Future from './Slide15Future'
import Slide16Takeaways from './Slide16Takeaways'
import Slide17ThankYou from './Slide17ThankYou'

/**
 * The deck. Each slide owns its layout and content; this registry only adds the
 * metadata the controller needs - a short title, its section, and the speaker
 * notes shown in the presenter drawer (hidden by default, opened with S).
 */
export const slides: SlideDef[] = [
  {
    id: 'cover',
    title: 'Artificial Intelligence in Video Games',
    chapter: 'Opening',
    accent: '#4cc9f0',
    Component: Slide01Cover,
    notes: [
      {
        heading: 'Opening (about 30 seconds)',
        paragraphs: [
          'Welcome. Over the next seventeen slides I want to answer one question: what does "AI" actually mean inside a video game? The short answer is that it is almost never what people assume - and the gap between the assumption and the implementation is the most interesting thing about the field.',
          'The deck runs live in the browser. The two controls worth knowing are the arrow keys to advance and S to open my speaker notes; neither is required for you to follow the talk.',
        ],
        bullets: [
          'Deliver the title, the subtitle and the presenter plate in one breath - they are a single composition.',
          'Say up front that three of the demos are real implementations, not videos: A*, a finite state machine, and Q-learning.',
          'Set expectations: seventeen slides, roughly twenty-five minutes, questions at the end.',
        ],
      },
      {
        heading: 'If asked about sources',
        bullets: [
          'Every technical claim carries a bracketed number; those numbers resolve to RESEARCH.md in the project folder.',
          'Primary sources are preferred throughout: GDC talks, developer papers, peer-reviewed articles, and reverse-engineering of original code where it exists.',
        ],
      },
    ],
  },
  {
    id: 'big-question',
    title: 'What Makes a Game Feel Intelligent?',
    chapter: 'Opening',
    accent: '#4cc9f0',
    Component: Slide02BigQuestion,
    notes: [
      {
        heading: 'The hook (about 2 minutes)',
        paragraphs: [
          'Open with the three examples and let the room guess what they have in common before you reveal it. All three feel intelligent. None of them learns anything.',
          'Pac-Man\u2019s ghosts are four fixed target-tile rules. The F.E.A.R. soldiers are a planner searching over designer-authored actions. The Sims is utility scoring with hand-tuned curves. "Smart to play against, zero learning underneath" is the thesis of the whole talk.',
        ],
        bullets: [
          'Ask which of the three they think used machine learning. F.E.A.R. usually gets the most votes, which sets up slide 9 nicely.',
          'Pac-Man detail to have ready: chase and scatter share the same movement code; only the ghost\u2019s target tile differs.',
          'Sims detail: the fridge "advertises" that it satisfies hunger, and the Sim scores every advertisement it can see.',
        ],
      },
      {
        heading: 'The four framing questions',
        bullets: [
          'Why do enemies appear to understand our actions? - perception and prediction, slide 3.',
          'How do NPCs decide what to do next? - decision-making architectures, slides 6, 7 and 9.',
          'How do games create worlds too large to build? - procedural generation, slide 10.',
          'How can a game react to how you play? - pacing directors and adaptive behaviour, slides 11 and 12.',
        ],
        qa: [
          {
            q: 'Is this talk going to be about machine learning?',
            a: 'Partly. It is one of five families of technique, and it is the smallest one in terms of shipped games. Learning gets one slide plus a live demo near the end.',
          },
        ],
      },
    ],
  },
  {
    id: 'what-is-game-ai',
    title: 'What Is Game AI?',
    chapter: 'Foundations',
    accent: '#4cc9f0',
    Component: Slide03WhatIsGameAI,
    notes: [
      {
        heading: 'Definition first (about 2 minutes)',
        paragraphs: [
          'Industry practitioners define game AI as applied decision making inside a game, whose goal is the appearance of intelligence and a particular player experience. Academic AI asks whether a system is rational or intelligent; game AI asks whether the player is enjoying themselves. That difference explains almost every design decision in the rest of the talk.',
          'Walk the agent loop stage by stage: perception reads the environment, decision-making chooses, action changes the world, and the changed world becomes the next percept. Everything else in the deck is a variation on one of those three boxes.',
        ],
        bullets: [
          'Agent, in the AIMA sense: perceives through sensors, acts through actuators, and its agent function maps a percept sequence to an action.',
          'NPC: a computer-controlled character that can act, not merely be acted upon; it runs a sense-think-act cycle.',
          'Autonomy matters: Laird and van Lent argued that game enemies must decide for themselves, unlike a scripted prop.',
          'Distinguish "AI for games" (generating content, modelling players) from "AI in games" (controlling characters).',
        ],
      },
      {
        heading: 'Where students usually go wrong',
        bullets: [
          'Assuming "has AI" means "uses neural networks". Most shipped AI is rules, graphs and search.',
          'Calling a scripted sequence machine learning because it reacts to the player.',
          'Assuming a smarter algorithm produces a better game. Slide 14 is entirely about why that is false.',
        ],
        qa: [
          {
            q: 'So is a scripted enemy "real AI" or not?',
            a: 'It is real game AI by the industry definition, and it is definitely not machine learning. The distinction that matters is authoring: a human wrote every transition. That is why state machines are cheap and debuggable, and why they do not generalise to situations nobody anticipated.',
          },
        ],
      },
    ],
  },
  {
    id: 'history',
    title: 'A Brief History of Game AI',
    chapter: 'Foundations',
    accent: '#4cc9f0',
    Component: Slide04History,
    notes: [
      {
        heading: 'Timeline walk (about 3 minutes)',
        paragraphs: [
          'Trace the top rail quickly. The point is not the dates; it is that for four decades the intelligence was hand-written, and the sophistication came from design cleverness rather than from learning.',
          'Then jump to the bottom rail and make the honest observation: learning-based systems arrived in 2013-2015 and mostly stayed in research. Grandmaster-beating StarCraft agents and champion-beating racers exist, but the opponent in the game you bought is still an authored system.',
        ],
        bullets: [
          'Space Invaders 1978: the famous speed-up was a hardware side-effect - the 8080 renders fewer sprites faster. Nishikado kept it because it improved tension. Emergent difficulty rather than designed difficulty.',
          'Pac-Man 1980: four ghosts, four targeting rules, deterministic movement - the first widely loved "personalities" in game AI.',
          'Rogue 1980: the first known procedurally generated dungeons. Elite 1984 derived a galaxy of planets from one seed number.',
          'Age of Empires 1997: deliberately did not give the AI bonus resources, so it had to win by tactics.',
          'Halo 2 2005: the behaviour-tree milestone - it popularised the technique, it did not invent it.',
          'Left 4 Dead 2008: the AI Director paces drama instead of making enemies smarter.',
        ],
        qa: [
          {
            q: 'Did AlphaGo beat a world champion or just a European champion?',
            a: 'Both, in sequence. AlphaGo beat European champion Fan Hui 5-0 in 2015, then Lee Sedol 4-1 in 2016. AlphaGo Zero in 2017 learned from self-play alone and beat the earlier AlphaGo 100-0.',
          },
          {
            q: 'Weren\u2019t behaviour trees invented in Halo 2?',
            a: 'That is the myth. Isla\u2019s GDC 2005 talk made the approach mainstream, and Isla himself described the Halo 2 system as a hierarchical state machine and a behaviour DAG. Mateas and Stern\u2019s ABL in Facade (2002) is earlier, and surveys describe the true origin as unclear.',
          },
        ],
      },
    ],
  },
  {
    id: 'toolbox',
    title: 'The Game AI Toolbox',
    chapter: 'Techniques',
    accent: '#4cc9f0',
    Component: Slide05Toolbox,
    notes: [
      {
        heading: 'Why five columns (about 2 minutes)',
        paragraphs: [
          'The five families answer five different questions, and confusing them is the most common error in this subject. Behaviour answers what am I doing right now. Decision-making answers what is worth doing. Navigation answers how to physically get there. Learning answers how to improve from experience. Generation answers how the world gets made.',
          'Stress that these are not rival algorithms - the same NPC runs several at once. A F.E.A.R. soldier uses perception, a planner, a pathfinder and a three-state machine simultaneously.',
        ],
        bullets: [
          'Behaviour: finite state machines, behaviour trees, hierarchical and stack-based machines.',
          'Navigation: Dijkstra, A* with a heuristic, navigation meshes, and flow fields for crowds.',
          'Decision-making: rule-based systems, decision trees, utility AI, goal-oriented action planning.',
          'Learning: supervised, reinforcement, deep RL and imitation learning - the rarest in shipped games.',
          'Generation: noise, L-systems, cellular automata, BSP, wave function collapse.',
          'The cost labels matter: a planner per NPC per frame is genuinely expensive, which is why studios cap planner calls.',
        ],
      },
      {
        heading: 'Bridge to the next slides',
        paragraphs: [
          'Say explicitly that the next slides take the interesting columns one at a time, and that three of them have a live interactive demonstration you will drive in front of them.',
        ],
      },
    ],
  },
  {
    id: 'fsm',
    title: 'Finite State Machines',
    chapter: 'Techniques',
    accent: '#4cc9f0',
    Component: Slide06FSM,
    notes: [
      {
        heading: 'Live demo (about 3 minutes)',
        paragraphs: [
          'Click the arena once to focus it, then use W A S D to move the white player. Walk into the guard\u2019s cone in the open and watch the sequence: Patrol to Alert, Alert to Chase once the alarm resolves, Chase to Attack when you are close enough. Then break line of sight behind a wall and watch it move to your last known position, search, and give up.',
          'Then prefer the buttons over the keyboard, because each one isolates a single rule. Wound guard drops health below the retreat threshold and demonstrates prioritisation: the low-health break-off rule outranks the attack rule. Throw a rock shows that perception is not only sight - the guard goes to Alert from a sound it heard with no line of sight at all.',
        ],
        bullets: [
          'The state diagram is generated from the same transition table the simulation runs, so what lights up is what actually fired.',
          'Four timers matter: idle-to-patrol, alarm-to-chase, search-give-up, and the chase-lost grace period. Tune one and the whole feel changes.',
          'This demo uses direct steering, not pathfinding - the guard walks straight at you and sidesteps when it jams. Real navigation is slide 8, and the separation is deliberate.',
        ],
      },
      {
        heading: 'Technical points to state',
        bullets: [
          'A finite state machine is in exactly one of a finite number of states at any time and moves between them on inputs.',
          'It is cheap and transparent: behaviour is authored, deterministic and directly debuggable.',
          'It fails at scale. Transitions multiply combinatorially and every situation must be anticipated in advance. Orkin describes hand-embedded machines becoming bloated and unmanageable - and describes F.E.A.R. itself as running on a three-state machine.',
          'Hierarchical and stack-based machines delay the problem by sharing superstate behaviour; they do not remove it.',
          'Pac-Man is the textbook case: mode timers, fixed tie-breaking, no voluntary reversal, and a pseudo-random generator re-seeded every level so even the randomness repeats.',
        ],
        qa: [
          {
            q: 'How many transitions is too many?',
            a: 'There is no magic number, but the practical signal is duplication: when the same behaviour must be re-implemented in several states, or adding one state forces edits in many others, the design has outgrown a flat machine. That is the moment a behaviour tree or a utility layer starts paying for itself.',
          },
          {
            q: 'Why does the guard sometimes stand still in Alert?',
            a: 'Because Alert is deliberately a stop-and-orient state with a timer. It is the only state where the guard neither moves nor damages you, which is exactly why the player can use it - the alarm is a telegraph.',
          },
        ],
      },
    ],
  },
  {
    id: 'behaviour-trees',
    title: 'Behaviour Trees',
    chapter: 'Techniques',
    accent: '#4cc9f0',
    Component: Slide07BehaviourTrees,
    notes: [
      {
        heading: 'Read the tree aloud (about 2 minutes)',
        paragraphs: [
          'Start at the root - a Selector, which is an OR. It tries its children left to right and takes the first one that succeeds. Child one is the combat Sequence - an AND - which first asks "can I see the player?". If that fails, the Selector falls through to the patrol branch without the combat branch running a single action. That is the whole idea: priority for free.',
          'Tick semantics are the part students miss. Every node returns Success, Failure or Running. Running means "still working, tick me again next frame", and that is what lets a tree hold a behaviour open across many frames without extra machinery.',
        ],
        bullets: [
          'Selector: succeeds on the first successful child, fails only if all children fail.',
          'Sequence: fails on the first failing child, succeeds when all children succeed.',
          'Condition and Action are leaves; Decorators wrap one child to change its result (Invert, Repeat, Cooldown, TimeLimit).',
          'Reuse is the payoff: a sub-tree drops into any parent without saying how it relates to what follows.',
          'Engines ship this directly - Unreal Engine pairs behaviour tree assets with a Blackboard of keys the tree reads.',
        ],
      },
      {
        heading: 'Comparison and the origin myth',
        bullets: [
          'FSM versus behaviour tree in one line: a machine encodes priority inside its transitions, a tree encodes priority in the order of its children, which is far easier to change.',
          'A machine grows by adding crossings; a tree grows by adding branches, and existing branches are untouched.',
          'Origin: not Halo 2. Halo 2 popularised the technique; Isla called that system a hierarchical state machine and behaviour DAG; ABL in Facade (2002) is earlier; surveys say the true origin is unclear.',
        ],
        qa: [
          {
            q: 'When would you still choose a finite state machine over a behaviour tree?',
            a: 'When the behaviour genuinely is a small number of clearly defined modes - a door, a turret, an elevator, a three-state shooter character. A tree adds indirection that buys nothing if there is no hierarchy to express. That is precisely why F.E.A.R.\u2019s three-state machine was the right call underneath a planner.',
          },
          {
            q: 'How does a behaviour tree avoid getting stuck?',
            a: 'The same way a state machine does not: by returning Running and being re-ticked, and by the designer ensuring every branch can eventually fail. Some engines add a time-limit decorator that forces failure after N seconds, which is the standard guard against a stuck Running leaf.',
          },
        ],
      },
    ],
  },
  {
    id: 'pathfinding',
    title: 'Pathfinding and Navigation',
    chapter: 'Techniques',
    accent: '#4cc9f0',
    Component: Slide08Pathfinding,
    notes: [
      {
        heading: 'Live demo (about 4 minutes - the centrepiece)',
        paragraphs: [
          'Run the search on an empty grid first. A* spreads outwards from the start in a diamond, because the heuristic is Manhattan distance and every direction looks equally promising; the frontier is a ring. Then switch to the Rooms preset and run it again - the search is dragged towards the goal and the closed set becomes a corridor rather than a flood. Same algorithm, different geometry.',
          'Next, drag a wall to seal the goal and run it. The search fills the reachable space, the status reads "no path exists", and the cost of a failed search is visible. Erase one cell, run again, and it solves instantly.',
          'Finally, enable Diagonals. The heuristic switches to octile distance and the path cuts corners - except where corner-cutting is blocked because it would clip a wall.',
          'Point at the readout while it runs. g(n) is the exact cost back to the start, h(n) is the guess, f(n) is the sum, and A* always expands the node with the smallest f. The open-set count is the memory cost; the closed-set count is the work done.',
        ],
        bullets: [
          'The complete search is computed first and then replayed step by step, so nothing here is faked for the animation - and you can pause it to explain a single expansion.',
          'Dijkstra is A* with h(n) = 0. Switch the heuristic off in your head and the diamond flood is exactly Dijkstra.',
          'Admissible means h never overestimates; then A* is guaranteed to return a shortest path. Consistent (h(n) <= cost + h(n\u2019)) additionally means f never decreases, so no node needs re-expanding.',
          'The heuristic must match the movement model - Manhattan for 4-way, octile for 8-way. An overestimating heuristic is faster and no longer optimal.',
          'Navmeshes replace grids in shipping engines: triangles generated by voxelising collision geometry, simplified for one agent profile, plus funnel/string-pulling to turn a polygon corridor into straight waypoints.',
          'Flow fields are the crowd answer: integrate a cost-to-goal field once per group, and every agent reads the same direction, so cost stops depending on unit count.',
        ],
        qa: [
          {
            q: 'Why is A* a search algorithm and not machine learning?',
            a: 'Because nothing is learned and nothing persists. A* takes a graph and a heuristic, explores it enough to prove the path is minimal, returns an answer, and forgets everything. The 1968 paper proves an optimality property - a result about search, not about learning.',
          },
          {
            q: 'How do we know the demo\u2019s path is actually optimal?',
            a: 'Because it is not taken on trust. The same implementation is checked against an independent breadth-first search and an independent Dijkstra on hundreds of random grids in the project\u2019s verification script; the check fails the run if they ever disagree.',
          },
        ],
      },
    ],
  },
  {
    id: 'decision-making',
    title: 'Decision-Making Systems',
    chapter: 'Techniques',
    accent: '#f5b23e',
    Component: Slide09DecisionMaking,
    notes: [
      {
        heading: 'One scenario, four answers (about 3 minutes)',
        paragraphs: [
          'Set the scenario first: a wounded soldier with five options - Attack, Take Cover, Retreat, Search, Call for help. Then read the "what it chooses here" column row by row. Rule-based gives Retreat because a rule sits above everything else. A decision tree gives Attack or Cover depending on the order of its questions. Utility gives Take Cover because 0.72 beats 0.54. GOAP discovers that its top goal has no valid plan and chains a new one on the fly.',
          'The teaching point is in the last column: the answer changes not because the situation changed but because the architecture did. That is why studios tune architectures, not just coefficients.',
        ],
        bullets: [
          'Rule-based systems are production rules with an inference engine - the expert-system tradition of the 1970s and 80s.',
          'Decision trees split on the most informative attribute (smallest entropy, as in ID3) and overfit without pruning or a depth limit.',
          'Utility AI scores every option and takes the best, or draws randomly among the best few. Dave Mark\u2019s Infinite Axis Utility System at ArenaNet for Guild Wars 2 is the canonical shipped example.',
          'GOAP: goals describe a world state, actions declare preconditions and effects, and A* searches the action space. Re-planning when a precondition fails is the feature - F.E.A.R. re-plans when a door is slammed.',
          'F.E.A.R.\u2019s rat has no attack action, so when the Kill goal cannot be planned it falls through to the lower-priority Patrol goal. That is a one-line demonstration of goal priority.',
        ],
        qa: [
          {
            q: 'Which of the four is best?',
            a: 'Whichever the design needs. Utility is best when many considerations should blend smoothly and you can afford to tune curves. GOAP is best when one set of actions must serve many goals and you want the AI to find combinations you never thought of. Rules and decision trees are best when the behaviour genuinely is a short list of cases and you want it deterministic and cheap.',
          },
          {
            q: 'Is utility AI machine learning?',
            a: 'No. The curves and weights are authored by a designer; nothing is fitted to data. It looks statistical because the scores are continuous, but the numbers are hand-placed.',
          },
        ],
      },
    ],
  },
  {
    id: 'pcg',
    title: 'Procedural Content Generation',
    chapter: 'Generation',
    accent: '#34d399',
    Component: Slide10PCG,
    notes: [
      {
        heading: 'Lead with the correction (about 3 minutes)',
        paragraphs: [
          'The most important sentence on this slide is that most procedural generation is not AI. Noise, L-systems, cellular automata, BSP splits and wave function collapse are constructive algorithms whose parameters a designer sets by hand. Nothing is trained.',
          'Minecraft makes the mechanism concrete: terrain is gradient noise summed over octaves, and the world is a function of position plus one seed, so the same seed always regenerates the same terrain - which is why seeds are shareable. Generation runs in ordered stages over 16x16 chunks, and biomes are decided before the terrain shape.',
          'No Man\u2019s Sky is the scale argument: one seed, deterministic algorithms rather than randomness, and about 18.4 quintillion planets. Add the honest caveat: the widely repeated "superformula and L-systems" detail traces back to the studio\u2019s GDC talk and secondary write-ups rather than a primary technical paper, so present it as attributed. And note that generation was reworked after launch, so even a "fixed" universe is a versioned artefact.',
        ],
        bullets: [
          'Perlin noise: 1983, described at SIGGRAPH 1985, Academy Award for technical achievement in 1997. Simplex noise is the successor with fewer directional artefacts.',
          'L-systems: Lindenmayer, 1968 - parallel rewriting grammars, which is why the results look like plants.',
          'Cellular automata: seed randomly, apply one local rule repeatedly, get connected caves.',
          'BSP: recursively split, grow one room per leaf, connect siblings - rooms can never overlap.',
          'Wave function collapse / model synthesis: Merrell 2007, popularised by Gumin\u2019s 2016 implementation; shipped in Bad North, Townscaper and Caves of Qud.',
          'PCGML is the learning-based counterpart: models trained on existing content. That is a research area, not the norm.',
        ],
        qa: [
          {
            q: 'Does procedural generation always require AI?',
            a: 'No - and the reverse framing is more useful. Almost all shipped procedural generation requires no AI at all; it is algorithm design. Learning-based generation exists and has its own name, PCGML.',
          },
          {
            q: 'If generation is deterministic, why do players see different worlds?',
            a: 'Because the seed differs and the seed is the entire input. Determinism is the feature: it lets a developer reproduce a bug report from a seed, and it lets players share a world by sharing a number.',
          },
        ],
      },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning in Games',
    chapter: 'Learning',
    accent: '#e879f9',
    Component: Slide11MachineLearning,
    notes: [
      {
        heading: 'Live demo (about 3 minutes)',
        paragraphs: [
          'Press Start learning. At first the white agent staggers around the maze - that is epsilon at 1, pure exploration, and episodes are slow and often fail. Watch the value heat map: it begins uniformly dark, then a gradient grows outwards from the magenta goal as reward propagates backwards, roughly one step per successful episode.',
          'Turn on Policy arrows once episodes are succeeding: the arrows are argmax over the four actions, and they gradually organise into a route from the green start to the goal. Best episode drops, epsilon falls towards 0.05, and the agent stops wandering.',
          'Raise the speed slider to a few hundred steps per frame to compress several hundred episodes into a few seconds, then press Reset learning and run it again - the heat map really does return to nothing, because the Q table is cleared rather than hidden.',
        ],
        bullets: [
          'The agent is never told the right answer. It receives a scalar reward: plus one for the goal, a small penalty per step, a larger penalty for walking into a wall.',
          'The update rule on the right is the entire learning algorithm - one line of arithmetic per transition.',
          'Q(s, a) is a table here because the world has 144 cells. Real problems have continuous, high-dimensional states, which is why deep RL replaces the table with a neural network.',
          'Epsilon-greedy is the exploration policy: explore with probability epsilon, otherwise exploit, and decay epsilon as learning proceeds.',
          'This is deliberately an educational simulation, and the slide says so. It is not a production game AI system.',
        ],
      },
      {
        heading: 'The honesty slide',
        paragraphs: [
          'Finish on the distinction between research and shipping, because it is the most frequently mangled part of this subject. DQN learned 49 Atari games from pixels; AlphaStar reached Grandmaster StarCraft II; OpenAI Five beat Dota 2 world champions. All research systems. Gran Turismo Sophy beat champion drivers and its interface is not enabled in the commercial game.',
          'Then give the reason, from a 2020 survey of industry professionals: they value effectiveness, efficiency and ease of implementation, and they will not adopt something they cannot debug. That is the bridge to slides 13 and 14.',
        ],
        qa: [
          {
            q: 'What is the difference between supervised and reinforcement learning?',
            a: 'Supervised learning is given labelled examples and learns to reproduce the labels - imitation learning from human replays is the game version. Reinforcement learning is given a reward signal and must discover which of its own actions earned it, which is why credit assignment and exploration are its two central problems.',
          },
          {
            q: 'What is a reward function, and why is it dangerous?',
            a: 'It is the numeric signal defining what the agent is trying to maximise. It is dangerous because the agent optimises exactly what you wrote and not what you meant - reward the wrong thing and you get a perfectly optimal policy for the wrong game.',
          },
          {
            q: 'Could you just drop a trained network in as an enemy?',
            a: 'You can, and it happens in research and in a few shipped mechanics. The blockers are determinism, debuggability and cost: when a developer cannot explain why the enemy did something, they cannot fix the mission it broke.',
          },
        ],
      },
    ],
  },
  {
    id: 'case-studies',
    title: 'Real-World Case Studies',
    chapter: 'Evidence',
    accent: '#4cc9f0',
    Component: Slide12CaseStudies,
    notes: [
      {
        heading: 'How to use this slide (about 4 minutes)',
        paragraphs: [
          'Click through the five games in the left-hand rail. Each is a different architecture solving the same problem - making an opponent feel alive - and none of them uses machine learning.',
          'If time is short, cover Pac-Man and one of F.E.A.R. or Alien: Isolation. If the class has played Alien: Isolation, choose that one, because the myth correction lands hardest there.',
        ],
        bullets: [
          'Pac-Man: treat it as the control case. Four targeting rules, deterministic movement, and an overflow bug players learned to exploit. Nothing is random and nothing adapts.',
          'F.E.A.R.: the planner is the star, but the design lesson is the barks. The AI announces what it is thinking, which is what makes coordination legible to the player. The architecture is one planner plus a three-state machine, not a thousand-state monster.',
          'Left 4 Dead: the AI Director is a pacing manager, not the zombie AI. Estimate intensity, track the team maximum, then either clear threats for 30-45 seconds or repopulate. Simple algorithms, tuned by heavy playtesting.',
          'Alien: Isolation: two cooperating layers. The Director knows exactly where you are; the creature must earn that information with decaying senses. The "learning" is behaviour-tree branches unlocking across the campaign - a boolean, not a network - and it is never triggered by your deaths.',
          'The Sims: eight motives decaying at different rates, objects advertising what they can do about them, and a random pick among the top scorers to avoid robotic repetition.',
        ],
      },
      {
        heading: 'Myths to correct out loud',
        bullets: [
          'Pac-Man ghosts are not random - and the pattern play that memorises them is proof, not folklore.',
          'F.E.A.R. enemies do not read your input and do not learn; they search over hand-authored actions.',
          '"Alien: Isolation has two AIs fighting each other" is wrong. The layers cooperate, and the creature is never handed your exact position.',
          'Sims are not fully autonomous. Free will is a toggle, it is capped, and jobs, bills and children need your command.',
          'No freely licensed in-game screenshots exist for F.E.A.R., Alien: Isolation or The Sims, so the diagrams here are drawn from the developer sources rather than illustrated with borrowed images. That is documented in ASSETS.md.',
        ],
        qa: [
          {
            q: 'The alien in Alien: Isolation seems to know exactly where I am hiding.',
            a: 'It found you because it sensed you - vision cones including short traces behind it, hearing with severity thresholds, and touch - and because those readings were still fresh. The Director only hints at your general area, which is why breaking line of sight and staying quiet works.',
          },
          {
            q: 'Does the Left 4 Dead Director cheat?',
            a: 'It manages population rather than the enemies themselves, and it deliberately authorises a relaxation period when your team is struggling. That reads as mercy, but it is pacing: a team that is never released from pressure stops making progress and the session dies.',
          },
        ],
      },
    ],
  },
  {
    id: 'architecture',
    title: 'How Everything Works Together',
    chapter: 'Evidence',
    accent: '#4cc9f0',
    Component: Slide13Architecture,
    notes: [
      {
        heading: 'The pipeline (about 2 minutes)',
        paragraphs: [
          'Walk the seven stages in order and name the technique living in each: perception with sensors and memory; decision-making with utility or planning; a behaviour controller that is usually a tree or a machine; navigation with A* over a navmesh; execution with animation and barks; and feedback, where the world the NPC just changed becomes next tick\u2019s percept.',
          'The point of the loop arrow is the closing line: the NPC is part of its own environment. That is why emergent behaviour exists and why debugging it is so hard.',
        ],
        bullets: [
          'The timings on the right are illustrative but realistic for a 33 ms frame - perception and decisions are tenths of a millisecond, and pathing is the expensive part.',
          'Planning is exponential in the worst case, so studios cap planner calls per frame. This single budget constraint explains a great deal of shipped AI behaviour.',
          'Any layer can be replaced without rewriting the others, which is the real reason engines are structured this way.',
        ],
        qa: [
          {
            q: 'Can an NPC combine a state machine and pathfinding?',
            a: 'Yes, and almost every NPC that moves does. The machine or tree decides that it wants to be somewhere; A* decides how. They are different questions at different layers, and neither knows much about the other.',
          },
        ],
      },
    ],
  },
  {
    id: 'challenges',
    title: 'Challenges and Limitations',
    chapter: 'Evidence',
    accent: '#ff5470',
    Component: Slide14Challenges,
    notes: [
      {
        heading: 'Land the central idea (about 2-3 minutes)',
        paragraphs: [
          'Read the statement, pause, then read it again. The smartest AI is not necessarily the most enjoyable AI. Use the curve: an optimal opponent pushes the game into frustration, an opponent that cannot lose pushes it into boredom, and the job is the band in between.',
          'Walk the eight constraints and note that they all push the same way - towards legible, fair, affordable behaviour rather than optimal behaviour. Fairness is worth a sentence of its own: if the AI can see through a wall, players notice, and once they notice they stop trusting every outcome.',
        ],
        bullets: [
          'Performance and cost: the AI shares the frame with rendering and physics, and planning is expensive.',
          'Predictability: deterministic rules can be memorised. Pac-Man is the proof - pattern play is legitimate high-level skill.',
          'Difficulty is usually tuned on the player side rather than by making the AI smarter, because skill is a moving target.',
          'Debugging emergent behaviour is genuinely hard: a silent failure looks like the AI simply being dumb, and it may not reproduce.',
          'Player expectation is the deepest constraint: players want to feel clever, and an AI that always plays correctly removes the victory.',
        ],
        qa: [
          {
            q: 'Why is the strongest possible enemy AI not desirable?',
            a: 'Because the product is the player\u2019s experience, not the AI\u2019s score. An opponent that beats you consistently removes your agency; an opponent that never loses removes the tension. The design target is a believable, beatable, readable opponent who occasionally appears to out-think you.',
          },
          {
            q: 'How do developers debug complex AI behaviour?',
            a: 'By making it legible: visualising the state machine or tree live, logging every transition with its trigger, drawing the perception cone and the current path in the editor, and - as Left 4 Dead did - keeping the algorithms simple enough to be reasoned about. Simple systems plus heavy playtesting beat clever systems you cannot inspect.',
          },
        ],
      },
    ],
  },
  {
    id: 'future',
    title: 'The Future of Game AI',
    chapter: 'Outlook',
    accent: '#8b5cf6',
    Component: Slide15Future,
    notes: [
      {
        heading: 'Keep the lanes separate (about 2-3 minutes)',
        paragraphs: [
          'Do not blur these three columns, because blurring them is exactly what the marketing around AI does. Left lane, shipped and verifiable: Ubisoft\u2019s Ghostwriter drafting barks for writers to edit, NVIDIA\u2019s ACE stack for conversational characters, and machine learning quietly cleaning up faces, motion capture and animation in production pipelines.',
          'Middle lane, research running on real engines: language-model agents with memory and reflection in a sandbox, PCG via machine learning, and deep reinforcement learning achieving superhuman play away from the shipped product. Note Gran Turismo Sophy specifically - it beat champion drivers and its interface is not in the retail game.',
          'Right lane, speculation, drawn with a dashed border on purpose. Say plainly that none of it is established, and that some of it may be a bad idea.',
        ],
        bullets: [
          'The constraint strip at the bottom is the honest conclusion: a transformer is not exempt from determinism, debuggability or the frame budget - it just makes all three harder to satisfy.',
          'The realistic near-term pattern is hybrid: authored systems with learned or generative components inside them, not learned systems replacing them.',
          'If asked what to watch: tooling for human developers, and dialogue, are where generative methods are actually shipping. Runtime control of combat behaviour is where they are not.',
        ],
        qa: [
          {
            q: 'Will NPCs be language models in a few years?',
            a: 'Parts of an NPC probably will, most likely in dialogue and barks, where a mistake is cheap and a writer can edit the output. Control of combat behaviour is a much harder sell, because a wrong decision breaks the level and there may be no way to explain where it came from.',
          },
        ],
      },
    ],
  },
  {
    id: 'takeaways',
    title: 'Key Takeaways and References',
    chapter: 'Close',
    accent: '#4cc9f0',
    Component: Slide16Takeaways,
    notes: [
      {
        heading: 'Close the argument (about 1-2 minutes)',
        paragraphs: [
          'Read the five takeaways slowly; they are the examinable content of the talk. Then use the line underneath: a game can feel intelligent while containing no intelligence at all, and Pac-Man\u2019s four rules are still being studied forty-five years later.',
          'Point at the references and at the two markdown files: the complete source list is in RESEARCH.md and image provenance is in ASSETS.md, so every claim is traceable.',
        ],
        bullets: [
          'Game AI is broader than machine learning.',
          'Traditional algorithms remain essential and remain shipped.',
          'Different techniques solve different problems and coexist inside one agent.',
          'Good game AI improves the player\u2019s experience rather than its own scoreboard.',
          'The likely future is hybrid rather than replacement.',
        ],
      },
    ],
  },
  {
    id: 'thank-you',
    title: 'Thank You',
    chapter: 'Close',
    accent: '#4cc9f0',
    Component: Slide17ThankYou,
    notes: [
      {
        heading: 'Closing (30 seconds, then questions)',
        paragraphs: [
          'Thank the audience, invite questions, and leave this slide up - it mirrors the cover so the deck ends where it began.',
          'If a question needs a demo, the interactive slides are one keystroke away: press O for the overview, click the slide, and drive the demo again.',
        ],
        bullets: [
          'Anticipated questions with prepared answers are in INSTRUCTOR_QA.md - roughly fourteen of them.',
          'Useful shortcuts while answering questions: O for the overview, S for these notes, and 1-9 to jump straight to a slide.',
        ],
      },
    ],
  },
]
