import { useEffect, useRef, useState } from 'react'
import styled from '@emotion/styled'
import { colors } from '../theme'

const Ring = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100;
  pointer-events: none;

  @media (hover: none), (pointer: coarse) {
    display: none;
  }
`

const Square = styled.div`
  width: 32px;
  height: 32px;
  margin: -16px 0 0 -16px;
  border: 2px solid ${colors.accent};
  mix-blend-mode: difference;
  transition: scale 0.2s, background 0.2s;

  &[data-big='true'] {
    scale: 1.9;
    background: rgba(255, 255, 255, 0.25);
  }
`

const Dot = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  background: ${colors.accent};
  mix-blend-mode: difference;
  pointer-events: none;

  @media (hover: none), (pointer: coarse) {
    display: none;
  }
`

const hidden = { transform: 'translate(-100px, -100px)' }

export function Cursor() {
  const [big, setBig] = useState(false)
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mouse = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let frame = 0

    function handleMove(event: PointerEvent) {
      mouse.x = event.clientX
      mouse.y = event.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`
      }
    }

    function handleOver(event: PointerEvent) {
      setBig(!!(event.target as HTMLElement).closest('a, button, [data-cursor]'))
    }

    function tick() {
      if (!ringRef.current) {
        return
      }
      ring.x += (mouse.x - ring.x) * 0.2
      ring.y += (mouse.y - ring.y) * 0.2
      ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px)`
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerover', handleOver)
    frame = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerover', handleOver)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <Ring ref={ringRef} style={hidden} aria-hidden="true">
        <Square data-big={big} />
      </Ring>
      <Dot ref={dotRef} style={hidden} aria-hidden="true" />
    </>
  )
}
