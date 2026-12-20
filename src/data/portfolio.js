export const PROFILE = {
  name: 'Priyanshi Rai',
  displayFirst: 'PRIYANSHI',
  displayLast: 'RAI',
  status: 'Available for Full-Stack & AI Internships',
  role: 'Full-Stack & Applied AI Developer',
  eyebrow: '// B.Tech CSE · OIST Bhopal · Expected 2029',
  subHeadlinePrefix:
    'B.Tech Computer Science & Engineering student at Oriental Institute of Science and Technology (OIST), Bhopal (Expected 2029) — ',
  subHeadlineAccent: 'building real-world systems',
  subHeadlineSuffix:
    ', scalable MERN applications, real-time AI/ML pipelines, and open-source developer tools.',
  focusPillars: ['Web Dev', 'AI/ML', 'Web3/Blockchain', 'Research'],
  rotatingRoles: [
    'Real-Time AI & RAG Pipelines',
    'MERN Stack Architecture',
    'National Hackathon Winner',
    'Open-Source & Community Lead',
  ],
  resumeUrl: '/resume.pdf',
  email: 'priyanshirai231@gmail.com',
  phone: '+91 9754917643',
  phoneHref: 'tel:+919754917643',
  location: 'Bhopal, MP, India',
  github: 'https://github.com/priyanshirai231-spec',
  linkedin: 'https://www.linkedin.com/in/priyanshi-rai-407596360/',
  dossier: [
    { label: 'University', value: 'Oriental Institute of Science and Technology, Bhopal' },
    { label: 'Degree', value: 'B.Tech — Computer Science & Engineering (2029)' },
    { label: 'Focus', value: 'Web Dev · AI/ML · Web3/Blockchain · Research' },
    { label: 'Core Stack', value: 'React, Node.js, Express, MongoDB, Python, RAG' },
    { label: 'Communities', value: "GSSoC '26 · GDG on Campus · IEEE · ACM" },
    { label: 'Location', value: 'Bhopal, MP, India' },
    { label: 'Email', value: 'priyanshirai231@gmail.com', copyable: true },
  ],
  currentlyBuilding: [
    {
      tag: 'RESEARCH',
      tone: 'indigo',
      title: 'Explainable AI in Cardiology',
      detail: 'Exploring interpretable diagnostic models & feature-attribution workflows for trustworthy clinical insights.',
      status: 'Active',
    },
    {
      tag: 'OPEN SOURCE',
      tone: 'emerald',
      title: 'Winter of Code Social',
      detail: "Shipping PRs, reviewing community codebases, and resolving production issues alongside GSSoC '26.",
      status: 'Shipping',
    },
    {
      tag: 'ALGORITHMS',
      tone: 'amber',
      title: 'OIST ACM DSA Contests',
      detail: 'Authoring algorithmic problem statements, edge-case test suites, and contest editorials for peers.',
      status: 'Ongoing',
    },
  ],
  stats: [
    { value: '1st', label: 'Prize Winner · Yuva 6.0', tone: 'indigo' },
    { value: 'Top 10', label: 'DevFusion 2.0 · IIT Bombay', tone: 'emerald' },
    { value: '04', label: 'Featured Engineering Builds', tone: 'amber' },
    { value: "GSSoC '26", label: 'Open-Source Contributor', tone: 'indigo' },
  ],
}

export const MARQUEE_ITEMS = [
  { text: '🏆 1st Prize — Yuva 6.0', tone: 'amber' },
  { text: '🇮🇳 Top 10 Finalist — IIT Bombay DevFusion 2.0', tone: 'indigo' },
  { text: '⚡ National Finalist — DTU Vihaan 9.0', tone: 'emerald' },
  { text: '🎙️ Co-OD Content & Comm — GDG on Campus OIST', tone: 'amber' },
  { text: "💻 GSSoC '26 & Winter of Code Social", tone: 'indigo' },
]

export const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Wins', href: '#achievements' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const PROJECT_CATEGORIES = ['All', 'Full-Stack', 'AI / ML']

