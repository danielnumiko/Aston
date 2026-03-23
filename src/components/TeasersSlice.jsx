import { motion } from 'framer-motion'
import BrandArrow from './BrandArrow'
import ScrambleHeading from './ScrambleHeading'
import { useShardFlair, ShardFlair } from '../hooks/useShardFlair'

const imgArrowRight = '/assets/icons/arrow-right.svg'

const iconStyle = { flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)', maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center' }

const cards = [
  {
    img: '/assets/cca52667a379aa2b4cdbe98f14f95adbaff2725b.png',
    meta: 'AWARDS',
    heading: 'Aston celebrates double win at Times Higher Education Awards',
  },
  {
    img: '/assets/72f0d3514373c9a3b11ee3e43f8eb01f5700df90.png',
    meta: 'RESEARCH',
    heading: 'Aston researchers identify new biomarkers for early detection of cardiovascular disease',
  },
  {
    img: '/assets/00aaedb859911b9bdbaa0c726615a16ed0d3a99b.png',
    meta: 'RESEARCH',
    heading: 'Aston University and Comvita harness the power of Mānuka honey to combat antimicrobial resistance',
  },
  {
    img: '/assets/76228e03877cb9c0861b485c8e8d560a506e6042.png',
    meta: 'ACHIEVEMENT',
    heading: 'Aston University achieves Tech Industry Gold accreditation for its digital and technology solutions degree apprenticeship',
  },
  {
    img: '/assets/b69ae82c7e91f776de3256686e5ba177df7e4874.png',
    meta: 'POLICY',
    heading: 'Aston University research showing how migration from India is bringing economic benefits to the UK',
  },
  {
    img: '/assets/8c4e84c2ced8e4a0b2cb845e2536b781a106bca2.png',
    meta: 'FINTECH',
    heading: 'Aston University leads new European project to strengthen anti-money-laundering in cryptocurrency',
  },
]


function TeaserCard({ card, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay }}
      whileHover="hover"
      className="col-12-6-4-4 teaser-card"
      style={{ cursor: 'pointer', flexShrink: 0 }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-base)' }}>
        <div className="teaser-card-image" style={{ aspectRatio: '400 / 225', overflow: 'hidden', position: 'relative' }}>
          <motion.img
            alt=""
            src={card.img}
            variants={{ hover: { scale: 1.05 } }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2xs)' }}>
            <motion.div variants={{ hover: { background: 'var(--primary-accent)' } }} style={{ width: '16px', height: '8px', background: 'var(--teaser-meta)', flexShrink: 0 }} />
            <span style={{ fontSize: 'var(--font-size-2xs)', fontWeight: 500, color: 'var(--type-teaser-headings)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {card.meta}
            </span>
          </div>
          <motion.p
            variants={{ hover: { textDecoration: 'underline', textDecorationColor: 'var(--primary-accent)' } }}
            style={{ fontSize: 'var(--font-size-l)', fontWeight: 600, color: 'var(--type-teaser-headings)', lineHeight: 1.2, margin: 0 }}
          >
            {card.heading}
          </motion.p>
        </div>
      </div>
    </motion.div>
  )
}

export default function TeasersSlice() {
  const [btnRef, flairRef] = useShardFlair()
  return (
    <section data-theme="white" style={{ background: 'var(--primary-bg)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', paddingLeft: 'var(--spacing-gutters)', paddingRight: 'var(--spacing-gutters)', paddingBottom: 'var(--spacing-slice-margin)' }}>

        {/* Slice heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1, margin: '0px 0px -40px 0px' }}
          transition={{ duration: 0.4 }}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 'var(--spacing-m)',
            paddingTop: 'var(--spacing-slice-margin)',
            paddingBottom: 'var(--spacing-heading-gap)',
            textAlign: 'center',
            maxWidth: 'var(--spacing-column-layouts-12-12-6-6)', width: '100%', margin: '0 auto',
          }}
        >
          <BrandArrow />

          <ScrambleHeading style={{ fontSize: 'var(--font-size-6xl)', fontWeight: 600, color: 'var(--type-teaser-headings)', lineHeight: 1, margin: 0 }}>
            Where ambition meets action
          </ScrambleHeading>

          <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 400, color: 'var(--type-body)', lineHeight: 1.2, margin: 0, maxWidth: 'var(--spacing-column-layouts-12-12-6-6)' }}>
            Don't just learn for the world—shape it. Join a global community in the heart of Birmingham, built to go Forward.
          </p>

          <motion.button
            ref={btnRef}
            whileHover="hover"
            style={{
              position: 'relative', overflow: 'hidden',
              display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)',
              padding: 'var(--spacing-base)',
              background: 'var(--btn-primary-bg)', border: 'none',
              cursor: 'pointer',
            }}
          >
            <ShardFlair flairRef={flairRef} />
            <span style={{ position: 'relative', zIndex: 1, fontSize: 'var(--font-size-s)', fontWeight: 500, color: 'var(--btn-primary-text)', whiteSpace: 'nowrap' }}>
              Start your journey here
            </span>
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

        {/* Teaser grid */}
        <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: 'var(--spacing-gutters)', rowGap: 'var(--spacing-l)' }}>
          {cards.map((card, i) => <TeaserCard key={i} card={card} delay={i * 0.1} />)}
        </div>

      </div>
    </section>
  )
}
