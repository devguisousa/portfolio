import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { mobile } from '../theme'
import { PixelCreature } from './PixelCreature'
import type { CreatureName } from './PixelCreature'

const creatures: { name: CreatureName; angle: number }[] = [
  { name: 'fantasma', angle: 25 },
  { name: 'morcego', angle: 100 },
  { name: 'olho', angle: 165 },
  { name: 'gato', angle: 230 },
  { name: 'slime', angle: 300 },
]

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`

const spinBack = keyframes`
  to {
    transform: rotate(-360deg);
  }
`

const Orbit = styled.div`
  position: absolute;
  inset: 0;
  container-type: inline-size;
  pointer-events: none;
  animation: ${spin} 90s linear infinite;
`

const Slot = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 80px;
  height: 80px;
  margin: -40px 0 0 -40px;
  pointer-events: auto;
`

const Runner = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  transition: transform 0.4s ease-out;

  div:hover > & {
    transform: translateX(36px);
  }
`

const Upright = styled.div`
  animation: ${spinBack} 90s linear infinite;

  ${mobile} {
    scale: 0.7;
  }
`

export function Creatures() {
  return (
    <Orbit>
      {creatures.map((creature, index) => (
        <Slot key={creature.name} style={{ transform: `rotate(${creature.angle}deg) translateX(52cqi)` }}>
          <Runner>
            <Upright style={{ rotate: `${-creature.angle}deg` }}>
              <PixelCreature name={creature.name} delay={index * 0.6} />
            </Upright>
          </Runner>
        </Slot>
      ))}
    </Orbit>
  )
}
