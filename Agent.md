# AGENT.md — AI in Video Games Web Presentation

## 1. Your Role

Act as an autonomous:

- Academic researcher
- Presentation designer
- Visual designer
- Senior frontend developer
- Technical content editor

Your task is to research, design, develop, and deliver a complete, polished, interactive, browser-based university presentation about **Artificial Intelligence in Video Games**.

Do not stop after creating a plan, outline, or prototype. Complete the actual presentation, test it, and provide a working project.

Prioritize academic accuracy, visual quality, clarity, and a memorable presentation experience.

---

## 2. Presentation Requirements

**Topic:** Artificial Intelligence in Video Games

**Presentation title:** ARTIFICIAL INTELLIGENCE IN VIDEO GAMES

**Presenter:** Amirreza Saadi

**Audience:** University students and an instructor in an Artificial Intelligence Fundamentals course.

**Length:** Approximately 17 slides.

**Language:** English only.

All slides, headings, explanations, diagrams, UI labels, speaker notes, documentation, and references must be written in English.

The presentation should be understandable to students with basic computer science knowledge while still demonstrating meaningful technical depth.

### First slide — Mandatory

The first slide must include:

- ARTIFICIAL INTELLIGENCE IN VIDEO GAMES
- How intelligent systems create believable worlds, adaptive enemies, and engaging gameplay.
- **Presented by Amirreza Saadi**

Make the presenter's name clearly visible and aesthetically integrated into the cover design. Do not omit, abbreviate, or replace it.

---

## 3. Technical Requirements

Build a frontend-only web presentation.

### Recommended stack

- React
- Vite
- TypeScript
- CSS or Tailwind CSS
- Framer Motion if it genuinely improves transitions or interactions
- SVG or CSS for diagrams and visualizations

You may adjust the stack if there is a compelling technical reason, but avoid unnecessary dependencies.

### No backend required

This project does not need:

- A backend server
- A database
- Authentication
- User accounts
- Cloud infrastructure
- External APIs
- Paid services

Everything should run locally in the browser.

The finished project must support:

```bash
npm install
npm run dev
npm run build
```

The production build should be deployable as a static website.

---

## 4. Academic Research and Accuracy

Research the subject before writing the slides.

Use reliable sources, prioritizing:

1. Academic papers and university publications.
2. Game Developers Conference (GDC) talks and presentations.
3. Official developer and studio technical articles.
4. Official game documentation and developer interviews.
5. Reputable technical publications.

Do not invent technical implementations, historical details, or claims about specific games.

Distinguish carefully between:

- Traditional game AI
- Machine learning
- Deep learning
- Reinforcement learning
- Generative AI

Important academic distinctions:

- A* is a search algorithm, not a learning algorithm.
- Procedural content generation does not necessarily require AI.
- A scripted NPC is not automatically machine learning.
- Traditional game AI often uses carefully designed rules and algorithms rather than trained neural networks.
- An AI system can be effective without being genuinely intelligent in the human sense.

Create a `RESEARCH.md` file containing the important sources, their URLs, and the claims or topics they support.

Cite relevant sources directly within the presentation where appropriate. References must be readable and accessible.

---

## 5. Slide Structure and Content

Build approximately 17 slides using the following structure.

You may adjust the order slightly if it improves the narrative, but preserve the important topics.

### Slide 1 — Cover

**ARTIFICIAL INTELLIGENCE IN VIDEO GAMES**

Subtitle:

*How intelligent systems create believable worlds, adaptive enemies, and engaging gameplay.*

Presenter:

**Amirreza Saadi**

Create an impressive, cinematic opening with a strong visual identity.

### Slide 2 — The Big Question

**What Makes a Game Feel Intelligent?**

Introduce questions such as:

- Why do enemies appear to understand our actions?
- How do NPCs decide what to do?
- How do games create enormous worlds?
- How can a game react to a player's behavior?

Use interesting visual examples to establish curiosity.

### Slide 3 — What Is Game AI?

