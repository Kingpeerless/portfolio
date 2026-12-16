export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  tagline?: string;
  shortDescription: string;
  fullDescription: string;
  contribution: string;
  technologies: string[];
  status: string;
  statusNote: string;
  image: string;
  imageAlt: string;
  visualCaption: string;
  accentHue: string;
  aspectClass: string;
  highlights: string[];
  links: {
    label: string;
    url?: string;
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
  kind: 'Training' | 'Practice' | 'Independent Build' | 'Contest Submission' | 'Participation';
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
  // Editable availability status shown in Hero & Contact
  availability: {
    label: 'Available for select collaborations & remote opportunities',
    detail:
      'Open to frontend engineering, interactive AI prototyping, creative direction, and human-in-the-loop evaluation projects.',
  },
  // Editable contact placeholders
  email: 'hello@stephencreates.dev',
  emailPlaceholderNote:
    'Placeholder email — replace with your preferred inbox in src/data/portfolio.ts before publishing.',
  xUrl: 'https://x.com/Stephencreates0',
  xHandle: '@Stephencreates0',
  githubUrl: '',
  githubPlaceholderNote:
    'Add your verified GitHub profile URL in src/data/portfolio.ts when ready.',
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
    fullDescription:
      'FOOD LEGENDS combines fast-paced side-scrolling arcade combat with playful culinary world-building. Players choose food-themed heroes—like burger and pizza defenders—and battle waves of whimsical enemies across campaign stages and survival arenas.',
    contribution:
      'Game concepting, frontend and interactive canvas implementation using React, PixiJS, and Vite, progression loop design (Food Coins and in-game shop), and RUN.world leaderboard integration work.',
    technologies: [
      'React',
      'PixiJS',
      'Vite',
      'TypeScript',
      'RUN.world Integration',
      '2D Arcade Physics',
    ],
    status: 'Evolving playable project',
    statusNote:
      'Active playable development build. Progression, arcade modes, and RUN.world leaderboard work are evolving iteratively; blockchain wallet features are not presented as complete.',
    image: '/src/assets/images/project_food_legends_1797418223524.jpg',
    imageAlt:
      'Stylized cartoon arcade concept artwork for Food Legends featuring burger and pizza heroes',
    visualCaption: 'Concept illustration representing Food Legends arcade world & character energy',
    accentHue: '#FFB84D',
    aspectClass: 'lg:col-span-7',
    highlights: [
      'Side-scrolling 2D arcade gameplay rendered with PixiJS inside a React + Vite shell',
      'Campaign progression and endless survival modes with distinct enemy behaviors',
      'In-game economy built around Food Coins and an upgrade shop',
      'Ongoing RUN.world integration and leaderboard experimentation',
    ],
    links: [
      {
        label: 'Playable / Repo Link Slot',
        note: 'Verify and attach your live RUN.world or GitHub URL in src/data/portfolio.ts',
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
    fullDescription:
      'As autonomous software agents gain the ability to call tools and propose actions, teams need explicit guardrails before execution. SENTRA models a structured governance layer where every agent action passes through deterministic rules and human-in-the-loop review.',
    contribution:
      'System architecture exploration, security workflow design, and interface prototyping across the Agent Registry, Transaction Firewall, Human Approval Center, and Threat Lab.',
    technologies: [
      'TypeScript',
      'React',
      'Policy Decision Engine',
      'ALLOW / WARN / BLOCK Framework',
      'Human-in-the-Loop UX',
    ],
    status: 'Prototype / ongoing development',
    statusNote:
      'Architectural prototype focused on policy evaluation and oversight UX. It simulates governance decisions and does not sign or execute real financial transactions.',
    image: '/src/assets/images/project_sentra_security_1797418221244.jpg',
    imageAlt:
      'Minimalist dark architectural concept graphic depicting SENTRA AI policy decision gates',
    visualCaption: 'Architectural concept diagram of deterministic ALLOW / WARN / BLOCK policy routing',
    accentHue: '#C5FF4A',
    aspectClass: 'lg:col-span-5',
    highlights: [
      'Agent Registry to catalogue registered autonomous actors and capability scopes',
      'Transaction Firewall applying deterministic ALLOW, WARN, and BLOCK verdicts',
      'Human Approval Center for reviewing flagged or high-impact proposed actions',
      'Threat Lab workspace for testing edge-case prompt and policy scenarios',
    ],
    links: [
      {
        label: 'Prototype / GitHub Link Slot',
        note: 'Attach verified repository or interactive prototype URL when public',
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
    fullDescription:
      'Set within a quiet, claustrophobic interview archive, The Last Speaker blends linguistic mystery with psychological tension. As Mara sets up analog recording equipment to preserve a vanishing dialect, subtle acoustic anomalies suggest the language carries an agency of its own.',
    contribution:
      'Story concept, narrative scripting, character development for Mara, visual reference generation, and cinematic atmosphere direction.',
    technologies: [
      'AI Image Generation',
      'AI Video Exploration',
      'Narrative Direction',
      'Character Bible Design',
    ],
    status: 'AI film contest submission',
    statusNote:
      'Completed and submitted as an AI film contest entry. Visuals displayed here are concept frames representing the visual direction of the piece.',
    image: '/src/assets/images/project_last_speaker_1797418221680.jpg',
    imageAlt:
      'Moody cinematic concept frame of a linguist inside an atmospheric dimly lit interview room',
    visualCaption: 'Visual direction frame — Mara in the acoustic interview archive',
    accentHue: '#E6B87D',
    aspectClass: 'lg:col-span-4',
    highlights: [
      'Supernatural prestige-thriller premise centered on endangered linguistics',
      'Atmospheric interview-room staging with warm tungsten and shadow contrast',
      'Cohesive character portraiture and recurring supernatural acoustic motifs',
      'Produced with AI-assisted visual references and storyboarding',
    ],
    links: [
      {
        label: 'Follow Updates on X',
        url: 'https://x.com/Stephencreates0',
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
    fullDescription:
      'In a hyper-efficient holiday sorting facility overwhelmed by last-minute logistics, Nick-2—a compact, worn delivery unit—makes a quiet choice that disrupts the schedule in favor of empathy. The project pairs warm storybook charm with tactile, handcrafted material cues.',
    contribution:
      'Story creation, world-building, character styling for Nick-2, lighting direction, and AI animation look-development.',
    technologies: [
      'AI Animation Workflows',
      'Character Look-Dev',
      'Storyboarding',
      'Prompt Direction',
    ],
    status: 'Creative project / development',
    statusNote:
      'Currently in creative development. Artwork represents visual look-development and texture studies rather than final rendered film footage.',
    image: '/src/assets/images/project_pto_nick2_1797418223333.jpg',
    imageAlt:
      'Storybook 3D concept art of small delivery robot Nick-2 holding a gift inside a warm workshop',
    visualCaption: 'Look-development study — tactile felt, brass, and warm workshop lighting for Nick-2',
    accentHue: '#F09D63',
    aspectClass: 'lg:col-span-4',
    highlights: [
      'Tactile handmade texture direction (brushed brass, felt, weathered wood)',
      'Expressive non-verbal character acting centered on Nick-2',
      'Warm cinematic twilight lighting contrasted against snow-dusted sets',
      'Storybook-inspired framing balancing humor and heart',
    ],
    links: [
      {
        label: 'Creative Updates on X',
        url: 'https://x.com/Stephencreates0',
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
    fullDescription:
      'BB.BOY — The Price of Everything contrasts quiet human loyalty with the isolating pull of status and material ambition. Through stark environmental and tonal shifts, the narrative examines what endures when circumstances diverge.',
    contribution:
      'Concept development, stylized character direction, visual contrast design, and AI-assisted video production experiments.',
    technologies: [
      'AI Video Production',
      'Visual Storytelling',
      'Character Styling',
      'Editorial Pacing',
    ],
    status: 'Creative project / development',
    statusNote:
      'In active creative development. Concept imagery illustrates tonal contrast and composition studies.',
    image: '/src/assets/images/project_bb_boy_1797418222975.jpg',
    imageAlt:
      'Painterly concept illustration contrasting a quiet rain-slicked street with a glittering distant skyline',
    visualCaption: 'Tonal contrast concept — neighborhood intimacy versus distant luxury towers',
    accentHue: '#8DB8FF',
    aspectClass: 'lg:col-span-4',
    highlights: [
      'Stylized character design grounded in expressive silhouette and posture',
      'Visual dichotomy between warm street-level memory and cold luxury scale',
      'AI-assisted video workflow testing emotional continuity across shots',
    ],
    links: [
      {
        label: 'Follow Production Notes',
        url: 'https://x.com/Stephencreates0',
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
    creativeFocus: ['Character framing', 'Supernatural thriller pacing', 'Lighting continuity'],
    image: '/src/assets/images/project_last_speaker_1797418221680.jpg',
    imageAlt: 'Concept still for The Last Speaker showing Mara at an analog tape recorder',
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
    creativeFocus: ['Tactile surface prompts', 'Expressive eye design', 'Storybook staging'],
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
    creativeFocus: ['Color temperature contrast', 'Emotional composition', 'AI video pacing'],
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
    creativeFocus: ['AI video tools', 'Creator campaign aesthetics', 'Motion rhythm'],
    image: '/src/assets/images/creative_lab_abstract_1797418225085.jpg',
    imageAlt: 'Abstract basalt monoliths and smoked glass prism with electric lime light beam',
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
