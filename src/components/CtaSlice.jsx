import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const imgArrowRight = '/assets/1d5d0759e081bc483aad6933508bac1e162836e6.svg'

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
  const videoRef = useRef(null)
  const [paused, setPaused] = useState(false)

  function togglePause() {
    const v = videoRef.current
    if (!v) return
    if (paused) { v.play(); setPaused(false) } else { v.pause(); setPaused(true) }
  }

  return (
    <section style={{
      position: 'relative', width: '100%', overflow: 'hidden',
      background: '#111',
      display: 'flex', alignItems: 'flex-end',
      paddingTop: '160px', paddingBottom: '48px', padding: '160px 16px 48px',
    }}>

      {/* Full-bleed video background */}
      <video
        ref={videoRef}
        autoPlay muted loop playsInline
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      >
        <source src="/assets/cta-video.mp4" type="video/mp4" />
      </video>

      {/* Content row — constrained to 1440px, card left, pause button right */}
      <div style={{
        position: 'relative', zIndex: 1,
        maxWidth: '1440px', margin: '0 auto', width: '100%',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
      }}>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background: '#0c0c0c',
            padding: '32px',
            width: '288px',
            flexShrink: 0,
            display: 'flex', flexDirection: 'column', gap: '24px',
          }}
        >
          {/* Meta + heading + body */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {/* Meta tag */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ width: '16px', height: '8px', background: '#27e0ac', flexShrink: 0 }} />
                <span style={{ fontSize: '13px', fontWeight: 500, color: 'white', letterSpacing: '0.65px', textTransform: 'uppercase' }}>
                  Research
                </span>
              </div>
              {/* Heading */}
              <p style={{ fontSize: 'clamp(18px, 2.5vw, 23px)', fontWeight: 600, color: 'white', lineHeight: 1.2, margin: 0 }}>
                Rewrite what's possible
              </p>
            </div>
            {/* Body */}
            <p style={{ fontSize: '13px', fontWeight: 400, color: '#efefef', lineHeight: 1.2, margin: 0 }}>
              What does it feel like to find your purpose? Yazan found his — and it started at Aston.
            </p>
          </div>

          {/* CTA button */}
          <motion.button
            whileHover="hover"
            transition={{ duration: 0.2 }}
            variants={{ hover: { background: '#AD14B7', borderColor: '#AD14B7' } }}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              height: '48px', padding: '0 16px',
              background: 'white', border: '2px solid white',
              cursor: 'pointer', overflow: 'hidden', flexShrink: 0,
            }}
          >
            <motion.span variants={{ hover: { color: 'white' } }} style={{ fontSize: '14px', fontWeight: 500, color: '#0c0c0c', whiteSpace: 'nowrap' }}>
              Watch Yazan's story
            </motion.span>
            <div style={{ width: '16px', height: '16px', position: 'relative', flexShrink: 0 }}>
              <div style={{ position: 'absolute', inset: '20.83% 8.33%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '14px', height: '20px', transform: 'rotate(90deg)' }}>
                  <motion.img variants={{ hover: { filter: 'brightness(0) invert(1)' } }} alt="" style={{ width: '100%', height: '100%', display: 'block' }} src={imgArrowRight} />
                </div>
              </div>
            </div>
          </motion.button>
        </motion.div>

        {/* Pause button */}
        <motion.button
          onClick={togglePause}
          whileHover={{ background: '#AD14B7' }}
          transition={{ duration: 0.2 }}
          style={{
            width: '50px', height: '50px',
            background: 'rgba(0,0,0,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', flexShrink: 0, border: 'none',
          }}
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </motion.button>

      </div>
    </section>
  )
}