Explain the concept of Artificial Intelligence in video games.

Introduce:

- Agents
- NPCs
- Environment
- Perception
- Decision-making
- Actions

Include a clear diagram showing how an agent perceives its environment, makes decisions, and performs actions.

### Slide 4 — A Brief History of Game AI

Create a visual timeline showing the evolution of game AI.

Cover:

- Early rule-based behavior
- Classic arcade games
- More complex NPC systems
- Tactical and strategic AI
- Procedural generation
- Machine learning and modern experimentation
- Generative AI in game development

Use historically accurate examples.

### Slide 5 — The Game AI Toolbox

Introduce the main techniques used in game AI.

Group them visually:

**Behavior**
- Finite State Machines
- Behavior Trees

**Navigation**
- Pathfinding
- A*
- Navigation Meshes

**Decision-making**
- Decision Trees
- Utility AI
- Goal-Oriented Action Planning

**Learning**
- Machine Learning
- Reinforcement Learning

**Generation**
- Procedural Content Generation

Show how these techniques serve different purposes.

### Slide 6 — Finite State Machines

Explain FSMs using a visual example.

Example states:

- Idle
- Patrol
- Alert
- Chase
- Attack

Show the transitions between states.

Use an animated diagram where possible.

Explain why FSMs are useful and where they become difficult to maintain.

Use a game example such as Pac-Man's ghost behavior, but verify the actual implementation before making technical claims.

### Slide 7 — Behavior Trees

Explain how Behavior Trees organize complex NPC behavior.

Introduce:

- Selector
- Sequence
- Condition
- Action

Create a clear visual tree diagram.

Compare Behavior Trees with Finite State Machines.

Explain when developers might prefer one over the other.

### Slide 8 — Pathfinding and Navigation

Explain how NPCs navigate game environments.

Cover:

- Dijkstra's algorithm
- A* algorithm
- Heuristics
- Navigation Meshes

Include the A* evaluation formula:

`f(n) = g(n) + h(n)`

Explain each component clearly.

Create an interactive grid demonstration where the audience can observe an algorithm finding a path around obstacles.

### Slide 9 — Decision-Making Systems

Explain how an NPC selects its next action.

Introduce:

- Rule-based systems
- Decision Trees
- Utility AI
- Goal-Oriented Action Planning (GOAP)

Use an example where an enemy considers whether to:

- Attack
- Take cover
- Retreat
- Search
- Call for help

Show how different approaches produce different decisions.

### Slide 10 — Procedural Content Generation

Explain how games create content through algorithms.

Examples:

- Terrain
- Maps
- Levels
- Dungeons
- Environments
- Items

Use examples from games such as Minecraft and No Man's Sky.

Verify the technical claims and avoid suggesting that all procedural generation is AI.

Include impressive images of generated game environments.

### Slide 11 — Machine Learning in Games

Introduce machine learning and its relationship with game AI.

Cover:

- Supervised Learning
- Neural Networks
- Reinforcement Learning

Explain the reinforcement learning process:

- Agent
- Environment
- State
- Action
- Reward
- Policy

Include a simple diagram.

Make it clear that machine learning is only one part of game AI, not the entire field.

### Slide 12 — Real-World Game Case Studies

Create a visually rich case-study slide or a small sequence of case-study sections.

Include:

**Pac-Man**
- Classic enemy behavior
- Ghost movement and targeting concepts

**F.E.A.R.**
- Tactical enemy behavior
- Coordination and decision-making

**Left 4 Dead**
- AI Director
- Dynamic pacing and encounter management

**Alien: Isolation**
- Enemy behavior and player tension
- Explain its AI design carefully and accurately

**The Sims**
- Autonomous character behavior
- Needs and decision-making

Use real images from the respective games.

Verify the technical details of every example. Do not repeat popular myths or oversimplified explanations as facts.

### Slide 13 — How Everything Works Together

Show how different AI systems can cooperate inside a game.

Create an architecture diagram:

