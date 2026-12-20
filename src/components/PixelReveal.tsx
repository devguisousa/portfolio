import { useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { useInView } from 'motion/react'
import { reduceMotion } from '../reduceMotion'

const cells = Array.from({ length: 128 }, (_, index) => ((index * 37) % 29) / 29)

const vanish = keyframes`
  0% {
    border-radius: 0;
    scale: 1;
  }
  45% {
    border-radius: 50%;
    background: var(--accent);
    scale: 0.75;
  }
  100% {
    border-radius: 50%;
    background: var(--accent);
    scale: 0;
  }
`

const Wrap = styled.div`
  position: relative;
  min-width: 0;
`

const Grid = styled.div`
  position: absolute;
  inset: -1px;
  z-index: 5;
  display: grid;
  grid-template-columns: repeat(16, 1fr);
  grid-template-rows: repeat(8, 1fr);
  pointer-events: none;

  span {
    background: var(--bg);
  }

  &[data-visible='true'] span {
    animation: ${vanish} 0.55s ease-in forwards;
  }
`

type PixelRevealProps = {
  children: ReactNode
  className?: string
  style?: CSSProperties
}

export function PixelReveal({ children, className, style }: PixelRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })

  return (
    <Wrap ref={ref} className={className} style={style}>
      {children}
      {!reduceMotion && (
        <Grid data-visible={visible} aria-hidden="true">
          {cells.map((delay, index) => (
            <span key={index} style={{ animationDelay: `${delay * 0.7}s` }} />
          ))}
        </Grid>
      )}
    </Wrap>
  )
}
