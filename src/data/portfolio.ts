export const FOOD_LEGENDS_GAME_URL =
  'https://w.run/boldgecko802/junk-food-world';
export const FOOD_LEGENDS_REPO_URL =
  'https://github.com/Kingpeerless/food-legends';
export const SENTRA_REPO_URL =
  'https://github.com/Kingpeerless/SENTRA';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  tagline?: string;
  shortDescription: string;
  overview: string;
  conceptOrProblem: string;
  role: string;
  process: string[];
  technologies: string[];
  status: string;
  statusNote: string;
  image: string;
  imageAlt: string;
  visualCaption: string;
  videoPostUrl?: string;
  videoTweetId?: string;
  accentHue: string;
  highlights: string[];
  links: {
    label: string;
    url?: string;
    kind?: 'play' | 'source' | 'external';
    note?: string;
  }[];
}

export interface CreativeLabItem {
  id: string;
  title: string;
  category:
    | 'AI Filmmaking'
    | 'Character Design'
    | 'Visual Storytelling'
    | 'AI Video & Experiments';
  mediumLabel: string;
  assetKind: string;
  status: string;
  description: string;
  creativeFocus: string[];
  image: string;
  imageAlt: string;
  relatedProjectId?: string;
}

export interface SkillCluster {
  id: string;
  index: string;
  title: string;
  summary: string;
  skills: string[];
  linkedTools: string[];
}

export interface ExploredTool {
  name: string;
  role: string;
}

export interface TimelineEntry {
  id: string;
  kind:
    | 'Training'
    | 'Practice'
    | 'Independent Build'
    | 'Contest Submission'
    | 'Participation';
  title: string;
  description: string;
  focus: string;
}

export const SITE_CONFIG = {
  name: 'Stephen Ogbaretin',
  handle: 'Stephencreates',
  positioning: 'AI Builder | Creative Technologist | Digital Creator',
  tagline: 'Turning ideas into intelligent products and creative experiences.',
  location: 'Nigeria',
  availability: {
    label: 'Available for select collaborations & remote opportunities',
    detail:
      'Open to frontend engineering, interactive AI prototyping, creative direction, and human-in-the-loop evaluation projects.',
  },
  email: 'hello@stephencreates.dev',
  emailPlaceholderNote:
    'Placeholder email — replace with your preferred inbox in src/data/portfolio.ts before publishing.',
  xUrl: 'https://x.com/Stephencreates0',
  xHandle: '@Stephencreates0',
  githubUrl: 'https://github.com/Kingpeerless',
  githubPlaceholderNote:
    'Verified GitHub repositories linked for Food Legends and SENTRA.',
};

