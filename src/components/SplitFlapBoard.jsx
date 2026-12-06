'use client'

import React, { useState, useEffect, useRef } from 'react'

const ALPHABET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·-/+>'

function padText(text, length) {
  const clean = String(text || '')
    .toUpperCase()
    .slice(0, length)
  return clean.padEnd(length, ' ')
}

function FlapTile({ targetChar, delayMs, animationsEnabled = true }) {
  const [displayChar, setDisplayChar] = useState(targetChar)
  const [flippingChar, setFlippingChar] = useState(null)
  const [flipKey, setFlipKey] = useState(0)
  const currentCharRef = useRef(targetChar)
  const prevTargetRef = useRef(targetChar)

  useEffect(() => {
    if (prevTargetRef.current === targetChar) return
    prevTargetRef.current = targetChar

    if (
      !animationsEnabled ||
      (typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      currentCharRef.current = targetChar
      setDisplayChar(targetChar)
      setFlippingChar(null)
      return
    }

    let cancelled = false
    let stepTimer = null
    let clearLeafTimer = null

    const startTimer = setTimeout(() => {
      if (cancelled) return
      const steps = 3 + Math.floor(Math.random() * 3)
      let currentStep = 0

      const tick = () => {
        if (cancelled) return
        currentStep += 1
        const outgoing = currentCharRef.current
        const nextChar =
          currentStep >= steps
            ? targetChar
            : ALPHABET[Math.floor(Math.random() * ALPHABET.length)]

        setFlippingChar(outgoing)
        setFlipKey((k) => k + 1)
        currentCharRef.current = nextChar
        setDisplayChar(nextChar)

        if (currentStep >= steps) {
          clearLeafTimer = setTimeout(() => {
            if (!cancelled) setFlippingChar(null)
          }, 240)
          return
        }
        stepTimer = setTimeout(tick, 95)
      }

      tick()
    }, delayMs)

    return () => {
      cancelled = true
      clearTimeout(startTimer)
      clearTimeout(stepTimer)
      clearTimeout(clearLeafTimer)
    }
  }, [targetChar, delayMs, animationsEnabled])

  const tileSurface =
    'bg-gradient-to-b from-[#292524] via-[#1c1917] to-[#141417] dark:from-[#27272a] dark:via-[#18181b] dark:to-[#111113] border border-white/15'

  return (
    <span
      style={{ perspective: '220px' }}
      className="relative inline-flex items-center justify-center w-[17px] h-[25px] sm:w-[21px] sm:h-[30px] select-none shrink-0"
    >
      <span
        className={`relative w-full h-full rounded-[5px] ${tileSurface} text-[#f8fafc] font-mono text-[11px] sm:text-[13px] font-semibold tracking-tight flex items-center justify-center shadow-[0_2px_0_rgba(148,163,184,0.16),0_3px_5px_rgba(0,0,0,0.45)]`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] rounded-t-[4px] bg-white/[0.08] border-b border-black/40"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[1px] left-[4px] w-[2px] h-[2px] rounded-full bg-slate-300/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[1px] right-[4px] w-[2px] h-[2px] rounded-full bg-slate-300/35"
        />

        <span className="relative z-10 leading-none pt-[1px]">
          {displayChar === ' ' ? '\u00A0' : displayChar}
        </span>

        {flippingChar !== null && (
          <span
            key={flipKey}
            aria-hidden="true"
            className={`cal-flip-leaf pointer-events-none absolute inset-0 rounded-[5px] ${tileSurface} text-[#f8fafc] font-mono text-[11px] sm:text-[13px] font-semibold flex items-center justify-center z-20 shadow-md`}
          >
            <span className="leading-none pt-[1px]">
              {flippingChar === ' ' ? '\u00A0' : flippingChar}
            </span>
          </span>
        )}
      </span>
    </span>
  )
}

export default function SplitFlapBoard({
  text,
  columns = 20,
  onClick,
  label = 'LIVE',
  animationsEnabled = true,
}) {
  const padded = padText(text, columns)

  return (
    <button
      type="button"
      onClick={onClick}
      title="Tap to flip board"
      className="group inline-flex flex-col sm:flex-row sm:items-center gap-2 rounded-2xl border border-stone-700/70 bg-[#111113] dark:bg-[#09090b] px-3 py-2 sm:px-3.5 sm:py-2 shadow-[inset_0_2px_6px_rgba(0,0,0,0.55)] hover:border-[var(--accent)]/60 transition-colors max-w-full overflow-hidden text-left"
    >
      <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-mono font-semibold uppercase tracking-widest text-[#fbbf24] shrink-0 px-0.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#fbbf24]" />
        <span>{label}</span>
      </span>
      <span className="inline-flex items-center gap-[3px] sm:gap-[4px] overflow-hidden">
        {Array.from(padded).map((ch, idx) => (
          <FlapTile
            key={idx}
            targetChar={ch}
            delayMs={idx * 26}
            animationsEnabled={animationsEnabled}
          />
        ))}
      </span>
    </button>
  )
}