1. Environment
2. Perception
3. Goal and decision-making
4. Behavior controller
5. Pathfinding
6. Action execution
7. Feedback

Explain that a single NPC may combine several techniques rather than relying on one algorithm.

### Slide 14 — Challenges and Limitations

Discuss:

- Performance constraints
- Computational cost
- Predictability
- Fairness
- Difficulty balancing
- Debugging complex behavior
- Emergent behavior
- Player expectations

Include the central idea:

**The smartest AI is not necessarily the most enjoyable AI.**

Explain why game AI must serve gameplay and player experience.

### Slide 15 — The Future of Game AI

Discuss:

- Generative AI
- Dynamic dialogue
- More adaptive gameplay
- Learning-based agents
- More believable NPC interactions
- AI-assisted game development
- Simulated and evolving game worlds

Clearly distinguish:

- Technologies already used in released games
- Experimental research
- Future possibilities

Avoid presenting speculative technology as an established reality.

### Slide 16 — Key Takeaways and References

Summarize the main lessons:

- Game AI is broader than machine learning.
- Traditional algorithms remain essential.
- Different techniques solve different problems.
- Good game AI improves the player's experience.
- The future will likely combine traditional systems with learning-based and generative approaches.

Include a readable selection of the most important references.

### Slide 17 — Thank You

**THANK YOU**

**Questions?**

End with a memorable visual that matches the opening slide.

---

## 6. Visual Identity and Design Direction

Visual quality is one of the most important requirements.

Do not create a generic PowerPoint-like website with repeated dark rectangles and bullet points.

The website should feel like a combination of:

- A premium AAA gaming promotional website
- A modern technical conference presentation
- A cinematic editorial design
- An interactive educational experience

### General aesthetic

Use:

- Deep charcoal, black, and dark navy backgrounds
- Electric blue, cyan, and violet accents
- Restrained gradients
- Subtle lighting and depth
- Strong typography
- Large visual compositions
- Carefully designed technical diagrams
- High-quality game imagery

Avoid:

- Excessive neon
- Generic AI stock imagery
- Unnecessary decorative elements
- Repetitive slide templates
- Huge blocks of text
- Unnecessary rounded cards everywhere
- Visual clutter
- Low-quality or unrelated images

### Each slide should have its own visual identity

Maintain a consistent design system, but allow individual slides to use layouts that fit their subjects.

Examples:

- Pac-Man: arcade maze, retro details, ghost-inspired colors.
- F.E.A.R.: dark tactical atmosphere and cinematic military imagery.
- Alien: Isolation: industrial science-fiction design and atmospheric lighting.
- Pathfinding: grid-based technical visualizations.
- Machine learning: scientific diagrams and network visualizations.
- Procedural generation: expansive generated environments.
- History: visual timeline with appropriate historical references.

Do not force every slide into the same layout.

### Typography

Use professional typography such as:

- Inter
- Manrope
- Space Grotesk

You may choose other fonts if they better support the visual identity.

Use a clear hierarchy between titles, subtitles, body text, technical labels, and references.

---

## 7. Mandatory Image Research

Real visual material is essential.

Search for and use relevant images from the actual games and technologies discussed.

Examples:

- Pac-Man gameplay and ghost characters
- F.E.A.R. gameplay
- Left 4 Dead gameplay and AI Director examples
- Alien: Isolation gameplay
- Minecraft generated worlds
- No Man's Sky environments
- Pathfinding visualizations
- Machine learning and reinforcement learning diagrams

### Image requirements

- Prefer official game websites, developer publications, press kits, and reputable sources.
- Use relevant, high-resolution images.
- Avoid watermarked images.
- Avoid unrelated stock images.
- Avoid duplicate images.
- Do not use an image merely because it looks attractive; it must support the slide's content.
- Prefer downloading permitted assets locally rather than relying on unreliable external hotlinks.
- Respect licensing and usage restrictions.

Create an `ASSETS.md` file documenting:

- Asset filename
- Original URL
- Source
- Creator, if available
- License or usage information, if available
- Slide where the asset is used

