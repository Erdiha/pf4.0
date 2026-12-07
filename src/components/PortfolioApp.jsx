'use client'

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconCheck,
  IconChevronDown,
  IconCommand,
  IconCopy,
  IconDownload,
  IconMail,
  IconMoon,
  IconSparkles,
  IconSun,
  IconTerminal2,
  IconWorld,
  IconBriefcase,
  IconLayoutGrid,
  IconSchool,
  IconHome,
} from '@tabler/icons-react'
import {
  PROFILE,
  HIRING_LENSES,
  AI_WORKFLOW_STAGES as WORKFLOW_STAGES,
  PROJECTS as BASE_PROJECTS,
  EXPERIENCE,
  SKILL_GROUPS,
  EDUCATION,
} from '../data/portfolio'
import { WHENLY_TOOLS } from '../data/whenlyTools'
import { SYSTEMS_AND_FLAGSHIP_PROJECTS } from '../data/systemsLab'
import CommandPalette from './CommandPalette'
import ProjectDrawer from './ProjectDrawer'
import ProjectPreviewGraphic from './ProjectPreviewGraphic'
import SplitFlapBoard from './SplitFlapBoard'
import InteractiveGridCanvas from './InteractiveGridCanvas'
import CrumbleEasterEgg from './CrumbleEasterEgg'
import MascotCameo from './MascotCameo'

const CLIENT_PROJECTS = BASE_PROJECTS.filter((p) => p.previewType === 'image').map((p) => ({
  ...p,
  category: 'Client & Apps',
}))
const PROJECTS = [...SYSTEMS_AND_FLAGSHIP_PROJECTS, ...CLIENT_PROJECTS]
const CATEGORIES = ['All', 'HaciGroup', 'Systems & Desktop', 'Client & Apps']

const BOARD_MESSAGES = [
  'OPEN TO LA ROLES',
  'UCLA CS · FULL-STACK',
  'SHIPPING LIVE IN LA',
  '8 LIVE WHENLY TOOLS',
]

const HERO_LENS = HIRING_LENSES.recruiter

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

