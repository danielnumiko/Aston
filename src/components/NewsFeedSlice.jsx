import { motion } from 'framer-motion'

const imgFeatured  = '/assets/15bf19ef5a134a7b26eca9cc8f0804f2b5b95bfc.png'
const imgArrowRight = '/assets/4b686ab5bb5a59bcaabaf438dd56564b7bb97bc2.svg'

const featured = {
  meta: 'DigitalFutures',
  date: '20 Feb 2026',
  heading: 'Aston researcher to develop lasers to detect hidden explosives',
  tags: ['ArtificialIntelligence', 'CyberSecurity', 'Photonics'],
}

const sideItems = [
  {
    meta: 'Research',
    date: '18 Feb 2026',
    heading: 'Aston celebrates double win at Times Higher Education Awards',
    tags: ['Excellence', 'Awards'],
  },
  {
    meta: 'Health',
    date: '14 Feb 2026',
    heading: 'New Aston study links sleep deprivation to increased risk of metabolic disease',
    tags: ['Medicine', 'Wellbeing'],
  },
  {
    meta: 'Business',
    date: '11 Feb 2026',
    heading: 'Aston Business School ranked in global top 100 for graduate employability',
    tags: ['Rankings', 'Careers'],
  },
  {
    meta: 'Engineering',
    date: '6 Feb 2026',
    heading: 'Aston engineers develop biodegradable battery from agricultural waste',
    tags: ['Sustainability', 'Innovation'],
  },
]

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

function MetaLine({ meta, date }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      <div style={{ width: '16px', height: '8px', background: '#27e0ac', flexShrink: 0 }} />
      <span style={{ fontSize: '13px', fontWeight: 500, color: '#0c0c0c', letterSpacing: '0.65px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
        {meta} / {date}
      </span>
    </div>
  )
}

export default function NewsFeedSlice() {
  return (
    <section style={{ background: '#fef7f2' }}>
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
              Latest news
            </h2>
            <p style={{ fontSize: '16px', fontWeight: 400, color: '#7c7c7c', lineHeight: 1.2, margin: 0 }}>
              Stay informed with the latest milestones, prestigious awards, and groundbreaking research developments shaping the future of our global university community.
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
            <span style={{ fontSize: '14px', fontWeight: 500, color: 'white', whiteSpace: 'nowrap' }}>See all news</span>
            <div style={{ width: '16px', height: '16px', position: 'relative', flexShrink: 0 }}>
              <div style={{ position: 'absolute', inset: '20.83% 8.33%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '14px', height: '20px', transform: 'rotate(90deg)' }}>
                  <img alt="" style={{ width: '100%', height: '100%', display: 'block', filter: 'brightness(0) invert(1)' }} src={imgArrowRight} />
                </div>
              </div>
            </div>
          </motion.button>
        </motion.div>

        {/* News grid — featured left, 4 items right */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr]" style={{ gap: '20px 16px', alignItems: 'start' }}>

          {/* Featured card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4 }}
            whileHover="hover"
            style={{ display: 'flex', flexDirection: 'column', gap: '16px', cursor: 'pointer', background: '#fef7f2', paddingBottom: '16px' }}
          >
            <div style={{ aspectRatio: '400 / 225', overflow: 'hidden', position: 'relative' }}>
              <motion.img
                alt=""
                src={imgFeatured}
                variants={{ hover: { scale: 1.04 } }}
                transition={{ duration: 0.4 }}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <MetaLine meta={featured.meta} date={featured.date} />
              <motion.p
                variants={{ hover: { color: '#6B0FCC', textDecoration: 'underline' } }}
                style={{ fontSize: 'clamp(18px, 2.5vw, 23px)', fontWeight: 600, color: '#0c0c0c', lineHeight: 1.2, margin: 0 }}
              >
                {featured.heading}
              </motion.p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {featured.tags.map(t => <TagPip key={t} label={t} />)}
              </div>
            </div>
          </motion.div>

          {/* Side items */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            {sideItems.map((item, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35 } } }}
                whileHover="hover"
                style={{
                  borderTop: '2px solid #fce8d8',
                  paddingTop: '16px',
                  display: 'flex', flexDirection: 'column', gap: '12px',
                  cursor: 'pointer',
                }}
              >
                <MetaLine meta={item.meta} date={item.date} />
                <motion.p
                  variants={{ hover: { color: '#6B0FCC', textDecoration: 'underline' } }}
                  style={{ fontSize: '16px', fontWeight: 600, color: '#0c0c0c', lineHeight: 1.2, margin: 0 }}
                >
                  {item.heading}
                </motion.p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {item.tags.map(t => <TagPip key={t} label={t} />)}
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