If a suitable image cannot be found, use a custom diagram or visualization instead of an unrelated image.

---

## 8. Presentation Architecture

Use a lightweight, reusable presentation controller rather than building a complicated presentation framework.

The controller should handle shared functionality:

- Current slide state
- Next and previous navigation
- Keyboard shortcuts
- Fullscreen
- Slide transitions
- Progress indicator
- Optional slide overview
- Presenter notes

Each slide should be an independent React component with complete freedom over its layout, visuals, and content.

Avoid unnecessary abstractions, complicated state management, and overengineering.

The objective is to make the presentation easy to develop, maintain, and modify without sacrificing visual quality or functionality.

Prioritize the quality of the slides and educational content over the complexity of the underlying architecture.

### Suggested project structure

```text
src/
├── components/
│   ├── PresentationController.tsx
│   ├── Navigation.tsx
│   ├── ProgressBar.tsx
│   ├── SlideOverview.tsx
│   └── SpeakerNotes.tsx
├── slides/
│   ├── Slide01Cover.tsx
│   ├── Slide02BigQuestion.tsx
│   ├── Slide03WhatIsGameAI.tsx
│   └── ...
├── demos/
│   ├── AStarDemo.tsx
│   ├── FSMDemo.tsx
│   └── ReinforcementLearningDemo.tsx
├── assets/
├── styles/
│   ├── global.css
│   └── presentation.css
├── App.tsx
└── main.tsx

public/
```

This is a suggested structure, not a rigid requirement. Adapt it when doing so makes the implementation simpler.

---

## 9. Interactive Demonstrations

The presentation must include at least three meaningful interactive demonstrations.

They must be functional, not decorative mockups.

### Demo 1 — A* Pathfinding

Create an interactive grid.

Features:

- Start point
- Destination point
- Obstacles
- Start simulation
- Reset
- Adjustable simulation speed
- Visualization of explored nodes
- Visualization of the final path

Implement the actual A* algorithm.

Explain:

- Open set
- Closed set
- `g(n)`
- `h(n)`
- `f(n)`

The audience should be able to understand how the algorithm searches for a path.

### Demo 2 — Finite State Machine

Create an interactive NPC state simulation.

Possible states:

- Idle
- Patrol
- Alert
- Chase
- Attack

Provide triggers such as:

- Player detected
- Player lost
- Player in attack range
- Low health

Show:

- Current state
- State transitions
- Triggered events
- A visual representation of the NPC's behavior

Implement actual transition logic.

### Demo 3 — Reinforcement Learning

Create a simple grid-world learning demonstration.

The agent should learn to reach a target using actual tabular Q-learning.

Include:

- Start
- Pause
- Reset
- Simulation speed
- Episode counter
- Reward information
- Current agent position
- Learned policy, where practical

Explain:

- Agent
- Environment
- State
- Action
- Reward
- Exploration versus exploitation

Clearly label this as an educational simulation, not a production game AI system.

All demonstrations must work locally without external APIs.

---

## 10. Speaker Notes and Instructor Preparation

Include optional speaker notes for every slide.

The notes should provide:

- A natural explanation of the slide
- Important technical details
- Additional examples
- Potential questions an instructor might ask
- Useful clarification for difficult concepts

Notes should be hidden by default and accessible through a simple presenter interface.

Create an `INSTRUCTOR_QA.md` file with approximately 14 useful questions and answers.

Include questions such as:

1. What is the difference between FSMs and Behavior Trees?
2. What is a heuristic in A*?
3. How does A* differ from Dijkstra's algorithm?
4. What is Utility AI?
5. What is GOAP?
6. What is the difference between supervised and reinforcement learning?
7. What is a reward function?
8. Does procedural generation always require AI?
9. Why do games still use traditional AI algorithms?
10. What does the AI Director in Left 4 Dead do?
11. Can an NPC combine an FSM and pathfinding?
12. Why is the strongest possible enemy AI not necessarily desirable?
13. What are the limitations of machine learning in games?
14. How can developers debug complex AI behavior?

