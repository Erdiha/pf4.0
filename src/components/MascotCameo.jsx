'use client'

import React, { useEffect, useRef } from 'react'

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function drawPaw(ctx, x, y, scale = 1, angle = 0) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(scale, scale)

  const grad = ctx.createRadialGradient(-2, -2, 1, 0, 0, 8)
  grad.addColorStop(0, '#ffffff')
  grad.addColorStop(0.55, '#e2e8f0')
  grad.addColorStop(1, '#64748b')
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.ellipse(0, 0, 6.5, 4.4, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = 'rgba(15, 23, 42, 0.28)'
  ctx.lineWidth = 0.9
  ctx.stroke()

  ctx.strokeStyle = 'rgba(71, 85, 105, 0.45)'
  ctx.lineWidth = 0.8
  ctx.beginPath()
  ctx.moveTo(-2.2, -1)
  ctx.lineTo(-2.2, 3.2)
  ctx.moveTo(2.2, -1)
  ctx.lineTo(2.2, 3.2)
  ctx.stroke()

  ctx.restore()
}

let lastMascotPos = null

function drawCameoHead(ctx, x, y, opts) {
  const {
    scale = 0.84,
    tilt = 0,
    lookX = 0,
    lookY = 0,
    whistling = false,
    winking = false,
    happy = false,
    cheeky = false,
    tongueP = 0,
    shades = false,
    t = 0,
    alpha = 1,
    walking = false,
    walkPhase = 0,
    upsideDown = false,
    skipTrack = false,
  } = opts

  if (!skipTrack && alpha > 0.05) {
    lastMascotPos = { x, y, scale }
  }

  const antennaSway = Math.sin(t * 7.2) * 0.15

  ctx.save()
  ctx.globalAlpha = alpha
  ctx.translate(x, y)
  ctx.scale(scale, scale)

  if (walking) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'
    ctx.beginPath()
    ctx.ellipse(0, 27, 17, 4, 0, 0, Math.PI * 2)
    ctx.fill()

    const stepL = Math.sin(walkPhase) * 4.5
    const stepR = Math.sin(walkPhase + Math.PI) * 4.5
    ctx.fillStyle = '#475569'
    ctx.beginPath()
    ctx.ellipse(-7 + stepL * 0.5, 23.5 + Math.max(0, -stepL * 0.35), 5.5, 3.2, 0, 0, Math.PI * 2)
    ctx.ellipse(7 + stepR * 0.5, 23.5 + Math.max(0, -stepR * 0.35), 5.5, 3.2, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.rotate(tilt + (upsideDown ? Math.PI : 0))

  const drawAntenna = (side) => {
    ctx.save()
    ctx.translate(side * 10, -19)
    ctx.rotate(side * 0.28 + antennaSway * side)
    ctx.strokeStyle = '#cbd5e1'
    ctx.lineWidth = 2.4
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(0, 2)
    ctx.quadraticCurveTo(side * 3, -6, side * 5, -11)
    ctx.stroke()

    const orbGrad = ctx.createRadialGradient(side * 4 - 1.2, -13.5, 0.8, side * 5, -12, 5.4)
    orbGrad.addColorStop(0, '#fffbeb')
    orbGrad.addColorStop(0.42, '#fbbf24')
    orbGrad.addColorStop(1, '#d96b08')
    ctx.fillStyle = orbGrad
    ctx.beginPath()
    ctx.arc(side * 5, -12, 4.4, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  drawAntenna(-1)
  drawAntenna(1)

  const headGrad = ctx.createRadialGradient(-8, -9, 3, 0, 0, 26)
  headGrad.addColorStop(0, '#ffffff')
  headGrad.addColorStop(0.48, '#e2e8f0')
  headGrad.addColorStop(0.84, '#94a3b8')
  headGrad.addColorStop(1, '#475569')
  ctx.fillStyle = headGrad
  ctx.beginPath()
  ctx.arc(0, 0, 23, 0, Math.PI * 2)
  ctx.fill()

  const rimGrad = ctx.createLinearGradient(-16, -18, 16, 18)
  rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.72)')
  rimGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0)')
  rimGrad.addColorStop(1, 'rgba(248, 152, 8, 0.35)')
  ctx.strokeStyle = rimGrad
  ctx.lineWidth = 1.4
  ctx.beginPath()
  ctx.arc(0, 0, 22.3, 0, Math.PI * 2)
  ctx.stroke()

  const visorGrad = ctx.createLinearGradient(0, -11, 0, 12)
  visorGrad.addColorStop(0, '#171717')
  visorGrad.addColorStop(0.6, '#1c1917')
  visorGrad.addColorStop(1, '#292524')
  ctx.fillStyle = visorGrad
  drawRoundedRect(ctx, -16, -10.5, 32, 21.5, 10.5)
  ctx.fill()

  const sheenGrad = ctx.createLinearGradient(-12, -10, 6, -1)
  sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0.3)')
  sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = sheenGrad
  drawRoundedRect(ctx, -13.5, -9, 27, 7.5, 3.75)
  ctx.fill()

  if (shades) {
    ctx.fillStyle = '#09090b'
    ctx.strokeStyle = '#f89808'
    ctx.lineWidth = 1.2
    drawRoundedRect(ctx, -13 + lookX * 0.5, -6 + lookY * 0.5, 11.5, 6.8, 2.2)
    ctx.fill()
    ctx.stroke()
    drawRoundedRect(ctx, 1.5 + lookX * 0.5, -6 + lookY * 0.5, 11.5, 6.8, 2.2)
    ctx.fill()
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(-1.5 + lookX * 0.5, -3.5 + lookY * 0.5)
    ctx.lineTo(1.5 + lookX * 0.5, -3.5 + lookY * 0.5)
    ctx.stroke()

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)'
    ctx.lineWidth = 1.1
    ctx.beginPath()
    ctx.moveTo(-10.5 + lookX * 0.5, -4.5 + lookY * 0.5)
    ctx.lineTo(-7.5 + lookX * 0.5, -1.5 + lookY * 0.5)
    ctx.moveTo(4 + lookX * 0.5, -4.5 + lookY * 0.5)
    ctx.lineTo(7 + lookX * 0.5, -1.5 + lookY * 0.5)
    ctx.stroke()
  } else {
    ctx.strokeStyle = '#fbbf24'
    ctx.fillStyle = '#fbbf24'
    ctx.lineWidth = 2.3
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    const drawChevronEye = (cx, dir) => {
      const ex = cx + lookX * 0.4
      const ey = -1.9 + lookY * 0.4
      ctx.beginPath()
      ctx.moveTo(ex - dir * 2.4, ey - 2.1)
      ctx.lineTo(ex + dir * 2.1, ey)
      ctx.lineTo(ex - dir * 2.4, ey + 2.1)
      ctx.stroke()
    }

    const drawEye = (cx, isClosed) => {
      const ex = cx + lookX
      const ey = -2 + lookY
      if (isClosed) {
        ctx.beginPath()
        ctx.arc(ex, ey + 0.8, 3.1, Math.PI * 1.12, Math.PI * 1.88)
        ctx.stroke()
      } else {
        ctx.fillStyle = '#fbbf24'
        ctx.beginPath()
        ctx.arc(ex, ey, 2.9, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(ex - 0.9, ey - 1, 1.05, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    if (cheeky) {
      drawChevronEye(-6.2, 1)
      drawChevronEye(6.2, -1)
    } else {
      drawEye(-6.2, happy)
      drawEye(6.2, happy || winking)
    }
  }

  ctx.strokeStyle = '#fde68a'
  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  if (tongueP > 0.04) {
    ctx.beginPath()
    ctx.moveTo(-5 + lookX * 0.4, 2.5)
    ctx.quadraticCurveTo(lookX * 0.4, 4.0, 5 + lookX * 0.4, 2.5)
    ctx.stroke()

    const wiggle = Math.sin(t * 23) * 1.4 * tongueP
    const len = 7.2 * tongueP
    const tw = 3.4
    const mx = lookX * 0.4

    ctx.save()
    const tGrad = ctx.createLinearGradient(mx, 2.6, mx, 3 + len)
    tGrad.addColorStop(0, '#fb7185')
    tGrad.addColorStop(0.55, '#f43f5e')
    tGrad.addColorStop(1, '#fda4af')
    ctx.fillStyle = tGrad
    ctx.strokeStyle = '#881337'
    ctx.lineWidth = 0.85
    ctx.beginPath()
    ctx.moveTo(mx - tw, 2.8)
    ctx.quadraticCurveTo(mx - tw - 0.3 + wiggle * 0.5, 2.8 + len * 0.66, mx + wiggle, 2.8 + len)
    ctx.quadraticCurveTo(mx + tw + 0.3 + wiggle * 0.5, 2.8 + len * 0.66, mx + tw, 2.8)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()

    if (tongueP > 0.35) {
      ctx.strokeStyle = 'rgba(136, 19, 55, 0.45)'
      ctx.lineWidth = 0.8
      ctx.beginPath()
      ctx.moveTo(mx, 3.2)
      ctx.lineTo(mx + wiggle * 0.65, 2.8 + len * 0.68)
      ctx.stroke()
    }
    ctx.restore()
  } else if (whistling) {
    const pulse = 2.1 + Math.sin(t * 10) * 0.45
    ctx.beginPath()
    ctx.arc(lookX * 0.8, 4.2, pulse, 0, Math.PI * 2)
    ctx.stroke()
  } else {
    ctx.beginPath()
    ctx.arc(lookX * 0.5, 2.4, 4.2, 0.14 * Math.PI, 0.86 * Math.PI)
    ctx.stroke()
  }

  ctx.fillStyle = 'rgba(244, 114, 182, 0.44)'
  ctx.beginPath()
  ctx.ellipse(-10.8, 2.8, 2.4, 1.4, 0, 0, Math.PI * 2)
  ctx.ellipse(10.8, 2.8, 2.4, 1.4, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

function hasDirectTextNode(el) {
  if (!el || !el.childNodes) return false
  for (let i = 0; i < el.childNodes.length; i++) {
    const n = el.childNodes[i]
    if (n.nodeType === 3 && n.textContent && n.textContent.trim().length > 0) return true
  }
  return false
}

function isBgSpotEmpty(cx, cy, radius = 48) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  if (cx < 72 || cx > vw - 72 || cy < 112 || cy > vh - 92) return false

  const d = radius * 0.72
  const pts = [
    [cx, cy],
    [cx - radius, cy],
    [cx + radius, cy],
    [cx, cy - radius],
    [cx, cy + radius],
    [cx - d, cy - d],
    [cx + d, cy - d],
    [cx - d, cy + d],
    [cx + d, cy + d],
  ]

  for (let i = 0; i < pts.length; i++) {
    const [px, py] = pts[i]
    const stack = document.elementsFromPoint(px, py)
    for (let j = 0; j < stack.length; j++) {
      const el = stack[j]
      const tag = el.tagName
      if (
        tag === 'HTML' ||
        tag === 'BODY' ||
        tag === 'CANVAS' ||
        el.id === 'top' ||
        tag === 'MAIN' ||
        tag === 'SECTION'
      ) {
        continue
      }
      if (
        el.matches(
          '[data-crumble-ignore="true"], header, nav, footer, article, h1, h2, h3, h4, h5, h6, p, a, button, input, textarea, select, label, img, svg, ul, ol, li, dl, dt, dd, kbd, code, [role="button"], [role="dialog"], .rounded-3xl, .rounded-2xl, .rounded-xl, .rounded-full'
        )
      ) {
        return false
      }
      if (hasDirectTextNode(el)) return false
    }
  }
  return true
}

function pickEmptyBgSpot(width, height, avoidSpot = null) {
  const main = document.querySelector('main')
  const mr = main ? main.getBoundingClientRect() : null
  const candidates = []

  // Prefer side margins outside <main> + open gaps inside sections
  if (mr && mr.left > 148) {
    for (let k = 0; k < 5; k++) {
      candidates.push({
        x: 74 + Math.random() * (mr.left - 122),
        y: 135 + Math.random() * Math.max(80, height - 250),
      })
    }
  }
  if (mr && width - mr.right > 148) {
    for (let k = 0; k < 5; k++) {
      candidates.push({
        x: mr.right + 48 + Math.random() * (width - mr.right - 122),
        y: 135 + Math.random() * Math.max(80, height - 250),
      })
    }
  }
  for (let k = 0; k < 22; k++) {
    candidates.push({
      x: 84 + Math.random() * Math.max(80, width - 168),
      y: 128 + Math.random() * Math.max(80, height - 236),
    })
  }

  // Shuffle candidates
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = candidates[i]
    candidates[i] = candidates[j]
    candidates[j] = tmp
  }

  let fallback = null
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[i]
    if (!isBgSpotEmpty(c.x, c.y, 48)) continue
    if (!fallback) fallback = c
    if (!avoidSpot || Math.hypot(c.x - avoidSpot.x, c.y - avoidSpot.y) >= 180) {
      return c
    }
  }
  return fallback
}

function findVisibleContainers() {
  const main = document.querySelector('main')
  if (!main) return []
  const vh = window.innerHeight
  const vw = window.innerWidth
  const nodes = Array.from(
    main.querySelectorAll('article, .rounded-3xl, .rounded-\\[28px\\], .rounded-\\[26px\\]')
  )
  return nodes.filter((el) => {
    const r = el.getBoundingClientRect()
    return (
      r.width >= 200 &&
      r.height >= 120 &&
      r.top > 92 &&
      r.top < vh - 90 &&
      r.left >= 0 &&
      r.right <= vw
    )
  })
}

function pickStealableLetter() {
  const main = document.querySelector('main')
  if (!main) return null
  const vh = window.innerHeight
  const vw = window.innerWidth

  const headings = Array.from(main.querySelectorAll('h1, h2, h3')).filter((el) => {
    if (el.closest('[data-crumble-ignore="true"]')) return false
    if (el.querySelector('[data-crumble-text-wrapper="true"]')) return false
    const r = el.getBoundingClientRect()
    return r.top > 95 && r.bottom < vh - 85 && r.left > 24 && r.right < vw - 24
  })
  if (headings.length === 0) return null

  const heading = headings[Math.floor(Math.random() * headings.length)]
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT, null)
  const textNodes = []
  let n = walker.nextNode()
  while (n) {
    if (n.nodeValue && /[A-Za-z]/.test(n.nodeValue)) textNodes.push(n)
    n = walker.nextNode()
  }
  if (textNodes.length === 0) return null

  const node = textNodes[Math.floor(Math.random() * textNodes.length)]
  const raw = node.nodeValue
  const letterIndices = []
  for (let i = 0; i < raw.length; i++) {
    if (/[A-Za-z]/.test(raw[i])) letterIndices.push(i)
  }
  if (letterIndices.length === 0) return null

  const charIdx = letterIndices[Math.floor(Math.random() * letterIndices.length)]
  const ch = raw[charIdx]
  const parent = node.parentNode
  if (!parent) return null

  const computed = window.getComputedStyle(heading)
  const wrapper = document.createElement('span')
  wrapper.setAttribute('data-mascot-heist-wrapper', 'true')
  wrapper.style.display = 'contents'

  const before = document.createTextNode(raw.slice(0, charIdx))
  const targetSpan = document.createElement('span')
  targetSpan.textContent = ch
  targetSpan.style.display = 'inline'
  const after = document.createTextNode(raw.slice(charIdx + 1))

  wrapper.appendChild(before)
  wrapper.appendChild(targetSpan)
  wrapper.appendChild(after)
  parent.replaceChild(wrapper, node)

  const rect = targetSpan.getBoundingClientRect()
  if (rect.width < 4 || rect.height < 8) {
    parent.replaceChild(node, wrapper)
    return null
  }

  let displayChar = ch
  if (computed.textTransform === 'uppercase') displayChar = ch.toUpperCase()
  else if (computed.textTransform === 'lowercase') displayChar = ch.toLowerCase()

  const fontStyle = computed.fontStyle && computed.fontStyle !== 'normal' ? `${computed.fontStyle} ` : ''
  return {
    char: displayChar,
    span: targetSpan,
    parent,
    originalTextNode: node,
    wrapper,
    width: rect.width,
    height: rect.height,
    font: `${fontStyle}${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`,
    color: computed.color,
  }
}

function applyMissingSilhouette(span, computedColor) {
  const m = computedColor?.match(/rgba?\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)/)
  const r = m ? m[1] : '128'
  const g = m ? m[2] : '128'
  const b = m ? m[3] : '128'
  // Instant switch (no CSS transition) so the DOM-to-canvas handoff has zero double-letter ghosting
  span.style.transition = 'none'
  span.style.color = `rgba(${r}, ${g}, ${b}, 0.05)`
  span.style.webkitTextStroke = `1.4px rgba(${r}, ${g}, ${b}, 0.28)`
  span.style.textShadow = 'none'
}

