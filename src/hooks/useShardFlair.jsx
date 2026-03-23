import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

export function useShardFlair() {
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
    function onEnter(e) { if (button.disabled) return; const { x, y } = getXY(e); xSet(x); ySet(y); gsap.to(flair, { scale: 1, duration: 0.55, ease: 'power2.out' }) }
    function onLeave(e) {
      const { x, y } = getXY(e)
      gsap.killTweensOf(flair)
      gsap.to(flair, { xPercent: x > 90 ? x + 20 : x < 10 ? x - 20 : x, yPercent: y > 90 ? y + 20 : y < 10 ? y - 20 : y, scale: 0, duration: 0.45, ease: 'power2.out' })
    }
    function onMove(e) { if (button.disabled) return; const { x, y } = getXY(e); gsap.to(flair, { xPercent: x, yPercent: y, duration: 0.55, ease: 'power2' }) }
    button.addEventListener('mouseenter', onEnter)
    button.addEventListener('mouseleave', onLeave)
    button.addEventListener('mousemove',  onMove)
    return () => { button.removeEventListener('mouseenter', onEnter); button.removeEventListener('mouseleave', onLeave); button.removeEventListener('mousemove', onMove) }
  }, [])

  return [buttonRef, flairRef]
}

export function ShardFlair({ flairRef, color = 'var(--btn-primary-hover-bg)', fill = false }) {
  return (
    <div ref={flairRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', transform: 'scale(0)', transformOrigin: '0 0' }}>
      <div style={{
        position: 'absolute', left: 0, top: 0,
        width: fill ? '800%' : '400%', aspectRatio: '1',
        transform: 'translate(-50%, -50%)',
        clipPath: 'polygon(0% 0%, 100% 20%, 70% 100%)',
        background: color,
      }} />
    </div>
  )
}
