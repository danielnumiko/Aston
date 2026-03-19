import { useState, useRef, useLayoutEffect } from 'react'
import { motion } from 'framer-motion'

const imgChevronRight = '/assets/7c91b6783f8635687c5e25b894f37c0c64ce3363.svg'
const imgChevronLeft  = '/assets/0ce8a5633f6d86f6eb4d84dc95f8c186eb22648a.svg'
const imgArrowRight   = '/assets/4b686ab5bb5a59bcaabaf438dd56564b7bb97bc2.svg'

const events = [
  {
    img: '/assets/cb76c1e14d58e171505f77e9fe46af0aca8bb2d4.png',
    date: 'Wednesday 18 March 2026',
    heading: 'Computer Science and Electronic Engineering Taster Day',
    time: '12:45 – 15:30',
    type: 'Taster Event',
    location: 'Main Building, Aston University Campus',
  },
  {
    img: '/assets/316bf7738dd793186e27160c01709b9603ba5657.png',
    date: 'Wednesday 18 March 2026',
    heading: 'Digital Futures Public Lecture: Professor Alexeis Garcia Perez',
    time: '12:45 – 15:30',
    type: 'Public Lecture',
    location: 'Main Building, Aston University Campus',
  },
  {
    img: '/assets/9b403fb64314cfbd2d81d14dc64a7c4a287e73b9.png',
    date: 'Wednesday 25 March 2026',
    heading: 'Accommodation Fair 2026',
    time: '10:00 – 16:00',
    type: 'Open Day',
    location: 'Main Building, Aston University Campus',
  },
  {
    img: '/assets/cca52667a379aa2b4cdbe98f14f95adbaff2725b.png',
    date: 'Thursday 3 April 2026',
    heading: 'Aston Business School: MBA Information Evening',
    time: '18:00 – 20:00',
    type: 'Information Event',
    location: 'Aston Business School',
  },
  {
    img: '/assets/00aaedb859911b9bdbaa0c726615a16ed0d3a99b.png',
    date: 'Saturday 12 April 2026',
    heading: 'Undergraduate Open Day — Spring 2026',
    time: '09:00 – 15:00',
    type: 'Open Day',
    location: 'Aston University Campus, Birmingham',
  },
  {
    img: '/assets/76228e03877cb9c0861b485c8e8d560a506e6042.png',
    date: 'Wednesday 23 April 2026',
    heading: 'Engineering & Applied Science Careers Fair',
    time: '11:00 – 15:30',
    type: 'Careers Event',
    location: 'Sports Hall, Aston University',
  },
  {
    img: '/assets/72f0d3514373c9a3b11ee3e43f8eb01f5700df90.png',
    date: 'Saturday 2 May 2026',
    heading: 'Healthcare Innovation Summit 2026',
    time: '09:00 – 17:00',
    type: 'Conference',
    location: 'Aston Business School',
  },
  {
    img: '/assets/b69ae82c7e91f776de3256686e5ba177df7e4874.png',
    date: 'Thursday 14 May 2026',
    heading: 'Postgraduate Research Open Evening',
    time: '17:00 – 20:00',
    type: 'Information Event',
    location: 'Engineering & Applied Science Building',
  },
  {
    img: '/assets/8c4e84c2ced8e4a0b2cb845e2536b781a106bca2.png',
    date: 'Saturday 6 June 2026',
    heading: 'Postgraduate Open Day — Summer 2026',
    time: '09:00 – 15:00',
    type: 'Open Day',
    location: 'Aston University Campus, Birmingham',
  },
]

const GAP = 16
const VISIBLE = 3

