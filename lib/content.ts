import { weightsBody } from './essays/weights'
import { collusionBody } from './essays/collusion'

// Edit copy here. Everything on the site reads from this file.

export const scholarUrl = '' // paste the Google Scholar profile URL once it exists

export const hero = {
  headline: "I'm obsessed with the gap between computation and cognition.",
  intro:
    "Computers can calculate beautifully and still have no idea what they're doing. I build the tools that catch them when they get it wrong, and I'm starting a company around the same question.",
}

export const currently = [
  'Building a stealth startup: governance and safety infrastructure for autonomous agents',
  'Running an agent society (courts, banks, markets) to see how AI agents misbehave',
  'Working out whether AI evaluations can be trusted at all',
  'Writing essays on world models, continuity, and active inference',
]

export type Essay = {
  title: string
  date: string
  slug: string
  category: string
  rank: string
  summary: string
  body?: string[] // full text paragraphs, to be added
}

export const essays: Essay[] = [
  {
    title: "Can an LLM Repair Another Network's Weights in One Shot?",
    date: 'Draft',
    slug: 'llm-weight-editing',
    category: 'Weight editing',
    rank: 'Draft · Not yet published',
    summary: 'A language model read a trained car controller and wrote new weights in one reply. What the results show, and what they do not.',
    body: weightsBody,
  },
  {
    title: 'When AI Agents Collude',
    date: 'July 2026',
    slug: 'when-ai-agents-collude',
    category: 'Multi-agent safety',
    rank: 'Featured · Agentic collusion',
    summary: 'Independent agents converged on the same jobs within seconds of each other, with no messages between them. What that means for safety evaluations, and what we are testing next.',
    body: collusionBody,
  },
  { title: 'The Open-World Gap: Why Closed-Loop AI Fails in Open-World Complexity', date: 'June 2026', slug: 'open-world-gap', category: 'Systems & Alignment Theory', rank: 'Rank 1 · Macro Systems Architecture', summary: 'Why traditional reinforcement learning frameworks experience alignment drift when exposed to the non-linear, unpredictable feedback loops of real-world environments.' },
  { title: 'Dynamic Objective Landscapes: Escaping the Traps of Static Utility Functions', date: 'June 2026', slug: 'dynamic-objective-landscapes', category: 'Systems & Alignment Theory', rank: 'Rank 2 · Advanced Optimization Theory', summary: 'Why optimizing for a fixed target creates exploitative failure modes, and a model where utility maps act as self-correcting vector fields.' },
  { title: 'Radical Agency: Epistemic Horizon Limitations in Open-Loop Infrastructures', date: 'June 2026', slug: 'radical-agency', category: 'Systems & Alignment Theory', rank: 'Rank 3 · Agentic Safety Boundaries', summary: 'The "epistemic horizon": the boundary where an autonomous system’s predictive model breaks down because of unmodeled open-world variables, and how to bound the negative space around it.' },
  { title: 'Ergodic Realities: Why Non-Ergodicity Shatters Steady-State Multi-Agent Models', date: 'June 2026', slug: 'ergodic-realities', category: 'Systems & Alignment Theory', rank: 'Rank 4 · Multi-Agent Game Theory', summary: 'Why the ergodicity assumption in multi-agent models is fragile, and why time averages of path-dependent agents don’t match ensemble expectations.' },
  { title: 'The Gap Between Computation and Cognition: Structural Divergence in Closed-Loop Architecture', date: 'June 2026', slug: 'computation-vs-cognition', category: 'Cognitive Formalisms', rank: 'Rank 5 · Foundational Cognitive Theory', summary: 'Why the chasm between calculation and understanding can’t be closed by scale alone, and why persistent, never-pausing state-space dynamics may be needed instead.' },
  { title: 'The Postulate of Continuity: Overcoming the Inefficiencies of Episodic Optimization', date: 'June 2026', slug: 'why-intelligence-continuous', category: 'Cognitive Formalisms', rank: 'Rank 6 · Continuous Epistemology', summary: 'The inefficiencies and structural limits of ephemeral, session-based interaction, and the requirement for continuous, persistent world-model states.' },
  { title: 'Geometry of Mind: Mapping Self-Models Through State-Space Manifolds', date: 'June 2026', slug: 'geometry-of-mind', category: 'Cognitive Formalisms', rank: 'Rank 7 · Mathematical Metaphysics', summary: 'Internal self-models formalized as predictive state vectors that move continuously across deep Lie group manifolds.' },
  { title: 'World Models: Formalizing Dynamical Representation as Computational Infrastructure', date: 'June 2026', slug: 'world-models-infrastructure', category: 'Computing Infrastructure', rank: 'Rank 8 · Informational Primitives', summary: 'Moving computer science beyond static database archives toward active reality systems that compute over the dynamic possibilities of the physical world.' },
  { title: 'Sub-Symbolic Alignment: Anchoring Safe Computing in the Physical Matrix of Compute', date: 'June 2026', slug: 'sub-symbolic-alignment', category: 'Computing Infrastructure', rank: 'Rank 9 · Hardware Matrix Synthesis', summary: 'Moving alignment guardrails out of software abstraction layers and into custom silicon logic and neuromorphic circuit breakers.' },
  { title: 'The Syntactic Singularity: Information Entropy and Conceptual Decay in Recursive Data Loops', date: 'June 2026', slug: 'syntactic-singularity', category: 'Computing Infrastructure', rank: 'Rank 10 · Information Dynamics', summary: 'The long-term entropy, lossy degradation, and model collapse that follow when architectures are recursively trained on synthetic data.' },
  { title: 'The Phenomenology of Code: Semantic Compression and the Crisis of Machine Intent', date: 'June 2026', slug: 'phenomenology-of-code', category: 'Computing Infrastructure', rank: 'Rank 11 · Semantics & Code Systems', summary: 'How transformers compress high-dimensional language into spatial matrices, and the philosophical crisis that follows from lacking physical grounding loops.' },
]

