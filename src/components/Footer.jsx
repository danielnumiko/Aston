import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import ScrambleHeading from './ScrambleHeading'
import { useShardFlair, ShardFlair } from '../hooks/useShardFlair'

const imgMapPin    = '/assets/icons/map-pin.svg'
const imgMail      = '/assets/icons/mail.svg'
const imgPhone     = '/assets/icons/phone.svg'
const imgFacebook  = '/assets/icons/social/facebook.svg'
const imgTwitter   = '/assets/icons/social/twitter.svg'
const imgInstagram = '/assets/icons/social/instagram.svg'
const imgYoutube   = '/assets/icons/social/youtube.svg'
const imgLinkedIn  = '/assets/icons/social/linkedin.svg'
const imgQAA       = '/assets/f82c9eecd6f2c62f94a64f772f0a8a2e70b087e9.png'
const imgTEF       = '/assets/36edc377f1b3d1adc1b4e22ad3c76e540be744ec.png'
const imgUniYear   = '/assets/df213639abad9ea9b37f6f2617ff16dcada9c285.png'
const imgAthena    = '/assets/24ba97a9262aac222b4a7afffe74c0f63c02a4c5.png'
const imgDailyMail = '/assets/c8a14d0ff0b37774c9ae71b03faf19ec4115c2e5.png'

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

const quickLinks   = ['Current Students', 'Staff Login', 'Aston Schools']
const supportLinks = ['Report and Support', 'How to find us', 'Contact']
const socialIcons  = [imgFacebook, imgTwitter, imgInstagram, imgYoutube, imgLinkedIn]
const accredLogos  = [imgQAA, imgTEF, imgUniYear, imgAthena, imgDailyMail]
const legalLinks   = ['Accessibility', 'Policies', 'Cookies', 'Disclaimer', 'Publication Scheme', 'Modern Slavery Act', 'Privacy']

const iconStyle = { flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)', maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center' }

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

function ColHeading({ children }) {
  return (
    <p style={{ fontSize: 'var(--font-size-l)', fontWeight: 600, color: 'var(--type-heading)', lineHeight: 1.2, margin: 0 }}>
      {children}
    </p>
  )
}

function FooterLink({ label }) {
  return (
    <p
      style={{ fontSize: 'var(--font-size-s)', fontWeight: 400, color: 'var(--type-body)', lineHeight: 1.2, margin: 0, cursor: 'pointer' }}
      onMouseEnter={e => { e.currentTarget.style.textDecoration = 'underline' }}
      onMouseLeave={e => { e.currentTarget.style.textDecoration = 'none' }}
    >
      {label}
    </p>
  )
}

function IconRow({ icon: src, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-xs)' }}>
      <div style={{ ...iconStyle, marginTop: '1px', maskImage: `url(${src})`, WebkitMaskImage: `url(${src})`, backgroundColor: 'var(--primary-accent)' }} />
      <p style={{ fontSize: 'var(--font-size-s)', fontWeight: 400, color: 'var(--type-body)', lineHeight: 1.2, margin: 0 }}>{children}</p>
    </div>
  )
}

const colStyle = {
  borderTop: 'var(--borders-border-line) solid var(--primary-border)',
  paddingTop: 'var(--spacing-base)',
  display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)',
}

function SocialButton({ src }) {
  const [btnRef, flairRef] = useShardFlair()
  return (
    <motion.button
      ref={btnRef}
      whileHover="hover"
      style={{
        position: 'relative', overflow: 'hidden',
        width: '40px', height: '40px',
        background: 'var(--btn-primary-bg)', border: 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', flexShrink: 0,
      }}
    >
      <ShardFlair flairRef={flairRef} fill />
      <div style={{ position: 'relative', zIndex: 1, overflow: 'hidden', flexShrink: 0, width: 'var(--spacing-base)', height: 'var(--spacing-base)' }}>
        <motion.div variants={{ hover: { y: '-110%' } }} initial={{ y: 0 }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${src})`, WebkitMaskImage: `url(${src})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: 'var(--btn-primary-icon)' }} />
        <motion.div variants={{ hover: { y: '0%' } }} initial={{ y: '110%' }} transition={{ duration: 0.25, ease: 'easeInOut' }} style={{ position: 'absolute', inset: 0, maskImage: `url(${src})`, WebkitMaskImage: `url(${src})`, maskRepeat: 'no-repeat', maskSize: '100% 100%', maskPosition: 'center', backgroundColor: '#ffffff' }} />
      </div>
    </motion.button>
  )
}