export const FOCUS_AREAS = [
  {
    index: '01',
    title: 'Build',
    subtitle: 'Software, interactive products & AI systems',
    description:
      'Designing and engineering React applications, arcade mechanics, and bounded AI workflow interfaces that feel responsive and deliberate.',
  },
  {
    index: '02',
    title: 'Create',
    subtitle: 'AI filmmaking, storytelling & visual worlds',
    description:
      'Developing characters, narrative arcs, tactile visual direction, and atmospheric short film concepts powered by generative media tools.',
  },
  {
    index: '03',
    title: 'Explore',
    subtitle: 'Emerging technologies, prototypes & experiments',
    description:
      'Testing new models, agent governance patterns, and human-in-the-loop workflows to understand what emerging tools make possible in practice.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'food-legends',
    index: '01',
    name: 'FOOD LEGENDS',
    category: 'Game Development / Interactive Entertainment',
    shortDescription:
      'A cartoon-style arcade shooter built around an imaginative world of food-themed heroes, enemies, bosses and progression.',
    overview:
      'FOOD LEGENDS is a fast-paced, side-scrolling cartoon arcade shooter where burger and pizza heroes face waves of animated food-themed enemies and bosses across structured campaign stages and endless survival arenas.',
    conceptOrProblem:
      'Most browser-based mini-games feel throwaway and disconnected. The goal was to build a snappy, expressive arcade world inside a modern React + PixiJS web stack with rewarding progression loops (Food Coins, an in-game shop, and RUN.world leaderboard exploration).',
    role: 'Creator & Frontend / Game Developer — responsible for game concepting, React + PixiJS arcade engine integration, UI shop & progression flow, and RUN.world leaderboard work.',
    process: [
      'Structured a lightweight Vite + React application shell hosting a dedicated PixiJS 2D rendering loop for smooth side-scrolling action.',
      'Designed distinct hero silhouettes (burger and pizza defenders), enemy wave behaviors, campaign encounters, and survival pacing.',
      'Built an in-game Food Coins economy and upgrade shop alongside ongoing RUN.world leaderboard integration experiments.',
    ],
    technologies: ['React', 'PixiJS', 'Vite', 'TypeScript', 'RUN.world Integration'],
    status: 'Evolving playable project',
    statusNote:
      'Playable live on RUN.world with active source code on GitHub. Campaign, survival, and leaderboard systems continue to evolve; blockchain wallet integration is not claimed as complete.',
    image: '/src/assets/images/project_food_legends_1797418223524.jpg',
    imageAlt:
      'Stylized cartoon arcade concept artwork for Food Legends featuring burger and pizza heroes',
    visualCaption:
      'Concept illustration representing Food Legends arcade world & character energy',
    accentHue: '#FFB84D',
    highlights: [
      'Side-scrolling arcade gameplay rendered with PixiJS inside React + Vite',
      'Campaign and survival modes with boss encounters and enemy waves',
      'Food Coins currency and in-game upgrade shop loop',
      'RUN.world deployment and ongoing leaderboard integration work',
    ],
    links: [
      {
        label: 'PLAY GAME',
        url: FOOD_LEGENDS_GAME_URL,
        kind: 'play',
      },
      {
        label: 'VIEW SOURCE CODE',
        url: FOOD_LEGENDS_REPO_URL,
        kind: 'source',
      },
    ],
  },
  {
    id: 'sentra',
    index: '02',
    name: 'SENTRA',
    category: 'AI Security / Software Engineering',
    tagline: 'AI can act. SENTRA keeps it accountable.',
    shortDescription:
      'SENTRA explores how AI agents can operate within clear boundaries through deterministic decisions, transaction controls and human oversight.',
    overview:
      'SENTRA is an AI governance and agent-control environment designed around explicit safety boundaries—giving teams visibility into registered agents, policy verdicts, and human-in-the-loop escalation before high-impact actions occur.',
    conceptOrProblem:
      'As AI agents gain tool-calling autonomy, relying solely on probabilistic model behavior is unsafe for sensitive workflows. SENTRA explores how deterministic policy gates and structured human approval can constrain agent actions predictably.',
    role: 'System Designer & Prototype Engineer — architecting the Agent Registry, Transaction Firewall logic, Human Approval Center, Threat Lab workspace, and control-room UX.',
    process: [
      'Defined a clear tri-state deterministic decision model—ALLOW, WARN, and BLOCK—to evaluate simulated agent proposals against explicit rules.',
      'Designed four interconnected operational surfaces: Agent Registry, Transaction Firewall, Human Approval Center, and Threat Lab.',
      'Prototyped policy trace views so reviewers can inspect why an action was permitted, flagged for human sign-off, or blocked outright.',
    ],
    technologies: [
      'TypeScript',
      'React',
      'Deterministic Policy Engine',
      'ALLOW / WARN / BLOCK Framework',
      'Human-in-the-Loop UX',
    ],
    status: 'Prototype / ongoing development',
    statusNote:
      'Architectural prototype simulating deterministic agent governance and approval workflows. It does not sign or execute real financial transactions.',
    image: '/src/assets/images/project_sentra_security_1797418221244.jpg',
    imageAlt:
      'Minimalist dark architectural concept graphic depicting SENTRA AI policy decision gates',
    visualCaption:
      'Architectural concept diagram of deterministic ALLOW / WARN / BLOCK policy routing',
    accentHue: '#C5FF4A',
    highlights: [
      'Agent Registry tracking autonomous actors and permitted capability scopes',
      'Transaction Firewall applying deterministic ALLOW, WARN, and BLOCK decisions',
      'Human Approval Center for reviewing flagged actions before simulated execution',
      'Threat Lab for testing boundary cases and adversarial prompt scenarios',
    ],
    links: [
      {
        label: 'VIEW SOURCE CODE',
        url: SENTRA_REPO_URL,
        kind: 'source',
      },
    ],
  },
  {
    id: 'the-last-speaker',
    index: '03',
    name: 'THE LAST SPEAKER',
    category: 'AI Filmmaking / Cinematic Storytelling',
    shortDescription:
      'A supernatural prestige-thriller concept about Mara, a linguist who returns to record the last speaker of a dying language, only to discover that the language has been waiting for her.',
    overview:
      'The Last Speaker is an atmospheric supernatural thriller concept centered on Mara, a field linguist who steps back into a quiet interview archive to preserve a vanishing tongue—only to realize the language itself holds an uncanny memory.',
    conceptOrProblem:
      'Exploring whether generative AI imagery and cinema tools can sustain subtle psychological tension, consistent character presence, and restrained prestige-thriller atmosphere rather than loud spectacle.',
    role: 'Writer, Director & Visual Concept Creator — crafting the narrative premise, character portrait direction for Mara, interview-room staging, and supernatural acoustic motifs.',
    process: [
      'Developed the story arc and character study for Mara grounded in endangered-language fieldwork and analog tape archives.',
      'Directed AI-generated visual references focused on chiaroscuro tungsten shadows, intimate portrait framing, and quiet dread.',
      'Unified lighting, props (reel-to-reel recorder, handwritten notes), and supernatural visual motifs into a cohesive contest submission.',
    ],
    technologies: [
      'AI Image Generation',
      'AI Video Exploration',
      'Narrative Direction',
      'Character & Portrait Styling',
    ],
    status: 'AI film contest submission',
    statusNote:
      'Submitted as an AI film contest entry. Visuals displayed here are concept frames representing the visual direction of the story.',
    image: '/src/assets/images/project_last_speaker_1797418221680.jpg',
    imageAlt:
      'Moody cinematic concept frame of a linguist inside an atmospheric dimly lit interview room',
    visualCaption:
      'Official X film preview & visual direction frame — Mara in the acoustic interview archive',
    videoPostUrl: 'https://x.com/Stephencreates0/status/2131480686016020746',
    videoTweetId: '2131480686016020746',
    accentHue: '#E6B87D',
    highlights: [
      'Supernatural prestige-thriller narrative anchored in linguistic preservation',
      'Dark interview-room chiaroscuro lighting with warm practical tungsten accents',
      'Portrait consistency and subtle supernatural acoustic tape motifs',
      'Prepared and submitted for an AI filmmaking competition',
    ],
    links: [
      {
        label: 'Original X Post',
        url: 'https://x.com/Stephencreates0/status/2131480686016020746',
        kind: 'external',
      },
    ],
  },
  {
    id: 'pto-december-24',
    index: '04',
    name: 'PTO — DECEMBER 24TH',
    category: 'AI Animation / Creative Production',
    shortDescription:
      'A stylized 3D animated Christmas story about Nick-2, a small delivery robot whose unexpected actions bring a little humanity to a chaotic North Pole.',
    overview:
      'PTO — December 24th follows Nick-2, a compact handmade-looking delivery unit inside an overwhelmed holiday sorting workshop, whose small unexpected act of care reminds everyone what the season is actually for.',
    conceptOrProblem:
      'Many AI-animated shorts feel sterile or plasticky. The creative challenge was designing a warm, tactile, handcrafted 3D world rich in felt, painted wood, brushed copper-brass, and cozy lantern lighting.',
    role: 'Story Creator & Look-Development Director — designing Nick-2, establishing storybook set architecture, lighting mood, and AI animation direction.',
    process: [
      'Sketched Nick-2’s silhouette and expressive optical-eye cues so the robot communicates emotion without needing heavy dialogue.',
      'Iterated on tactile material prompts—weathered wood, stitched felt, copper-gold hardware, and crimson holiday ribbon accents.',
      'Composed warm lantern-lit North Pole sorting room frames balancing bustling scale with intimate storybook warmth.',
    ],
    technologies: [
      'AI Animation Workflows',
      'Character Look-Development',
      'Storyboarding',
      'Tactile Lighting Direction',
    ],
    status: 'Creative project / development',
    statusNote:
      'In active creative development. Artwork represents look-development and texture studies rather than final rendered film footage.',
    image: '/src/assets/images/project_pto_nick2_1797418223333.jpg',
    imageAlt:
      'Storybook 3D concept art of small delivery robot Nick-2 holding a gift inside a warm workshop',
    visualCaption:
      'Official X animation preview & look-development study — tactile felt, copper-brass, and warm workshop lighting for Nick-2',
    videoPostUrl: 'https://x.com/Stephencreates0/status/2132926143410122941',
    videoTweetId: '2132926143410122941',
    accentHue: '#D9822B',
    highlights: [
      'Handcrafted tactile material direction (felt, brushed copper-gold, painted timber)',
      'Expressive non-verbal character design centered on Nick-2',
      'Warm lantern interior glow contrasted against snowy twilight windows',
      'Storybook framing blending seasonal humor and quiet empathy',
    ],
    links: [
      {
        label: 'Original X Post',
        url: 'https://x.com/Stephencreates0/status/2132926143410122941',
        kind: 'external',
      },
    ],
  },
  {
    id: 'bb-boy',
    index: '05',
    name: 'BB.BOY — THE PRICE OF EVERYTHING',
    category: 'AI Filmmaking / Visual Storytelling',
    shortDescription:
      'An emotional story exploring wealth, friendship and the things money cannot buy.',
    overview:
      'BB.BOY — The Price of Everything is an emotionally driven visual story examining how ambition, inequality, and material status test genuine human friendship—asking what remains valuable when everything else can be bought.',
    conceptOrProblem:
      'Communicating emotional tension visually through environmental contrast rather than exposition—juxtaposing humble, rain-slicked neighborhood intimacy against the cold, glittering scale of distant luxury.',
    role: 'Creator & Visual Storyteller — leading narrative concept, stylized character design, color contrast direction, and AI-assisted video experiments.',
    process: [
      'Built a dual-palette visual language pitting warm street-level amber against towering cool steel-blue skylines.',
      'Developed stylized character framing focused on posture, solitude, and emotional expression.',
      'Tested AI-assisted video generation tools for shot continuity and dramatic pacing.',
    ],
    technologies: [
      'AI Video Production',
      'Visual Storytelling',
      'Character Styling',
      'Editorial Pacing',
    ],
    status: 'Creative project / development',
    statusNote:
      'In creative development. Concept frames illustrate tonal contrast and composition studies.',
    image: '/src/assets/images/project_bb_boy_1797418222975.jpg',
    imageAlt:
      'Painterly concept illustration contrasting a quiet rain-slicked street with a glittering distant skyline',
    visualCaption:
      'Tonal contrast concept — neighborhood intimacy versus distant luxury towers',
    accentHue: '#8DB8FF',
    highlights: [
      'Stark visual dichotomy between humble neighborhood streets and luxury towers',
      'Stylized character design grounded in expressive posture and silence',
      'AI-assisted video production exploring emotional shot transitions',
    ],
    links: [
      {
        label: 'Follow Production Notes on X',
        url: 'https://x.com/Stephencreates0',
        kind: 'external',
      },
    ],
  },
];

