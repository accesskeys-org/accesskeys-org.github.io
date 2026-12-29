import { useEffect, useRef } from 'react'
import { drawGlyphs, drawTile } from './logo.ts'

const FRAME_MS = 1000 / 24

function Logo() {
  const tile = useRef<HTMLPreElement>(null)
  const glyphs = useRef<HTMLPreElement>(null)

  useEffect(() => {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let request = 0
    let lastFrame = 0

    const animate = (now: number) => {
      request = requestAnimationFrame(animate)
      if (reducedMotion.matches || now - lastFrame < FRAME_MS) return
      lastFrame = now
      if (tile.current) tile.current.textContent = drawTile(now / 1000)
      if (glyphs.current) glyphs.current.textContent = drawGlyphs(now / 1000)
    }
    request = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(request)
  }, [])

  return (
    <div className="logo" role="img" aria-label="Access Keys logo">
      <pre className="tile" ref={tile}>{drawTile(0)}</pre>
      <pre className="glyphs" ref={glyphs}>{drawGlyphs(0)}</pre>
    </div>
  )
}

export default Logo