const Footer = forwardRef(function Footer(_, ref) {
  return (
    <footer ref={ref} style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 0, background: 'var(--primary-bg)' }}>
      <div style={{
        maxWidth: '1440px', margin: '0 auto',
        paddingLeft: 'var(--spacing-gutters)', paddingRight: 'var(--spacing-gutters)',
        paddingTop: 'var(--spacing-xl)', paddingBottom: 'var(--spacing-m)',
      }}>

        {/* Logo + tagline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-base)', paddingBottom: 'var(--spacing-slice-margin)' }}>
          <Logo />
          <ScrambleHeading
            style={{ fontSize: 'var(--font-size-5xl)', fontWeight: 600, lineHeight: 1, margin: 0 }}
            segments={[
              { text: 'What starts here,', color: 'var(--type-heading)' },
              { text: 'does not stop here.', color: 'var(--primary-accent)', newline: true },
            ]}
          />
        </div>

        {/* Four-column links */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-gutters)', paddingBottom: 'var(--spacing-slice-margin)' }}
        >
          {/* Contact us */}
          <motion.div
            className="footer-col"
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35 } } }}
            style={colStyle}
          >
            <ColHeading>Contact us</ColHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
              <IconRow icon={imgMapPin}>
                Aston University<br />Birmingham<br />B4 7ET<br />UK
              </IconRow>
              <IconRow icon={imgMail}>info@email.org.uk</IconRow>
              <IconRow icon={imgPhone}>+44 (0)121 204 3000</IconRow>
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            className="footer-col"
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35 } } }}
            style={colStyle}
          >
            <ColHeading>Quick links</ColHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
              {quickLinks.map(l => <FooterLink key={l} label={l} />)}
            </div>
          </motion.div>

          {/* Support & contact */}
          <motion.div
            className="footer-col"
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35 } } }}
            style={colStyle}
          >
            <ColHeading>Support &amp; contact</ColHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
              {supportLinks.map(l => <FooterLink key={l} label={l} />)}
            </div>
          </motion.div>

          {/* Connect with us */}
          <motion.div
            className="footer-col"
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35 } } }}
            style={colStyle}
          >
            <ColHeading>Connect with us</ColHeading>
            <div style={{ display: 'flex', gap: 'var(--spacing-xs)', flexWrap: 'wrap' }}>
              {socialIcons.map((src, i) => <SocialButton key={i} src={src} />)}
            </div>
          </motion.div>
        </motion.div>

        {/* Accreditation logos */}
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--spacing-base)', paddingBottom: 'var(--spacing-m)' }}>
          {accredLogos.map((src, i) => (
            <img key={i} alt="" src={src} style={{ height: '48px', width: 'auto', objectFit: 'contain' }} />
          ))}
        </div>

        {/* Legal bar */}
        <div style={{
          borderTop: 'var(--borders-border-line) solid var(--primary-border)',
          paddingTop: 'var(--spacing-m)', paddingBottom: 'var(--spacing-m)',
          display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--spacing-xs)',
        }}>
          {legalLinks.map((link, i) => (
            <span key={link} style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}>
              <span
                style={{ fontSize: 'var(--font-size-xs)', fontWeight: 400, color: 'var(--type-body)', cursor: 'pointer', whiteSpace: 'nowrap' }}
                onMouseEnter={e => { e.currentTarget.style.textDecoration = 'underline' }}
                onMouseLeave={e => { e.currentTarget.style.textDecoration = 'none' }}
              >
                {link}
              </span>
              {i < legalLinks.length - 1 && (
                <span style={{ color: 'var(--primary-accent)', fontSize: 'var(--font-size-xs)' }}>/</span>
              )}
            </span>
          ))}
        </div>

      </div>
    </footer>
  )
})

export default Footer
