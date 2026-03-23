import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useShardFlair, ShardFlair } from '../hooks/useShardFlair'

const imgArrowRight = '/assets/icons/arrow-right.svg'

const iconStyle = { flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)', maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center' }

const PauseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
    <rect x="3" y="2" width="3.5" height="12" rx="1" />
    <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
  </svg>
)
const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
    <polygon points="4,2 14,8 4,14" />
  </svg>
)

export default function CtaSlice() {
  const videoRef   = useRef(null)
  const sectionRef = useRef(null)
  const [btnRef, flairRef] = useShardFlair()
  const [pauseMobileBtnRef, pauseMobileFlairRef]   = useShardFlair()
  const [pauseDesktopBtnRef, pauseDesktopFlairRef] = useShardFlair()
  const [paused, setPaused] = useState(false)
  const pausedRef  = useRef(false)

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

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const videoY = useTransform(scrollYProgress, [0, 1], [-150, 150])

  function togglePause() {
    const v = videoRef.current
    if (!v) return
    if (paused) { v.play(); setPaused(false); pausedRef.current = false }
    else { v.pause(); setPaused(true); pausedRef.current = true }
  }

  const pauseBtn = (style, pBtnRef, pFlairRef) => (
    <motion.button
      ref={pBtnRef}
      onClick={togglePause}
      whileHover="hover"
      variants={{ hover: { background: 'var(--btn-primary-hover-bg)' } }}
      transition={{ duration: 0.2 }}
      style={{
        position: 'relative', overflow: 'hidden',
        background: 'rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', border: 'none', flexShrink: 0,
        ...style,
      }}
    >
      <ShardFlair flairRef={pFlairRef} fill />
      <div style={{ position: 'relative', zIndex: 1, overflow: 'hidden', width: '16px', height: '16px', flexShrink: 0 }}>
        <motion.div variants={{ hover: { y: '-110%' } }} initial={{ y: 0 }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {paused ? <PlayIcon /> : <PauseIcon />}
        </motion.div>
        <motion.div variants={{ hover: { y: '0%' } }} initial={{ y: '110%' }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {paused ? <PlayIcon /> : <PauseIcon />}
        </motion.div>
      </div>
    </motion.button>
  )

  return (
    <section ref={sectionRef} className="cta-section">

      {/* Video — aspect-ratio container on mobile, absolute full-bleed on desktop */}
      <div className="cta-video-wrap">
        <motion.video
          ref={videoRef} autoPlay muted loop playsInline
          style={{ position: 'absolute', left: 0, right: 0, top: -150, width: '100%', height: 'calc(100% + 300px)', objectFit: 'cover', y: videoY }}
        >
          <source src="/assets/cta-video.mp4" type="video/mp4" />
        </motion.video>
        {/* Pause button inside video — mobile only */}
        <div className="cta-pause-mobile">
          {pauseBtn({ width: '40px', height: '32px' }, pauseMobileBtnRef, pauseMobileFlairRef)}
        </div>
      </div>

      {/* Content row */}
      <div className="cta-inner">

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="col-12-12-4-4"
          style={{
            background: 'var(--primary-bg)',
            padding: 'var(--spacing-l)',
            flexShrink: 0,
            display: 'flex', flexDirection: 'column', gap: 'var(--spacing-m)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-base)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
              {/* Meta tag */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2xs)' }}>
                <div style={{ width: '16px', height: '8px', background: 'var(--teaser-meta)', flexShrink: 0 }} />
                <span style={{ fontSize: 'var(--font-size-2xs)', fontWeight: 500, color: 'var(--type-meta-headings)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Research
                </span>
              </div>
              {/* Heading */}
              <p style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 600, color: 'var(--type-heading)', lineHeight: 1.2, margin: 0 }}>
                Rewrite what's possible
              </p>
            </div>
            {/* Body */}
            <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 400, color: 'var(--type-body)', lineHeight: 1.2, margin: 0 }}>
              What does it feel like to find your purpose? Yazan found his — and it started at Aston.
            </p>
          </div>

          {/* CTA button */}
          <motion.button
            ref={btnRef}
            whileHover="hover"
            style={{
              position: 'relative', overflow: 'hidden',
              display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)',
              padding: 'var(--spacing-base)',
              background: 'var(--btn-primary-bg)', border: 'none',
              cursor: 'pointer', flexShrink: 0,
            }}
          >
            <ShardFlair flairRef={flairRef} />
            <motion.span
              variants={{ hover: { color: 'white' } }}
              style={{ position: 'relative', zIndex: 1, flex: 1, fontSize: 'var(--font-size-s)', fontWeight: 500, color: 'var(--btn-primary-text)', textAlign: 'left', whiteSpace: 'nowrap' }}
            >
              Watch Yazan's story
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
        </motion.div>

        {/* Pause button — desktop only, sits at end of content row */}
        <div className="cta-pause-desktop">
          {pauseBtn({ width: '50px', height: '50px' }, pauseDesktopBtnRef, pauseDesktopFlairRef)}
        </div>

      </div>
    </section>
  )
}
