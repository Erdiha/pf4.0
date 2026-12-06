'use client'

import React, { useEffect, useRef } from 'react'

const TILE_SIZE = 24
const WAVE_SPEED = 580
const WAVE_WIDTH = 120
const BASE_SPRING_K = 0.085
const BASE_DAMPING = 0.81
const ANG_SPRING_K = 0.09
const ANG_DAMPING = 0.81

const BLOCK_CLICK_SELECTOR = [
  'header',
  'nav',
  'footer',
  'a',
  'button',
  'input',
  'textarea',
  'select',
  'label',
  'summary',
  'article',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'p',
  'li',
  'ul',
  'ol',
  'dl',
  'dt',
  'dd',
  'img',
  'svg',
  'kbd',
  'code',
  '[role="button"]',
  '[role="dialog"]',
  '[aria-modal="true"]',
  '.rounded-3xl',
  '.rounded-2xl',
  '.rounded-xl',
  '.rounded-full',
].join(', ')

function hasDirectText(el) {
  if (!el || !el.childNodes) return false
  for (let i = 0; i < el.childNodes.length; i++) {
    const node = el.childNodes[i]
    if (node.nodeType === 3 && node.textContent && node.textContent.trim().length > 0) {
      return true
    }
  }
  return false
}

function isBackgroundClick(target) {
  if (!(target instanceof Element)) return true
  if (target.closest(BLOCK_CLICK_SELECTOR)) return false
  if (hasDirectText(target)) return false
  return true
}

function hash2d(c, r) {
  const n = Math.sin(c * 127.1 + r * 311.7) * 43758.5453123
  return n - Math.floor(n)
}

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

function getMascotDepth(m) {
  const t = m.age
  const life = m.duration
  const enter = Math.min(1, t / 0.32)
  const exit = Math.max(0, Math.min(1, (life - t) / 0.38))
  const easeIn = 1 - Math.pow(1 - enter, 3)
  const easeOut = exit * exit * (3 - 2 * exit)
  return easeIn * easeOut
}