export const CREATIVE_LAB_ITEMS: CreativeLabItem[] = [
  {
    id: 'lab-last-speaker',
    title: 'The Last Speaker — Archive Atmosphere',
    category: 'AI Filmmaking',
    mediumLabel: 'AI Filmmaking · Visual Storytelling',
    assetKind: 'Visual Concept Frame (Not Final Footage)',
    status: 'AI film contest submission',
    description:
      'Mood and lighting exploration for Mara’s interview room: warm practical tungsten balanced against deep archive shadows and acoustic tape motifs.',
    creativeFocus: [
      'Character framing',
      'Supernatural thriller pacing',
      'Lighting continuity',
    ],
    image: '/src/assets/images/project_last_speaker_1797418221680.jpg',
    imageAlt:
      'Concept still for The Last Speaker showing Mara at an analog tape recorder',
    relatedProjectId: 'the-last-speaker',
  },
  {
    id: 'lab-pto-nick2',
    title: 'PTO — Nick-2 Tactile Material Study',
    category: 'Character Design',
    mediumLabel: 'Character Design · AI Animation',
    assetKind: 'Character Look-Dev Study',
    status: 'Creative project / development',
    description:
      'Testing handmade miniature textures—felt fabric, worn brass joints, and glowing optical eyes—to give a small delivery robot unmistakable warmth.',
    creativeFocus: [
      'Tactile surface prompts',
      'Expressive eye design',
      'Storybook staging',
    ],
    image: '/src/assets/images/project_pto_nick2_1797418223333.jpg',
    imageAlt: 'Character look-development study of delivery robot Nick-2',
    relatedProjectId: 'pto-december-24',
  },
  {
    id: 'lab-bb-boy',
    title: 'BB.BOY — Contrast & Memory',
    category: 'Visual Storytelling',
    mediumLabel: 'Visual Storytelling · AI Video Production',
    assetKind: 'Editorial Color & Mood Frame',
    status: 'Creative project / development',
    description:
      'Exploring visual contrast between humble, grounded neighborhoods and towering glass skylines to carry emotional weight without heavy dialogue.',
    creativeFocus: [
      'Color temperature contrast',
      'Emotional composition',
      'AI video pacing',
    ],
    image: '/src/assets/images/project_bb_boy_1797418222975.jpg',
    imageAlt: 'Visual storytelling concept frame for BB.BOY at twilight',
    relatedProjectId: 'bb-boy',
  },
  {
    id: 'lab-prism-experiments',
    title: 'Refraction & Signal — Form Studies',
    category: 'AI Video & Experiments',
    mediumLabel: 'Creative Experiments · Creator Campaigns',
    assetKind: 'Abstract Visual Direction Study',
    status: 'Ongoing lab exploration',
    description:
      'Rapid visual experiments testing how architectural geometry, light refraction, and kinetic rhythm can shape short-form creator campaigns and AI video openers.',
    creativeFocus: [
      'AI video tools',
      'Creator campaign aesthetics',
      'Motion rhythm',
    ],
    image: '/src/assets/images/creative_lab_abstract_1797418225085.jpg',
    imageAlt:
      'Abstract basalt monoliths and smoked glass prism with electric lime light beam',
  },
];

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    id: 'software',
    index: '01',
    title: 'Software Development',
    summary:
      'Building responsive web interfaces, interactive canvas experiences, and clean component architectures.',
    skills: [
      'JavaScript',
      'React',
      'Vite',
      'PixiJS',
      'Git & GitHub',
      'Frontend development',
      'Interactive application development',
    ],
    linkedTools: ['VS Code', 'GitHub', 'Claude Code', 'Codex', 'RUN.world'],
  },
  {
    id: 'ai-creative',
    index: '02',
    title: 'AI & Creative Technology',
    summary:
      'Bridging generative models with creative direction to move concepts from rough prompts to cohesive visual stories.',
    skills: [
      'AI-assisted development',
      'AI video generation',
      'Character development',
      'Prompt engineering',
      'Creative direction',
      'AI image generation',
      'Storytelling',
    ],
    linkedTools: ['Google AI Studio', 'ChatGPT', 'AKOOL', 'Topview', 'HappyWan'],
  },
  {
    id: 'data-eval',
    index: '03',
    title: 'Data & Evaluation',
    summary:
      'Applying structured guidelines, human-in-the-loop judgment, and linguistic nuance to assess AI outputs carefully.',
    skills: [
      'Data annotation & labeling',
      'Human-in-the-loop workflows',
      'Guideline-based evaluation',
      'Nigerian English & Pidgin language evaluation interests',
    ],
    linkedTools: ['Google AI Studio', 'ChatGPT'],
  },
  {
    id: 'creator-digital',
    index: '04',
    title: 'Creator & Digital Work',
    summary:
      'Translating technical and narrative ideas into engaging visual formats built for modern digital audiences.',
    skills: [
      'Social media content',
      'Digital storytelling',
      'Creator campaigns',
      'Video production',
      'Content development',
    ],
    linkedTools: ['AKOOL', 'Topview', 'HappyWan', 'ChatGPT'],
  },
];