function smoothstep(x) {
  const c = Math.max(0, Math.min(1, x))
  // Quintic smootherstep for silky acceleration and deceleration
  return c * c * c * (c * (c * 6 - 15) + 10)
}

function spawnPopSparks(particles, x, y, count = 7) {
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45
    const spd = 48 + Math.random() * 58
    particles.push({
      kind: 'spark',
      x,
      y,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd - 14,
      r: 1.8 + Math.random() * 1.6,
      age: 0,
      life: 0.26 + Math.random() * 0.14,
    })
  }
}

function drawStolenLetter(ctx, heist, x, y, angle = 0, scaleX = 1, scaleY = 1, alpha = 1, detached = true) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(scaleX, scaleY)
  if (detached) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.22)'
    ctx.shadowBlur = 6
    ctx.shadowOffsetY = 3
  }
  ctx.font = heist.font
  ctx.fillStyle = heist.color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(heist.char, 0, 0)
  ctx.restore()
}

// Shared physical grab -> tug 1 -> tug 2 -> pop free -> hoist overhead sequence (1.56s total)
const GRAB_HEIST_DURATION = 1.56

function renderGrabPullHoist(ctx, cameo, particles, tx, ty, pullDir, localT, totalT) {
  const heist = cameo.heist
  const letterW = heist.width || 16
  const sideOffset = Math.max(22, Math.min(34, letterW * 0.55 + 17))
  const stopX = tx + pullDir * sideOffset
  const stopY = ty + 6
  const gripHalfW = Math.max(5, Math.min(12, letterW * 0.42))
  const faceDir = -pullDir

  if (localT < 0.3) {
    // 1. Lean in & reach both paws cleanly onto the left & right edges of the letter
    const p = smoothstep(localT / 0.3)
    const mx = stopX + faceDir * 3.5 * p
    const my = stopY
    cameo.x = mx
    cameo.y = my

    drawCameoHead(ctx, mx, my, {
      scale: 0.79,
      tilt: faceDir * 0.14 * p,
      lookX: faceDir * 2.8,
      lookY: -0.9,
      t: totalT,
      alpha: 1,
      walking: true,
      walkPhase: cameo.walkPhase,
    })

    const lStartX = mx - 13
    const rStartX = mx + 13
    const startY = my + 3
    const lx = lStartX + (tx - gripHalfW - lStartX) * p
    const ly = startY + (ty + 1 - startY) * p
    const rx = rStartX + (tx + gripHalfW - rStartX) * p
    const ry = startY + (ty + 1 - startY) * p
    drawPaw(ctx, lx, ly, 0.86, -0.35 * p)
    drawPaw(ctx, rx, ry, 0.86, 0.35 * p)
    return
  }

  // Seamless handoff from DOM letter to canvas letter at exact (tx, ty)
  if (!cameo.stolen) {
    cameo.stolen = true
    applyMissingSilhouette(heist.span, heist.color)
  }

  if (localT < 1.14) {
    // 2. Two physical tugs with resistance & strain tremor
    let tension = 0
    let tremor = 0
    let straining = false
    if (localT < 0.64) {
      const p1 = (localT - 0.3) / 0.34
      tension = Math.sin(p1 * Math.PI) * 0.56
      if (!cameo.tugPuffDone && p1 >= 0.45) {
        cameo.tugPuffDone = true
        particles.push({
          kind: 'puff',
          x: stopX + pullDir * 8,
          y: stopY + 19,
          vx: pullDir * 32,
          vy: -10,
          r: 2.8,
          age: 0,
          life: 0.28,
        })
      }
    } else {
      const p2 = (localT - 0.64) / 0.5
      tension = 0.12 + 0.88 * smoothstep(p2)
      tremor = Math.sin(totalT * 58) * 0.9 * tension
      straining = p2 > 0.22
    }

    const mx = stopX + pullDir * (9.5 * tension) + tremor * 0.45
    const my = stopY + tension * 1.5
    cameo.x = mx
    cameo.y = my

    const letterX = tx + pullDir * (11 * tension) + tremor
    const letterY = ty - tension * 1.2 + Math.abs(tremor) * 0.3
    const letterAngle = pullDir * (0.24 * tension)
    const scaleX = 1 + 0.065 * tension
    const scaleY = 1 - 0.045 * tension

    drawCameoHead(ctx, mx, my, {
      scale: 0.8,
      tilt: pullDir * (0.34 * tension),
      lookX: faceDir * 2.4,
      lookY: -0.8,
      cheeky: straining,
      t: totalT,
      alpha: 1,
      walking: true,
      walkPhase: cameo.walkPhase,
    })

    drawStolenLetter(ctx, heist, letterX, letterY, letterAngle, scaleX, scaleY, 1, tension > 0.15)

    // Keep both paws locked onto the letter's transformed left & right edges
    const cosA = Math.cos(letterAngle)
    const sinA = Math.sin(letterAngle)
    drawPaw(ctx, letterX - gripHalfW * cosA, letterY - gripHalfW * sinA + 1, 0.86, letterAngle - 0.32)
    drawPaw(ctx, letterX + gripHalfW * cosA, letterY + gripHalfW * sinA + 1, 0.86, letterAngle + 0.32)
    return
  }

  // 3. POP LOOSE! Recoil hop & smooth arc hoisting the letter overhead
  if (!cameo.popped) {
    cameo.popped = true
    spawnPopSparks(particles, tx, ty, 7)
    particles.push({
      kind: 'puff',
      x: stopX + pullDir * 12,
      y: stopY + 18,
      vx: pullDir * 44,
      vy: -14,
      r: 3.2,
      age: 0,
      life: 0.32,
    })
  }

  const hp = smoothstep((localT - 1.14) / (GRAB_HEIST_DURATION - 1.14))
  const recoilBack = (1 - hp) * 9.5
  const hop = Math.sin(hp * Math.PI) * 7.5
  const mx = stopX + pullDir * recoilBack
  const my = stopY - hop
  cameo.x = mx
  cameo.y = my

  const startLX = tx + pullDir * 11
  const startLY = ty - 1.2
  const endLX = mx
  const endLY = my - 31
  const letterX = startLX + (endLX - startLX) * hp
  const letterY = startLY + (endLY - startLY) * hp - Math.sin(hp * Math.PI) * 11
  const letterAngle = pullDir * (0.24 * (1 - hp) + 0.14 * hp)
  // Subtle celebratory squash-and-stretch as it pops free
  const popBounce = Math.sin(hp * Math.PI) * 0.08

  drawCameoHead(ctx, mx, my, {
    scale: 0.79,
    tilt: pullDir * (0.34 * (1 - hp) + 0.18 * hp),
    lookX: pullDir * 2.4 * hp + faceDir * 2.4 * (1 - hp),
    lookY: -1.4,
    happy: true,
    t: totalT,
    alpha: 1,
    walking: true,
    walkPhase: cameo.walkPhase,
  })

  drawStolenLetter(ctx, heist, letterX, letterY, letterAngle, 1 - popBounce * 0.5, 1 + popBounce, 1, true)

  const pawHalfW = gripHalfW * (1 - hp) + 11 * hp
  const pawOffY = 1 * (1 - hp) + 11 * hp
  drawPaw(ctx, letterX - pawHalfW, letterY + pawOffY, 0.85, -0.42)
  drawPaw(ctx, letterX + pawHalfW, letterY + pawOffY, 0.85, 0.42)
}

