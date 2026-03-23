import { motion } from 'framer-motion'
import ScrambleHeading from './ScrambleHeading'
import { useShardFlair, ShardFlair } from '../hooks/useShardFlair'


const imgFeatured   = '/assets/15bf19ef5a134a7b26eca9cc8f0804f2b5b95bfc.png'
const imgArrowRight = '/assets/icons/arrow-right.svg'

const iconStyle = { flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)', maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center' }

const featured = {
  meta: 'DigitalFutures',
  date: '20 Feb 2026',
  heading: 'Aston researcher to develop lasers to detect hidden explosives',
  tags: ['ArtificialIntelligence', 'CyberSecurity', 'Photonics'],
}

const sideItems = [
  {
    meta: 'Research', date: '18 Feb 2026',
    heading: 'Aston celebrates double win at Times Higher Education Awards',
    tags: ['Excellence', 'Awards'],
  },
  {
    meta: 'Health', date: '14 Feb 2026',
    heading: 'New Aston study links sleep deprivation to increased risk of metabolic disease',
    tags: ['Medicine', 'Wellbeing'],
  },
  {
    meta: 'Business', date: '11 Feb 2026',
    heading: 'Aston Business School ranked in global top 100 for graduate employability',
    tags: ['Rankings', 'Careers'],
  },
  {
    meta: 'Engineering', date: '6 Feb 2026',
    heading: 'Aston engineers develop biodegradable battery from agricultural waste',
    tags: ['Sustainability', 'Innovation'],
  },
]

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

function MetaLine({ meta, date }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2xs)' }}>
      <motion.div variants={{ hover: { background: 'var(--primary-accent)' } }} style={{ width: '16px', height: '8px', background: 'var(--teaser-meta)', flexShrink: 0 }} />
      <span style={{ fontSize: 'var(--font-size-2xs)', fontWeight: 500, color: 'var(--type-teaser-headings)', letterSpacing: '0.1em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
        {meta} / {date}
      </span>
    </div>
  )
}

function FeaturedCard() {
  return (
    <motion.div
      className="col-12-12-8-8"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4 }}
      whileHover="hover"
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-base)', cursor: 'pointer', paddingBottom: 'var(--spacing-base)', flexShrink: 0 }}
    >
      <div style={{ aspectRatio: '400 / 225', overflow: 'hidden', position: 'relative' }}>
        <motion.img
          alt=""
          src={imgFeatured}
          variants={{ hover: { scale: 1.05 } }}
          transition={{ duration: 0.4 }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <motion.button
          initial={{ clipPath: 'polygon(100% 0%, 100% 100%, 100% 100%)', scale: 0.5 }}
          variants={{ hover: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', scale: 1 } }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'absolute', bottom: 'var(--spacing-xs)', right: 'var(--spacing-xs)', width: '48px', height: '48px', background: 'var(--primary-accent)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', overflow: 'hidden', flexShrink: 0 }}
        >
          <div style={{ position: 'relative', zIndex: 1, overflow: 'hidden', flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)' }}>
            <motion.div variants={{ hover: { x: '110%' } }} initial={{ x: 0 }} transition={{ duration: 0.25, ease: 'easeInOut', delay: 0.25 }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgArrowRight})`, WebkitMaskImage: `url(${imgArrowRight})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: '#ffffff' }} />
            <motion.div variants={{ hover: { x: '0%' } }} initial={{ x: '-110%' }} transition={{ duration: 0.25, ease: 'easeInOut', delay: 0.25 }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgArrowRight})`, WebkitMaskImage: `url(${imgArrowRight})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: '#ffffff' }} />
          </div>
        </motion.button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)', paddingRight: 'var(--spacing-base)' }}>
        <MetaLine meta={featured.meta} date={featured.date} />
        <motion.p
          variants={{ hover: { textDecoration: 'underline', textDecorationColor: 'var(--primary-accent)' } }}
          style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 600, color: 'var(--type-teaser-headings)', lineHeight: 1.2, margin: 0 }}
        >
          {featured.heading}
        </motion.p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-xs)' }}>
          {featured.tags.map(t => <TagPip key={t} label={t} />)}
        </div>
      </div>
    </motion.div>
  )
}

function SideItem({ item }) {
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35 } } }}
      whileHover="hover"
      style={{
        borderTop: 'var(--borders-border-line) solid var(--primary-border)',
        paddingTop: 'var(--spacing-base)',
        display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)',
        cursor: 'pointer',
      }}
    >
      <MetaLine meta={item.meta} date={item.date} />
      <motion.p
        variants={{ hover: { textDecoration: 'underline', textDecorationColor: 'var(--primary-accent)' } }}
        style={{ fontSize: 'var(--font-size-base)', fontWeight: 600, color: 'var(--type-teaser-headings)', lineHeight: 1.2, margin: 0 }}
      >
        {item.heading}
      </motion.p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-xs)' }}>
        {item.tags.map(t => <TagPip key={t} label={t} />)}
      </div>
    </motion.div>
  )
}

export default function NewsFeedSlice() {
  const [btnRef, flairRef] = useShardFlair()
  return (
    <section data-theme="orange" style={{ background: 'var(--primary-bg)' }}>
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
              Latest news
            </ScrambleHeading>
            <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 400, color: 'var(--type-body)', lineHeight: 1.2, margin: 0, maxWidth: 'var(--spacing-column-layouts-12-12-4-4)' }}>
              Stay informed with the latest milestones, prestigious awards, and groundbreaking research developments shaping the future of our global university community.
            </p>
          </div>

          <motion.button
            ref={btnRef}
            whileHover="hover"
            style={{
              position: 'relative', overflow: 'hidden',
              display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)',
              padding: 'var(--spacing-base)', flexShrink: 0,
              background: 'var(--btn-primary-bg)', border: 'none',
              cursor: 'pointer',
            }}
          >
            <ShardFlair flairRef={flairRef} />
            <span style={{ position: 'relative', zIndex: 1, fontSize: 'var(--font-size-s)', fontWeight: 500, color: 'var(--btn-primary-text)', whiteSpace: 'nowrap' }}>See all news</span>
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

        {/* News grid — featured (8 cols) + side list (4 cols) */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-gutters)', alignItems: 'flex-start' }}>
          <FeaturedCard />

          {/* Side items */}
          <motion.div
            className="col-12-4-4-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-base)', flexShrink: 0, marginLeft: 'auto' }}
          >
            {sideItems.map((item, i) => <SideItem key={i} item={item} />)}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
