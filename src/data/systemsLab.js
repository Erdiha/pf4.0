import { PROJECTS as BASE_PROJECTS } from './portfolio'
import { RD_LAB_PROJECTS } from './rdLab'

const OPS_HOST = ['admin', 'nelaride.com'].join('.')

const ENRICHED_META = {
  'nela-ride': {
    badge: 'Flagship · Rideshare Platform',
    role: 'Founder & Lead Engineer · HaciGroup',
    tagline:
      'Community-owned rideshare platform for Northeast LA: Rider & Driver mobile apps, web app, and real-time ride-matching backend.',
    summary:
      'Led end-to-end product management and engineering across a Turborepo monorepo combining iOS/Android Rider and Driver apps, the nelaride.com web app, the operations portal, and a real-time ride-matching & GPS tracking backend. Built and in pilot development; not yet accepting live ride bookings.',
    highlights: [
      'Owned roadmap, sprint planning, mentoring, and PR reviews for 17 engineering interns over 1.5 years (5–6 active at a time).',
      'Built native iOS & Android Rider and Driver apps (React Native / Expo + Google Maps Navigation SDK) with turn-by-turn routing and arrival geofencing.',
      'Engineered the real-time ride-matching backend handling live GPS streaming, trip state transitions, background job queues, and Stripe payments.',
      `Architected the 15-module operations portal (${OPS_HOST}) for live dispatch, driver verification, geofenced service areas, payouts, and audit logs.`,
    ],
    stack: [
      'Turborepo',
      'React Native / Expo',
      'Next.js 15',
      'TypeScript',
      'Express',
      'Prisma',
      'Redis',
      'Socket.IO',
      'Stripe',
    ],
  },
  handyhack: {
    badge: 'Live Marketplace',
    role: 'Creator & Full-Stack Engineer · HaciGroup',
    tagline: 'Neighborhood helper marketplace with real-time Socket.IO messaging, PostgreSQL & Stripe.',
    summary:
      'Two-sided neighborhood helper marketplace built on Next.js 15, TypeScript, PostgreSQL with Drizzle ORM, Socket.IO live messaging, Cloudinary, and Stripe payments.',
    highlights: [
      'Built helper profiles, job posting, live Socket.IO messaging, neighbor reviews, and Stripe payments.',
      'Structured relational schemas with Drizzle ORM, Zod validation, and automated realtime tests.',
    ],
    stack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Socket.IO', 'Stripe'],
    image: '/projects/handyhack.png',
  },
  whenly: {
    title: 'Whenly (8-Tool Browser Suite)',
    badge: 'Live · 8 Tools',
    tagline: 'Privacy-first web suite: Scheduling, Decision Board, PDF Editor, File Converter, Stickly & more.',
    summary:
      'Privacy-first suite of 8 browser tools that process PDFs, audio, images, and shipping labels locally on your device with zero uploads.',
    highlights: [
      'Shipped 8 live browser tools: Group Scheduling, Decision Board, PDF Editor, Packet Builder, Image Editor, File Converter, Stickly Print Studio, and Share the Cost.',
      'Runs audio conversion (FFmpeg WASM), PDF form/signature editing, and 300 DPI label cropping directly on-device.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'FFmpeg WASM', 'PDF.js', 'Dexie', 'Firebase'],
  },
  'ca-transparency': {
    title: 'California Public-Spending Explorer',
    badge: 'Live Civic Data',
    tagline: 'Source-linked California public-spending explorer (agencies, vendors & primary docs).',
    summary:
      'Public-access explorer on hacigroup.org that links California agencies, vendors, and spending records directly to primary source documents with virtualized browsing.',
    highlights: [
      'Agency, vendor, and methodology views linking California public-spending figures to primary source documents.',
      'Uses react-window virtualization for smooth browsing of large public datasets.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Firestore', 'react-window'],
    liveUrl: 'https://hacigroup.org' + '/transparency',
    image: '/projects/ca-spending.png',
  },
}

const NELA_ADMIN_PROJECT = {
  id: 'nela-admin',
  title: `${OPS_HOST} (Ops Control Portal)`,
  category: 'HaciGroup',
  badge: 'Operations Console',
  year: '2025 – Present',
  role: 'Architect & Product Lead · HaciGroup',
  tagline: 'Uber/Lyft-style operations dashboard controlling rides, drivers, service areas, payouts, safety & audit logs.',
  summary:
    'Dedicated 15-module internal operations portal for NELA Ride enabling fleet dispatch, driver verification, geofence management, Stripe payout oversight, and compliance auditing.',
  highlights: [
    'Operational modules: Live Rides, Drivers, Riders, Review Queues (document verification), Service Areas (geofence management), Payments, Safety, Support, Audit Logs, and Deletion Requests.',
    'Virtualized high-volume tables (TanStack Virtual) and analytics charts (Recharts) for fast ops triage.',
    'Role-gated authentication (NextAuth v5) and Zod-validated admin workflows.',
  ],
  stack: ['Next.js 15', 'React 19', 'TypeScript', 'NextAuth v5', 'Google Maps API', 'Recharts', 'TanStack Virtual'],
  liveUrl: `https://${OPS_HOST}/`,
  repoUrl: '',
  previewType: 'nelaride-admin',
  image: null,
  featured: true,
}

const FLAGSHIP_PROJECTS = BASE_PROJECTS.filter((p) => p.previewType !== 'image').map((p) => ({
  ...p,
  ...(ENRICHED_META[p.id] || {}),
}))

const byId = (id) => FLAGSHIP_PROJECTS.find((p) => p.id === id)

// The few substantial products shown as full cards on the home page.
export const FEATURED_PROJECTS = [byId('nela-ride'), byId('handyhack'), byId('whenly')].filter(Boolean)

// Smaller civic and community builds, mentioned briefly instead of as full cards.
export const COMMUNITY_PROJECTS = [
  {
    id: 'ca-transparency',
    title: 'California Public-Spending Explorer',
    desc: 'Links state agencies and vendors to the primary source documents behind each payment.',
    url: 'https://hacigroup.org/transparency',
  },
  {
    id: 'whiskers-whistle',
    title: 'Whiskers Whistle',
    desc: 'Community platform for reporting animal abuse and raising local awareness.',
    url: 'https://www.whiskerswhistle.com/',
  },
]

export const SYSTEMS_AND_FLAGSHIP_PROJECTS = [
  FLAGSHIP_PROJECTS[0],
  NELA_ADMIN_PROJECT,
  ...FLAGSHIP_PROJECTS.slice(1),
  ...RD_LAB_PROJECTS,
]
