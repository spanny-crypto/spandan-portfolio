export const siteConfig = {
  url: 'https://spandanparakh.netlify.app',
  fullName: 'Spandan Parakh',
  email: 'founder@autonogroup.com',
  photo: '/spandan.jpg',
  ogImage: '/og-image.png',
  profilePdf: '/spandan-parakh-founder-profile.pdf',
};

export const portfolioData = {
  now: {
    label: 'Right now',
    text: 'Working on Janus',
  },

  hero: {
    name: 'Spandan',
    kicker: 'Founder at Autono Labs · Building Janus',
    headline: 'I build companies by building products.',
    description:
      "I'm Spandan Parakh. I work at the intersection of product engineering, entrepreneurship, and applied technology — turning problems I find interesting into products I can put in people's hands.",
    title: 'Founder at Autono Labs. Building Janus.',
    subtitle: 'Product engineering, entrepreneurship and applied technology.',
    cta1: 'Explore selected work',
    cta2: 'Discover my journey',
  },

  projects: [
    {
      id: 'janus',
      stage: 'Active development',
      featured: true,
      name: 'Janus',
      tagline: 'Business creator',
      description: 'Helps founders move from an idea to a running business.',
      fullDescription: 'Janus is a business creator that helps founders move from ideas to businesses through research, validation, strategy, product creation, marketing, execution and operations.',
      status: 'BUILDING',
      color: 'from-slate-900 to-slate-700',
      icon: '🚀',
      features: [] as string[],
      tech: [] as string[],
      links: {} as { website?: string; github?: string },
    },
    {
      id: 'falcon-os',
      stage: 'Active development',
      featured: true,
      name: 'Falcon OS',
      tagline: 'AI Operating System for Startups',
      description: 'A founder\'s operating system. Local AI agents (CEO, CTO, CFO, CMO, COO) running on your machine. No cloud bills. No data leaving your laptop.',
      fullDescription: 'Falcon OS is an Electron desktop application designed as a complete operating environment for startup founders. It provides AI-powered agents across critical business functions—CEO for strategic guidance, CTO for technical decisions, CFO for financial planning, CMO for marketing strategy, COO for operations. Every agent runs locally via Ollama, eliminating cloud costs while maintaining privacy. The interface features a dock, command palette, persistent chat history, and real-time delegation workflow.',
      status: 'BUILDING',
      color: 'from-slate-900 to-slate-700',
      icon: '⚙️',
      features: [
        'Multi-role AI agents (CEO, CTO, CFO, CMO, COO + 16 custom roles)',
        'Live delegation workflow with team synthesis',
        'Persistent chat history and session management',
        'Calendar, reminders, task tracking',
        'Voice drafting (LinkedIn content)',
        'Plan: goals to steps breakdown',
        'Runway: cash burn tracking',
        'Local Ollama (zero cloud cost)',
      ],
      tech: ['Electron', 'React', 'TypeScript', 'Tailwind', 'Ollama', 'Framer Motion'],
      links: {
        website: 'https://falconos.netlify.app',
        github: 'https://github.com/priyankanilesh/falcon-os',
      },
    },
    {
      id: 'mimo',
      stage: 'Shipped',
      featured: false,
      name: 'Mimo',
      tagline: 'Personal Memory System',
      description: 'A local-first memory layer across your digital life. Useful context remembered and retrieved without manual organization.',
      fullDescription: 'Mimo is an invisible memory system designed to capture, organize, and retrieve important information from your digital life without requiring explicit effort. It learns from your behavior, correlates across platforms, and surfaces relevant context when you need it. Built around the concept of "Memory Atoms"—atomic units of useful information that can be composed into larger understanding.',
      status: 'DEPLOYED',
      color: 'from-indigo-900 to-indigo-700',
      icon: '🧠',
      features: [
        'Memory Atoms (atomic information units)',
        'Cross-platform context retrieval',
        'Zero manual organization required',
        'Local-first architecture',
        'Future: Android, Windows, wearables',
      ],
      tech: ['TypeScript', 'Local Storage', 'React', 'Next.js'],
      links: {
        github: 'https://github.com/priyankanilesh/mimo',
      },
    },
    {
      id: 'familyhealth',
      stage: 'Shipped',
      featured: false,
      name: 'FamilyHealth AI',
      tagline: 'Family Nutrition Intelligence',
      description: 'Families eat together, but health is individual. One meal produces different recommendations based on each family member\'s goals and context.',
      fullDescription: 'FamilyHealth AI transforms how families approach nutrition. While families share meals, each member has unique health goals and contexts. The platform analyzes a single meal and generates personalized nutrition insights for each family member. A meal that\'s perfect protein for the athlete might be a carb-heavy choice for the diabetic, and a calcium-rich option for the teenager. This is nutrition intelligence built for how families actually work.',
      status: 'DEPLOYED',
      color: 'from-emerald-900 to-emerald-700',
      icon: '🍽️',
      features: [
        'Meal understanding and analysis',
        'Individual nutrition recommendations per family member',
        'Family profiles with health context',
        'Local AI processing',
        'Phone-first interaction',
        'Personalized health goals tracking',
      ],
      tech: ['Next.js', 'React', 'TypeScript', 'Ollama', 'TensorFlow Lite'],
      links: {
        github: 'https://github.com/priyankanilesh/familyhealth-ai',
      },
    },
    {
      id: 'haven',
      stage: 'Shipped',
      featured: true,
      name: 'Haven',
      tagline: 'Safety and Evidence Organization',
      description: 'For people dealing with online harassment, extortion, and abuse. Organize evidence into structured documentation.',
      fullDescription: 'Haven is a privacy-first platform for victims of sextortion, intimate-image threats, and online blackmail. The product helps organize scattered evidence (screenshots, messages, timeline) into structured, police-report-ready documentation. It\'s designed to feel calm, trustworthy, and serious—not sensational. Evidence stays on-device by default. Local Gemma AI provides optional assistance without requiring cloud submission.',
      status: 'DEPLOYED',
      color: 'from-blue-900 to-blue-700',
      icon: '🛡️',
      features: [
        'Evidence collection and organization',
        'Screenshot OCR and analysis',
        'Risk classification system',
        'Police-report-style documentation',
        'Verified resource database (India helplines, Take It Down, StopNCII)',
        'Local Gemma AI summaries',
        'Client-side PDF export',
        'Quick exit button',
      ],
      tech: ['Next.js', 'TypeScript', 'IndexedDB', 'Tesseract.js', 'Ollama', 'jsPDF'],
      links: {
        github: 'https://github.com/priyankanilesh/haven',
      },
    },
    {
      id: 'strategy-radar',
      stage: 'Shipped',
      featured: false,
      name: 'Strategy Shift Radar',
      tagline: 'Competitive Intelligence Software',
      description: 'Watch for meaningful changes in competitors: pricing, products, hiring, messaging, positioning. Signal → Correlation → Strategy Shift → Action.',
      fullDescription: 'Strategy Shift Radar is a competitive intelligence platform that automatically monitors and correlates signals across the competitive landscape. Instead of drowning in data, founders see patterns: when a competitor shifts pricing, launches a new product, hires aggressively in a new domain, and changes messaging—these correlate into a strategy shift you should know about. The workflow is clean: Signal detection → Pattern correlation → Strategy shift identification → Recommended actions.',
      status: 'DEPLOYED',
      color: 'from-orange-900 to-orange-700',
      icon: '📡',
      features: [
        'Signal monitoring (pricing, products, hiring, messaging)',
        'Pattern correlation across signals',
        'Strategy shift detection',
        'Actionable recommendations',
        'Competitor watchlist',
        'Historical timeline view',
      ],
      tech: ['Next.js', 'TypeScript', 'React', 'D3.js', 'PostgreSQL'],
      links: {
        github: 'https://github.com/priyankanilesh/strategy-radar',
      },
    },
    {
      id: 'kumbhos',
      stage: 'Shipped',
      featured: true,
      name: 'KumbhOS / Kumbh Technology',
      tagline: 'Crowd Intelligence Platform',
      description: 'Built for Kumbh Mela. Real-time crowd density, infrastructure strain monitoring, predictive alerts. Charity work to save lives.',
      fullDescription: 'KumbhOS was built to address a critical real-world problem: the Kumbh Mela brings millions of pilgrims to a single location. Without real-time visibility into crowd density and infrastructure strain, disasters can occur. This platform was built as charity work and given to the government to provide real-time alerts, predictive modeling, and decision support. The work demonstrated ability to scale systems, handle millions of data points, and execute under real-world pressure.',
      status: 'DEPLOYED',
      color: 'from-purple-900 to-purple-700',
      icon: '🙏',
      features: [
        'Real-time crowd density monitoring',
        'Infrastructure strain tracking',
        'Predictive alerts and notifications',
        'Multi-zone visualization',
        'Historical analysis',
        'Government integration',
      ],
      tech: ['Next.js', 'TypeScript', 'Supabase', 'WebSockets', 'D3.js'],
      links: {
        github: 'https://github.com/priyankanilesh/kumbhos',
      },
    },
    {
      id: 'glance',
      stage: 'Live',
      featured: false,
      name: 'Glance',
      tagline: 'Departure Reminder System',
      description: 'Before leaving home, your phone reminds you to check important things. Simple. Solves a stupid problem nobody thinks about.',
      fullDescription: 'Glance is deceptively simple: it detects when you leave home and reminds you what you might be forgetting. Passport? Laptop? Keys? Wallet? The system learns what\'s important to you and surfaces those reminders exactly when you need them—at the moment of departure.',
      status: 'LIVE',
      color: 'from-lime-900 to-lime-700',
      icon: '👋',
      features: [
        'Departure detection via GPS',
        'Smart reminders',
        'Customizable checklist',
        'Learning system',
        'Notification-based interaction',
      ],
      tech: ['Kotlin', 'Jetpack Compose', 'Android', 'Room', 'GPS Services'],
      links: {
        website: 'https://getglance.netlify.app',
      },
    },
    {
      id: 'luma',
      stage: 'Prototype',
      featured: false,
      name: 'Luma',
      tagline: 'Child-Focused Phone Environment',
      description: 'A phone designed for kids. Parent authentication, family communication, Find My Phone, homework tracking, learning tools.',
      fullDescription: 'Luma is a reimagining of the phone experience for children. It combines parental oversight with genuine utility for kids: family communication, homework organization, learning resources, and device safety—all designed for how children actually use phones.',
      status: 'PROTOTYPE',
      color: 'from-pink-900 to-pink-700',
      icon: '📱',
      features: [
        'Parent authentication layer',
        'Family communication',
        'Find My Phone',
        'Homework tracking',
        'Learning resources',
        'App allowlist system',
        'Screen time management',
      ],
      tech: ['Flutter', 'Dart', 'Firebase', 'Android'],
      links: {
        github: 'https://github.com/priyankanilesh/luma',
      },
    },
  ],

  janus: {
    summary:
      'Janus is a business creator, built to help founders move from an idea to a running business.',
    scope: [
      ['Research', 'Understand the market and the competitors before committing.'],
      ['Validation', 'Test whether the idea deserves to be built, early and cheaply.'],
      ['Strategy', 'Decide the positioning, the route and the order of work.'],
      ['Product creation', 'Turn the strategy into a product people can use.'],
      ['Marketing', 'Put the product in front of the people it is for.'],
      ['Execution', 'Carry out the real-world actions the plan calls for.'],
      ['Operations', 'Keep the business running once it exists.'],
    ],
    problem:
      'Going from idea to business means research, validation, strategy, product, marketing, execution and operations, usually spread across different people and tools.',
    vision:
      'One system that carries a founder through all seven stages, and only reports an action as done when there is evidence that it happened.',
    role: 'Founder at Autono Labs. Spandan sets the product direction and builds Janus.',
    status: 'Active development',
    implemented: [
      'An idea-to-business framework with separate online and physical-product routes',
      'Research and validation workflows, including a fast first-pass validation gate and competitor analysis',
      'Real-world operations: sending email, scheduling on a calendar, web research, supplier outreach workflows and website building',
      'Safety controls: approvals, policies and evidence records so an action is not reported as done without proof',
    ],
    partial: [
      'LinkedIn publishing, website deployment, domain registration and financial operations: built, but they depend on external accounts and permissions being connected',
    ],
    next: [
      'Reading, searching and replying to email threads',
      'Richer evidence for the early validation step',
      'A trained model for choosing the right route',
      'Automatic domain registration through a registrar',
      'AI-generated images and video',
      'Deeper support for physical products such as semiconductors',
    ],
    flow: ['Idea', 'Research', 'Validation', 'Strategy', 'Product', 'Marketing', 'Execution', 'Operations'],
    taskFlow: ['Task', 'Policy and approval', 'Execution', 'External provider', 'Evidence', 'Company state'],
  },

  // Sections that stay hidden until real content exists. See docs/FOUNDER_REVIEW.md.
  insights: [] as { title: string; summary: string; basedOn: string; href?: string }[],
  leadership: [] as { title: string; detail: string; role: string }[],
  writing: [] as { title: string; date: string; readingTime: string; summary: string; href: string }[],
  beyondWork: [] as { title: string; detail: string }[],
  companyLinks: [] as { label: string; href: string }[],

  programmingLanguage: {
    name: 'Arkh',
    subtitle: 'A language for building faster',
    description: 'Most programming languages are designed to optimize for different things. I built Arkh to optimize for something nobody focuses on: getting an idea from your head to working code in minutes.',
    features: [
      'Syntax designed for rapid prototyping',
      'Minimal boilerplate',
      'Built-in AI-assisted type inference',
      'Local-first compilation',
      'Interop with existing ecosystems',
      'Developer experience as primary concern',
    ],
    status: 'EXPERIMENT',
    stage: 'Experiment',
    links: {
      github: 'https://github.com/priyankanilesh/arkh',
    },
  },

  companies: [
    {
      id: 'autono-labs',
      name: 'Autono Labs',
      description: 'The umbrella company behind startup experiments and product development.',
      role: 'Founder',
      status: 'ACTIVE',
      products: ['falcon-os', 'mimo', 'familyhealth', 'haven', 'strategy-radar', 'glance'],
    },
  ],

  foundation: {
    name: 'Prerita Foundation',
    description: 'A charitable initiative named after my sister. As trustee, I oversee community programs, education initiatives, and support work.',
    mission: 'Building community, education, and opportunity in underserved areas.',
    initiatives: [
      {
        title: 'Community Education Programs',
        description: 'Tech education and digital literacy for underserved communities',
        status: 'Active',
      },
      {
        title: 'Scholarship Fund',
        description: 'Direct financial support for students pursuing technical education',
        status: 'Active',
      },
    ],
  },

  timeline: [
    {
      year: 2017,
      title: 'Started building',
      description: 'First experiments with code, building small projects',
      type: 'milestone',
    },
    {
      year: 2019,
      title: 'Software experiments',
      description: 'First Android apps, web projects, learning full-stack development',
      type: 'milestone',
    },
    {
      year: 2021,
      title: 'AI and SaaS exploration',
      description: 'Diving deep into machine learning, building AI-powered products',
      type: 'milestone',
    },
    {
      year: 2023,
      title: 'Kumbhathon - Winner',
      description: 'Won hackathon with KumbhOS, crowd intelligence platform for Kumbh Mela',
      type: 'achievement',
    },
    {
      year: 2024,
      title: 'Building Falcon OS',
      description: 'Started building AI Operating System for founders with multi-agent architecture',
      type: 'building',
    },
    {
      year: 2024,
      title: 'Launching Mimo',
      description: 'Shipped personal memory system - invisible context across your digital life',
      type: 'building',
    },
    {
      year: 2024,
      title: 'FamilyHealth AI deployed',
      description: 'Launched personalized family nutrition platform - one meal, individual insights',
      type: 'building',
    },
    {
      year: 2024,
      title: 'Haven: Safety platform',
      description: 'Built privacy-first app for organizing evidence and supporting abuse survivors',
      type: 'building',
    },
    {
      year: 2024,
      title: 'Meeting mentors & reading',
      description: 'Learning from founders and books - David Goggins, Naval Ravikant, Paul Graham, Naval philosophy',
      type: 'milestone',
    },
    {
      year: 2024,
      title: 'Programming language design',
      description: 'Started designing Arkh - a language for rapid prototyping and builder mindset',
      type: 'experiment',
    },
    {
      year: 2026,
      title: 'Working on Janus',
      description: 'Currently building Janus.',
      type: 'building',
    },
    {
      year: 2026,
      title: 'What\'s next',
      description: 'Shipping faster, learning deeper, building bigger.',
      type: 'future',
    },
  ],

  // Fields left out (organizer, year, category, project, role, proof) were not supplied.
  // The site only renders a field when it exists. See docs/FOUNDER_REVIEW.md.
  achievements: [
    {
      title: 'SparkX National AI Challenge',
      event: 'SparkX National AI Challenge at IIT Bombay',
      award: 'Winner',
      verified: true,
      proof: '',
    },
    {
      title: 'Kumbhathon',
      event: 'Kumbhathon',
      award: 'Winner',
      year: '2023',
      project: 'KumbhOS',
      date: '2023',
      description: 'Won with KumbhOS, a crowd intelligence platform for monitoring Kumbh Mela.',
      verified: true,
      proof: '',
    },
    {
      title: 'Hacktoberfest',
      event: 'Hacktoberfest',
      award: 'First Prize',
      verified: true,
      proof: '',
    },
    {
      title: 'iQOO Hackathon',
      event: 'iQOO Hackathon',
      award: 'Participant',
      year: '2023',
      date: '2023',
      description: 'Competed with a hardware and software innovation.',
      verified: true,
      proof: '',
    },
  ],

  learning: [
    {
      id: 'engineering',
      title: 'Engineering',
      thesis: 'Ship systems that still work at 2 a.m.',
      items: [
        ['Languages', 'TypeScript, Kotlin, Python, Go'],
        ['Local AI', 'Ollama, fine-tuning, prompt engineering'],
        ['Architecture', 'System design, scalability, local-first'],
        ['Mobile', 'Flutter, Jetpack Compose, Android native'],
        ['Backend', 'Next.js, Node.js, real-time systems, databases'],
      ],
    },
    {
      id: 'product',
      title: 'Product',
      thesis: 'Find the real problem before writing a line.',
      items: [
        ['Design', 'UX, user research, iteration'],
        ['Experiments', 'A/B tests and fast feedback loops'],
        ['Research', 'Real problems, user interviews'],
        ['Systems', 'Accessibility, responsive design, motion'],
      ],
    },
    {
      id: 'business',
      title: 'Business',
      thesis: 'A product is only a company when someone pays.',
      items: [
        ['Operations', 'Company building, go-to-market'],
        ['Selling', 'Understanding customer needs'],
        ['Finance', 'Burn rate, runway, fundraising basics'],
        ['Intelligence', 'Monitoring the competitive landscape'],
      ],
    },
    {
      id: 'human',
      title: 'Human',
      thesis: 'Every product is ultimately a message to a person.',
      items: [
        ['Psychology', 'Motivation and behaviour change'],
        ['Communication', 'Clear writing, public speaking, storytelling'],
        ['Persuasion', 'Compelling without manipulation'],
        ['Empathy', 'Seeing the problem from the user\'s side'],
      ],
    },
  ],

  research: [
    {
      title: 'AI Systems for Startups',
      question: 'How can local AI agents actually help founders make better decisions?',
      hypothesis: 'Specialized AI personas focused on specific domains outperform general-purpose models',
      status: 'EXPLORING',
    },
    {
      title: 'Personal Memory & Context',
      question: 'Can we build a truly useful memory system that requires zero manual effort?',
      hypothesis: 'Memory systems fail because they require too much input; atomic retrieval without indexing is possible',
      status: 'EXPERIMENTING',
    },
    {
      title: 'Local-First Computing',
      question: 'What\'s actually possible without cloud infrastructure?',
      hypothesis: 'Most apps can run locally; cloud is a choice, not a requirement',
      status: 'BUILDING',
    },
    {
      title: 'Programming Language Design',
      question: 'Can syntax itself be optimized for developer happiness and rapid iteration?',
      hypothesis: 'Current languages optimize for machines; a language optimized for humans would look different',
      status: 'DESIGNING',
    },
  ],

  social: {
    github: 'https://github.com/priyankanilesh',
    twitter: 'https://twitter.com/priyankanilesh',
    linkedin: 'https://linkedin.com/in/priyankanilesh',
    youtube: 'https://youtube.com/@priyankanilesh',
    instagram: 'https://instagram.com/priyankanilesh',
  },

  challenge: {
    title: '🎯 The Challenge',
    goal: 'Build a Million Dollar SaaS Before Graduation',
    timeline: '1 Year Left',
    description: 'Before I complete school, I\'m building a SaaS product that will generate $1 million in revenue. This is not a side project. This is my focus. This is my commitment to myself.',
    details: [
      'Product-market fit achieved',
      'Profitable unit economics',
      '$1M ARR by graduation',
      'Real customers, real revenue, real impact',
    ],
  },

  about: `I became obsessed with building before I finished school.

When I encountered something I didn't know how to do, I learned it. When I couldn't find a tool that solved a problem, I tried to build one. When an idea failed, I moved to the next experiment.

I don't wait for university, a degree, or a job to give me permission to start. The work speaks. The code is real. The products are shipped.

I'm not interested in being called a "young entrepreneur" or a "future founder." I'm building now. The future is just more of this.

What matters: shipping, learning, iterating, shipping again.

Right now, I have one year left before graduation. I'm building a million-dollar SaaS. Not tomorrow. Not after college. Now. This year. That's the commitment.`,
};
