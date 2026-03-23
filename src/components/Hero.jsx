import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { useShardFlair, ShardFlair } from '../hooks/useShardFlair'

const imgArrowRight  = '/assets/icons/arrow-right.svg'
const imgSearchIcon  = '/assets/icons/search.svg'
const imgChevronDown = '/assets/icons/chevron-down.svg'

const PauseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="white" style={{ display: 'block', flexShrink: 0 }}>
    <rect x="3"   y="2" width="3.5" height="12" rx="1" />
    <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
  </svg>
)
const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="white" style={{ display: 'block', flexShrink: 0 }}>
    <polygon points="4,2 14,8 4,14" />
  </svg>
)

const iconStyle = { flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)', maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center' }

export default function Hero() {
  const videoRef   = useRef(null)
  const sectionRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const pausedRef  = useRef(false)
  const [pauseBtnRef, pauseFlairRef] = useShardFlair()
  const ctaButtonRef    = useRef(null)
  const ctaFlairRef     = useRef(null)
  const searchButtonRef = useRef(null)
  const searchFlairRef  = useRef(null)

  useEffect(() => {
    function setupFlair(button, flair) {
      if (!button || !flair) return
      gsap.set(flair, { scale: 0, transformOrigin: '0 0' })
      const xSet = gsap.quickSetter(flair, 'xPercent')
      const ySet = gsap.quickSetter(flair, 'yPercent')
      function getXY(e) {
        const { left, top, width, height } = button.getBoundingClientRect()
        return {
          x: gsap.utils.clamp(0, 100, gsap.utils.mapRange(0, width,  0, 100)(e.clientX - left)),
          y: gsap.utils.clamp(0, 100, gsap.utils.mapRange(0, height, 0, 100)(e.clientY - top)),
        }
      }
      function onEnter(e) { const { x, y } = getXY(e); xSet(x); ySet(y); gsap.to(flair, { scale: 1, duration: 0.55, ease: 'power2.out' }) }
      function onLeave(e) {
        const { x, y } = getXY(e)
        gsap.killTweensOf(flair)
        gsap.to(flair, { xPercent: x > 90 ? x + 20 : x < 10 ? x - 20 : x, yPercent: y > 90 ? y + 20 : y < 10 ? y - 20 : y, scale: 0, duration: 0.45, ease: 'power2.out' })
      }
      function onMove(e) { const { x, y } = getXY(e); gsap.to(flair, { xPercent: x, yPercent: y, duration: 0.55, ease: 'power2' }) }
      button.addEventListener('mouseenter', onEnter)
      button.addEventListener('mouseleave', onLeave)
      button.addEventListener('mousemove',  onMove)
      return () => { button.removeEventListener('mouseenter', onEnter); button.removeEventListener('mouseleave', onLeave); button.removeEventListener('mousemove', onMove) }
    }
    const cleanupCta    = setupFlair(ctaButtonRef.current,    ctaFlairRef.current)
    const cleanupSearch = setupFlair(searchButtonRef.current, searchFlairRef.current)
    return () => { cleanupCta?.(); cleanupSearch?.() }
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 300])

  useEffect(() => {
    const section = sectionRef.current
    const video   = videoRef.current
    if (!section || !video) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { if (!pausedRef.current) video.play() }
      else { video.pause() }
    }, { threshold: 0.1 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  function togglePause() {
    const v = videoRef.current
    if (!v) return
    if (paused) { v.play(); setPaused(false); pausedRef.current = false }
    else { v.pause(); setPaused(true); pausedRef.current = true }
  }

  return (
    <section ref={sectionRef} style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden', background: '#000' }}>

      <motion.video
        ref={videoRef}
        autoPlay muted loop playsInline
        style={{ position: 'absolute', left: 0, right: 0, top: -300, width: '100%', height: 'calc(100% + 300px)', objectFit: 'cover', objectPosition: 'center center', y: videoY }}
      >
        <source src="/assets/intro-video.mov" type="video/mp4" />
      </motion.video>

      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0) 60%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative',
        height: '100%',
        maxWidth: '1440px', margin: '0 auto', width: '100%',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end',
        gap: 'var(--spacing-m)',
        paddingBottom: 'var(--spacing-xl)',
      }}>

        {/* Hero card + pause button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            padding: '0 var(--spacing-gutters)',
          }}
        >
          <div className="col-12-12-4-4" style={{
            background: 'var(--primary-bg)',
            padding: 'var(--spacing-m)',
            display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)',
            flexShrink: 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2xs)' }}>
              <div style={{ width: '16px', height: '8px', background: 'var(--teaser-meta)', flexShrink: 0 }} />
              <span style={{ fontSize: 'var(--font-size-2xs)', fontWeight: 500, color: 'var(--type-meta-headings)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Research
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
              <p style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 600, color: 'var(--type-heading)', lineHeight: 1.2, margin: 0 }}>
                Unraveling Neural Waste Secrets
              </p>
              <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 400, color: 'var(--type-body)', lineHeight: 1.2, margin: 0 }}>
                Groundbreaking study uncovers how the brain clears waste, offering insights into preventing neurodegenerative diseases.
              </p>
              <motion.button
                ref={ctaButtonRef}
                whileHover="hover"
                style={{
                  position: 'relative', overflow: 'hidden',
                  display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)',
                  padding: 'var(--spacing-base)',
                  background: 'var(--btn-primary-bg)',
                  cursor: 'pointer', width: '100%',
                }}
              >
                {/* Shard flair */}
                <div ref={ctaFlairRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                  <div style={{
                    position: 'absolute', left: 0, top: 0,
                    width: '400%', aspectRatio: '1',
                    transform: 'translate(-50%, -50%)',
                    clipPath: 'polygon(0% 0%, 100% 20%, 70% 100%)',
                    background: 'var(--btn-primary-hover-bg)',
                  }} />
                </div>
                {/* Content */}
                <motion.span
                  variants={{ hover: { color: 'white' } }}
                  style={{ position: 'relative', zIndex: 1, flex: 1, fontSize: 'var(--font-size-s)', fontWeight: 500, color: 'var(--btn-primary-text)', textAlign: 'left' }}
                >
                  Discover our journey
                </motion.span>
                <div style={{ position: 'relative', zIndex: 1, overflow: 'hidden', flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)' }}>
                  <motion.div
                    variants={{ hidden: { x: 0 }, visible: { x: 0 }, hover: { x: '110%' } }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    style={{ position: 'absolute', inset: 0, maskImage: `url(${imgArrowRight})`, WebkitMaskImage: `url(${imgArrowRight})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-primary-icon)' }}
                  />
                  <motion.div
                    variants={{ hidden: { x: '-110%' }, visible: { x: '-110%' }, hover: { x: '0%' } }}
                    initial={{ x: '-110%' }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    style={{ position: 'absolute', inset: 0, maskImage: `url(${imgArrowRight})`, WebkitMaskImage: `url(${imgArrowRight})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: '#ffffff' }}
                  />
                </div>
              </motion.button>
            </div>
          </div>

          {/* Pause / Play */}
          <motion.button
            ref={pauseBtnRef}
            onClick={togglePause}
            whileHover="hover"
            variants={{ hover: { background: 'var(--btn-primary-hover-bg)' } }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'relative', overflow: 'hidden',
              width: '50px', height: '50px',
              background: 'rgba(0,0,0,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', flexShrink: 0, border: 'none',
            }}
          >
            <ShardFlair flairRef={pauseFlairRef} fill />
            <div style={{ position: 'relative', zIndex: 1, overflow: 'hidden', width: '16px', height: '16px', flexShrink: 0 }}>
              <motion.div variants={{ hover: { y: '-110%' } }} initial={{ y: 0 }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {paused ? <PlayIcon /> : <PauseIcon />}
              </motion.div>
              <motion.div variants={{ hover: { y: '0%' } }} initial={{ y: '110%' }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {paused ? <PlayIcon /> : <PauseIcon />}
              </motion.div>
            </div>
          </motion.button>
        </motion.div>

        {/* Course search */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ padding: '0 var(--spacing-gutters)' }}
        >
          <div style={{
            background: 'var(--primary-bg)',
            display: 'flex', alignItems: 'center',
            gap: 'var(--spacing-gutters)', padding: 'var(--spacing-m)',
          }}>
            <p style={{ fontSize: 'var(--font-size-l)', fontWeight: 600, color: 'var(--type-heading)', whiteSpace: 'nowrap', flexShrink: 0, margin: 0 }}>
              Find a course
            </p>

            <div className="course-field" style={{
              flex: 1,
              background: 'var(--btn-text-input-bg)',
              display: 'flex', alignItems: 'center', padding: 'var(--spacing-base)',
            }}>
              <input
                type="text"
                placeholder="eg. subject or course name"
                style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: 'var(--font-size-s)', fontWeight: 500, color: 'var(--btn-text-input-text)', width: '100%' }}
              />
            </div>

            <motion.div whileHover="hover" className="course-field" style={{ flex: 1, position: 'relative', background: 'var(--btn-text-input-bg)' }}>
              <select
                defaultValue=""
                style={{
                  appearance: 'none', WebkitAppearance: 'none',
                  width: '100%',
                  background: 'transparent', border: 'none', outline: 'none',
                  fontSize: 'var(--font-size-s)', fontWeight: 500, color: 'var(--btn-text-input-text)',
                  padding: 'var(--spacing-base) var(--spacing-base) var(--spacing-base) calc(var(--spacing-base) + var(--spacing-base) + var(--spacing-xs))',
                  cursor: 'pointer',
                }}
              >
                <option value="" disabled style={{ background: '#3d3d3d' }}>Study level</option>
                <option value="undergraduate" style={{ background: '#3d3d3d' }}>Undergraduate</option>
                <option value="postgraduate" style={{ background: '#3d3d3d' }}>Postgraduate</option>
                <option value="short-courses" style={{ background: '#3d3d3d' }}>Short Courses</option>
              </select>
              <div style={{ position: 'absolute', left: 'var(--spacing-base)', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', overflow: 'hidden', flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)' }}>
                <motion.div variants={{ hover: { y: '-110%' } }} initial={{ y: 0 }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgChevronDown})`, WebkitMaskImage: `url(${imgChevronDown})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-text-input-icon)' }} />
                <motion.div variants={{ hover: { y: '0%' } }} initial={{ y: '110%' }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgChevronDown})`, WebkitMaskImage: `url(${imgChevronDown})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-text-input-icon)' }} />
              </div>
            </motion.div>

            <motion.button
              ref={searchButtonRef}
              whileHover="hover"
              style={{
                position: 'relative', overflow: 'hidden',
                display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)',
                padding: 'var(--spacing-base)',
                background: 'var(--btn-primary-bg)',
                cursor: 'pointer', flexShrink: 0,
              }}
            >
              {/* Shard flair */}
              <div ref={searchFlairRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                <div style={{
                  position: 'absolute', left: 0, top: 0,
                  width: '400%', aspectRatio: '1',
                  transform: 'translate(-50%, -50%)',
                  clipPath: 'polygon(0% 0%, 100% 20%, 70% 100%)',
                  background: 'var(--btn-primary-hover-bg)',
                }} />
              </div>
              <motion.span
                variants={{ hover: { color: 'white' } }}
                style={{ position: 'relative', zIndex: 1, fontSize: 'var(--font-size-s)', fontWeight: 500, color: 'var(--btn-primary-text)', whiteSpace: 'nowrap' }}
              >
                Search
              </motion.span>
              <div style={{ position: 'relative', zIndex: 1, overflow: 'hidden', flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)' }}>
                <motion.div variants={{ hover: { y: '-110%' } }} initial={{ y: 0 }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgSearchIcon})`, WebkitMaskImage: `url(${imgSearchIcon})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-primary-icon)' }} />
                <motion.div variants={{ hover: { y: '0%' } }} initial={{ y: '110%' }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgSearchIcon})`, WebkitMaskImage: `url(${imgSearchIcon})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: '#ffffff' }} />
              </div>
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
