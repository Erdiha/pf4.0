const OPS_HOST = ['admin', 'nelaride.com'].join('.')

export const PROFILE = {
  name: 'Erdi Haciogullari',
  shortName: 'Erdi',
  handle: 'erdiha',
  role: 'Full-Stack Software Engineer',
  tagline: 'Full-Stack Software Engineer · Product & Team Lead',
  location: 'Los Angeles, CA',
  availability: 'Open to Los Angeles Software Engineering Roles',
  email: 'erdiha@gmail.com',
  website: 'https://erdiha.com',
  github: 'https://github.com/Erdiha',
  linkedin: 'https://www.linkedin.com/in/erdi-haciogullari-919246222/',
  hacigroup: 'https://hacigroup.org',
  resumeUrl: '/resume.pdf?v=20261207',
  languages: ['English', 'Turkish', 'Kurdish'],
}

export const HIRING_LENSES = {
  recruiter: {
    id: 'recruiter',
    label: 'Recruiter',
    eyebrow: 'Los Angeles, CA · B.S. Computer Science, UCLA (2022)',
    headline: 'Full-stack software engineer who ships live products and leads teams.',
    subheadline:
      'Building production web and mobile applications with React, Next.js, TypeScript, Node.js, and Python, backed by hands-on project leadership, mentoring, and code review.',
    highlights: [
      { value: 'UCLA ’22', label: 'B.S. in Computer Science' },
      { value: 'NELA Ride', label: 'Mobile, Web, Admin & Live Backend' },
      { value: '17 Interns', label: '5–6 active at a time over 1.5 yrs' },
      { value: '3 Languages', label: 'English · Turkish · Kurdish' },
    ],
    focusSkills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Product Management'],
  },
  manager: {
    id: 'manager',
    label: 'Eng Manager',
    eyebrow: 'Systems · Monorepos · Real-Time Backends · Code Review',
    headline: 'Fast execution backed by UCLA CS fundamentals.',
    subheadline:
      'Architected NELA Ride’s Turborepo platform (iOS/Android mobile apps, 15-module ops portal, and real-time ride-matching backend), a PostgreSQL/Stripe marketplace, and local-first WebAssembly browser tools.',
    highlights: [
      { value: 'Monorepo', label: 'Turborepo · Expo · Next.js · Node' },
      { value: 'Real-Time', label: 'Live GPS, Socket.IO & Redis queues' },
      { value: '15 Ops Modules', label: `${OPS_HOST} control plane` },
      { value: '17 Interns', label: 'Mentoring, sprints & PR reviews' },
    ],
    focusSkills: ['TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'Socket.IO', 'Turborepo'],
  },
  founder: {
    id: 'founder',
    label: 'Founder / Product',
    eyebrow: 'End-to-End Product Management · HaciGroup (Nonprofit)',
    headline: 'End-to-end product ownership from spec to operations.',
    subheadline: `Owned roadmap, architecture, UX, mobile apps, and the ${OPS_HOST} ops console across HaciGroup, shipping NELA Ride (pilot), The HandyHack marketplace, 8 Whenly browser tools, and CA spending transparency.`,
    highlights: [
      { value: 'NELA Ride', label: 'Rider/Driver apps + ops admin' },
      { value: 'HandyHack', label: 'Helper marketplace + Stripe' },
      { value: 'Whenly', label: '8 free local-first web tools' },
      { value: 'GraphAcademy', label: 'Web UI, animations & APIs' },
    ],
    focusSkills: ['End-to-End Product Management', 'Ops Consoles', 'UI/UX', 'Stripe', 'REST APIs'],
  },
}

export const AI_WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Scope & Prototype',
    subtitle: 'From idea to working software fast',
    tools: ['Product Specs', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    summary:
      'Break down product requirements into clear user flows, build interactive prototypes quickly, and validate ideas early before committing to heavy infrastructure.',
    realProof:
      'Built voice recording and transcription prototypes at GraphAcademy and integrated third-party APIs including remove.bg for automated background removal.',
  },
  {
    step: '02',
    title: 'Architecture & Systems',
    subtitle: 'Backed by UCLA Computer Science',
    tools: ['TypeScript', 'React / Next.js', 'Node.js', 'PostgreSQL / Firebase'],
    summary:
      'Structure front-end state, back-end APIs, relational data models, and cross-platform monorepos cleanly so features stay maintainable as the team grows.',
    realProof:
      'Architected NELA Ride’s ride request, driver matching, real-time GPS tracking, and driver verification flows alongside The HandyHack’s Stripe payment marketplace.',
  },
  {
    step: '03',
    title: 'Testing, Debugging & Polish',
    subtitle: 'Making software hold up in production',
    tools: ['Debugging', 'Responsive UI/UX', 'Animations', 'Python / Pandas'],
    summary:
      'Sweat the details across edge cases, responsive layouts, smooth transitions, and data quality so everything feels solid on real devices.',
    realProof:
      'Owned UI/UX logic, page transitions, and scroll-based animations across GraphAcademy’s web and mobile-app sites, and built Python/Pandas cleaning and time-series workflows at IBHRI.',
  },
  {
    step: '04',
    title: 'Lead Teams & Ship Live',
    subtitle: 'Planning, mentoring & code review',
    tools: ['Team Leadership', 'Mentoring', 'Code Review', 'Agile'],
    summary:
      'Pair hands-on coding with sprint planning, mentoring, and code review to ship complete products that people can open and use live on the web.',
    realProof:
      'Led 17 engineering interns over 1.5 years (5–6 active at a time) at HaciGroup and oversaw front-end developers and interns in Agile sprints at GBCS Group.',
  },
]

