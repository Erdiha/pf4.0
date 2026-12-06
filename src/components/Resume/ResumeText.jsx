import React from 'react'

const H2 = 'text-2xl font-bold border-b-2 border-gray-300 pb-1 mb-3'
const LINK = 'text-blue-600 hover:underline'

const experience = [
  {
    title: 'Founder & Lead Software Engineer',
    meta: 'HaciGroup (Nonprofit) — Los Angeles, CA | 2025 – Present',
    link: 'https://hacigroup.org',
    bullets: [
      'Founded HaciGroup, a nonprofit building practical, community-owned technology for local access in Northeast Los Angeles, and lead its product and engineering work.',
      'NELA Ride (nelaride.com) — Led 17 interns over 1.5 years (5–6 active at a time) to build a fully functional, community-owned rideshare platform for Northeast LA, with ride request and driver matching, real-time GPS tracking, driver verification, and in-app support. Built and in pilot development; not yet accepting ride bookings.',
      'The HandyHack (thehandyhack.com) — Created a neighborhood helper marketplace with helper profiles, job posting, messaging, neighbor reviews, and secure Stripe payments.',
      'Built additional HaciGroup tools, including a source-linked California public-spending transparency tool.',
    ],
  },
  {
    title: 'Software Engineer',
    meta: 'GraphAcademy Incorporation | May 2024 – December 2025',
    bullets: [
      "Designed and developed the company's main web presence with React and Next.js, owning UI/UX logic, page transitions, and animations.",
      "Built the official website for the company's mobile app, with scroll-based animations and responsive components.",
      'Developed voice recording features with integrated animations and prototyped AI-driven enhancements for voice transcription and interaction; integrated AI APIs including background removal (remove.bg).',
      'Contributed cross-platform work in Flutter and Dart, collaborating across mobile and web teams to ship scalable, performant applications.',
    ],
  },
  {
    title: 'Data Management Consultant',
    meta: 'Integrated Behavioral Health Research Institute | October 2023 – July 2024',
    bullets: [
      'Use Python and Pandas for data cleaning, handling incomplete data, and analysis.',
      'Apply DataFrame manipulation, merging, and time-series analysis to build tailored software solutions.',
    ],
  },
  {
    title: 'React Frontend Developer Intern',
    meta: 'GBCS Group | July 2023 – January 2024',
    bullets: [
      'Led multiple front-end projects in an Agile environment, overseeing developers and interns for quality and timely delivery.',
      'Handled end-to-end development — coding, testing, and debugging — to optimize user experience and performance.',
      'Spearheaded team coordination and project planning, implementing best practices for quality and communication.',
    ],
  },
  {
    title: 'Freelance Full-Stack Web Developer',
    meta: 'Glazed & Confused Mini Donuts Food Truck Company | July 2023 – Present',
    bullets: [
      "Designed and developed a full-stack website, enhancing the company's online presence and customer engagement, managing both front-end and back-end development.",
    ],
  },
]

const skills = [
  [
    'AI-Assisted Development',
    'AI-assisted coding and rapid prototyping, AI feature integration (voice transcription exploration, background-removal APIs such as remove.bg), iterative product building with AI tools — Gemini, ChatGPT Codex, and Claude Code',
  ],
  ['Languages', 'JavaScript (TypeScript), Python, C#/C++, Dart'],
  [
    'Front-End',
    'React, Redux, Next.js, React Native, HTML5, CSS3, Tailwind CSS, jQuery, Flutter',
  ],
  [
    'Back-End & Data',
    'Node.js, SQL, NoSQL, Firebase, Pandas, data analysis, machine learning fundamentals',
  ],
  [
    'Tools & Practice',
    'Git, Agile delivery, UI/UX implementation, responsive design, animation, team leadership and mentoring',
  ],
  [
    'Spoken Languages',
    'Fluent in English, Turkish, and Kurdish — speaking and writing',
  ],
]

