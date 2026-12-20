import { useEffect, useRef, useState } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { cursors, spriteColors } from '../data/sprites'
import { PixelArt } from './PixelArt'

const pixel = 2

const Pointer = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100;
  pointer-events: none;
  filter: drop-shadow(2px 2px 0 rgba(0, 0, 0, 0.45));

  & > div {
    transform-origin: 0 0;
    transition: scale 0.1s;
  }

  &[data-down='true'] > div {
    scale: 0.85;
  }

  svg {
    display: block;
  }

  @media (hover: none), (pointer: coarse) {
    display: none;
  }
`

const ping = keyframes`
  from {
    opacity: 1;
    scale: 0.4;
  }
  to {
    opacity: 0;
    scale: 2.2;
  }
`

const Ping = styled.span`
  position: fixed;
  z-index: 99;
  width: 18px;
  height: 18px;
  margin: -9px 0 0 -9px;
  border: 3px solid var(--accent);
  pointer-events: none;
  animation: ${ping} 0.45s steps(4) forwards;

  @media (hover: none), (pointer: coarse) {
    display: none;
  }
`

const hidden = { transform: 'translate(-100px, -100px)' }

type Click = { id: number; x: number; y: number }

export function Cursor() {
  const [hand, setHand] = useState(false)
  const [down, setDown] = useState(false)
  const [clicks, setClicks] = useState<Click[]>([])
  const pointerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleMove(event: PointerEvent) {
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
      }
    }

    function handleOver(event: PointerEvent) {
      setHand(!!(event.target as HTMLElement).closest('a, button, input, label, [data-cursor]'))
    }

    function handleDown(event: PointerEvent) {
      setDown(true)
      setClicks((list) => [...list, { id: event.timeStamp, x: event.clientX, y: event.clientY }])
    }

    function handleUp() {
      setDown(false)
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerover', handleOver)
    window.addEventListener('pointerdown', handleDown)
    window.addEventListener('pointerup', handleUp)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerover', handleOver)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
    }
  }, [])

  const sprite = hand ? cursors.hand : cursors.arrow
  const offsetX = hand ? -4.5 * pixel : 0

  return (
    <>
      <Pointer ref={pointerRef} style={hidden} data-down={down} aria-hidden="true">
        <div style={{ marginLeft: offsetX }}>
          <PixelArt rows={sprite} colors={{ ...spriteColors, w: '#ffffff' }} pixel={pixel} />
        </div>
      </Pointer>
      {clicks.map((click) => (
        <Ping
          key={click.id}
          aria-hidden="true"
          style={{ left: click.x, top: click.y }}
          onAnimationEnd={() => setClicks((list) => list.filter((item) => item.id !== click.id))}
        />
      ))}
    </>
  )
}
