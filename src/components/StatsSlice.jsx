import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  {
    end: 17500, prefix: '', suffix: '+', comma: true,
    description: 'A diverse, multicultural community of 17,500+ students from over 120 countries in the heart of Birmingham.',
  },
  {
    end: 33600, prefix: '£', suffix: '', comma: true,
    description: 'Ranked in the UK Top 20 for graduate earnings (LEO 2025), with a median salary of £33,600 three years post-graduation.',
  },
  {
    end: 95, prefix: '+', suffix: '%', comma: false,
    description: "A premier global institution, now ranked in the World's Top 5% following a record-breaking climb in the QS World Rankings 2026.",
  },
]

function CountUp({ end, prefix = '', suffix = '', comma = false, duration = 2000 }) {
  const ref      = useRef(null)
  const inView   = useInView(ref, { once: true, amount: 0.5 })
  const [val, setVal] = useState(0)
  const frameRef = useRef(null)

  useEffect(() => {
    if (!inView) return
    const startTime = Date.now()
    function tick() {
      const t      = Math.min(1, (Date.now() - startTime) / duration)
      const eased  = 1 - Math.pow(1 - t, 3)   // ease-out cubic
      setVal(Math.round(eased * end))
      if (t < 1) frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [inView, end, duration])

  return (
    <span ref={ref}>
      {prefix}{comma ? val.toLocaleString() : val}{suffix}
    </span>
  )
}

const rowVariants = {
  hidden:   { opacity: 0, y: 16 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function StatsSlice() {
  return (
    <section style={{ background: 'white' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 20px 80px' }}>

        {/* Heading row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          style={{ borderTop: '2px solid #fce8d8', paddingTop: '80px', paddingBottom: '48px' }}
        >
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 600, color: '#0c0c0c', lineHeight: 1.1, margin: 0 }}>
            A Global Leader in Career Success
          </h2>
        </motion.div>

        {/* Stat rows */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={rowVariants}
              style={{ borderTop: '2px solid #fce8d8', paddingTop: '12px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}
            >
              <p style={{ flex: 1, fontSize: 'clamp(36px, 6vw, 78px)', fontWeight: 600, color: '#ad14b7', lineHeight: 1, margin: 0 }}>
                <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} comma={stat.comma} />
              </p>
              <div style={{ flex: '0 0 45%', paddingTop: '12px' }}>
                <p style={{ fontSize: '16px', fontWeight: 400, color: '#7c7c7c', lineHeight: 1.2, margin: 0 }}>
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
