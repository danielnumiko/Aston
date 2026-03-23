import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(DrawSVGPlugin, ScrollTrigger)

export default function BrandArrow() {
  const shaftRef   = useRef(null)
  const chevronRef = useRef(null)

  useEffect(() => {
    const shaft   = shaftRef.current
    const chevron = chevronRef.current
    if (!shaft || !chevron) return

    gsap.set([shaft, chevron], { drawSVG: 0 })

    const tl = gsap.timeline({
      scrollTrigger: { trigger: shaft, start: 'top 85%', once: true },
    })

    tl.to(shaft,   { drawSVG: '100%', duration: 0.45, ease: 'power1.in' })
      .to(chevron, { drawSVG: '100%', duration: 0.4,  ease: 'power2.out' }, '-=0.05')

    return () => { tl.kill() }
  }, [])

  return (
    <svg
      viewBox="0 0 61 60"
      fill="none"
      style={{ width: 'var(--spacing-xl)', height: 'var(--spacing-xl)', flexShrink: 0, display: 'block' }}
    >
      {/* Shaft: top → tip */}
      <path
        ref={shaftRef}
        d="M 30 0 L 30 60"
        stroke="var(--primary-accent)" strokeWidth="4.72" strokeLinecap="butt"
      />
      {/* Chevron: single path so the tip join is crisp via strokeLinejoin */}
      <path
        ref={chevronRef}
        d="M 0.03 31.18 L 30 60 L 60.03 31.18"
        stroke="var(--primary-accent)" strokeWidth="4.72" strokeLinecap="butt" strokeLinejoin="miter"
      />
    </svg>
  )
}