function TagPip({ label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      <div style={{ width: '4px', alignSelf: 'stretch', background: '#27e0ac', flexShrink: 0 }} />
      <span style={{ fontSize: '13px', fontWeight: 500, color: '#0c0c0c', letterSpacing: '0.65px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
        {label}
      </span>
    </div>
  )
}

function EventCard({ event }) {
  return (
    <motion.div
      whileHover="hover"
      style={{ display: 'flex', flexDirection: 'column', gap: '16px', cursor: 'pointer', background: 'white', height: '100%' }}
    >
      <div style={{ aspectRatio: '400 / 225', overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
        <motion.img
          alt=""
          src={event.img}
          variants={{ hover: { scale: 1.05 } }}
          transition={{ duration: 0.4 }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 17%' }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '16px', height: '8px', background: '#27e0ac', flexShrink: 0 }} />
          <span style={{ fontSize: '13px', fontWeight: 500, color: '#0c0c0c', letterSpacing: '0.65px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            {event.date}
          </span>
        </div>
        <motion.p
          variants={{ hover: { color: '#6B0FCC', textDecoration: 'underline' } }}
          style={{ fontSize: 'clamp(15px, 1.6vw, 18px)', fontWeight: 600, color: '#0c0c0c', lineHeight: 1.2, margin: 0 }}
        >
          {event.heading}
        </motion.p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <TagPip label={event.time} />
          <TagPip label={event.type} />
          <TagPip label={event.location} />
        </div>
      </div>
    </motion.div>
  )
}

export default function EventsSlice() {
  const [index, setIndex] = useState(0)
  const [containerWidth, setContainerWidth] = useState(0)
  const containerRef = useRef(null)
  const maxIndex = events.length - VISIBLE

  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => setContainerWidth(el.offsetWidth)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const cardWidth = containerWidth > 0 ? (containerWidth - GAP * (VISIBLE - 1)) / VISIBLE : 0
  const trackX = -(index * (cardWidth + GAP))

  function prev() { if (index > 0) setIndex(i => i - 1) }
  function next() { if (index < maxIndex) setIndex(i => i + 1) }

  return (
    <section style={{ background: 'white' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 20px 80px' }}>

        {/* Slice heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          style={{
            borderTop: '2px solid #fce8d8',
            paddingTop: '80px', paddingBottom: '48px',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            gap: '24px', flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '480px' }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 600, color: '#0c0c0c', lineHeight: 1.1, margin: 0 }}>
              Upcoming events
            </h2>
            <p style={{ fontSize: '16px', fontWeight: 400, color: '#7c7c7c', lineHeight: 1.2, margin: 0 }}>
              Dive into our calendar of world-class summits and exclusive showcases where ambition meets future-shaping innovation.
            </p>
          </div>
          <motion.button
            whileHover={{ background: '#AD14B7', borderColor: '#AD14B7' }}
            transition={{ duration: 0.2 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              height: '48px', padding: '0 16px', flexShrink: 0,
              background: '#0c0c0c', border: '2px solid #0c0c0c', cursor: 'pointer',
            }}
          >
            <span style={{ fontSize: '14px', fontWeight: 500, color: 'white', whiteSpace: 'nowrap' }}>See all events</span>
            <div style={{ width: '16px', height: '16px', position: 'relative', flexShrink: 0 }}>
              <div style={{ position: 'absolute', inset: '20.83% 8.33%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '14px', height: '20px', transform: 'rotate(90deg)' }}>
                  <img alt="" style={{ width: '100%', height: '100%', display: 'block', filter: 'brightness(0) invert(1)' }} src={imgArrowRight} />
                </div>
              </div>
            </div>
          </motion.button>
        </motion.div>

        {/* Sliding track */}
        <div ref={containerRef} style={{ overflow: 'hidden' }}>
          <motion.div
            animate={{ x: trackX }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ display: 'flex', gap: `${GAP}px` }}
          >
            {events.map((event, i) => (
              <div key={i} style={{ flex: `0 0 ${cardWidth}px`, minWidth: 0 }}>
                <EventCard event={event} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Carousel controls */}
        <div style={{
          borderTop: '2px solid #fce8d8',
          marginTop: '24px', paddingTop: '24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* Dots */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <div
                key={i}
                onClick={() => setIndex(i)}
                style={{
                  height: '4px',
                  width: i === index ? '32px' : '4px',
                  background: '#0c0c0c',
                  cursor: 'pointer',
                  transition: 'width 0.3s ease',
                  flexShrink: 0,
                }}
              />
            ))}
          </div>

          {/* Prev / Next */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <motion.button
              onClick={prev}
              disabled={index === 0}
              whileHover={index === 0 ? {} : { background: '#AD14B7', borderColor: '#AD14B7' }}
              transition={{ duration: 0.2 }}
              style={{
                width: '48px', height: '48px',
                background: '#0c0c0c', border: '2px solid #0c0c0c',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: index === 0 ? 'not-allowed' : 'pointer',
                opacity: index === 0 ? 0.3 : 1,
                overflow: 'hidden',
              }}
            >
              <div style={{ width: '16px', height: '16px', position: 'relative' }}>
                <div style={{ position: 'absolute', inset: '7.86% 25.47% 8.8%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '11.775px', height: '20px', transform: 'rotate(180deg)' }}>
                    <img alt="" style={{ width: '100%', height: '100%', display: 'block', filter: 'brightness(0) invert(1)' }} src={imgChevronLeft} />
                  </div>
                </div>
              </div>
            </motion.button>
            <motion.button
              onClick={next}
              disabled={index >= maxIndex}
              whileHover={index >= maxIndex ? {} : { background: '#AD14B7', borderColor: '#AD14B7' }}
              transition={{ duration: 0.2 }}
              style={{
                width: '48px', height: '48px',
                background: '#0c0c0c', border: '2px solid #0c0c0c',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: index >= maxIndex ? 'not-allowed' : 'pointer',
                opacity: index >= maxIndex ? 0.3 : 1,
                overflow: 'hidden',
              }}
            >
              <div style={{ width: '16px', height: '16px', position: 'relative' }}>
                <div style={{ position: 'absolute', inset: '7.86% 25.47% 8.8%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '11.775px', height: '20px' }}>
                    <img alt="" style={{ width: '100%', height: '100%', display: 'block', filter: 'brightness(0) invert(1)' }} src={imgChevronRight} />
                  </div>
                </div>
              </div>
            </motion.button>
          </div>
        </div>

      </div>
    </section>
  )
}
