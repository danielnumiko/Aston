import { motion } from 'framer-motion'

const imgMapPin    = '/assets/7565ad124069420810224d0fdb3befcc1574eebb.svg'
const imgMail      = '/assets/23ab4806285c1a8e3c89cbc32a05f4d4cc19e99a.svg'
const imgPhone     = '/assets/0829ab429cdf158b4a079937c193c8cfbc88a4bb.svg'
const imgFacebook  = '/assets/a274216067763b9500fbffd57e355b4a63794ec2.svg'
const imgTwitter   = '/assets/18b3c85cd78614d16a94fe203b298fd8873cfd10.svg'
const imgInstagram = '/assets/48fa02e6ebb8661c4db12b70d9cacef046fc7104.svg'
const imgYoutube   = '/assets/97978e11980459f7a7f7fe968fcca6e38f521010.svg'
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
const socialIcons  = [imgFacebook, imgTwitter, imgInstagram, imgYoutube, imgInstagram]
const accredLogos  = [imgQAA, imgTEF, imgUniYear, imgAthena, imgDailyMail]
const legalLinks   = ['Privacy Policy', 'Cookie Policy', 'Accessibility', 'Terms of Use', 'Modern Slavery Act']

const colStyle = {
  borderTop: '2px solid #fce7ff',
  paddingTop: '16px',
  display: 'flex', flexDirection: 'column', gap: '12px',
}

function ColHeading({ children }) {
  return (
    <p style={{ fontSize: '18px', fontWeight: 600, color: 'white', lineHeight: 1.2, margin: '0 0 4px' }}>
      {children}
    </p>
  )
}

function FooterLink({ label }) {
  return (
    <a
      href="#"
      style={{ fontSize: '14px', fontWeight: 400, color: '#5d5d5d', lineHeight: 1.2, textDecoration: 'none', display: 'block' }}
      onMouseEnter={e => { e.currentTarget.style.textDecoration = 'underline'; e.currentTarget.style.color = 'white' }}
      onMouseLeave={e => { e.currentTarget.style.textDecoration = 'none'; e.currentTarget.style.color = '#5d5d5d' }}
    >
      {label}
    </a>
  )
}

function IconRow({ icon, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
      <div style={{ width: '20px', height: '16px', flexShrink: 0, marginTop: '1px' }}>
        <img alt="" src={icon} style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', filter: 'brightness(0) invert(0.4)' }} />
      </div>
      <span style={{ fontSize: '14px', fontWeight: 400, color: '#5d5d5d', lineHeight: 1.2 }}>{children}</span>
    </div>
  )
}

export default function Footer() {
  return (
    <footer style={{ background: '#0c0c0c' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 20px' }}>

        {/* Logo + tagline */}
        <div style={{ paddingTop: '80px', paddingBottom: '64px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ height: '32px', width: '107px', position: 'relative', flexShrink: 0 }}>
            {logoVectors.map(([hash, inset]) => (
              <div key={hash} style={{ position: 'absolute', inset: inset.replace(/_/g, ' ') }}>
                <img alt="" style={{ position: 'absolute', display: 'block', maxWidth: 'none', width: '100%', height: '100%', filter: 'brightness(0) invert(1)' }} src={`/assets/${hash}.svg`} />
              </div>
            ))}
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            style={{ fontSize: 'clamp(32px, 5vw, 64px)', fontWeight: 600, lineHeight: 1.1, margin: 0 }}
          >
            <span style={{ color: 'white' }}>What starts here,</span>
            <br />
            <span style={{ color: '#f8cdb0' }}>does not stop here.</span>
          </motion.h2>
        </div>

        {/* 4-column links row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: '24px 16px', paddingBottom: '48px' }}>

          {/* Contact us */}
          <div style={colStyle}>
            <ColHeading>Contact us</ColHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <IconRow icon={imgMapPin}>
                <span>Aston University<br />Birmingham<br />B4 7ET<br />UK</span>
              </IconRow>
              <IconRow icon={imgMail}>info@email.org.uk</IconRow>
              <IconRow icon={imgPhone}>+44 (0)121 204 3000</IconRow>
            </div>
          </div>

          {/* Quick links */}
          <div style={colStyle}>
            <ColHeading>Quick links</ColHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {quickLinks.map(l => <FooterLink key={l} label={l} />)}
            </div>
          </div>

          {/* Support & contact */}
          <div style={colStyle}>
            <ColHeading>Support &amp; contact</ColHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {supportLinks.map(l => <FooterLink key={l} label={l} />)}
            </div>
          </div>

          {/* Connect with us */}
          <div style={colStyle}>
            <ColHeading>Connect with us</ColHeading>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {socialIcons.map((icon, i) => (
                <motion.button
                  key={i}
                  whileHover={{ background: '#AD14B7', borderColor: '#AD14B7' }}
                  transition={{ duration: 0.2 }}
                  style={{
                    width: '32px', height: '40px',
                    background: '#0c0c0c', border: '1px solid #0c0c0c',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', flexShrink: 0,
                  }}
                >
                  <img alt="" src={icon} style={{ width: '16px', height: '16px', display: 'block', filter: 'brightness(0) invert(1)' }} />
                </motion.button>
              ))}
            </div>
          </div>

        </div>

        {/* Accreditation logos */}
        <div style={{
          borderTop: '2px solid #3d3d3d',
          paddingTop: '32px', paddingBottom: '32px',
          display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '20px',
        }}>
          {accredLogos.map((src, i) => (
            i === 0 || i === 1
              ? <img key={i} alt="" src={src} style={{ height: '48px', width: 'auto', margin: '0 -14px' }} />
              : <img key={i} alt="" src={src} style={{ height: '48px', width: 'auto', objectFit: 'contain' }} />
          ))}
        </div>

        {/* Legal bar */}
        <div style={{
          borderTop: '2px solid #3d3d3d',
          paddingTop: '24px', paddingBottom: '40px',
          display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px',
        }}>
          {legalLinks.map((link, i) => (
            <span key={link} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <a
                href="#"
                style={{ fontSize: '13px', fontWeight: 400, color: '#efefef', textDecoration: 'none', whiteSpace: 'nowrap' }}
                onMouseEnter={e => { e.currentTarget.style.textDecoration = 'underline'; e.currentTarget.style.color = 'white' }}
                onMouseLeave={e => { e.currentTarget.style.textDecoration = 'none'; e.currentTarget.style.color = '#efefef' }}
              >
                {link}
              </a>
              {i < legalLinks.length - 1 && (
                <span style={{ color: '#f8cdb0', fontSize: '13px', margin: '0 4px' }}>/</span>
              )}
            </span>
          ))}
        </div>

      </div>
    </footer>
  )
}
