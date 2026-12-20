import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import type { Scene } from '../data/scenes'
import { nature, spriteColors } from '../data/sprites'
import { PixelArt } from './PixelArt'

const Road = styled.div`
  position: absolute;
  z-index: 0;
  background-color: #8a6d4b;
  background-image: radial-gradient(#9c7e59 1.5px, transparent 2px);
  background-size: 12px 12px;
  box-shadow: inset 0 0 0 3px #745a3d;
`

const shimmer = keyframes`
  50% {
    opacity: 0.15;
  }
`

const Pond = styled.div`
  position: absolute;
  z-index: 1;
  background: #2f7fd1;
  clip-path: polygon(16px 0, calc(100% - 16px) 0, calc(100% - 16px) 8px, calc(100% - 8px) 8px, calc(100% - 8px) 16px, 100% 16px, 100% calc(100% - 16px), calc(100% - 8px) calc(100% - 16px), calc(100% - 8px) calc(100% - 8px), calc(100% - 16px) calc(100% - 8px), calc(100% - 16px) 100%, 16px 100%, 16px calc(100% - 8px), 8px calc(100% - 8px), 8px calc(100% - 16px), 0 calc(100% - 16px), 0 16px, 8px 16px, 8px 8px, 16px 8px);

  span {
    position: absolute;
    height: 4px;
    background: #9fd3ff;
    animation: ${shimmer} 2s steps(2) infinite;
  }
`

const Scenery = styled.div`
  position: absolute;
  translate: -50% -100%;
  pointer-events: none;
`

type GroundProps = {
  scene: Scene
}

export function Ground({ scene }: GroundProps) {
  const { roads, pond, scenery } = scene

  return (
    <>
      {roads.map((road, index) => (
        <Road key={index} style={{ left: road.x, top: road.y, width: road.width, height: road.height }} />
      ))}
      {pond && (
        <Pond style={{ left: pond.x, top: pond.y, width: pond.width, height: pond.height }}>
          <span style={{ left: 40, top: 34, width: 48 }} />
          <span style={{ left: 120, top: 70, width: 64, animationDelay: '0.7s' }} />
          <span style={{ left: 60, top: 100, width: 32, animationDelay: '1.3s' }} />
        </Pond>
      )}
      {scenery.map((item, index) => (
        <Scenery key={index} style={{ left: item.x, top: item.y, zIndex: item.y }}>
          <PixelArt rows={nature[item.type]} colors={spriteColors} pixel={item.type === 'tree' ? 6 : 4} />
        </Scenery>
      ))}
    </>
  )
}
