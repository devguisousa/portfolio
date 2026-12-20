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

const bob = keyframes`
  from {
    translate: 0 0;
  }
  to {
    translate: 0 -5px;
  }
`

const Vehicle = styled.div`
  position: absolute;
  left: 0;
  translate: var(--from) 0;
  pointer-events: none;
  animation: ${drive} linear infinite;
  filter: drop-shadow(3px 3px 0 rgba(0, 0, 0, 0.45));
`

const Float = styled.div`
  animation: ${bob} 1.2s ease-in-out infinite alternate;
`

const bodyColors: Record<Car['color'], string> = {
  accent: 'var(--accent)',
  white: '#f4f4f6',
  grey: '#8a8f98',
}

const pixel = 4

const layers: Record<Car['kind'], number> = {
  hover: 0,
  train: 2500,
  drone: 3000,
}

type CarsProps = {
  cars: Car[]
}

export function Cars({ cars }: CarsProps) {
  return (
    <>
      {cars.map((car, index) => {
        const rows = vehicles[car.kind]
        const colors = car.kind === 'hover' ? { ...spriteColors, r: bodyColors[car.color] } : spriteColors
        const sprite = <PixelArt rows={rows} colors={colors} pixel={pixel} />

        return (
          <Vehicle
            key={index}
            aria-hidden="true"
            style={
              {
                top: car.y,
                marginTop: -(rows.length * pixel) / 2,
                zIndex: layers[car.kind] || car.y,
                animationDuration: `${car.duration}s`,
                animationDelay: `${car.delay}s`,
                '--from': `${car.from}px`,
                '--to': `${car.to}px`,
              } as CSSProperties
            }
          >
            {car.kind === 'train' ? sprite : <Float>{sprite}</Float>}
          </Vehicle>
        )
      })}
    </>
  )
}
