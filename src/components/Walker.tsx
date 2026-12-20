import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { PixelCreature } from './PixelCreature'
import type { CreatureName } from './PixelCreature'

const walk = keyframes`
  from {
    translate: 0 0;
  }
  to {
    translate: calc(100cqw - 100%) 0;
  }
`

const flip = keyframes`
  0% {
    scale: 1 1;
  }
  50% {
    scale: -1 1;
  }
  100% {
    scale: -1 1;
  }
`

const Track = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 100%;
  height: 48px;
  container-type: inline-size;
  pointer-events: none;
`

const Mover = styled.div`
  position: absolute;
  left: 0;
  bottom: 0;
  animation: ${walk} linear infinite alternate;
`

const Flipper = styled.div`
  animation: ${flip} step-end infinite;
`

type WalkerProps = {
  creatures: { name: CreatureName; duration: number; delay: number }[]
}

export function Walker({ creatures }: WalkerProps) {
  return (
    <Track aria-hidden="true">
      {creatures.map((creature) => (
        <Mover key={creature.name} style={{ animationDuration: `${creature.duration}s`, animationDelay: `${creature.delay}s` }}>
          <Flipper style={{ animationDuration: `${creature.duration * 2}s`, animationDelay: `${creature.delay}s` }}>
            <PixelCreature name={creature.name} pixel={3} />
          </Flipper>
        </Mover>
      ))}
    </Track>
  )
}
