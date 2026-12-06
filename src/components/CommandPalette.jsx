'use client'

import React, { useState, useEffect, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  IconSearch,
  IconX,
  IconArrowUpRight,
  IconDownload,
  IconCopy,
  IconSun,
  IconMoon,
  IconCornerDownLeft,
} from '@tabler/icons-react'
import { PROFILE, PROJECTS as LEGACY_PROJECTS } from '../data/portfolio'
import { SYSTEMS_AND_FLAGSHIP_PROJECTS } from '../data/systemsLab'

const PROJECTS = [
  ...SYSTEMS_AND_FLAGSHIP_PROJECTS,
  ...LEGACY_PROJECTS.filter((p) => p.previewType === 'image'),
]

export default function CommandPalette({
  open,
  onClose,
  darkMode,
  onToggleDark,
  onSelectProject,
  onCopyEmail,
}) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const items = useMemo(() => {
    const actions = [
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Updated Resume (PDF)',
        meta: 'resume.pdf',
        icon: IconDownload,
        run: () => {
          const a = document.createElement('a')
          a.href = PROFILE.resumeUrl
          a.download = 'Erdi_Haciogullari_Resume.pdf'
          a.click()
          onClose()
        },
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: `Copy Email (${PROFILE.email})`,
        meta: 'Clipboard',
        icon: IconCopy,
        run: () => {
          onCopyEmail()
          onClose()
        },
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        meta: 'Theme',
        icon: darkMode ? IconSun : IconMoon,
        run: () => {
          onToggleDark()
          onClose()
        },
      },
    ]

    const sections = [
      { id: 'sec-builds', label: 'Shipped Systems & Projects', href: '#builds' },
      { id: 'sec-experience', label: 'Experience Timeline', href: '#experience' },
      { id: 'sec-workflow', label: 'How I Build', href: '#workflow' },
      { id: 'sec-skills', label: 'Skills, UCLA Education & Languages', href: '#skills' },
      { id: 'sec-contact', label: 'Resume & Direct Contact', href: '#contact' },
    ].map((s) => ({
      id: s.id,
      group: 'Jump To Section',
      label: s.label,
      meta: s.href,
      icon: IconCornerDownLeft,
      run: () => {
        document.querySelector(s.href)?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    }))

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Shipped Projects',
      label: `${p.title} — ${p.tagline}`,
      meta: p.stack.slice(0, 2).join(' · '),
      icon: IconArrowUpRight,
      run: () => {
        onSelectProject(p)
        onClose()
      },
    }))

    const all = [...actions, ...sections, ...projectItems]
    const q = query.trim().toLowerCase()
    if (!q) return all
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    )
  }, [query, darkMode, onToggleDark, onSelectProject, onCopyEmail, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-start justify-center sm:pt-[12vh] p-3"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--hairline)]">
              <IconSearch className="w-4 h-4 text-[var(--ink-muted)] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, sections, or quick actions..."
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
              >
                <IconX className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
              {items.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--ink-muted)]">
                  No matches for &ldquo;{query}&rdquo;
                </div>
              ) : (
                items.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[var(--surface-muted)] transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-[var(--surface-muted)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)] flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[var(--ink)] truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] font-mono text-[var(--ink-muted)]">
                            {item.group}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-[var(--ink-muted)] shrink-0 hidden sm:inline">
                        {item.meta}
                      </span>
                    </button>
                  )
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