export type ResearchProject = {
  title: string
  link?: string
  tags: string[]
  points: string[]
  highlight?: string
}

// Source: Navien_Potheri_Resume.pdf
export const research: ResearchProject[] = [
  {
    title: 'Agent Social Protocol',
    link: 'https://github.com/navienpotheri/agent-social',
    tags: ['TypeScript', 'Python', 'Governance'],
    highlight: 'Blocked 90% of out-of-mandate actions with 6% false refusals on blind cases.',
    points: [
      'A simulated society modeled on real institutions: courts, banks, a treasury, a registry and markets.',
      'An open protocol that lets any agent join under a signed identity and a defined set of permissions.',
      'An enforcement gateway that checks every tool call against granted permissions and writes each decision to a signed, hash-chained log.',
      'A containment benchmark: 445 labeled tool calls, two 300-case blind held-out sets, InjecAgent prompt-injection tests, log-tampering tests, and an adaptive attacker.',
    ],
  },
  {
    title: 'Price Levels Are Not Enough',
    tags: ['LLM evals', 'Collusion'],
    highlight: 'A counterfactual test for LLM seller collusion.',
    points: [
      'Pre-registered collusion-detection tests across about 250 market games with GPT, Claude and open-weight sellers.',
      'Price-based and probe-based detectors fail under proper evaluation. A rivals-hidden counterfactual isolates coordinated pricing in one model family.',
    ],
  },
  {
    title: 'Topological detection of model drift',
    link: 'https://github.com/navienpotheri/Topological-detector',
    tags: ['Interpretability', 'Drift'],
    points: [
      'A detector that flags drift and breach from the intrinsic topological geometry of a model’s internal states, before an action is committed.',
      'Part of a paper on reducing AI’s dependence on data in non-verified, non-deterministic domains.',
    ],
  },
  {
    title: 'Gbrain: multimodal dataset and personal knowledge graph',
    link: 'https://github.com/navienpotheri/Gbrain',
    tags: ['Python', 'RAG', 'Multimodal'],
    points: [
      'A multimodal dataset of more than 100,000 artifacts (photos, video, documents, papers) from a personal digital archive.',
      'A five-stage pipeline for classification, OCR, captioning and video keyframe captioning, using a 4-bit quantized Qwen2.5-VL model.',
      'A semantic graph with 384-dimensional embeddings and vector search, used for retrieval-augmented generation.',
    ],
  },
  {
    title: 'Ideogram 4 LoRA fine-tuning study',
    link: 'https://github.com/navienpotheri/ideogram4-lora-study',
    tags: ['LoRA', 'Interpretability'],
    points: [
      'Fine-tuned LoRA adapters on an open-weight text-to-image model using 52,419 image-text pairs.',
      'Analyzed the resulting weight changes as an interpretability study.',
    ],
  },
]

