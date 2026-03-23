import { useRef, useEffect, useState } from 'react'
import { motion, animate, useInView } from 'framer-motion'
import ScrambleHeading from './ScrambleHeading'

function parseValue(str) {
  const m = str.match(/^([^0-9]*)([0-9,]+)([^0-9]*)$/)
  if (!m) return { prefix: '', number: 0, suffix: str }
  return { prefix: m[1], number: parseInt(m[2].replace(/,/g, '')), suffix: m[3] }
}

function AnimatedStat({ value }) {
  const { prefix, number, suffix } = parseValue(value)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const ctrl = animate(0, number, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: v => setDisplay(Math.round(v)),
    })
    return ctrl.stop
  }, [inView, number])

  return <span ref={ref}>{prefix}{display.toLocaleString()}{suffix}</span>
}

const stats = [
  {
    value: '17,500+',
    description: 'A diverse, multicultural community of 17,500+ students from over 120 countries in the heart of Birmingham.',
  },
  {
    value: '£33,600',
    description: 'Ranked in the UK Top 20 for graduate earnings (LEO 2025), with a median salary of £33,600 three years post-graduation.',
  },
  {
    value: '+95%',
    description: "A premier global institution, now ranked in the World's Top 5% following a record-breaking climb in the QS World Rankings 2026.",
  },
]

const rowVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function StatsSlice() {
  return (
    <section data-theme="white" style={{ background: 'var(--primary-bg)' }}>
      <div style={{
        maxWidth: '1440px', margin: '0 auto',
        paddingLeft: 'var(--spacing-gutters)', paddingRight: 'var(--spacing-gutters)',
        paddingBottom: 'var(--spacing-slice-margin)',
      }}>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          style={{
            paddingTop: 'var(--spacing-slice-margin)',
            paddingBottom: 'var(--spacing-heading-gap)',
          }}
        >
          <ScrambleHeading style={{ fontSize: 'var(--font-size-4xl)', fontWeight: 600, color: 'var(--type-heading)', lineHeight: 1.1, margin: 0 }}>
            A Global Leader in Career Success
          </ScrambleHeading>
        </motion.div>

        {/* Stat rows */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-l)' }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={rowVariants}
              className="stats-row"
              style={{
                borderTop: 'var(--borders-border-line) solid var(--primary-border)',
                paddingTop: 'var(--spacing-sm)',
                display: 'flex', alignItems: 'flex-start',
              }}
            >
              <p className="stats-value" style={{ flex: 1, fontSize: 'var(--font-size-6xl)', fontWeight: 600, color: 'var(--primary-accent)', lineHeight: 1, margin: 0 }}>
                <AnimatedStat value={stat.value} />
              </p>
              <div className="stats-desc" style={{ flex: 1, paddingTop: 'var(--spacing-sm)' }}>
                <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 400, color: 'var(--type-body)', lineHeight: 1.2, margin: 0 }}>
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
