const WHENLY_BASE = 'https://whenly.org'

export const WHENLY_TOOLS = [
  {
    name: 'Group Scheduling',
    path: '/schedule',
    url: `${WHENLY_BASE}/schedule`,
    tag: 'Polls & Heatmap',
    desc: 'Free group availability polls with time zone support and shared heatmaps—no signup.',
  },
  {
    name: 'Decision Board',
    path: '/decision/new',
    url: `${WHENLY_BASE}/decision/new`,
    tag: 'Live Voting',
    desc: 'Create custom group polls with shareable voting links and live results.',
  },
  {
    name: 'PDF Editor',
    path: '/pdf',
    url: `${WHENLY_BASE}/pdf`,
    tag: '100% Local',
    desc: 'Fill forms, add text and dates, draw handwritten signatures & annotations in-browser.',
  },
  {
    name: 'Packet Builder',
    path: '/packet',
    url: `${WHENLY_BASE}/packet`,
    tag: 'Multi-Doc PDF',
    desc: 'Combine PDFs and images into organized rental, job, school, or grant packets locally.',
  },
  {
    name: 'Image Editor',
    path: '/image',
    url: `${WHENLY_BASE}/image`,
    tag: 'Canvas Engine',
    desc: 'Crop, resize, rotate, draw, adjust colors, and export PNG, JPEG, or WebP with zero uploads.',
  },
  {
    name: 'File Converter',
    path: '/convert',
    url: `${WHENLY_BASE}/convert`,
    tag: 'FFmpeg WASM',
    desc: 'Convert audio (MP3/WAV/FLAC), images, PDFs, CSV & JSON in-browser with batch ZIP export.',
  },
  {
    name: 'Stickly Studio',
    path: '/stickly',
    url: `${WHENLY_BASE}/stickly`,
    tag: 'Print & .TSPL',
    desc: 'Auto-crop A4 shipping labels to 4×6 cards, design barcodes/QR, and print thermal or color.',
  },
  {
    name: 'Share the Cost',
    path: '/sharethecost',
    url: `${WHENLY_BASE}/sharethecost`,
    tag: 'Community Buys',
    desc: 'Browse local group buys or propose bulk orders with neighbors to split shipping.',
  },
]