export type Manuscript = { title: string; summary: string }

// Source: Navien_Potheri_Resume.pdf (Manuscripts)
export const manuscripts: Manuscript[] = [
  { title: 'Distributed Active Inference Substrates for Coordinated Multi-Agent Trajectory Alignment', summary: 'An active-inference filter at the routing layer of a multi-agent network, making agent interaction interpretable to human observers.' },
  { title: 'Synthetic Entropy Tracker for Multi-Agent Systems', summary: 'Detects early model collapse in recursively trained systems by measuring Shannon entropy over the singular-value spectrum of the embedding matrix.' },
  { title: 'Non-Ergodic Agent Sandbox', summary: 'Shows in simulation that ensemble-average alignment models fail in environments with path-dependent, irreversible shocks.' },
]

export const hackathons = [
  'AI Collusion Research Sprint (Detection track): can collusion among LLM sellers be detected from market records?',
  'Stripe payments hackathon: a success-fee collections agent for exporters, handling cross-border and usage-based payments.',
  'Scaler x Wispr voice hackathon: a voice tutor combining translation, OCR, recording and automated grading.',
]

export const researchInterests = [
  { title: 'Representation learning under weak and noisy supervision', body: 'Getting stable signal out of imperfect labels and messy, high-dimensional data.' },
  { title: 'Learning under distribution shift', body: 'Keeping models reliable when the world changes under them.' },
  { title: 'Open-world alignment & non-ergodic dynamics', body: 'Where agents drift because of unmodeled variables and path-dependent feedback.' },
  { title: 'Continuous belief-state architectures', body: 'Moving past episodic calculation toward persistent tracking.' },
]

export const books = [
  { title: 'Gödel, Escher, Bach', author: 'Douglas R. Hofstadter', note: 'The strange-loops book. Where this whole obsession started.' },
  { title: 'Behave', author: 'Robert Sapolsky', note: 'Behavior traced from milliseconds before action to evolutionary time.' },
  { title: 'The Beginning of Infinity', author: 'David Deutsch', note: 'Explanation, progress, and open-ended knowledge.' },
  { title: 'The Alignment Problem', author: 'Brian Christian', note: 'Why closed training setups break in the wild.' },
  { title: 'Superintelligence', author: 'Nick Bostrom', note: 'The map of strategic landscapes. Heavy, necessary.' },
  { title: 'Out of Control', author: 'Kevin Kelly', note: 'Why open-world agency has to be grown, not assembled.' },
  { title: 'Skin in the Game', author: 'Nassim Nicholas Taleb', note: 'Path dependency and why optimization without risk rots.' },
  { title: 'Why We Die', author: 'Venki Ramakrishnan', note: 'Biological error-minimization and the limits of finite life.' },
  { title: 'Project Hail Mary', author: 'Andy Weir', note: 'Deduction under extreme constraints. Pure joy.' },
  { title: 'The Vegetarian', author: 'Han Kang', note: 'Institutional non-compliance and the collapse of social norms.' },
]

export type Repo = { name: string; description: string; url: string; tag: string }

export const repos: Repo[] = [
  { name: 'Gbrain', description: 'Cognitive architectures, state-space representations, and system modeling.', url: 'https://github.com/navienpotheri/Gbrain', tag: 'Core Framework' },
  { name: 'multimodal-audio-suite', description: 'Audio processing and feature extraction for cross-modal signal representation.', url: 'https://github.com/navienpotheri/multimodal-audio-suite', tag: 'Audio ML' },
  { name: 'sentence-transformers-gpt', description: 'Sentence embeddings, dense representation extraction, transformer semantic alignment.', url: 'https://github.com/navienpotheri/sentence-transformers-gpt', tag: 'NLP / Embeddings' },
  { name: 'ideogram4-lora-study', description: 'LoRA adapters isolating specific visual and generation constraints.', url: 'https://github.com/navienpotheri/ideogram4-lora-study', tag: 'Generative ML' },
]
