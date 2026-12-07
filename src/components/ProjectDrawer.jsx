'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  IconX,
  IconArrowUpRight,
  IconBrandGithub,
  IconCheck,
  IconPlayerPlay,
  IconPhoto,
  IconMail,
} from '@tabler/icons-react'
import { PROFILE } from '../data/portfolio'
import ProjectPreviewGraphic from './ProjectPreviewGraphic'

export default function ProjectDrawer({ project, onClose }) {
  const [showVideo, setShowVideo] = useState(false)
  const closeRef = useRef(null)

  useEffect(() => {
    setShowVideo(false)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevFocus = document.activeElement
    document.documentElement.style.overflow = 'hidden'
    const focusTimer = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 30)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(focusTimer)
      document.documentElement.style.overflow = prevHtmlOverflow
      window.removeEventListener('keydown', onKey)
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus({ preventScroll: true })
      }
    }
  }, [project, onClose])

  const hasVideo = Boolean(project?.demoVideo)
  const hasLiveUrl = Boolean(project?.liveUrl)
  const hasRepoUrl = Boolean(project?.repoUrl)
  const extraLinks = Array.isArray(project?.demoLinks) ? project.demoLinks : []
  const mailtoDemo = project
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Live Demo Request — ${project.title}`)}`
    : ''

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="shrink-0 flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--hairline)] bg-[var(--surface)]">
              <div className="flex items-center gap-2 min-w-0 text-xs font-mono">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-medium shrink-0">
                  {project.badge}
                </span>
                <span className="text-[var(--ink-muted)] truncate hidden sm:inline">
                  {project.category} · {project.year}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {hasVideo && (
                  <button
                    type="button"
                    onClick={() => setShowVideo((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent)] text-white dark:text-stone-950 text-xs font-semibold hover:opacity-95 transition"
                  >
                    {showVideo ? (
                      <>
                        <IconPhoto className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </>
                    ) : (
                      <>
                        <IconPlayerPlay className="w-3.5 h-3.5" />
                        <span>Watch Demo</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[var(--hairline)] bg-[var(--surface-muted)]/70 hover:bg-[var(--surface-muted)] text-xs font-mono text-[var(--ink)] transition"
                >
                  <span className="hidden sm:inline text-[var(--ink-muted)]">ESC</span>
                  <IconX className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="relative h-52 sm:h-64 w-full overflow-hidden border-b border-[var(--hairline)] bg-black">
                {hasVideo && showVideo ? (
                  <video
                    key={project.demoVideo}
                    src={project.demoVideo}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-contain bg-black"
                  />
                ) : (
                  <>
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <ProjectPreviewGraphic type={project.previewType} />
                    )}
                    {hasVideo && (
                      <button
                        type="button"
                        onClick={() => setShowVideo(true)}
                        className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/80 hover:bg-black text-white text-xs font-semibold backdrop-blur-md border border-white/15 shadow-lg transition"
                      >
                        <IconPlayerPlay className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span>Play Demo Clip</span>
                      </button>
                    )}
                  </>
                )}
              </div>

              <div className="p-5 sm:p-7 space-y-5">
                <div className="space-y-1.5">
                  <div className="text-xs font-mono text-[var(--ink-muted)]">
                    {project.role} · {project.year}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
                    Highlights
                  </div>
                  <ul className="space-y-2">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink)] leading-relaxed"
                      >
                        <span className="mt-1 h-4 w-4 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                          <IconCheck className="w-2.5 h-2.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                    Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-[var(--surface-muted)] border border-[var(--hairline)] text-xs font-mono text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="shrink-0 flex flex-wrap gap-2.5 px-5 sm:px-7 py-4 border-t border-[var(--hairline)] bg-[var(--surface)]">
              {hasLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--ink)] text-[var(--paper)] font-semibold text-sm hover:opacity-90 transition"
                >
                  <span>Open Live Product</span>
                  <IconArrowUpRight className="w-4 h-4" />
                </a>
              )}

              {hasVideo && !showVideo && (
                <button
                  type="button"
                  onClick={() => setShowVideo(true)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent)] text-white dark:text-stone-950 font-semibold text-sm hover:opacity-95 transition"
                >
                  <IconPlayerPlay className="w-4 h-4" />
                  <span>Watch Demo</span>
                </button>
              )}

              {extraLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)] font-semibold text-sm hover:bg-[var(--surface-muted)] transition"
                >
                  <span>{link.label}</span>
                  <IconArrowUpRight className="w-4 h-4" />
                </a>
              ))}

              {hasRepoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)] font-semibold text-sm hover:bg-[var(--surface-muted)] transition"
                >
                  <IconBrandGithub className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
              )}

              {!hasLiveUrl && !hasVideo && (
                <a
                  href={mailtoDemo}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--ink)] text-[var(--paper)] font-semibold text-sm hover:opacity-90 transition"
                >
                  <IconMail className="w-4 h-4" />
                  <span>Request Live Walkthrough</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
