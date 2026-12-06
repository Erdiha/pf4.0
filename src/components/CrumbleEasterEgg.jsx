'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IconAlertTriangle, IconSparkles, IconTool } from '@tabler/icons-react'

const STORAGE_KEY = 'erdiha-crumble-done'
// Runs once per computer via localStorage
const TESTING_ALWAYS_ENABLE = false

const EXCUSES = [
  {
    id: 'dev',
    label: "I'm a developer — I had to test it.",
    reply: "Respect. Honestly, I would've clicked it too.",
    joke: 'Good news: unlike most Friday deploys, this one has a rollback.',
  },
  {
    id: 'recruiter',
    label: "I'm checking if you can fix production.",
    reply: 'Say less. Watch this zero-downtime recovery.',
    joke: 'Bonus points: no Jira ticket or 45-minute incident call required.',
  },
  {
    id: 'impulse',
    label: 'Pure impulse. Zero regrets.',
    reply: 'At least you own it. Respect.',
    joke: 'Fun fact: 9 out of 10 engineers click buttons labeled "Do Not Press".',
  },
]

function isRectVisible(rect, vh, vw) {
  return (
    rect.width >= 2 &&
    rect.height >= 2 &&
    rect.bottom > 0 &&
    rect.top < vh &&
    rect.right > 0 &&
    rect.left < vw
  )
}

function collectCrumblePieces() {
  const main = document.querySelector('main')
  if (!main) return { pieces: [], textWrappers: [] }

  const vh = window.innerHeight
  const vw = window.innerWidth
  const pieces = []
  const textWrappers = []
  const blockEls = []

  // 1. Collect all visible cards, graphics, buttons, links, and explicit blocks so NOTHING inside them is orphaned
  const blockCandidates = Array.from(
    main.querySelectorAll(
      '[data-crumble-block="true"], article, .rounded-3xl, .rounded-\\[28px\\], .rounded-\\[26px\\], a, button, img'
    )
  )
  for (const el of blockCandidates) {
    if (el.closest('[data-crumble-ignore="true"]')) continue
    if (blockEls.some((parent) => parent.contains(el))) continue

    const rect = el.getBoundingClientRect()
    if (rect.width < 12 || rect.height < 12) continue
    if (!isRectVisible(rect, vh, vw)) continue

    blockEls.push(el)
    pieces.push({ el, kind: 'block' })
  }

  // 2. Walk EVERY visible text node inside <main> that isn't inside an already-falling block
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT
      const parent = node.parentElement
      if (!parent) return NodeFilter.FILTER_REJECT
      if (parent.closest('[data-crumble-ignore="true"]')) return NodeFilter.FILTER_REJECT
      if (parent.closest('svg, script, style, noscript, canvas, [data-crumble-block="true"]')) {
        return NodeFilter.FILTER_REJECT
      }
      if (blockEls.some((b) => b.contains(parent))) return NodeFilter.FILTER_REJECT
      return NodeFilter.FILTER_ACCEPT
    },
  })

  const visibleTextNodes = []
  let currentNode = walker.nextNode()
  while (currentNode) {
    const range = document.createRange()
    range.selectNodeContents(currentNode)
    const rect = range.getBoundingClientRect()
    if (isRectVisible(rect, vh, vw)) {
      const parent = currentNode.parentElement
      const isHeading = !!parent?.closest('h1, h2, h3')
      visibleTextNodes.push({ node: currentNode, isHeading, top: rect.top })
    }
    currentNode = walker.nextNode()
  }

  // Headings (letters) first, then top-to-bottom body text (words)
  visibleTextNodes.sort((a, b) => {
    if (a.isHeading !== b.isHeading) return a.isHeading ? -1 : 1
    return a.top - b.top
  })

  const MAX_LETTER_PIECES = 140
  const MAX_WORD_PIECES = 320
  let letterCount = 0

  for (const { node, isHeading } of visibleTextNodes) {
    const parent = node.parentNode
    if (!parent) continue

    const raw = node.nodeValue
    const tokens = raw.split(/(\s+)/)
    const wrapper = document.createElement('span')
    wrapper.setAttribute('data-crumble-text-wrapper', 'true')
    wrapper.style.display = 'contents'

    const createdSpans = []

    if (pieces.length >= MAX_WORD_PIECES) {
      // Fallback: never leave any visible text behind — wrap the whole text node as one falling chunk
      const chunkSpan = document.createElement('span')
      chunkSpan.textContent = raw
      chunkSpan.style.display = 'inline-block'
      wrapper.appendChild(chunkSpan)
      createdSpans.push({ el: chunkSpan, kind: 'word' })
    } else {
      for (const token of tokens) {
        if (!token) continue
        if (/^\s+$/.test(token)) {
          wrapper.appendChild(document.createTextNode(token))
          continue
        }

        if (isHeading && letterCount + token.length <= MAX_LETTER_PIECES) {
          const wordWrap = document.createElement('span')
          wordWrap.style.display = 'inline-block'
          wordWrap.style.whiteSpace = 'nowrap'

          for (const ch of Array.from(token)) {
            const charSpan = document.createElement('span')
            charSpan.textContent = ch
            charSpan.style.display = 'inline-block'
            wordWrap.appendChild(charSpan)
            createdSpans.push({ el: charSpan, kind: 'letter' })
            letterCount += 1
          }
          wrapper.appendChild(wordWrap)
        } else {
          const wordSpan = document.createElement('span')
          wordSpan.textContent = token
          wordSpan.style.display = 'inline-block'
          wrapper.appendChild(wordSpan)
          createdSpans.push({ el: wordSpan, kind: 'word' })
        }
      }
    }

    if (createdSpans.length > 0) {
      parent.replaceChild(wrapper, node)
      textWrappers.push({ parent, originalTextNode: node, wrapper })
      for (const item of createdSpans) {
        pieces.push(item)
      }
    }
  }

  // 3. Catch any standalone visible icons/svgs not inside an already-falling block
  const looseSvgs = Array.from(main.querySelectorAll('svg'))
  for (const svg of looseSvgs) {
    if (svg.closest('[data-crumble-ignore="true"]')) continue
    if (blockEls.some((b) => b.contains(svg))) continue
    const rect = svg.getBoundingClientRect()
    if (!isRectVisible(rect, vh, vw)) continue
    blockEls.push(svg)
    pieces.push({ el: svg, kind: 'block' })
  }

  return { pieces, textWrappers }
}

