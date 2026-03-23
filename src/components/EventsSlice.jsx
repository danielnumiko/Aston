import { useState, useRef, useLayoutEffect, useEffect } from 'react'
import { motion, useMotionValue, animate } from 'framer-motion'
import ScrambleHeading from './ScrambleHeading'
import { useShardFlair, ShardFlair } from '../hooks/useShardFlair'

const imgChevronRight = '/assets/icons/chevron-right.svg'
const imgChevronLeft  = '/assets/icons/chevron-left.svg'
const imgArrowRight   = '/assets/icons/arrow-right.svg'

const iconStyle = { flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)', maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center' }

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
]

const GAP_DESKTOP = 22
const GAP_MOBILE  = 16

function TagPip({ label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2xs)' }}>
      <motion.div variants={{ hover: { background: 'var(--primary-accent)' } }} style={{ width: '4px', height: '0.8em', background: 'var(--teaser-meta)', flexShrink: 0 }} />
      <span style={{ fontSize: 'var(--font-size-2xs)', fontWeight: 500, color: 'var(--type-teaser-headings)', letterSpacing: '0.1em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
        {label}
      </span>
    </div>
  )
}

function EventCard({ event }) {
  return (
    <motion.div
      whileHover="hover"
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-base)', cursor: 'pointer', height: '100%' }}
    >
      <div style={{ aspectRatio: '400 / 225', overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
        <motion.img
          alt=""
          src={event.img}
          draggable={false}
          variants={{ hover: { scale: 1.05 } }}
          transition={{ duration: 0.4 }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 17%' }}
        />
        <motion.button
          initial={{ clipPath: 'polygon(100% 0%, 100% 100%, 100% 100%)', scale: 0.5 }}
          variants={{ hover: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', scale: 1 } }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute', bottom: 'var(--spacing-xs)', right: 'var(--spacing-xs)',
            width: '48px', height: '48px',
            background: 'var(--primary-accent)', border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', overflow: 'hidden', flexShrink: 0,
          }}
        >
          <div style={{ position: 'relative', zIndex: 1, overflow: 'hidden', flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)' }}>
            <motion.div
              variants={{ hover: { x: '110%' } }}
              initial={{ x: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut', delay: 0.25 }}
              style={{ position: 'absolute', inset: 0, maskImage: `url(${imgArrowRight})`, WebkitMaskImage: `url(${imgArrowRight})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: '#ffffff' }}
            />
            <motion.div
              variants={{ hover: { x: '0%' } }}
              initial={{ x: '-110%' }}
              transition={{ duration: 0.25, ease: 'easeInOut', delay: 0.25 }}
              style={{ position: 'absolute', inset: 0, maskImage: `url(${imgArrowRight})`, WebkitMaskImage: `url(${imgArrowRight})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: '#ffffff' }}
            /></div>
        </motion.button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)', paddingRight: 'var(--spacing-base)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2xs)' }}>
          <motion.div variants={{ hover: { background: 'var(--primary-accent)' } }} style={{ width: '16px', height: '8px', background: 'var(--teaser-meta)', flexShrink: 0 }} />
          <span style={{ fontSize: 'var(--font-size-2xs)', fontWeight: 500, color: 'var(--type-teaser-headings)', letterSpacing: '0.1em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            {event.date}
          </span>
        </div>
        <motion.p
          variants={{ hover: { textDecoration: 'underline', textDecorationColor: 'var(--primary-accent)' } }}
          style={{ fontSize: 'var(--font-size-l)', fontWeight: 600, color: 'var(--type-teaser-headings)', lineHeight: 1.2, margin: 0 }}
        >
          {event.heading}
        </motion.p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-xs)' }}>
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
  const [allBtnRef, allFlairRef]   = useShardFlair()
  const [prevBtnRef, prevFlairRef] = useShardFlair()
  const [nextBtnRef, nextFlairRef] = useShardFlair()

  const VISIBLE  = containerWidth >= 1280 ? 3 : containerWidth >= 768 ? 2 : 1
  const GAP      = containerWidth >= 768 ? GAP_DESKTOP : GAP_MOBILE
  const maxIndex = events.length - VISIBLE
  const safeIndex = Math.min(index, maxIndex)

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
  const trackX    = -(safeIndex * (cardWidth + GAP))
  const x         = useMotionValue(0)

  useEffect(() => {
    const ctrl = animate(x, trackX, { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] })
    return ctrl.stop
  }, [trackX])

  function prev() { if (safeIndex > 0) setIndex(i => i - 1) }
  function next() { if (safeIndex < maxIndex) setIndex(i => i + 1) }

  return (
    <section data-theme="white" style={{ background: 'var(--primary-bg)', overflow: 'hidden' }}>
      <div style={{
        maxWidth: '1440px', margin: '0 auto',
        paddingLeft: 'var(--spacing-gutters)', paddingRight: 'var(--spacing-gutters)',
        paddingBottom: 'var(--spacing-slice-margin)',
      }}>

        {/* Slice heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          style={{
            paddingTop: 'var(--spacing-slice-margin)',
            paddingBottom: 'var(--spacing-heading-gap)',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            gap: 'var(--spacing-m)', flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-m)' }}>
            <ScrambleHeading style={{ fontSize: 'var(--font-size-4xl)', fontWeight: 600, color: 'var(--type-heading)', lineHeight: 1.1, margin: 0 }}>
              Upcoming events
            </ScrambleHeading>
            <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 400, color: 'var(--type-body)', lineHeight: 1.2, margin: 0, maxWidth: 'var(--spacing-column-layouts-12-12-4-4)' }}>
              Dive into our calendar of world-class summits and exclusive showcases where ambition meets future-shaping innovation.
            </p>
          </div>
          <motion.button
            ref={allBtnRef}
            whileHover="hover"
            style={{
              position: 'relative', overflow: 'hidden',
              display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)',
              padding: 'var(--spacing-base)', flexShrink: 0,
              background: 'var(--btn-primary-bg)', border: 'none',
              cursor: 'pointer',
            }}
          >
            <ShardFlair flairRef={allFlairRef} />
            <span style={{ position: 'relative', zIndex: 1, fontSize: 'var(--font-size-s)', fontWeight: 500, color: 'var(--btn-primary-text)', whiteSpace: 'nowrap' }}>See all events</span>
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

        {/* Sliding track */}
        <div ref={containerRef} style={{ cursor: 'grab' }}>
          <motion.div
            drag="x"
            dragConstraints={{ left: -(maxIndex * (cardWidth + GAP)), right: 0 }}
            dragElastic={0.05}
            dragMomentum={false}
            onDragEnd={(_, info) => {
              if (info.velocity.x < -200 || info.offset.x < -(cardWidth / 3)) next()
              else if (info.velocity.x > 200 || info.offset.x > cardWidth / 3) prev()
            }}
            style={{ x, display: 'flex', gap: `${GAP}px`, userSelect: 'none' }}
          >
            {events.map((event, i) => (
              <div key={i} style={{ flex: `0 0 ${cardWidth}px`, minWidth: 0, opacity: i < safeIndex || i === safeIndex + VISIBLE ? 0.2 : 1, transition: 'opacity 0.3s ease' }}>
                <EventCard event={event} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Carousel controls */}
        <div style={{
          borderTop: 'var(--borders-border-line) solid var(--primary-border)',
          marginTop: 'var(--spacing-m)', paddingTop: 'var(--spacing-m)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* Dots */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2xs)' }}>
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <div
                key={i}
                onClick={() => setIndex(i)}
                style={{
                  height: '4px',
                  width: i === safeIndex ? '32px' : '4px',
                  background: 'var(--type-heading)',
                  cursor: 'pointer',
                  transition: 'width 0.3s ease',
                  flexShrink: 0,
                }}
              />
            ))}
          </div>

          {/* Prev / Next */}
          <div style={{ display: 'flex', gap: 'var(--spacing-xs)' }}>
            <motion.button
              ref={prevBtnRef}
              onClick={prev}
              disabled={safeIndex === 0}
              whileHover="hover"
              style={{
                position: 'relative', overflow: 'hidden',
                width: '48px', height: '48px',
                background: 'var(--btn-primary-bg)', border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: safeIndex === 0 ? 'not-allowed' : 'pointer',
                opacity: safeIndex === 0 ? 0.3 : 1,
              }}
            >
              <ShardFlair flairRef={prevFlairRef} fill />
              <div style={{ position: 'relative', zIndex: 1, overflow: 'hidden', flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)' }}>
                <motion.div variants={{ hover: { x: '-110%' } }} initial={{ x: 0 }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgChevronLeft})`, WebkitMaskImage: `url(${imgChevronLeft})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-primary-icon)' }} />
                <motion.div variants={{ hover: { x: '0%' } }} initial={{ x: '110%' }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgChevronLeft})`, WebkitMaskImage: `url(${imgChevronLeft})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: '#ffffff' }} />
              </div>
            </motion.button>
            <motion.button
              ref={nextBtnRef}
              onClick={next}
              disabled={safeIndex >= maxIndex}
              whileHover="hover"
              style={{
                position: 'relative', overflow: 'hidden',
                width: '48px', height: '48px',
                background: 'var(--btn-primary-bg)', border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: safeIndex >= maxIndex ? 'not-allowed' : 'pointer',
                opacity: safeIndex >= maxIndex ? 0.3 : 1,
              }}
            >
              <ShardFlair flairRef={nextFlairRef} fill />
              <div style={{ position: 'relative', zIndex: 1, overflow: 'hidden', flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)' }}>
                <motion.div variants={{ hover: { x: '110%' } }} initial={{ x: 0 }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgChevronRight})`, WebkitMaskImage: `url(${imgChevronRight})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-primary-icon)' }} />
                <motion.div variants={{ hover: { x: '0%' } }} initial={{ x: '-110%' }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgChevronRight})`, WebkitMaskImage: `url(${imgChevronRight})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: '#ffffff' }} />
              </div>
            </motion.button>
          </div>
        </div>

      </div>
    </section>
  )
}
