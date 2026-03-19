import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const imgArrowRight  = '/assets/5d43fc0cf83f40d038d8f96bb24678224afa2ac5.svg'
const imgSearchIcon  = '/assets/be31d39ec8dfcd3baa7cef93dbb376610368e2dd.svg'
const imgChevronDown = '/assets/f2370e6675c8173d0cd0a0dbca382e75c9be952e.svg'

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

export default function Hero() {
  const videoRef = useRef(null)
  const [paused, setPaused] = useState(false)

  function togglePause() {
    const v = videoRef.current
    if (!v) return
    if (paused) { v.play(); setPaused(false) } else { v.pause(); setPaused(true) }
  }

  return (
    <section style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>

      {/* Full-bleed background video */}
      <video
        ref={videoRef}
        autoPlay muted loop playsInline
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
      >
        <source src="/assets/intro-video.mov" type="video/mp4" />
      </video>

      {/* Gradient overlay — fades from black at top to transparent */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0) 60%)',
        pointerEvents: 'none',
      }} />

      {/* Content column — sits on top of image, constrained to 1440px */}
      <div
        style={{
          position: 'relative',
          maxWidth: '1440px', margin: '0 auto', width: '100%',
          display: 'flex',
          flexDirection: 'column',
          paddingTop: 'calc(64px + 160px)',
          gap: '80px',
          paddingBottom: '80px',
        }}
      >
        {/* Hero card + pause button row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            padding: '0 20px',
          }}
        >
          {/* Hero molecule card */}
          <div style={{
            background: '#0c0c0c',
            padding: '32px',
            width: '288px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            flexShrink: 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '16px', height: '8px', background: '#27e0ac', flexShrink: 0 }} />
              <span style={{ fontSize: '13px', fontWeight: 500, color: 'white', letterSpacing: '0.65px', textTransform: 'uppercase' }}>
                Research
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p style={{ fontSize: 'clamp(18px, 2.5vw, 23px)', fontWeight: 600, color: 'white', lineHeight: 1.2, margin: 0 }}>
                Unraveling Neural Waste Secrets
              </p>
              <p style={{ fontSize: '13px', fontWeight: 400, color: '#efefef', lineHeight: 1.2, margin: 0 }}>
                Groundbreaking study uncovers how the brain clears waste, offering insights into preventing neurodegenerative diseases.
              </p>
              <motion.button
                whileHover="hover"
                transition={{ duration: 0.2 }}
                variants={{ hover: { background: '#AD14B7', borderColor: '#AD14B7' } }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  height: '48px', padding: '0 16px',
                  background: 'white', border: '2px solid white',
                  cursor: 'pointer', width: '100%',
                }}
              >
                <motion.span variants={{ hover: { color: 'white' } }} style={{ flex: 1, fontSize: '14px', fontWeight: 500, color: '#0c0c0c', textAlign: 'left' }}>
                  Discover our journey
                </motion.span>
                <div style={{ width: '16px', height: '16px', position: 'relative', flexShrink: 0 }}>
                  <div style={{ position: 'absolute', inset: '20.83% 8.33%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '14px', height: '20px', transform: 'rotate(90deg)' }}>
                      <motion.img variants={{ hover: { filter: 'brightness(0) invert(1)' } }} alt="" style={{ width: '100%', height: '100%', display: 'block' }} src={imgArrowRight} />
                    </div>
                  </div>
                </div>
              </motion.button>
            </div>
          </div>

          {/* Pause button — aligned to flex-end, space below = 80px gap above course search */}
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
        </motion.div>

        {/* Course search — px-20px so image shows on left/right edges */}
        <div style={{ padding: '0 20px' }}>
          <div style={{
            background: '#0c0c0c',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '24px',
          }}>
            <p style={{ fontSize: '18px', fontWeight: 600, color: 'white', whiteSpace: 'nowrap', flexShrink: 0, margin: 0 }}>
              Find a course
            </p>

            <div style={{
              flex: 1, height: '48px',
              background: '#3d3d3d', borderBottom: '2px solid #f072ff',
              display: 'flex', alignItems: 'center', padding: '8px 16px',
            }}>
              <input
                type="text"
                placeholder="eg. subject or course name"
                style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: '14px', fontWeight: 500, color: 'white', width: '100%' }}
              />
            </div>

            <div style={{ flex: 1, height: '48px', position: 'relative', background: '#3d3d3d', borderBottom: '2px solid #f072ff' }}>
              <select
                defaultValue=""
                style={{
                  appearance: 'none', WebkitAppearance: 'none',
                  width: '100%', height: '100%',
                  background: 'transparent', border: 'none', outline: 'none',
                  fontSize: '14px', fontWeight: 500, color: 'white',
                  padding: '0 16px 0 40px', cursor: 'pointer',
                }}
              >
                <option value="" disabled style={{ background: '#3d3d3d' }}>Study level</option>
                <option value="undergraduate" style={{ background: '#3d3d3d' }}>Undergraduate</option>
                <option value="postgraduate" style={{ background: '#3d3d3d' }}>Postgraduate</option>
                <option value="short-courses" style={{ background: '#3d3d3d' }}>Short Courses</option>
              </select>
              {/* Chevron overlay */}
              <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', pointerEvents: 'none' }}>
                <img alt="" style={{ width: '100%', height: '100%', display: 'block', filter: 'brightness(0) invert(1)', transform: 'rotate(90deg)' }} src={imgChevronDown} />
              </div>
            </div>

            <motion.button
              whileHover="hover"
              transition={{ duration: 0.2 }}
              variants={{ hover: { background: '#AD14B7', borderColor: '#AD14B7' } }}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                height: '48px', padding: '0 16px',
                background: 'white', border: '2px solid white',
                cursor: 'pointer', flexShrink: 0,
              }}
            >
              <motion.span variants={{ hover: { color: 'white' } }} style={{ fontSize: '14px', fontWeight: 500, color: '#0c0c0c', whiteSpace: 'nowrap' }}>Search</motion.span>
              <div style={{ width: '16px', height: '16px', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
                <div style={{ position: 'absolute', inset: '12.5%' }}>
                  <motion.img variants={{ hover: { filter: 'brightness(0) invert(1)' } }} alt="" style={{ width: '100%', height: '100%', display: 'block' }} src={imgSearchIcon} />
                </div>
              </div>
            </motion.button>
          </div>
        </div>

      </div>
      {/* 80px paddingBottom above means the image shows below the course search before section ends */}

    </section>
  )
}
