import type { CSSProperties } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import type { Car } from '../data/scenes'
import { spriteColors, vehicles } from '../data/sprites'
import { PixelArt } from './PixelArt'

const drive = keyframes`
  from {
    translate: var(--from) 0;
  }
  to {
    translate: var(--to) 0;
  }
`

const Vehicle = styled.div`
  position: absolute;
  left: 0;
  margin-top: -14px;
  pointer-events: none;
  animation: ${drive} linear infinite;
  filter: drop-shadow(3px 3px 0 rgba(0, 0, 0, 0.45));
`

const bodyColors: Record<Car['color'], string> = {
  accent: 'var(--accent)',
  white: '#f4f4f6',
  grey: '#8a8f98',
}

type CarsProps = {
  cars: Car[]
}

export function Cars({ cars }: CarsProps) {
  return (
    <>
      {cars.map((car, index) => (
        <Vehicle
          key={index}
          aria-hidden="true"
          style={{
            top: car.y,
            zIndex: car.y,
            animationDuration: `${car.duration}s`,
            animationDelay: `${car.delay}s`,
            '--from': `${car.from}px`,
            '--to': `${car.to}px`,
          } as CSSProperties}
        >
          <PixelArt rows={vehicles.car} colors={{ ...spriteColors, r: bodyColors[car.color] }} pixel={4} />
        </Vehicle>
      ))}
    </>
  )
}