export const PROJECTS = [
  {
    id: 'god-sign-isl',
    index: '01',
    title: 'GOD-Sign ISL',
    subtitle: 'Real-Time Sign Language & Gesture Recognition Platform',
    badge: '1st Prize Winner @ Yuva 6.0',
    theme: 'ai',
    categoryLabel: 'AI / ML · Accessibility',
    categories: ['Full-Stack', 'AI / ML'],
    featured: true,
    problem:
      'Bridging real-time communication barriers in Indian Sign Language with low-latency gesture recognition and accessible interactive learning workflows.',
    description:
      'Engineered a real-time Indian Sign Language detection interface using MediaPipelines for low-latency hand-landmark tracking, paired with responsive React components and Supabase backend authentication for interactive accessibility learning workflows.',
    impact: 'Clinched 1st Place nationally in the Accessibility track at Yuva 6.0.',
    tech: ['React', 'Node.js', 'MediaPipelines', 'Supabase'],
    repoUrl: 'https://github.com/priyanshirai231-spec',
  },
  {
    id: 'custom-document-ai',
    index: '02',
    title: 'Custom Document AI',
    subtitle: 'Document Extraction & RAG Query Pipeline',
    badge: 'Applied AI Pipeline',
    theme: 'ai',
    categoryLabel: 'AI / ML · RAG',
    categories: ['AI / ML'],
    featured: false,
    problem:
      'Extracting accurate, grounded answers from dense multi-page documents without hallucinated context or manual scanning.',
    description:
      'Built an end-to-end document intelligence pipeline utilizing text extraction, vector embeddings, and LLM APIs to query complex multi-page files via structured PDF parsing, chunking, and contextual retrieval endpoints.',
    impact: 'Structured PDF parsing, chunking, and vector-backed contextual retrieval APIs.',
    tech: ['Python', 'Node.js', 'Vector DB', 'REST APIs', 'RAG'],
    repoUrl: 'https://github.com/priyanshirai231-spec',
  },
  {
    id: 'collabrix',
    index: '03',
    title: 'Collabrix',
    subtitle: 'Real-Time Collaborative Developer Workspace',
    badge: 'Top 10 Finalist @ IIT Bombay',
    theme: 'fullstack',
    categoryLabel: 'Full-Stack · Collab',
    categories: ['Full-Stack'],
    featured: false,
    problem:
      'Keeping distributed engineering teams synchronized across tasks, discussions, and live state updates inside a single workspace.',
    description:
      'Built and shipped a collaborative full-stack platform under rapid hackathon constraints, delivering seamless multi-user workflows, real-time state updates, and production-ready architecture.',
    impact: 'Ranked Top 10 out of 1,280+ teams at DevFusion 2.0, IIT Bombay.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    repoUrl: 'https://github.com/priyanshirai231-spec',
  },
  {
    id: 'mern-auth-engine',
    index: '04',
    title: 'Full-Stack Application & Auth Engine',
    subtitle: 'Modular MERN Backend & Role-Based Access Architecture',
    badge: 'Core Architecture',
    theme: 'fullstack',
    categoryLabel: 'Full-Stack · Security',
    categories: ['Full-Stack'],
    featured: false,
    problem:
      'Standardizing secure authentication, role protection, and validated CRUD flows across full-stack MERN applications.',
    description:
      'Architected a modular REST API featuring JWT-based authentication, role-based route protection, MongoDB schema validation, and responsive React UI components for secure CRUD operations.',
    impact: 'Reusable, hardened REST API foundation built for rapid product shipping.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    repoUrl: 'https://github.com/priyanshirai231-spec',
  },
]

export const ACHIEVEMENTS = [
  {
    id: 'yuva-6',
    rank: '01',
    title: '1st Prize Winner',
    event: 'Yuva 6.0',
    scope: 'National Accessibility Track',
    metric: '1st Place',
    metricSub: 'Nationally',
    description:
      'Clinched 1st place nationally in the Accessibility track for building and deploying a real-time full-stack Indian Sign Language solution (GOD-Sign ISL).',
    highlight: 'GOD-Sign ISL',
    featured: true,
    accent: 'indigo',
  },
  {
    id: 'devfusion-2',
    rank: '02',
    title: 'National Finalist (Top 10)',
    event: 'DevFusion 2.0 · IIT Bombay',
    scope: '1,280+ Participating Teams',
    metric: 'Top 10',
    metricSub: 'of 1,280+ Teams',
    description:
      'Ranked in the Top 10 out of 1,280+ teams for rapid end-to-end prototyping and software delivery.',
    highlight: 'Collabrix',
    featured: false,
    accent: 'emerald',
  },
  {
    id: 'vihaan-9',
    rank: '03',
    title: 'National Finalist',
    event: 'Vihaan 9.0 · DTU',
    scope: 'Delhi Technological University',
    metric: 'Finalist',
    metricSub: 'Nationwide Selection',
    description:
      'Selected among nationwide finalist teams at Delhi Technological University for technical architecture and execution.',
    highlight: 'Architecture & Execution',
    featured: false,
    accent: 'amber',
  },
]