export const EXPLORED_TOOLS: ExploredTool[] = [
  {name: 'Google AI Studio', role: 'AI prototyping & model exploration'},
  {name: 'ChatGPT', role: 'Ideation, scripting & workflow iteration'},
  {name: 'Claude Code', role: 'AI-assisted software engineering'},
  {name: 'Codex', role: 'Code generation & technical exploration'},
  {name: 'AKOOL', role: 'AI video & creative production'},
  {name: 'Topview', role: 'Creator video & campaign experiments'},
  {name: 'HappyWan', role: 'Generative video motion exploration'},
  {name: 'VS Code', role: 'Primary code editing environment'},
  {name: 'GitHub', role: 'Version control & project collaboration'},
  {name: 'RUN.world', role: 'Interactive game & leaderboard integration'},
];

export const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    id: 'datalens-training',
    kind: 'Training',
    title: 'DataLens Data Annotation & Labeling Training',
    description:
      'Completed structured training focused on high-precision data annotation, labeling consistency, and guideline-based evaluation criteria.',
    focus: 'Data quality & structured labeling standards',
  },
  {
    id: 'hitl-practice',
    kind: 'Practice',
    title: 'Human-in-the-Loop Learning & Development',
    description:
      'Ongoing hands-on exploration of human oversight patterns, AI output review, and evaluation interests spanning Nigerian English and Pidgin nuance.',
    focus: 'Evaluation workflows & accountable AI design',
  },
  {
    id: 'independent-builds',
    kind: 'Independent Build',
    title: 'Independent Software & Game Prototypes',
    description:
      'Designing and iterating on original builds including the Food Legends arcade shooter (React + PixiJS) and the SENTRA AI governance prototype.',
    focus: 'Interactive engineering & product execution',
  },
  {
    id: 'ai-film-submissions',
    kind: 'Contest Submission',
    title: 'AI Filmmaking & Creator Competitions',
    description:
      'Produced and submitted original AI storytelling entries such as The Last Speaker while developing animated concepts including PTO — December 24th and BB.BOY.',
    focus: 'Narrative direction & generative production',
  },
  {
    id: 'hackathons',
    kind: 'Participation',
    title: 'Hackathons & Emerging Technology Participation',
    description:
      'Participating in collaborative build sprints and emerging-tech explorations to test practical ideas under tight timelines and learn alongside fellow builders.',
    focus: 'Rapid prototyping & cross-disciplinary curiosity',
  },
];