export const PROJECTS = [
  {
    id: 'nela-ride',
    title: 'NELA Ride',
    category: 'HaciGroup',
    badge: 'Pilot Development',
    year: '2025 – Present',
    role: 'Founder & Lead Engineer · HaciGroup',
    tagline: 'Community-owned rideshare platform for Northeast Los Angeles.',
    summary:
      'Led 17 engineering interns over 1.5 years (5–6 active at a time) to build a community-owned rideshare platform for Northeast LA with ride request and driver matching, real-time GPS tracking, driver verification, and in-app support. Built and in pilot development; not yet accepting ride bookings.',
    highlights: [
      'Led 17 engineering interns over 1.5 years (5–6 active at a time) across planning, mentoring, and code review.',
      'Built ride request and driver matching, real-time GPS tracking, driver verification, and in-app support.',
      'Currently built and in pilot development (not yet accepting live ride bookings).',
    ],
    stack: ['Turborepo', 'React Native', 'Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Socket.IO'],
    liveUrl: 'https://nelaride.com/',
    repoUrl: '',
    previewType: 'nelaride',
    image: null,
    featured: true,
  },
  {
    id: 'handyhack',
    title: 'The HandyHack',
    category: 'HaciGroup',
    badge: 'Live Marketplace',
    year: '2025 – Present',
    role: 'Founder & Lead Software Engineer · HaciGroup',
    tagline: 'Neighborhood helper marketplace with messaging, reviews, and Stripe payments.',
    summary:
      'Created a neighborhood helper marketplace with helper profiles, job posting, messaging, neighbor reviews, and secure Stripe payments.',
    highlights: [
      'Built helper profiles, job posting, direct messaging, and neighbor review flows.',
      'Integrated secure Stripe payments for neighborhood jobs.',
      'Shipped live on the web under HaciGroup.',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Socket.IO', 'Stripe'],
    liveUrl: 'https://www.thehandyhack.com',
    repoUrl: '',
    previewType: 'handyhack',
    image: null,
    featured: true,
  },
  {
    id: 'whenly',
    title: 'Whenly',
    category: 'HaciGroup',
    badge: 'Live Web Tools',
    year: '2025 – Present',
    role: 'Creator & Lead Engineer · HaciGroup',
    tagline: 'Free, privacy-first browser tools for scheduling, PDF editing, file conversion & Stickly.',
    summary:
      'A free public-good suite of browser-based tools including group scheduling, decision boards, PDF editing, image & file conversion, and Stickly for cropping and printing thermal or standard labels.',
    highlights: [
      'Built client-side workflows so user documents and media stay local in the browser.',
      'Includes Scheduling, Decision Boards, PDF Editor, Format Converter, and Stickly.',
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    liveUrl: 'https://whenly.org/',
    repoUrl: '',
    previewType: 'whenly',
    image: null,
    featured: true,
  },
  {
    id: 'ca-transparency',
    title: 'California Public-Spending Tool',
    category: 'HaciGroup',
    badge: 'HaciGroup Tool',
    year: '2025 – Present',
    role: 'Founder & Lead Software Engineer · HaciGroup',
    tagline: 'Source-linked California public-spending transparency tool.',
    summary:
      'Built as part of HaciGroup’s community technology tools, linking California public-spending records directly to primary source documents live on the web.',
    highlights: [
      'Links California public-spending records directly to their primary sources.',
      'Part of HaciGroup’s public-access web tools.',
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'Firestore'],
    liveUrl: 'https://hacigroup.org/',
    repoUrl: '',
    previewType: 'civic',
    image: null,
    featured: false,
  },
  {
    id: 'whiskers-whistle',
    title: 'Whiskers Whistle',
    category: 'Full-Stack',
    badge: 'Community Platform',
    year: '2024',
    role: 'Developer',
    tagline: 'Animal advocacy platform for reporting abuse cases and community awareness.',
    summary:
      'An animal advocacy platform enabling users to report abuse cases, helping protect animals through community-driven action and awareness.',
    highlights: ['Built community case-reporting and awareness web workflows.'],
    stack: ['React', 'Next.js', 'Tailwind CSS'],
    liveUrl: 'https://www.whiskerswhistle.com/',
    repoUrl: '',
    previewType: 'image',
    image: '/whiskers.png',
    featured: false,
  },
]

export const EXPERIENCE = [
  {
    id: 'hacigroup',
    role: 'Founder & Lead Software Engineer',
    company: 'HaciGroup (Nonprofit)',
    location: 'Los Angeles, CA',
    period: '2025 – Present',
    tag: 'Leadership · Nonprofit',
    url: 'https://hacigroup.org',
    summary:
      'Founded HaciGroup, a nonprofit building practical, community-owned technology for local access in Northeast Los Angeles, and lead its product and engineering work.',
    bullets: [
      `NELA Ride (nelaride.com & ${OPS_HOST}) — Owned end-to-end product management and led 17 interns over 1.5 years (5–6 active at a time) to build a community-owned rideshare platform (iOS/Android Rider & Driver apps, web app, 15-module operations portal, and real-time ride-matching & GPS backend). Built and in pilot development; not yet accepting ride bookings.`,
      'The HandyHack (www.thehandyhack.com) — Created a neighborhood helper marketplace with helper profiles, job posting, messaging, neighbor reviews, and secure Stripe payments.',
      'Built additional HaciGroup tools, including Whenly (8 free privacy-first browser tools at whenly.org) and a source-linked California public-spending transparency tool.',
    ],
    skills: ['Next.js', 'React Native', 'TypeScript', 'PostgreSQL', 'Prisma', 'Socket.IO', 'Stripe', 'Team Leadership'],
  },
  {
    id: 'graphacademy',
    role: 'Software Engineer',
    company: 'GraphAcademy Incorporation',
    location: 'Web & Mobile',
    period: 'May 2024 – December 2025',
    tag: 'React · Next.js · Flutter',
    url: '',
    summary:
      'Designed and developed web applications, animations, voice transcription prototypes, and cross-platform Flutter features.',
    bullets: [
      'Designed and developed the company’s main web presence with React and Next.js, owning UI/UX logic, page transitions, and animations.',
      'Built the official website for the company’s mobile app, with scroll-based animations and responsive components.',
      'Developed voice recording features with integrated animations, prototyped AI-driven enhancements for voice transcription and interaction, and integrated AI APIs including background removal (remove.bg).',
      'Contributed cross-platform work in Flutter and Dart, collaborating across mobile and web teams to ship scalable, performant applications.',
    ],
    skills: ['React', 'Next.js', 'Flutter', 'Dart', 'AI APIs', 'Animations'],
  },
  {
    id: 'ibhri',
    role: 'Data Management Consultant',
    company: 'Integrated Behavioral Health Research Institute',
    location: 'Python & Data',
    period: 'October 2023 – July 2024',
    tag: 'Python · Pandas',
    url: '',
    summary:
      'Used Python and Pandas for data cleaning, incomplete data handling, and time-series analysis.',
    bullets: [
      'Used Python and Pandas for data cleaning, handling incomplete data, and analysis.',
      'Applied DataFrame manipulation, merging, and time-series analysis to build tailored software solutions.',
    ],
    skills: ['Python', 'Pandas', 'Data Analysis', 'Time-Series'],
  },
  {
    id: 'gbcs',
    role: 'React Frontend Developer Intern',
    company: 'GBCS Group',
    location: 'Agile Team',
    period: 'July 2023 – January 2024',
    tag: 'React · Agile',
    url: '',
    summary:
      'Led multiple front-end projects in an Agile environment, overseeing developers and interns for quality and timely delivery.',
    bullets: [
      'Led multiple front-end projects in an Agile environment, overseeing developers and interns for quality and timely delivery.',
      'Handled end-to-end development — coding, testing, and debugging — to optimize user experience and performance.',
      'Spearheaded team coordination and project planning, implementing best practices for quality and communication.',
    ],
    skills: ['React', 'JavaScript', 'Agile', 'Mentoring', 'Testing'],
  },
  {
    id: 'glazed',
    role: 'Freelance Full-Stack Web Developer',
    company: 'Glazed & Confused Mini Donuts Food Truck Company',
    location: 'Freelance',
    period: 'July 2023 – November 2023',
    tag: 'Full-Stack Web',
    url: '',
    summary:
      'Designed and developed a full-stack website to enhance online presence and customer engagement.',
    bullets: [
      'Designed and developed a full-stack website, enhancing the company’s online presence and customer engagement, managing both front-end and back-end development.',
    ],
    skills: ['React', 'Next.js', 'Full-Stack', 'UI/UX'],
  },
]

export const SKILL_GROUPS = [
  {
    title: 'APIs, Media & Integrations',
    items: [
      'REST APIs',
      'Stripe Payments',
      'Google Maps SDK',
      'FFmpeg WASM',
      'PDF.js',
      'Voice Transcription',
      'remove.bg API',
      'Cloudinary',
    ],
  },
  {
    title: 'Languages & Front-End',
    items: [
      'TypeScript',
      'JavaScript',
      'Python',
      'C# / C++',
      'Dart',
      'React',
      'Redux',
      'Next.js',
      'React Native',
      'Flutter',
      'HTML5 / CSS3',
      'Tailwind CSS',
      'jQuery',
    ],
  },
  {
    title: 'Back-End, Real-Time & Data',
    items: [
      'Node.js',
      'PostgreSQL',
      'Prisma',
      'Drizzle ORM',
      'Redis',
      'Socket.IO',
      'Firebase',
      'Pandas',
      'Stripe',
    ],
  },
  {
    title: 'Architecture & Product Leadership',
    items: [
      'Turborepo',
      'End-to-End Product Management',
      'Admin Ops Consoles',
      'Git',
      'Agile Delivery',
      'UI/UX Implementation',
      'Team Leadership',
      'Mentoring',
    ],
  },
]

export const EDUCATION = [
  {
    school: 'University of California, Los Angeles (UCLA)',
    degree: 'Bachelor of Computer Science',
    period: 'June 2022',
    details:
      'Representative coursework: Software Engineering, Fundamentals of AI, Computer Graphics, Data Mining, Data Science, Machine Learning, Entrepreneurship and Venture Capital.',
  },
  {
    school: 'Los Angeles City College',
    degree: 'Undergraduate Studies & Research',
    period: '2016 – 2019',
    details:
      'Participated in NASA — California Space Grant Consortium — LACC Undergraduate Research.',
  },
]
