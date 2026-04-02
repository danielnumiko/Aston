import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

const imgArrowRight = '/assets/icons/arrow-right.svg'
const imgSearchIcon = '/assets/icons/search.svg'
const imgMenuIcon   = '/assets/icons/menu.svg'
const imgDivider    = '/assets/9d1bb5e98255b42c940db7eae32b2d4fec7ea2ad.svg'

const iconStyle = { flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)', maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center' }

const logoVectors = [
  ['c784f17b5cb26613d9a2ef5843d910809848e7be', '0_66.43%_45.49%_2.98%'],
  ['acaf557ac258ba8cb1554df10a57ceab664c07bb', '59.9%_7.21%_11.14%_87.91%'],
  ['0e3654f9a8419857d05576c22c6a87d17d8d54b1', '54.54%_52.18%_10.95%_38.84%'],
  ['0e90f53e1fb28b95626922782fc4ec6adeaca640', '64.84%_44.4%_11.75%_49.06%'],
  ['1691c949df3ac05cdfe8511d5118ccc087c57efd', '65.42%_41.15%_11.75%_56.84%'],
  ['ac9a2bc87027dfe03c11b60923cd8c66fa1f648d', '54.86%_41.08%_39.73%_57.3%'],
  ['331aa10b524176a9e28ec78293a26bf9c59fc901', '65.42%_13.15%_11.75%_84.84%'],
  ['a7db8a3273df668fdbf622ef9204e58310140c31', '54.86%_13.09%_39.73%_85.29%'],
  ['f8067851e6bc868ee930ba0802b7922f66d1ac18', '65.42%_33.62%_11.65%_59.5%'],
  ['48c3bb010fb8cba8adafd170ce30b8d8e4d271f7', '64.87%_26.9%_11.14%_66.76%'],
  ['fae0025b812f7c85ed31c30e321fa64a64e99d7a', '64.93%_20.86%_11.75%_73.93%'],
  ['12a87f24360c189fa1f48beaccca10d50814fcb8', '64.88%_15.99%_11.14%_79.48%'],
  ['d82930d5a38cd0938058c7890e275fce545ea2be', '65.42%_0_0.38%_92.94%'],
  ['56a8179463e8857ae938c8a7b647b72c006323b4', '59.89%_79.88%_11.16%_15.24%'],
  ['ba3278e9920f15e53b80843bccb89ae3033818a5', '64.84%_72.18%_11.18%_20.48%'],
  ['3ac0d7c623997dd3aab4866443d5e22ffb9431e2', '54.53%_90.4%_11.77%_0'],
  ['1bfa3c29e35d65a0307a0eeea335c01adf3a9e62', '64.84%_64.87%_11.77%_28.58%'],
  ['dabf0389707323fc1f1d1a29fd60350ab0ecc2d0', '64.9%_85.28%_11.16%_10.14%'],
]

function Logo() {
  return (
    <div style={{ height: 'var(--spacing-logo-height)', width: 'calc(var(--spacing-logo-height) * 3.33)', position: 'relative', flexShrink: 0 }}>
      {logoVectors.map(([hash, inset]) => (
        <div key={hash} style={{ position: 'absolute', inset: inset.replace(/_/g, ' ') }}>
          <img alt="" style={{ position: 'absolute', display: 'block', maxWidth: 'none', width: '100%', height: '100%', filter: 'brightness(0) invert(1)' }} src={`/assets/${hash}.svg`} />
        </div>
      ))}
    </div>
  )
}

