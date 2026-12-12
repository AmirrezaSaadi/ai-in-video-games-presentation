/* =====================================================================
   Numbered source list. Slides cite these by number with <Cite n={..} />,
   and slide 16 prints a readable selection. The complete list with the
   specific claims each source supports lives in RESEARCH.md.
   ===================================================================== */

export type Reference = {
  n: number
  /** Short form used in slide footers and citations. */
  short: string
  /** Full citation for the references slide. */
  full: string
  url: string
  kind: 'academic' | 'gdc' | 'official' | 'reference'
}

export const REFERENCES: Reference[] = [
  {
    n: 1,
    short: 'Yannakakis & Togelius, AI and Games (2nd ed.)',
    full: 'Yannakakis, G. N. & Togelius, J. Artificial Intelligence and Games, 2nd ed. Springer, 2024.',
    url: 'https://gameaibook.org/',
    kind: 'academic',
  },
  {
    n: 2,
    short: 'Dill, What is Game AI?',
    full: 'Dill, K. "What is Game AI?" In Game AI Pro: Collected Wisdom of Game AI Professionals. CRC Press.',
    url: 'https://www.gameaipro.com/papers/what-is-game-ai.html',
    kind: 'official',
  },
  {
    n: 3,
    short: 'Russell & Norvig, AIMA ch. 2',
    full: 'Russell, S. & Norvig, P. Artificial Intelligence: A Modern Approach, 4th ed., ch. 2 "Intelligent Agents".',
    url: 'https://aima.cs.berkeley.edu/',
    kind: 'academic',
  },
  {
    n: 4,
    short: 'Laird & van Lent, AI Magazine',
    full: 'Laird, J. E. & van Lent, M. "Human-Level AI\'s Killer Application: Interactive Computer Games." AI Magazine 22(2), 2001.',
    url: 'https://ojs.aaai.org/aimagazine/index.php/aimagazine/article/view/1558',
    kind: 'academic',
  },
  {
    n: 5,
    short: 'Pittman, The Pac-Man Dossier',
    full: 'Pittman, J. "The Pac-Man Dossier" - ghost targeting and mode behaviour verified against disassembled Pac-Man ROMs.',
    url: 'https://pacman.holenet.info/',
    kind: 'reference',
  },
  {
    n: 6,
    short: 'Orkin, Three States and a Plan (GDC 2006)',
    full: 'Orkin, J. "Three States and a Plan: The A.I. of F.E.A.R." Game Developers Conference, 2006.',
    url: 'https://www.gamedevs.org/uploads/three-states-plan-ai-of-fear.pdf',
    kind: 'gdc',
  },
  {
    n: 7,
    short: 'Booth, The AI Systems of Left 4 Dead',
    full: 'Booth, M. "The AI Systems of Left 4 Dead." Valve, 2009.',
    url: 'https://steamcdn-a.akamaihd.net/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf',
    kind: 'gdc',
  },
  {
    n: 8,
    short: 'Thompson, The Perfect Organism',
    full: 'Thompson, T. "The Perfect Organism: The AI of Alien: Isolation." Game Developer.',
    url: 'https://www.gamedeveloper.com/design/the-perfect-organism-the-ai-of-alien-isolation',
    kind: 'reference',
  },
  {
    n: 9,
    short: 'Svelch, Should the Monster Play Fair?',
    full: 'Svelch, J. "Should the Monster Play Fair? Reception of Artificial Intelligence in Alien: Isolation." Game Studies 20(2), 2020.',
    url: 'https://gamestudies.org/2002/articles/jaroslav_svelch',
    kind: 'academic',
  },
  {
    n: 10,
    short: 'Zubek, Needs-Based AI',
    full: 'Zubek, R. "Needs-Based AI" - on The Sims\' advertisement/utility model.',
    url: 'http://robert.zubek.net/publications/Needs-Based-AI-draft.pdf',
    kind: 'academic',
  },
  {
    n: 11,
    short: 'Brown, The Genius AI Behind The Sims',
    full: 'Brown, M. (Game Maker\'s Toolkit) "The Genius AI Behind The Sims."',
    url: 'https://gmtk.substack.com/p/the-genius-ai-behind-the-sims',
    kind: 'reference',
  },
  {
    n: 12,
    short: 'Isla, Handling Complexity in the Halo 2 AI',
    full: 'Isla, D. "Handling Complexity in the Halo 2 AI." GDC 2005 proceedings.',
    url: 'https://www.gamedeveloper.com/programming/gdc-2005-proceeding-handling-complexity-in-the-i-halo-2-i-ai',
    kind: 'gdc',
  },
  {
    n: 13,
    short: 'Iovino et al., A Survey of Behavior Trees',
    full: 'Iovino, M. et al. "A Survey of Behavior Trees in Robotics and AI." arXiv:2005.05842.',
    url: 'https://arxiv.org/abs/2005.05842',
    kind: 'academic',
  },
  {
    n: 14,
    short: 'Hart, Nilsson & Raphael (1968), A*',
    full: 'Hart, P. E., Nilsson, N. J. & Raphael, B. "A Formal Basis for the Heuristic Determination of Minimum Cost Paths." IEEE Trans. Systems Science and Cybernetics SSC-4(2), 1968.',
    url: 'https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf',
    kind: 'academic',
  },
  {
    n: 15,
    short: 'Dijkstra (1959)',
    full: 'Dijkstra, E. W. "A Note on Two Problems in Connexion with Graphs." Numerische Mathematik 1, 1959.',
    url: 'https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF',
    kind: 'academic',
  },
  {
    n: 16,
    short: 'Patel, Red Blob Games - A* and heuristics',
    full: 'Patel, A. "Introduction to the A* Algorithm", "Heuristics", "Implementation of A*". Red Blob Games.',
    url: 'https://www.redblobgames.com/pathfinding/a-star/introduction.html',
    kind: 'reference',
  },
  {
    n: 17,
    short: 'Recast Navigation - What is a navmesh',
    full: 'Recast Navigation. "Introduction: What is a Navmesh" (Recast/Detour navmesh generation and querying).',
    url: 'https://recastnav.com/md_Docs_2__1__Introduction.html',
    kind: 'official',
  },
  {
    n: 18,
    short: 'Emerson, Flow Field Tiles (Game AI Pro 23)',
    full: 'Emerson, E. "Crowd Pathfinding and Steering Using Flow Field Tiles." Game AI Pro, ch. 23.',
    url: 'https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter23_Crowd_Pathfinding_and_Steering_Using_Flow_Field_Tiles.pdf',
    kind: 'official',
  },
  {
    n: 19,
    short: 'Mark, Infinite Axis Utility System',
    full: 'Mark, D. "The Infinite Axis Utility System." Intrinsic Algorithm (GDC AI Summit talks 2013/2015).',
    url: 'https://www.gameai.com/iaus.php',
    kind: 'official',
  },
  {
    n: 20,
    short: 'Togelius et al. (2013), PCG goals and challenges',
    full: 'Togelius, J. et al. "Procedural Content Generation: Goals, Challenges and Actionable Steps." 2013.',
    url: 'https://julian.togelius.com/Togelius2013Procedural.pdf',
    kind: 'academic',
  },
  {
    n: 21,
    short: 'Hendrikx et al. (2013), PCG for Games: A Survey',
    full: 'Hendrikx, M. et al. "Procedural Content Generation for Games: A Survey." ACM Transactions on Multimedia Computing, 2013.',
    url: 'https://www.cse.unr.edu/~adamsc/Papers%20Referenced/Procedural%20Content%20Generation%20for%20Games%20A%20Survey.pdf',
    kind: 'academic',
  },
  {
    n: 22,
    short: 'Summerville et al., PCGML',
    full: 'Summerville, A. et al. "Procedural Content Generation via Machine Learning (PCGML)." IEEE Transactions on Games, 2018.',
    url: 'https://arxiv.org/abs/1702.00539',
    kind: 'academic',
  },
  {
    n: 23,
    short: 'Minecraft Wiki - World generation',
    full: 'Minecraft Wiki. "World generation" and "Noise generator" (per-seed noise terrain, chunks, biome ordering).',
    url: 'https://minecraft.wiki/w/World_generation',
    kind: 'official',
  },
  {
    n: 24,
    short: 'Mnih et al. (2015), Nature 518',
    full: 'Mnih, V. et al. "Human-level control through deep reinforcement learning." Nature 518, 529-533, 2015.',
    url: 'https://www.nature.com/articles/nature14236',
    kind: 'academic',
  },
  {
    n: 25,
    short: 'Sutton & Barto, Reinforcement Learning',
    full: 'Sutton, R. S. & Barto, A. G. Reinforcement Learning: An Introduction, 2nd ed. MIT Press.',
    url: 'http://incompleteideas.net/book/the-book-2nd.html',
    kind: 'academic',
  },
  {
    n: 26,
    short: 'Vinyals et al. (2019), Nature 575',
    full: 'Vinyals, O. et al. "Grandmaster level in StarCraft II using multi-agent reinforcement learning." Nature 575, 2019.',
    url: 'https://www.nature.com/articles/s41586-019-1724-z',
    kind: 'academic',
  },
  {
    n: 27,
    short: 'Wurman et al. (2022), Nature 602',
    full: 'Wurman, P. R. et al. "Outracing champion Gran Turismo drivers with deep reinforcement learning." Nature 602, 2022.',
    url: 'https://www.nature.com/articles/s41586-021-04357-7',
    kind: 'academic',
  },
  {
    n: 28,
    short: 'Pfau et al. (2020), The Case for Usable AI',
    full: 'Pfau, J., Smeddinck, J. D. & Malaka, R. "The Case for Usable AI: What Industry Professionals Make of Academic AI in Video Games." CHI PLAY 2020.',
    url: 'https://www.smeddinck.com/files/papers/TheCaseForUsableAI.pdf',
    kind: 'academic',
  },
  {
    n: 29,
    short: 'Ubisoft La Forge, Ghostwriter (2023)',
    full: 'Ubisoft La Forge. "The Convergence of AI and Creativity: Introducing Ghostwriter." 2023.',
    url: 'https://www.ubisoft.com/en-us/studio/laforge/news/7Cm07zbBGy4Xml6WgYi25d/the-convergence-of-ai-and-creativity-introducing-ghostwriter',
    kind: 'official',
  },
  {
    n: 30,
    short: 'NVIDIA ACE for Games (2023)',
    full: 'NVIDIA. "Introducing NVIDIA ACE for Games." 2023.',
    url: 'https://www.nvidia.com/en-us/geforce/news/nvidia-ace-for-games-generative-ai-npcs/',
    kind: 'official',
  },
  {
    n: 31,
    short: 'Park et al. (2023), Generative Agents',
    full: 'Park, J. S. et al. "Generative Agents: Interactive Simulacra of Human Behavior." UIST 2023.',
    url: 'https://arxiv.org/abs/2304.03442',
    kind: 'academic',
  },
  {
    n: 32,
    short: 'Silver et al. (2016), Nature 529',
    full: 'Silver, D. et al. "Mastering the game of Go with deep neural networks and tree search." Nature 529, 2016.',
    url: 'https://www.nature.com/articles/nature16961',
    kind: 'academic',
  },
]

export const refByNumber = (n: number): Reference | undefined => REFERENCES.find((r) => r.n === n)