export default function MascotCameo({ enabled = true }) {
  const canvasRef = useRef(null)
  const enabledRef = useRef(enabled)
  enabledRef.current = enabled

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    let width = 0
    let height = 0
    let rafId = null
    let timerId = null
    let lastTime = 0
    let cameo = null
    let particles = []
    let particleCooldown = 0
    let pausedForCrumble = false
    let summonedByClick = false
    let wasInterruptedByClick = false
    let deckCount = 0
    let behaviorDeck = []
    let lastKind = ''
    let activeHeist = null
    let heistRestoreTimer = null

    const setCameoVisibleFlag = (val) => {
      if (typeof window !== 'undefined') {
        window.__erdihaCameoVisible = Boolean(val)
      }
    }

    const finishCameo = (nextDelayMs = null) => {
      cameo = null
      lastMascotPos = null
      setCameoVisibleFlag(false)
      if (typeof nextDelayMs === 'number') {
        scheduleNext(nextDelayMs)
      }
    }

    const restoreStolenLetter = () => {
      if (heistRestoreTimer) {
        clearTimeout(heistRestoreTimer)
        heistRestoreTimer = null
      }
      if (activeHeist) {
        const { parent, originalTextNode, wrapper } = activeHeist
        if (parent && wrapper && wrapper.parentNode === parent) {
          parent.replaceChild(originalTextNode, wrapper)
        }
        activeHeist = null
      }
    }

    const resize = () => {
      if (window.innerWidth < 768) {
        finishCameo()
        particles = []
        restoreStolenLetter()
        ctx.clearRect(0, 0, width, height)
        return
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const scheduleNext = (delayMs) => {
      if (timerId) clearTimeout(timerId)
      timerId = setTimeout(() => {
        if (
          !enabledRef.current ||
          pausedForCrumble ||
          summonedByClick ||
          document.hidden ||
          window.innerWidth < 768
        ) {
          scheduleNext(6500)
          return
        }
        spawnCameo()
      }, delayMs)
    }

    const refillDeck = (hasContainers) => {
      deckCount += 1
      const all = [
        'letter-heist',
        'bond-rappel',
        'corner-peek',
        'jetpack-zip',
        'bottom-spy',
        'walk',
      ]
      if (hasContainers) {
        all.push('card-pullup', 'card-side')
      }
      // Keep background-rip cameos rare (~1 every 2 full cycles) instead of every cycle
      if (deckCount % 2 === 0 || (deckCount === 1 && Math.random() < 0.35)) {
        all.push(Math.random() > 0.5 ? 'bg-rip-taunt' : 'bg-rip-escapade')
      }
      // Fisher-Yates shuffle
      for (let i = all.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        const tmp = all[i]
        all[i] = all[j]
        all[j] = tmp
      }
      // Never open the very first cameo on page load with a background rip
      if (deckCount === 1 && (all[0] === 'bg-rip-taunt' || all[0] === 'bg-rip-escapade')) {
        const swapIdx = 2 + Math.floor(Math.random() * Math.max(1, all.length - 2))
        const tmp = all[0]
        all[0] = all[swapIdx]
        all[swapIdx] = tmp
      }
      // Guarantee the first item of the new deck is never the same as the last played routine
      if (all.length > 1 && all[0] === lastKind) {
        const swapIdx = 1 + Math.floor(Math.random() * (all.length - 1))
        const tmp = all[0]
        all[0] = all[swapIdx]
        all[swapIdx] = tmp
      }
      behaviorDeck = all
    }

    const spawnCameo = () => {
      if (summonedByClick || pausedForCrumble) return
      const containers = findVisibleContainers()
      const hasContainers = containers.length > 0
      if (behaviorDeck.length === 0) {
        refillDeck(hasContainers)
      }

      // Draw next valid routine from the shuffled deck without repeating back-to-back
      let kind = behaviorDeck.shift()
      let guard = 0
      while (
        guard < 10 &&
        ((!hasContainers && (kind === 'card-pullup' || kind === 'card-side')) || kind === lastKind)
      ) {
        if (behaviorDeck.length === 0) refillDeck(hasContainers)
        kind = behaviorDeck.shift()
        guard += 1
      }
      if (!kind) kind = 'bond-rappel'
      lastKind = kind

      if (kind === 'bg-rip-taunt') {
        const spot = pickEmptyBgSpot(width, height)
        if (spot) {
          const duration = 2.7
          cameo = {
            kind: 'bg-rip-taunt-proxy',
            x: spot.x,
            y: spot.y,
            age: 0,
            duration: duration + 0.1,
          }
          setCameoVisibleFlag(true)
          window.dispatchEvent(
            new CustomEvent('erdiha-bg-taunt', { detail: { x: spot.x, y: spot.y, duration } })
          )
          particles = []
          lastTime = performance.now()
          if (!rafId) rafId = requestAnimationFrame(tick)
          return
        }
        kind = 'corner-peek'
      }

      if (kind === 'bg-rip-escapade') {
        const entry = pickEmptyBgSpot(width, height)
        if (entry) {
          const exit = pickEmptyBgSpot(width, height, entry) || entry
          restoreStolenLetter()
          const wantsHeist = Math.random() > 0.45
          const heist = wantsHeist ? pickStealableLetter() : null
          if (heist) activeHeist = heist

          // Pick a playful mid-point near the center/margins if doing the cheeky rascal taunt run
          const midX = Math.max(
            95,
            Math.min(width - 95, (entry.x + exit.x) * 0.5 + (Math.random() - 0.5) * 140)
          )
          const midY = Math.max(
            135,
            Math.min(height - 105, (entry.y + exit.y) * 0.5 + (Math.random() - 0.5) * 90)
          )

          cameo = {
            kind: 'bg-rip-escapade',
            subkind: heist ? 'heist' : 'rascal',
            heist,
            stolen: false,
            popped: false,
            tugPuffDone: false,
            entry,
            exit,
            mid: { x: midX, y: midY },
            x: entry.x,
            y: entry.y,
            walkPhase: 0,
            exitPortalFired: false,
            age: 0,
          }
          setCameoVisibleFlag(true)
          window.dispatchEvent(
            new CustomEvent('erdiha-bg-portal', {
              detail: { x: entry.x, y: entry.y, duration: 0.95, power: 0.9 },
            })
          )
          particles = []
          particleCooldown = 0.08
          lastTime = performance.now()
          if (!rafId) rafId = requestAnimationFrame(tick)
          return
        }
        kind = 'walk'
      }

      if (kind === 'letter-heist') {
        restoreStolenLetter()
        const heist = pickStealableLetter()
        if (heist) {
          activeHeist = heist
          const r = heist.span.getBoundingClientRect()
          const targetX = r.left + r.width / 2
          const targetY = r.top + r.height / 2
          const enterFromRight = targetX > width * 0.5
          const enterDir = enterFromRight ? -1 : 1
          const startX = enterFromRight ? width + 44 : -44
          const fleeDir = enterFromRight ? 1 : -1
          const fleeEndX = fleeDir === 1 ? width + 68 : -68

          cameo = {
            kind: 'letter-heist',
            heist,
            startX,
            x: startX,
            y: targetY,
            enterDir,
            fleeDir,
            fleeEndX,
            stolen: false,
            popped: false,
            tugPuffDone: false,
            walkPhase: 0,
            age: 0,
          }
          particles = []
          particleCooldown = 0.08
          lastTime = performance.now()
          if (!rafId) rafId = requestAnimationFrame(tick)
          return
        }
      }

      if (kind === 'bond-rappel') {
        // 50/50: full Mission Impossible letter heist vs. halfway recon abort
        const wantsHeist = Math.random() > 0.45
        let heist = null
        if (wantsHeist) {
          restoreStolenLetter()
          heist = pickStealableLetter()
          if (heist) activeHeist = heist
        }

        if (heist) {
          const r = heist.span.getBoundingClientRect()
          const targetX = r.left + r.width / 2
          const targetY = r.top + r.height / 2
          const side = targetX < width * 0.5 ? 1 : -1
          cameo = {
            kind: 'bond-rappel',
            heist,
            stealLetter: true,
            stolen: false,
            popped: false,
            side,
            x: targetX,
            ropeLength: Math.max(120, targetY - 64 + 24),
            targetY,
            upsideDown: false,
            age: 0,
            duration: 7.4,
          }
        } else {
          const main = document.querySelector('main')
          const mr = main ? main.getBoundingClientRect() : null
          let x
          if (mr && width - mr.right > 96 && Math.random() > 0.35) {
            x = mr.right + Math.min(64, (width - mr.right) * 0.5)
          } else if (mr && mr.left > 96 && Math.random() > 0.5) {
            x = mr.left * 0.5
          } else {
            x = Math.random() > 0.5 ? width - 90 - Math.random() * 120 : 90 + Math.random() * 120
          }
          const dropDepth = Math.min(height * 0.36, 150 + Math.random() * 110)
          cameo = {
            kind: 'bond-rappel',
            heist: null,
            stealLetter: false,
            stolen: false,
            x: Math.max(64, Math.min(width - 64, x)),
            ropeLength: dropDepth + 46,
            targetY: 64 + dropDepth,
            upsideDown: Math.random() > 0.45,
            age: 0,
            duration: 6.0,
          }
        }
      } else if (kind === 'corner-peek') {
        const side = Math.random() > 0.5 ? 1 : -1
        const y = Math.max(130, Math.min(height - 130, 140 + Math.random() * (height - 280)))
        cameo = {
          kind: 'corner-peek',
          side,
          y,
          age: 0,
          duration: 4.5,
        }
      } else if (kind === 'jetpack-zip') {
        const dir = Math.random() > 0.5 ? 1 : -1
        const startX = dir === 1 ? -46 : width + 46
        const endX = dir === 1 ? width + 54 : -54
        const baseY =
          Math.random() > 0.5 ? height - 76 - Math.random() * 55 : 118 + Math.random() * 60
        cameo = {
          kind: 'jetpack-zip',
          dir,
          x: startX,
          startX,
          endX,
          baseY,
          speed: 220 + Math.random() * 55,
          hoverAt: 0.42 + Math.random() * 0.16,
          hoverLen: 1.05,
          hoverDone: 0,
          age: 0,
        }
      } else if (kind === 'card-pullup' && containers.length > 0) {
        const target = containers[Math.floor(Math.random() * containers.length)]
        const offsetRatio = 0.22 + Math.random() * 0.56
        cameo = {
          kind: 'card-pullup',
          target,
          offsetRatio,
          age: 0,
          duration: 5.2,
        }
      } else if (kind === 'card-side' && containers.length > 0) {
        const target = containers[Math.floor(Math.random() * containers.length)]
        const r = target.getBoundingClientRect()
        const preferRight = width - r.right > r.left
        const side = preferRight && width - r.right > 42 ? 1 : r.left > 42 ? -1 : 1
        cameo = {
          kind: 'card-side',
          target,
          side,
          yRatio: 0.25 + Math.random() * 0.45,
          age: 0,
          duration: 4.3,
        }
      } else if (kind === 'bottom-spy') {
        const x = Math.max(90, Math.min(width - 90, 90 + Math.random() * (width - 180)))
        cameo = {
          kind: 'bottom-spy',
          x,
          age: 0,
          duration: 4.6,
        }
      } else {
        const dir = Math.random() > 0.5 ? 1 : -1
        const startX = dir === 1 ? -42 : width + 42
        const endX = dir === 1 ? width + 48 : -48
        const pauseAt = 0.32 + Math.random() * 0.36
        const pauseLen = Math.random() > 0.35 ? 1.15 : 0
        cameo = {
          kind: 'walk',
          dir,
          x: startX,
          startX,
          endX,
          speed: 74 + Math.random() * 24,
          pauseAt,
          pauseLen,
          pausedDone: 0,
          walkPhase: 0,
          age: 0,
        }
      }

      particles = []
      particleCooldown = 0.2
      lastTime = performance.now()
      if (!rafId) rafId = requestAnimationFrame(tick)
    }

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      ctx.clearRect(0, 0, width, height)

      if (!enabledRef.current || pausedForCrumble || window.innerWidth < 768) {
        finishCameo()
        particles = []
        rafId = null
        return
      }

      if (cameo) {
        setCameoVisibleFlag(true)

        // Rapid zip-away when user clicks background so there is strictly ONE mascot
        if (cameo.retreating) {
          cameo.retreatAge += dt
          const rp = Math.min(1, cameo.retreatAge / 0.15)
          if (lastMascotPos) {
            const rEase = smoothstep(rp)
            const rScale = Math.max(0.05, (lastMascotPos.scale || 0.82) * (1 - rEase * 0.85))
            drawCameoHead(ctx, lastMascotPos.x, lastMascotPos.y + rEase * 16, {
              scale: rScale,
              tilt: -0.22 * rEase,
              happy: false,
              t: cameo.age,
              alpha: Math.max(0, 1 - rEase),
              skipTrack: true,
            })
          }
          if (rp >= 1 || !lastMascotPos) {
            finishCameo()
          }
        } else {
          cameo.age += dt
          const t = cameo.age

          if (cameo.kind === 'bg-rip-taunt-proxy') {
            if (t >= cameo.duration) {
              finishCameo(9000 + Math.random() * 9500)
            }
          } else if (cameo.kind === 'bg-rip-escapade') {
            const { entry, exit } = cameo
            if (cameo.subkind === 'heist') {
              const liveRect = cameo.heist?.span?.getBoundingClientRect?.()
              if (!liveRect || liveRect.width < 2) {
                restoreStolenLetter()
                finishCameo(9000 + Math.random() * 9000)
              } else {
                const tx = liveRect.left + liveRect.width / 2
                const ty = liveRect.top + liveRect.height / 2
                const toLetterDir = tx >= entry.x ? 1 : -1
                const toExitDir = exit.x >= tx ? 1 : -1
                const letterW = cameo.heist.width || 16
                const sideOffset = Math.max(22, Math.min(34, letterW * 0.55 + 17))
                const stopX = tx + toExitDir * sideOffset
                const grabStart = 1.48
                const grabEnd = grabStart + GRAB_HEIST_DURATION
                const sprintEnd = grabEnd + 0.94
                const diveEnd = sprintEnd + 0.52

                if (t < 0.62) {
                  // 1. Climb out of ripped background hole!
                  const p = smoothstep(t / 0.62)
                  cameo.x = entry.x
                  cameo.y = entry.y + (1 - p) * 26 - Math.sin(p * Math.PI) * 10
                  ctx.save()
                  ctx.beginPath()
                  ctx.arc(entry.x, entry.y - 6, 20 + p * 38, 0, Math.PI * 2)
                  ctx.clip()
                  drawCameoHead(ctx, cameo.x, cameo.y, {
                    scale: 0.42 + p * 0.38,
                    tilt: Math.sin(t * 14) * 0.12,
                    lookX: toLetterDir * 2.4,
                    lookY: -0.8,
                    winking: p > 0.55,
                    t,
                    alpha: Math.min(1, p * 1.6),
                  })
                  ctx.restore()
                  if (p > 0.2 && p < 0.9) {
                    drawPaw(ctx, entry.x - 16, entry.y + 10, 0.85, -0.3)
                    drawPaw(ctx, entry.x + 16, entry.y + 10, 0.85, 0.3)
                  }
                } else if (t < grabStart) {
                  // 2. Sneak-run from the rip right up beside the heading letter
                  const p = smoothstep((t - 0.62) / (grabStart - 0.62))
                  cameo.x = entry.x + (stopX - entry.x) * p
                  cameo.y = entry.y + (ty + 6 - entry.y) * p - Math.abs(Math.sin(t * 16)) * 5
                  cameo.walkPhase += dt * 17
                  drawCameoHead(ctx, cameo.x, cameo.y, {
                    scale: 0.78,
                    tilt: toLetterDir * 0.14,
                    lookX: toLetterDir * 2.8,
                    lookY: -0.5,
                    t,
                    alpha: 1,
                    walking: true,
                    walkPhase: cameo.walkPhase,
                  })
                } else if (t < grabEnd) {
                  // 3. Reach, grip, tug-tug, pop free & hoist overhead!
                  renderGrabPullHoist(ctx, cameo, particles, tx, ty, toExitDir, t - grabStart, t)
                } else if (t < sprintEnd) {
                  // 4. Sprint to escape background spot & rip open the floor ahead!
                  if (!cameo.exitPortalFired && t >= grabEnd + 0.52) {
                    cameo.exitPortalFired = true
                    window.dispatchEvent(
                      new CustomEvent('erdiha-bg-portal', {
                        detail: { x: exit.x, y: exit.y, duration: 1.0, power: 0.9 },
                      })
                    )
                  }
                  const p = smoothstep((t - grabEnd) / (sprintEnd - grabEnd))
                  cameo.x = stopX + (exit.x - stopX) * p
                  cameo.walkPhase += dt * 24
                  const hop = Math.abs(Math.sin(cameo.walkPhase)) * 6.5
                  cameo.y = ty + 6 + (exit.y - (ty + 6)) * p - hop

                  particleCooldown -= dt
                  if (particleCooldown <= 0) {
                    particleCooldown = 0.05
                    particles.push({
                      kind: 'puff',
                      x: cameo.x - toExitDir * 16,
                      y: cameo.y + 18,
                      vx: -toExitDir * (50 + Math.random() * 35),
                      vy: -(5 + Math.random() * 12),
                      r: 2.5 + Math.random() * 2.5,
                      age: 0,
                      life: 0.32,
                    })
                  }

                  drawCameoHead(ctx, cameo.x, cameo.y, {
                    scale: 0.78,
                    tilt: toExitDir * 0.2,
                    lookX: toExitDir * 3,
                    lookY: 0,
                    happy: true,
                    t,
                    alpha: 1,
                    walking: true,
                    walkPhase: cameo.walkPhase,
                  })
                  drawStolenLetter(
                    ctx,
                    cameo.heist,
                    cameo.x,
                    cameo.y - 31,
                    toExitDir * 0.14 + Math.sin(cameo.walkPhase) * 0.08,
                    1,
                    1,
                    1,
                    true
                  )
                  drawPaw(ctx, cameo.x - 11, cameo.y - 20, 0.84, -0.45)
                  drawPaw(ctx, cameo.x + 11, cameo.y - 20, 0.84, 0.45)
                } else if (t < diveEnd) {
                  // 5. Hop & dive down into the ripped escape hole WITH the stolen letter!
                  const p = smoothstep((t - sprintEnd) / (diveEnd - sprintEnd))
                  const arcY = -Math.sin(p * Math.PI) * 18 + p * 28
                  cameo.x = exit.x
                  cameo.y = exit.y + arcY
                  const diveScale = 0.78 * (1 - p * 0.58)
                  const diveAlpha = Math.max(0, 1 - Math.max(0, (p - 0.65) / 0.35))
                  const letterScale = 1 - p * 0.55
                  ctx.save()
                  ctx.beginPath()
                  ctx.arc(exit.x, exit.y - 6, 56 - p * 34, 0, Math.PI * 2)
                  ctx.clip()
                  drawCameoHead(ctx, cameo.x, cameo.y, {
                    scale: diveScale,
                    tilt: p * 0.25,
                    cheeky: true,
                    tongueP: 1 - p,
                    t,
                    alpha: diveAlpha,
                  })
                  drawStolenLetter(
                    ctx,
                    cameo.heist,
                    cameo.x,
                    cameo.y - 28 * letterScale,
                    toExitDir * 0.14 + p * 0.3,
                    letterScale,
                    letterScale,
                    diveAlpha,
                    true
                  )
                  ctx.restore()
                } else {
                  finishCameo(9500 + Math.random() * 10500)
                  heistRestoreTimer = setTimeout(() => {
                    restoreStolenLetter()
                  }, 2600)
                }
              }
            } else {
              // Subkind 'rascal': Rip out -> scurry over -> stick tongue out & wiggle paws -> rip escape hole & dive in!
              const { mid } = cameo
              const dir1 = mid.x >= entry.x ? 1 : -1
              const dir2 = exit.x >= mid.x ? 1 : -1

              if (t < 0.62) {
                const p = smoothstep(t / 0.62)
                cameo.x = entry.x
                cameo.y = entry.y + (1 - p) * 26 - Math.sin(p * Math.PI) * 10
                ctx.save()
                ctx.beginPath()
                ctx.arc(entry.x, entry.y - 6, 20 + p * 38, 0, Math.PI * 2)
                ctx.clip()
                drawCameoHead(ctx, cameo.x, cameo.y, {
                  scale: 0.42 + p * 0.38,
                  tilt: Math.sin(t * 14) * 0.12,
                  lookX: dir1 * 2.2,
                  lookY: -0.6,
                  t,
                  alpha: Math.min(1, p * 1.6),
                })
                ctx.restore()
                if (p > 0.2 && p < 0.9) {
                  drawPaw(ctx, entry.x - 16, entry.y + 10, 0.85, -0.3)
                  drawPaw(ctx, entry.x + 16, entry.y + 10, 0.85, 0.3)
                }
              } else if (t < 1.55) {
                const p = smoothstep((t - 0.62) / 0.93)
                cameo.x = entry.x + (mid.x - entry.x) * p
                cameo.walkPhase += dt * 16
                cameo.y = entry.y + (mid.y - entry.y) * p - Math.abs(Math.sin(cameo.walkPhase)) * 4.5
                drawCameoHead(ctx, cameo.x, cameo.y, {
                  scale: 0.8,
                  tilt: dir1 * 0.12,
                  lookX: dir1 * 2.4,
                  lookY: -0.4,
                  whistling: true,
                  t,
                  alpha: 1,
                  walking: true,
                  walkPhase: cameo.walkPhase,
                })
              } else if (t < 3.05) {
                // Stop, face viewer, squint '> <', stick tongue out & wiggle paws by ears!
                const localT = t - 1.55
                const tIn = smoothstep(localT / 0.18)
                const tOut = smoothstep((1.5 - localT) / 0.18)
                const tp = Math.min(tIn, tOut)
                const hop = Math.abs(Math.sin(localT * 9)) * 3.2 * tp
                cameo.x = mid.x
                cameo.y = mid.y - hop

                drawCameoHead(ctx, cameo.x, cameo.y, {
                  scale: 0.84,
                  tilt: Math.sin(t * 9.5) * 0.16 * tp,
                  lookX: 0,
                  lookY: 0,
                  cheeky: tp > 0.2,
                  tongueP: tp,
                  t,
                  alpha: 1,
                  walking: true,
                  walkPhase: cameo.walkPhase,
                })
                const wiggle = Math.sin(t * 22) * 0.45 * tp
                drawPaw(ctx, cameo.x - 21, cameo.y - 3, 0.88, -0.75 - wiggle)
                drawPaw(ctx, cameo.x + 21, cameo.y - 3, 0.88, 0.75 + wiggle)
              } else if (t < 3.85) {
                if (!cameo.exitPortalFired && t >= 3.42) {
                  cameo.exitPortalFired = true
                  window.dispatchEvent(
                    new CustomEvent('erdiha-bg-portal', {
                      detail: { x: exit.x, y: exit.y, duration: 1.0, power: 0.9 },
                    })
                  )
                }
                const p = smoothstep((t - 3.05) / 0.8)
                cameo.x = mid.x + (exit.x - mid.x) * p
                cameo.walkPhase += dt * 22
                cameo.y = mid.y + (exit.y - mid.y) * p - Math.abs(Math.sin(cameo.walkPhase)) * 6
                drawCameoHead(ctx, cameo.x, cameo.y, {
                  scale: 0.8,
                  tilt: dir2 * 0.18,
                  lookX: dir2 * 2.8,
                  happy: true,
                  t,
                  alpha: 1,
                  walking: true,
                  walkPhase: cameo.walkPhase,
                })
              } else if (t < 4.35) {
                const p = smoothstep((t - 3.85) / 0.5)
                const arcY = -Math.sin(p * Math.PI) * 18 + p * 28
                cameo.x = exit.x
                cameo.y = exit.y + arcY
                ctx.save()
                ctx.beginPath()
                ctx.arc(exit.x, exit.y - 6, 56 - p * 34, 0, Math.PI * 2)
                ctx.clip()
                drawCameoHead(ctx, cameo.x, cameo.y, {
                  scale: 0.8 * (1 - p * 0.58),
                  tilt: p * 0.25,
                  winking: true,
                  t,
                  alpha: Math.max(0, 1 - Math.max(0, (p - 0.65) / 0.35)),
                })
                ctx.restore()
              } else {
                finishCameo(9500 + Math.random() * 10500)
              }
            }
          } else if (cameo.kind === 'letter-heist') {
          const liveRect = cameo.heist?.span?.getBoundingClientRect?.()
          if (!liveRect || liveRect.width < 2) {
            restoreStolenLetter()
            finishCameo(9000 + Math.random() * 9000)
          } else {
            const tx = liveRect.left + liveRect.width / 2
            const ty = liveRect.top + liveRect.height / 2
            const letterW = cameo.heist.width || 16
            const sideOffset = Math.max(22, Math.min(34, letterW * 0.55 + 17))
            const stopX = tx + cameo.fleeDir * sideOffset
            const approachEnd = 0.88
            const grabEnd = approachEnd + GRAB_HEIST_DURATION

            if (t < approachEnd) {
              // 1. Sneak-run quickly right up beside the letter
              const p = smoothstep(t / approachEnd)
              cameo.x = cameo.startX + (stopX - cameo.startX) * p
              cameo.y = ty + 6 - Math.abs(Math.sin(t * 16)) * 5
              cameo.walkPhase += dt * 16

              drawCameoHead(ctx, cameo.x, cameo.y, {
                scale: 0.78,
                tilt: cameo.enterDir * 0.14,
                lookX: cameo.enterDir * 2.8,
                lookY: -0.5,
                t,
                alpha: 0.98,
                walking: true,
                walkPhase: cameo.walkPhase,
              })
            } else if (t < grabEnd) {
              // 2. Reach, grip, tug-tug, pop free & hoist overhead!
              renderGrabPullHoist(ctx, cameo, particles, tx, ty, cameo.fleeDir, t - approachEnd, t)
            } else {
              // 3. Sprint away fast carrying the stolen letter overhead!
              cameo.x += cameo.fleeDir * 420 * dt
              cameo.walkPhase += dt * 26
              const hop = Math.abs(Math.sin(cameo.walkPhase)) * 7
              cameo.y = ty + 6 - hop

              particleCooldown -= dt
              if (particleCooldown <= 0 && cameo.x > 10 && cameo.x < width - 10) {
                particleCooldown = 0.04
                particles.push({
                  kind: 'puff',
                  x: cameo.x - cameo.fleeDir * 18,
                  y: cameo.y + 18,
                  vx: -cameo.fleeDir * (65 + Math.random() * 45),
                  vy: -(6 + Math.random() * 14),
                  r: 2.6 + Math.random() * 2.8,
                  age: 0,
                  life: 0.32 + Math.random() * 0.16,
                })
              }

              const done =
                (cameo.fleeDir === 1 && cameo.x >= cameo.fleeEndX) ||
                (cameo.fleeDir === -1 && cameo.x <= cameo.fleeEndX)

              if (done) {
                finishCameo(9500 + Math.random() * 10500)
                heistRestoreTimer = setTimeout(() => {
                  restoreStolenLetter()
                }, 2600)
              } else {
                drawCameoHead(ctx, cameo.x, cameo.y, {
                  scale: 0.78,
                  tilt: cameo.fleeDir * 0.24,
                  lookX: cameo.fleeDir * 3.2,
                  lookY: -0.6,
                  happy: true,
                  t,
                  alpha: 1,
                  walking: true,
                  walkPhase: cameo.walkPhase,
                })
                drawStolenLetter(
                  ctx,
                  cameo.heist,
                  cameo.x,
                  cameo.y - 31,
                  cameo.fleeDir * 0.14 + Math.sin(cameo.walkPhase) * 0.08,
                  1,
                  1,
                  1,
                  true
                )
                drawPaw(ctx, cameo.x - 11, cameo.y - 20, 0.84, -0.45)
                drawPaw(ctx, cameo.x + 11, cameo.y - 20, 0.84, 0.45)
              }
            }
          }
        } else if (cameo.kind === 'bond-rappel') {
          const anchorY = 64
          if (t >= cameo.duration) {
            const wasStolen = cameo.stolen
            finishCameo(9500 + Math.random() * 10500)
            if (wasStolen) {
              heistRestoreTimer = setTimeout(() => {
                restoreStolenLetter()
              }, 2600)
            } else {
              restoreStolenLetter()
            }
          } else {
            const liveRect = cameo.stealLetter ? cameo.heist?.span?.getBoundingClientRect?.() : null
            const side = cameo.side || 1
            const letterW = cameo.heist?.width || 16
            const sideOffset = Math.max(24, Math.min(34, letterW * 0.55 + 18))
            const tx = liveRect ? liveRect.left + liveRect.width / 2 : cameo.x
            const ty = liveRect ? liveRect.top + liveRect.height / 2 : cameo.targetY
            const anchorX = cameo.stealLetter ? tx + side * sideOffset : cameo.x
            const targetY = cameo.stealLetter ? ty + 2 : cameo.targetY
            const fullRopeLen = Math.max(110, targetY - anchorY + 26)

            const ropeThrowEnd = 0.68
            const ropeRetractStart = cameo.duration - 0.55
            let ropeRatio = 1
            if (t < ropeThrowEnd) {
              ropeRatio = smoothstep(t / ropeThrowEnd)
            } else if (t > ropeRetractStart) {
              ropeRatio = 1 - smoothstep((t - ropeRetractStart) / 0.55)
            }

            const descendStart = 0.72
            const descendEnd = cameo.stealLetter ? 2.28 : 2.35
            const ascendStart = cameo.stealLetter ? 3.74 : 3.9
            const ascendEnd = ropeRetractStart - 0.08

            let mascotRatio = 0
            if (t >= descendStart && t < descendEnd) {
              mascotRatio = smoothstep((t - descendStart) / (descendEnd - descendStart))
            } else if (t >= descendEnd && t < ascendStart) {
              mascotRatio = 1
            } else if (t >= ascendStart && t < ascendEnd) {
              const climbP = (t - ascendStart) / (ascendEnd - ascendStart)
              const climbStep = cameo.stealLetter ? Math.sin(climbP * Math.PI * 6) * 0.028 : 0
              mascotRatio = Math.max(0, 1 - smoothstep(climbP) + climbStep)
            }

            if (cameo.stealLetter && !cameo.stolen && t >= 2.62 && cameo.heist?.span) {
              cameo.stolen = true
              applyMissingSilhouette(cameo.heist.span, cameo.heist.color)
            }

            if (ropeRatio > 0.005) {
              ctx.save()
              ctx.beginPath()
              ctx.rect(0, anchorY, width, height - anchorY)
              ctx.clip()

              // Extra horizontal pull swing while tugging the letter off the heading
              let tugSwing = 0
              if (cameo.stealLetter && t >= 2.62 && t < 3.74) {
                if (t < 3.34) {
                  tugSwing = side * 9.5 * smoothstep((t - 2.62) / 0.72)
                } else {
                  tugSwing = side * 9.5 * (1 - smoothstep((t - 3.34) / 0.4))
                }
              }

              const ropeTipY = anchorY + fullRopeLen * ropeRatio
              const whipWave =
                t < ropeThrowEnd + 0.35
                  ? Math.sin(t * 22) * 10 * (1 - Math.min(1, t / (ropeThrowEnd + 0.35)))
                  : Math.sin(t * 2.8) * 4.5 * mascotRatio + tugSwing

              ctx.strokeStyle = 'rgba(100, 116, 139, 0.78)'
              ctx.lineWidth = 2.2
              ctx.lineCap = 'round'
              ctx.beginPath()
              ctx.moveTo(anchorX, anchorY - 4)
              ctx.bezierCurveTo(
                anchorX + whipWave * 0.6,
                anchorY + (ropeTipY - anchorY) * 0.35,
                anchorX + whipWave * 0.85,
                anchorY + (ropeTipY - anchorY) * 0.72,
                anchorX + whipWave * 0.55,
                ropeTipY
              )
              ctx.stroke()

              ctx.fillStyle = '#475569'
              ctx.beginPath()
              ctx.arc(anchorX + whipWave * 0.55, ropeTipY, 3.2, 0, Math.PI * 2)
              ctx.fill()

              if (mascotRatio > 0.005) {
                const headY = anchorY - 44 + mascotRatio * (targetY - (anchorY - 44))
                const swayX = whipWave * 0.55
                const headX = anchorX + swayX

                let lookX = cameo.stealLetter ? -side * 2.6 : 0
                if (!cameo.stealLetter) {
                  if (t > 2.4 && t <= 3.1) {
                    lookX = -3.4 * smoothstep((t - 2.4) / 0.35)
                  } else if (t > 3.1 && t <= 3.85) {
                    lookX = -3.4 + 6.8 * smoothstep((t - 3.1) / 0.4)
                  } else if (t > 3.85) {
                    lookX = 3.4 * (1 - smoothstep((t - 3.85) / 0.3))
                  }
                }

                const climbWobble =
                  cameo.stolen && t >= ascendStart
                    ? Math.sin(t * 16) * 0.14
                    : swayX / 95

                drawCameoHead(ctx, headX, headY, {
                  scale: 0.84,
                  tilt: climbWobble * (cameo.upsideDown ? -1 : 1),
                  lookX: cameo.upsideDown ? -lookX : lookX,
                  lookY: cameo.stealLetter && !cameo.stolen ? 0.5 : 0,
                  shades: true,
                  upsideDown: cameo.upsideDown,
                  t,
                  alpha: 1,
                })

                const pawOffset = t >= ascendStart ? Math.sin(t * 16) * 5 : 0
                if (!cameo.stealLetter) {
                  drawPaw(ctx, headX - 8, headY - 21 + pawOffset, 0.84, -0.45)
                  drawPaw(ctx, headX + 8, headY - 15 - pawOffset, 0.84, 0.45)
                } else {
                  // Rope-holding paw stays on the rope; free paw reaches, grabs, tugs, and carries the letter!
                  const ropePawX = headX + side * 6
                  const ropePawY = headY - 20 + pawOffset
                  drawPaw(ctx, ropePawX, ropePawY, 0.84, side * 0.4)

                  const freeRestX = headX - side * 14
                  const freeRestY = headY + 4

                  if (t < descendEnd) {
                    // Rappelling down: both paws on the rope
                    drawPaw(ctx, headX - side * 6, headY - 14, 0.84, -side * 0.4)
                  } else if (t < 2.62) {
                    // Reach across to grip the exact letter
                    const rp = smoothstep((t - descendEnd) / (2.62 - descendEnd))
                    const px = (headX - side * 6) + (tx - (headX - side * 6)) * rp
                    const py = (headY - 14) + (ty - (headY - 14)) * rp
                    drawPaw(ctx, px, py, 0.85, -side * 0.35)
                  } else if (t < 3.34) {
                    // Tug & strain the letter off the heading!
                    const tp = smoothstep((t - 2.62) / (3.34 - 2.62))
                    const tremor = Math.sin(t * 56) * 0.85 * tp
                    const lx = tx + side * (9.5 * tp) + tremor
                    const ly = ty - tp * 1.5
                    const lAngle = side * (0.22 * tp)
                    drawStolenLetter(ctx, cameo.heist, lx, ly, lAngle, 1 + 0.06 * tp, 1 - 0.04 * tp, 1, tp > 0.15)
                    drawPaw(ctx, lx + side * 4, ly + 2, 0.85, lAngle - side * 0.3)
                  } else if (t < ascendStart) {
                    // POP free & tuck smoothly into the mascot's side grasp!
                    if (!cameo.popped) {
                      cameo.popped = true
                      spawnPopSparks(particles, tx, ty, 6)
                    }
                    const tuckP = smoothstep((t - 3.34) / (ascendStart - 3.34))
                    const startLX = tx + side * 9.5
                    const startLY = ty - 1.5
                    const endLX = freeRestX - side * 4
                    const endLY = freeRestY + 2
                    const lx = startLX + (endLX - startLX) * tuckP
                    const ly = startLY + (endLY - startLY) * tuckP - Math.sin(tuckP * Math.PI) * 6
                    const lAngle = side * 0.22 * (1 - tuckP) + Math.sin(t * 10) * 0.08 * tuckP
                    drawStolenLetter(ctx, cameo.heist, lx, ly, lAngle, 1, 1, 1, true)
                    drawPaw(ctx, lx + side * 4, ly + 2, 0.85, -side * 0.3)
                  } else if (cameo.stolen && cameo.heist) {
                    // Climb back up carrying the stolen letter cleanly in the free paw!
                    const lx = freeRestX - side * 4
                    const ly = freeRestY + 2
                    const lAngle = Math.sin(t * 12) * 0.16
                    drawStolenLetter(ctx, cameo.heist, lx, ly, lAngle, 1, 1, 1, true)
                    drawPaw(ctx, lx + side * 4, ly + 2, 0.85, -side * 0.3)
                  }
                }
              }

              ctx.restore()
            }
          }
        } else if (cameo.kind === 'corner-peek') {
          if (t >= cameo.duration) {
            finishCameo(9500 + Math.random() * 10500)
          } else {
            const side = cameo.side
            const edgeX = side === 1 ? width : 0
            const enter = smoothstep(t / 0.65)
            const exit = smoothstep((cameo.duration - t) / 0.75)
            const show = Math.min(enter, exit)

            if (show > 0.005) {
              const headX = edgeX + side * 42 - side * 56 * show
              const tilt = -side * 0.34 * show
              const lookX = -side * 2.5
              const waving = t > 1.3 && t < 3.1
              const waveAngle = waving ? Math.sin(t * 14) * 0.45 : 0

              drawCameoHead(ctx, headX, cameo.y, {
                scale: 0.86,
                tilt,
                lookX,
                lookY: -0.4,
                happy: t > 1.6 && t < 2.8,
                t,
                alpha: 1,
              })

              drawPaw(ctx, edgeX - side * 4, cameo.y + 16, 0.88, side === 1 ? -1.45 : 1.45)
              if (waving && show > 0.6) {
                drawPaw(
                  ctx,
                  headX - side * 22,
                  cameo.y - 10 + Math.sin(t * 14) * 3.5,
                  0.86,
                  waveAngle
                )
              }
            }
          }
        } else if (cameo.kind === 'jetpack-zip') {
          const totalDist = Math.abs(cameo.endX - cameo.startX)
          const covered = Math.abs(cameo.x - cameo.startX)
          const progress = covered / Math.max(1, totalDist)

          const isHovering = progress >= cameo.hoverAt && cameo.hoverDone < cameo.hoverLen

          if (isHovering) {
            cameo.hoverDone += dt
          } else {
            const boost = cameo.hoverDone >= cameo.hoverLen ? 1.55 : 1
            cameo.x += cameo.dir * cameo.speed * boost * dt
          }

          const done =
            (cameo.dir === 1 && cameo.x >= cameo.endX) ||
            (cameo.dir === -1 && cameo.x <= cameo.endX)

          if (done) {
            finishCameo(10000 + Math.random() * 11000)
          } else {
            const bob = Math.sin(t * 6.5) * 6
            const y = cameo.baseY + bob
            const tilt = isHovering ? Math.sin(t * 4) * 0.08 : cameo.dir * 0.24

            particleCooldown -= dt
            if (particleCooldown <= 0 && cameo.x > 10 && cameo.x < width - 10) {
              particleCooldown = isHovering ? 0.09 : 0.045
              particles.push({
                kind: 'puff',
                x: cameo.x - cameo.dir * 16,
                y: y + 10 + (Math.random() - 0.5) * 6,
                vx: -cameo.dir * (40 + Math.random() * 35),
                vy: 14 + Math.random() * 18,
                r: 3 + Math.random() * 3.5,
                age: 0,
                life: 0.45 + Math.random() * 0.2,
              })
            }

            drawCameoHead(ctx, cameo.x, y, {
              scale: 0.8,
              tilt,
              lookX: isHovering ? 0 : cameo.dir * 3,
              lookY: isHovering ? 0.5 : -0.6,
              winking: isHovering && cameo.hoverDone > 0.35 && cameo.hoverDone < 0.75,
              t,
              alpha: 0.98,
            })
          }
        } else if (cameo.kind === 'card-pullup') {
          const r = cameo.target?.getBoundingClientRect?.()
          if (t >= cameo.duration || !r || r.top < 70 || r.top > height - 40) {
            finishCameo(9500 + Math.random() * 10500)
          } else {
            const edgeY = r.top
            const cx = r.left + r.width * cameo.offsetRatio

            const gripIn = smoothstep(t / 0.35)
            const gripOut = smoothstep((cameo.duration - t) / 0.38)
            const gripAlpha = Math.min(gripIn, gripOut)

            let pull = 0
            if (t >= 0.4 && t < 1.3) {
              pull = smoothstep((t - 0.4) / 0.9)
            } else if (t >= 1.3 && t < 3.65) {
              pull = 1
            } else if (t >= 3.65 && t < 4.7) {
              pull = 1 - smoothstep((t - 3.65) / 1.05)
            }

            let lookX = 0
            let tilt = 0
            if (t > 1.45 && t <= 2.35) {
              const p = smoothstep((t - 1.45) / 0.35)
              lookX = -3.4 * p
              tilt = -0.09 * p
            } else if (t > 2.35 && t <= 3.35) {
              const p = smoothstep((t - 2.35) / 0.4)
              lookX = -3.4 + 6.8 * p
              tilt = -0.09 + 0.18 * p
            } else if (t > 3.35) {
              const p = smoothstep((t - 3.35) / 0.3)
              lookX = 3.4 * (1 - p)
              tilt = 0.09 * (1 - p)
            }

            const headY = edgeY + 44 - pull * 50

            if (pull > 0.005) {
              ctx.save()
              ctx.beginPath()
              ctx.rect(0, 0, width, edgeY + 1)
              ctx.clip()
              drawCameoHead(ctx, cx, headY, {
                scale: 0.86,
                tilt,
                lookX,
                lookY: -0.6,
                t,
                alpha: 1,
              })
              ctx.restore()
            }

            if (gripAlpha > 0.02) {
              ctx.save()
              ctx.globalAlpha = gripAlpha
              const handLift = (1 - gripIn) * 6 + (1 - gripOut) * 6
              drawPaw(ctx, cx - 17, edgeY + 1 + handLift, 0.92, -0.12)
              drawPaw(ctx, cx + 17, edgeY + 1 + handLift, 0.92, 0.12)
              ctx.restore()
            }
          }
        } else if (cameo.kind === 'card-side') {
          const r = cameo.target?.getBoundingClientRect?.()
          if (t >= cameo.duration || !r || r.top > height - 60 || r.bottom < 80) {
            finishCameo(9500 + Math.random() * 10500)
          } else {
            const side = cameo.side
            const edgeX = side === 1 ? r.right : r.left
            const cy = r.top + r.height * cameo.yRatio

            const enter = smoothstep(t / 0.65)
            const exit = smoothstep((cameo.duration - t) / 0.75)
            const show = Math.min(enter, exit)

            const headX = edgeX - side * 40 + side * 50 * show
            const tilt = side * 0.28 * show
            const lookX = side * 2.4 + Math.sin(t * 2.8) * 1.2
            const winking = t > 2.0 && t < 2.5

            if (show > 0.005) {
              ctx.save()
              ctx.beginPath()
              if (side === 1) {
                ctx.rect(edgeX - 1, 0, width - edgeX + 1, height)
              } else {
                ctx.rect(0, 0, edgeX + 1, height)
              }
              ctx.clip()
              drawCameoHead(ctx, headX, cy, {
                scale: 0.84,
                tilt,
                lookX,
                lookY: Math.cos(t * 2.2) * 0.8,
                winking,
                t,
                alpha: 1,
              })
              ctx.restore()
            }

            if (show > 0.08) {
              ctx.save()
              ctx.globalAlpha = Math.min(1, show * 1.5)
              drawPaw(ctx, edgeX, cy + 12, 0.88, side === 1 ? 1.45 : -1.45)
              ctx.restore()
            }
          }
        } else if (cameo.kind === 'bottom-spy') {
          if (t >= cameo.duration) {
            finishCameo(9500 + Math.random() * 10500)
          } else {
            const edgeY = height
            const gripIn = smoothstep(t / 0.35)
            const gripOut = smoothstep((cameo.duration - t) / 0.4)
            const gripAlpha = Math.min(gripIn, gripOut)

            let pull = 0
            if (t >= 0.35 && t < 1.15) {
              pull = smoothstep((t - 0.35) / 0.8)
            } else if (t >= 1.15 && t < 3.45) {
              pull = 1
            } else if (t >= 3.45 && t < 4.25) {
              pull = 1 - smoothstep((t - 3.45) / 0.8)
            }

            const lookX = Math.sin(t * 2.4) * 3.1
            const happy = t > 2.3 && t < 3.1
            const headY = edgeY + 44 - pull * 56

            if (pull > 0.005) {
              drawCameoHead(ctx, cameo.x, headY, {
                scale: 0.88,
                tilt: lookX * 0.025,
                lookX,
                lookY: -1.4,
                happy,
                t,
                alpha: 1,
              })
            }

            if (gripAlpha > 0.02) {
              ctx.save()
              ctx.globalAlpha = gripAlpha
              const handDrop = (1 - gripIn) * 8 + (1 - gripOut) * 8
              drawPaw(ctx, cameo.x - 18, edgeY - 3 + handDrop, 0.92, -0.15)
              drawPaw(ctx, cameo.x + 18, edgeY - 3 + handDrop, 0.92, 0.15)
              ctx.restore()
            }
          }
        } else if (cameo.kind === 'walk') {
          const totalDist = Math.abs(cameo.endX - cameo.startX)
          const covered = Math.abs(cameo.x - cameo.startX)
          const progress = covered / Math.max(1, totalDist)

          const isPausing =
            cameo.pauseLen > 0 &&
            progress >= cameo.pauseAt &&
            cameo.pausedDone < cameo.pauseLen

          if (isPausing) {
            cameo.pausedDone += dt
          } else {
            const boost = cameo.pausedDone >= cameo.pauseLen && cameo.pauseLen > 0 ? 1.25 : 1
            cameo.x += cameo.dir * cameo.speed * boost * dt
            cameo.walkPhase += dt * 9.5 * boost
          }

          const done =
            (cameo.dir === 1 && cameo.x >= cameo.endX) ||
            (cameo.dir === -1 && cameo.x <= cameo.endX)

          if (done) {
            finishCameo(10500 + Math.random() * 10500)
          } else {
            const bounce = isPausing ? 0 : Math.abs(Math.sin(cameo.walkPhase)) * 4.5
            const y = height - 30 - bounce
            const tilt = isPausing ? Math.sin(t * 3) * 0.08 : Math.sin(cameo.walkPhase * 0.5) * 0.07

            if (!isPausing) {
              particleCooldown -= dt
              if (particleCooldown <= 0 && cameo.x > 40 && cameo.x < width - 40) {
                particleCooldown = 0.58 + Math.random() * 0.4
                particles.push({
                  kind: 'note',
                  x: cameo.x + cameo.dir * 12,
                  y: y - 16,
                  vx: cameo.dir * (10 + Math.random() * 14),
                  vy: -(24 + Math.random() * 14),
                  age: 0,
                  life: 1.35,
                  glyph: Math.random() > 0.45 ? '♪' : '♫',
                })
              }
            }

            drawCameoHead(ctx, cameo.x, y, {
              scale: 0.78,
              tilt,
              lookX: isPausing ? 0 : cameo.dir * 2.8,
              lookY: isPausing ? -2.6 : -1.2,
              whistling: !isPausing,
              t,
              alpha: 0.97,
              walking: true,
              walkPhase: cameo.walkPhase,
            })
          }
        }
        }
      } else {
        setCameoVisibleFlag(false)
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.age += dt
        if (p.age >= p.life) {
          particles.splice(i, 1)
          continue
        }
        p.x += p.vx * dt + (p.kind === 'note' ? Math.sin(p.age * 6) * 0.35 : 0)
        p.y += p.vy * dt
        if (p.kind === 'spark') {
          p.vx *= Math.pow(0.88, dt * 60)
          p.vy += 120 * dt
        }
        const ratio = p.age / p.life

        ctx.save()
        if (p.kind === 'note') {
          ctx.globalAlpha = Math.sin(ratio * Math.PI) * 0.85
          ctx.font = '600 13px ui-monospace, SFMono-Regular, monospace'
          ctx.fillStyle = '#f89808'
          ctx.fillText(p.glyph, p.x, p.y)
        } else if (p.kind === 'spark') {
          ctx.globalAlpha = Math.max(0, 1 - ratio)
          ctx.fillStyle = ratio < 0.45 ? '#fffbeb' : '#fbbf24'
          ctx.beginPath()
          ctx.arc(p.x, p.y, Math.max(0.4, p.r * (1 - ratio * 0.65)), 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.globalAlpha = (1 - ratio) * 0.65
          ctx.fillStyle = ratio < 0.4 ? '#fbbf24' : '#f89808'
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * (1 + ratio * 0.9), 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }

      if (cameo || particles.length > 0) {
        rafId = requestAnimationFrame(tick)
      } else {
        setCameoVisibleFlag(false)
        ctx.clearRect(0, 0, width, height)
        rafId = null
      }
    }

    const onSummon = () => {
      summonedByClick = true
      if (timerId) {
        clearTimeout(timerId)
        timerId = null
      }
      if (!cameo) return
      wasInterruptedByClick = true
      restoreStolenLetter()
      if (cameo.kind === 'bg-rip-taunt-proxy') {
        // InteractiveGridCanvas is already ducking this mascot directly
        finishCameo()
        return
      }
      if (!cameo.retreating) {
        if (lastMascotPos) {
          spawnPopSparks(particles, lastMascotPos.x, lastMascotPos.y, 5)
        }
        cameo.retreating = true
        cameo.retreatAge = 0
        if (!rafId) {
          lastTime = performance.now()
          rafId = requestAnimationFrame(tick)
        }
      }
    }

    const onRelease = () => {
      summonedByClick = false
      if (!pausedForCrumble && enabledRef.current && !cameo) {
        const delay = wasInterruptedByClick
          ? 2400 + Math.random() * 2200
          : 4200 + Math.random() * 4800
        wasInterruptedByClick = false
        scheduleNext(delay)
      }
    }

    const onCrumble = () => {
      pausedForCrumble = true
      finishCameo()
      particles = []
      restoreStolenLetter()
      ctx.clearRect(0, 0, width, height)
    }
    const onCrumbleFix = () => {
      pausedForCrumble = false
      if (!summonedByClick) {
        scheduleNext(5000)
      }
    }

    resize()
    scheduleNext(3600)
    window.addEventListener('resize', resize)
    window.addEventListener('erdiha-mascot-summon', onSummon)
    window.addEventListener('erdiha-mascot-release', onRelease)
    window.addEventListener('erdiha-crumble', onCrumble)
    window.addEventListener('erdiha-crumble-fix', onCrumbleFix)

    return () => {
      lastMascotPos = null
      setCameoVisibleFlag(false)
      if (timerId) clearTimeout(timerId)
      if (rafId) cancelAnimationFrame(rafId)
      restoreStolenLetter()
      window.removeEventListener('resize', resize)
      window.removeEventListener('erdiha-mascot-summon', onSummon)
      window.removeEventListener('erdiha-mascot-release', onRelease)
      window.removeEventListener('erdiha-crumble', onCrumble)
      window.removeEventListener('erdiha-crumble-fix', onCrumbleFix)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hidden md:block pointer-events-none fixed inset-0 z-30"
    />
  )
}