export default function Navbar() {
  const buttonRef = useRef(null)
  const flairRef  = useRef(null)

  useEffect(() => {
    const button = buttonRef.current
    const flair  = flairRef.current
    if (!button || !flair) return
    gsap.set(flair, { scale: 0, transformOrigin: '0 0' })
    const xSet = gsap.quickSetter(flair, 'xPercent')
    const ySet = gsap.quickSetter(flair, 'yPercent')
    function getXY(e) {
      const { left, top, width, height } = button.getBoundingClientRect()
      return {
        x: gsap.utils.clamp(0, 100, gsap.utils.mapRange(0, width,  0, 100)(e.clientX - left)),
        y: gsap.utils.clamp(0, 100, gsap.utils.mapRange(0, height, 0, 100)(e.clientY - top)),
      }
    }
    function onEnter(e) { const { x, y } = getXY(e); xSet(x); ySet(y); gsap.to(flair, { scale: 1, duration: 0.55, ease: 'power2.out' }); button.style.setProperty('--_border', 'var(--btn-primary-hover-bg)') }
    function onLeave(e) {
      const { x, y } = getXY(e)
      gsap.killTweensOf(flair)
      gsap.to(flair, { xPercent: x > 90 ? x + 20 : x < 10 ? x - 20 : x, yPercent: y > 90 ? y + 20 : y < 10 ? y - 20 : y, scale: 0, duration: 0.45, ease: 'power2.out' })
      button.style.removeProperty('--_border')
    }
    function onMove(e) { const { x, y } = getXY(e); gsap.to(flair, { xPercent: x, yPercent: y, duration: 0.55, ease: 'power2' }) }
    button.addEventListener('mouseenter', onEnter)
    button.addEventListener('mouseleave', onLeave)
    button.addEventListener('mousemove',  onMove)
    return () => { button.removeEventListener('mouseenter', onEnter); button.removeEventListener('mouseleave', onLeave); button.removeEventListener('mousemove', onMove) }
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50,
        display: 'flex', justifyContent: 'center',
      }}
    >
      <div style={{
        maxWidth: '1440px', width: '100%',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: 'var(--spacing-base) var(--spacing-gutters)',
      }}>
        <a href="/" style={{ textDecoration: 'none' }}><Logo /></a>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 'var(--spacing-base)',
          backdropFilter: 'blur(35px)', background: 'rgba(0,0,0,0.5)',
          paddingTop: 'var(--spacing-xs)', paddingBottom: 'var(--spacing-xs)',
          paddingLeft: 'var(--spacing-xs)', paddingRight: 'var(--spacing-base)',
        }}>
          {/* CTA — secondary button style, icons are white (inverted) on dark backdrop */}
          <motion.button
            ref={buttonRef}
            whileHover="hover"
            style={{
              position: 'relative', overflow: 'hidden',
              display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)',
              padding: 'var(--spacing-xs) var(--spacing-base)',
              background: 'transparent',
              border: 'var(--borders-border-line) solid var(--_border, var(--btn-secondary-border))',
              cursor: 'pointer', flexShrink: 0,
            }}
          >
            {/* Shard flair */}
            <div ref={flairRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <div style={{
                position: 'absolute', left: 0, top: 0,
                width: '400%', aspectRatio: '1',
                transform: 'translate(-50%, -50%)',
                clipPath: 'polygon(0% 0%, 100% 20%, 70% 100%)',
                background: 'var(--btn-primary-hover-bg)',
              }} />
            </div>
            <span style={{ position: 'relative', zIndex: 1, fontSize: 'var(--font-size-s)', fontWeight: 500, color: 'var(--btn-secondary-text)', whiteSpace: 'nowrap', lineHeight: 1.2 }}>
              Research impact (REF 2029)
            </span>
            <div style={{ position: 'relative', zIndex: 1, overflow: 'hidden', flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)' }}>
              <motion.div
                variants={{ hidden: { x: 0 }, visible: { x: 0 }, hover: { x: '110%' } }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                style={{ position: 'absolute', inset: 0, maskImage: `url(${imgArrowRight})`, WebkitMaskImage: `url(${imgArrowRight})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-secondary-icon)' }}
              />
              <motion.div
                variants={{ hidden: { x: '-110%' }, visible: { x: '-110%' }, hover: { x: '0%' } }}
                initial={{ x: '-110%' }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                style={{ position: 'absolute', inset: 0, maskImage: `url(${imgArrowRight})`, WebkitMaskImage: `url(${imgArrowRight})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: '#ffffff' }}
              />
            </div>
          </motion.button>

          {/* Search + Menu group */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', height: '100%' }}>

            {/* Search */}
            <motion.div whileHover="hover" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2xs)', cursor: 'pointer', position: 'relative', paddingTop: 'var(--spacing-xs)', paddingBottom: 'var(--spacing-xs)' }}>
              <span style={{ fontSize: 'var(--font-size-s)', fontWeight: 500, color: 'var(--btn-secondary-text)', lineHeight: 1.2, whiteSpace: 'nowrap' }}>Search</span>
              <div style={{ position: 'relative', overflow: 'hidden', flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)' }}>
                <motion.div variants={{ hover: { y: '-110%' } }} initial={{ y: 0 }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgSearchIcon})`, WebkitMaskImage: `url(${imgSearchIcon})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-secondary-icon)' }} />
                <motion.div variants={{ hover: { y: '0%' } }} initial={{ y: '110%' }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgSearchIcon})`, WebkitMaskImage: `url(${imgSearchIcon})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-secondary-icon)' }} />
              </div>
              <motion.div variants={{ hover: { scaleX: 1 } }} initial={{ scaleX: 0 }} transition={{ duration: 0.2, ease: 'easeOut' }} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: 'var(--btn-text-link-underline)', transformOrigin: 'left' }} />
            </motion.div>

            {/* Divider */}
            <div style={{ width: '1px', height: '18px', background: 'var(--btn-secondary-border)', flexShrink: 0 }} />

            {/* Menu */}
            <motion.div whileHover="hover" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2xs)', cursor: 'pointer', position: 'relative', paddingTop: 'var(--spacing-xs)', paddingBottom: 'var(--spacing-xs)' }}>
              <span style={{ fontSize: 'var(--font-size-s)', fontWeight: 500, color: 'var(--btn-secondary-text)', lineHeight: 1.2, whiteSpace: 'nowrap' }}>Menu</span>
              <div style={{ position: 'relative', overflow: 'hidden', flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)' }}>
                <motion.div variants={{ hover: { y: '-110%' } }} initial={{ y: 0 }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgMenuIcon})`, WebkitMaskImage: `url(${imgMenuIcon})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-secondary-icon)' }} />
                <motion.div variants={{ hover: { y: '0%' } }} initial={{ y: '110%' }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${imgMenuIcon})`, WebkitMaskImage: `url(${imgMenuIcon})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-secondary-icon)' }} />
              </div>
              <motion.div variants={{ hover: { scaleX: 1 } }} initial={{ scaleX: 0 }} transition={{ duration: 0.2, ease: 'easeOut' }} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: 'var(--btn-text-link-underline)', transformOrigin: 'left' }} />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