const projects = [
  {
    name: 'NELA Ride',
    href: 'https://nelaride.com',
    desc: 'Community-owned rideshare platform for Northeast LA — driver matching, real-time GPS tracking, driver verification. In pilot development.',
  },
  {
    name: 'The HandyHack',
    href: 'https://thehandyhack.com',
    desc: 'Neighborhood helper marketplace with profiles, job posting, messaging, reviews, and Stripe payments.',
  },
  {
    name: 'LetterBee (2023)',
    href: 'https://www.youtube.com/watch?v=U_5BrEn1fzg',
    desc: 'Wordle-inspired immersive word-guessing game for Android. TypeScript, React Native, Expo.',
  },
  {
    name: 'LIFTBudz (2023)',
    href: 'https://lift-budz.vercel.app/',
    desc: 'Social fitness web app connecting fitness enthusiasts to reach their goals. TypeScript, React, Redux, Firebase, Tailwind, Next.js.',
  },
  {
    name: 'Thoodies (2023)',
    href: 'https://thoodies.com/',
    desc: 'Recipe website and search engine focused on a simple, efficient user experience. TypeScript, React, Firebase, Tailwind, Next.js.',
  },
]

const ResumeText = () => {
  return (
    <div className="bg-white text-gray-800 p-6 md:max-w-4xl mx-auto h-full overflow-auto">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-3xl font-bold">Erdi Haciogullari</h1>
        <h2 className="text-xl">
          Full-Stack Software Engineer | AI-Assisted Development | Product &
          Team Lead
        </h2>
        <p className="text-gray-600 mt-1">Los Angeles, CA</p>
        <div className="flex flex-wrap gap-x-4 justify-between mt-2">
          <a href="https://www.erdiha.com/" className={LINK}>
            www.erdiha.com
          </a>
          <a href="mailto:erdiha@gmail.com" className={LINK}>
            erdiha@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/erdi-haciogullari-919246222/"
            className={LINK}
          >
            LinkedIn
          </a>
        </div>
      </header>

      {/* Professional Summary */}
      <section className="mb-6">
        <h2 className={H2}>Professional Summary</h2>
        <p>
          Full-stack software engineer (B.S. Computer Science, UCLA, 2022)
          building production web applications with AI-assisted workflows —
          rapid prototyping, AI API integration, and iterative, prompt-driven
          building — backed by solid fundamentals in React, Next.js,
          TypeScript, Node.js, and Python. Combines hands-on coding speed with
          project leadership: planning, mentoring, code review, and shipping
          complete products.
        </p>
      </section>

      {/* Core Skills */}
      <section className="mb-6">
        <h2 className={H2}>Core Skills</h2>
        <ul className="list-disc ml-6">
          {skills.map(([label, value]) => (
            <li key={label}>
              <strong>{label}:</strong> {value}
            </li>
          ))}
        </ul>
      </section>

      {/* Experience */}
      <section className="mb-6">
        <h2 className={H2}>Experience</h2>
        {experience.map((job) => (
          <div className="mb-4" key={job.title}>
            <h3 className="text-xl font-bold">{job.title}</h3>
            <span className="text-gray-600">{job.meta}</span>
            <ul className="list-disc ml-6 mt-2">
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Projects */}
      <section className="mb-6">
        <h2 className={H2}>Selected Projects</h2>
        {projects.map((p) => (
          <div className="mb-4" key={p.name}>
            <h3 className="text-xl font-bold">
              <a href={p.href} className={LINK}>
                {p.name}
              </a>
            </h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </section>

      {/* Education */}
      <section className="mb-6">
        <h2 className={H2}>Education</h2>
        <div className="mb-4">
          <h3 className="text-xl font-bold">Bachelor of Computer Science</h3>
          <span className="text-gray-600">
            University of California, Los Angeles (UCLA) | June 2022
          </span>
          <p className="mt-1">
            Coursework: Software Engineering, Fundamentals of AI, Computer
            Graphics, Data Mining, Data Science, Machine Learning,
            Entrepreneurship and Venture Capital.
          </p>
        </div>
        <div className="mb-4">
          <h3 className="text-xl font-bold">Los Angeles City College</h3>
          <span className="text-gray-600">2016 – 2019</span>
          <p className="mt-1">
            Participated in NASA — California Space Grant Consortium — LACC
            Undergraduate Research.
          </p>
        </div>
      </section>
    </div>
  )
}

export default ResumeText
