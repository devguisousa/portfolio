import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { PixelCreature } from './PixelCreature'
import type { CreatureName } from './PixelCreature'

const walkers: CreatureName[] = ['besouro', 'lagarta', 'robo', 'caveira', 'gato', 'slime']
const duration = 42

const walk = keyframes`
  from {
    transform: translateX(-80px);
  }
  to {
    transform: translateX(calc(100vw + 80px));
  }
`

const Line = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 100%;
  height: 60px;
  overflow: hidden;
  pointer-events: none;
`

const Walker = styled.div`
  position: absolute;
  left: 0;
  bottom: 0;
  animation: ${walk} ${duration}s linear infinite;
`

export function Walkers() {
  return (
    <Line>
      {walkers.map((name, index) => (
        <Walker key={name} style={{ animationDelay: `${(-duration / walkers.length) * index}s` }}>
          <PixelCreature name={name} pixel={3} delay={index * 0.3} />
        </Walker>
      ))}
    </Line>
  )
}
