import { motion } from 'framer-motion'

const imgArrowRight = '/assets/1d3b4d611adf710f931ecb0e25cad0e0a4346252.svg'
const imgSearchIcon = '/assets/ff3b807322ec947c6b4336aad99fafb4c8b929b8.svg'
const imgMenuIcon   = '/assets/1a4afec274a84c7e92731acedc797886a9940049.svg'
const imgDivider    = '/assets/9d1bb5e98255b42c940db7eae32b2d4fec7ea2ad.svg'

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
    <div style={{ height: '32px', width: '107px', position: 'relative', flexShrink: 0 }}>
      {logoVectors.map(([hash, inset]) => (
        <div key={hash} style={{ position: 'absolute', inset: inset.replace(/_/g, ' ') }}>
          <img alt="" style={{ position: 'absolute', display: 'block', maxWidth: 'none', width: '100%', height: '100%', filter: 'brightness(0) invert(1)' }} src={`/assets/${hash}.svg`} />
        </div>
      ))}
    </div>
  )
}

export default function Navbar() {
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
        padding: '16px 20px',
      }}>
      <a href="/" style={{ textDecoration: 'none' }}><Logo /></a>

      <div style={{
        display: 'flex', alignItems: 'center', gap: '16px', height: '48px',
        backdropFilter: 'blur(35px)', background: 'rgba(0,0,0,0.5)',
        paddingLeft: '8px', paddingRight: '16px',
      }}>
        {/* CTA — magenta border, px-12px py-16px overflow-clip */}
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          height: '100%', padding: '16px 12px',
          border: '2px solid #f072ff', background: 'transparent',
          cursor: 'pointer', overflow: 'hidden', flexShrink: 0,
        }}>
          <span style={{ fontSize: '14px', fontWeight: 500, color: 'white', whiteSpace: 'nowrap', lineHeight: 1.2 }}>Pre-register for clearing</span>
          <div style={{ width: '16px', height: '16px', position: 'relative', flexShrink: 0 }}>
            <div style={{ position: 'absolute', inset: '20.83% 8.33%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '14px', height: '20px', transform: 'rotate(90deg)' }}>
                <img alt="" style={{ width: '100%', height: '100%', display: 'block', filter: 'brightness(0) invert(1)' }} src={imgArrowRight} />
              </div>
            </div>
          </div>
        </button>

        {/* Search + Menu group — gap-12px between them */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', height: '100%' }}>
          {/* Search — 66px wide */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', width: '66px', cursor: 'pointer' }}>
            <span style={{ fontSize: '14px', fontWeight: 500, color: 'white', lineHeight: 1.2, whiteSpace: 'nowrap' }}>Search</span>
            <div style={{ width: '16px', height: '16px', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
              <div style={{ position: 'absolute', inset: '12.5%' }}>
                <img alt="" style={{ width: '100%', height: '100%', display: 'block', filter: 'brightness(0) invert(1)' }} src={imgSearchIcon} />
              </div>
            </div>
          </div>

          {/* Divider — vertical line SVG rotated */}
          <div style={{ width: '1px', height: '18px', overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
            <img alt="" style={{ position: 'absolute', top: '-2px', left: '-15px', width: '32px', height: 'calc(100% + 4px)' }} src={imgDivider} />
          </div>

          {/* Menu — 57px wide */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', width: '57px', cursor: 'pointer' }}>
            <span style={{ fontSize: '14px', fontWeight: 500, color: 'white', lineHeight: 1.2, whiteSpace: 'nowrap' }}>Menu</span>
            <div style={{ width: '16px', height: '16px', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
              <div style={{ position: 'absolute', bottom: '25%', left: '12.5%', right: '12.5%', top: '25%' }}>
                <img alt="" style={{ width: '100%', height: '100%', display: 'block', filter: 'brightness(0) invert(1)' }} src={imgMenuIcon} />
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </motion.nav>
  )
}