export default function PortfolioApp() {
  const [darkMode, setDarkMode] = useState(false)
  const [animationsEnabled, setAnimationsEnabled] = useState(true)
  const [showMotionTip, setShowMotionTip] = useState(false)
  const [workflowIdx, setWorkflowIdx] = useState(0)
  const [activeSection, setActiveSection] = useState('top')
  const [activeCategory, setActiveCategory] = useState('All')
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [expandedRoles, setExpandedRoles] = useState({ hacigroup: true })
  const [selectedProject, setSelectedProject] = useState(null)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [copiedToast, setCopiedToast] = useState('')
  const [laTime, setLaTime] = useState('')
  const [logoTaps, setLogoTaps] = useState(0)
  const [arcadeMode, setArcadeMode] = useState(false)
  const [boardIdx, setBoardIdx] = useState(0)
  const [boardOverride, setBoardOverride] = useState(null)
  const navLockRef = useRef(false)
  const navUnlockTimerRef = useRef(null)

  const unlockNavSpy = useCallback(() => {
    navLockRef.current = false
    if (navUnlockTimerRef.current) {
      clearTimeout(navUnlockTimerRef.current)
      navUnlockTimerRef.current = null
    }
  }, [])

  const handleNavClick = useCallback(
    (id, e) => {
      if (e) e.preventDefault()
      navLockRef.current = true
      if (navUnlockTimerRef.current) clearTimeout(navUnlockTimerRef.current)
      setActiveSection(id)

      const behavior = animationsEnabled ? 'smooth' : 'auto'
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior })
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search)
        } catch {}
      } else {
        const el = document.getElementById(id)
        if (el) {
          const headerOffset = 68
          const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset)
          window.scrollTo({ top: targetY, behavior })
          try {
            window.history.replaceState(null, '', `#${id}`)
          } catch {}
        }
      }

      navUnlockTimerRef.current = setTimeout(() => {
        navLockRef.current = false
        navUnlockTimerRef.current = null
      }, animationsEnabled ? 950 : 80)
    },
    [animationsEnabled]
  )

  useEffect(() => {
    if (!animationsEnabled) return
    const id = setInterval(() => {
      setBoardOverride(null)
      setBoardIdx((i) => (i + 1) % BOARD_MESSAGES.length)
    }, 5200)
    return () => clearInterval(id)
  }, [animationsEnabled])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (document.documentElement.classList.contains('dark')) {
      setDarkMode(true)
    }
    const savedMotion = window.localStorage.getItem('erdiha-motion')
    if (savedMotion === 'off') {
      setAnimationsEnabled(false)
    } else if (!savedMotion && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAnimationsEnabled(false)
    }
  }, [])

  const dismissMotionTip = useCallback(() => {
    setShowMotionTip(false)
    try {
      window.sessionStorage.setItem('erdiha-motion-tip-seen', '1')
    } catch {}
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined' || !animationsEnabled) {
      setShowMotionTip(false)
      return
    }
    if (window.innerWidth < 768) return
    try {
      if (window.sessionStorage.getItem('erdiha-motion-tip-seen') === '1') return
    } catch {}

    let shown = false
    let hideTimer = null

    const reveal = () => {
      if (shown) return
      shown = true
      setShowMotionTip(true)
      try {
        window.sessionStorage.setItem('erdiha-motion-tip-seen', '1')
      } catch {}
      hideTimer = setTimeout(() => setShowMotionTip(false), 6500)
    }

    const fallbackTimer = setTimeout(reveal, 4500)
    window.addEventListener('erdiha-mascot-summon', reveal)
    window.addEventListener('erdiha-bg-taunt', reveal)
    window.addEventListener('erdiha-bg-portal', reveal)

    return () => {
      clearTimeout(fallbackTimer)
      if (hideTimer) clearTimeout(hideTimer)
      window.removeEventListener('erdiha-mascot-summon', reveal)
      window.removeEventListener('erdiha-bg-taunt', reveal)
      window.removeEventListener('erdiha-bg-portal', reveal)
    }
  }, [animationsEnabled])

  const toggleAnimations = useCallback(() => {
    dismissMotionTip()
    setAnimationsEnabled((prev) => {
      const next = !prev
      try {
        window.localStorage.setItem('erdiha-motion', next ? 'on' : 'off')
      } catch {}
      return next
    })
  }, [dismissMotionTip])

  const toggleDark = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev
      document.documentElement.classList.toggle('dark', next)
      try {
        window.localStorage.setItem('erdiha-theme', next ? 'dark' : 'light')
      } catch {}
      return next
    })
  }, [])

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Los_Angeles',
          hour: 'numeric',
          minute: '2-digit',
        }).format(new Date())
        setLaTime(formatted)
      } catch {
        setLaTime('PT')
      }
    }
    updateClock()
    const id = setInterval(updateClock, 30000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const sectionIds = ['builds', 'experience', 'skills', 'contact']
    let rafPending = false

    const computeActive = () => {
      if (navLockRef.current) return
      if (window.scrollY < 120) {
        setActiveSection('top')
        return
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 32
      if (atBottom) {
        setActiveSection('contact')
        return
      }
      const threshold = 140
      let current = 'top'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id
        }
      }
      setActiveSection(current)
    }

    const onScroll = () => {
      if (rafPending) return
      rafPending = true
      requestAnimationFrame(() => {
        rafPending = false
        computeActive()
      })
    }

    const onUserInterrupt = () => {
      if (navLockRef.current) unlockNavSpy()
    }

    const onScrollEnd = () => {
      if (navLockRef.current) {
        unlockNavSpy()
        computeActive()
      }
    }

    const initialHash = window.location.hash.replace('#', '')
    if (sectionIds.includes(initialHash)) {
      navLockRef.current = true
      setActiveSection(initialHash)
      requestAnimationFrame(() => {
        const el = document.getElementById(initialHash)
        if (el) {
          const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 68)
          window.scrollTo({ top: targetY, behavior: 'auto' })
        }
        setTimeout(() => {
          unlockNavSpy()
          computeActive()
        }, 120)
      })
    } else {
      computeActive()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scrollend', onScrollEnd, { passive: true })
    window.addEventListener('wheel', onUserInterrupt, { passive: true })
    window.addEventListener('touchstart', onUserInterrupt, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('scrollend', onScrollEnd)
      window.removeEventListener('wheel', onUserInterrupt)
      window.removeEventListener('touchstart', onUserInterrupt)
      window.removeEventListener('resize', onScroll)
      unlockNavSpy()
    }
  }, [unlockNavSpy])

  const showToast = useCallback((msg) => {
    setCopiedToast(msg)
    setTimeout(() => setCopiedToast(''), 2600)
  }, [])

  useEffect(() => {
    let pos = 0
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((v) => !v)
        return
      }
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === KONAMI[pos]) {
        pos += 1
        if (pos === KONAMI.length) {
          pos = 0
          setArcadeMode((prev) => !prev)
          showToast('PLAYER 1 READY · Konami mode unlocked')
        }
      } else {
        pos = key === KONAMI[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [showToast])

  const copyEmail = useCallback(() => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {})
    }
    showToast(`Copied ${PROFILE.email}`)
  }, [showToast])

  const lens = HERO_LENS
  const stage = WORKFLOW_STAGES[workflowIdx]

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => activeCategory === 'All' || p.category === activeCategory)
  }, [activeCategory])

  const visibleProjects = useMemo(() => {
    if (activeCategory !== 'All' || showAllProjects) {
      return filteredProjects
    }
    return filteredProjects.slice(0, 5)
  }, [filteredProjects, activeCategory, showAllProjects])

  const hiddenCount = filteredProjects.length - visibleProjects.length
  const hasSpotlight = visibleProjects.length > 1 && visibleProjects[0]?.id === 'nela-ride'
  const spotlightProject = hasSpotlight ? visibleProjects[0] : null
  const gridProjects = hasSpotlight ? visibleProjects.slice(1) : visibleProjects

  const toggleRole = (id) => {
    setExpandedRoles((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <MotionConfig reducedMotion={animationsEnabled ? 'user' : 'always'}>
      <div id="top" className="min-h-screen relative pb-28 md:pb-16">
        <InteractiveGridCanvas darkMode={darkMode} enabled={animationsEnabled} />
        <MascotCameo enabled={animationsEnabled} />
        <CrumbleEasterEgg
          animationsEnabled={animationsEnabled}
          onRestored={() => showToast("All fixed — please don't do that again.")}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 h-96 opacity-55 dark:opacity-30 -z-10"
          style={{
            background:
              'radial-gradient(65% 100% at 50% 0%, rgba(248, 152, 8, 0.14) 0%, rgba(217, 107, 8, 0.05) 50%, rgba(248, 152, 8, 0) 100%)',
          }}
        />

        {/* Top Navigation */}
        <header
          style={{
            backgroundColor: 'color-mix(in srgb, var(--paper) 94%, transparent)',
          }}
          className="sticky top-0 z-40 backdrop-blur-xl border-b border-[var(--hairline)]"
        >
          <div className="max-w-7xl 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                const next = logoTaps + 1
                setLogoTaps(next)
                if (next >= 5) {
                  setLogoTaps(0)
                  setArcadeMode((prev) => !prev)
                  showToast('PLAYER 1 READY · Easter egg unlocked')
                } else {
                  handleNavClick('top')
                }
              }}
              title="Back to top"
              className="group text-left min-w-0 rounded-lg"
            >
              <div className="font-display font-bold text-[15px] sm:text-base tracking-[-0.02em] leading-tight text-[var(--ink)] truncate">
                {PROFILE.name}
                <span className="text-[var(--accent)]">.</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--ink-muted)] mt-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)] shrink-0" />
                <span className="truncate">
                  {arcadeMode ? 'LA · TURBO MODE' : 'Full-Stack Engineer · LA'}
                </span>
              </div>
            </button>

            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-1 text-sm font-medium text-[var(--ink-muted)]"
            >
              {[
                { id: 'top', label: 'Home', href: '#top' },
                { id: 'builds', label: 'Builds', href: '#builds' },
                { id: 'experience', label: 'Experience', href: '#experience' },
                { id: 'skills', label: 'Skills', href: '#skills' },
                { id: 'contact', label: 'Contact', href: '#contact' },
              ].map((link) => {
                const active = activeSection === link.id
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(link.id, e)}
                    aria-current={active ? 'location' : undefined}
                    className={`px-3.5 py-1.5 rounded-full transition-colors ${
                      active
                        ? 'bg-[var(--surface-muted)] text-[var(--ink)]'
                        : 'hover:bg-[var(--surface-muted)]/60 hover:text-[var(--ink)]'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-keyshortcuts="Meta+K Control+K"
                title="Open command menu"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] text-xs font-mono text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--ink)]/30 transition"
              >
                <span className="sr-only">Open command menu</span>
                <IconCommand aria-hidden="true" className="w-3.5 h-3.5" />
                <kbd aria-hidden="true" className="text-[11px]">⌘K</kbd>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={toggleAnimations}
                  aria-pressed={animationsEnabled}
                  title={animationsEnabled ? 'Turn off animations' : 'Turn on animations'}
                  className={`h-9 px-2.5 rounded-xl border text-[11px] font-mono inline-flex items-center gap-1.5 transition ${
                    animationsEnabled
                      ? 'border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                      : 'border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      animationsEnabled ? 'bg-[var(--emerald)]' : 'bg-[var(--ink-muted)]/50'
                    }`}
                  />
                  <span className="sr-only">Animations</span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    {animationsEnabled ? 'Motion' : 'Static'}
                  </span>
                  <span aria-hidden="true" className="sm:hidden">
                    {animationsEnabled ? 'FX' : 'Off'}
                  </span>
                </button>

                <AnimatePresence>
                  {showMotionTip && animationsEnabled && (
                    <motion.div
                      role="status"
                      initial={{ opacity: 0, y: -6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.96 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="hidden md:flex items-center gap-2 absolute top-full left-1/2 -translate-x-1/2 mt-2.5 z-50 whitespace-nowrap rounded-xl border border-[var(--accent)]/45 bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] shadow-lg"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rotate-45 border-l border-t border-[var(--accent)]/45 bg-[var(--surface)]"
                      />
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                      <span>You can turn off animations here</span>
                      <button
                        type="button"
                        onClick={dismissMotionTip}
                        aria-label="Dismiss hint"
                        className="ml-0.5 -my-1 h-6 w-6 inline-flex items-center justify-center rounded-md text-[var(--ink-muted)] hover:text-[var(--ink)] leading-none text-sm transition"
                      >
                        ×
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={toggleDark}
                aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
                className="h-9 w-9 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink)] hover:bg-[var(--surface-muted)] transition"
              >
                {darkMode ? <IconSun className="w-4 h-4" /> : <IconMoon className="w-4 h-4" />}
              </button>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--ink)] text-[var(--paper)] text-xs sm:text-sm font-semibold hover:opacity-90 transition"
              >
                <IconDownload className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </header>

        <main className="max-w-7xl 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* SCREEN 1: HERO */}
          <section className="md:min-h-[calc(100svh-4rem)] flex flex-col justify-between py-10 sm:py-12 md:py-10 lg:py-12">
            <div className="my-auto py-4 md:py-6 max-w-4xl 2xl:max-w-5xl mx-auto text-center flex flex-col items-center">
              <div data-crumble-block="true" className="hidden md:inline-block mb-9 lg:mb-11">
                <SplitFlapBoard
                  label="LIVE"
                  columns={20}
                  animationsEnabled={animationsEnabled}
                  text={
                    arcadeMode ? 'PLAYER 1 · TURBO LA' : boardOverride || BOARD_MESSAGES[boardIdx]
                  }
                  onClick={() => {
                    setBoardOverride(null)
                    setBoardIdx((i) => (i + 1) % BOARD_MESSAGES.length)
                  }}
                />
              </div>

              <div className="w-full space-y-8 sm:space-y-10 ripple-shield">
                <div className="space-y-5 sm:space-y-6">
                  <div className="inline-flex items-center justify-center gap-2 text-[11px] sm:text-xs font-mono font-semibold text-[var(--accent)] uppercase tracking-wider text-balance">
                    <IconSparkles aria-hidden="true" className="hidden sm:block w-3.5 h-3.5 shrink-0" />
                    <span>{lens.eyebrow}</span>
                  </div>

                  <h1 className="font-display text-3xl sm:text-5xl lg:text-[4rem] xl:text-[4.25rem] font-bold tracking-tight leading-[1.05] text-[var(--ink)] text-balance">
                    {lens.headline}
                  </h1>

                  <p className="text-base sm:text-xl text-[var(--ink-muted)] leading-relaxed max-w-2xl mx-auto">
                    {lens.subheadline}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href="#builds"
                    onClick={(e) => handleNavClick('builds', e)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--accent)] text-white dark:text-stone-950 font-semibold text-sm hover:opacity-95 transition shadow-sm"
                  >
                    <span>Explore Shipped Products</span>
                    <IconArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={PROFILE.resumeUrl}
                    download="Erdi_Haciogullari_Resume.pdf"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)] font-semibold text-sm hover:bg-[var(--surface-muted)] transition"
                  >
                    <IconDownload className="w-4 h-4 shrink-0" />
                    <span>Resume PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)] font-semibold text-sm hover:bg-[var(--surface-muted)] transition"
                  >
                    <IconCopy className="w-4 h-4 text-[var(--ink-muted)] shrink-0" />
                    <span className="sm:hidden">Copy Email</span>
                    <span className="hidden sm:inline">{PROFILE.email}</span>
                  </button>

                  <div className="flex items-center gap-1.5 sm:ml-1">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="h-10 w-10 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--accent)]/50 transition"
                    >
                      <IconBrandGithub className="w-4 h-4" />
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="h-10 w-10 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--accent)]/50 transition"
                    >
                      <IconBrandLinkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={PROFILE.hacigroup}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="HaciGroup"
                      className="h-10 w-10 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--accent)]/50 transition"
                    >
                      <IconWorld className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean 4-Metric Proof Strip */}
            <div className="mt-12 md:mt-6 pt-7 sm:pt-8 border-t border-[var(--hairline)] grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center ripple-shield">
              {lens.highlights.map((h) => (
                <div key={h.label} className="space-y-1">
                  <div className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)] tracking-tight">
                    {h.value}
                  </div>
                  <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-snug">
                    {h.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SCREEN 2: SHIPPED PRODUCTS */}
          <section
            id="builds"
            className="md:min-h-[calc(100svh-4rem)] flex flex-col justify-center py-14 sm:py-16 border-t border-[var(--hairline)] scroll-mt-16"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="space-y-2 max-w-xl ripple-shield">
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
                  01 / Shipped Work
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
                  Real software you can open right now.
                </h2>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      aria-pressed={active}
                      className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                        active
                          ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                          : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--hairline)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>
            </div>

            {visibleProjects.length === 0 ? (
              <div className="rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] p-12 text-center">
                <p className="text-sm text-[var(--ink-muted)]">
                  No projects match that exact combination.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All')
                  }}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-[var(--ink)] text-[var(--paper)] text-xs font-semibold"
                >
                  Show All Projects
                </button>
              </div>
            ) : (
              <div className="space-y-7 sm:space-y-8">
                {spotlightProject && (
                  <article
                    onClick={() => setSelectedProject(spotlightProject)}
                    className="group cursor-pointer rounded-[28px] border border-[var(--hairline)] bg-[var(--surface)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.2)] dark:hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.65)] hover:border-[var(--accent)]/40 transition-all duration-300"
                  >
                    <div className="lg:col-span-7 p-3 sm:p-4">
                      <div className="relative h-60 sm:h-72 lg:h-full min-h-[260px] rounded-2xl overflow-hidden ring-1 ring-black/[0.06] dark:ring-white/10">
                        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                          {spotlightProject.image ? (
                            <img
                              src={spotlightProject.image}
                              alt={`${spotlightProject.title} screenshot`}
                              decoding="async"
                              className="h-full w-full object-cover object-top"
                            />
                          ) : (
                            <ProjectPreviewGraphic type={spotlightProject.previewType} />
                          )}
                        </div>
                        {spotlightProject.liveUrl && (
                          <a
                            href={spotlightProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Live site: ${spotlightProject.title} (opens in new tab)`}
                            className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-white text-[11px] font-mono font-medium hover:bg-slate-900 transition-colors"
                          >
                            <span>Live</span>
                            <IconArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-5 p-6 sm:p-8 lg:pl-5 lg:pr-9 flex flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-[var(--ink-muted)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                          <span className="text-[var(--accent)] font-semibold uppercase tracking-wider">
                            {spotlightProject.badge}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="whitespace-nowrap">{spotlightProject.year}</span>
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                            {spotlightProject.title}
                          </h3>
                          <p className="text-sm sm:text-[15px] text-[var(--ink-muted)] leading-relaxed">
                            {spotlightProject.tagline}
                          </p>
                        </div>

                        <ul className="space-y-2 pt-1">
                          {spotlightProject.highlights.slice(0, 2).map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[var(--ink)]/90 leading-relaxed"
                            >
                              <span className="mt-1.5 h-1 w-1 rounded-full bg-[var(--accent)] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-[var(--hairline)] flex items-center justify-between gap-3">
                        <span className="text-[11px] font-mono text-[var(--ink-muted)] truncate">
                          {spotlightProject.stack.slice(0, 4).join(' · ')}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedProject(spotlightProject)
                          }}
                          className="inline-flex items-center gap-1 py-2 -my-2 px-1 -mx-1 rounded-lg text-xs sm:text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors shrink-0"
                        >
                          <span>Case study</span>
                          <IconArrowUpRight aria-hidden="true" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {gridProjects.map((project) => (
                    <article
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className="group cursor-pointer rounded-[26px] border border-[var(--hairline)] bg-[var(--surface)] overflow-hidden flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:-translate-y-1 hover:shadow-[0_20px_42px_-20px_rgba(15,23,42,0.18)] dark:hover:shadow-[0_20px_42px_-20px_rgba(0,0,0,0.6)] hover:border-[var(--accent)]/40 transition-all duration-300"
                    >
                      <div className="p-3 pb-0">
                        <div className="relative h-52 sm:h-56 rounded-2xl overflow-hidden ring-1 ring-black/[0.06] dark:ring-white/10">
                          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                            {project.image ? (
                              <img
                                src={project.image}
                                alt={`${project.title} screenshot`}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover object-top"
                              />
                            ) : (
                              <ProjectPreviewGraphic type={project.previewType} />
                            )}
                          </div>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`Live site: ${project.title} (opens in new tab)`}
                              className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-white text-[11px] font-mono font-medium hover:bg-slate-900 transition-colors"
                            >
                              <span>Live</span>
                              <IconArrowUpRight className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="p-5 sm:p-6 pt-5 flex-1 flex flex-col justify-between gap-5">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--ink-muted)]">
                            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)]/80">
                              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]/80" />
                              <span>{project.badge}</span>
                            </span>
                            <span>{project.year}</span>
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display text-xl sm:text-[1.35rem] font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                              {project.title}
                            </h3>
                            <IconArrowUpRight className="w-4 h-4 mt-1.5 text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                          </div>
                          <p className="text-sm sm:text-[15px] text-[var(--ink-muted)] leading-relaxed line-clamp-2">
                            {project.tagline}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[var(--hairline)] flex items-center justify-between gap-3">
                          <span className="text-[11px] font-mono text-[var(--ink-muted)] truncate">
                            {project.stack.slice(0, 3).join(' · ')}
                          </span>
                          <div
                            className="flex items-center gap-2 shrink-0"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} GitHub`}
                                className="p-1.5 rounded-lg hover:bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
                              >
                                <IconBrandGithub className="w-4 h-4" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              aria-label={`Details: ${project.title}`}
                              className="py-2 -my-2 px-1 -mx-1 rounded-lg text-xs font-semibold text-[var(--accent)] hover:underline"
                            >
                              Details →
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {hiddenCount > 0 && (
                  <div className="pt-2 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAllProjects(true)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--hairline)] bg-[var(--surface)] text-xs sm:text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)]/50 hover:bg-[var(--surface-muted)]/60 transition"
                    >
                      <span>Show all {filteredProjects.length} projects ({hiddenCount} more)</span>
                      <IconChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* SCREEN 3: LIVE BROWSER TOOLS (WHENLY) */}
          <section className="md:min-h-[calc(100svh-4rem)] flex flex-col justify-center py-14 sm:py-16 border-t border-[var(--hairline)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div className="space-y-2 max-w-xl ripple-shield">
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
                  02 / Try Live · whenly.org
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
                  8 free, privacy-first browser tools.
                </h2>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                  Built under HaciGroup so your files stay local on your device, with no logins or paywalls.
                </p>
              </div>
              <a
                href="https://whenly.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] text-xs font-mono font-semibold text-[var(--ink)] hover:border-[var(--accent)]/50 transition shrink-0 self-start sm:self-auto"
              >
                <span>Open whenly.org</span>
                <IconArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
              </a>
            </div>

            <div className="rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] overflow-hidden grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0">
              {WHENLY_TOOLS.map((tool, idx) => (
                <a
                  key={tool.name}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-5 sm:p-6 flex items-start justify-between gap-4 hover:bg-[var(--surface-muted)]/45 transition-colors ${
                    idx >= 2 ? 'sm:border-t border-[var(--hairline)]' : ''
                  } ${idx % 2 === 1 ? 'sm:border-l border-[var(--hairline)]' : ''}`}
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-display font-bold text-base text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {tool.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[var(--surface-muted)] text-[11px] font-mono text-[var(--ink-muted)]">
                        {tool.tag}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{tool.desc}</p>
                  </div>
                  <IconArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] shrink-0 mt-1 transition-colors" />
                </a>
              ))}
            </div>
          </section>

          {/* SCREEN 4: EXPERIENCE */}
          <section
            id="experience"
            className="md:min-h-[calc(100svh-4rem)] flex flex-col justify-center py-14 sm:py-16 border-t border-[var(--hairline)] scroll-mt-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4 ripple-shield">
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
                  03 / Experience
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] leading-tight">
                  Leading interns &amp; shipping production apps.
                </h2>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                  Expand any role to read key responsibilities, technical ownership, and live links.
                </p>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline pt-1"
                >
                  <span>Full 2-Page Resume PDF</span>
                  <IconArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="lg:col-span-8 space-y-4">
                {EXPERIENCE.map((exp) => {
                  const isOpen = !!expandedRoles[exp.id]
                  return (
                    <div
                      key={exp.id}
                      className="rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] overflow-hidden transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => toggleRole(exp.id)}
                        aria-expanded={isOpen}
                        aria-controls={`role-${exp.id}`}
                        className="w-full text-left p-5 sm:p-7 flex items-start justify-between gap-4 hover:bg-[var(--surface-muted)]/35 transition-colors"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono">
                            <span className="text-[var(--accent)] font-semibold whitespace-nowrap">
                              {exp.period}
                            </span>
                            <span aria-hidden="true" className="hidden sm:inline text-[var(--ink-muted)]">
                              ·
                            </span>
                            <span className="text-[var(--ink-muted)]">{exp.tag}</span>
                          </div>
                          <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)]">
                            {exp.role}{' '}
                            <span className="text-[var(--ink-muted)] font-medium">
                              @ {exp.company}
                            </span>
                          </h3>
                          <p className="text-sm sm:text-[15px] text-[var(--ink-muted)] leading-relaxed pt-0.5">
                            {exp.summary}
                          </p>
                        </div>
                        <span
                          className={`mt-1 h-9 w-9 rounded-full border border-[var(--hairline)] flex items-center justify-center shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 bg-[var(--surface-muted)]' : ''
                          }`}
                        >
                          <IconChevronDown className="w-4 h-4" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`role-${exp.id}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-7 pb-6 sm:pb-7 pt-2 border-t border-[var(--hairline)] space-y-5">
                              <ul className="space-y-3 pt-4">
                                {exp.bullets.map((b, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-3 text-sm sm:text-[15px] text-[var(--ink)] leading-relaxed"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                                <div className="flex flex-wrap gap-1.5">
                                  {exp.skills.map((s) => (
                                    <span
                                      key={s}
                                      className="px-2.5 py-1 rounded-lg bg-[var(--surface-muted)] text-[11px] font-mono text-[var(--ink)]"
                                    >
                                      {s}
                                    </span>
                                  ))}
                                </div>
                                {exp.url && (
                                  <a
                                    href={exp.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 py-2 -my-2 px-1 -mx-1 rounded-lg text-xs font-semibold text-[var(--accent)] hover:underline"
                                  >
                                    <span>Visit site</span>
                                    <IconArrowUpRight className="w-3.5 h-3.5" />
                                  </a>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          {/* SCREEN 5: HOW I BUILD */}
          <section
            id="workflow"
            className="md:min-h-[calc(100svh-4rem)] flex flex-col justify-center py-14 sm:py-16 border-t border-[var(--hairline)] scroll-mt-16"
          >
            <div className="max-w-2xl space-y-2 mb-10 ripple-shield">
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
                04 / How I Build
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
                Fast iteration, backed by engineering judgment.
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                Turning product specs into reliable, shipped software with UCLA CS fundamentals and
                hands-on engineering.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-5">
              {WORKFLOW_STAGES.map((item, idx) => {
                const active = idx === workflowIdx
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setWorkflowIdx(idx)}
                    aria-pressed={active}
                    className={`text-left rounded-2xl border p-4 sm:p-5 transition-colors ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--surface)] shadow-sm'
                        : 'border-[var(--hairline)] bg-white/75 dark:bg-[#121215]/75 hover:bg-[var(--surface)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-mono font-semibold ${
                          active ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {item.step}
                      </span>
                      {active && <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />}
                    </div>
                    <div className="font-display font-bold text-sm sm:text-base text-[var(--ink)] mt-2">
                      {item.title}
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] p-6 sm:p-9 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent)]">
                  <IconTerminal2 className="w-4 h-4" />
                  <span>STAGE {stage.step} / 04</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {stage.tools.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-[var(--surface-muted)] border border-[var(--hairline)] text-xs font-mono text-[var(--ink)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="max-w-3xl space-y-2.5">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)]">
                  {stage.title} —{' '}
                  <span className="text-[var(--ink-muted)] font-medium">{stage.subtitle}</span>
                </h3>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                  {stage.summary}
                </p>
              </div>

              <div className="rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent)]/25 p-4 sm:p-5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-semibold mb-1">
                  Shipped Example
                </div>
                <p className="text-sm sm:text-[15px] text-[var(--ink)] leading-relaxed">
                  {stage.realProof}
                </p>
              </div>
            </div>
          </section>

          {/* SCREEN 6: SKILLS & EDUCATION */}
          <section
            id="skills"
            className="md:min-h-[calc(100svh-4rem)] flex flex-col justify-center py-14 sm:py-16 border-t border-[var(--hairline)] scroll-mt-16 space-y-8 sm:space-y-9"
          >
            <div className="max-w-2xl space-y-2 ripple-shield">
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
                05 / Technical Stack &amp; Credentials
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
                Core technologies &amp; engineering stack.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] p-6 sm:p-7 space-y-4"
                >
                  <div className="font-display font-bold text-lg text-[var(--ink)]">
                    {group.title}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-xl text-xs font-mono border border-[var(--hairline)] bg-[var(--paper)] text-[var(--ink)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.school}
                  className="lg:col-span-4 rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] p-6 sm:p-7 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[var(--accent)] font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <IconSchool className="w-4 h-4" />
                      <span>EDUCATION</span>
                    </span>
                    <span>{edu.period}</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)]">
                    {edu.school}
                  </h3>
                  <div className="text-sm font-semibold text-[var(--ink)]">{edu.degree}</div>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{edu.details}</p>
                </div>
              ))}

              <div className="md:col-span-2 lg:col-span-4 rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between gap-4">
                <div className="text-xs font-mono text-[var(--accent)] font-semibold">LANGUAGES</div>
                <div className="grid grid-cols-3 gap-2">
                  {PROFILE.languages.map((lang) => (
                    <div
                      key={lang}
                      className="font-display font-bold text-base text-[var(--ink)]"
                    >
                      {lang}
                    </div>
                  ))}
                </div>
                <div className="text-xs font-mono text-[var(--ink-muted)]">
                  Fluent speaking &amp; writing
                </div>
              </div>
            </div>
          </section>

          {/* SCREEN 7: CONTACT */}
          <section
            id="contact"
            className="flex flex-col justify-center py-14 sm:py-16 border-t border-[var(--hairline)] scroll-mt-16"
          >
            <div className="rounded-3xl border border-[var(--hairline)] bg-[#141417] dark:bg-[#16161a] text-[#f5f5f4] p-7 sm:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#fbbf24]">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span>LOS ANGELES, CA · OPEN TO NEW ROLES</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                    Let’s build something together.
                  </h2>
                  <p className="text-sm sm:text-base opacity-80 max-w-lg leading-relaxed">
                    Based in Los Angeles and open to full-stack software engineering roles. Reach
                    out directly or grab my latest resume below.
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-3">
                  <a
                    href={`mailto:${PROFILE.email}?subject=Hello%20Erdi%20—%20Role%20Opportunity`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[var(--accent)] text-white dark:text-stone-950 font-semibold text-sm hover:opacity-95 transition"
                  >
                    <IconMail className="w-4 h-4" />
                    <span>Email {PROFILE.email}</span>
                  </a>
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={PROFILE.resumeUrl}
                      download="Erdi_Haciogullari_Resume.pdf"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 font-semibold text-xs sm:text-sm transition"
                    >
                      <IconDownload className="w-4 h-4" />
                      <span>Resume PDF</span>
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 font-semibold text-xs sm:text-sm transition"
                    >
                      <IconBrandLinkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono opacity-70">
                <span>© {new Date().getFullYear()} Erdi Haciogullari · Los Angeles, CA</span>
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href={PROFILE.hacigroup}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1.5 hover:opacity-100 underline"
                  >
                    hacigroup.org
                  </a>
                  <a
                    href="https://nelaride.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1.5 hover:opacity-100 underline"
                  >
                    nelaride.com
                  </a>
                  <a
                    href="https://www.thehandyhack.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1.5 hover:opacity-100 underline"
                  >
                    www.thehandyhack.com
                  </a>
                  <a
                    href="https://whenly.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1.5 hover:opacity-100 underline"
                  >
                    whenly.org
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Mobile Bottom Nav */}
        <nav
          aria-label="Mobile quick navigation"
          className="md:hidden fixed bottom-3 inset-x-3 z-40 safe-bottom"
        >
          <div className="mx-auto max-w-sm rounded-full border border-[var(--hairline)] bg-white/95 dark:bg-[#121215]/95 backdrop-blur-xl shadow-xl p-1 grid grid-cols-5 gap-0.5">
            {[
              { id: 'top', label: 'Home', href: '#top', icon: IconHome },
              { id: 'builds', label: 'Builds', href: '#builds', icon: IconLayoutGrid },
              { id: 'experience', label: 'Work', href: '#experience', icon: IconBriefcase },
              { id: 'skills', label: 'Skills', href: '#skills', icon: IconSchool },
              { id: 'contact', label: 'Contact', href: '#contact', icon: IconMail },
            ].map((item) => {
              const Icon = item.icon
              const active = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(item.id, e)}
                  aria-current={active ? 'location' : undefined}
                  className={`relative flex flex-col items-center justify-center py-1.5 rounded-full text-[10px] font-medium transition-colors focus:outline-none ${
                    active
                      ? 'text-[var(--paper)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="mobile-nav-pill"
                      style={{ borderRadius: 9999 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 bg-[var(--ink)]"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4 mb-0.5" />
                  <span className="relative z-10">{item.label}</span>
                </a>
              )
            })}
          </div>
        </nav>

        <AnimatePresence>
          {copiedToast && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] text-[var(--paper)] px-4 py-2.5 text-xs font-mono shadow-lg"
            >
              <IconCheck className="w-4 h-4 text-emerald-400" />
              <span>{copiedToast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          darkMode={darkMode}
          onToggleDark={toggleDark}
          onSelectLens={() => {}}
          onSelectProject={setSelectedProject}
          onCopyEmail={copyEmail}
        />

        <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </MotionConfig>
  )
}
