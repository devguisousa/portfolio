import type { CSSProperties } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import type { Vehicle } from '../data/scenes'
import { spriteColors, vehicles } from '../data/sprites'
import { PixelArt } from './PixelArt'

const drive = keyframes`
  from {
    offset-distance: 0%;
  }
  to {
    offset-distance: 100%;
  }
`

const Moving = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  offset-distance: var(--start);
  pointer-events: none;
  animation: ${drive} linear infinite;
  filter: drop-shadow(3px 3px 0 rgba(0, 0, 0, 0.45));

  svg {
    display: block;
  }

  html[data-time='night'] &[data-kind='car'] {
    filter: drop-shadow(0 0 6px color-mix(in srgb, var(--accent) 70%, transparent)) drop-shadow(3px 3px 0 rgba(0, 0, 0, 0.45));
  }
`

const bodyColors: Record<Vehicle['color'], string> = {
  accent: 'var(--accent)',
  white: '#f4f4f6',
  grey: '#8a8f98',
}

type CarsProps = {
  vehicles: Vehicle[]
}

export function Cars({ vehicles: list }: CarsProps) {
  return (
    <>
      {list.map((vehicle, index) => (
        <Moving
          key={index}
          aria-hidden="true"
          data-kind={vehicle.kind}
          style={
            {
              zIndex: vehicle.kind === 'drone' ? 3000 : 5,
              offsetPath: `path('${vehicle.path}')`,
              offsetRotate: vehicle.kind === 'car' ? 'auto' : '0deg',
              animationDuration: `${vehicle.duration}s`,
              animationDelay: `${-vehicle.start * vehicle.duration}s`,
              '--start': `${vehicle.start * 100}%`,
            } as CSSProperties
          }
        >
          <PixelArt rows={vehicles[vehicle.kind]} colors={{ ...spriteColors, r: bodyColors[vehicle.color] }} pixel={3} />
        </Moving>
      ))}
    </>
  )
}
