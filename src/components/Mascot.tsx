import { useEffect, useRef, useState } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { AnimatePresence, motion } from 'motion/react'
import { mascot, spriteColors } from '../data/sprites'
import { hearts } from '../effects'
import { useLanguage } from '../languageContext'
import { colors, mobile } from '../theme'
import { PixelArt } from './PixelArt'

export type SectionId = 'hero' | 'projects' | 'about' | 'stack' | 'contact'

const pixel = 7

const moods: Record<SectionId, string> = {
  hero: 'smile',
  projects: 'wow',
  about: 'smile',
  stack: 'happy',
  contact: 'happy',
}

const bob = keyframes`
  50% {
    translate: 0 -6px;
  }
`

const blink = keyframes`
  0%,
  92%,
  100% {
    scale: 1 1;
  }
  95% {
    scale: 1 0.1;
  }
`

const Wrap = styled.div`
  position: fixed;
  left: 20px;
  bottom: 20px;
  z-index: 35;
  display: flex;
  align-items: flex-end;
  gap: 10px;
  pointer-events: none;

  ${mobile} {
    left: 10px;
    bottom: 10px;
    scale: 0.75;
    transform-origin: bottom left;
  }
`

const Body = styled.button`
  position: relative;
  pointer-events: auto;
  animation: ${bob} 1.2s steps(2) infinite;
  transition: translate 0.2s;
  filter: drop-shadow(4px 4px 0 rgba(0, 0, 0, 0.5));

  &[data-happy='true'] {
    animation: none;
    translate: 0 -22px;
  }
`

const Eye = styled.span`
  position: absolute;
  width: ${pixel * 2}px;
  height: ${pixel * 2}px;
  background: #ffffff;
  animation: ${blink} 4s infinite;
`

const Pupil = styled.span`
  position: absolute;
  left: ${pixel / 2}px;
  top: ${pixel / 2}px;
  width: ${pixel}px;
  height: ${pixel}px;
  background: #0b0b0d;
`

const Mouth = styled.span`
  position: absolute;
  left: ${pixel * 5}px;
  top: ${pixel * 7}px;
  width: ${pixel * 2}px;
  height: ${pixel / 2}px;
  background: #0b0b0d;

  &[data-mood='wow'] {
    height: ${pixel * 1.5}px;
    width: ${pixel * 1.5}px;
    left: ${pixel * 5.25}px;
  }

  &[data-mood='happy'] {
    height: ${pixel}px;
    border-radius: 0 0 ${pixel}px ${pixel}px;
  }
`

const Bubble = styled(motion.p)`
  max-width: 230px;
  margin-bottom: 64px;
  padding: 10px 14px;
  border: 2px solid ${colors.accent};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 0.875rem;
  line-height: 1.4;
  box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.55);
`

export function Mascot({ section }: { section: SectionId }) {
  const { text } = useLanguage()
  const [message, setMessage] = useState<string | null>(null)
  const [happy, setHappy] = useState(false)
  const bodyRef = useRef<HTMLButtonElement>(null)
  const leftRef = useRef<HTMLSpanElement>(null)
  const rightRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const show = setTimeout(() => setMessage(text.easy.mascot[section]), 300)
    const hide = setTimeout(() => setMessage(null), 5000)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [section, text])

  useEffect(() => {
    function handleMove(event: PointerEvent) {
      const rect = bodyRef.current!.getBoundingClientRect()
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      const length = Math.hypot(dx, dy) || 1
      const move = `translate(${(dx / length) * (pixel / 2)}px, ${(dy / length) * (pixel / 2)}px)`
      leftRef.current!.style.transform = move
      rightRef.current!.style.transform = move
    }

    window.addEventListener('pointermove', handleMove)
    return () => window.removeEventListener('pointermove', handleMove)
  }, [])

  function handleClick() {
    hearts(bodyRef.current!)
    setHappy(true)
    setMessage(text.easy.mascot.click)
    setTimeout(() => setHappy(false), 600)
    setTimeout(() => setMessage(null), 3000)
  }

  return (
    <Wrap>
      <Body ref={bodyRef} type="button" data-happy={happy} onClick={handleClick} aria-label={text.easy.mascotLabel}>
        <PixelArt rows={mascot} colors={spriteColors} pixel={pixel} />
        <Eye style={{ left: pixel * 3, top: pixel * 4 }}>
          <Pupil ref={leftRef} />
        </Eye>
        <Eye style={{ left: pixel * 7, top: pixel * 4 }}>
          <Pupil ref={rightRef} />
        </Eye>
        <Mouth data-mood={happy ? 'happy' : moods[section]} />
      </Body>
      <AnimatePresence>
        {message && (
          <Bubble key={message} initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} role="status">
            {message}
          </Bubble>
        )}
      </AnimatePresence>
    </Wrap>
  )
}
