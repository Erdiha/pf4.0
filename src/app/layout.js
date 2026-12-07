import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://erdiha.com'),
  title: 'Erdi Haciogullari — Full-Stack Software Engineer & Product Lead',
  description:
    'UCLA Computer Science engineer in Los Angeles building full-stack web and mobile products. Founder & Lead Software Engineer at HaciGroup (NELA Ride, The HandyHack, Whenly).',
  keywords: [
    'Erdi Haciogullari',
    'Full-Stack Software Engineer',
    'Los Angeles Software Engineer',
    'UCLA Computer Science',
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'Python',
    'Flutter',
    'HaciGroup',
    'NELA Ride',
    'The HandyHack',
    'Whenly',
  ],
  alternates: {
    canonical: 'https://erdiha.com',
  },
  openGraph: {
    title: 'Erdi Haciogullari — Full-Stack Software Engineer & Product Lead',
    description:
      'Full-stack software engineer (UCLA CS) shipping production React, Next.js, TypeScript, Python, and Flutter products in Los Angeles.',
    url: 'https://erdiha.com',
    siteName: 'Erdi Haciogullari',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Erdi Haciogullari — Full-Stack Software Engineer in Los Angeles',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Erdi Haciogullari — Full-Stack Software Engineer',
    description:
      'UCLA CS full-stack engineer and team lead in Los Angeles building live web and mobile products.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f7f4' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Erdi Haciogullari',
    url: 'https://erdiha.com',
    email: 'mailto:erdiha@gmail.com',
    jobTitle: 'Full-Stack Software Engineer & Product Lead',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Los Angeles',
      addressRegion: 'CA',
      addressCountry: 'US',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'University of California, Los Angeles (UCLA)',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Los Angeles City College',
      },
    ],
    knowsLanguage: ['English', 'Turkish', 'Kurdish'],
    sameAs: [
      'https://github.com/Erdiha',
      'https://www.linkedin.com/in/erdi-haciogullari-919246222/',
      'https://hacigroup.org',
    ],
    worksFor: [{ '@type': 'Organization', name: 'HaciGroup' }],
  }

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta
          name="google-site-verification"
          content="J9in9D_6tAETh4y9a0pS7xxdflFDDyNCO_TXI2N_YhQ"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('erdiha-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-[var(--paper)] text-[var(--ink)] selection:bg-[#f89808]/25 selection:text-[var(--accent)]">
        {children}
      </body>
    </html>
  )
}