function isSpotEmpty(cx, cy, halfW, halfH) {
  const samplePoints = [
    [cx, cy],
    [cx - halfW, cy - halfH],
    [cx + halfW, cy - halfH],
    [cx - halfW, cy + halfH],
    [cx + halfW, cy + halfH],
  ]

  for (const [px, py] of samplePoints) {
    if (px < 12 || px > window.innerWidth - 12 || py < 76 || py > window.innerHeight - 16) {
      return false
    }
    const stack = document.elementsFromPoint(px, py)
    for (const el of stack) {
      if (
        el.tagName === 'HTML' ||
        el.tagName === 'BODY' ||
        el.tagName === 'CANVAS' ||
        el.id === 'top' ||
        el.tagName === 'MAIN' ||
        el.tagName === 'SECTION'
      ) {
        continue
      }
      if (el.closest('[data-crumble-ignore="true"]')) continue
      if (
        el.matches(
          'header, nav, article, h1, h2, h3, p, a, button, img, svg, ul, li, span, .rounded-3xl, .rounded-2xl, .rounded-xl, .rounded-full'
        )
      ) {
        return false
      }
    }
  }
  return true
}

function pickEmptyBadgeSpot(prevIndex = -1) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const badgeW = 196
  const badgeH = 54
  const halfW = badgeW / 2
  const halfH = badgeH / 2

  const main = document.querySelector('main')
  const mainRect = main ? main.getBoundingClientRect() : null
  const leftMargin = mainRect ? mainRect.left : 0
  const rightMargin = mainRect ? vw - mainRect.right : 0

  const candidates = []

  if (leftMargin >= badgeW + 24) {
    const lx = Math.max(16, Math.round((leftMargin - badgeW) / 2))
    candidates.push(
      { x: lx, y: Math.round(vh * 0.28), rot: -3 },
      { x: lx, y: Math.round(vh * 0.56), rot: 2.5 },
      { x: lx, y: Math.round(vh * 0.78), rot: -2 }
    )
  }
  if (rightMargin >= badgeW + 24) {
    const rx = Math.min(vw - badgeW - 16, Math.round(mainRect.right + (rightMargin - badgeW) / 2))
    candidates.push(
      { x: rx, y: Math.round(vh * 0.24), rot: 3 },
      { x: rx, y: Math.round(vh * 0.52), rot: -2.5 },
      { x: rx, y: Math.round(vh * 0.78), rot: 2 }
    )
  }

  candidates.push(
    { x: vw - badgeW - 28, y: 92, rot: 2.5 },
    { x: vw - badgeW - 28, y: Math.round(vh * 0.42), rot: -2 },
    { x: vw - badgeW - 28, y: vh - badgeH - 28, rot: -2.5 },
    { x: 24, y: vh - badgeH - 28, rot: 2.5 }
  )

  const valid = candidates
    .map((spot, idx) => ({ ...spot, idx }))
    .filter((spot) => isSpotEmpty(spot.x + halfW, spot.y + halfH, halfW - 6, halfH - 4))

  const pool =
    valid.length > 0 ? valid : [{ x: vw - badgeW - 24, y: vh - badgeH - 24, rot: -2, idx: 99 }]
  const filtered = pool.length > 1 ? pool.filter((s) => s.idx !== prevIndex) : pool
  return filtered[Math.floor(Math.random() * filtered.length)]
}