export const EXPERIENCES = [
  {
    id: 'gssoc',
    period: '2026',
    role: 'Open-Source Contributor',
    org: "GirlScript Summer of Code (GSSoC '26) & Winter of Code Social",
    category: 'Open Source',
    tone: 'indigo',
    summary:
      'Resolved production issues, reviewed pull requests, and shipped frontend/backend features across open-source repositories via Git/GitHub.',
    points: [
      'Resolved production bugs and edge-case issues across active community-maintained codebases.',
      'Reviewed pull requests and collaborated asynchronously on clean, modular feature delivery.',
      'Shipped frontend and backend improvements using disciplined Git/GitHub workflows.',
    ],
    tags: ['Git', 'GitHub', 'PR Reviews', 'Full-Stack'],
  },
  {
    id: 'gdg-oist',
    period: 'OIST Bhopal',
    role: 'Co-OD, Content & Communication',
    org: 'GDG on Campus OIST',
    category: 'Leadership',
    tone: 'amber',
    summary:
      'Coordinated technical workshops, developer events, and community communications for student engineers at OIST Bhopal.',
    points: [
      'Planned and executed hands-on technical workshops and developer community sessions.',
      'Authored event communications, technical briefings, and outreach campaigns.',
      'Supported student engineers across web, AI/ML, and cloud learning tracks.',
    ],
    tags: ['Developer Community', 'Workshops', 'Technical Comms'],
  },
  {
    id: 'ieee-acm',
    period: 'OIST Bhopal',
    role: 'Active Member & Problem Setter',
    org: 'IEEE Student Branch & OIST ACM Student Chapter',
    category: 'Competitive & Research',
    tone: 'emerald',
    summary:
      'Authored algorithmic DSA contest problems and engaged in technical initiatives and hackathons.',
    points: [
      'Designed original algorithmic and Data Structures & Algorithms (DSA) contest problems.',
      'Actively participated in chapter-led technical initiatives, coding events, and hackathons.',
      'Contributed to peer learning in problem solving and computer science fundamentals.',
    ],
    tags: ['DSA', 'Problem Setting', 'IEEE', 'ACM'],
  },
]

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages',
    code: '01',
    accent: 'indigo',
    skills: [
      'C',
      'C++',
      'Java',
      'Python',
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    code: '02',
    accent: 'emerald',
    skills: ['React.js', 'Tailwind CSS', 'Responsive UI/UX'],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    code: '03',
    accent: 'emerald',
    skills: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'RESTful APIs',
      'MongoDB',
      'PostgreSQL / Supabase',
    ],
  },
  {
    id: 'ai-emerging',
    title: 'AI / Emerging Tech',
    code: '04',
    accent: 'indigo',
    skills: [
      'RAG Pipelines',
      'Vector Embeddings',
      'MediaPipelines',
      'Document AI',
      'Explainable AI (XAI) Research',
      'Web3 / Blockchain Fundamentals',
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    code: '05',
    accent: 'amber',
    skills: ['Git', 'GitHub', 'Postman', 'Linux', 'VS Code', 'Vercel', 'Render'],
  },
]

export const BEYOND_CODE = [
  {
    id: 'stage',
    emoji: '🎙️',
    label: 'Communication',
    title: 'Stage Anchoring & Debating',
    serifAccent: 'clear voice',
    description:
      'Comfortable commanding a room — anchoring campus tech events, structuring sharp arguments in debates, and translating dense ideas clearly.',
    tone: 'amber',
  },
  {
    id: 'quiz',
    emoji: '🧠',
    label: 'Curiosity',
    title: 'Competitive GK Quizzing',
    serifAccent: 'fast recall',
    description:
      'Thriving on curiosity across technology, current affairs, and trivia — spotting patterns fast under buzzer-round pressure.',
    tone: 'indigo',
  },
  {
    id: 'problem-setting',
    emoji: '🧩',
    label: 'Mentorship',
    title: 'Open-Source Problem Setting',
    serifAccent: 'sharp craft',
    description:
      'Authoring algorithmic DSA contest challenges for ACM/IEEE chapters and collaborating openly with developers across repositories.',
    tone: 'emerald',
  },
]
