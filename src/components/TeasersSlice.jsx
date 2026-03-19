import { motion } from 'framer-motion'

const imgDownArrow  = '/assets/b23815c0cf8223046f3de4d235760be5263c4feb.svg'
const imgArrowRight = '/assets/4b686ab5bb5a59bcaabaf438dd56564b7bb97bc2.svg'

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

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
}

function TeaserCard({ card }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover="hover"
      style={{ display: 'flex', flexDirection: 'column', gap: '16px', cursor: 'pointer' }}
    >
      {/* Image with zoom on hover */}
      <div style={{ aspectRatio: '400 / 225', overflow: 'hidden', position: 'relative' }}>
        <motion.img
          alt=""
          src={card.img}
          variants={{ hover: { scale: 1.05 } }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Card content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '16px', height: '8px', background: '#27e0ac', flexShrink: 0 }} />
          <span style={{ fontSize: '13px', fontWeight: 500, color: '#0c0c0c', letterSpacing: '0.65px', textTransform: 'uppercase' }}>
            {card.meta}
          </span>
        </div>
        <motion.p
          variants={{ hover: { color: '#6B0FCC', textDecoration: 'underline' } }}
          style={{ fontSize: 'clamp(15px, 1.6vw, 18px)', fontWeight: 600, color: '#0c0c0c', lineHeight: 1.2, margin: 0 }}
        >
          {card.heading}
        </motion.p>
      </div>
    </motion.div>
  )
}

export default function TeasersSlice() {
  return (
    <section style={{ background: 'white' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 20px 80px' }}>

      {/* Slice heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1, margin: '0px 0px -40px 0px' }}
        transition={{ duration: 0.4 }}
        style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: '24px', paddingTop: '80px', paddingBottom: '48px', textAlign: 'center',
        }}
      >
        {/* Down arrow icon */}
        <div style={{ width: '48px', height: '48px' }}>
          <img alt="" style={{ width: '100%', height: '100%', display: 'block' }} src={imgDownArrow} />
        </div>

        <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 600, color: '#0c0c0c', lineHeight: 1, margin: 0, maxWidth: '520px' }}>
          Where ambition meets action
        </h2>

        <p style={{ fontSize: '16px', fontWeight: 400, color: '#7c7c7c', lineHeight: 1.2, margin: 0, maxWidth: '440px' }}>
          Don't just learn for the world—shape it. Join a global community in the heart of Birmingham, built to go Forward.
        </p>

        <motion.button
          whileHover={{ background: '#AD14B7', borderColor: '#AD14B7' }}
          transition={{ duration: 0.2 }}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            height: '48px', padding: '0 16px',
            background: '#0c0c0c', border: '2px solid #0c0c0c',
            cursor: 'pointer', overflow: 'hidden',
          }}
        >
          <span style={{ fontSize: '14px', fontWeight: 500, color: 'white', whiteSpace: 'nowrap' }}>
            Start your journey here
          </span>
          <div style={{ width: '16px', height: '16px', position: 'relative', flexShrink: 0 }}>
            <div style={{ position: 'absolute', inset: '20.83% 8.33%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '14px', height: '20px', transform: 'rotate(90deg)' }}>
                <img alt="" style={{ width: '100%', height: '100%', display: 'block', filter: 'brightness(0) invert(1)' }} src={imgArrowRight} />
              </div>
            </div>
          </div>
        </motion.button>
      </motion.div>

      {/* Teaser grid — 1 col mobile, 2 col tablet, 3 col desktop */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        style={{ gap: '24px 16px' }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {cards.map((card, i) => (
          <TeaserCard key={i} card={card} />
        ))}
      </motion.div>

      </div>
    </section>
  )
}