export default function CrumbleEasterEgg({ animationsEnabled = true, onRestored }) {
  const [eligible, setEligible] = useState(false)
  const [phase, setPhase] = useState('idle') // 'idle' | 'falling' | 'prompt' | 'fixing'
  const [selectedExcuse, setSelectedExcuse] = useState(null)
  const [fixStatus, setFixStatus] = useState('')
  const [spot, setSpot] = useState(null)
  const itemsRef = useRef([])
  const textWrappersRef = useRef([])
  const rafRef = useRef(null)
  const promptTimerRef = useRef(null)
  const fixTimersRef = useRef([])
  const prevOverflowRef = useRef(null)
  const prevUserSelectRef = useRef(null)
  const prevSpotIdxRef = useRef(-1)

  const unwrapTextNodes = useCallback(() => {
    const wrappers = textWrappersRef.current
    for (let i = wrappers.length - 1; i >= 0; i--) {
      const { parent, originalTextNode, wrapper } = wrappers[i]
      if (parent && wrapper && wrapper.parentNode === parent) {
        parent.replaceChild(originalTextNode, wrapper)
      }
    }
    textWrappersRef.current = []
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (TESTING_ALWAYS_ENABLE) {
      setEligible(true)
      return
    }
    try {
      if (window.localStorage.getItem(STORAGE_KEY) !== '1') {
        setEligible(true)
      }
    } catch {
      setEligible(true)
    }
  }, [])

  useEffect(() => {
    if (!eligible || !animationsEnabled || phase !== 'idle') return
    if (typeof window === 'undefined' || window.innerWidth < 768) return

    const placeBadge = () => {
      if (window.innerWidth < 768) {
        setSpot(null)
        return
      }
      const next = pickEmptyBadgeSpot(prevSpotIdxRef.current)
      prevSpotIdxRef.current = next.idx
      setSpot(next)
    }

    const initialTimer = setTimeout(placeBadge, 900)
    const relocateInterval = setInterval(placeBadge, 9000)
    window.addEventListener('resize', placeBadge)

    return () => {
      clearTimeout(initialTimer)
      clearInterval(relocateInterval)
      window.removeEventListener('resize', placeBadge)
    }
  }, [eligible, animationsEnabled, phase])

  // Unmount-only cleanup (never tied to [phase])
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      if (promptTimerRef.current) clearTimeout(promptTimerRef.current)
      fixTimersRef.current.forEach((t) => clearTimeout(t))
      fixTimersRef.current = []
      unwrapTextNodes()
      if (prevOverflowRef.current !== null) {
        document.documentElement.style.overflow = prevOverflowRef.current
      }
      if (prevUserSelectRef.current !== null) {
        document.body.style.userSelect = prevUserSelectRef.current
      }
    }
  }, [unwrapTextNodes])

  const triggerCrumble = useCallback(() => {
    if (phase !== 'idle' || typeof window === 'undefined' || window.innerWidth < 768) return

    try {
      window.getSelection?.()?.removeAllRanges?.()
    } catch {}

    prevOverflowRef.current = document.documentElement.style.overflow
    prevUserSelectRef.current = document.body.style.userSelect
    document.documentElement.style.overflow = 'hidden'
    document.body.style.userSelect = 'none'
    setSelectedExcuse(null)
    setFixStatus('')
    setPhase('falling')

    window.dispatchEvent(new CustomEvent('erdiha-crumble'))

    const { pieces, textWrappers } = collectCrumblePieces()
    textWrappersRef.current = textWrappers

    const vh = window.innerHeight
    const vw = window.innerWidth

    const bodies = pieces.map(({ el, kind }, idx) => {
      const rect = el.getBoundingClientRect()
      const prevStyle = {
        transform: el.style.transform,
        transition: el.style.transition,
        willChange: el.style.willChange,
        pointerEvents: el.style.pointerEvents,
      }

      el.style.transition = 'none'
      el.style.willChange = 'transform'
      el.style.pointerEvents = 'none'

      const isTextPiece = kind === 'letter' || kind === 'word'
      const pileJitter = isTextPiece
        ? (idx % 7) * 6 + Math.random() * 14
        : (idx % 5) * 14 + Math.random() * 20

      // Tall cards sink down into the bottom rubble pile so the screen clears out cleanly
      const visiblePileHeight = Math.min(rect.height, 130)
      const maxDrop = Math.max(24, vh - rect.top - visiblePileHeight - 10 - pileJitter)

      const driftRoom = Math.max(18, Math.min(rect.left, vw - rect.right))
      const maxDriftSpeed = isTextPiece
        ? Math.min(4.8, driftRoom * 0.05)
        : Math.min(3.2, driftRoom * 0.035)
      const vx = (Math.random() - 0.5) * 2 * maxDriftSpeed

      return {
        el,
        kind,
        prevStyle,
        x: 0,
        y: 0,
        vx,
        vy: isTextPiece ? -2.2 - Math.random() * 3.8 : -1.0 - Math.random() * 2.0,
        rot: 0,
        vrot: (Math.random() - 0.5) * (kind === 'letter' ? 11 : kind === 'word' ? 7 : 2.6),
        floorY: maxDrop,
        delay: Math.random() * 0.34 + (1 - Math.min(1, Math.max(0, rect.top / vh))) * 0.14,
        settled: false,
      }
    })

    itemsRef.current = bodies
    const startTime = performance.now()
    let lastTime = startTime

    if (promptTimerRef.current) clearTimeout(promptTimerRef.current)
    promptTimerRef.current = setTimeout(() => {
      promptTimerRef.current = null
      setPhase((curr) => (curr === 'falling' ? 'prompt' : curr))
    }, 1500)

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      const elapsed = (now - startTime) / 1000
      const scale = dt * 60
      let anyMoving = false

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i]
        if (elapsed < b.delay) {
          anyMoving = true
          continue
        }
        if (b.settled) continue

        b.vy += 0.96 * scale
        b.x += b.vx * scale
        b.y += b.vy * scale
        b.rot += b.vrot * scale

        if (b.y >= b.floorY) {
          b.y = b.floorY
          b.vy = -b.vy * (b.kind === 'block' ? 0.22 : 0.32)
          b.vx *= 0.74
          b.vrot *= 0.6
          if (Math.abs(b.vy) < 0.85 && Math.abs(b.vx) < 0.25) {
            b.vy = 0
            b.vx = 0
            b.vrot = 0
            b.settled = true
          }
        }

        if (!b.settled) anyMoving = true
        b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.rot.toFixed(1)}deg)`
      }

      if (anyMoving && elapsed < 3.8) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        rafRef.current = null
      }
    }

    rafRef.current = requestAnimationFrame(step)
  }, [phase])

  const handleFix = useCallback(() => {
    if (phase !== 'prompt') return
    setPhase('fixing')
    setFixStatus('Sweeping up loose letters & pixels...')

    if (promptTimerRef.current) {
      clearTimeout(promptTimerRef.current)
      promptTimerRef.current = null
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }

    window.dispatchEvent(new CustomEvent('erdiha-crumble-fix'))

    const bodies = itemsRef.current
    bodies.forEach((b, idx) => {
      const delayMs = Math.min(260, (idx % 24) * 11)
      b.el.style.transition = `transform 760ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`
      b.el.style.transform = 'translate3d(0px, 0px, 0px) rotate(0deg)'
    })

    const t1 = setTimeout(() => setFixStatus('Re-attaching CSS & restoring dignity...'), 420)
    const t2 = setTimeout(() => {
      bodies.forEach((b) => {
        if (b.kind === 'block') {
          b.el.style.transform = b.prevStyle.transform
          b.el.style.transition = b.prevStyle.transition
          b.el.style.willChange = b.prevStyle.willChange
          b.el.style.pointerEvents = b.prevStyle.pointerEvents
        }
      })
      itemsRef.current = []
      unwrapTextNodes()

      if (prevOverflowRef.current !== null) {
        document.documentElement.style.overflow = prevOverflowRef.current
        prevOverflowRef.current = null
      }
      if (prevUserSelectRef.current !== null) {
        document.body.style.userSelect = prevUserSelectRef.current
        prevUserSelectRef.current = null
      }

      if (!TESTING_ALWAYS_ENABLE) {
        try {
          window.localStorage.setItem(STORAGE_KEY, '1')
        } catch {}
      }

      setPhase('idle')
      setEligible(TESTING_ALWAYS_ENABLE)
      setFixStatus('')
      if (onRestored) onRestored()
    }, 1080)

    fixTimersRef.current = [t1, t2]
  }, [phase, onRestored, unwrapTextNodes])

  // Lock all scrolling (wheel, touch, scroll keys) while crumbled until rebuilt
  useEffect(() => {
    if (phase === 'idle') return
    const blockScroll = (e) => {
      e.preventDefault()
    }
    const blockScrollKeys = (e) => {
      const scrollKeys = [' ', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End']
      if (scrollKeys.includes(e.key)) {
        e.preventDefault()
      }
    }
    window.addEventListener('wheel', blockScroll, { passive: false })
    window.addEventListener('touchmove', blockScroll, { passive: false })
    window.addEventListener('keydown', blockScrollKeys, { passive: false })
    return () => {
      window.removeEventListener('wheel', blockScroll)
      window.removeEventListener('touchmove', blockScroll)
      window.removeEventListener('keydown', blockScrollKeys)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'prompt' || !selectedExcuse) return
    const onKey = (e) => {
      if (e.key.toLowerCase() === 'r' || e.key === 'Enter') {
        e.preventDefault()
        handleFix()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, selectedExcuse, handleFix])

  if (!animationsEnabled || (!eligible && phase === 'idle')) return null

  return (
    <>
      <AnimatePresence mode="wait">
        {phase === 'idle' && spot && (
          <motion.button
            key={`${spot.x}-${spot.y}`}
            type="button"
            data-crumble-ignore="true"
            onClick={triggerCrumble}
            initial={{ opacity: 0, scale: 0.8, rotate: spot.rot - 4 }}
            animate={{ opacity: 1, scale: 1, rotate: spot.rot }}
            exit={{ opacity: 0, scale: 0.78 }}
            whileHover={{ scale: 1.05, rotate: 0 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            style={{
              left: spot.x,
              top: spot.y,
              backgroundImage:
                'repeating-linear-gradient(-45deg, rgba(245, 158, 11, 0.85) 0px, rgba(245, 158, 11, 0.85) 5px, #27272a 5px, #27272a 10px)',
            }}
            className="hidden md:inline-flex group fixed z-30 p-[2.5px] rounded-xl shadow-[0_12px_26px_-10px_rgba(0,0,0,0.42),0_0_16px_-6px_rgba(245,158,11,0.4)] cursor-pointer select-none"
          >
            <span className="relative flex items-center gap-2.5 px-3.5 py-2 rounded-[9.5px] bg-[#18181b] text-stone-100 border border-white/10">
              <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/40">
                <span className="animate-ping absolute inline-flex h-5 w-5 rounded-full bg-amber-400/40 opacity-45" />
                <svg
                  viewBox="0 0 24 24"
                  className="relative h-4 w-4 transition-transform duration-500 group-hover:rotate-90"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="2.35" />
                  <path d="M12 12 L8.3 5.5 A7.5 7.5 0 0 1 15.7 5.5 Z" />
                  <path d="M12 12 L19.4 12.1 A7.5 7.5 0 0 1 15.7 18.5 Z" />
                  <path d="M12 12 L8.3 18.5 A7.5 7.5 0 0 1 4.6 12.1 Z" />
                </svg>
              </span>

              <span className="flex flex-col items-start leading-tight text-left pr-0.5">
                <span className="text-[9px] font-mono font-semibold uppercase tracking-[0.16em] text-amber-400/85">
                  Caution
                </span>
                <span className="text-[13px] font-display font-semibold tracking-tight text-white">
                  Do not click me
                </span>
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Full-screen click & interaction shield while crumbled until rebuilt */}
      {phase !== 'idle' && (
        <div
          aria-hidden="true"
          data-crumble-ignore="true"
          onPointerDown={(e) => {
            e.preventDefault()
            e.stopPropagation()
          }}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
          }}
          className="fixed inset-0 z-50 cursor-default"
        />
      )}

      <AnimatePresence>
        {(phase === 'prompt' || phase === 'fixing') && (
          <motion.div
            data-crumble-ignore="true"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[18vh] z-[60] flex justify-center px-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-md rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] p-6 sm:p-7 shadow-2xl space-y-5">
              {phase === 'fixing' ? (
                <div className="py-4 text-center space-y-3">
                  <div className="mx-auto h-10 w-10 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center animate-spin">
                    <IconTool className="w-5 h-5" />
                  </div>
                  <div className="font-display text-lg font-bold text-[var(--ink)]">
                    Rebuilding portfolio...
                  </div>
                  <div className="text-xs font-mono text-[var(--ink-muted)]">{fixStatus}</div>
                </div>
              ) : !selectedExcuse ? (
                <>
                  <div className="text-center space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-[11px] font-mono font-semibold uppercase tracking-wider">
                      <IconAlertTriangle className="w-3.5 h-3.5" />
                      <span>Warning Ignored</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
                      I told you not to click that.
                    </h3>
                    <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                      Before I put everything back together, be honest—why did you click it?
                    </p>
                  </div>

                  <div className="space-y-2">
                    {EXCUSES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedExcuse(item)}
                        className="w-full text-left px-4 py-3 rounded-2xl border border-[var(--hairline)] bg-[var(--paper)] hover:border-[var(--accent)] hover:bg-[var(--surface-muted)] text-sm font-medium text-[var(--ink)] transition-colors flex items-center justify-between gap-2"
                      >
                        <span>{item.label}</span>
                        <span className="text-xs font-mono text-[var(--ink-muted)]">→</span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-semibold uppercase tracking-wider">
                    <IconSparkles className="w-3.5 h-3.5" />
                    <span>Fair Enough</span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)]">
                      {selectedExcuse.reply}
                    </h3>
                    <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                      {selectedExcuse.joke}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleFix}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[var(--accent)] text-white dark:text-stone-950 font-semibold text-sm hover:opacity-95 transition shadow-sm"
                  >
                    <IconSparkles className="w-4 h-4" />
                    <span>Rebuild Everything</span>
                    <kbd className="ml-1 px-1.5 py-0.5 rounded bg-black/15 text-[10px] font-mono">
                      R
                    </kbd>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