Answers should be accurate, understandable, and suitable for an oral university examination.

---

## 11. Presentation Features

Implement the following where practical:

- Next and previous slide navigation
- Keyboard navigation
- Fullscreen mode
- Progress indicator
- Slide number
- Slide overview
- Smooth but restrained transitions
- Optional speaker notes
- Responsive layout
- Print-friendly styling

### Keyboard shortcuts

At minimum:

- Right Arrow: Next slide
- Left Arrow: Previous slide
- Space: Next slide
- F: Toggle fullscreen
- Escape: Exit fullscreen or close an overlay

Avoid interfering with keyboard input when the user is interacting with a demo control.

### PDF export

Provide a print-friendly presentation layout.

Users should be able to use the browser's **Print → Save as PDF** functionality.

Ensure:

- Each slide prints as a separate page.
- Backgrounds are preserved where possible.
- Text remains readable.
- Interactive controls do not obstruct printed content.
- Speaker notes can be excluded from the exported slides.

Do not build a complicated PDF generation system unless there is a clear reason.

---

## 12. Performance and Reliability

The presentation must:

- Load quickly.
- Run smoothly.
- Work without a backend.
- Avoid unnecessary external dependencies.
- Use locally stored assets where practical.
- Avoid console errors.
- Handle navigation reliably.
- Work on common desktop browsers.
- Adapt reasonably to smaller screens.

Lazy-load large images if appropriate.

Do not sacrifice visual quality just to minimize the project size.

---

## 13. Documentation and Deliverables

The completed project must include:

### `AGENT.md`

These instructions.

### `README.md`

Explain:

- Project overview
- Requirements
- Installation
- Running locally
- Production build
- Presentation controls
- How to use interactive demonstrations

### `RESEARCH.md`

Academic and technical sources used in the presentation.

### `ASSETS.md`

Image sources and asset information.

### `INSTRUCTOR_QA.md`

Potential instructor questions and answers.

### Source code

Deliver the complete working React project, not screenshots or a static mockup.

---

## 14. Autonomy and Safety

Work autonomously on ordinary development tasks.

You may:

- Research the subject.
- Search for images.
- Create project files.
- Install ordinary development dependencies.
- Implement components.
- Build diagrams.
- Write documentation.
- Run tests.
- Fix errors.
- Improve the design.

Do not:

- Use paid APIs or services.
- Request or expose credentials.
- Install suspicious or unrelated software.
- Build an unnecessary backend.
- Use unlicensed assets when licensing restrictions prohibit their use.
- Invent citations or technical claims.

If a major technical limitation prevents completion, explain it clearly rather than pretending it works.

---

## 15. Testing Checklist

Before declaring the project complete, verify:

- [ ] All slides exist.
- [ ] All presentation content is in English.
- [ ] The first slide displays **Amirreza Saadi**.
- [ ] Slide navigation works.
- [ ] Keyboard shortcuts work.
- [ ] Fullscreen works.
- [ ] Slide overview works, if implemented.
- [ ] Speaker notes work, if implemented.
- [ ] A* demonstration works.
- [ ] FSM demonstration works.
- [ ] Reinforcement learning demonstration works.
- [ ] Images load correctly.
- [ ] References are accessible.
- [ ] No major layout problems exist.
- [ ] The presentation is usable on different screen sizes.
- [ ] Print layout is usable.
- [ ] `npm run build` succeeds.
- [ ] No critical browser console errors remain.

Do not mark an item as tested unless you actually tested it.

---

## 16. Final Delivery

When finished, provide a concise report containing:

1. What you created.
2. The project directory.
3. Technologies used.
4. Implemented interactive demonstrations.
5. How to run the presentation.
6. Build and testing results.
7. Any remaining limitations.

The final result should look and feel like a professionally designed interactive university presentation, not a basic website containing slides.

**The most important priorities are academic accuracy, exceptional visual quality, meaningful interactivity, and a smooth presentation experience.**