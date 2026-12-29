import { useEffect, useRef } from 'react'
import { drawGlyphs, drawRing } from './logo.ts'

const FRAME_MS = 1000 / 24

function Logo() {
  const ring = useRef<HTMLPreElement>(null)
  const glyphs = useRef<HTMLPreElement>(null)

  useEffect(() => {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let request = 0
    let lastFrame = 0

    const animate = (now: number) => {
      request = requestAnimationFrame(animate)
      if (reducedMotion.matches || now - lastFrame < FRAME_MS) return
      lastFrame = now
      if (ring.current) ring.current.textContent = drawRing(now / 1000)
      if (glyphs.current) glyphs.current.textContent = drawGlyphs(now / 1000)
    }
    request = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(request)
  }, [])

  return (
    <div className="logo" role="img" aria-label="Access Keys logo">
      <pre className="ring" ref={ring}>{drawRing(0)}</pre>
      <pre ref={glyphs}>{drawGlyphs(0)}</pre>
    </div>
  )
}

export default Logo
