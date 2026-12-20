import { useEffect, useRef } from 'react'
import styled from '@emotion/styled'

const Glow = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  z-index: 0;
  width: 640px;
  height: 640px;
  margin: -320px 0 0 -320px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 14%, transparent), transparent 65%);
  pointer-events: none;
  transform: translate(-1000px, -1000px);

  @media (hover: none), (pointer: coarse) {
    display: none;
  }
`

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mouse = { x: -1000, y: -1000 }
    const glow = { x: -1000, y: -1000 }
    let frame = 0

    function handleMove(event: PointerEvent) {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    function tick() {
      if (!ref.current) {
        return
      }
      glow.x += (mouse.x - glow.x) * 0.08
      glow.y += (mouse.y - glow.y) * 0.08
      ref.current.style.transform = `translate(${glow.x}px, ${glow.y}px)`
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handleMove)
    frame = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <Glow ref={ref} aria-hidden="true" />
}
