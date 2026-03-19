import { useRef, useEffect, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'

const DownArrow = ({ color = '#c8a54a' }) => (
  <svg width="48" height="48" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 31.1767L56.816 27.8556L32.3625 53.3508V0H32.1389H27.8611H27.6375V53.3508L3.184 27.8556L0 31.1767L27.6485 60H27.8611H32.1389H32.3515L60 31.1767Z" fill={color} />
  </svg>
)

const DOT             = 10.45
const SVG_W           = 820
const SVG_H           = 449
const GOLD            = '#f5c518'
const GLOW_RADIUS     = 80
const GLOW_MAX_GROW   = 3
const RIPPLE_DURATION = 2800   // ms
const RIPPLE_MAX_R    = 420    // SVG units — covers Birmingham↔Sydney (~394)
const RIPPLE_BAND     = 18     // half-width of the wave ring
const RIPPLE_MAX_GROW = 5
const LERP            = 0.14   // smoothing factor (lower = more lag/ease)
const CANVAS_PAD      = 80     // SVG units of ghost-dot halo beyond map edges
const CANVAS_W        = SVG_W + 2 * CANVAS_PAD
const CANVAS_H        = SVG_H + 2 * CANVAS_PAD

const GOLD_PINS = [
  { name: 'San Francisco', x: 92.67,  y: 162.98 },
  { name: 'New York',      x: 185.23, y: 150.44 },
  { name: 'São Paulo',     x: 252.2,  y: 288.34 },
  { name: 'Birmingham',    x: 371.33, y: 125.37 },
  { name: 'Johannesburg',  x: 450.66, y: 300.88 },
  { name: 'Mumbai',        x: 583.83, y: 175.51 },
  { name: 'Shanghai',      x: 663.24, y: 150.44 },
  { name: 'Tokyo',         x: 703.66, y: 137.9  },
  { name: 'Sydney',        x: 703.66, y: 337.79 },
].map(p => ({ ...p, cx: p.x + DOT / 2, cy: p.y + DOT / 2 }))

export default function GlobalPartners() {
  const mapRef        = useRef(null)
  const canvasRef     = useRef(null)
  const dotsRef       = useRef([])
  const ghostDotsRef  = useRef([])
  const mouseRef      = useRef({ x: -500, y: -500 })  // raw target
  const mouseSmoothRef = useRef({ x: -500, y: -500 }) // lerped display position
  const rippleRef     = useRef([])     // [{ cx, cy, startTime, triggered: Set }]
  const firedPinsRef  = useRef(new Set())
  const hoveredPinRef = useRef(null)
  const isHoveringRef = useRef(false)
  const animFrameRef  = useRef(null)
  const inView        = useInView(mapRef, { once: true, amount: 0.3 })

  // Parse purple dot positions once
  useEffect(() => {
    fetch('/assets/world-map.svg')
      .then(r => r.text())
      .then(text => {
        const doc = new DOMParser().parseFromString(text, 'image/svg+xml')
        const realDots = Array.from(doc.querySelectorAll('rect[fill="#7a1280"]')).map(r => ({
          x: parseFloat(r.getAttribute('x')),
          y: parseFloat(r.getAttribute('y')),
          w: parseFloat(r.getAttribute('width')),
          h: parseFloat(r.getAttribute('height')),
        }))
        dotsRef.current = realDots

        // Build ghost grid: same pitch as real dots, covering full SVG, ocean cells only
        const STEP_X = 13.23, STEP_Y = 12.54, DOT_S = 10.45
        const realSet = new Set(realDots.map(d => `${Math.round(d.x / STEP_X)},${Math.round(d.y / STEP_Y)}`))
        const ghosts = []
        const colMin = -Math.ceil(CANVAS_PAD / STEP_X)
        const colMax = Math.ceil((SVG_W + CANVAS_PAD) / STEP_X)
        const rowMin = -Math.ceil(CANVAS_PAD / STEP_Y)
        const rowMax = Math.ceil((SVG_H + CANVAS_PAD) / STEP_Y)
        for (let col = colMin; col <= colMax; col++) {
          for (let row = rowMin; row <= rowMax; row++) {
            if (realSet.has(`${col},${row}`)) continue
            ghosts.push({ x: col * STEP_X, y: row * STEP_Y, w: DOT_S, h: DOT_S })
          }
        }
        ghostDotsRef.current = ghosts
      })
  }, [])

  // Core render — called every RAF frame while loop is active
  const render = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H)
    ctx.save()
    ctx.translate(CANVAS_PAD, CANVAS_PAD)
    ctx.fillStyle = GOLD

    // Lerp smooth position toward raw target each frame
    const target = mouseRef.current
    const smooth = mouseSmoothRef.current
    smooth.x += (target.x - smooth.x) * LERP
    smooth.y += (target.y - smooth.y) * LERP
    const { x: mx, y: my } = smooth

    const now = Date.now()

    // Drop expired ripples, keep active ones
    rippleRef.current = rippleRef.current.filter(r => (now - r.startTime) < RIPPLE_DURATION)
    const active = rippleRef.current

    // Chain reaction: Birmingham ripples out to all, any ripple can trigger Birmingham
    for (const ripple of active) {
      const rRadius = ((now - ripple.startTime) / RIPPLE_DURATION) * RIPPLE_MAX_R
      for (const pin of GOLD_PINS) {
        if (ripple.triggered.has(pin.name)) continue
        // Only a direct-hover Birmingham ripple spreads outward; any ripple can trigger Birmingham once
        const canTrigger = (ripple.sourcePin === 'Birmingham' && ripple.canChain !== false) || pin.name === 'Birmingham'
        if (!canTrigger) continue
        const dist = Math.sqrt((pin.cx - ripple.cx) ** 2 + (pin.cy - ripple.cy) ** 2)
        if (dist > 0 && Math.abs(dist - rRadius) < RIPPLE_BAND && !firedPinsRef.current.has(pin.name)) {
          ripple.triggered.add(pin.name)
          firedPinsRef.current.add(pin.name)
          // Chain-triggered Birmingham fires at full strength; all other chain pins stay subtle
          const intensity = pin.name === 'Birmingham' ? 1 : 0.35
          active.push({ cx: pin.cx, cy: pin.cy, startTime: now, triggered: new Set([pin.name]), sourcePin: pin.name, intensity, canChain: false })
        }
      }
    }

    for (const { x, y, w, h } of dotsRef.current) {
      const cx = x + w / 2
      const cy = y + h / 2

      // Mouse-proximity glow
      const mouseDist = Math.sqrt((cx - mx) ** 2 + (cy - my) ** 2)
      const glowT     = mouseDist < GLOW_RADIUS ? 1 - mouseDist / GLOW_RADIUS : 0
      const glowAlpha = glowT * glowT
      const glowGrow  = glowT * GLOW_MAX_GROW

      // Accumulate ripple effects across all active ripples
      let rippleAlpha = 0
      let rippleGrow  = 0
      for (const ripple of active) {
        const rProgress  = Math.min(1, (now - ripple.startTime) / RIPPLE_DURATION)
        const rRadius    = rProgress * RIPPLE_MAX_R
        const rStrength  = 1 - rProgress
        const rDist      = Math.sqrt((cx - ripple.cx) ** 2 + (cy - ripple.cy) ** 2)
        const distToWave = Math.abs(rDist - rRadius)
        if (distToWave < RIPPLE_BAND) {
          const bump      = (1 + Math.cos(Math.PI * distToWave / RIPPLE_BAND)) / 2
          const intensity = ripple.intensity ?? 1
          rippleAlpha = Math.max(rippleAlpha, bump * rStrength * 0.9 * intensity)
          rippleGrow += bump * rStrength * RIPPLE_MAX_GROW * intensity
        }
      }

      const alpha = Math.min(1, Math.max(glowAlpha, rippleAlpha))
      const grow  = glowGrow + rippleGrow

      if (alpha > 0.01) {
        ctx.globalAlpha = alpha
        ctx.fillRect(x - grow / 2, y - grow / 2, w + grow, h + grow)
      }
    }

    // Ghost dots — ocean grid cells, ripple only (no mouse glow)
    if (active.length > 0) {
      for (const { x, y, w, h } of ghostDotsRef.current) {
        const cx = x + w / 2
        const cy = y + h / 2
        let rippleAlpha = 0
        let rippleGrow  = 0
        for (const ripple of active) {
          const rProgress  = Math.min(1, (now - ripple.startTime) / RIPPLE_DURATION)
          const rRadius    = rProgress * RIPPLE_MAX_R
          const rStrength  = 1 - rProgress
          const rDist      = Math.sqrt((cx - ripple.cx) ** 2 + (cy - ripple.cy) ** 2)
          const distToWave = Math.abs(rDist - rRadius)
          if (distToWave < RIPPLE_BAND) {
            const bump      = (1 + Math.cos(Math.PI * distToWave / RIPPLE_BAND)) / 2
            const intensity = ripple.intensity ?? 1
            rippleAlpha = Math.max(rippleAlpha, bump * rStrength * 0.9 * intensity)
            rippleGrow += bump * rStrength * RIPPLE_MAX_GROW * intensity
          }
        }
        if (rippleAlpha > 0.01) {
          ctx.globalAlpha = rippleAlpha
          ctx.fillRect(x - rippleGrow / 2, y - rippleGrow / 2, w + rippleGrow, h + rippleGrow)
        }
      }
    }

    ctx.globalAlpha = 1
    ctx.restore()

    // Keep looping while hovering, any ripple active, or smooth position still settling
    const settling = Math.abs(smooth.x - target.x) > 0.5 || Math.abs(smooth.y - target.y) > 0.5
    if (isHoveringRef.current || active.length > 0 || settling) {
      animFrameRef.current = requestAnimationFrame(render)
    } else {
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H)
      animFrameRef.current = null
    }
  }, [])

  const startLoop = useCallback(() => {
    if (!animFrameRef.current) {
      animFrameRef.current = requestAnimationFrame(render)
    }
  }, [render])

  const handleMouseMove = useCallback(e => {
    const rect = mapRef.current?.getBoundingClientRect()
    if (!rect) return
    const svgX = ((e.clientX - rect.left) / rect.width)  * SVG_W
    const svgY = ((e.clientY - rect.top)  / rect.height) * SVG_H

    mouseRef.current      = { x: svgX, y: svgY }
    isHoveringRef.current = true
    startLoop()

    // Check if entering a new gold pin
    let hit = null
    for (const pin of GOLD_PINS) {
      if (Math.sqrt((svgX - pin.cx) ** 2 + (svgY - pin.cy) ** 2) < 12) {
        hit = pin; break
      }
    }
    if (hit && hit.name !== hoveredPinRef.current) {
      firedPinsRef.current = new Set([hit.name])
      rippleRef.current = [{ cx: hit.cx, cy: hit.cy, startTime: Date.now(), triggered: new Set([hit.name]), sourcePin: hit.name }]
    }
    hoveredPinRef.current = hit ? hit.name : null
  }, [startLoop])

  const handleMouseLeave = useCallback(() => {
    isHoveringRef.current = false
    hoveredPinRef.current = null
    mouseRef.current      = { x: -500, y: -500 }
    // loop self-terminates next frame if no ripple is active
  }, [])

  return (
    <section style={{ background: '#610064', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '80px 20px 80px', textAlign: 'center' }}>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px', paddingBottom: '60px' }}
        >
          <DownArrow />
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 600, color: 'white', lineHeight: 1, margin: 0 }}>
            Our Global partners
          </h2>
          <p style={{ fontSize: '16px', fontWeight: 400, color: 'rgba(255,255,255,0.8)', lineHeight: 1.2, margin: 0, maxWidth: '480px' }}>
            We work with partners across the globe to create opportunities and drive innovation
          </p>
        </motion.div>

        <motion.div
          ref={mapRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ display: 'inline-block', position: 'relative', width: '100%', maxWidth: '820px', cursor: 'crosshair', overflow: 'visible' }}
        >
          <img
            src="/assets/world-map.svg"
            alt="Global partners map"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            style={{
              position: 'absolute',
              left: `${-CANVAS_PAD / SVG_W * 100}%`,
              top: `${-CANVAS_PAD / SVG_H * 100}%`,
              width: `${CANVAS_W / SVG_W * 100}%`,
              height: `${CANVAS_H / SVG_H * 100}%`,
              pointerEvents: 'none',
              // Fade left/right edges so ripples dissolve rather than getting hard-clipped
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 8.5%, black 91.5%, transparent)',
              maskImage: 'linear-gradient(to right, transparent, black 8.5%, black 91.5%, transparent)',
            }}
          />
        </motion.div>

      </div>
    </section>
  )
}
