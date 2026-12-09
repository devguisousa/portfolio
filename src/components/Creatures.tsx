import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { mobile } from '../theme'

const creatures = [
  { name: 'fantasma', angle: 25, width: 12 },
  { name: 'morcego', angle: 100, width: 18 },
  { name: 'olho', angle: 165, width: 11 },
  { name: 'gato', angle: 230, width: 13 },
  { name: 'slime', angle: 300, width: 14 },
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

const float = keyframes`
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -6px;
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
`

const Sprite = styled.img`
  image-rendering: pixelated;
  filter: drop-shadow(0 0 1px rgba(221, 214, 254, 0.8)) drop-shadow(0 0 8px rgba(139, 92, 246, 0.8));
  animation: ${float} 3s ease-in-out infinite;

  ${mobile} {
    scale: 0.7;
  }
`

export function Creatures() {
  return (
    <Orbit aria-hidden="true">
      {creatures.map((creature, index) => (
        <Slot key={creature.name} style={{ transform: `rotate(${creature.angle}deg) translateX(52cqi)` }}>
          <Runner>
            <Upright style={{ rotate: `${-creature.angle}deg` }}>
              <Sprite
                src={`/img/monstros/${creature.name}.svg`}
                alt=""
                width={creature.width * 4}
                style={{ animationDelay: `${index * 0.6}s` }}
              />
            </Upright>
          </Runner>
        </Slot>
      ))}
    </Orbit>
  )
}