function draw3DMascot(ctx, m, depth) {
  const t = m.age
  if (depth <= 0.01) return

  const bob = Math.sin(t * 6.5) * 2.2 * depth
  const headTilt = Math.sin(t * 4.8) * 0.09
  const antennaSway = Math.sin(t * 8.2) * 0.14
  const waveAngle = Math.sin(t * 16) * 0.45 - 0.55
  const isWinking = t > 0.48 && t < 0.96
  const scale = 0.36 + depth * 0.72

  ctx.save()
  ctx.globalAlpha = Math.min(1, depth * 1.4)
  ctx.translate(m.x, m.y + bob + (1 - depth) * 9)
  ctx.scale(scale, scale)

  const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 44)
  glow.addColorStop(0, 'rgba(248, 152, 8, 0.36)')
  glow.addColorStop(0.55, 'rgba(251, 191, 36, 0.12)')
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(0, 0, 44, 0, Math.PI * 2)
  ctx.fill()

  ctx.save()
  ctx.translate(23, 8)
  ctx.rotate(waveAngle)
  const handGrad = ctx.createRadialGradient(-2, -6, 1, 0, -5, 11)
  handGrad.addColorStop(0, '#ffffff')
  handGrad.addColorStop(0.58, '#fef3c7')
  handGrad.addColorStop(1, '#78716c')
  ctx.fillStyle = handGrad
  ctx.beginPath()
  ctx.ellipse(0, -6, 5.2, 8.8, 0, 0, Math.PI * 2)
  ctx.fill()
  const tipGrad = ctx.createRadialGradient(-1, -14, 0.6, 0, -13, 4.5)
  tipGrad.addColorStop(0, '#fef9c3')
  tipGrad.addColorStop(0.6, '#fbbf24')
  tipGrad.addColorStop(1, '#d96b08')
  ctx.fillStyle = tipGrad
  ctx.beginPath()
  ctx.arc(0, -13, 3.8, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  ctx.save()
  ctx.rotate(headTilt)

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
    ctx.arc(side * 5, -12, 4.5, 0, Math.PI * 2)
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
  rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.7)')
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
  sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0.34)')
  sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = sheenGrad
  drawRoundedRect(ctx, -13.5, -9, 27, 7.5, 3.75)
  ctx.fill()

  ctx.strokeStyle = '#fbbf24'
  ctx.fillStyle = '#fbbf24'
  ctx.lineWidth = 2.4
  ctx.lineCap = 'round'

  const drawHappyEye = (cx) => {
    ctx.beginPath()
    ctx.arc(cx, -1.2, 3.2, Math.PI * 1.12, Math.PI * 1.88)
    ctx.stroke()
  }

  const drawOpenEye = (cx) => {
    ctx.fillStyle = '#fbbf24'
    ctx.beginPath()
    ctx.arc(cx, -2, 3, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(cx - 1, -3, 1.15, 0, Math.PI * 2)
    ctx.fill()
  }

  if (m.mood === 0) {
    drawOpenEye(-6.4)
    if (isWinking) {
      drawHappyEye(6.4)
    } else {
      drawOpenEye(6.4)
    }
  } else if (m.mood === 1) {
    drawHappyEye(-6.4)
    drawHappyEye(6.4)
  } else {
    if (isWinking) {
      drawHappyEye(-6.4)
    } else {
      drawOpenEye(-6.4)
    }
    drawOpenEye(6.4)
  }

  ctx.strokeStyle = '#fde68a'
  ctx.lineWidth = 2.1
  ctx.beginPath()
  ctx.arc(0, 2.4, 4.4, 0.14 * Math.PI, 0.86 * Math.PI)
  ctx.stroke()

  ctx.fillStyle = 'rgba(244, 114, 182, 0.48)'
  ctx.beginPath()
  ctx.ellipse(-10.8, 2.8, 2.6, 1.5, 0, 0, Math.PI * 2)
  ctx.ellipse(10.8, 2.8, 2.6, 1.5, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
  ctx.restore()
}

export default function InteractiveGridCanvas({ darkMode, enabled = true }) {
  const canvasRef = useRef(null)
  const darkRef = useRef(darkMode)
  const enabledRef = useRef(enabled)
  darkRef.current = darkMode
  enabledRef.current = enabled

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let maxRadius = 1200
    let tiles = []
    let waves = []
    let mascots = []
    let moodCounter = 0
    let rafId = null
    let lastTime = 0
    let crumbleMode = 'idle'
    let crumbleTime = 0

    const buildGrid = () => {
      if (window.innerWidth < 768) {
        tiles = []
        waves = []
        mascots = []
        return
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      maxRadius = Math.hypot(width, height) * 1.05
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const cols = Math.ceil(width / TILE_SIZE) + 1
      const rows = Math.ceil(height / TILE_SIZE) + 1
      tiles = new Array(cols * rows)
      let idx = 0
      for (let r = 0; r < rows; r++) {
        const oy = r * TILE_SIZE
        for (let c = 0; c < cols; c++) {
          const ox = c * TILE_SIZE
          const h1 = hash2d(c, r)
          const h2 = hash2d(c + 19, r + 43)
          const h3 = hash2d(c + 71, r + 13)
          tiles[idx++] = {
            ox,
            oy,
            cx: ox + TILE_SIZE * 0.5,
            cy: oy + TILE_SIZE * 0.5,
            dx: 0,
            dy: 0,
            vx: 0,
            vy: 0,
            angle: 0,
            angVel: 0,
            energy: 0,
            driftAngle: (h2 - 0.5) * 0.85,
            spinDir: h1 > 0.5 ? 1 : -1,
            mass: 0.82 + h3 * 0.42,
            springK: BASE_SPRING_K * (0.86 + h2 * 0.28),
            crumbleDelay: 0,
            pileFloorY: height - TILE_SIZE * 0.5,
            crumbleSettled: false,
          }
        }
      }
      waves = []
      mascots = []
      crumbleMode = 'idle'
      crumbleTime = 0
      drawFrame(0, true)
    }

    const drawFrame = (dt, staticOnly = false) => {
      const isDark = darkRef.current
      const voidFill = isDark ? '#020203' : '#dad5ca'
      const tileFill = isDark ? '#09090b' : '#f8f7f4'

      const energyDecay = staticOnly ? 1 : Math.exp(-dt * 4.2)
      const stepScale = staticOnly ? 0 : Math.min(dt * 60, 2)

      if (staticOnly || !enabledRef.current) {
        ctx.fillStyle = tileFill
        ctx.fillRect(0, 0, width, height)
        return false
      }

      if (waves.length > 0) {
        for (let w = waves.length - 1; w >= 0; w--) {
          const wave = waves[w]
          wave.radius += wave.speed * dt
          const progress = Math.min(1, wave.radius / maxRadius)
          const smoothFade = Math.pow(1 - progress, 2.2)
          wave.strength = smoothFade * wave.power
          if (wave.strength < 0.002 && wave.radius > WAVE_WIDTH) {
            waves.splice(w, 1)
          }
        }
      }

      if (mascots.length > 0) {
        for (let m = mascots.length - 1; m >= 0; m--) {
          mascots[m].age += dt
          if (mascots[m].age >= mascots[m].duration) {
            mascots.splice(m, 1)
          }
        }
      }

      if (crumbleMode === 'falling') { crumbleTime += dt }
      let active = waves.length > 0 || mascots.length > 0 || crumbleMode === 'falling'
      const lifted = []

      ctx.fillStyle = voidFill
      ctx.fillRect(0, 0, width, height)

      for (let m = 0; m < mascots.length; m++) {
        const depth = getMascotDepth(mascots[m])
        if (depth < 0.38) {
          draw3DMascot(ctx, mascots[m], depth)
        }
      }

      ctx.fillStyle = tileFill

      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i]

        for (let w = 0; w < waves.length; w++) {
          const wave = waves[w]
          const rx = t.cx - wave.x
          const ry = t.cy - wave.y
          const dist = Math.hypot(rx, ry)
          const diff = dist - wave.radius
          if (Math.abs(diff) < WAVE_WIDTH * 1.55 && dist > 0.001) {
            const norm = diff / (WAVE_WIDTH * 0.46)
            const gaussian = Math.exp(-0.5 * norm * norm)
            const impulse = gaussian * wave.strength
            if (impulse > 0.001) {
              const nx = rx / dist
              const ny = ry / dist
              const cosA = Math.cos(t.driftAngle)
              const sinA = Math.sin(t.driftAngle)
              const dirX = nx * cosA - ny * sinA
              const dirY = nx * sinA + ny * cosA
              const force = (impulse * 1.6 * stepScale) / t.mass
              t.vx += dirX * force
              t.vy += dirY * force
              t.angVel += ((impulse * 0.028 * stepScale) / t.mass) * t.spinDir
              t.energy = Math.min(1, t.energy + impulse * 0.45 * stepScale)
            }
          }
        }

        for (let m = 0; m < mascots.length; m++) {
          const masc = mascots[m]
          const rx = t.cx - masc.x
          const ry = t.cy - masc.y
          const dist = Math.hypot(rx, ry)
          const depth = getMascotDepth(masc)
          if (dist < 78 && dist > 0.001 && depth > 0.08) {
            const push = (1 - dist / 78) * depth * 2.4 * stepScale
            t.vx += (rx / dist) * push
            t.vy += (ry / dist) * push
            t.energy = Math.max(t.energy, (1 - dist / 78) * depth * 0.9)
          }
        }

        if (crumbleMode === 'falling') {
          if (crumbleTime >= t.crumbleDelay) {
            if (!t.crumbleSettled) {
              t.vy += 1.05 * stepScale
              t.dx += t.vx * stepScale
              t.dy += t.vy * stepScale
              t.angle += t.angVel * stepScale
              t.energy = 0.85
              if (t.cy + t.dy >= t.pileFloorY) {
                t.dy = t.pileFloorY - t.cy
                t.vy = -t.vy * 0.25
                t.vx *= 0.72
                t.angVel *= 0.6
                if (Math.abs(t.vy) < 0.7 && Math.abs(t.vx) < 0.2) {
                  t.vy = 0
                  t.vx = 0
                  t.angVel = 0
                  t.crumbleSettled = true
                }
              }
            }
            lifted.push(t)
            continue
          }
        } else {
          const ax = -t.dx * t.springK * stepScale
          const ay = -t.dy * t.springK * stepScale
          const damp = Math.pow(BASE_DAMPING, stepScale)
          t.vx = (t.vx + ax) * damp
          t.vy = (t.vy + ay) * damp
          t.dx += t.vx * stepScale
          t.dy += t.vy * stepScale

          const angAcc = -t.angle * ANG_SPRING_K * stepScale
          const angDamp = Math.pow(ANG_DAMPING, stepScale)
          t.angVel = (t.angVel + angAcc) * angDamp
          t.angle += t.angVel * stepScale

          t.energy *= energyDecay
        }

        const disp = Math.hypot(t.dx, t.dy)
        const isMoving =
          disp > 0.03 ||
          Math.abs(t.vx) > 0.03 ||
          Math.abs(t.vy) > 0.03 ||
          Math.abs(t.angle) > 0.002 ||
          Math.abs(t.angVel) > 0.002 ||
          t.energy > 0.003

        if (isMoving) {
          active = true
          lifted.push(t)
        } else {
          t.dx = 0
          t.dy = 0
          t.vx = 0
          t.vy = 0
          t.angle = 0
          t.angVel = 0
          t.energy = 0
          ctx.fillRect(t.ox, t.oy, TILE_SIZE + 0.6, TILE_SIZE + 0.6)
        }
      }

      if (!active) {
        ctx.fillStyle = tileFill
        ctx.fillRect(0, 0, width, height)
        return false
      }

      for (let j = 0; j < lifted.length; j++) {
        const t = lifted[j]
        const dispFactor = Math.min(1, Math.hypot(t.dx, t.dy) / 9)
        const e = Math.max(t.energy, dispFactor * 0.75)
        const smooth = e * e * (3 - 2 * e)
        const scale = 1 - smooth * 0.22
        const size = TILE_SIZE * scale
        const half = size * 0.5

        ctx.save()
        ctx.translate(t.cx + t.dx, t.cy + t.dy)
        ctx.rotate(t.angle)

        if (smooth > 0.04) {
          ctx.fillStyle = isDark
            ? `rgba(0, 0, 0, ${(smooth * 0.55).toFixed(3)})`
            : `rgba(71, 85, 105, ${(smooth * 0.24).toFixed(3)})`
          const offset = smooth * 2.6
          ctx.fillRect(-half + offset * 0.35, -half + offset, size, size)
        }

        ctx.fillStyle = tileFill
        ctx.fillRect(-half, -half, size, size)

        if (smooth > 0.01) {
          ctx.fillStyle = isDark
            ? `rgba(248, 152, 8, ${(smooth * 0.16).toFixed(3)})`
            : `rgba(255, 255, 255, ${(smooth * 0.9).toFixed(3)})`
          ctx.fillRect(-half, -half, size, size)
        }

        if (smooth > 0.02) {
          const borderAlpha = smooth * (isDark ? 0.24 : 0.16)
          ctx.strokeStyle = isDark
            ? `rgba(148, 163, 184, ${borderAlpha.toFixed(3)})`
            : `rgba(71, 85, 105, ${borderAlpha.toFixed(3)})`
          ctx.lineWidth = 0.85
          ctx.strokeRect(-half + 0.4, -half + 0.4, size - 0.8, size - 0.8)
        }
        ctx.restore()
      }

      for (let m = 0; m < mascots.length; m++) {
        const depth = getMascotDepth(mascots[m])
        if (depth >= 0.38) {
          draw3DMascot(ctx, mascots[m], depth)
        }
      }

      return active
    }

    const setRippleShield = (on) => {
      if (on) {
        if (document.documentElement.dataset.rippleActive !== 'true') {
          document.documentElement.dataset.rippleActive = 'true'
        }
      } else if (document.documentElement.dataset.rippleActive) {
        delete document.documentElement.dataset.rippleActive
      }
    }

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      const stillActive = drawFrame(dt, false)
      if (stillActive) {
        setRippleShield(crumbleMode !== 'falling')
        rafId = requestAnimationFrame(tick)
      } else {
        setRippleShield(false)
        rafId = null
      }
    }

    const startLoop = () => {
      if (rafId !== null) return
      lastTime = performance.now()
      rafId = requestAnimationFrame(tick)
    }

    const spawnWave = (x, y, power, speed) => {
      waves.push({ x, y, radius: 0, strength: power, power, speed })
      if (waves.length > 6) waves.shift()
      setRippleShield(true)
      startLoop()
    }

    const onPointerDown = (e) => {
      if (e.button !== 0) return
      if (reducedMotion || !enabledRef.current || window.innerWidth < 768) return
      if (!isBackgroundClick(e.target)) return

      const x = e.clientX
      const y = e.clientY
      spawnWave(x, y, 0.95, WAVE_SPEED)
      mascots.push({
        x,
        y,
        age: 0,
        duration: 1.75,
        mood: moodCounter++ % 3,
      })
      if (mascots.length > 3) mascots.shift()
    }

    const onCrumble = () => {
      if (reducedMotion || !enabledRef.current || window.innerWidth < 768) return
      setRippleShield(false)
      crumbleMode = 'falling'
      crumbleTime = 0
      waves = []
      mascots = []
      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i]
        const fromBottom = Math.max(0, 1 - t.oy / Math.max(1, height))
        const r1 = hash2d(i, 7)
        const r2 = hash2d(i, 31)
        t.crumbleDelay = fromBottom * 0.42 + r1 * 0.3
        t.pileFloorY = height - TILE_SIZE * 0.5 - (r2 * 96 + (i % 4) * 14)
        t.crumbleSettled = false
        t.vx = (r1 - 0.5) * 4.5
        t.vy = -1.2 - r2 * 2.4
        t.angVel = (r2 - 0.5) * 0.16
      }
      startLoop()
    }

    const onCrumbleFix = () => {
      crumbleMode = 'idle'
      for (let i = 0; i < tiles.length; i++) {
        tiles[i].crumbleSettled = false
      }
      startLoop()
    }

    buildGrid()
    window.addEventListener('resize', buildGrid)
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('erdiha-crumble', onCrumble)
    window.addEventListener('erdiha-crumble-fix', onCrumbleFix)

    return () => {
      setRippleShield(false)
      window.removeEventListener('resize', buildGrid)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('erdiha-crumble', onCrumble)
      window.removeEventListener('erdiha-crumble-fix', onCrumbleFix)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    window.dispatchEvent(new Event('resize'))
  }, [darkMode, enabled])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hidden md:block pointer-events-none fixed inset-0 -z-10"
    />
  )
}
